var Nf=Object.defineProperty;var Uf=(n,e,t)=>e in n?Nf(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Bi=(n,e,t)=>Uf(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="188",Ff=0,bc=1,Of=2,ts=1,Bf=2,$r=3,Yi=0,en=1,sn=2,yr=0,ns=1,Ec=2,wc=3,Tc=4,zf=5,gr=100,kf=101,Gf=102,Hf=103,Vf=104,Wf=200,Xf=201,qf=202,Yf=203,Yu=204,Ju=205,Jf=206,Kf=207,Zf=208,$f=209,Qf=210,jf=211,ed=212,td=213,nd=214,Ro=0,Co=1,Po=2,us=3,Lo=4,Do=5,Io=6,No=7,Ku=0,id=1,rd=2,ci=0,Zu=1,$u=2,Qu=3,ju=4,eh=5,th=6,nh=7,ih=300,Pi=301,Ji=302,is=303,ta=304,Lr=1e3,ai=1001,Uo=1002,Mt=1003,Va=1004,Ac=1005,Yt=1006,sd=1007,Li=1008,an=1009,rh=1010,sh=1011,hs=1012,Al=1013,Yn=1014,fn=1015,Bn=1016,Rl=1017,Cl=1018,Dr=1020,ah=35902,oh=35899,lh=1021,ch=1022,qn=1023,fi=1026,ri=1027,Pl=1028,Ll=1029,Ki=1030,Dl=1031,Il=1033,na=33776,ia=33777,ra=33778,sa=33779,Fo=35840,Oo=35841,Bo=35842,zo=35843,ko=36196,Go=37492,Ho=37496,Vo=37488,Wo=37489,ha=37490,Xo=37491,qo=37808,Yo=37809,Jo=37810,Ko=37811,Zo=37812,$o=37813,Qo=37814,jo=37815,el=37816,tl=37817,nl=37818,il=37819,rl=37820,sl=37821,al=36492,ol=36494,ll=36495,cl=36283,ul=36284,fa=36285,hl=36286,ad=3200,fl=0,od=1,Ei="",$t="srgb",da="srgb-linear",pa="linear",st="srgb",Wa=7680,ld=519,cd=512,ud=513,hd=514,uh=515,fd=516,dd=517,hh=518,fh=519,pd=35044,Rc="300 es",In=2e3,fs=2001;function md(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){const n=ds("canvas");return n.style.display="block",n}const Cc={};function Pc(...n){const e="THREE."+n.shift();console.log(e,...n)}function dh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=dh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=dh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Nn(...n){const e=n.join(" ");e in Cc||(Cc[e]=!0,Fe(...n))}function _d(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const vd={[Ro]:Ro,[Po]:Io,[Lo]:Lo,[us]:Do,[Co]:Co,[Io]:Po,[No]:No,[Do]:us};class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xa=Math.PI/180,ma=180/Math.PI;function xs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function xd(n,e){return(n%e+e)%e}function qa(n,e,t){return(1-t)*n+t*e}function Md(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Nl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const bd={smoothstep:Md},lc=class lc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lc.prototype.isVector2=!0;let Se=lc;class Qi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(d!==x||l!==f||c!==p||u!==g){let m=l*f+c*p+u*g+d*x;m<0&&(f=-f,p=-p,g=-g,x=-x,m=-m);let _=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);_=Math.sin(_*S)/A,o=Math.sin(o*S)/A,l=l*_+f*o,c=c*_+p*o,u=u*_+g*o,d=d*_+x*o}else{l=l*_+f*o,c=c*_+p*o,u=u*_+g*o,d=d*_+x*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-o*p,e[t+2]=c*g+u*p+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cc=class cc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;let F=cc;const Ya=new F,Lc=new Qi,uc=class uc{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],_=r[6],S=r[1],A=r[4],w=r[7],R=r[2],M=r[5],h=r[8];return s[0]=a*x+o*S+l*R,s[3]=a*m+o*A+l*M,s[6]=a*_+o*w+l*h,s[1]=c*x+u*S+d*R,s[4]=c*m+u*A+d*M,s[7]=c*_+u*w+d*h,s[2]=f*x+p*S+g*R,s[5]=f*m+p*A+g*M,s[8]=f*_+p*w+g*h,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,p=c*s-a*l,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uc.prototype.isMatrix3=!0;let ke=uc;const Ja=new ke,Dc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){const n={enabled:!0,workingColorSpace:da,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[da]:{primaries:e,whitePoint:i,transfer:pa,toXYZ:Dc,fromXYZ:Ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:st,toXYZ:Dc,fromXYZ:Ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}const Ke=Ed();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let tr;class wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=ds("canvas")),tr.width=e.width,tr.height=e.height;const r=tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ds("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Td=0;class Ul{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ka(r[a].image)):s.push(Ka(r[a]))}else s=Ka(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Ad=0;const Za=new F;class zt extends $i{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=ai,r=ai,s=Yt,a=Li,o=qn,l=an,c=zt.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=xs(),this.name="",this.source=new Ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=ih;zt.DEFAULT_ANISOTROPY=1;const hc=class hc{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=We(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,w=(p+1)/2,R=(_+1)/2,M=(u+f)/4,h=(d+x)/4,v=(g+m)/4;return A>w&&A>R?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=M/i,s=h/i):w>R?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=M/r,s=v/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=h/s,r=v/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;let nt=hc;class Rd extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new zt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ul(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Rd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ph extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cd extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Aa=class Aa{constructor(e,t,i,r,s,a,o,l,c,u,d,f,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,f,p,g,x,m)}set(e,t,i,r,s,a,o,l,c,u,d,f,p,g,x,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=p,_[7]=g,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Aa().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Ld)}lookAt(e,t,i){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),vi.crossVectors(i,ln),vi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),vi.crossVectors(i,ln)),vi.normalize(),ws.crossVectors(ln,vi),r[0]=vi.x,r[4]=ws.x,r[8]=ln.x,r[1]=vi.y,r[5]=ws.y,r[9]=ln.y,r[2]=vi.z,r[6]=ws.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],_=i[14],S=i[3],A=i[7],w=i[11],R=i[15],M=r[0],h=r[4],v=r[8],b=r[12],y=r[1],C=r[5],P=r[9],D=r[13],O=r[2],z=r[6],H=r[10],k=r[14],Q=r[3],I=r[7],q=r[11],ee=r[15];return s[0]=a*M+o*y+l*O+c*Q,s[4]=a*h+o*C+l*z+c*I,s[8]=a*v+o*P+l*H+c*q,s[12]=a*b+o*D+l*k+c*ee,s[1]=u*M+d*y+f*O+p*Q,s[5]=u*h+d*C+f*z+p*I,s[9]=u*v+d*P+f*H+p*q,s[13]=u*b+d*D+f*k+p*ee,s[2]=g*M+x*y+m*O+_*Q,s[6]=g*h+x*C+m*z+_*I,s[10]=g*v+x*P+m*H+_*q,s[14]=g*b+x*D+m*k+_*ee,s[3]=S*M+A*y+w*O+R*Q,s[7]=S*h+A*C+w*z+R*I,s[11]=S*v+A*P+w*H+R*q,s[15]=S*b+A*D+w*k+R*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],_=e[15],S=l*p-c*f,A=o*p-c*d,w=o*f-l*d,R=a*p-c*u,M=a*f-l*u,h=a*d-o*u;return t*(x*S-m*A+_*w)-i*(g*S-m*R+_*M)+r*(g*A-x*R+_*h)-s*(g*w-x*M+m*h)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],_=e[15],S=t*o-i*a,A=t*l-r*a,w=t*c-s*a,R=i*l-r*o,M=i*c-s*o,h=r*c-s*l,v=u*x-d*g,b=u*m-f*g,y=u*_-p*g,C=d*m-f*x,P=d*_-p*x,D=f*_-p*m,O=S*D-A*P+w*C+R*y-M*b+h*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/O;return e[0]=(o*D-l*P+c*C)*z,e[1]=(r*P-i*D-s*C)*z,e[2]=(x*h-m*M+_*R)*z,e[3]=(f*M-d*h-p*R)*z,e[4]=(l*y-a*D-c*b)*z,e[5]=(t*D-r*y+s*b)*z,e[6]=(m*w-g*h-_*A)*z,e[7]=(u*h-f*w+p*A)*z,e[8]=(a*P-o*y+c*v)*z,e[9]=(i*y-t*P-s*v)*z,e[10]=(g*M-x*w+_*S)*z,e[11]=(d*w-u*M-p*S)*z,e[12]=(o*b-a*C-l*v)*z,e[13]=(t*C-i*b+r*v)*z,e[14]=(x*A-g*R-m*S)*z,e[15]=(u*R-d*A+f*S)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,p=s*u,g=s*d,x=a*u,m=a*d,_=o*d,S=l*c,A=l*u,w=l*d,R=i.x,M=i.y,h=i.z;return r[0]=(1-(x+_))*R,r[1]=(p+w)*R,r[2]=(g-A)*R,r[3]=0,r[4]=(p-w)*M,r[5]=(1-(f+_))*M,r[6]=(m+S)*M,r[7]=0,r[8]=(g+A)*h,r[9]=(m-S)*h,r[10]=(1-(f+x))*h,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length();const o=nr.set(r[4],r[5],r[6]).length(),l=nr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),An.copy(this);const c=1/a,u=1/o,d=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,t.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=In,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===In)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===fs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=In,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===In)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===fs)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Aa.prototype.isMatrix4=!0;let it=Aa;const nr=new F,An=new it,Pd=new F(0,0,0),Ld=new F(1,1,1),vi=new F,ws=new F,ln=new F,Nc=new it,Uc=new Qi;class Di{constructor(e=0,t=0,i=0,r=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const Fc=new F,ir=new Qi,Kn=new it,Ts=new F,Gr=new F,Id=new F,Nd=new Qi,Oc=new F(1,0,0),Bc=new F(0,1,0),zc=new F(0,0,1),kc={type:"added"},Ud={type:"removed"},rr={type:"childadded",child:null},$a={type:"childremoved",child:null};let Qa=!0,ja=!0;class kt extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new F,t=new Di,i=new Qi,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Qa,this.matrixWorldAutoUpdate=ja,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(Bc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Fc.copy(e).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(Bc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ts.copy(e):Ts.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Gr,Ts,this.up):Kn.lookAt(Ts,Gr,this.up),this.quaternion.setFromRotationMatrix(Kn),r&&(Kn.extractRotation(r.matrixWorld),ir.setFromRotationMatrix(Kn),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kc),rr.child=e,this.dispatchEvent(rr),rr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kc),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ja}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ja=e}}kt.DEFAULT_UP=new F(0,1,0);class Bt extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fd={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function to(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=xd(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=to(a,s,e+1/3),this.g=to(a,s,e),this.b=to(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=gh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Ke.workingToColorSpace(Wt.copy(this),e),Math.round(We(Wt.r*255,0,255))*65536+Math.round(We(Wt.g*255,0,255))*256+Math.round(We(Wt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=$t){Ke.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,r=Wt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(zi),Rn.s===0&&(Rn.h=zi.h),zi.s===0&&(zi.h=Rn.h);const i=qa(Rn.h,zi.h,t),r=qa(Rn.s,zi.s,t),s=qa(Rn.l,zi.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Le;Le.NAMES=gh;class Fl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new Fl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Od extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Cn=new F,Zn=new F,no=new F,$n=new F,sr=new F,ar=new F,Gc=new F,io=new F,ro=new F,so=new F,ao=new nt,oo=new nt,lo=new nt;class wi{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Cn.subVectors(e,t),r.cross(Cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Cn.subVectors(r,t),Zn.subVectors(i,t),no.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(Zn),l=Cn.dot(no),c=Zn.dot(Zn),u=Zn.dot(no),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ao.setScalar(0),oo.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,i),lo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ao,s.x),a.addScaledVector(oo,s.y),a.addScaledVector(lo,s.z),a}static isFrontFacing(e,t,i,r){return Cn.subVectors(i,t),Zn.subVectors(e,t),Cn.cross(Zn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Cn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;sr.subVectors(r,i),ar.subVectors(s,i),io.subVectors(e,i);const l=sr.dot(io),c=ar.dot(io);if(l<=0&&c<=0)return t.copy(i);ro.subVectors(e,r);const u=sr.dot(ro),d=ar.dot(ro);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(sr,a);so.subVectors(e,s);const p=sr.dot(so),g=ar.dot(so);if(g>=0&&p<=g)return t.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ar,o);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Gc.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Gc,o);const _=1/(m+x+f);return a=x*_,o=f*_,t.copy(i).addScaledVector(sr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),Rs.subVectors(this.max,Hr),or.subVectors(e.a,Hr),lr.subVectors(e.b,Hr),cr.subVectors(e.c,Hr),!co(Bd,or,lr,cr,Rs)))return!1;xi.subVectors(lr,or),Mi.subVectors(cr,lr),ki.subVectors(or,cr);let t=[0,-xi.z,xi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,xi.z,0,-xi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return co(t,or,lr,cr,Rs)?(Cs.crossVectors(xi,Mi),t=[Cs.x,Cs.y,Cs.z],co(t,or,lr,cr,Rs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qn=[new F,new F,new F,new F,new F,new F,new F,new F],Pn=new F,As=new ji,or=new F,lr=new F,cr=new F,xi=new F,Mi=new F,ki=new F,Hr=new F,Rs=new F,Cs=new F,Gi=new F,Bd=[1,0,0,0,1,0,0,0,1];function co(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Gi.fromArray(n,s);const o=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const wt=new F,Ps=new Se;let zd=0;class hi extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pd,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.array)}}class _h extends hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vh extends hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Oe extends hi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const kd=new ji,Vr=new F,uo=new F;class Fr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(uo)),this.expandByPoint(Vr.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gd=0;const vn=new it,ho=new kt,ur=new F,cn=new ji,Wr=new ji,kn=new F,Ls=new F,Ds=new F;class ft extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?vh:_h)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ls.addVectors(this.boundingBox.min,cn.min),Ds.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ls),this.boundingBox.expandByPoint(Ds)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ls.addVectors(cn.min,Wr.min),Ds.addVectors(cn.max,Wr.max),cn.expandByPoint(Ls),cn.expandByPoint(Ds)):(cn.expandByPoint(Wr.min),cn.expandByPoint(Wr.max))}cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)kn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)kn.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(e,c),kn.add(ur)),r=Math.max(r,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)o[b]=new F,l[b]=new F;const u=new F,d=new F,f=new F,p=new Se,g=new Se,x=new Se,m=new F,_=new F;function S(b,y,C){c[b]=c[y]=c[C]=1,u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,y),f.fromBufferAttribute(i,C),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),x.fromBufferAttribute(s,C),d.sub(u),f.sub(u),g.sub(p),x.sub(p);const P=1/(g.x*x.y-x.x*g.y);isFinite(P)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(P),_.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(P),o[b].add(m),o[y].add(m),o[C].add(m),l[b].add(_),l[y].add(_),l[C].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let b=0,y=A.length;b<y;++b){const C=A[b],P=C.start,D=C.count;for(let O=P,z=Math.min(e.count,P+D);O<z;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const w=new F,R=new F,M=new F,h=new F;function v(b){M.fromBufferAttribute(r,b),h.copy(M);const y=o[b];w.copy(y),w.sub(M.multiplyScalar(M.dot(y))).normalize(),w.lengthSq()===0&&(Math.abs(h.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(h,w).normalize()),R.crossVectors(h,y);const P=R.dot(l[b])<0?-1:1;a.setXYZW(b,w.x,w.y,w.z,P)}for(let b=0,y=i.count;b<y;++b)c[b]&&v(b);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let _=0;_<u;_++)f[g++]=c[p++]}return new hi(f,u,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fo=new F,Hd=new F,Vd=new ke;class ni{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=fo.subVectors(i,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(fo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Vd.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Wd=0;class Or extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ns,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Ju,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const jn=new F,po=new F,Is=new F,Ns=new F;class xh{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){po.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),Ns.copy(this.origin).sub(po);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Is),o=Ns.dot(this.direction),l=-Ns.dot(Is),c=Ns.lengthSq(),u=Math.abs(1-a*a);let d,f,p,g;if(u>0)if(d=a*l-o,f=a*o-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(po).addScaledVector(Is,f),p}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);const i=jn.dot(this.direction),r=jn.dot(jn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,_=i.x-a.x,S=i.y-a.y,A=i.z-a.z,w=Math.abs(l),R=Math.abs(c),M=Math.abs(u);let h,v,b,y,C,P,D,O,z,H,k,Q;if(w>=R&&w>=M?(b=l,P=d,z=g,Q=_,l>=0?(h=c,v=u,y=f,C=p,D=x,O=m,H=S,k=A):(h=u,v=c,y=p,C=f,D=m,O=x,H=A,k=S)):R>=M?(b=c,P=f,z=x,Q=S,c>=0?(h=u,v=l,y=p,C=d,D=m,O=g,H=A,k=_):(h=l,v=u,y=d,C=p,D=g,O=m,H=_,k=A)):(b=u,P=p,z=m,Q=A,u>=0?(h=l,v=c,y=d,C=f,D=g,O=x,H=_,k=S):(h=c,v=l,y=f,C=d,D=x,O=g,H=S,k=_)),b===0)return null;const I=h/b,q=v/b,ee=1/b,re=y-I*P,pe=C-q*P,J=D-I*z,oe=O-q*z,Me=H-I*Q,Ce=k-q*Q,me=Me*oe-Ce*J,Be=re*Ce-pe*Me,bt=J*pe-oe*re;if(r){if(me<0||Be<0||bt<0)return null}else if((me<0||Be<0||bt<0)&&(me>0||Be>0||bt>0))return null;const De=me+Be+bt;if(De===0)return null;const rt=ee*(me*P+Be*z+bt*Q);return(De>0?rt<0:rt>0)?null:this.at(rt/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hc=new it,Hi=new xh,Us=new Fr,Vc=new F,Fs=new F,Os=new F,Bs=new F,Wc=new F,Xc=new F,qc=new F,zs=new Se,ks=new Se,Gs=new Se,mo=new nt,Hs=new nt,Yc=new F,Vs=new F;class et extends kt{constructor(e=new ft,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(a&&l){Hs.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(mo.fromBufferAttribute(a[c],t),o?Hs.addScaledVector(mo,d):Hs.addScaledVector(mo.sub(i),d))}i.add(Hs)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(Us.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Us,Vc)===null||Hi.origin.distanceToSquared(Vc)>(e.far-e.near)**2))&&(Hc.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],_=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=S,R=A;w<R;w+=3){const M=o.getX(w),h=o.getX(w+1),v=o.getX(w+2);r=Ws(this,_,e,i,c,u,d,M,h,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,_=x;m<_;m+=3){const S=o.getX(m),A=o.getX(m+1),w=o.getX(m+2);r=Ws(this,a,e,i,c,u,d,S,A,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],_=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=S,R=A;w<R;w+=3){const M=w,h=w+1,v=w+2;r=Ws(this,_,e,i,c,u,d,M,h,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,_=x;m<_;m+=3){const S=m,A=m+1,w=m+2;r=Ws(this,a,e,i,c,u,d,S,A,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Xd(n,e,t,i,r,s,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Yi,o),l===null)return null;Vs.copy(o),Vs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:n}}function Ws(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Fs),n.getVertexAttribute("position",l,Os),n.getVertexAttribute("position",c,Bs);const u=Xd(n,e,t,i,Fs,Os,Bs,Yc);if(u){const d=new F;wi.getBarycoord(Yc,Fs,Os,Bs,d),r&&(n.getVertexAttribute("uv",o,zs),n.getVertexAttribute("uv",l,ks),n.getVertexAttribute("uv",c,Gs),u.uv=new Se().addScaledVector(zs,d.x).addScaledVector(ks,d.y).addScaledVector(Gs,d.z)),s&&(n.getVertexAttribute("uv1",o,zs),n.getVertexAttribute("uv1",l,ks),n.getVertexAttribute("uv1",c,Gs),u.uv1=new Se().addScaledVector(zs,d.x).addScaledVector(ks,d.y).addScaledVector(Gs,d.z)),a&&(n.getVertexAttribute("normal",o,Wc),n.getVertexAttribute("normal",l,Xc),n.getVertexAttribute("normal",c,qc),u.normal=new F().addScaledVector(Wc,d.x).addScaledVector(Xc,d.y).addScaledVector(qc,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};wi.getNormal(Fs,Os,Bs,f.normal),u.face=f,u.barycoord=d}return u}class Ra extends zt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Mt,u=Mt,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jc extends hi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hr=new it,Kc=new it,Xs=[],Zc=new ji,qd=new it,Xr=new et,qr=new Fr;class Yd extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),Zc.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Zc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),qr.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),e.ray.intersectsSphere(qr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,hr),Kc.multiplyMatrices(i,hr),Xr.matrixWorld=Kc,Xr.raycast(e,Xs);for(let a=0,o=Xs.length;a<o;a++){const l=Xs[a];l.instanceId=s,l.object=this,t.push(l)}Xs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(r*this.count),r,this.count,Pl,fn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Vi=new Fr,Jd=new Se(.5,.5),qs=new F;class ps{constructor(e=new ni,t=new ni,i=new ni,r=new ni,s=new ni,a=new ni){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],_=s[11],S=s[12],A=s[13],w=s[14],R=s[15];if(r[0].setComponents(c-a,p-u,_-g,R-S).normalize(),r[1].setComponents(c+a,p+u,_+g,R+S).normalize(),r[2].setComponents(c+o,p+d,_+x,R+A).normalize(),r[3].setComponents(c-o,p-d,_-x,R-A).normalize(),i)r[4].setComponents(l,f,m,w).normalize(),r[5].setComponents(c-l,p-f,_-m,R-w).normalize();else if(r[4].setComponents(c-l,p-f,_-m,R-w).normalize(),t===In)r[5].setComponents(c+l,p+f,_+m,R+w).normalize();else if(t===fs)r[5].setComponents(l,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);const t=Jd.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(qs.x=r.normal.x>0?e.max.x:e.min.x,qs.y=r.normal.y>0?e.max.y:e.min.y,qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $c=new it;class Ol{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];$c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ps),i[r].setFromProjectionMatrix($c,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ps),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Ol().copy(this)}}class Mh extends Or{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Qc=new it,pl=new xh,Ys=new Fr,Js=new F;class Kd extends kt{constructor(e=new ft,t=new Mh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(r),Ys.radius+=s,e.ray.intersectsSphere(Ys)===!1)return;Qc.copy(r).invert(),pl.copy(e.ray).applyMatrix4(Qc);const o=s/r.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){const m=c.getX(g);Js.fromBufferAttribute(d,m),jc(Js,m,l,r,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Js.fromBufferAttribute(d,g),jc(Js,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function jc(n,e,t,i,r,s,a){const o=pl.distanceSqToPoint(n);if(o<t){const l=new F;pl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Sh extends zt{constructor(e=[],t=Pi,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bl extends zt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ir extends zt{constructor(e,t,i=Yn,r,s,a,o=Mt,l=Mt,c,u=fi,d=1){if(u!==fi&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ul(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yh extends Ir{constructor(e,t=Yn,i=Pi,r,s,a=Mt,o=Mt,l,c=fi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bh extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qt extends ft{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function g(x,m,_,S,A,w,R,M,h,v,b){const y=w/h,C=R/v,P=w/2,D=R/2,O=M/2,z=h+1,H=v+1;let k=0,Q=0;const I=new F;for(let q=0;q<H;q++){const ee=q*C-D;for(let re=0;re<z;re++){const pe=re*y-P;I[x]=pe*S,I[m]=ee*A,I[_]=O,c.push(I.x,I.y,I.z),I[x]=0,I[m]=0,I[_]=M>0?1:-1,u.push(I.x,I.y,I.z),d.push(re/h),d.push(1-q/v),k+=1}}for(let q=0;q<v;q++)for(let ee=0;ee<h;ee++){const re=f+ee+z*q,pe=f+ee+z*(q+1),J=f+(ee+1)+z*(q+1),oe=f+(ee+1)+z*q;l.push(re,pe,oe),l.push(pe,J,oe),Q+=6}o.addGroup(p,Q,b),p+=Q,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Er extends ft{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new F,u=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class oi extends ft{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],p=[];let g=0;const x=[],m=i/2;let _=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function S(){const w=new F,R=new F;let M=0;const h=(t-e)/i;for(let v=0;v<=s;v++){const b=[],y=v/s,C=y*(t-e)+e;for(let P=0;P<=r;P++){const D=P/r,O=D*l+o,z=Math.sin(O),H=Math.cos(O);R.x=C*z,R.y=-y*i+m,R.z=C*H,d.push(R.x,R.y,R.z),w.set(z,h,H).normalize(),f.push(w.x,w.y,w.z),p.push(D,1-y),b.push(g++)}x.push(b)}for(let v=0;v<r;v++)for(let b=0;b<s;b++){const y=x[b][v],C=x[b+1][v],P=x[b+1][v+1],D=x[b][v+1];(e>0||b!==0)&&(u.push(y,C,D),M+=3),(t>0||b!==s-1)&&(u.push(C,P,D),M+=3)}c.addGroup(_,M,0),_+=M}function A(w){const R=g,M=new Se,h=new F;let v=0;const b=w===!0?e:t,y=w===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let P=0;P<=r;P++){const O=P/r*l+o,z=Math.cos(O),H=Math.sin(O);h.x=b*H,h.y=m*y,h.z=b*z,d.push(h.x,h.y,h.z),f.push(0,y,0),M.x=z*.5+.5,M.y=H*.5*y+.5,p.push(M.x,M.y),g++}for(let P=0;P<r;P++){const D=R+P,O=C+P;w===!0?u.push(O,O+1,D):u.push(O+1,O,D),v+=3}c.addGroup(_,v,w===!0?1:2),_+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends oi{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ms(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends ft{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new F,w=new F,R=new F;for(let M=0;M<t.length;M+=3)p(t[M+0],A),p(t[M+1],w),p(t[M+2],R),l(A,w,R,S)}function l(S,A,w,R){const M=R+1,h=[];for(let v=0;v<=M;v++){h[v]=[];const b=S.clone().lerp(w,v/M),y=A.clone().lerp(w,v/M),C=M-v;for(let P=0;P<=C;P++)P===0&&v===M?h[v][P]=b:h[v][P]=b.clone().lerp(y,P/C)}for(let v=0;v<M;v++)for(let b=0;b<2*(M-v)-1;b++){const y=Math.floor(b/2);b%2===0?(f(h[v][y+1]),f(h[v+1][y]),f(h[v][y])):(f(h[v][y+1]),f(h[v+1][y+1]),f(h[v+1][y]))}}function c(S){const A=new F;for(let w=0;w<s.length;w+=3)A.x=s[w+0],A.y=s[w+1],A.z=s[w+2],A.normalize().multiplyScalar(S),s[w+0]=A.x,s[w+1]=A.y,s[w+2]=A.z}function u(){const S=new F;for(let A=0;A<s.length;A+=3){S.x=s[A+0],S.y=s[A+1],S.z=s[A+2];const w=m(S)/2/Math.PI+.5,R=_(S)/Math.PI+.5;a.push(w,1-R)}g(),d()}function d(){for(let S=0;S<a.length;S+=6){const A=a[S+0],w=a[S+2],R=a[S+4],M=Math.max(A,w,R),h=Math.min(A,w,R);M>.9&&h<.1&&(A<.2&&(a[S+0]+=1),w<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,A){const w=S*3;A.x=e[w+0],A.y=e[w+1],A.z=e[w+2]}function g(){const S=new F,A=new F,w=new F,R=new F,M=new Se,h=new Se,v=new Se;for(let b=0,y=0;b<s.length;b+=9,y+=6){S.set(s[b+0],s[b+1],s[b+2]),A.set(s[b+3],s[b+4],s[b+5]),w.set(s[b+6],s[b+7],s[b+8]),M.set(a[y+0],a[y+1]),h.set(a[y+2],a[y+3]),v.set(a[y+4],a[y+5]),R.copy(S).add(A).add(w).divideScalar(3);const C=m(R);x(M,y+0,S,C),x(h,y+2,A,C),x(v,y+4,w,C)}}function x(S,A,w,R){R<0&&S.x===1&&(a[A]=S.x-1),w.x===0&&w.z===0&&(a[A]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.vertices,e.indices,e.radius,e.detail)}}class zl extends Ca{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zl(e.radius,e.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Se:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],a=[],o=new F,l=new it;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(We(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(We(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Eh extends pi{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zd extends Eh{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,r(a,o,f,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const eu=new F,tu=new F,go=new kl,_o=new kl,vo=new kl;class Gl extends pi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(tu.subVectors(r[0],r[1]).add(r[0]),c=tu);const d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(eu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=eu),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),go.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,x,m),_o.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,x,m),vo.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(go.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),_o.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),vo.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(go.calc(l),_o.calc(l),vo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nu(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function $d(n,e){const t=1-n;return t*t*e}function Qd(n,e){return 2*(1-n)*n*e}function jd(n,e){return n*n*e}function rs(n,e,t,i){return $d(n,e)+Qd(n,t)+jd(n,i)}function e0(n,e){const t=1-n;return t*t*t*e}function t0(n,e){const t=1-n;return 3*t*t*n*e}function n0(n,e){return 3*(1-n)*n*n*e}function i0(n,e){return n*n*n*e}function ss(n,e,t,i,r){return e0(n,e)+t0(n,t)+n0(n,i)+i0(n,r)}class r0 extends pi{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ss(e,r.x,s.x,a.x,o.x),ss(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class s0 extends pi{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ss(e,r.x,s.x,a.x,o.x),ss(e,r.y,s.y,a.y,o.y),ss(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class a0 extends pi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class o0 extends pi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l0 extends pi{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(rs(e,r.x,s.x,a.x),rs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wh extends pi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(rs(e,r.x,s.x,a.x),rs(e,r.y,s.y,a.y),rs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c0 extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(nu(o,l.x,c.x,u.x,d.x),nu(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Se().fromArray(r))}return this}}var u0=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:Gl,CubicBezierCurve:r0,CubicBezierCurve3:s0,EllipseCurve:Eh,LineCurve:a0,LineCurve3:o0,QuadraticBezierCurve:l0,QuadraticBezierCurve3:wh,SplineCurve:c0});class ga extends Ca{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ga(e.radius,e.detail)}}class Hl extends ft{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=We(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,d=new F,f=new Se,p=new F,g=new F,x=new F;let m=0,_=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,p.x=_*1,p.y=-m,p.z=_*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,p.x=_*1,p.y=-m,p.z=_*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let S=0;S<=t;S++){const A=i+S*u*r,w=Math.sin(A),R=Math.cos(A);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*w,d.y=e[M].y,d.z=e[M].x*R,a.push(d.x,d.y,d.z),f.x=S/t,f.y=M/(e.length-1),o.push(f.x,f.y);const h=l[3*M+0]*w,v=l[3*M+1],b=l[3*M+0]*R;c.push(h,v,b)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){const w=A+S*e.length,R=w,M=w+e.length,h=w+e.length+1,v=w+1;s.push(R,M,v),s.push(h,v,M)}this.setIndex(s),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.points,e.segments,e.phiStart,e.phiLength)}}class di extends ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let _=0;_<u;_++){const S=_*f-a;for(let A=0;A<c;A++){const w=A*d-s;g.push(w,-S,0),x.push(0,0,1),m.push(A/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<o;S++){const A=S+c*_,w=S+c*(_+1),R=S+1+c*(_+1),M=S+1+c*_;p.push(A,w,M),p.push(w,R,M)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new F,f=new F,p=[],g=[],x=[],m=[];for(let _=0;_<=i;_++){const S=[],A=_/i,w=a+A*o,R=e*Math.cos(w),M=Math.sqrt(e*e-R*R);let h=0;_===0&&a===0?h=.5/t:_===i&&l===Math.PI&&(h=-.5/t);for(let v=0;v<=t;v++){const b=v/t,y=r+b*s;d.x=-M*Math.cos(y),d.y=R,d.z=M*Math.sin(y),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(b+h,1-A),S.push(c++)}u.push(S)}for(let _=0;_<i;_++)for(let S=0;S<t;S++){const A=u[_][S+1],w=u[_][S],R=u[_+1][S],M=u[_+1][S+1];(_!==0||a>0)&&p.push(A,w,M),(_!==i-1||l<Math.PI)&&p.push(w,R,M)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gs extends ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],d=[],f=new F,p=new F,g=new F;for(let x=0;x<=i;x++){const m=a+x/i*o;for(let _=0;_<=r;_++){const S=_/r*s;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),d.push(_/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){const _=(r+1)*x+m-1,S=(r+1)*(x-1)+m-1,A=(r+1)*(x-1)+m,w=(r+1)*x+m;l.push(_,S,w),l.push(S,A,w)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Pa extends ft{constructor(e=new wh(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Se;let u=new F;const d=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function x(){for(let A=0;A<t;A++)m(A);m(s===!1?t:0),S(),_()}function m(A){u=e.getPointAt(A/t,u);const w=a.normals[A],R=a.binormals[A];for(let M=0;M<=r;M++){const h=M/r*Math.PI*2,v=Math.sin(h),b=-Math.cos(h);l.x=b*w.x+v*R.x,l.y=b*w.y+v*R.y,l.z=b*w.z+v*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=t;A++)for(let w=1;w<=r;w++){const R=(r+1)*(A-1)+(w-1),M=(r+1)*A+(w-1),h=(r+1)*A+w,v=(r+1)*(A-1)+w;g.push(R,M,v),g.push(M,h,v)}}function S(){for(let A=0;A<=t;A++)for(let w=0;w<=r;w++)c.x=A/t,c.y=w/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Pa(new u0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Nr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(iu(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(iu(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Zt(n){const e={};for(let t=0;t<n.length;t++){const i=Nr(n[t]);for(const r in i)e[r]=i[r]}return e}function iu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function h0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Th(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Ah={clone:Nr,merge:Zt};var f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new it().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class p0 extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends Or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class m0 extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class g0 extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _0 extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ru(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ru(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ru(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class v0{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const x0=new v0;class Vl{constructor(e){this.manager=e!==void 0?e:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";const fr=new WeakMap;class M0 extends Vl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=xo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=fr.get(a);d===void 0&&(d=[],fr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=ds("img");function l(){u(),t&&t(this);const d=fr.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}fr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),xo.remove(`image:${e}`);const f=fr.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(d)}fr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xo.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class S0 extends Vl{constructor(e){super(e)}load(e,t,i,r){const s=new zt,a=new M0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class La extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class y0 extends La{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Mo=new it,su=new F,au=new F;class Wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mo,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===fs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ks=new F,Zs=new Qi,Gn=new F;let Rh=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ks,Zs,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ks,Zs,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ks,Zs,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ks,Zs,Gn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};const Si=new F,ou=new Se,lu=new Se;class hn extends Rh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,ou,lu),t.subVectors(lu,ou)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class b0 extends Wl{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ma*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class E0 extends La{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new b0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class w0 extends Wl{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}}class T0 extends La{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new w0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ch extends Rh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class A0 extends Wl{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class R0 extends La{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new A0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const dr=-90,pr=1;class Xl extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn(dr,pr,e,t);r.layers=this.layers,this.add(r);const s=new hn(dr,pr,e,t);s.layers=this.layers,this.add(s);const a=new hn(dr,pr,e,t);a.layers=this.layers,this.add(a);const o=new hn(dr,pr,e,t);o.layers=this.layers,this.add(o);const l=new hn(dr,pr,e,t);l.layers=this.layers,this.add(l);const c=new hn(dr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class C0 extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function cu(n,e,t,i){const r=P0(i);switch(t){case lh:return n*e;case Pl:return n*e/r.components*r.byteLength;case Ll:return n*e/r.components*r.byteLength;case Ki:return n*e*2/r.components*r.byteLength;case Dl:return n*e*2/r.components*r.byteLength;case ch:return n*e*3/r.components*r.byteLength;case qn:return n*e*4/r.components*r.byteLength;case Il:return n*e*4/r.components*r.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ra:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oo:case zo:return Math.max(n,16)*Math.max(e,8)/4;case Fo:case Bo:return Math.max(n,8)*Math.max(e,8)/2;case ko:case Go:case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ho:case ha:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fa:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(n){switch(n){case an:case rh:return{byteLength:1,components:1};case hs:case sh:case Bn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Yn:case Al:case fn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ph(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function L0(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){const d=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,d);else{f.sort(r);let p=0;for(let g=1;g<f.length;g++){const x=f[p],m=f[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){const m=f[g];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t1=`#define PI 3.141592653589793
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
} // validated`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b1=`#ifdef USE_ANISOTROPY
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,C1=`uniform sampler2D dfgLUT;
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
}`,P1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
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
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,J1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform float backgroundBlurriness;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,em=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,rm=`#define TOON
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
}`,sm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:D0,alphahash_pars_fragment:I0,alphamap_fragment:N0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:G0,begin_vertex:H0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Z0,color_fragment:$0,color_pars_fragment:Q0,color_pars_vertex:j0,color_vertex:e1,common:t1,defaultnormal_vertex:n1,displacementmap_pars_vertex:i1,displacementmap_vertex:r1,emissivemap_fragment:s1,emissivemap_pars_fragment:a1,colorspace_fragment:o1,colorspace_pars_fragment:l1,envmap_fragment:c1,envmap_common_pars_fragment:u1,envmap_pars_fragment:h1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:b1,envmap_vertex:d1,fog_vertex:p1,fog_pars_vertex:m1,fog_fragment:g1,fog_pars_fragment:_1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:x1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:S1,lights_pars_begin:y1,lights_toon_fragment:E1,lights_toon_pars_fragment:w1,lights_phong_fragment:T1,lights_phong_pars_fragment:A1,lights_physical_fragment:R1,lights_physical_pars_fragment:C1,lights_fragment_begin:P1,lights_fragment_maps:L1,lights_fragment_end:D1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:O1,map_fragment:B1,map_pars_fragment:z1,map_particle_fragment:k1,map_particle_pars_fragment:G1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:V1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:J1,normal_fragment_begin:K1,normal_fragment_maps:Z1,normal_pars_fragment:$1,normal_pars_vertex:Q1,normal_vertex:j1,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:rp,opaque_fragment:sp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:up,roughnessmap_fragment:hp,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:vp,skinning_vertex:xp,skinnormal_vertex:Mp,specularmap_fragment:Sp,specularmap_pars_fragment:yp,tonemapping_fragment:bp,tonemapping_pars_fragment:Ep,transmission_fragment:wp,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Pp,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Ip,backgroundCube_frag:Np,cube_vert:Up,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distance_vert:zp,distance_frag:kp,equirect_vert:Gp,equirect_frag:Hp,linedashed_vert:Vp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Jp,meshmatcap_vert:Kp,meshmatcap_frag:Zp,meshnormal_vert:$p,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:em,meshphysical_vert:tm,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:rm,points_vert:sm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:um};class ql extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Sh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qt(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:yr});s.uniforms.tEquirect.value=t;const a=new et(r,s),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=Yt),new Xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Lh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new et(new Qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Pi||e.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function _a(n,e,t){return new ql(n,{minFilter:Li,generateMipmaps:e,type:Bn,colorSpace:da,depthBuffer:t})}function Br(n,e,t){return new Jn({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:en,blending:yr,depthTest:!1,depthWrite:!1})}function uu(n){return Br(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hu(n){return Br(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const hm=256,fu=256,fm=512;class dm{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(dl(6/s),16),hm),o=Math.min(2*a,fu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_a(a,!1,!1),i.texture.minFilter=Yt);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pm());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===Pi||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(dl(r),fu),fm);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_a(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function pm(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ve={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Wn={basic:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Zt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Zt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Zt([ve.points,ve.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Zt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Zt([ve.common,ve.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Zt([ve.sprite,ve.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Zt([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Zt([ve.lights,ve.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Wn.physical={uniforms:Zt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const $s={r:0,b:0,g:0},mm=new it,Dh=new ke;Dh.set(-1,0,0,0,1,0,0,0,1);function gm(n,e,t,i,r,s){const a=new Le(0);let o=r===!0?0:1,l,c,u=null,d=0,f=null,p=new WeakMap,g=null;function x(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){const h=M.mapping;(h===Pi||h===Ji||h===is||h===ta)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=e.get(M)}return M}function m(R){const M=R.background;let h=p.get(R);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(R,h));const v=R.backgroundBlurriness;if(h.texture!==M||h.version!==M.pmremVersion||h.blurriness!==v){const b=M.image;if(!(b&&(M.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;g===null&&(g=new dm(n)),h.renderTarget=g.fromTexture(M,v,h.renderTarget),h.texture!==M&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),M.addEventListener("dispose",h.onTextureDispose),h.texture=M),h.version=M.pmremVersion,h.blurriness=v}return h.renderTarget.texture}function _(R){let M=!1;const h=x(R);h===null?A(a,o):h&&h.isColor&&(A(h,1),M=!0);const v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(R,M){const h=x(M);h&&h.isCubeTexture?(c===void 0&&(c=new et(new Qt(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Nr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(M.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dh),c.material.toneMapped=Ke.getTransfer(h.colorSpace)!==st,(u!==h||d!==h.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=h,d=h.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new et(new di(2,2),new Jn({name:"BackgroundMaterial",uniforms:Nr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(h.colorSpace)!==st,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||d!==h.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=h,d=h.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,M){R.getRGB($s,Th(n)),t.buffers.color.setClear($s.r,$s.g,$s.b,M,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:_,addToRenderList:S,dispose:w}}function _m(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(C,P,D,O,z){let H=!1;const k=d(C,O,D,P);s!==k&&(s=k,c(s.object)),H=p(C,O,D,z),H&&g(C,O,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(C,P,D,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function d(C,P,D,O){const z=O.wireframe===!0;let H=i[P.id];H===void 0&&(H={},i[P.id]=H);const k=C.isInstancedMesh===!0?C.id:0;let Q=H[k];Q===void 0&&(Q={},H[k]=Q);let I=Q[D.id];I===void 0&&(I={},Q[D.id]=I);let q=I[z];return q===void 0&&(q=f(l()),I[z]=q),q}function f(C){const P=[],D=[],O=[];for(let z=0;z<t;z++)P[z]=0,D[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,P,D,O){const z=s.attributes,H=P.attributes;let k=0;const Q=D.getAttributes();for(const I in Q)if(Q[I].location>=0){const ee=z[I];let re=H[I];if(re===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),ee===void 0||ee.attribute!==re||re&&ee.data!==re.data)return!0;k++}return s.attributesNum!==k||s.index!==O}function g(C,P,D,O){const z={},H=P.attributes;let k=0;const Q=D.getAttributes();for(const I in Q)if(Q[I].location>=0){let ee=H[I];ee===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor));const re={};re.attribute=ee,ee&&ee.data&&(re.data=ee.data),z[I]=re,k++}s.attributes=z,s.attributesNum=k,s.index=O}function x(){const C=s.newAttributes;for(let P=0,D=C.length;P<D;P++)C[P]=0}function m(C){_(C,0)}function _(C,P){const D=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;D[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),z[C]!==P&&(n.vertexAttribDivisor(C,P),z[C]=P)}function S(){const C=s.newAttributes,P=s.enabledAttributes;for(let D=0,O=P.length;D<O;D++)P[D]!==C[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function A(C,P,D,O,z,H,k){k===!0?n.vertexAttribIPointer(C,P,D,z,H):n.vertexAttribPointer(C,P,D,O,z,H)}function w(C,P,D,O){x();const z=O.attributes,H=D.getAttributes(),k=P.defaultAttributeValues;for(const Q in H){const I=H[Q];if(I.location>=0){let q=z[Q];if(q===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){const ee=q.normalized,re=q.itemSize,pe=e.get(q);if(pe===void 0)continue;const J=pe.buffer,oe=pe.type,Me=pe.bytesPerElement,Ce=oe===n.INT||oe===n.UNSIGNED_INT||q.gpuType===Al;if(q.isInterleavedBufferAttribute){const me=q.data,Be=me.isInterleavedBuffer===!0?me.stride:me.itemSize,bt=q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let De=0;De<I.locationSize;De++)_(I.location+De,me.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<I.locationSize;De++)m(I.location+De);n.bindBuffer(n.ARRAY_BUFFER,J);for(let De=0;De<I.locationSize;De++)A(I.location+De,re/I.locationSize,oe,ee,Be*Me,(bt+re/I.locationSize*De)*Me,Ce)}else{if(q.isInstancedBufferAttribute){for(let me=0;me<I.locationSize;me++)_(I.location+me,q.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let me=0;me<I.locationSize;me++)m(I.location+me);n.bindBuffer(n.ARRAY_BUFFER,J);for(let me=0;me<I.locationSize;me++)A(I.location+me,re/I.locationSize,oe,ee,re*Me,re/I.locationSize*me*Me,Ce)}}else if(k!==void 0){const ee=k[Q];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(I.location,ee);break;case 3:n.vertexAttrib3fv(I.location,ee);break;case 4:n.vertexAttrib4fv(I.location,ee);break;default:n.vertexAttrib1fv(I.location,ee)}}}}S()}function R(){b();for(const C in i){const P=i[C];for(const D in P){const O=P[D];for(const z in O){const H=O[z];for(const k in H)u(H[k].object),delete H[k];delete O[z]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;const P=i[C.id];for(const D in P){const O=P[D];for(const z in O){const H=O[z];for(const k in H)u(H[k].object),delete H[k];delete O[z]}}delete i[C.id]}function h(C){for(const P in i){const D=i[P];for(const O in D){const z=D[O];if(z[C.id]===void 0)continue;const H=z[C.id];for(const k in H)u(H[k].object),delete H[k];delete z[C.id]}}}function v(C){for(const P in i){const D=i[P],O=C.isInstancedMesh===!0?C.id:0,z=D[O];if(z!==void 0){for(const H in z){const k=z[H];for(const Q in k)u(k[Q].object),delete k[Q];delete z[H]}delete D[O],Object.keys(D).length===0&&delete i[P]}}}function b(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:b,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:h,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function vm(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function xm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const h=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(h){return!(h!==qn&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){const v=h===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==an&&h!==fn&&!v&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:M}}function Mm(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ni,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const S=s?0:i,A=S*4;let w=_.clippingState||null;l.value=w,w=u(g,f,A,p);for(let R=0;R!==A;++R)w[R]=t[R];_.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const _=p+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<_)&&(m=new Float32Array(_));for(let A=0,w=p;A!==x;++A,w+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const du=256,Sm=3,ym=20,Ih=256,Nh=16,bm=3,Em=new F,wm=new Le;class va{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Em}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(wm));const m=new Xl(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(du,dl(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===Ji?this._setSize(e.image.length===0?du:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=_a(e,!1,!1),i=Math.log2(e)-Sm;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_a(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Am());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Nh);for(let a=0;a<=i;a++){const o=va.lodToRoughness(a,i);if(a>i-bm)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ih*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rm());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function Tm(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ih}u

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
	`)}function Am(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nh}},`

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
	`)}function Rm(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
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
	`)}function Cm(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===is||p===ta)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new ql(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===is||p===ta,x=p===Pi||p===Ji;if(g||x){let m=t.get(f);const _=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new va(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return g&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new va(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===is?f.mapping=Pi:p===ta&&(f.mapping=Ji),f}function l(f){let p=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Pm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Nn("WebGLRenderer: "+i+" extension not supported."),r}}}function Lm(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){const x=g.index,m=g.attributes.position;let _=0;if(m===void 0)return;const S=x!==null?x.count:m.count-1,A=m.count>=65535?vh:_h,w=new A(Math.ceil(S/3)*6,1),R=w.array;if(x!==null){const h=x.array;_=x.version;for(let v=0,b=0;v<S;v+=3){const y=h[v+0],C=h[v+1],P=h[v+2];R[b++]=y,R[b++]=C,R[b++]=C,R[b++]=P,R[b++]=P,R[b++]=y}}else{_=m.version;for(let h=0,v=0;h<S;h+=3){const b=h+0,y=h+1,C=h+2;R[v++]=b,R[v++]=y,R[v++]=y,R[v++]=C,R[v++]=C,R[v++]=b}}w.version=_;const M=s.get(g);M&&e.remove(M),s.set(g,w)}function f(g){const x=s.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return s.get(g)}function p(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Dm(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*a,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Im(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Nm(n,e,t){const i=new WeakMap,r=new nt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let y=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let w=0;g===!0&&(w=1),x===!0&&(w=2),m===!0&&(w=3);let R=o.attributes.position.count*w,M=1;R>e.maxTextureSize&&(M=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const h=new Float32Array(R*M*4*d),v=new ph(h,R,M,d);v.type=fn,v.needsUpdate=!0;const b=w*4;for(let C=0;C<d;C++){const P=_[C],D=S[C],O=A[C],z=R*M*4*C;for(let H=0;H<P.count;H++){const k=H*b;g===!0&&(r.fromBufferAttribute(P,H),h[z+k+0]=r.x,h[z+k+1]=r.y,h[z+k+2]=r.z,h[z+k+3]=0),x===!0&&(r.fromBufferAttribute(D,H),h[z+k+4]=r.x,h[z+k+5]=r.y,h[z+k+6]=r.z,h[z+k+7]=0),m===!0&&(r.fromBufferAttribute(O,H),h[z+k+8]=r.x,h[z+k+9]=r.y,h[z+k+10]=r.z,h[z+k+11]=O.itemSize===4?r.w:1)}}f={count:d,texture:v,size:new Se(R,M)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Um(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Fm={[Zu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[ju]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Om(n,e,t,i,r,s){const a=new Fn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new ft;u.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const d=new p0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new et(u,d),p=new Ch(-1,1,1,-1,0,1);let g=null,x=null,m=!1,_,S=null,A=[],w=!1,R=performance.now();this.setSize=function(M,h){a.setSize(M,h),o!==null&&o.setSize(M,h),l!==null&&l.setSize(M,h);for(let v=0;v<A.length;v++){const b=A[v];b.setSize&&b.setSize(M,h)}},this.setEffects=function(M){A=M,w=A.length>0&&A[0].isRenderPass===!0;const h=a.width,v=a.height;A.length>0&&o===null&&(o=new Fn(h,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(h,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));const b=r===!0&&A.some(y=>y.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ir(h,v),s===!0&&(c.format=ri,c.type=Dr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let y=0;y<A.length;y++){const C=A[y];C.setSize&&C.setSize(h,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,h){if(m||M.toneMapping===ci&&A.length===0)return!1;if(S=h,h!==null){const v=h.width,b=h.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return w===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=ci,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=_,m=!0;const h=performance.now(),v=(h-R)/1e3;R=h;let b=a,y=o;for(let C=0;C<A.length;C++){const P=A[C];P.enabled!==!1&&(P.render(M,y,b,v),P.needsSwap!==!1&&(b=y,y=y===o?l:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},Ke.getTransfer(g)===st&&(d.defines.SRGB_TRANSFER="");const C=Fm[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(S),M.render(f,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Uh=new zt,Fh=new Ir(1,1),Oh=new yh(1),Bh=new ph,zh=new Cd,kh=new Sh,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),vu=new Float32Array(4);function zr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=pu[r];if(s===void 0&&(s=new Float32Array(r),pu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Da(n,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function Hm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;vu.set(i),n.uniformMatrix2fv(this.addr,!1,vu),Lt(t,i)}}function Vm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),Lt(t,i)}}function Wm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;gu.set(i),n.uniformMatrix4fv(this.addr,!1,gu),Lt(t,i)}}function Xm(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Jm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function Km(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Ia(n){return n.version===0&&(n.compareFunction=fh,n.needsUpdate=!0),n}function jm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ia(Fh):s=Uh,t.setTexture2D(e||s,r)}function e3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||zh,r)}function t3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ia(Oh):s=kh,t.setTextureCube(e||s,r)}function n3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Bh,r)}function i3(n){switch(n){case 5126:return Bm;case 35664:return zm;case 35665:return km;case 35666:return Gm;case 35674:return Hm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return Zm;case 36295:return $m;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}function r3(n,e){n.uniform1fv(this.addr,e)}function s3(n,e){const t=zr(e,this.size,2);n.uniform2fv(this.addr,t)}function a3(n,e){const t=zr(e,this.size,3);n.uniform3fv(this.addr,t)}function o3(n,e){const t=zr(e,this.size,4);n.uniform4fv(this.addr,t)}function l3(n,e){const t=zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c3(n,e){const t=zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u3(n,e){const t=zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function h3(n,e){n.uniform1iv(this.addr,e)}function f3(n,e){n.uniform2iv(this.addr,e)}function d3(n,e){n.uniform3iv(this.addr,e)}function p3(n,e){n.uniform4iv(this.addr,e)}function m3(n,e){n.uniform1uiv(this.addr,e)}function g3(n,e){n.uniform2uiv(this.addr,e)}function _3(n,e){n.uniform3uiv(this.addr,e)}function v3(n,e){n.uniform4uiv(this.addr,e)}function x3(n,e,t){const i=this.cache,r=e.length,s=Da(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ia(Fh):a=Uh;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function M3(n,e,t){const i=this.cache,r=e.length,s=Da(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||zh,s[a])}function S3(n,e,t){const i=this.cache,r=e.length,s=Da(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ia(Oh):a=kh;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function y3(n,e,t){const i=this.cache,r=e.length,s=Da(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Bh,s[a])}function b3(n){switch(n){case 5126:return r3;case 35664:return s3;case 35665:return a3;case 35666:return o3;case 35674:return l3;case 35675:return c3;case 35676:return u3;case 5124:case 35670:return h3;case 35667:case 35671:return f3;case 35668:case 35672:return d3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return _3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return y3}}class E3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i3(t.type)}}class w3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b3(t.type)}}class T3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const So=/(\w+)(\])?(\[|\.)?/g;function xu(n,e){n.seq.push(e),n.map[e.id]=e}function A3(n,e,t){const i=n.name,r=i.length;for(So.lastIndex=0;;){const s=So.exec(i),a=So.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){xu(t,c===void 0?new E3(o,n,e):new w3(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new T3(o),xu(t,d)),t=d}}}class aa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);A3(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Mu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const R3=37297;let C3=0;function P3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Su=new ke;function L3(n){Ke._getMatrix(Su,Ke.workingColorSpace,n);const e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case pa:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+P3(n.getShaderSource(e),o)}else return s}function D3(n,e){const t=L3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const I3={[Zu]:"Linear",[$u]:"Reinhard",[Qu]:"Cineon",[ju]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function N3(n,e){const t=I3[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qs=new F;function U3(){Ke.getLuminanceCoefficients(Qs);const n=Qs.x.toFixed(4),e=Qs.y.toFixed(4),t=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function O3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function B3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qr(n){return n!==""}function bu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const z3=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(n){return n.replace(z3,k3)}function k3(n,e){const t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ml(t)}const G3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(n){return n.replace(G3,H3)}function H3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const V3={[ts]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function W3(n){return V3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const X3={[Ji]:"ENVMAP_MODE_REFRACTION"};function q3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":X3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y3={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function J3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[n.combine]||"ENVMAP_BLENDING_NONE"}function K3(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=W3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=q3(t),d=J3(t),f=F3(t),p=O3(s),g=r.createProgram();let x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(x=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ve.tonemapping_pars_fragment:"",t.toneMapping!==ci?N3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,D3("linearToOutputTexel",t.outputColorSpace),U3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),a=ml(a),a=bu(a,t),a=Eu(a,t),o=ml(o),o=bu(o,t),o=Eu(o,t),a=wu(a),o=wu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=_+x+a,A=_+m+o,w=Mu(r,r.VERTEX_SHADER,S),R=Mu(r,r.FRAGMENT_SHADER,A);r.attachShader(g,w),r.attachShader(g,R),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(y){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",P=r.getShaderInfoLog(w)||"",D=r.getShaderInfoLog(R)||"",O=C.trim(),z=P.trim(),H=D.trim();let k=!0,Q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,w,R);else{const I=yu(r,w,"vertex"),q=yu(r,R,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+O+`
`+I+`
`+q)}else O!==""?Fe("WebGLProgram: Program Info Log:",O):(z===""||H==="")&&(Q=!1);Q&&(y.diagnostics={runnable:k,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:m}})}r.deleteShader(w),r.deleteShader(R),h=new aa(r,g),v=B3(r,g)}let h;this.getUniforms=function(){return h===void 0&&M(this),h};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,R3)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}let Z3=0;class $3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Q3(e),t.set(e,i)),i}}class Q3{constructor(e){this.id=Z3++,this.code=e,this.usedTimes=0}}function j3(n){return n===Ki||n===ha||n===fa}function e2(n,e,t,i,r,s){const a=new mh,o=new $3,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return l.add(h),h===0?"uv":`uv${h}`}function g(h,v,b,y,C,P){const D=y.fog,O=C.geometry,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?y.environment:null,H=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,k=e.get(h.envMap||z,H),Q=f[h.type];let I=i.precision;h.precision!==null&&(I=i.getMaxPrecision(h.precision),I!==h.precision&&Fe("WebGLProgram.getParameters:",h.precision,"not supported, using",I,"instead."));const q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=q!==void 0?q.length:0;let re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let pe,J,oe,Me;if(Q){const _e=Wn[Q];pe=_e.vertexShader,J=_e.fragmentShader}else{pe=h.vertexShader,J=h.fragmentShader;const _e=o.getVertexShaderStage(h),He=o.getFragmentShaderStage(h);o.update(h,_e,He),oe=_e.id,Me=He.id}const Ce=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Be=C.isInstancedMesh===!0,bt=C.isBatchedMesh===!0,De=!!h.map,rt=!!h.matcap,dt=!!k,Ye=dt&&k.isPMREMTexture===!0,Nt=!!h.aoMap,vt=!!h.lightMap,pn=!!h.bumpMap&&h.wireframe===!1,pt=!!h.normalMap,En=!!h.displacementMap,Ut=!!h.emissiveMap,on=!!h.metalnessMap,mn=!!h.roughnessMap,gn=h.anisotropy>0,G=h.clearcoat>0,_n=h.diffuseRoughness>0,mt=h.dispersion>0,gt=h.retroreflectivity>0,ce=h.iridescence>0,Rt=h.sheen>0,Ie=h.transmission>0,ze=gn&&!!h.anisotropyMap,L=G&&!!h.clearcoatMap,E=G&&!!h.clearcoatNormalMap,V=G&&!!h.clearcoatRoughnessMap,te=_n&&!!h.diffuseRoughnessMap,j=ce&&!!h.iridescenceMap,ae=ce&&!!h.iridescenceThicknessMap,ue=Rt&&!!h.sheenColorMap,Z=Rt&&!!h.sheenRoughnessMap,$=!!h.specularMap,le=!!h.specularColorMap,ye=!!h.specularIntensityMap,U=Ie&&!!h.transmissionMap,K=Ie&&!!h.thicknessMap,ne=!!h.gradientMap,se=!!h.alphaMap,de=h.alphaTest>0,ge=!!h.alphaHash,Ne=!!h.extensions;let ie=ci;h.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Ge=Ye?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ae={shaderID:Q,shaderType:h.type,shaderName:h.name,vertexShader:pe,fragmentShader:J,defines:h.defines,customVertexShaderID:oe,customFragmentShaderID:Me,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:I,batching:bt,batchingColor:bt&&C._colorsTexture!==null,instancing:Be,instancingColor:Be&&C.instanceColor!==null,instancingMorph:Be&&C.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:De,matcap:rt,envMap:dt,envMapMode:dt&&k.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ge.length-1:null,envMapSize:Ye?Ge[0].width:null,aoMap:Nt,lightMap:vt,bumpMap:pn,normalMap:pt,displacementMap:En,emissiveMap:Ut,normalMapObjectSpace:pt&&h.normalMapType===od,normalMapTangentSpace:pt&&h.normalMapType===fl,packedNormalMap:pt&&h.normalMapType===fl&&j3(h.normalMap.format),metalnessMap:on,roughnessMap:mn,anisotropy:gn,anisotropyMap:ze,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:_n,diffuseRoughnessMap:te,dispersion:mt,retroreflection:gt,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:ae,sheen:Rt,sheenColorMap:ue,sheenRoughnessMap:Z,specularMap:$,specularColorMap:le,specularIntensityMap:ye,transmission:Ie,transmissionMap:U,thicknessMap:K,gradientMap:ne,opaque:h.transparent===!1&&h.blending===ns&&h.alphaToCoverage===!1,alphaMap:se,alphaTest:de,alphaHash:ge,combine:h.combine,mapUv:De&&p(h.map.channel),aoMapUv:Nt&&p(h.aoMap.channel),lightMapUv:vt&&p(h.lightMap.channel),bumpMapUv:pn&&p(h.bumpMap.channel),normalMapUv:pt&&p(h.normalMap.channel),displacementMapUv:En&&p(h.displacementMap.channel),emissiveMapUv:Ut&&p(h.emissiveMap.channel),metalnessMapUv:on&&p(h.metalnessMap.channel),roughnessMapUv:mn&&p(h.roughnessMap.channel),anisotropyMapUv:ze&&p(h.anisotropyMap.channel),clearcoatMapUv:L&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(h.sheenRoughnessMap.channel),specularMapUv:$&&p(h.specularMap.channel),specularColorMapUv:le&&p(h.specularColorMap.channel),specularIntensityMapUv:ye&&p(h.specularIntensityMap.channel),transmissionMapUv:U&&p(h.transmissionMap.channel),thicknessMapUv:K&&p(h.thicknessMap.channel),alphaMapUv:se&&p(h.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||gn),vertexNormals:!!O.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(De||se),fog:!!D,useFog:h.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&h.map.isVideoTexture===!0&&Ke.getTransfer(h.map.colorSpace)===st,decodeVideoTextureEmissive:Ut&&h.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(h.emissiveMap.colorSpace)===st,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===sn,flipSided:h.side===en,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Ne&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&h.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function x(h){const v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(const b in h.defines)v.push(b),v.push(h.defines[b]);return h.isRawShaderMaterial===!1&&(m(v,h),_(v,h)),v.push(h.customProgramCacheKey),v.join()}function m(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapPMREM),h.push(v.envMapMaxLod),h.push(v.envMapSize),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.diffuseRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.numSunLights),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numSunLightShadows),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbeGrids),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function _(h,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function S(h){const v=f[h.type];let b;if(v){const y=Wn[v];b=Ah.clone(y.uniforms)}else b=h.uniforms;return b}function A(h,v){let b=u.get(v);return b!==void 0?++b.usedTimes:(b=new K3(n,v,h,r),c.push(b),u.set(v,b)),b}function w(h){if(--h.usedTimes===0){const v=c.indexOf(h);c[v]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function R(h){o.remove(h)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:M}}function t2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function n2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Au(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ru(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,m,_){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:_},n[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=g,S.materialVariant=a(f),S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=m,S.group=_),e++,S}function l(f,p,g,x,m,_,S){S.reversedDepth===!0&&(m=-m);const A=o(f,p,g,x,m,_);g.transmission>0?i.push(A):g.transparent===!0?r.push(A):t.push(A)}function c(f,p,g,x,m,_){const S=o(f,p,g,x,m,_);g.transmission>0?i.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||n2),i.length>1&&i.sort(p||Au),r.length>1&&r.sort(p||Au)}function d(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function i2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Ru,n.set(i,[a])):r>=s.length?(a=new Ru,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function r2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Le};break;case"SpotLight":t={position:new F,direction:new F,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function s2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let a2=0;function o2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l2(n){const e=new r2,t=s2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new it,a=new it;function o(c){let u=0,d=0,f=0,p=0,g=0,x=0,m=0,_=0,S=0,A=0,w=0,R=0,M=0,h=0,v=0,b=0;c.sort(o2);for(let C=0,P=c.length;C<P;C++){const D=c[C],O=D.color,z=D.intensity,H=D.distance;let k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ki?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*z,d+=O.g*z,f+=O.b*z;else if(D.isSunLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const I=D.shadow,q=t.get(D);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=k;const ee=I.getViewportCount();for(let re=0;re<ee;re++)i.sunShadowMatrix[x+re]=I.getMatrix(re),i.sunShadowCascade[x+re]=I._cascadeData[re];x+=ee,g++}i.sun[p]=Q,p++}else if(D.isDirectionalLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const I=D.shadow,q=t.get(D);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize=I.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=Q,m++}else if(D.isSpotLight){const Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(O).multiplyScalar(z),Q.distance=H,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[S]=Q;const I=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,I.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[S]=I.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize=I.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=k,h++}S++}else if(D.isRectAreaLight){const Q=e.get(D);Q.color.copy(O).multiplyScalar(z),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=Q,A++}else if(D.isPointLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const I=D.shadow,q=t.get(D);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize=I.mapSize,q.shadowCameraNear=I.camera.near,q.shadowCameraFar=I.camera.far,i.pointShadow[_]=q,i.pointShadowMap[_]=k,i.pointShadowMatrix[_]=D.shadow.matrix,M++}i.point[_]=Q,_++}else if(D.isHemisphereLight){const Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(z),Q.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[w]=Q,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const y=i.hash;(y.sunLength!==p||y.directionalLength!==m||y.pointLength!==_||y.spotLength!==S||y.rectAreaLength!==A||y.hemiLength!==w||y.numSunShadows!==g||y.numDirectionalShadows!==R||y.numPointShadows!==M||y.numSpotShadows!==h||y.numSpotMaps!==v)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=_,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=h,i.spotShadowMap.length=h,i.spotLightMatrix.length=h+v-b,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=b,y.sunLength=p,y.directionalLength=m,y.pointLength=_,y.spotLength=S,y.rectAreaLength=A,y.hemiLength=w,y.numSunShadows=g,y.numDirectionalShadows=R,y.numPointShadows=M,y.numSpotShadows=h,y.numSpotMaps=v,i.version=a2++)}function l(c,u){let d=0,f=0,p=0,g=0,x=0,m=0;const _=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const w=c[S];if(w.isSunLight){const R=i.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(_),d++}else if(w.isDirectionalLight){const R=i.directional[f];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(_),f++}else if(w.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(_),g++}else if(w.isRectAreaLight){const R=i.rectArea[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(_),a.identity(),s.copy(w.matrixWorld),s.premultiply(_),a.extractRotation(s),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(_),p++}else if(w.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:i}}function Cu(n){const e=new l2(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c2(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Cu(n),e.set(r,[o])):s>=a.length?(o=new Cu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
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
}`,f2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],d2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Pu=new it,Yr=new F,yo=new F;function p2(n,e,t){let i=new ps;const r=new Se,s=new Se,a=new nt,o=new g0,l=new _0,c={},u=t.maxTextureSize,d={[Yi]:en,[en]:Yi,[sn]:sn},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:u2,fragmentShader:h2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new ft;g.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let _=this.type;this.render=function(M,h,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Bf&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);const b=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(yr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=_!==this.type;D&&h.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=M.length;O<z;O++){const H=M[O],k=H.shadow;if(k===void 0){Fe("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const Q=k.getFrameExtents();r.multiply(Q),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,k.mapSize.y=s.y));const I=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=I,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$r){if(H.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Fn(r.x,r.y,{format:Ki,type:Bn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Ir(r.x,r.y,fn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mt,k.map.depthTexture.magFilter=Mt}else H.isPointLight?(k.map=new ql(r.x),k.map.depthTexture=new yh(r.x,Yn)):(k.map=new Fn(r.x,r.y),k.map.depthTexture=new Ir(r.x,r.y,Yn)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=fi,this.type===ts?(k.map.depthTexture.compareFunction=I?hh:uh,k.map.depthTexture.minFilter=Yt,k.map.depthTexture.magFilter=Yt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mt,k.map.depthTexture.magFilter=Mt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,v);const ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let re=0;re<q;re++){const pe=k.getCamera(re);if(H.isPointLight){const J=k.camera,oe=k.matrix,Me=H.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),Yr.setFromMatrixPosition(H.matrixWorld),J.position.copy(Yr),yo.copy(J.position),yo.add(f2[re]),J.up.copy(d2[re]),J.lookAt(yo),J.updateMatrixWorld(),oe.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Pu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Pu,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,re),n.clear();else{re===0&&(n.setRenderTarget(k.map),n.clear());const J=k.getViewport(re);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),P.viewport(a)}i=k.getFrustum(re),w(h,v,pe,H,ee,this.type)}k.isPointLightShadow!==!0&&this.type===$r&&S(k,v),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,C)};function S(M,h){const v=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Fn(r.x,r.y,{format:Ki,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(h,null,v,f,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(h,null,v,p,x,null)}function A(M,h,v,b){let y=null;const C=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)y=C;else if(y=v.isPointLight===!0?l:o,n.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){const P=y.uuid,D=h.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let z=O[D];z===void 0&&(z=y.clone(),O[D]=z,h.addEventListener("dispose",R)),y=z}if(y.visible=h.visible,y.wireframe=h.wireframe,b===$r?y.side=h.shadowSide!==null?h.shadowSide:h.side:y.side=h.shadowSide!==null?h.shadowSide:d[h.side],y.alphaMap=h.alphaMap,y.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,y.map=h.map,y.clipShadows=h.clipShadows,y.clippingPlanes=h.clippingPlanes,y.clipIntersection=h.clipIntersection,y.displacementMap=h.displacementMap,y.displacementScale=h.displacementScale,y.displacementBias=h.displacementBias,y.wireframeLinewidth=h.wireframeLinewidth,y.linewidth=h.linewidth,v.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const P=n.properties.get(y);P.light=v}return y}function w(M,h,v,b,y,C){if(M.visible===!1)return;if(M.layers.test(y)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===$r)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const O=e.update(M),z=M.material;if(Array.isArray(z)){const H=O.groups;for(let k=0,Q=H.length;k<Q;k++){const I=H[k],q=z[I.materialIndex];if(q&&q.visible){const ee=A(M,q,b,C);M.onBeforeShadow(n,M,h,v,O,ee,I),n.renderBufferDirect(v,null,O,ee,M,I),M.onAfterShadow(n,M,h,v,O,ee,I)}}}else if(z.visible){const H=A(M,z,b,C);M.onBeforeShadow(n,M,h,v,O,H,null),n.renderBufferDirect(v,null,O,H,M,null),M.onAfterShadow(n,M,h,v,O,H,null)}}const D=M.children;for(let O=0,z=D.length;O<z;O++)w(D[O],h,v,b,y,C)}function R(M){M.target.removeEventListener("dispose",R);for(const v in c){const b=c[v],y=M.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}function m2(n,e){function t(){let U=!1;const K=new nt;let ne=null;const se=new nt(0,0,0,0);return{setMask:function(de){ne!==de&&!U&&(n.colorMask(de,de,de,de),ne=de)},setLocked:function(de){U=de},setClear:function(de,ge,Ne,ie,Ge){Ge===!0&&(de*=ie,ge*=ie,Ne*=ie),K.set(de,ge,Ne,ie),se.equals(K)===!1&&(n.clearColor(de,ge,Ne,ie),se.copy(K))},reset:function(){U=!1,ne=null,se.set(-1,0,0,0)}}}function i(){let U=!1,K=!1,ne=null,se=null,de=null;return{setReversed:function(ge){if(K!==ge){const Ne=e.get("EXT_clip_control");ge?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),K=ge;const ie=de;de=null,this.setClear(ie)}},getReversed:function(){return K},setTest:function(ge){ge?me(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!U&&(n.depthMask(ge),ne=ge)},setFunc:function(ge){if(K&&(ge=vd[ge]),se!==ge){switch(ge){case Ro:n.depthFunc(n.NEVER);break;case Co:n.depthFunc(n.ALWAYS);break;case Po:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case Lo:n.depthFunc(n.EQUAL);break;case Do:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case No:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ge}},setLocked:function(ge){U=ge},setClear:function(ge){de!==ge&&(de=ge,K&&(ge=1-ge),n.clearDepth(ge))},reset:function(){U=!1,ne=null,se=null,de=null,K=!1}}}function r(){let U=!1,K=null,ne=null,se=null,de=null,ge=null,Ne=null,ie=null,Ge=null;return{setTest:function(Ae){U||(Ae?me(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Ae){K!==Ae&&!U&&(n.stencilMask(Ae),K=Ae)},setFunc:function(Ae,_e,He){(ne!==Ae||se!==_e||de!==He)&&(n.stencilFunc(Ae,_e,He),ne=Ae,se=_e,de=He)},setOp:function(Ae,_e,He){(ge!==Ae||Ne!==_e||ie!==He)&&(n.stencilOp(Ae,_e,He),ge=Ae,Ne=_e,ie=He)},setLocked:function(Ae){U=Ae},setClear:function(Ae){Ge!==Ae&&(n.clearStencil(Ae),Ge=Ae)},reset:function(){U=!1,K=null,ne=null,se=null,de=null,ge=null,Ne=null,ie=null,Ge=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},d={},f={},p=new WeakMap,g=[],x=null,m=!1,_=null,S=null,A=null,w=null,R=null,M=null,h=null,v=new Le(0,0,0),b=0,y=!1,C=null,P=null,D=null,O=null,z=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Q=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(I)[1]),k=Q>=1):I.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),k=Q>=2);let q=null,ee={};const re=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),J=new nt().fromArray(re),oe=new nt().fromArray(pe);function Me(U,K,ne,se){const de=new Uint8Array(4),ge=n.createTexture();n.bindTexture(U,ge),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ne;Ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(K+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return ge}const Ce={};Ce[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(us),pt(!1),En(bc),me(n.CULL_FACE),vt(yr);function me(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Be(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function bt(U,K){return U===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[U]===K?!1:(n.bindFramebuffer(U,K),f[U]=K,!0)}function De(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),f[U]||null}function rt(U,K){let ne=g,se=!1;if(U){ne=p.get(K),ne===void 0&&(ne=[],p.set(K,ne));const de=U.textures;if(ne.length!==de.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Ne=de.length;ge<Ne;ge++)ne[ge]=n.COLOR_ATTACHMENT0+ge;ne.length=de.length,se=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,se=!0);se&&n.drawBuffers(ne)}function dt(U){return x!==U?(n.useProgram(U),x=U,!0):!1}const Ye={[gr]:n.FUNC_ADD,[kf]:n.FUNC_SUBTRACT,[Gf]:n.FUNC_REVERSE_SUBTRACT};Ye[Hf]=n.MIN,Ye[Vf]=n.MAX;const Nt={[Wf]:n.ZERO,[Xf]:n.ONE,[qf]:n.SRC_COLOR,[Yu]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[Zf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Yf]:n.ONE_MINUS_SRC_COLOR,[Ju]:n.ONE_MINUS_SRC_ALPHA,[$f]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[jf]:n.CONSTANT_COLOR,[ed]:n.ONE_MINUS_CONSTANT_COLOR,[td]:n.CONSTANT_ALPHA,[nd]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(U,K,ne,se,de,ge,Ne,ie,Ge,Ae){if(U===yr){m===!0&&(Be(n.BLEND),m=!1);return}if(m===!1&&(me(n.BLEND),m=!0),U!==zf){if(U!==_||Ae!==y){if((S!==gr||R!==gr)&&(n.blendEquation(n.FUNC_ADD),S=gr,R=gr),Ae)switch(U){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",U);break}else switch(U){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",U);break}A=null,w=null,M=null,h=null,v.set(0,0,0),b=0,_=U,y=Ae}return}de=de||K,ge=ge||ne,Ne=Ne||se,(K!==S||de!==R)&&(n.blendEquationSeparate(Ye[K],Ye[de]),S=K,R=de),(ne!==A||se!==w||ge!==M||Ne!==h)&&(n.blendFuncSeparate(Nt[ne],Nt[se],Nt[ge],Nt[Ne]),A=ne,w=se,M=ge,h=Ne),(ie.equals(v)===!1||Ge!==b)&&(n.blendColor(ie.r,ie.g,ie.b,Ge),v.copy(ie),b=Ge),_=U,y=!1}function pn(U,K){U.side===sn?Be(n.CULL_FACE):me(n.CULL_FACE);let ne=U.side===en;K&&(ne=!ne),pt(ne),U.blending===ns&&U.transparent===!1?vt(yr):vt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const se=U.stencilWrite;o.setTest(se),se&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),on(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function En(U){U!==Ff?(me(n.CULL_FACE),U!==P&&(U===bc?n.cullFace(n.BACK):U===Of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),P=U}function Ut(U){U!==D&&(k&&n.lineWidth(U),D=U)}function on(U,K,ne){U?(me(n.POLYGON_OFFSET_FILL),(O!==K||z!==ne)&&(O=K,z=ne,a.getReversed()&&(K=-K,ne=-ne),n.polygonOffset(K,ne))):Be(n.POLYGON_OFFSET_FILL)}function mn(U){U?me(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function gn(U){U===void 0&&(U=n.TEXTURE0+H-1),q!==U&&(n.activeTexture(U),q=U)}function G(U,K,ne){ne===void 0&&(q===null?ne=n.TEXTURE0+H-1:ne=q);let se=ee[ne];se===void 0&&(se={type:void 0,texture:void 0},ee[ne]=se),(se.type!==U||se.texture!==K)&&(q!==ne&&(n.activeTexture(ne),q=ne),n.bindTexture(U,K||Ce[U]),se.type=U,se.texture=K)}function _n(){const U=ee[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ce(){try{n.texSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Rt(){try{n.texSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ie(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function E(){try{n.texStorage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function V(){try{n.texImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function te(){try{n.texImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function j(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function ae(U,K){d[U]!==K&&(n.pixelStorei(U,K),d[U]=K)}function ue(U){J.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Z(U){oe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function $(U,K){let ne=c.get(K);ne===void 0&&(ne=new WeakMap,c.set(K,ne));let se=ne.get(U);se===void 0&&(se=n.getUniformBlockIndex(K,U.name),n.uniformBlockBinding(K,se,se),ne.set(U,se))}function le(U,K,ne){const de=c.get(K).get(U);l[de]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ne),l[de]=ne)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,ee={},f={},l={},p=new WeakMap,g=[],x=null,m=!1,_=null,S=null,A=null,w=null,R=null,M=null,h=null,v=new Le(0,0,0),b=0,y=!1,C=null,P=null,D=null,O=null,z=null,J.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:me,disable:Be,bindFramebuffer:bt,getBoundFramebuffer:De,drawBuffers:rt,useProgram:dt,setBlending:vt,setMaterial:pn,setFlipSided:pt,setCullFace:En,setLineWidth:Ut,setPolygonOffset:on,setScissorTest:mn,activeTexture:gn,bindTexture:G,unbindTexture:_n,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:V,texImage3D:te,pixelStorei:ae,getParameter:j,updateUBOMapping:$,uniformBlockBinding:le,texStorage2D:L,texStorage3D:E,texSubImage2D:ce,texSubImage3D:Rt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:ze,scissor:ue,viewport:Z,reset:ye}}function g2(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,d=new Set;let f;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(L=>g.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,E){return m?new OffscreenCanvas(L,E):ds("canvas")}function S(L,E,V){let te=1;const j=ze(L);if((j.width>V||j.height>V)&&(te=V/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ae=Math.floor(te*j.width),ue=Math.floor(te*j.height);f===void 0&&(f=_(ae,ue));const Z=E?_(ae,ue):f;return Z.width=ae,Z.height=ue,Z.getContext("2d").drawImage(L,0,0,ae,ue),Fe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+ue+")."),Z}else return"data"in L&&Fe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function A(L){return L.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,E,V,te,j,ae=!1){if(L!==null){if(n[L]!==void 0)return n[L];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&ue&&(Z=ue.R16_EXT),V===n.SHORT&&ue&&(Z=ue.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),E===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&ue&&(Z=ue.RG16_EXT),V===n.SHORT&&ue&&(Z=ue.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&ue&&(Z=ue.RGB16_EXT),V===n.SHORT&&ue&&(Z=ue.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),E===n.RGBA){const $=ae?pa:Ke.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=$===st?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ue&&(Z=ue.RGBA16_EXT),V===n.SHORT&&ue&&(Z=ue.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function h(L,E){let V;return L?E===null||E===Yn||E===Dr?V=n.DEPTH24_STENCIL8:E===fn?V=n.DEPTH32F_STENCIL8:E===hs&&(V=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yn||E===Dr?V=n.DEPTH_COMPONENT24:E===fn?V=n.DEPTH_COMPONENT32F:E===hs&&(V=n.DEPTH_COMPONENT16),V}function v(L,E){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mt&&L.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=new WeakRef(L);i.get(L).__ref=E,g.add(E),x.register(L,E,E)}function y(L){const E=i.get(L).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function C(L){D(L.target)}function P(L){O(L.target)}function D(L){L.removeEventListener("dispose",C),y(L),H(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function O(L){L.removeEventListener("dispose",P),y(L),Q(L)}function z(){for(const L of g){const E=L.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):D(E))}g.clear(),d.clear()}function H(L){const E=i.get(L);if(E.__webglInit===void 0)return;const V=L.source,te=p.get(V);if(te){const j=te[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(L),Object.keys(te).length===0&&p.delete(V)}i.remove(L)}function k(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const V=L.source,te=p.get(V);delete te[E.__cacheKey],a.memory.textures--}function Q(L){const E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();const V=L.depthTexture;if(V&&V.renderTarget===L&&D(V),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ae=0;ae<E.__webglFramebuffer[j].length;ae++)n.deleteFramebuffer(E.__webglFramebuffer[j][ae]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const te=L.textures;for(let j=0,ae=te.length;j<ae;j++){const ue=i.get(te[j]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(te[j])}i.remove(L)}let I=0;function q(){I=0}function ee(){return I}function re(L){I=L}function pe(){const L=I;return L>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),I+=1,L}function J(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function oe(L,E){const V=i.get(L);if(L.isVideoTexture&&Rt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const te=L.image;if(te===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(V,L,E);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function Me(L,E){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){vt(V,L,E);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Ce(L,E){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){vt(V,L,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function me(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){pn(V,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}const Be={[Lr]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},bt={[Mt]:n.NEAREST,[Va]:n.NEAREST_MIPMAP_NEAREST,[Ac]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[sd]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},De={[cd]:n.NEVER,[fh]:n.ALWAYS,[ud]:n.LESS,[uh]:n.LEQUAL,[hd]:n.EQUAL,[hh]:n.GEQUAL,[fd]:n.GREATER,[dd]:n.NOTEQUAL};function rt(L,E){let V=E.magFilter,te=E.minFilter;if(E.type===fn&&E.format!==fi&&E.format!==ri&&e.has("OES_texture_float_linear")===!1&&((V!==Mt||te!==Mt&&te!==Va)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Mt,te=te!==Mt&&te!==Yt&&E.mipmaps.length>0?Va:Mt),n.texParameteri(L,n.TEXTURE_WRAP_S,Be[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Be[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Be[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,bt[V]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,bt[te]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mt||E.minFilter!==Ac&&E.minFilter!==Li||E.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function dt(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",C),b(E));const te=E.source;let j=p.get(te);j===void 0&&(j={},p.set(te,j));const ae=J(E);if(ae!==L.__cacheKey){j[ae]===void 0&&(j[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[ae].usedTimes++;const ue=j[L.__cacheKey];ue!==void 0&&(j[L.__cacheKey].usedTimes--,ue.usedTimes===0&&k(E)),L.__cacheKey=ae,L.__webglTexture=j[ae].texture}return V}function Ye(L,E,V){return Math.floor(Math.floor(L/V)/E)}function Nt(L,E,V,te){const ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,te,E.data);else{ae.sort((ye,U)=>ye.start-U.start);let ue=0;for(let ye=1;ye<ae.length;ye++){const U=ae[ue],K=ae[ye],ne=U.start+U.count,se=Ye(K.start,E.width,4),de=Ye(U.start,E.width,4);K.start<=ne+1&&se===de&&Ye(K.start+K.count-1,E.width,4)===se?U.count=Math.max(U.count,K.start+K.count-U.start):(++ue,ae[ue]=K)}ae.length=ue+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ye=0,U=ae.length;ye<U;ye++){const K=ae[ye],ne=Math.floor(K.start/4),se=Math.ceil(K.count/4),de=ne%E.width,ge=Math.floor(ne/E.width),Ne=se,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,de,ge,Ne,ie,V,te,E.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function vt(L,E,V){let te=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=n.TEXTURE_3D);const j=dt(L,E),ae=E.source;t.bindTexture(te,L.__webglTexture,n.TEXTURE0+V);const ue=i.get(ae);if(ae.version!==ue.__version||j===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ie=Ke.getPrimaries(Ke.workingColorSpace),Ge=E.colorSpace===Ei?null:Ke.getPrimaries(E.colorSpace),Ae=E.colorSpace===Ei||ie===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let $=S(E.image,!1,r.maxTextureSize);$=Ie(E,$);const le=s.convert(E.format,E.colorSpace),ye=s.convert(E.type);let U=M(E.internalFormat,le,ye,E.normalized,E.colorSpace,E.isVideoTexture);rt(te,E);let K;const ne=E.mipmaps,se=E.isVideoTexture!==!0,de=ue.__version===void 0||j===!0,ge=ae.dataReady,Ne=v(E,$);if(E.isDepthTexture)U=h(E.format===ri,E.type),de&&(se?t.texStorage2D(n.TEXTURE_2D,1,U,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,U,$.width,$.height,0,le,ye,null));else if(E.isDataTexture)if(ne.length>0){se&&de&&t.texStorage2D(n.TEXTURE_2D,Ne,U,ne[0].width,ne[0].height);for(let ie=0,Ge=ne.length;ie<Ge;ie++)K=ne[ie],se?ge&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,K.width,K.height,le,ye,K.data):t.texImage2D(n.TEXTURE_2D,ie,U,K.width,K.height,0,le,ye,K.data);E.generateMipmaps=!1}else se?(de&&t.texStorage2D(n.TEXTURE_2D,Ne,U,$.width,$.height),ge&&Nt(E,$,le,ye)):t.texImage2D(n.TEXTURE_2D,0,U,$.width,$.height,0,le,ye,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){se&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,U,ne[0].width,ne[0].height,$.depth);for(let ie=0,Ge=ne.length;ie<Ge;ie++)if(K=ne[ie],E.format!==qn)if(le!==null)if(se){if(ge)if(E.layerUpdates.size>0){const Ae=cu(K.width,K.height,E.format,E.type);for(const _e of E.layerUpdates){const He=K.data.subarray(_e*Ae/K.data.BYTES_PER_ELEMENT,(_e+1)*Ae/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,_e,K.width,K.height,1,le,He)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,$.depth,le,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,U,K.width,K.height,$.depth,0,K.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,$.depth,le,ye,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,U,K.width,K.height,$.depth,0,le,ye,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{se&&de&&t.texStorage2D(n.TEXTURE_2D,Ne,U,ne[0].width,ne[0].height);for(let ie=0,Ge=ne.length;ie<Ge;ie++)K=ne[ie],E.format!==qn?le!==null?se?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,K.width,K.height,le,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,U,K.width,K.height,0,K.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ge&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,K.width,K.height,le,ye,K.data):t.texImage2D(n.TEXTURE_2D,ie,U,K.width,K.height,0,le,ye,K.data)}else if(E.isDataArrayTexture)if(se){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,U,$.width,$.height,$.depth),ge)if(E.layerUpdates.size>0){const ie=cu($.width,$.height,E.format,E.type);for(const Ge of E.layerUpdates){const Ae=$.data.subarray(Ge*ie/$.data.BYTES_PER_ELEMENT,(Ge+1)*ie/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,$.width,$.height,1,le,ye,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,le,ye,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,$.width,$.height,$.depth,0,le,ye,$.data);else if(E.isData3DTexture)se?(de&&t.texStorage3D(n.TEXTURE_3D,Ne,U,$.width,$.height,$.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,le,ye,$.data)):t.texImage3D(n.TEXTURE_3D,0,U,$.width,$.height,$.depth,0,le,ye,$.data);else if(E.isFramebufferTexture){if(de)if(se)t.texStorage2D(n.TEXTURE_2D,Ne,U,$.width,$.height);else{let ie=$.width,Ge=$.height;for(let Ae=0;Ae<Ne;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,U,ie,Ge,0,le,ye,null),ie>>=1,Ge>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ie){ie.appendChild($),d.add(E),ie.onpaint=He=>{const Et=He.changedElements;for(const wn of d)Et.includes(wn.image)&&(wn.needsUpdate=!0)},ie.requestPaint();return}let Ge;try{Ge=ie.getElementImageDefaultSize($)}catch(He){if(He.name!=="InvalidStateError")throw He;ie.requestPaint();return}const Ae=Math.ceil(Ge.width),_e=Math.ceil(Ge.height);if(Ae===0||_e===0)return;(de||L.__width!==Ae||L.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ae,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ae,L.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Ae,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&de){const ie=ze(ne[0]);t.texStorage2D(n.TEXTURE_2D,Ne,U,ie.width,ie.height)}for(let ie=0,Ge=ne.length;ie<Ge;ie++)K=ne[ie],se?ge&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,le,ye,K):t.texImage2D(n.TEXTURE_2D,ie,U,le,ye,K);E.generateMipmaps=!1}else if(se){if(de){const ie=ze($);t.texStorage2D(n.TEXTURE_2D,Ne,U,ie.width,ie.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,ye,$)}else t.texImage2D(n.TEXTURE_2D,0,U,le,ye,$);A(E)&&E.mipmapsAutoUpdate===!0&&w(te),ue.__version=ae.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function pn(L,E,V){if(E.image.length!==6)return;const te=dt(L,E),j=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const ae=i.get(j);if(j.version!==ae.__version||te===!0){t.activeTexture(n.TEXTURE0+V);const ue=Ke.getPrimaries(Ke.workingColorSpace),Z=E.colorSpace===Ei?null:Ke.getPrimaries(E.colorSpace),$=E.colorSpace===Ei||ue===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const le=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,U=[];for(let _e=0;_e<6;_e++)!le&&!ye?U[_e]=S(E.image[_e],!0,r.maxCubemapSize):U[_e]=ye?E.image[_e].image:E.image[_e],U[_e]=Ie(E,U[_e]);const K=U[0],ne=s.convert(E.format,E.colorSpace),se=s.convert(E.type);let de=M(E.internalFormat,ne,se,E.normalized,E.colorSpace);const ge=E.isVideoTexture!==!0,Ne=ae.__version===void 0||te===!0,ie=j.dataReady;let Ge=v(E,K);rt(n.TEXTURE_CUBE_MAP,E);let Ae;if(E.isDepthTexture){if(de=h(E.format===ri,E.type),Ne)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,K.width,K.height,0,ne,se,null)}else if(le){ge&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,de,K.width,K.height);for(let _e=0;_e<6;_e++){Ae=U[_e].mipmaps;for(let He=0;He<Ae.length;He++){const Et=Ae[He];E.format!==qn?ne!==null?ge?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,Et.width,Et.height,ne,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,de,Et.width,Et.height,0,Et.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,Et.width,Et.height,ne,se,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,de,Et.width,Et.height,0,ne,se,Et.data)}}}else{if(Ae=E.mipmaps,ge&&Ne){Ae.length>0&&Ge++;const _e=ze(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,de,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ye){ge?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,U[_e].width,U[_e].height,ne,se,U[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,U[_e].width,U[_e].height,0,ne,se,U[_e].data);for(let He=0;He<Ae.length;He++){const wn=Ae[He].image[_e].image;ge?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,wn.width,wn.height,ne,se,wn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,de,wn.width,wn.height,0,ne,se,wn.data)}}else{ge?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne,se,U[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,ne,se,U[_e]);for(let He=0;He<Ae.length;He++){const Et=Ae[He];ge?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ne,se,Et.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,de,ne,se,Et.image[_e])}}}A(E)&&E.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ae.__version=j.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function pt(L,E,V,te,j,ae){const ue=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),$=M(V.internalFormat,ue,Z,V.normalized,V.colorSpace),le=i.get(E),ye=i.get(V);if(ye.__renderTarget=E,!le.__hasExternalTextures){const U=Math.max(1,E.width>>ae),K=Math.max(1,E.height>>ae);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ae,$,U,K,E.depth,0,ue,Z,null):t.texImage2D(j,ae,$,U,K,0,ue,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,j,ye.__webglTexture,0,gt(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,j,ye.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function En(L,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const te=E.depthTexture,j=te&&te.isDepthTexture?te.type:null,ae=h(E.stencilBuffer,j),ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),ae,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,L)}else{const te=E.textures;for(let j=0;j<te.length;j++){const ae=te[j],ue=s.convert(ae.format,ae.colorSpace),Z=s.convert(ae.type),$=M(ae.internalFormat,ue,Z,ae.normalized,ae.colorSpace);ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),$,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(L,E,V){const te=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(E.depthTexture);j.__renderTarget=E;const ae=te?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||ae.width!==E.width||ae.height!==E.height)&&(ae.width=E.width,ae.height=E.height,E.depthTexture.needsUpdate=!0),te?me(E.depthTexture,0):oe(E.depthTexture,0);const ue=j.__webglTexture,Z=gt(E),$=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,le=E.depthTexture.format===ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===fi)ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,$,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,le,$,ue,0);else if(E.depthTexture.format===ri)ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,$,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,le,$,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(L){const E=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const te=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=te}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let te=0;te<6;te++)Ut(E.__webglFramebuffer[te],L,te);else L.texture.mipmaps.length>0?Ut(E.__webglFramebuffer[0],L,0):Ut(E.__webglFramebuffer,L,0);else if(V){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=n.createRenderbuffer(),En(E.__webglDepthbuffer[te],L,!1);else{const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ae)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),En(E.__webglDepthbuffer,L,!1);else{const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mn(L,E,V){const te=i.get(L);E!==void 0&&pt(te.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&on(L)}function gn(L){const E=L.texture,V=i.get(L),te=i.get(E);L.addEventListener("dispose",P),b(L);const j=L.textures,ae=L.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=E.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let $=0;$<E.mipmaps.length;$++)V.__webglFramebuffer[Z][$]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ue)for(let Z=0,$=j.length;Z<$;Z++){const le=i.get(j[Z]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ce(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const $=j[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const le=s.convert($.format,$.colorSpace),ye=s.convert($.type),U=M($.internalFormat,le,ye,$.normalized,$.colorSpace,L.isXRRenderTarget===!0),K=gt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),En(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),rt(n.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)pt(V.__webglFramebuffer[Z][$],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else pt(V.__webglFramebuffer[Z],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(E)?w(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Z=0,$=j.length;Z<$;Z++){const le=j[Z],ye=i.get(le);let U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,ye.__webglTexture),rt(U,le),pt(V.__webglFramebuffer,L,le,n.COLOR_ATTACHMENT0+Z,U,0),A(le)&&w(U)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),rt(Z,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)pt(V.__webglFramebuffer[$],L,E,n.COLOR_ATTACHMENT0,Z,$);else pt(V.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,Z,0);A(E)?w(Z):E.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&on(L)}function G(L){const E=L.textures;for(let V=0,te=E.length;V<te;V++){const j=E[V];if(A(j)&&j.mipmapsAutoUpdate===!0){const ae=R(L),ue=i.get(j).__webglTexture;t.bindTexture(ae,ue),w(ae),t.unbindTexture()}}}const _n=[];function mt(L){if(L.samples>0){if(ce(L)===!1){const E=L.textures,V=L.width,te=L.height;let j=n.COLOR_BUFFER_BIT;const ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(L),Z=E.length>1;if(Z)for(let le=0;le<E.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<E.length;le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const ye=i.get(E[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,V,te,0,0,V,te,j,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+le),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_n.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let le=0;le<E.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const ye=i.get(E[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(L){return Math.min(r.maxSamples,L.samples)}function ce(L){const E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Rt(L){const E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Ie(L,E){const V=L.colorSpace,te=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==da&&V!==Ei&&(Ke.getTransfer(V)===st?(te!==qn||j!==an)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),E}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=q,this.getTextureUnits=ee,this.setTextureUnits=re,this.setTexture2D=oe,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=me,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ce,this.dispose=z}function _2(n,e){function t(i,r=Ei){let s;const a=Ke.getTransfer(r);if(i===an)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return n.BYTE;if(i===sh)return n.SHORT;if(i===hs)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===qn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===ri)return n.DEPTH_STENCIL;if(i===Pl)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===na||i===ia||i===ra||i===sa)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Oo||i===Bo||i===zo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===Go||i===Ho||i===Vo||i===Wo||i===ha||i===Xo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ko||i===Go)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ho)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vo)return s.COMPRESSED_R11_EAC;if(i===Wo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ha)return s.COMPRESSED_RG11_EAC;if(i===Xo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qo||i===Yo||i===Jo||i===Ko||i===Zo||i===$o||i===Qo||i===jo||i===el||i===tl||i===nl||i===il||i===rl||i===sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===ol||i===ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===al)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===ul||i===fa||i===hl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x2=`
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

}`;class M2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new bh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jn({vertexShader:v2,fragmentShader:x2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S2 extends $i{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new M2,_={},S=t.getContextAttributes();let A=null,w=null;const R=[],M=[],h=new Se;let v=null,b=null;const y=new hn;y.viewport=new nt;const C=new hn;C.viewport=new nt;const P=[y,C],D=new C0;let O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=R[J];return oe===void 0&&(oe=new eo,R[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=R[J];return oe===void 0&&(oe=new eo,R[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=R[J];return oe===void 0&&(oe=new eo,R[J]=oe),oe.getHandSpace()};function H(J){const oe=M.indexOf(J.inputSource);if(oe===-1)return;const Me=R[oe];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<R.length;J++){const oe=M[J];oe!==null&&(M[J]=null,R[J].disconnect(oe))}O=null,z=null,m.reset();for(const J in _)delete _[J];if(e.setRenderTarget(A),p=null,f=null,d=null,r=null,w=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(h.width,h.height,!1),b!==null){const J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(h),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=S.stencil?ri:fi,Ce=S.stencil?Dr:Yn);const Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Be),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Fn(f.textureWidth,f.textureHeight,{format:qn,type:an,depthTexture:new Ir(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Fn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let oe=0;oe<J.removed.length;oe++){const Me=J.removed[oe],Ce=M.indexOf(Me);Ce>=0&&(M[Ce]=null,R[Ce].disconnect(Me))}for(let oe=0;oe<J.added.length;oe++){const Me=J.added[oe];let Ce=M.indexOf(Me);if(Ce===-1){for(let Be=0;Be<R.length;Be++)if(Be>=M.length){M.push(Me),Ce=Be;break}else if(M[Be]===null){M[Be]=Me,Ce=Be;break}if(Ce===-1)break}const me=R[Ce];me&&me.connect(Me)}}function I(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let oe=J.near,Me=J.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),D.near=C.near=y.near=oe,D.far=C.far=y.far=Me,(O!==D.near||z!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,z=D.far),D.layers.mask=J.layers.mask|6,y.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;const Ce=J.parent,me=D.cameras;I(D,Ce);for(let Be=0;Be<me.length;Be++)I(me[Be],Ce);D.projectionMatrix.copy(y.projectionMatrix),D.projectionMatrixInverse.copy(y.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),q(J,D,Ce)};function q(J,oe,Me){Me===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ma*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return _[J]};let ee=null;function re(J,oe){if(u=oe.getViewerPose(c||a),g=oe,u!==null){const Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Ce=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let De=0;De<Me.length;De++){const rt=Me[De];let dt=null;if(p!==null)dt=p.getViewport(rt);else{const Nt=d.getViewSubImage(f,rt);dt=Nt.viewport,De===0&&(e.setRenderTargetTextures(w,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(w))}let Ye=P[De];Ye===void 0&&(Ye=new hn,Ye.layers.enable(De),Ye.viewport=new nt,P[De]=Ye),Ye.matrix.fromArray(rt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(rt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(dt.x,dt.y,dt.width,dt.height),De===0&&(D.matrix.copy(Ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(Ye)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const De=d.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&m.init(De,r.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let De=0;De<Me.length;De++){const rt=Me[De].camera;if(rt){let dt=_[rt];dt||(dt=new bh,_[rt]=dt);const Ye=d.getCameraImage(rt);dt.sourceTexture=Ye}}}}for(let Me=0;Me<R.length;Me++){const Ce=M[Me],me=R[Me];Ce!==null&&me!==void 0&&me.update(Ce,oe,c||a)}ee&&ee(J,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}const pe=new Ph;pe.setAnimationLoop(re),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}}const y2=new it,Gh=new ke;Gh.set(-1,0,0,0,1,0,0,0,1);function b2(n,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Th(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function r(m,_,S,A,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),f(m,_),_.isMeshPhysicalMaterial&&p(m,_,w)):_.isMeshMatcapMaterial?(s(m,_),g(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),x(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,S,A):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===en&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===en&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const S=e.get(_),A=S.envMap,w=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(y2.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gh),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,S,A){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*S,m.scale.value=A*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,S){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===en&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){const S=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function E2(n,e,t,i){let r={},s={};function a(S,A){const w=A.program;i.uniformBlockBinding(S,w,r[S.id])}function o(S,A){let w=r[S.id];w===void 0&&(g(S),w=l(S),r[S.id]=w,S.addEventListener("dispose",m));const R=A.program;i.updateUBOMapping(S,R);const M=e.render.frame;s[S.id]!==M&&(c(S),s[S.id]=M)}function l(S){const A=n.createBuffer(),w=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=r[S.id],w=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,h=w.length;M<h;M++){const v=w[M];if(Array.isArray(v))for(let b=0,y=v.length;b<y;b++)u(v[b],M,b,R);else u(v,M,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,w,R){if(f(S,A,w,R)===!0){const M=S.__offset,h=S.value;if(Array.isArray(h)){let v=0;for(let b=0;b<h.length;b++){const y=h[b],C=x(y,!0);d(y,S.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(h,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function d(S,A,w){typeof S=="number"||typeof S=="boolean"?A[w]=S:S.isMatrix3?(A[w]=S.elements[0],A[w+1]=S.elements[1],A[w+2]=S.elements[2],A[w+3]=0,A[w+4]=S.elements[3],A[w+5]=S.elements[4],A[w+6]=S.elements[5],A[w+7]=0,A[w+8]=S.elements[6],A[w+9]=S.elements[7],A[w+10]=S.elements[8],A[w+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-w),w):S.toArray(A,w)}function f(S,A,w,R){const M=S.value,h=A+"_"+w;if(Array.isArray(M)){R[h]===void 0&&(R[h]=[]);const v=R[h];let b=!1;for(let y=0;y<M.length;y++)p(M[y],v,y)===!0&&(b=!0);return b}return p(M,R,h)}function p(S,A,w){if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:ArrayBuffer.isView(S)?A[w]=S.slice():A[w]=S.clone(),!0;{const R=A[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function g(S){const A=S.uniforms;let w=0;const R=16;for(let h=0,v=A.length;h<v;h++){const b=Array.isArray(A[h])?A[h]:[A[h]];for(let y=0,C=b.length;y<C;y++){const P=b[y],D=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(A[h])||Array.isArray(P.value);let z=w;for(let k=0,Q=D.length;k<Q;k++){const I=D[k],q=x(I,O),ee=w%R,re=ee%q.boundary,pe=ee+re;w+=re,pe!==0&&R-pe<q.storage&&(w+=R-pe),k===0&&(z=w),w+=q.storage}const H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((w-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}const M=w%R;return M>0&&(w+=R-M),S.__size=w,S.__cache={},this}function x(S,A){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function _(){for(const S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:_}}const w2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function T2(){return Hn===null&&(Hn=new Ra(w2,16,16,Ki,Bn),Hn.name="DFG_LUT",Hn.minFilter=Yt,Hn.magFilter=Yt,Hn.wrapS=ai,Hn.wrapT=ai,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class A2{constructor(e={}){const{canvas:t=gd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,m=new Set([Il,Dl,Ll]),_=new Set([an,Yn,hs,Dr,Rl,Cl]),S=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let R=null,M=null;const h=[],v=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let C=!1,P=null,D=null,O=null,z=null;this._outputColorSpace=$t;let H=0,k=0,Q=null,I=-1,q=null;const ee=new nt,re=new nt;let pe=null;const J=new Le(0);let oe=0,Me=t.width,Ce=t.height,me=1,Be=null,bt=null;const De=new nt(0,0,Me,Ce),rt=new nt(0,0,Me,Ce);let dt=!1;const Ye=new ps,Nt=new Ol;let vt=!1,pn=!1;const pt=new it,En=new F,Ut=new nt,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mn=!1;function gn(){return Q===null?me:1}let G=i;function _n(T,B){return t.getContext(T,B)}let mt,gt,ce,Rt,Ie,ze,L,E,V,te,j,ae,ue,Z,$,le,ye,U,K,ne,se,de,ge;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",_e,!1),G===null){const B="webgl2";if(G=_n(B,T),G===null)throw _n(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(T){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Qe("WebGLRenderer: "+T.message),T}function Ne(){mt=new Pm(G),mt.init(),se=new _2(G,mt),gt=new xm(G,mt,e,se),ce=new m2(G,mt),gt.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),D=G.createFramebuffer(),O=G.createFramebuffer(),z=G.createFramebuffer(),Rt=new Im(G),Ie=new t2,ze=new g2(G,mt,ce,Ie,gt,se,Rt),L=new Cm(y),E=new L0(G),de=new _m(G,E),V=new Lm(G,E,Rt,de),te=new Um(G,V,E,de,Rt),U=new Nm(G,gt,ze),$=new Mm(Ie),j=new e2(y,L,mt,gt,de,$),ae=new b2(y,Ie),ue=new i2,Z=new c2(mt),ye=new gm(y,L,ce,te,g,l),le=new p2(y,te,gt),ge=new E2(G,Rt,gt,ce),K=new vm(G,mt,Rt),ne=new Dm(G,mt,Rt),Rt.programs=j.programs,y.capabilities=gt,y.extensions=mt,y.properties=Ie,y.renderLists=ue,y.shadowMap=le,y.state=ce,y.info=Rt}x!==an&&(b=new Om(x,t.width,t.height,o,r,s));const ie=new S2(y,G);this.xr=ie,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T===void 0||T===me||(me=T,this.setSize(Me,Ce,!1))},this.getSize=function(T){return T.set(Me,Ce)},this.setSize=function(T,B,Y=!0){if(ie.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Ce=B,t.width=Math.floor(T*me),t.height=Math.floor(B*me),Y===!0&&(t.style.width=T+"px",t.style.height=B+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Me*me,Ce*me).floor()},this.setDrawingBufferSize=function(T,B,Y){Me=T,Ce=B,me=Y,t.width=Math.floor(T*Y),t.height=Math.floor(B*Y),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===an){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,B,Y,W){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,B,Y,W),ce.viewport(ee.copy(De).multiplyScalar(gn()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,B,Y,W){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,B,Y,W),ce.scissor(re.copy(rt).multiplyScalar(gn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){ce.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let W=0;if(T){let X=!1;if(Q!==null){const he=Q.texture.format;X=m.has(he)}if(X){const he=Q.texture.type,be=_.has(he),fe=ye.getClearColor(),xe=ye.getClearAlpha(),Re=fe.r,Ue=fe.g,Je=fe.b;be?(S[0]=Re,S[1]=Ue,S[2]=Je,S[3]=xe,G.clearBufferuiv(G.COLOR,0,S)):(A[0]=Re,A[1]=Ue,A[2]=Je,A[3]=xe,G.clearBufferiv(G.COLOR,0,A))}else W|=G.COLOR_BUFFER_BIT}B&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),b!==null&&b.dispose(),ye.dispose(),ue.dispose(),Z.dispose(),ze.dispose(),Ie.dispose(),L.dispose(),te.dispose(),V.dispose(),de.dispose(),ge.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",dc),ie.removeEventListener("sessionend",pc),Ui.stop()};function Ge(T){T.preventDefault(),Pc("WebGLRenderer: Context Lost."),C=!0}function Ae(){Pc("WebGLRenderer: Context Restored."),C=!1;const T=Rt.autoReset,B=le.enabled,Y=le.autoUpdate,W=le.needsUpdate,X=le.type;Ne(),Rt.autoReset=T,le.enabled=B,le.autoUpdate=Y,le.needsUpdate=W,le.type=X}function _e(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function He(T){const B=T.target;B.removeEventListener("dispose",He),Et(B)}function Et(T){wn(T),Ie.remove(T)}function wn(T){const B=Ie.get(T).programs;B!==void 0&&(B.forEach(function(Y){j.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,W,X,he){B===null&&(B=on);const be=X.isMesh&&X.matrixWorld.determinantAffine()<0,fe=Lf(T,B,Y,W,X);ce.setMaterial(W,be);let xe=Y.index,Re=1;if(W.wireframe===!0){if(xe=V.getWireframeAttribute(Y),xe===void 0)return;Re=2}const Ue=Y.drawRange,Je=Y.attributes.position;let we=Ue.start*Re,Xe=(Ue.start+Ue.count)*Re;he!==null&&(we=Math.max(we,he.start*Re),Xe=Math.min(Xe,(he.start+he.count)*Re)),xe!==null?(we=Math.max(we,0),Xe=Math.min(Xe,xe.count)):Je!=null&&(we=Math.max(we,0),Xe=Math.min(Xe,Je.count));const xt=Xe-we;if(xt<0||xt===1/0)return;de.setup(X,W,fe,Y,xe);let ut,lt=K;if(xe!==null&&(ut=E.get(xe),lt=ne,lt.setIndex(ut)),X.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*gn()),lt.setMode(G.LINES)):lt.setMode(G.TRIANGLES);else if(X.isLine){let Gt=W.linewidth;Gt===void 0&&(Gt=1),ce.setLineWidth(Gt*gn()),X.isLineSegments?lt.setMode(G.LINES):X.isLineLoop?lt.setMode(G.LINE_LOOP):lt.setMode(G.LINE_STRIP)}else X.isPoints?lt.setMode(G.POINTS):X.isSprite&&lt.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Gt=X._multiDrawStarts,Ee=X._multiDrawCounts,Jt=X._multiDrawCount,$e=xe?E.get(xe).bytesPerElement:1,Fi=Ie.get(W).currentProgram.getUniforms();for(let Ht=0;Ht<Jt;Ht++)Fi.setValue(G,"_gl_DrawID",Ht),lt.render(Gt[Ht]/$e,Ee[Ht])}else if(X.isInstancedMesh)lt.renderInstances(we,xt,X.count);else if(Y.isInstancedBufferGeometry){const Gt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ee=Math.min(Y.instanceCount,Gt);lt.renderInstances(we,xt,Ee)}else lt.render(we,xt)};function fc(T,B,Y,W){P!==null&&T.isNodeMaterial&&P.setObject(W,T),vt===!0&&$.setState(T,Y,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,kr(T,B,W),T.side=Yi,T.needsUpdate=!0,kr(T,B,W),T.side=sn):kr(T,B,W)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),P!==null&&P.renderStart(T,B,Y),M=Z.get(Y),M.init(B),v.push(M),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),pn=this.localClippingEnabled,vt=$.init(this.clippingPlanes,pn),vt===!0&&$.setGlobalState(this.clippingPlanes,B),P!==null&&le.render(M.state.shadowsArray,Y,B);const W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const he=X.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){const fe=he[be];fc(fe,Y,B,X),W.add(fe)}else fc(he,Y,B,X),W.add(he)}),M=v.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(T,B,Y=null){const W=this.compile(T,B,Y);return new Promise(X=>{function he(){if(W.forEach(function(be){const xe=Ie.get(be).currentProgram;(xe===void 0||xe.isReady())&&W.delete(be)}),W.size===0){X(T);return}setTimeout(he,10)}mt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Ga=null;function Cf(T){Ga&&Ga(T)}function dc(){Ui.stop()}function pc(){Ui.start()}const Ui=new Ph;Ui.setAnimationLoop(Cf),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(T){Ga=T,ie.setAnimationLoop(T),T===null?Ui.stop():Ui.start()},ie.addEventListener("sessionstart",dc),ie.addEventListener("sessionend",pc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(T,B);const Y=ie.enabled===!0&&ie.isPresenting===!0,W=b!==null&&(Q===null||Y)&&b.begin(y,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,Q),M=Z.get(T,v.length),M.init(B),M.state.textureUnits=ze.getTextureUnits(),v.push(M),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Nt.setFromArrayCamera(B):Ye.setFromProjectionMatrix(pt,In,B.reversedDepth),pn=this.localClippingEnabled,vt=$.init(this.clippingPlanes,pn),R=ue.get(T,h.length),R.init(),h.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const be=y.xr.getDepthSensingMesh();be!==null&&Ha(be,B,-1/0,y.sortObjects)}Ha(T,B,0,y.sortObjects),R.finish(),P!==null&&P.updateLights(M.state.lightsArray),y.sortObjects===!0&&R.sort(Be,bt),mn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,mn&&ye.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),vt===!0&&$.beginShadows();const X=M.state.shadowsArray;if(le.render(X,T,B),vt===!0&&$.endShadows(),(W&&b.hasRenderPass())===!1){const be=R.opaque,fe=R.transmissive;if(M.setupLights(),B.isArrayCamera){const xe=B.cameras;if(fe.length>0)for(let Re=0,Ue=xe.length;Re<Ue;Re++){const Je=xe[Re];gc(be,fe,T,Je)}mn&&ye.render(T);for(let Re=0,Ue=xe.length;Re<Ue;Re++){const Je=xe[Re];mc(R,T,Je,Je.viewport)}}else fe.length>0&&gc(be,fe,T,B),mn&&ye.render(T),mc(R,T,B)}Q!==null&&k===0&&(ze.updateMultisampleRenderTarget(Q),ze.updateRenderTargetMipmap(Q)),W&&b.end(y),T.isScene===!0&&T.onAfterRender(y,T,B),de.resetDefaultState(),I=-1,q=null,v.pop(),v.length>0?(M=v[v.length-1],ze.setTextureUnits(M.state.textureUnits),vt===!0&&$.setGlobalState(y.clippingPlanes,M.state.camera)):M=null,h.pop(),h.length>0?R=h[h.length-1]:R=null,P!==null&&P.renderEnd()};function Ha(T,B,Y,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){const be=B.isArrayCamera?Nt:Ye;if(!T.frustumCulled||T.intersectsFrustum(be)){W&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);const fe=te.update(T),xe=T.material;xe.visible&&R.push(T,fe,xe,Y,Ut.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const be=B.isArrayCamera?Nt:Ye;if(!T.frustumCulled||T.intersectsFrustum(be)){const fe=te.update(T),xe=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ut.copy(fe.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(xe)){const Re=fe.groups;for(let Ue=0,Je=Re.length;Ue<Je;Ue++){const we=Re[Ue],Xe=xe[we.materialIndex];Xe&&Xe.visible&&R.push(T,fe,Xe,Y,Ut.z,we,B)}}else xe.visible&&R.push(T,fe,xe,Y,Ut.z,null,B)}}}const he=T.children;for(let be=0,fe=he.length;be<fe;be++)Ha(he[be],B,Y,W)}function mc(T,B,Y,W){const{opaque:X,transmissive:he,transparent:be}=T;M.setupLightsView(Y),vt===!0&&$.setGlobalState(y.clippingPlanes,Y),W&&ce.viewport(ee.copy(W)),X.length>0&&bs(X,B,Y),he.length>0&&bs(he,B,Y),be.length>0&&bs(be,B,Y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function gc(T,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){const we=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Fn(1,1,{generateMipmaps:!0,type:we?Bn:an,minFilter:Li,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const he=M.state.transmissionRenderTarget[W.id],be=W.viewport||ee;he.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);const fe=y.getRenderTarget(),xe=y.getActiveCubeFace(),Re=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(J),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),mn&&ye.render(Y);const Ue=y.toneMapping;y.toneMapping=ci;const Je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),vt===!0&&$.setGlobalState(y.clippingPlanes,W),bs(T,Y,W),ze.updateMultisampleRenderTarget(he),ze.updateRenderTargetMipmap(he),mt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Xe=0,xt=B.length;Xe<xt;Xe++){const ut=B[Xe],{object:lt,geometry:Gt,material:Ee,group:Jt}=ut;if(Ee.side===sn&&lt.layers.test(W.layers)){const $e=Ee.side;Ee.side=en,Ee.needsUpdate=!0,_c(lt,Y,W,Gt,Ee,Jt),Ee.side=$e,Ee.needsUpdate=!0,we=!0}}we===!0&&(ze.updateMultisampleRenderTarget(he),ze.updateRenderTargetMipmap(he))}y.setRenderTarget(fe,xe,Re),y.setClearColor(J,oe),Je!==void 0&&(W.viewport=Je),y.toneMapping=Ue}function bs(T,B,Y){const W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,he=T.length;X<he;X++){const be=T[X],{object:fe,geometry:xe,group:Re}=be;let Ue=be.material;Ue.allowOverride===!0&&W!==null&&(Ue=W),fe.layers.test(Y.layers)&&_c(fe,B,Y,xe,Ue,Re)}}function _c(T,B,Y,W,X,he){P!==null&&X.isNodeMaterial&&P.setObject(T,X),T.onBeforeRender(y,B,Y,W,X,he),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(y,B,Y,W,T,he),X.transparent===!0&&X.side===sn&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,y.renderBufferDirect(Y,B,W,X,T,he),X.side=Yi,X.needsUpdate=!0,y.renderBufferDirect(Y,B,W,X,T,he),X.side=sn):y.renderBufferDirect(Y,B,W,X,T,he),T.onAfterRender(y,B,Y,W,X,he)}function vc(T){let B=0;for(const Y of T)Y.texture!==null&&B++;return B}function kr(T,B,Y){B.isScene!==!0&&(B=on);const W=Ie.get(T),X=M.state.lights,he=M.state.shadowsArray,be=X.state.version,fe=j.getParameters(T,X.state,he,B,Y,M.state.lightProbeGridArray),xe=j.getProgramCacheKey(fe);let Re=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=L.get(T.envMap||W.environment,Ue),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",He),Re=new Map,W.programs=Re,W.programVariants=new Map);let Je=Re.get(xe);if(Je!==void 0){if(W.currentProgram===Je&&W.lightsStateVersion===be)return Mc(T,fe),Je}else fe.uniforms=j.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Y,fe),T.onBeforeCompile(fe,y),Je=j.acquireProgram(fe,xe),Re.set(xe,Je),W.uniforms=fe.uniforms;const we=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=$.uniform),Mc(T,fe),W.needsLights=If(T),W.lightsStateVersion=be,W.needsLights&&(we.ambientLightColor.value=X.state.ambient,we.sunLights.value=X.state.sun,we.sunLightShadows.value=X.state.sunShadow,we.directionalLights.value=X.state.directional,we.directionalLightShadows.value=X.state.directionalShadow,we.spotLights.value=X.state.spot,we.spotLightShadows.value=X.state.spotShadow,we.rectAreaLights.value=X.state.rectArea,we.ltc_1.value=X.state.rectAreaLTC1,we.ltc_2.value=X.state.rectAreaLTC2,we.pointLights.value=X.state.point,we.pointLightShadows.value=X.state.pointShadow,we.hemisphereLights.value=X.state.hemi,we.sunShadowMatrix.value=X.state.sunShadowMatrix,we.sunShadowCascade.value=X.state.sunShadowCascade,we.directionalShadowMatrix.value=X.state.directionalShadowMatrix,we.spotLightMatrix.value=X.state.spotLightMatrix,we.spotLightMap.value=X.state.spotLightMap,we.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=vc(M.state.lightProbeGridArray),W.currentProgram=Je,W.uniformsList=null,Je}function Pf(T,B,Y,W,X){const he=Ie.get(T),be=he.currentProgram.id+","+W+","+X;let fe=he.programVariants.get(be);return fe===void 0?(fe=kr(T,B,Y),he.programVariants.set(be,fe)):(he.currentProgram=fe,he.uniformsList=null,he.outputColorSpace=W,he.toneMapping=X),fe}function xc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=aa.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Mc(T,B){const Y=Ie.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Lf(T,B,Y,W,X){B.isScene!==!0&&(B=on),ze.resetTextureUnits();const he=B.fog,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,fe=Q===null?y.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ke.workingColorSpace,xe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Re=L.get(W.envMap||be,xe),Ue=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Je=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),we=!!Y.morphAttributes.position,Xe=!!Y.morphAttributes.normal,xt=!!Y.morphAttributes.color;let ut=ci;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ut=y.toneMapping);const lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Gt=lt!==void 0?lt.length:0,Ee=Ie.get(W),Jt=M.state.lights;if(vt===!0&&(pn===!0||T!==q)){const ht=T===q&&W.id===I;$.setState(W,T,ht)}let $e=!1,Fi=!1;W.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Jt.state.version||X.isBatchedMesh&&Ee.batching===!1||!X.isBatchedMesh&&Ee.batching===!0||X.isBatchedMesh&&Ee.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ee.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ee.instancing===!1||!X.isInstancedMesh&&Ee.instancing===!0||X.isSkinnedMesh&&Ee.skinning===!1||!X.isSkinnedMesh&&Ee.skinning===!0||X.isInstancedMesh&&Ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ee.instancingMorph===!1&&X.morphTexture!==null||Ee.envMap!==Re||W.fog===!0&&Ee.fog!==he||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==$.numPlanes||Ee.numIntersection!==$.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==Je||Ee.morphTargets!==we||Ee.morphNormals!==Xe||Ee.morphColors!==xt||Ee.morphTargetsCount!==Gt||Ee.numLightProbeGrids!==vc(M.state.lightProbeGridArray)?$e=!0:(Ee.outputColorSpace!==fe||Ee.toneMapping!==ut)&&(Fi=!0):($e=!0,Ee.__version=W.version);let Ht=Ee.currentProgram;($e===!0||Fi===!0)&&(Ht=Fi===!0?Pf(W,B,X,fe,ut):kr(W,B,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,Ht,Ee));let Es=!1,_i=!1,Oi=!1;const Ze=Ht.getUniforms(),Dt=Ee.uniforms;if(ce.useProgram(Ht.program)&&(Es=!0,_i=!0,Oi=!0),W.id!==I&&(I=W.id,_i=!0),Es||q!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ze.setValue(G,"projectionMatrix",T.projectionMatrix),Ze.setValue(G,"viewMatrix",T.matrixWorldInverse);const Ct=Ze.map.cameraPosition;Ct!==void 0&&Ct.setValue(G,En.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&Ze.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ze.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,_i=!0,Oi=!0)}if(Ee.needsLights&&(Jt.state.sunShadowMap.length>0&&Ze.setValue(G,"sunShadowMap",Jt.state.sunShadowMap,ze),Jt.state.directionalShadowMap.length>0&&Ze.setValue(G,"directionalShadowMap",Jt.state.directionalShadowMap,ze),Jt.state.spotShadowMap.length>0&&Ze.setValue(G,"spotShadowMap",Jt.state.spotShadowMap,ze),Jt.state.pointShadowMap.length>0&&Ze.setValue(G,"pointShadowMap",Jt.state.pointShadowMap,ze)),X.isSkinnedMesh){Ze.setOptional(G,X,"bindMatrix"),Ze.setOptional(G,X,"bindMatrixInverse");const ht=X.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Ze.setValue(G,"boneTexture",ht.boneTexture,ze))}X.isBatchedMesh&&(Ze.setOptional(G,X,"batchingTexture"),Ze.setValue(G,"batchingTexture",X._matricesTexture,ze),Ze.setOptional(G,X,"batchingIdTexture"),Ze.setValue(G,"batchingIdTexture",X._indirectTexture,ze),Ze.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&Ze.setValue(G,"batchingColorTexture",X._colorsTexture,ze));const Tn=Y.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&U.update(X,Y,Ht),(_i||Ee.receiveShadow!==X.receiveShadow)&&(Ee.receiveShadow=X.receiveShadow,Ze.setValue(G,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Dt.envMapIntensity.value=B.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=T2()),_i){if(Ze.setValue(G,"toneMappingExposure",y.toneMappingExposure),Ee.needsLights&&Df(Dt,Oi),he&&W.fog===!0&&ae.refreshFogUniforms(Dt,he),ae.refreshMaterialUniforms(Dt,W,me,Ce,M.state.transmissionRenderTarget[T.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const ht=w;let Ct=0;for(const zn of M.state.lightProbeGridArray)zn.texture!==null&&(ht.textures[Ct]=zn.texture,ht.min[Ct]=zn.boundingBox.min,ht.max[Ct]=zn.boundingBox.max,ht.resolution[Ct]=zn.resolution,ht.intensity[Ct]=zn.intensity,Ct++);for(const zn in ht)ht[zn].length=Ct;Dt.probesSH.value=ht.textures,Dt.probesMin.value=ht.min,Dt.probesMax.value=ht.max,Dt.probesResolution.value=ht.resolution,Dt.probesIntensity.value=ht.intensity}aa.upload(G,xc(Ee),Dt,ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(aa.upload(G,xc(Ee),Dt,ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ze.setValue(G,"center",X.center),Ze.setValue(G,"modelViewMatrix",X.modelViewMatrix),Ze.setValue(G,"normalMatrix",X.normalMatrix),Ze.setValue(G,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const ht=W.uniformsGroups;for(let Ct=0,zn=ht.length;Ct<zn;Ct++){const yc=ht[Ct];ge.update(yc,Ht),ge.bind(yc,Ht)}}return Ht}function Df(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function If(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,B,Y){const W=Ie.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=B,Ie.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Y=Ie.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){Q=T,H=B,k=Y;let W=null,X=!1,he=!1;if(T){const fe=Ie.get(T);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(G.FRAMEBUFFER,fe.__webglFramebuffer),ee.copy(T.viewport),re.copy(T.scissor),pe=T.scissorTest,ce.viewport(ee),ce.scissor(re),ce.setScissorTest(pe),I=-1;return}else if(fe.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(fe.__hasExternalTextures)ze.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ue=T.depthTexture;if(fe.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}const xe=T.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(he=!0);const Re=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[B])?W=Re[B][Y]:W=Re[B],X=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?W=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?W=Re[Y]:W=Re,ee.copy(T.viewport),re.copy(T.scissor),pe=T.scissorTest}else ee.copy(De).multiplyScalar(me).round(),re.copy(rt).multiplyScalar(me).round(),pe=dt;if(Y!==0&&(W=D),ce.bindFramebuffer(G.FRAMEBUFFER,W)&&ce.drawBuffers(T,W),ce.viewport(ee),ce.scissor(re),ce.setScissorTest(pe),X){const fe=Ie.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe.__webglTexture,Y)}else if(he){const fe=B;for(let xe=0;xe<T.textures.length;xe++){const Re=Ie.get(T.textures[xe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+xe,Re.__webglTexture,Y,fe)}}else if(T!==null&&Y!==0){const fe=Ie.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fe.__webglTexture,Y)}I=-1};function Sc(T){const B=Ie.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=gt.textureFormatReadable(T.format),B.__typeReadable=gt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Y,W,X,he,be,fe=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(xe=xe[be]),Array.isArray(xe)&&(xe=xe[0]),xe){const Re=ce.getBoundFramebuffer(G.READ_FRAMEBUFFER);ce.bindFramebuffer(G.READ_FRAMEBUFFER,xe);try{const Ue=T.textures[fe],Je=Ue.format,we=Ue.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);const Xe=Sc(Ue);if(Xe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&Y>=0&&Y<=T.height-X&&G.readPixels(B,Y,W,X,se.convert(Je),se.convert(we),he)}finally{ce.bindFramebuffer(G.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,W,X,he,be,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(xe=xe[be]),Array.isArray(xe)&&(xe=xe[0]),xe)if(B>=0&&B<=T.width-W&&Y>=0&&Y<=T.height-X){const Re=ce.getBoundFramebuffer(G.READ_FRAMEBUFFER);ce.bindFramebuffer(G.READ_FRAMEBUFFER,xe);const Ue=T.textures[fe],Je=Ue.format,we=Ue.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);const Xe=Sc(Ue);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,xt),G.bufferData(G.PIXEL_PACK_BUFFER,he.byteLength,G.STREAM_READ),G.readPixels(B,Y,W,X,se.convert(Je),se.convert(we),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(G.READ_FRAMEBUFFER,Re);const ut=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await _d(G,ut,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,xt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,he),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(xt),G.deleteSync(ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){const W=Math.pow(2,-Y),X=Math.floor(T.image.width*W),he=Math.floor(T.image.height*W),be=B!==null?B.x:0,fe=B!==null?B.y:0;ze.setTexture2D(T,0),ce.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,be,fe,X,he),ce.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,W=null,X=0,he=0){let be,fe,xe,Re,Ue,Je,we,Xe,xt;const ut=T.isCompressedTexture?T.mipmaps[he]:T.image;if(Y!==null)be=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,xe=Y.isBox3?Y.max.z-Y.min.z:1,Re=Y.min.x,Ue=Y.min.y,Je=Y.isBox3?Y.min.z:0;else{const Ze=Math.pow(2,-X);be=Math.floor(T.width*Ze),fe=Math.floor(T.height*Ze),T.isDataArrayTexture?xe=ut.depth:T.isData3DTexture?xe=Math.floor(ut.depth*Ze):xe=1,Re=0,Ue=0,Je=0}W!==null?(we=W.x,Xe=W.y,xt=W.z):(we=0,Xe=0,xt=0);const lt=se.convert(B.format),Gt=se.convert(B.type);let Ee;B.isData3DTexture?(ze.setTexture3D(B,0),Ee=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Ee=G.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Ee=G.TEXTURE_2D),ce.activeTexture(G.TEXTURE0),ce.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ce.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ce.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const Jt=ce.getParameter(G.UNPACK_ROW_LENGTH),$e=ce.getParameter(G.UNPACK_IMAGE_HEIGHT),Fi=ce.getParameter(G.UNPACK_SKIP_PIXELS),Ht=ce.getParameter(G.UNPACK_SKIP_ROWS),Es=ce.getParameter(G.UNPACK_SKIP_IMAGES);ce.pixelStorei(G.UNPACK_ROW_LENGTH,ut.width),ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut.height),ce.pixelStorei(G.UNPACK_SKIP_PIXELS,Re),ce.pixelStorei(G.UNPACK_SKIP_ROWS,Ue),ce.pixelStorei(G.UNPACK_SKIP_IMAGES,Je);const _i=T.isDataArrayTexture||T.isData3DTexture,Oi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Ze=Ie.get(T),Dt=Ie.get(B),Tn=Ie.get(Ze.__renderTarget),ht=Ie.get(Dt.__renderTarget);ce.bindFramebuffer(G.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Ct=0;Ct<xe;Ct++)_i&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,X,Je+Ct),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,he,xt+Ct)),G.blitFramebuffer(Re,Ue,Re+be,Ue+fe,we,Xe,we+be,Xe+fe,G.DEPTH_BUFFER_BIT,G.NEAREST);ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ie.has(T)){const Ze=Ie.get(T),Dt=Ie.get(B);ce.bindFramebuffer(G.READ_FRAMEBUFFER,O),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let Tn=0;Tn<xe;Tn++)_i?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.__webglTexture,X,Je+Tn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ze.__webglTexture,X),Oi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,he,xt+Tn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,he),X!==0?G.blitFramebuffer(Re,Ue,Re+be,Ue+fe,we,Xe,we+be,Xe+fe,G.COLOR_BUFFER_BIT,G.NEAREST):Oi?G.copyTexSubImage3D(Ee,he,we,Xe,xt+Tn,Re,Ue,be,fe):G.copyTexSubImage2D(Ee,he,we,Xe,Re,Ue,be,fe);ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Oi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Ee,he,we,Xe,xt,be,fe,xe,lt,Gt,ut.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ee,he,we,Xe,xt,ut.width,ut.height,xe,lt,ut.data):G.texSubImage3D(Ee,he,we,Xe,xt,be,fe,xe,lt,Gt,ut):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,he,we,Xe,be,fe,lt,Gt,ut.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,he,we,Xe,ut.width,ut.height,lt,ut.data):G.texSubImage2D(G.TEXTURE_2D,he,we,Xe,be,fe,lt,Gt,ut);ce.pixelStorei(G.UNPACK_ROW_LENGTH,Jt),ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$e),ce.pixelStorei(G.UNPACK_SKIP_PIXELS,Fi),ce.pixelStorei(G.UNPACK_SKIP_ROWS,Ht),ce.pixelStorei(G.UNPACK_SKIP_IMAGES,Es),he===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ee),ce.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){H=0,k=0,Q=null,ce.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function Hh(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new ft;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in s){const d=Lu(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const g=Lu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Lu(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?fn:u.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new hi(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const x=u.getComponent(f,g);o.setComponent(f+d,g,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const R2=new Float64Array(1);new Int32Array(R2.buffer);const Xt=(n,e,t)=>Math.min(t,Math.max(e,n)),mi=[{d:2500,name:"Bholaganj Sada Pathor",bn:"ভোলাগঞ্জ সাদা পাথর",flag:"stones",action:"Sketch the white stones",story:"Pale boulders line the Dhalai at Bholaganj. Follow the gravel down to the turquoise water and look across to the hills.",water:1481109},{d:3350,name:"Ratargul Swamp Forest",bn:"রাতারগুল জলাবন",flag:"swamp",action:"Log the flooded forest",story:"During the monsoon, water rises among the trunks of the freshwater swamp forest at Ratargul. Look past the timber lookout for the reflections of the trees.",water:2575927},{d:4300,name:"Lakkatura Tea Estate",bn:"লাক্কাতুরা চা বাগান",flag:"estate",action:"Draw the tea terraces",story:"Rows of low tea bushes follow the rolling slopes of Lakkatura. Walk around the tea pavilion to see the rows on both sides of the road.",water:0},{d:5250,name:"Lalakhal",bn:"লালাখাল",flag:"khal",action:"Record the colours of the river",story:"The Sari River changes colour with the light and sediment. Watch the painted boats beside the blue water at Lalakhal.",water:556446},{d:6350,name:"Hakaluki Haor",bn:"হাকালুকি হাওর",flag:"haor",action:"Add a birdwatching note",story:"Hakaluki Haor stretches across Sylhet and Moulvibazar. Look over the fishing nets for a flock of birds, then continue to the turning point to drive back.",water:3565929}],Ur=["Surma Ghat","Malnicherra Tea","Jaintapur Ridge","Jaintapur Bazar","Jaflong","Bichanakandi Camp",...mi.map(n=>n.name)],It=[0,390,660,1120,1470,1770,...mi.map(n=>n.d)],Na=n=>n>510&&n<1020;function _t(n){const e=14*Math.sin(n/76)**2-22*Math.sin(n/125)**2;if(n<=1830)return e;const t=n-1830;return e+Math.min(1,t/260)**2*(24*Math.sin(t/139)+9*Math.sin(t/53))}const Te=n=>_t(n)+(Na(n)?107*Math.sin(Math.PI*(n-510)/510)**2:0),bo=n=>17-17*Math.cos(n/234)+4*Math.sin(n/73)**2;function ot(n){if(n<2200)return bo(n);const e=mi.find(r=>Math.abs(r.d-n)<300);if(!e)return bo(n);const t=Xt((Math.abs(n-e.d)-117)/183,0,1),i=e.water?6:25;return i+(bo(n)-i)*t*t*(3-2*t)}const Du=n=>n>235&&n<510||Math.abs(n-4300)<250,Xi=[0,1470,5250,6350],Ua=[0,1470,...mi.filter(n=>n.water).map(n=>n.d)];function ct(n){const e=Ua.find(o=>Math.abs(o-n)<122);if(e===void 0)return;const t=Math.abs(n-e),i=Math.max(0,t-48),r=Te(n)-17.8-1.35*Math.sin(n*.13)-.65*Math.sin(n*.33)-.014*i*i,s=r-(e===6350?104:e===5250?55:39)-3*Math.sin(n*.092);return{near:r,far:s,level:e===0?-.98:e===1470?.55:5.1,offset:t}}function yn(n,e){const t=Te(e)-n,i=e>=3600&&e<=4e3&&t>0?Math.min(1,(4e3-e)/30,(e-3600)/30):0,r=ot(e)+Math.min(20,Math.max(0,Math.min(Math.abs(t),Math.abs(n-_t(e)))-17)*.55)*(1+.45*Math.sin(e*.046+n*.057))*(1-i*Xt((49-t)/8,0,1))*(1-Xt((155-Math.abs(e-6350))/50,0,1)*Xt((t-18)/25,0,1)*.94),s=ct(e);if(!s||t<=11.25)return r;const{near:a,far:o,level:l,offset:c}=s;let u;if(n>a)u=ot(e)+(l+.15-ot(e))*((t-11.25)/(Te(e)-a-11.25));else if(n>=o)u=l+.15-Math.min(2.6,(a-n)*.68,(n-o)*.62);else{const f=Xt((o-n)/32,0,1);u=l+.15+(r-l-.15)*f*(1.45-.45*f)}const d=Xt((n-a-7)/16,0,1);return u+(r-u)*Math.max(d,Xt((c-102)/10,0,1))}function Vh(n,e,t){const i=t*(.047+e*.006)+e*2.1,r=n+Math.sin(i)*15,s=ct(r),a=s.near-16-e*9-2.4*Math.cos(i),o=(ct(r+.1).near-ct(r-.1).near)*5;return{x:a,d:r,y:s.level+.025+.031*Math.sin(t*1.7+e),angle:Math.atan2(o*15*Math.cos(i)+2.4*Math.sin(i),-15*Math.cos(i))}}const Yl=(n,e,t)=>Math.abs(n-Te(e))<4.6?t?"Wet road":"Asphalt":Na(e)&&Math.abs(n-_t(e))<4?t&&e>660&&e<895?"Mud":"Gravel":"Grass",Wh={surmaDock:9,piyainDock:1466,lalaDock:5256,haorDock:6356,boatSpeed:0,riverClock:0,stroke:0},oa=(n=!1)=>({...Wh,version:2,free:n,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function Jl(n){const e={...Wh,...JSON.parse(n)};if(![1,2].includes(e==null?void 0:e.version)||e.version===2&&Object.keys(oa()).some(r=>!(r in e)))throw Error();const t={...oa(),...e,version:2};if(!["open","active","declined","delivered"].includes(t.parcel)||t.bag.some(r=>!["Snack","Water","Tea","Coffee","Meal","Parcel","Fresh leaves","Seven-layer tea","Satkora curry"].includes(r))||t.day<1||t.time<0||t.time>=1440||Math.abs(t.v)>25||t.pd<-20||t.pd>Tt||Math.abs(t.px)>160)throw Error();for(const[r,s]of Object.entries(oa())){const a=t[r];if(typeof s=="number"&&!Number.isFinite(a)||typeof s!=typeof a||Array.isArray(s)&&(!Array.isArray(a)||a.some(o=>typeof o!="string")))throw Error()}if(!Number.isSafeInteger(t.day)||!Number.isSafeInteger(t.money)||t.money<0||Math.abs(t.x-Te(t.d))>140||t.d<-20||t.d>Tt||!["drive","walk","sit","boat"].includes(t.mode)||!_r(t.surmaDock,0)||!_r(t.piyainDock,1470)||!_r(t.lalaDock,5250)||!_r(t.haorDock,6350)||Math.abs(t.boatSpeed)>6||t.mode==="boat"&&!Jh(t.px,t.pd)||t.bag.length>8||["food","water","phone","fuel","condition"].some(r=>t[r]<0||t[r]>100))throw Error();const i=ct(t.pd);return t.mode==="walk"&&i&&t.px<i.near+1&&(t.px=Te(t.pd)-6),t}function Jr(n,e,t){return n.money<e||!Number.isSafeInteger(e)||e<0||t&&n.bag.length>=8?!1:(n.money-=e,t&&n.bag.push(t),!0)}function C2(n){return n.parcel!=="active"||!n.bag.includes("Parcel")?!1:(n.bag.splice(n.bag.indexOf("Parcel"),1),n.money+=350,n.parcel="delivered",!0)}function Xh(n,e){const t=n.time+e*.4,i=Math.floor((t+1e-8)/1440);n.time=Math.max(0,t-i*1440),n.day+=i}function Kl(n){const e=Xt(Math.min(n-300,1155-n)/90,0,1);return e*e*(3-2*e)}function Ai(n){const e=n.mode==="drive"?n.d:n.pd;if(e>510&&e<1040&&(n.day===1||(n.seed+n.day)%3!==0))return!0;const t=(n.seed+37*n.day)%105;return n.time>=535+t&&n.time<595+t||n.time>=944+t&&n.time<1034+t}const Ii=-18,Tt=6400;function Zl(n){return n.mode==="drive"&&(Math.cos(n.a)>0?n.d>Tt-24:n.d<Ii+14)}function P2(n){return!Zl(n)||Math.abs(n.v)>.65?!1:(n.a=Math.atan(Te(n.d+1)-Te(n.d))+(n.d>Tt-24?Math.PI:0),n.v=n.steer=0,!0)}const bn=[];function qh(n,e,t){return e>=Ii&&e<=Tt&&Math.min(Math.abs(n-Te(e)),Math.abs(n-_t(e)))<=15&&!(ct(e)&&n<Te(e)-11.25-(t<1?2:0))&&!bn.some(([i,r,s,a])=>Math.abs(n-i)<s+t&&Math.abs(e-r)<a+t)}function L2(n){!n.free&&n.fuel>0&&(n.money-=Math.min(50,n.money)),n.fuel=Math.max(n.fuel,20),n.mode="drive",n.v=n.steer=0;const e=Math.abs(n.x-Te(n.d))<Math.abs(n.x-_t(n.d))?Te:_t;n.x=e(n.d),n.a=Math.atan(e(n.d+1)-n.x)}function D2(n,e,t,i,r=1/60){const s=n.free,a=n.mode==="drive",o=Ai(n);Xh(n,r),n.phone=Xt(n.phone+r*(n.charging&&a?1:s?0:-.043),0,100),s||(n.food=Math.max(0,n.food-r*.084),n.water=Math.max(0,n.water-r*.11));const l=n.riverClock+r;if((n.mode!=="boat"||Kh(n.px,n.pd,l))&&(n.riverClock=l),n.mode==="boat"&&F2(n,e,t,i,r),!a)return;const c=Yl(n.x,n.d,o),u=c==="Mud",d=c==="Grass"||u,f=u?.48:c==="Wet road"?.81:c==="Asphalt"?1:.72,p=Math.min(n.low?9:d?13:24,u?n.low?9:5:26)*(.65+n.condition*.0035),g=e*n.v<0?10:n.fuel?(n.low?8:5)*f:0,x=(ot(n.d+1)-ot(n.d-1))*.5*Math.cos(n.a);n.v+=r*(e*g-x*8-n.v*Math.abs(n.v)*.006),n.v=Math.sign(n.v)*Math.max(0,Math.abs(n.v)-r*(i?17:!e&&Math.abs(n.v)<.5?2:d?1.4:.48)),n.v=Xt(n.v,-7,Math.max(p,Math.abs(n.v)-r*5)),n.v>p&&(n.v=Math.max(p,n.v-r*7)),n.steer+=(t-n.steer)*r*6,n.a+=r*n.steer*f*Math.sign(n.v)*Math.min(1.25,Math.abs(n.v)*.34);const m=n.v*r,_=n.x+m*Math.sin(n.a),S=n.d+m*Math.cos(n.a);if(S>Tt&&S>n.d||S<Ii&&S<n.d){n.v=0;return}if(qh(_,S,2.05))n.x=_,n.d=S;else{!s&&Math.abs(n.v)>6&&(n.condition=Math.max(0,n.condition-4)),n.v=0;return}n.distance+=Math.abs(m),s||(n.fuel=Math.max(0,n.fuel-Math.abs(m)*(u?.069:n.low?.044:.026)))}const gi=n=>Xi.reduce((e,t)=>Math.abs(n-t)<Math.abs(n-e)?t:e),Yh=n=>n===0?"surmaDock":n===1470?"piyainDock":n===5250?"lalaDock":"haorDock";function _r(n,e){return Math.abs(n-e)<=64&&n<=Tt-1&&n>=-16&&(e!==0||Math.abs(n-22)>8)}function Ss(n){let e=-1/0,t=1/0;for(let i=-4;i<=4;i++){const r=ct(n+i),s=Math.sqrt(17-i*i)+.35;e=Math.max(e,r.far+s),t=Math.min(t,r.near-s)}return{left:e,right:t}}function Jh(n,e){if(e<-17||e>Tt||Math.abs(e-gi(e))>76)return!1;const{left:t,right:i}=Ss(e);return n<t||n>i?!1:Math.abs(e-22)>7.1||[-12.7,-27.7,-42.7].every(r=>Math.abs(r-n)>4.65)}function Kh(n,e,t){for(let i=0;i<2;i++){const r=Vh(gi(e),i,t),s=n-r.x,a=r.d-e,o=Math.sin(r.angle),l=Math.cos(r.angle),c=Xt(s*o+a*l,-3.15,3.15);if(Math.hypot(s-c*o,a-c*l)<4.75)return!1}return!0}function er(n,e=gi(n.pd)){const t=n[Yh(e)];return{d:t,x:Ss(t).right,shore:ct(t).near+2.1}}function Fa(n,e,t,i){if(t!==2)return Vh(e,t,n.riverClock);const r=n.mode==="boat"&&gi(n.pd)===e,{x:s,d:a}=r?{x:n.px,d:n.pd}:er(n,e);return{x:s,d:a,angle:r?Math.PI-n.pa:-Math.PI/2,y:ct(a).level+.025+.026*Math.sin(1.7*i+t)}}function $l(n){if(n.mode!=="walk")return!1;const e=er(n);return Math.hypot(n.px-e.shore,n.pd-e.d)<3.2}function I2(n){if(!$l(n))return!1;const e=er(n);return n.px=e.x,n.pd=e.d,n.pa=-Math.PI/2,n.boatSpeed=0,n.mode="boat",!0}function N2(n){const e=gi(n.pd);let t=Xt(n.pd,Math.max(-16,e-64),Math.min(Tt-1,e+64));return _r(t,e)||(t=t<22?13:31),{d:t,x:Ss(t).right}}function Oa(n){return n.mode!=="boat"||!_r(n.pd,gi(n.pd))?!1:n.px>=Ss(n.pd).right-1.9}function U2(n){return!Oa(n)||Math.abs(n.boatSpeed)>.85?!1:(n[Yh(gi(n.pd))]=n.pd,n.mode="walk",n.boatSpeed=0,n.px=er(n).shore,n.pa=Math.PI/2,!0)}function F2(n,e,t,i,r){n.pa+=t*r*1.31;const s=i?0:e*(e>0?5.4:3.1);n.boatSpeed+=(s-n.boatSpeed)*-Math.expm1(-r*(i?6:e?1.65:1.04)),Math.abs(n.boatSpeed)<.02&&(n.boatSpeed=0);const a=Math.sin(n.pa)*n.boatSpeed*r,o=Math.cos(n.pa)*n.boatSpeed*r,l=(f,p)=>Jh(f,p)&&Kh(f,p,n.riverClock),{left:c,right:u}=Ss(n.pd+o),d=Xt(n.px+a,c,u);(d===n.px+a||Math.abs(o)>Math.abs(a)*.25)&&l(d,n.pd+o)?(n.px=d,n.pd+=o):Math.abs(o)>Math.abs(a)*.25&&l(n.px,n.pd+o)?n.pd+=o:Math.abs(a)>Math.abs(o)*.25&&l(n.px+a,n.pd)?n.px+=a:n.boatSpeed=0,n.stroke+=r*n.boatSpeed*1.01}const Zh=["সুরমা নদী","মালনীছড়া চা বাগান","জৈন্তাপুর","জৈন্তাপুর বাজার","জাফলং","বিছানাকান্দি",...mi.map(n=>n.bn)],Ql=[{label:"Keane Bridge · সুরমা",x:-10,d:12,story:"Red steel crosses the Surma at Keane Bridge. Beside it stands the riverside clock tower of Ali Amjad. Look up at the dial to check the time.",action:"Sketch the bridge",flag:"bridge"},{label:"Malnicherra · চা বাগান",x:Te(402)-12,d:402,story:"Pick the tender tip with two young leaves. Anila will brew a cup of garden tea for you.",action:"Pick two leaves and a bud",flag:"leaves"},{label:"Jaflong · পিয়াইন নদী",x:Te(1470)-11,d:1461,story:"The Piyain runs down from the Khasi Hills. Watch the boats drift past the smooth stones on its banks.",action:"Record a river memory",flag:"piyain"},...mi.map(n=>({...n,label:n.name+" · "+n.bn,x:Te(n.d)-9}))];function O2(n,e){const o=[];let l=new Bt;const c=new Map;function u(h){l=new Bt,l.position.set(Te(h),ot(h),-h),n.add(l),o.push({group:l,d:h})}function d(h,v,b,y,C,P=0,D=0,O=0){h.index&&(h=h.toNonIndexed()),h.rotateX(P),h.rotateY(D),h.rotateZ(O),h.translate(b,y,C),c.has(v)||c.set(v,[]),c.get(v).push(h)}function f(h,v,b,y,C,P,D,O=0){d(new Qt(C,P,D),h,v,b,y,0,0,O)}function p(){for(const[h,v]of c){const b=new et(Hh(v),new Ot({color:h,map:[9735296,5791064,12958631,7500910].includes(h)?e:null,bumpMap:[16052959,15262936,12371140,16775399].includes(h)?e:null,bumpScale:.035,roughness:.63}));b.castShadow=b.receiveShadow=!0,l.add(b)}c.clear()}function g(h,v,b,y,C,P,D=0){const O=document.createElement("canvas");O.width=768,O.height=176;const z=O.getContext("2d");z.fillStyle="#075548",z.fillRect(0,0,768,176),z.strokeStyle=z.fillStyle="#fff4cc",z.lineWidth=6,z.strokeRect(9,9,750,158),z.textAlign="center",z.font="700 78px Sylhet, sans-serif",z.fillText(h,384,115,700);const H=new Bl(O);H.colorSpace=$t;const k=new et(new di(C,P),new Sn({map:H}));l.add(k),k.position.set(v,b,y),k.rotation.y=D}for(let h=0;h<It.length;h++)u(It[h]-21),g(Zh[h],5.8,3.12,0,4,.89);u(0),f(2041639,-35,3.36,-22,46,.53,5.7);for(let h=0;h<3;h++){const v=-19.5-h*15;f(8811617,v+6.8,-.8,-22,1.55,8.32,6);for(const b of[-24.55,-19.45]){f(12072481,v,3.74,b,15,.43,.31),f(12072481,v,8.46,b,9,.35,.32),f(12072481,v,4.7,b,15,.13,.15);for(const y of[-1,1])f(12072481,v+y*6,6.1,b,5.62,.32,.31,-y*1.01);for(let y=-1;y<=1;y++)f(12072481,v+3*y,6.1,b,5.4,.17,.2,y===0?1.01:-1.01),f(12072481,v+3*y+1.5,6.1,b,.18,4.7,.21)}for(let b=-4;b<=4;b+=2)f(12072481,v+b,8.49,-22,.24,.2,5.32)}const x=-10.4,m=-17;f(9518633,x,3.49,m,2.5,7,2.5);for(const h of[-1.18,1.18])for(const v of[-1.18,1.18])f(16769953,x+h,3.68,m+v,.16,7.35,.16);for(const h of[.28,.67,5.29,5.56,7.47,10.49,10.86])f(16769953,x,h,m,2.91,.22,2.91);f(9384480,x,8.64,m,2.55,3.79,2.55),d(new ms(2.17,2.64,4),4274996,x,12.23,m,0,Math.PI/4),f(16769953,x,13.7,m,.06,1.1,.06);for(let h=0;h<4;h++){const v=h*Math.PI/2;for(const b of[-.67,0,.67])f(2041639,x+1.26*Math.sin(v)+b*Math.cos(v),3.55,m+1.26*Math.cos(v)-b*Math.sin(v),h%2?.04:.37,2.56,h%2?.37:.04)}bn.push([x,-m,1.43,1.43]);const _=[];for(let h=0;h<4;h++){const v=new Bt;v.rotation.y=h*Math.PI/2,v.position.set(x,9,m),l.add(v);const b=new et(new Er(1.1,48),new Sn({color:16769953}));b.position.z=1.295,v.add(b);for(let y=0;y<12;y++){const C=new et(new Qt(.056,.182,.013),new Sn({color:2041639}));C.rotation.z=-Math.PI*y/6,C.position.set(.91*Math.sin(-C.rotation.z),.91*Math.cos(C.rotation.z),1.32),v.add(C)}for(const y of[.54,.79]){const C=new Bt,P=new et(new Qt(.066,y,.032),new Sn({color:2041639}));C.position.z=1.36,P.position.y=y/2,C.add(P),v.add(C),_.push(C)}}g("কীন ব্রিজ • সিলেট",-10,1.82,-12,3.3,.83,.6),f(7421218,-10,.78,-12,.12,1.65,.12),p();const S=[],A=[],w=[];for(const h of Xi){if(u(h),h===1470){for(let v=0;v<260;v++){const b=h+Math.sin(v*31.44)*23,y=ct(b).near+Math.sin(v*4.61)*1.63+.32,C=.13+.49*Math.sin(v*43.53)**4,P=Math.max(yn(y,b)-.21,ct(b).level-C*.38);d(new ga(C,1).scale(1.28,.8,.91),[9735296,5791064,12958631,7500910][v%4],y-Te(h),P-ot(h),h-b,0,v,v*.16)}g("জাফলং • পিয়াইন",-11,1.84,9,3,.78,Math.PI/2),f(7421218,-11,.78,9,.12,1.65,.12)}p(),u(h),A.push(l);for(let v=0;v<10;v++)f(v%2?8803121:10249022,-.85+v*.23,.34,0,.216,.13,1.65);for(const v of[-.77,.77])f(7421218,-.82,-.23,v,.12,2.24,.12),f(16759875,-.82,.84,v,.15,.16,.15);f(7421218,.7,1.45,-.78,.09,2.26,.1),g("নৌকা • BOAT",.7,2.28,-.78,2.25,.56,1.31),p();for(let v=0;v<3;v++){u(h),S.push(l);const b=[12072481,362076,2315899][v];for(const y of[-1,1])for(let C=0;C<3;C++){const P=new di(1,1,32,1),D=P.attributes.position;for(let z=0;z<=32;z++){const H=(z-16)/16;for(let k=0;k<=1;k++){const Q=C+k,I=[.54,.75,.85,.88][Q]*(1-H*H),q=[-.28,.12,.38,.434][Q]+.52*H**4;D.setXYZ(z+k*33,y*I,q,H*3.65)}}P.computeVertexNormals();const O=new et(P,new Ot({color:[7421218,b,13409113][C],side:sn}));O.castShadow=!0,l.add(O)}for(let y=-6;y<=6;y++)f(7421218,0,.155+.44*(y/8)**4,y*.42,1.5*(1-(y/8)**2),.1,.4);for(const y of[-1.69,1.94])f(11897169,0,.33,y,1.22,.09,.33);if(v!==2){for(const y of[-.98,-.26,.46,1.18,1.9])d(new gs(.82,.029,6,20,Math.PI),7421218,0,.38,y);d(new oi(.796,.796,2.84,24,1,!0,-Math.PI/2,Math.PI),v===0?11963224:3565689,0,.38,.46,-Math.PI/2)}if(v===2){f(12618571,0,.505,0,1.68,.105,.47);for(const y of[-1,1]){const C=new Bt;C.position.set(y*.27,.73,.41),l.add(C),w.push(C);for(const[P,D,O,z,H]of[[1.02,2.25,.046,.046,13277018],[2.22,.72,.11,.21,7815458]]){const k=new et(new Qt(D,O,z),new Ot({color:H}));k.position.x=y*P,C.add(k)}}p();continue}f(2041639,0,.85,-1.76,.043,1.6,.05),f(362076,.399,1.42,-1.76,.76,.45,.036),d(new Er(.14,24),15019556,.385,1.42,-1.735),d(new Er(.14,24),15019556,.385,1.42,-1.79,0,Math.PI),p()}}const R=[];for(const h of mi){const v=h.d;u(v);const b=l;R.push({board:b,x:Te(v)-9,d:v}),g(h.bn,-9,1.91,0,3.4,.84,.92),g("PHOTO   •   FUEL",-9,1.23,0,2.5,.48,.92);for(const y of[-1,1])f(7421218,-9+y*.58,.79,-y*.78,.11,1.65,.11);if(p(),u(v),f(16769953,-9,.72,3,.72,1.44,.72),f(12072481,-9,.42,3,.76,.84,.76),f(2041639,-8.62,1.13,3,.06,.32,.55),f(12072481,-9,1.48,3,.83,.12,.83),g("FUEL",-8.57,1.15,3,.55,.24,Math.PI/2),bn.push([Te(v)-9,v-3,.44,.44]),h.flag==="stones")for(let y=0;y<355;y++){const C=v+Math.sin(y*2.43)*39,P=ct(C).near+1.8-5*Math.sin(y*14.3)**2-8*Math.sin((C-v)*.16)**8,D=.16+.78*Math.sin(y*4.17)**6,O=Math.max(yn(P,C)-.26,4.9-D*.22);d(new ga(D,1).scale(1.34,.77,1),[16052959,15262936,12371140,16775399][y%4],P-Te(v),O-ot(v),v-C,0,y,y*.14)}if(h.flag==="swamp"||h.flag==="estate"){const y=h.flag==="swamp",C=-14,P=-5,D=y?8:2.9,O=y?7421218:15784880;bn.push([Te(v)+C,v-P,2.18,2.18]);for(const H of[-1,1])for(const k of[-1,1])if(f(O,C+1.86*H,D*.5-.31,P+1.86*k,.23,D+1,.23),y)for(let Q=0;Q<2;Q++)f(7421218,C,1.65+Q*2.85,P+1.86*k,4.65,.14,.15,H*.61);const z=D-2.38;f(7421218,C,z,P,4.74,.24,4.74);for(const H of[-1,1]){f(O,C+2.21*H,z+1,P,.1,.14,4.5),f(O,C,z+1,P+2.21*H,4.5,.14,.1);for(let k=-5;k<=5;k++)f(O,C+k*.4,z+.5,P+2.21*H,.056,1,.056),f(O,C+2.21*H,z+.5,P+k*.4,.056,1,.056)}for(let H=0;H<2;H++)d(new ms(4-H*.42,1.52,4),H?11749672:7614243,C,D+.55+H*.34,P,0,Math.PI/4);if(!y){for(let H=0;H<5;H++)f(11766113,C+2.5+H*.28,.32-H*.12,P,.4,.31,2);for(let H=0;H<7;H++)d(new oi(.26,.18,.51,10),11959352,C+3.3,.29,P+3+H*.58)}}if(h.flag==="haor")for(const y of[-16,15,29]){const C=ct(v-y).near-Te(v)+.2;f(7421218,C,1.9,y,.11,6,.11),f(7421218,C-2,2.6,y,8,.11,.11,-.29);for(let P=-5;P<=5;P++){const D=P*.48,O=.29+D*D*.067;f(12363132,C-5.8,O,y+D,4.8,.026,.028),f(12363132,C-5.8+D,O,y,.026,.025,4.8)}for(const P of[-1,1])for(const D of[-1,1]){const O=new F(P*2.4,-2.96,D*2.4),z=new oi(.034,.046,O.length(),6);z.applyQuaternion(new Qi().setFromUnitVectors(new F(0,1,0),O.clone().normalize())),d(z,11174214,C-5.8+P*1.2,2.19,y+D*1.2)}}p()}u(6350);const M=l;for(let h=0;h<15;h++){const v=-35+Math.sin(h*7)*4,b=6+Math.sin(h*3)+h*.17,y=h*1.72-14,C=h%3?2828325:16774886;for(const P of[-1,1])d(new Qt(.19,.06,.52),C,v,b+.086,y+P*.233,-P*.39),d(new Qt(.12,.05,.4),C,v,b+.134,y+P*.652,P*.23);f(C,v,b,y,.42,.1,.095)}p();for(const h of[Ii-3,Tt+3]){u(h);for(let v=-5;v<=5;v++)f(v%2?16769953:12072481,v,.72,0,1,.47,.21);for(const v of[-1,1])f(7421218,v*1.5,1,0,.16,2.4,.16);g("↶   TURN AROUND",0,2.12,0,4,.88,h<0?Math.PI:0),p()}u(402),g("মালনীছড়া চা বাগান",-12,1.92,0,3.65,.9,.66),f(7421218,-12,.86,0,.13,1.8,.13),p();for(const h of[0,1120]){u(h);const v=8,b=3;f(362076,v,.79,b,1.38,.79,2.29),f(362076,v,.7,b-.99,1.07,.62,.93),f(2041639,v,1.89,b,1.52,.19,2.39),f(2041639,v,1.55,b+.91,1.37,.65,.43),f(16769953,v,1.33,b+1.154,.62,.19,.019),f(3625555,v,1.51,b-1.08,1.32,.65,.056);for(const y of[-1,1]){for(const C of[-1.1,.82])f(2041639,v+y*.651,1.48,b+C,.06,.84,.071);f(16769953,v+y*.695,.968,b,.026,.047,2.3),f(12072481,v+y*.59,.87,b+1.15,.097,.31,.08)}for(const y of[-.71,0,.71]){const C=y===0?b-1.25:b+.664;for(const P of[.325,.17])d(new oi(P,P,P>.2?.165:.19,20),P>.2?2041639:11252131,v+y,.337,C,0,0,Math.PI/2)}bn.push([Te(h)+v,h-b,.78,1.52]),p()}return(h,v,b,y)=>{o.forEach(C=>C.group.visible=Math.abs(h-C.d)<150);for(const{board:C,x:P,d:D}of R){if(y.mode!=="walk"||Math.abs(y.pd-D)>6)continue;const O=P-y.px,z=D-y.pd,H=-O*Math.sin(y.pa)-z*Math.cos(y.pa);H>-.35&&H<5&&Math.abs(O*Math.cos(y.pa)-z*Math.sin(y.pa))<1.92&&(C.visible=!1)}M.position.z=-6350+31*Math.sin(b*.1),M.position.y=ot(6350)+1.6*Math.cos(b*.41),_.forEach((C,P)=>C.rotation.z=-Math.PI*2*v/(P%2?60:720)),A.forEach((C,P)=>{const D=Xi[P],O=er(y,D);C.visible=Math.abs(h-D)<150&&!(y.mode==="boat"&&Math.abs(y.pd-D)<100),C.position.set(ct(O.d).near,ct(O.d).level,-O.d)}),w.forEach((C,P)=>{const D=P%2?1:-1,O=y.mode==="boat"&&Math.abs(y.pd-Xi[Math.floor(P/2)])<100;C.visible=O,C.rotation.z=D*(-.285+.116*Math.cos(y.stroke)),C.rotation.y=D*.42*Math.sin(y.stroke)}),S.forEach((C,P)=>{const D=Fa(y,Xi[Math.floor(P/3)],P%3,b);C.position.set(D.x,D.y,-D.d),C.rotation.y=D.angle,C.rotation.z=.018*Math.sin(b*1.2+P)})}}const B2=JSON.parse("[[[23,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[36,511,63,3,5,8,10,12,15,17,19,21,23,24,26,28,29,30,31,32,33,33,33,33,33,33,33,32,31,30,29,28,26,24,23,21,19,17,15,12,10,8,5,3],[49,511,108,3,7,11,15,19,23,27,30,33,37,40,42,45,47,49,51,52,53,54,55,55,55,54,53,52,51,49,47,45,42,40,37,33,30,27,23,19,15,11,7,3],[63,511,130,3,8,13,18,22,27,31,36,40,44,47,51,54,56,59,61,62,64,65,65,66,65,65,64,62,61,59,56,54,51,47,44,40,36,31,27,22,18,13,8,3],[76,511,147,3,9,14,19,25,30,35,40,45,49,53,57,60,63,66,68,70,72,73,73,74,73,73,72,70,68,66,63,60,57,53,49,45,40,35,30,25,19,14,9,3],[89,511,160,3,9,15,21,27,32,38,43,48,53,57,62,65,69,72,74,76,78,79,80,80,80,79,78,76,74,72,69,65,62,57,53,48,43,38,32,27,21,15,9,3],[102,511,171,3,9,16,22,28,34,40,46,51,56,61,65,69,73,76,79,81,83,84,85,85,85,84,83,81,79,76,73,69,65,61,56,51,46,40,34,28,22,16,9,3],[115,511,180,3,10,17,23,30,36,42,48,54,59,64,69,73,77,80,83,85,87,88,89,89,89,88,87,85,83,80,77,73,69,64,59,54,48,42,36,30,23,17,10,3],[129,511,188,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,92,93,94,93,92,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[142,511,196,3,10,18,25,32,39,46,52,58,64,70,75,79,83,87,90,93,95,96,97,97,97,96,95,93,90,87,83,79,75,70,64,58,52,46,39,32,25,18,10,3],[155,511,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,100,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[168,511,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[181,511,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[195,511,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[208,511,209,3,11,19,26,34,42,49,56,62,68,74,80,84,89,93,96,99,101,102,103,104,103,102,101,99,96,93,89,84,80,74,68,62,56,49,42,34,26,19,11,3],[221,511,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[234,511,210,3,11,19,27,34,42,49,56,62,69,75,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,75,69,62,56,49,42,34,27,19,11,3],[247,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,96,99,101,102,103,103,103,102,101,98,96,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[261,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,103,103,102,101,100,98,95,92,88,84,80,75,69,63,56,49,42,34,27,19,11,3],[274,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,102,103,102,101,100,98,95,91,87,82,78,74,69,63,56,49,42,34,27,19,11,3],[287,511,211,3,11,19,27,34,42,49,56,63,69,74,79,85,89,93,97,99,101,102,103,103,102,102,100,98,95,92,87,82,76,71,68,63,56,49,42,34,27,19,11,3],[300,511,211,3,11,19,27,34,42,49,56,62,68,74,80,86,91,95,98,100,102,103,103,103,103,102,101,99,96,93,88,83,76,69,64,62,56,49,42,34,27,19,11,3],[313,511,211,3,11,19,27,34,42,49,56,60,67,75,83,88,93,96,99,101,102,103,104,104,103,103,101,100,97,94,90,85,78,70,62,61,56,49,42,34,27,19,11,3],[327,511,211,3,11,19,27,34,42,49,55,60,68,78,85,90,93,96,98,100,101,103,104,104,103,102,101,99,97,94,91,87,81,72,62,57,55,49,42,34,27,19,11,3],[340,511,210,3,11,19,27,34,42,49,53,59,70,79,85,89,92,94,95,96,98,100,102,103,102,100,98,96,94,92,90,87,82,74,64,55,53,49,42,34,27,19,11,3],[353,511,210,3,11,19,27,34,42,47,51,59,70,78,83,86,88,90,91,91,93,96,100,101,99,95,92,91,90,89,87,84,80,74,64,54,49,48,42,34,27,19,11,3],[366,511,209,3,11,19,26,34,41,45,50,60,69,75,79,82,84,86,86,86,88,93,98,101,97,91,87,86,85,85,83,80,76,71,64,54,47,46,41,34,26,19,11,3],[379,511,208,3,11,19,26,34,41,45,51,59,67,71,75,78,81,83,84,84,86,92,100,103,99,90,84,83,83,82,79,76,72,68,62,54,46,43,41,34,26,19,11,3],[393,511,207,3,11,19,26,34,41,46,52,59,65,70,73,77,80,82,83,84,87,95,104,108,103,93,86,83,82,81,78,75,71,67,62,55,47,43,41,34,26,19,11,3],[406,511,207,3,11,19,26,34,41,46,53,60,66,70,74,77,80,82,84,86,90,99,109,113,108,98,89,85,83,81,79,76,72,68,63,57,49,43,41,34,26,19,11,3],[419,511,206,3,11,18,26,34,40,45,54,61,67,72,76,79,81,83,85,88,95,105,114,117,113,103,94,88,85,83,80,78,74,70,65,58,50,44,41,34,26,18,11,3],[432,511,205,3,11,18,26,33,39,45,54,62,68,73,77,80,83,85,87,91,99,110,119,122,118,109,98,91,87,84,82,79,76,72,66,59,51,44,40,33,26,18,11,3],[445,511,204,3,11,18,26,33,38,43,54,63,69,74,79,82,84,87,90,95,104,115,123,126,123,114,103,94,89,86,84,81,78,73,67,61,51,43,40,33,26,18,11,3],[459,511,203,3,11,18,26,33,38,44,54,64,70,75,80,83,86,88,91,97,107,118,124,127,124,117,107,96,90,88,85,82,79,74,68,62,52,43,38,33,26,18,11,3],[472,511,202,3,11,18,26,33,38,44,54,63,70,76,80,84,86,89,91,97,106,115,121,123,121,114,106,96,91,88,86,83,80,75,69,62,53,42,37,33,26,18,11,3],[485,511,201,3,11,18,26,33,38,44,54,63,70,76,80,84,87,88,91,96,102,108,113,116,113,108,101,95,90,88,86,83,80,75,69,63,53,42,37,33,26,18,11,3],[498,511,199,4,11,19,26,33,38,45,54,63,70,75,80,83,86,88,91,95,99,103,106,108,106,103,99,95,91,88,85,83,79,74,69,62,53,44,38,33,26,19,11,4],[511,511,198,6,13,20,27,34,39,45,54,62,69,74,79,82,85,88,91,95,99,102,104,105,104,102,98,95,91,87,84,82,78,73,68,61,53,45,39,34,27,20,13,6],[525,511,196,8,15,22,29,36,40,45,53,60,67,72,77,81,84,87,90,94,98,101,103,104,103,102,98,94,90,86,83,80,77,72,66,59,52,44,40,36,29,22,15,8],[538,511,193,12,19,25,32,38,42,46,52,59,65,71,75,79,82,85,88,92,97,100,102,103,102,100,97,92,88,84,81,78,75,70,64,58,51,44,41,38,32,25,19,12],[551,511,191,16,22,28,34,40,45,46,50,57,63,69,73,77,79,82,85,89,94,97,100,101,100,98,95,90,85,81,79,76,73,69,63,56,49,44,42,40,34,28,22,16],[564,511,188,21,27,32,38,43,48,46,48,55,61,67,72,75,78,80,84,88,93,96,99,99,99,97,94,89,84,80,77,75,71,67,61,55,48,44,44,43,38,32,27,21],[577,511,184,26,31,36,41,46,51,49,48,53,59,65,70,74,77,80,84,88,92,96,98,99,98,97,93,89,84,80,77,73,70,65,59,53,48,46,49,46,41,36,31,26],[591,511,180,31,36,40,45,49,54,55,49,51,57,63,68,72,76,79,83,87,91,94,96,97,96,95,92,88,84,80,76,72,68,63,57,51,47,50,53,49,45,40,36,31],[604,511,175,37,41,45,49,53,57,59,52,49,54,60,66,71,75,79,83,86,90,92,93,94,94,92,90,87,84,80,76,71,67,61,55,50,51,57,56,53,49,45,41,37],[617,511,170,42,45,49,53,56,59,62,61,53,53,58,64,70,74,79,82,86,89,91,92,93,92,91,90,87,83,80,75,71,66,60,54,55,61,62,59,56,53,49,45,42],[630,511,162,47,50,53,56,59,62,65,67,65,59,60,65,70,75,79,83,86,88,90,91,92,91,91,89,87,84,80,76,71,66,61,60,66,67,65,62,59,56,53,50,47],[643,511,152,51,54,57,59,62,64,67,69,71,70,66,68,72,76,79,82,85,87,88,89,90,89,89,88,86,84,81,77,73,69,67,70,71,69,67,64,62,59,57,54,51],[657,511,139,56,58,60,62,64,66,68,70,72,73,73,72,74,77,79,81,83,85,85,86,86,86,86,85,84,82,80,78,75,73,73,73,72,70,68,66,64,62,60,58,56],[670,511,122,59,61,62,64,66,67,69,70,72,73,74,75,76,77,78,79,80,81,82,82,82,82,82,81,81,80,79,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[683,511,93,62,63,64,65,66,68,69,70,71,72,73,73,74,75,75,76,76,77,77,77,77,77,77,77,76,76,75,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[696,511,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,511,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[63,511,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[76,511,133,3,8,13,18,23,27,32,36,40,44,48,51,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,51,48,44,40,36,32,27,23,18,13,8,3],[89,511,150,3,9,14,20,25,31,36,41,45,50,54,58,61,64,67,70,72,73,74,75,75,75,74,73,72,70,67,64,61,58,54,50,45,41,36,31,25,20,14,9,3],[102,511,163,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[115,511,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,86,87,86,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[127,511,183,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,84,87,89,90,91,91,91,90,89,87,84,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[140,511,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,95,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[153,511,200,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[166,511,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,100,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[179,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,101,103,104,104,104,103,101,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[192,511,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[205,511,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[218,511,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,94,98,101,103,104,105,106,105,104,103,101,98,94,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[231,511,214,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[244,511,215,3,11,19,27,35,43,50,57,64,70,76,81,87,91,95,98,101,103,104,105,106,105,104,103,101,98,95,91,87,81,76,70,64,57,50,43,35,27,19,11,3],[257,511,215,3,11,19,27,35,43,50,57,64,70,76,81,86,90,94,97,100,102,103,104,104,104,103,102,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[270,511,216,3,11,19,27,35,43,50,57,64,70,76,80,84,89,93,96,99,101,102,103,103,103,102,101,99,96,92,88,84,79,75,70,64,57,50,43,35,27,19,11,3],[282,511,216,3,11,19,27,35,43,50,57,64,69,73,78,83,88,92,96,98,100,102,102,103,102,101,100,98,95,91,87,82,77,72,69,64,57,50,43,35,27,19,11,3],[295,511,216,3,11,19,27,35,43,50,57,64,66,70,77,83,88,92,96,98,100,101,102,102,102,101,100,98,95,91,87,82,76,69,65,63,57,50,43,35,27,19,11,3],[308,511,216,3,11,19,27,35,43,50,57,62,64,71,78,85,89,93,96,98,100,101,102,102,102,101,100,98,95,92,88,83,77,69,63,61,57,50,43,35,27,19,11,3],[321,511,216,3,11,19,27,35,43,50,55,57,63,72,80,86,90,93,96,98,100,101,102,102,101,101,99,98,95,92,89,84,78,70,61,56,55,50,43,35,27,19,11,3],[334,511,215,3,11,19,27,35,43,49,51,54,63,73,81,86,90,92,95,97,98,100,101,101,101,100,98,96,94,92,89,85,79,71,61,52,50,49,43,35,27,19,11,3],[347,511,215,3,11,19,27,35,42,49,49,54,64,74,80,85,88,90,91,93,95,97,99,100,99,97,95,92,91,89,87,84,79,73,63,53,48,49,42,35,27,19,11,3],[360,511,214,3,11,19,27,35,42,47,48,55,65,73,78,82,84,86,87,88,90,94,97,99,97,93,90,88,87,86,84,81,77,72,64,53,47,47,42,35,27,19,11,3],[373,511,213,3,11,19,27,35,42,44,47,55,64,70,75,78,81,83,84,84,86,90,96,99,96,90,86,84,84,83,81,78,74,70,63,54,46,43,42,35,27,19,11,3],[386,511,212,3,11,19,27,35,42,44,48,56,63,68,72,76,79,81,83,83,84,89,97,101,97,89,84,82,82,81,78,75,71,67,62,54,46,43,41,35,27,19,11,3],[399,511,212,3,11,19,27,34,42,45,50,57,63,67,71,75,79,81,82,83,85,91,100,104,99,90,84,82,82,80,78,74,70,66,61,55,48,44,41,34,27,19,11,3],[412,511,211,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,84,88,95,104,108,104,94,87,84,82,81,78,75,71,67,62,56,49,45,41,34,27,19,11,3],[425,511,210,3,11,19,27,34,42,46,52,60,66,70,74,78,80,82,84,86,91,100,109,113,108,99,90,86,83,81,79,76,73,69,64,58,51,45,41,34,27,19,11,3],[437,511,209,3,11,19,26,34,41,45,52,60,67,72,76,79,82,84,86,89,94,104,114,117,113,103,93,88,85,83,81,78,75,71,65,59,51,45,41,34,26,19,11,3],[450,511,208,3,11,19,26,34,40,44,52,61,68,73,78,81,83,86,88,91,98,109,118,122,118,108,97,90,87,85,82,80,76,72,66,60,51,44,41,34,26,19,11,3],[463,511,207,3,11,19,26,34,39,43,53,62,69,74,79,82,85,87,89,93,101,113,122,124,121,112,101,92,89,86,84,81,78,73,67,61,52,44,40,34,26,19,11,3],[476,511,206,3,11,19,26,34,38,43,53,62,69,75,80,83,86,88,90,95,104,115,123,125,122,114,103,94,90,87,85,82,79,74,68,61,52,43,39,34,26,19,11,3],[489,511,205,3,11,18,26,33,37,42,52,62,69,75,80,84,87,88,90,95,103,112,119,121,119,112,103,94,90,88,86,83,79,74,68,61,52,41,37,33,26,18,11,3],[502,511,203,4,11,19,26,34,37,42,53,62,69,75,80,84,86,88,90,94,99,105,111,114,111,105,99,93,90,88,86,83,79,74,68,61,52,42,37,34,26,19,11,4],[515,511,202,6,13,20,28,35,38,42,52,62,69,74,79,83,86,88,90,94,97,102,105,107,105,101,97,93,90,87,85,82,79,74,68,61,52,43,39,35,28,20,13,6],[528,511,200,8,16,23,29,36,39,42,51,60,67,73,78,82,85,87,91,94,98,101,104,104,103,101,97,93,90,87,84,81,78,72,66,60,51,43,40,36,29,23,16,8],[541,511,197,12,19,25,32,38,43,45,51,59,65,71,77,80,83,86,90,94,98,101,103,104,103,101,97,93,89,86,83,80,76,71,64,58,51,45,43,38,32,25,19,12],[554,511,195,16,22,29,35,41,46,47,49,56,63,70,75,79,82,84,88,92,96,100,102,103,102,100,96,92,87,84,81,78,74,69,63,56,49,47,46,41,35,29,22,16],[567,511,191,21,27,32,38,44,48,46,47,54,61,68,73,77,80,82,85,90,94,98,100,101,100,97,94,89,85,82,79,76,72,67,61,53,47,46,48,44,38,32,27,21],[580,511,188,26,31,36,42,47,51,48,47,53,59,66,71,75,78,81,85,89,94,97,99,100,99,97,94,89,84,81,78,75,71,65,59,52,47,48,51,47,42,36,31,26],[592,511,183,31,36,41,45,50,54,55,49,51,57,63,69,73,77,81,85,89,93,96,98,99,98,96,93,89,84,80,77,73,69,63,57,51,49,55,54,50,45,41,36,31],[605,511,179,37,41,45,49,53,57,59,52,48,54,61,67,72,76,80,84,88,91,94,96,96,96,94,91,88,84,80,76,72,67,61,54,49,53,59,57,53,49,45,41,37],[618,511,173,42,46,49,53,56,60,63,61,53,52,59,65,70,75,80,84,87,90,92,94,94,94,92,90,87,84,80,75,70,65,59,53,54,62,63,60,56,53,49,46,42],[631,511,166,47,50,53,56,59,62,65,67,65,59,59,65,70,75,80,84,87,89,91,92,93,92,91,89,87,84,80,75,70,65,60,59,66,67,65,62,59,56,53,50,47],[644,511,155,51,54,57,59,62,64,67,69,71,70,66,67,72,76,80,84,86,88,90,90,91,90,90,88,86,83,80,76,72,68,66,70,71,69,67,64,62,59,57,54,51],[657,511,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,80,82,84,86,87,87,87,87,87,86,84,82,80,77,74,72,73,74,72,70,68,66,64,62,60,58,56],[670,511,125,59,61,63,64,66,68,69,71,72,74,75,76,77,77,79,80,81,82,82,83,83,83,82,82,81,80,79,77,76,75,75,74,72,71,69,68,66,64,63,61,59],[683,511,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[696,511,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[40,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[52,515,62,3,5,8,10,12,14,17,19,21,22,24,26,27,28,30,31,31,32,32,33,33,33,32,32,31,31,30,28,27,26,24,22,21,19,17,14,12,10,8,5,3],[65,515,106,3,7,11,15,19,23,26,30,33,36,39,42,44,46,48,50,51,53,53,54,54,54,53,53,51,50,48,46,44,42,39,36,33,30,26,23,19,15,11,7,3],[77,515,128,3,8,13,17,22,27,31,35,39,43,46,50,53,55,58,60,61,63,64,64,64,64,64,63,61,60,58,55,53,50,46,43,39,35,31,27,22,17,13,8,3],[90,515,145,3,8,14,19,24,30,35,39,44,48,52,56,59,62,65,67,69,71,72,72,72,72,72,71,69,67,65,62,59,56,52,48,44,39,35,30,24,19,14,8,3],[102,515,157,3,9,15,21,26,32,37,43,47,52,57,61,64,68,70,73,75,77,78,78,79,78,78,77,75,73,70,68,64,61,57,52,47,43,37,32,26,21,15,9,3],[115,515,168,3,9,16,22,28,34,40,45,50,55,60,64,68,72,75,78,80,81,83,83,84,83,83,81,80,78,75,72,68,64,60,55,50,45,40,34,28,22,16,9,3],[127,515,177,3,10,16,23,29,35,42,47,53,58,63,68,72,75,79,81,84,86,87,88,88,88,87,86,84,81,79,75,72,68,63,58,53,47,42,35,29,23,16,10,3],[139,515,185,3,10,17,24,31,37,43,50,55,61,66,71,75,79,82,85,88,90,91,92,92,92,91,90,88,85,82,79,75,71,66,61,55,50,43,37,31,24,17,10,3],[152,515,193,3,10,18,25,32,38,45,51,58,63,69,74,78,82,86,89,91,93,95,95,96,95,95,93,91,89,86,82,78,74,69,63,58,51,45,38,32,25,18,10,3],[164,515,199,3,11,18,25,33,40,46,53,59,65,71,76,80,85,88,91,94,96,98,98,99,98,98,96,94,91,88,85,80,76,71,65,59,53,46,40,33,25,18,11,3],[177,515,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,101,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[189,515,204,3,11,18,26,33,41,48,54,61,67,72,78,82,87,90,94,96,98,100,101,101,101,100,98,96,94,90,87,82,78,72,67,61,54,48,41,33,26,18,11,3],[202,515,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[214,515,206,3,11,18,26,34,41,48,55,61,67,73,78,83,87,91,94,97,99,101,102,102,102,101,99,97,94,91,87,83,78,73,67,61,55,48,41,34,26,18,11,3],[226,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[239,515,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,99,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[251,515,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,97,99,101,102,102,102,101,99,97,94,91,87,83,79,73,68,62,55,48,41,34,26,19,11,3],[264,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,99,101,102,102,101,101,99,97,94,91,87,82,78,73,68,62,55,48,41,34,26,19,11,3],[276,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,89,92,95,98,100,101,102,102,102,101,99,97,94,91,87,82,76,72,68,62,55,48,41,34,26,19,11,3],[288,515,208,3,11,19,26,34,41,48,55,62,68,74,80,85,90,93,96,99,100,101,102,102,102,101,100,98,95,92,88,83,77,71,67,62,55,48,41,34,26,19,11,3],[301,515,208,3,11,19,26,34,41,48,55,61,67,75,82,87,91,95,97,99,101,102,102,102,102,101,100,98,96,93,89,85,78,71,64,60,55,48,41,34,26,19,11,3],[313,515,208,3,11,19,26,34,41,48,55,61,68,77,84,89,92,95,98,100,101,102,102,103,102,101,100,98,96,93,90,86,80,72,63,57,55,48,41,34,26,19,11,3],[326,515,207,3,11,19,26,34,41,48,54,61,70,78,84,88,91,94,96,98,100,101,102,102,101,100,98,96,94,92,89,86,81,73,63,55,53,48,41,34,26,19,11,3],[338,515,207,3,11,19,26,34,41,48,53,61,71,78,83,87,89,91,93,95,97,99,100,101,100,97,95,93,91,89,87,84,80,74,64,54,49,48,41,34,26,19,11,3],[351,515,206,3,11,18,26,34,41,46,52,61,70,77,81,84,87,88,89,90,93,96,99,99,98,94,91,89,88,87,84,82,78,72,64,54,48,47,41,34,26,18,11,3],[363,515,205,3,11,18,26,33,40,45,52,61,69,74,78,81,84,86,86,87,89,93,97,99,96,91,87,86,85,84,82,79,75,70,64,55,48,46,41,34,26,18,11,3],[375,515,205,3,11,18,26,33,39,44,52,61,67,72,75,79,82,84,85,85,86,91,98,101,97,90,85,84,84,83,80,76,73,68,63,56,47,43,40,33,26,18,11,3],[388,515,204,3,11,18,26,33,39,45,53,60,66,70,74,78,81,83,84,84,86,92,100,103,99,91,85,84,83,82,80,76,72,68,63,57,49,44,40,33,26,18,11,3],[400,515,203,3,11,18,26,33,39,46,54,61,66,71,74,78,81,83,84,85,88,95,103,107,103,94,88,85,84,82,80,77,73,69,65,59,51,46,40,33,26,18,11,3],[413,515,202,3,11,18,26,33,40,47,55,62,68,72,76,79,81,83,85,87,91,99,107,111,107,99,91,87,84,83,81,78,75,71,66,60,52,45,40,33,26,18,11,3],[425,515,202,3,11,18,26,33,40,47,56,63,69,74,77,80,82,84,86,89,94,102,111,115,112,103,94,89,86,84,82,80,77,73,68,61,52,44,40,33,26,18,11,3],[438,515,201,3,11,18,26,33,38,45,55,64,70,75,79,82,84,86,88,91,97,106,115,119,116,107,97,91,88,86,84,81,78,74,69,62,53,44,40,33,26,18,11,3],[450,515,200,3,11,18,25,33,38,45,56,64,71,76,80,83,85,87,89,93,100,110,119,122,120,112,101,93,89,87,85,82,79,75,70,63,54,45,40,33,25,18,11,3],[462,515,199,3,10,18,25,32,38,45,56,65,71,76,81,84,86,88,90,94,102,112,120,123,122,115,104,94,90,88,86,83,80,76,70,63,54,45,39,33,25,18,10,3],[475,515,197,3,10,18,25,32,37,44,55,64,71,76,81,84,87,88,90,94,102,111,118,121,119,112,103,94,90,88,86,84,81,76,70,63,53,44,39,32,25,18,10,3],[487,515,196,4,11,18,26,33,38,44,54,64,70,76,80,84,86,88,90,93,98,104,111,114,112,106,99,93,90,88,86,84,80,76,70,61,52,44,39,33,26,18,11,4],[500,515,194,6,13,20,27,34,40,45,54,63,70,75,80,83,86,87,89,92,96,100,104,106,105,101,97,93,90,87,85,83,80,75,68,58,48,43,40,34,27,20,13,6],[512,515,192,8,15,22,29,35,41,45,53,61,68,73,78,82,84,86,89,92,96,99,102,103,102,100,97,93,89,86,84,81,78,73,67,58,49,44,41,35,29,22,15,8],[525,515,190,12,18,25,31,37,43,46,51,59,65,71,76,80,82,85,88,91,95,99,101,102,102,100,97,92,88,84,82,79,76,71,65,58,50,46,43,37,31,25,18,12],[537,515,187,16,22,28,34,40,45,46,49,56,63,69,74,77,80,82,85,89,94,97,100,101,100,98,95,90,86,82,79,77,74,69,63,56,48,45,45,40,34,28,22,16],[549,515,184,21,26,32,37,43,48,47,46,52,60,66,71,75,78,80,83,87,92,95,98,99,98,97,93,89,84,80,78,75,72,67,61,54,47,47,47,43,37,32,26,21],[562,515,181,26,31,36,41,46,51,52,47,50,57,63,69,73,76,79,82,86,91,95,97,98,98,96,93,89,84,80,76,73,70,65,59,52,49,52,51,46,41,36,31,26],[574,515,177,31,36,40,45,49,53,56,50,48,54,60,66,70,74,78,81,86,90,94,96,97,97,95,92,88,84,79,76,72,67,62,56,51,52,56,53,49,45,40,36,31],[587,515,172,37,41,45,49,53,56,60,59,51,51,57,63,68,73,77,81,84,88,91,93,94,94,93,90,87,83,79,75,70,65,59,53,53,60,60,56,53,49,45,41,37],[599,515,167,42,45,49,52,56,59,62,65,63,55,55,60,66,71,76,80,84,87,89,91,92,92,91,89,86,83,79,74,69,63,57,56,63,65,62,59,56,52,49,45,42],[612,515,160,47,50,53,56,59,62,65,67,69,67,60,61,65,71,76,80,83,86,88,89,90,90,89,88,85,83,79,74,69,63,60,66,69,67,65,62,59,56,53,50,47],[624,515,150,51,54,57,59,62,64,66,69,71,72,71,67,68,72,76,80,83,85,87,88,88,88,88,87,85,82,79,75,71,67,67,71,71,69,66,64,62,59,57,54,51],[636,515,137,56,58,60,62,64,66,68,70,71,73,74,74,73,74,77,79,81,83,84,85,85,85,85,84,83,81,79,76,74,74,74,73,71,70,68,66,64,62,60,58,56],[649,515,120,59,61,62,64,66,67,69,70,72,73,74,75,76,77,77,78,79,80,81,81,81,81,81,81,80,79,78,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[661,515,92,62,63,64,65,66,67,69,70,71,71,72,73,74,75,75,76,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,71,70,69,67,66,65,64,63,62],[674,515,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[686,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[27,495,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[40,495,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[52,495,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[65,495,133,3,8,13,18,23,27,32,36,41,44,48,52,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,52,48,44,41,36,32,27,23,18,13,8,3],[78,495,150,3,9,14,20,25,31,36,41,45,50,54,58,61,65,67,70,72,73,74,75,75,75,74,73,72,70,67,65,61,58,54,50,45,41,36,31,25,20,14,9,3],[90,495,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[103,495,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,87,87,87,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[116,495,184,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,85,87,89,90,91,91,91,90,89,87,85,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[128,495,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,96,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[141,495,201,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[154,495,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,98,100,101,102,102,102,101,100,98,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[166,495,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[179,495,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[191,495,213,3,11,19,27,35,42,49,57,63,70,75,81,86,90,94,98,100,103,104,105,105,105,104,103,100,98,94,90,86,81,75,70,63,57,49,42,35,27,19,11,3],[204,495,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,95,98,101,103,105,105,106,105,105,103,101,98,95,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[217,495,215,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[229,495,215,3,11,19,27,35,43,50,57,64,70,76,81,86,91,94,98,101,103,104,105,105,105,104,103,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[242,495,215,3,11,19,27,35,43,50,57,64,70,76,81,85,90,94,97,100,102,103,104,104,104,103,102,99,96,93,89,84,79,75,70,64,57,50,43,35,27,19,11,3],[255,495,216,3,11,19,27,35,43,50,57,64,70,75,80,85,90,93,97,99,101,102,103,103,103,102,100,98,95,92,87,82,76,72,69,64,57,50,43,35,27,19,11,3],[267,495,216,3,11,19,27,35,43,50,57,63,68,73,80,85,90,94,97,99,101,102,102,102,102,101,100,98,95,91,87,81,75,68,64,63,57,50,43,35,27,19,11,3],[280,495,216,3,11,19,27,35,43,50,57,61,66,74,80,86,90,94,96,99,100,101,102,102,101,100,99,97,94,91,87,81,74,66,59,60,57,50,43,35,27,19,11,3],[293,495,216,3,11,19,27,35,43,50,56,59,66,75,82,87,90,93,95,97,99,100,100,100,100,98,96,95,92,90,86,81,74,65,56,54,56,50,43,35,27,19,11,3],[305,495,216,3,11,19,27,35,43,50,52,57,67,76,82,86,89,91,92,93,95,97,99,99,97,95,92,91,89,87,84,80,74,65,55,48,52,50,43,35,27,19,11,3],[318,495,215,3,11,19,27,35,43,48,50,57,67,76,81,84,86,87,88,89,91,94,97,97,94,90,88,86,86,84,82,78,73,66,55,46,46,49,43,35,27,19,11,3],[331,495,215,3,11,19,27,35,42,45,48,57,67,74,78,81,83,84,85,85,87,91,96,96,92,87,84,83,83,81,78,75,71,65,56,47,45,48,42,35,27,19,11,3],[343,495,214,3,11,19,27,35,42,44,48,57,65,71,74,78,80,82,82,82,84,90,97,98,92,85,82,82,81,79,76,72,68,64,57,49,45,47,42,35,27,19,11,3],[356,495,213,3,11,19,27,35,42,45,50,57,64,68,72,75,78,81,82,82,84,91,100,102,95,86,82,81,80,78,75,71,67,63,57,50,44,42,42,35,27,19,11,3],[369,495,213,3,11,19,27,35,42,46,51,57,63,67,71,75,78,81,82,83,87,95,104,106,100,90,84,82,81,79,76,73,69,64,59,52,44,41,41,35,27,19,11,3],[381,495,212,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,85,90,100,109,111,105,95,88,84,82,80,78,75,71,66,61,54,46,42,41,34,27,19,11,3],[394,495,211,3,11,19,27,34,42,46,52,59,65,70,74,77,80,82,84,87,94,104,114,116,110,100,91,86,84,82,80,77,73,68,63,56,47,43,41,34,27,19,11,3],[407,495,210,3,11,19,27,34,41,46,52,60,66,71,76,79,82,84,86,90,97,109,118,121,115,105,95,89,86,84,81,79,75,70,64,57,47,42,41,34,27,19,11,3],[419,495,210,3,11,19,27,34,41,44,51,60,67,72,77,80,83,86,88,93,101,113,122,124,120,111,99,92,88,86,83,80,76,71,65,58,48,42,40,34,27,19,11,3],[432,495,209,3,11,19,26,34,41,44,51,60,67,73,78,82,84,87,90,95,105,116,123,125,122,114,103,94,89,87,84,81,77,72,66,59,49,42,38,34,26,19,11,3],[444,495,208,3,11,19,26,34,41,45,51,61,68,73,79,83,85,88,91,97,106,115,121,123,120,113,104,95,90,88,85,82,78,73,66,59,50,41,37,34,26,19,11,3],[457,495,206,3,11,19,26,34,41,43,50,60,67,73,79,83,86,88,90,95,102,109,115,117,114,108,101,94,90,88,86,83,78,73,67,60,50,41,37,33,26,19,11,3],[470,495,205,3,11,18,26,33,40,43,49,59,67,73,79,83,86,88,90,94,98,104,108,109,107,103,98,94,90,88,85,83,78,73,67,60,52,44,39,33,26,18,11,3],[482,495,204,4,11,19,26,34,41,44,50,59,67,73,78,82,85,88,90,94,97,101,104,105,104,102,98,94,91,88,85,82,78,73,67,60,53,45,39,34,26,19,11,4],[495,495,202,6,13,20,28,35,41,45,50,59,66,72,77,81,85,87,91,94,98,101,104,105,104,102,99,95,91,88,84,81,77,72,66,59,52,44,40,35,28,20,13,6],[508,495,200,8,16,23,30,36,42,44,49,57,64,70,75,80,84,87,90,94,98,101,104,105,104,102,99,95,90,87,83,80,76,71,65,58,52,45,41,36,30,23,16,8],[520,495,198,12,19,25,32,38,44,45,48,55,62,68,74,79,82,85,88,92,97,100,103,104,103,101,98,93,89,85,82,79,75,70,64,57,50,45,42,38,32,25,19,12],[533,495,195,16,22,29,35,41,46,45,46,53,60,67,73,77,80,83,86,90,94,98,101,101,101,99,96,91,87,83,80,78,74,69,63,57,50,45,43,41,35,29,22,16],[546,495,192,21,27,32,38,44,49,47,45,50,58,65,71,76,79,81,84,88,93,97,100,101,100,99,96,92,87,83,80,77,73,68,62,56,51,46,46,44,38,32,27,21],[558,495,188,26,31,36,42,47,51,52,47,50,57,64,70,74,78,81,84,88,93,97,99,100,100,99,96,92,87,83,80,76,72,67,61,56,51,49,50,47,42,36,31,26],[571,495,184,31,36,41,45,50,54,57,51,49,55,62,68,73,77,80,84,88,92,95,98,98,98,97,95,91,87,83,80,75,71,66,60,55,51,52,54,50,45,41,36,31],[584,495,179,37,41,45,49,53,57,61,59,50,52,60,66,71,76,80,84,87,91,94,95,96,96,95,93,91,87,83,79,75,70,65,59,54,54,58,57,53,49,45,41,37],[596,495,173,42,46,49,53,56,60,63,64,54,51,57,64,70,75,79,83,87,90,93,94,95,95,94,93,90,87,84,79,75,70,64,59,58,63,63,60,56,53,49,46,42],[609,495,166,47,50,53,56,59,62,65,68,65,58,59,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,84,80,76,70,65,62,66,68,65,62,59,56,53,50,47],[622,495,156,51,54,57,59,62,65,67,69,71,70,66,67,71,76,80,83,86,88,90,91,92,92,91,90,89,86,84,81,77,72,68,67,70,69,67,65,62,59,57,54,51],[634,495,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,79,82,84,86,87,87,88,88,87,87,86,84,82,80,77,74,72,72,72,70,68,66,64,62,60,58,56],[647,495,125,59,61,63,64,66,68,69,71,72,74,75,76,76,77,79,80,81,82,83,83,83,83,83,82,82,81,80,78,77,76,75,73,72,71,69,68,66,64,63,61,59],[660,495,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,78,78,78,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[672,495,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[685,495,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,523,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[49,523,63,3,5,8,10,12,15,17,19,21,23,24,26,27,29,30,31,32,32,33,33,33,33,33,32,32,31,30,29,27,26,24,23,21,19,17,15,12,10,8,5,3],[61,523,107,3,7,11,15,19,23,26,30,33,36,39,42,45,47,49,51,52,53,54,54,54,54,54,53,52,51,49,47,45,42,39,36,33,30,26,23,19,15,11,7,3],[73,523,129,3,8,13,17,22,27,31,35,39,43,47,50,53,56,58,60,62,63,64,65,65,65,64,63,62,60,58,56,53,50,47,43,39,35,31,27,22,17,13,8,3],[84,523,146,3,9,14,19,25,30,35,40,44,49,53,56,60,63,66,68,70,71,72,73,73,73,72,71,70,68,66,63,60,56,53,49,44,40,35,30,25,19,14,9,3],[96,523,159,3,9,15,21,27,32,38,43,48,53,57,61,65,68,71,74,76,77,79,79,79,79,79,77,76,74,71,68,65,61,57,53,48,43,38,32,27,21,15,9,3],[108,523,169,3,9,16,22,28,34,40,46,51,56,61,65,69,72,76,78,80,82,83,84,84,84,83,82,80,78,76,72,69,65,61,56,51,46,40,34,28,22,16,9,3],[120,523,178,3,10,16,23,30,36,42,48,53,59,64,68,72,76,79,82,85,86,88,89,89,89,88,86,85,82,79,76,72,68,64,59,53,48,42,36,30,23,16,10,3],[132,523,187,3,10,17,24,31,37,44,50,56,61,67,71,76,80,83,86,89,90,92,93,93,93,92,90,89,86,83,80,76,71,67,61,56,50,44,37,31,24,17,10,3],[144,523,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,96,96,97,96,96,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[156,523,201,3,11,18,26,33,40,47,54,60,66,71,77,81,85,89,92,95,97,98,99,100,99,98,97,95,92,89,85,81,77,71,66,60,54,47,40,33,26,18,11,3],[167,523,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[179,523,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[191,523,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,98,100,101,102,103,102,101,100,98,95,92,88,84,79,73,68,62,55,48,41,34,26,19,11,3],[203,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[215,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[227,523,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,95,97,99,101,102,102,101,101,99,97,95,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[239,523,209,3,11,19,26,34,42,49,56,62,68,74,79,83,86,89,92,94,96,98,99,99,99,98,96,94,92,89,86,83,79,74,68,62,56,49,42,34,26,19,11,3],[250,523,210,3,11,19,27,34,42,49,56,62,68,72,74,78,82,86,89,92,94,95,96,96,96,95,93,91,88,85,81,78,78,74,68,62,56,49,42,34,27,19,11,3],[262,523,210,3,11,19,27,34,42,49,56,62,67,67,70,75,81,85,88,90,92,93,94,94,94,93,91,89,86,83,78,74,71,71,68,62,56,49,42,34,27,19,11,3],[274,523,210,3,11,19,27,34,42,49,56,62,65,63,69,75,80,84,87,89,91,92,92,92,92,91,90,88,85,82,78,72,66,62,64,62,56,49,42,34,27,19,11,3],[286,523,210,3,11,19,27,34,42,49,55,59,58,62,69,76,80,84,86,87,88,89,91,91,91,90,89,87,84,82,78,73,65,56,54,60,56,49,42,34,27,19,11,3],[298,523,210,3,11,19,27,34,42,49,52,50,53,62,70,76,79,82,83,84,84,86,88,90,89,88,86,84,82,80,77,73,66,56,49,55,55,49,42,34,27,19,11,3],[310,523,209,3,11,19,26,34,41,48,46,46,54,63,70,75,77,79,80,80,81,83,86,89,88,86,82,79,78,77,75,72,67,58,47,47,54,49,41,34,26,19,11,3],[322,523,209,3,11,19,26,34,41,46,44,47,56,64,69,72,75,78,79,78,78,80,86,90,89,84,78,76,76,75,73,70,66,59,48,44,52,49,41,34,26,19,11,3],[333,523,208,3,11,19,26,34,41,43,44,50,57,64,68,71,74,76,78,78,78,81,88,94,92,85,77,75,74,73,71,67,64,58,49,43,49,48,41,34,26,19,11,3],[345,523,207,3,11,19,26,34,40,43,46,53,59,64,68,71,74,77,78,79,80,84,93,99,98,89,80,75,74,72,70,66,62,57,49,41,43,47,41,34,26,19,11,3],[357,523,207,3,11,19,26,34,39,43,49,56,61,66,70,73,76,78,80,81,84,90,99,106,105,96,85,78,76,73,70,67,62,57,50,42,41,46,41,34,26,19,11,3],[369,523,206,3,11,18,26,34,39,44,52,59,64,69,73,76,79,81,82,84,88,96,105,112,111,103,91,82,78,75,73,69,65,60,53,45,42,46,41,34,26,18,11,3],[381,523,205,3,11,18,26,33,40,46,54,62,67,72,76,79,81,83,85,88,93,101,111,117,117,109,97,87,81,78,75,72,68,63,56,48,43,46,41,33,26,18,11,3],[393,523,204,3,11,18,26,33,40,47,56,64,69,74,78,81,84,86,88,91,97,107,116,121,120,114,103,92,85,81,78,75,71,65,59,51,44,45,41,33,26,18,11,3],[405,523,204,3,11,18,26,33,40,48,57,65,71,76,80,83,86,88,90,94,101,110,117,121,121,116,106,95,88,84,81,77,73,68,61,52,42,41,40,33,26,18,11,3],[416,523,203,3,11,18,26,33,41,49,59,67,72,77,82,85,88,90,91,95,102,108,114,117,117,113,105,96,90,86,83,80,75,69,63,53,42,40,40,33,26,18,11,3],[428,523,202,3,11,18,26,33,41,50,60,68,74,78,83,86,89,91,93,95,100,105,109,111,111,107,102,96,90,87,85,81,77,71,64,56,46,41,39,33,26,18,11,3],[440,523,201,3,11,18,26,33,41,51,60,69,75,79,83,87,90,92,94,96,100,103,106,107,107,104,100,96,91,88,86,82,77,72,65,57,47,41,39,33,26,18,11,3],[452,523,199,3,11,18,25,33,42,52,61,69,75,80,84,87,90,92,95,98,101,104,106,107,107,105,101,97,93,89,86,83,78,73,66,57,46,40,39,33,25,18,11,3],[464,523,198,4,11,19,26,34,43,52,62,69,75,80,84,87,90,93,96,99,102,105,108,108,108,106,102,98,94,90,86,83,78,72,66,58,48,42,39,33,26,19,11,4],[476,523,196,6,13,20,27,35,43,53,62,69,75,80,84,87,90,93,96,99,103,106,108,108,108,106,102,98,94,90,86,82,78,72,65,58,49,43,40,34,27,20,13,6],[488,523,194,8,15,22,29,36,45,54,62,69,75,80,84,87,90,92,95,98,102,105,107,107,106,104,101,97,92,89,86,82,77,71,65,57,49,43,42,36,29,22,15,8],[499,523,192,12,19,25,31,38,46,55,63,69,75,80,84,87,90,92,94,97,101,105,106,107,106,104,100,95,91,88,85,81,77,71,64,56,49,45,43,38,31,25,19,12],[511,523,189,16,22,28,34,41,48,56,63,70,76,80,84,87,90,92,94,98,102,105,107,108,107,105,101,96,91,88,85,81,77,71,64,55,48,45,45,40,34,28,22,16],[523,523,186,21,27,32,38,43,50,57,64,70,76,80,84,87,90,93,96,99,102,105,107,107,106,105,101,97,92,89,85,81,77,71,64,56,48,47,48,43,38,32,27,21],[535,523,183,26,31,36,41,46,52,58,64,71,76,80,84,87,90,93,96,99,102,104,105,105,105,103,101,97,93,89,85,81,77,71,64,57,52,53,51,46,41,36,31,26],[547,523,178,31,36,40,45,49,54,59,65,71,76,80,84,88,91,94,97,99,102,103,104,104,104,102,100,97,93,90,86,81,76,71,64,57,54,57,54,49,45,40,36,31],[559,523,174,37,41,45,49,53,56,61,65,71,76,80,84,88,91,95,98,100,102,104,104,104,104,102,100,97,94,90,86,81,76,70,63,57,56,59,56,53,49,45,41,37],[571,523,168,42,45,49,52,56,59,63,66,71,76,80,84,88,92,95,98,101,103,104,105,105,104,103,101,98,95,91,86,81,76,70,64,61,63,62,59,56,52,49,45,42],[582,523,161,47,50,53,56,59,62,65,68,71,75,80,84,88,91,95,97,100,101,102,103,103,102,101,100,97,94,90,86,82,76,71,67,68,67,65,62,59,56,53,50,47],[594,523,151,51,54,57,59,62,64,67,69,71,75,79,83,86,89,92,94,96,97,98,98,98,98,97,96,94,91,89,85,81,77,73,72,71,69,67,64,62,59,57,54,51],[606,523,138,56,58,60,62,64,66,68,70,72,74,77,80,83,85,87,89,90,91,91,92,92,91,91,90,89,87,85,83,80,77,75,73,72,70,68,66,64,62,60,58,56],[618,523,122,59,61,62,64,66,67,69,70,72,73,75,76,78,80,81,82,83,84,84,85,85,84,84,84,83,82,81,79,78,76,74,73,72,70,69,67,66,64,62,61,59],[630,523,93,62,63,64,65,66,68,69,70,71,72,72,73,74,75,75,76,76,77,77,77,78,77,77,77,77,76,75,75,74,73,72,72,71,70,69,68,66,65,64,63,62],[642,523,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[653,523,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,515,66,3,6,8,10,13,15,17,20,22,24,26,27,29,30,31,32,33,34,34,35,35,35,34,34,33,32,31,30,29,27,26,24,22,20,17,15,13,10,8,6,3],[63,515,113,3,7,12,16,20,24,28,31,35,38,42,44,47,49,52,53,55,56,57,57,57,57,57,56,55,53,52,49,47,44,42,38,35,31,28,24,20,16,12,7,3],[76,515,137,3,8,13,18,23,28,33,37,42,46,49,53,56,59,62,64,65,67,68,68,69,68,68,67,65,64,62,59,56,53,49,46,42,37,33,28,23,18,13,8,3],[89,515,155,3,9,15,20,26,31,37,42,47,51,56,59,63,66,69,72,74,75,76,77,77,77,76,75,74,72,69,66,63,59,56,51,47,42,37,31,26,20,15,9,3],[101,515,168,3,9,16,22,28,34,40,45,51,56,60,65,68,72,75,78,80,82,83,84,84,84,83,82,80,78,75,72,68,65,60,56,51,45,40,34,28,22,16,9,3],[114,515,179,3,10,16,23,30,36,42,48,54,59,64,69,73,76,80,83,85,87,88,89,89,89,88,87,85,83,80,76,73,69,64,59,54,48,42,36,30,23,16,10,3],[127,515,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[140,515,198,3,10,18,25,32,39,46,53,59,65,70,75,80,84,88,91,93,96,97,98,98,98,97,96,93,91,88,84,80,75,70,65,59,53,46,39,32,25,18,10,3],[153,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[166,515,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[179,515,217,3,11,19,27,35,43,50,57,64,71,77,82,87,92,96,99,102,104,106,107,107,107,106,104,102,99,96,92,87,82,77,71,64,57,50,43,35,27,19,11,3],[192,515,218,3,11,19,27,35,43,51,58,65,71,77,83,88,92,96,100,103,105,107,108,108,108,107,105,103,100,96,92,88,83,77,71,65,58,51,43,35,27,19,11,3],[205,515,219,3,11,19,28,36,43,51,58,65,71,77,83,88,93,97,100,103,105,107,108,108,108,107,105,103,100,97,93,88,83,77,71,65,58,51,43,36,28,19,11,3],[218,515,220,3,11,20,28,36,43,51,58,65,72,78,83,89,93,97,101,104,106,107,108,109,108,107,106,104,101,97,93,89,83,78,72,65,58,51,43,36,28,20,11,3],[230,515,221,3,11,20,28,36,44,51,58,65,72,78,84,89,93,97,101,104,106,108,109,109,109,108,106,104,101,97,93,89,84,78,72,65,58,51,44,36,28,20,11,3],[243,515,221,3,11,20,28,36,44,51,59,65,72,78,84,89,94,98,101,104,106,108,109,109,109,108,106,104,101,98,94,89,84,78,72,65,59,51,44,36,28,20,11,3],[256,515,222,3,11,20,28,36,44,51,59,66,72,78,84,89,93,96,99,102,104,106,107,107,107,106,105,103,100,97,94,89,84,78,72,66,59,51,44,36,28,20,11,3],[269,515,222,3,11,20,28,36,44,51,59,66,72,78,83,86,90,93,97,100,102,104,105,105,105,104,103,101,98,95,92,89,84,78,72,66,59,51,44,36,28,20,11,3],[282,515,222,3,11,20,28,36,44,51,59,66,72,77,79,82,87,92,95,98,101,102,103,104,104,103,102,100,97,94,90,86,82,78,72,66,59,51,44,36,28,20,11,3],[295,515,222,3,11,20,28,36,44,51,59,66,70,71,75,81,87,91,95,98,100,102,102,103,103,102,101,99,97,94,90,85,80,76,71,65,59,51,44,36,28,20,11,3],[308,515,222,3,11,20,28,36,44,51,59,62,62,67,74,81,87,91,95,98,100,101,102,102,102,102,101,99,97,94,90,86,81,74,67,63,59,51,44,36,28,20,11,3],[321,515,222,3,11,20,28,36,44,51,57,55,57,67,76,83,88,92,96,98,100,101,102,103,102,102,101,100,98,95,92,88,83,76,68,61,58,51,44,36,28,20,11,3],[334,515,221,3,11,20,28,36,44,51,57,53,58,69,78,85,89,93,96,98,100,102,102,103,103,102,101,100,98,96,93,89,85,78,70,61,56,51,44,36,28,20,11,3],[346,515,221,3,11,20,28,36,44,51,54,52,60,71,80,85,89,92,94,96,98,100,102,102,102,101,100,98,97,95,93,90,86,80,71,62,54,50,44,36,28,20,11,3],[359,515,220,3,11,20,28,36,44,50,48,50,61,71,78,83,86,89,91,92,94,97,100,101,101,99,96,94,94,92,91,88,85,80,73,63,53,48,43,36,28,20,11,3],[372,515,220,3,11,20,28,36,43,49,47,51,60,69,74,79,82,85,86,86,88,92,97,100,99,95,91,89,89,88,87,85,82,78,72,63,53,46,42,36,28,20,11,3],[385,515,219,3,11,19,28,35,43,48,47,52,59,66,71,75,78,81,82,83,84,89,96,101,98,92,87,85,85,84,83,81,77,74,69,62,52,45,41,35,28,19,11,3],[398,515,218,3,11,19,27,35,43,44,46,53,59,64,69,73,77,79,81,81,83,89,99,104,101,92,85,83,82,82,80,77,74,70,66,60,53,45,40,35,27,19,11,3],[411,515,217,3,11,19,27,35,42,42,46,54,60,66,70,74,77,80,81,83,86,94,104,109,106,96,87,83,82,81,80,76,73,69,64,59,53,45,40,35,27,19,11,3],[424,515,216,3,11,19,27,35,42,43,47,56,62,68,72,76,79,81,83,85,91,100,110,114,111,101,92,86,83,82,80,77,73,69,65,60,53,45,40,35,27,19,11,3],[437,515,216,3,11,19,27,35,42,43,48,57,64,70,74,78,81,83,85,89,95,106,115,120,116,106,96,89,85,83,81,79,75,71,67,61,54,45,40,35,27,19,11,3],[450,515,215,3,11,19,27,35,42,43,50,59,66,72,76,80,83,85,88,92,101,112,121,124,121,112,100,92,88,85,83,80,77,73,68,62,54,45,40,35,27,19,11,3],[463,515,214,3,11,19,27,35,41,44,52,61,67,73,78,81,84,87,90,96,106,117,124,127,124,116,105,95,90,87,85,82,79,74,69,63,54,44,39,35,27,19,11,3],[475,515,212,3,11,19,27,34,39,42,52,62,68,74,79,83,86,88,91,97,107,117,124,127,125,118,107,96,91,88,86,83,80,75,69,63,54,44,39,34,27,19,11,3],[488,515,211,3,11,19,27,34,38,42,53,62,69,75,80,83,86,88,91,97,104,113,119,122,120,114,105,96,91,89,87,84,80,75,70,63,54,44,39,34,27,19,11,3],[501,515,210,4,12,19,27,35,39,44,54,62,69,75,79,83,86,88,91,96,101,106,111,113,111,107,101,95,91,89,87,84,80,75,70,63,54,43,39,34,27,19,12,4],[514,515,208,6,13,21,28,35,40,46,54,62,68,74,79,83,86,88,92,96,100,103,106,107,106,103,99,95,91,89,86,84,80,75,69,63,54,44,39,35,28,21,13,6],[527,515,206,8,16,23,30,37,41,45,53,60,67,73,78,82,85,88,92,96,100,103,105,105,105,102,99,95,91,88,86,83,79,74,68,62,53,45,41,37,30,23,16,8],[540,515,203,12,19,26,33,39,42,46,52,59,65,72,76,80,83,86,90,95,99,102,104,105,104,102,98,94,90,87,84,81,77,72,66,60,52,45,42,39,33,26,19,12],[553,515,200,16,23,29,35,41,44,45,51,58,64,70,75,78,81,84,88,93,97,100,102,103,102,100,96,92,88,85,82,79,75,70,64,57,51,47,46,42,35,29,23,16],[566,515,197,21,27,33,39,44,46,46,50,57,63,69,73,77,80,83,87,92,96,99,100,101,100,98,94,89,85,82,80,77,73,68,61,54,48,47,49,44,39,33,27,21],[579,515,193,26,31,37,42,47,51,49,51,56,62,67,72,76,79,83,87,91,95,98,100,100,99,97,93,88,84,81,78,75,71,66,59,52,46,47,51,47,42,37,31,26],[592,515,189,31,36,41,46,50,54,53,51,54,60,66,71,75,79,83,87,90,94,96,97,98,97,95,92,88,84,81,77,74,69,64,57,51,47,50,54,50,46,41,36,31],[604,515,184,37,41,45,49,54,58,58,52,53,58,64,70,74,79,83,87,90,93,94,95,95,95,93,90,87,84,80,76,72,67,61,54,49,51,58,57,54,49,45,41,37],[617,515,178,42,46,49,53,57,60,62,56,52,57,63,69,74,79,83,87,90,92,94,94,94,94,92,90,87,83,79,75,70,65,59,52,50,60,63,60,57,53,49,46,42],[630,515,171,47,50,53,57,60,63,66,65,58,58,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,83,79,75,70,65,59,55,58,67,66,63,60,57,53,50,47],[643,515,160,51,54,57,60,62,65,67,69,69,66,67,72,76,80,84,86,89,90,91,92,92,91,90,88,86,83,80,76,72,68,66,69,70,70,67,65,62,60,57,54,51],[656,515,146,56,58,60,62,64,67,69,71,72,73,72,74,77,80,82,84,86,87,87,88,88,88,87,86,84,82,80,77,74,73,74,74,72,71,69,67,64,62,60,58,56],[669,515,129,59,61,63,64,66,68,69,71,73,74,75,76,77,79,80,81,82,83,83,83,83,83,83,82,81,80,79,78,76,76,75,74,73,71,69,68,66,64,63,61,59],[682,515,98,62,63,64,65,67,68,69,70,71,72,73,74,75,75,76,77,77,78,78,78,78,78,78,77,77,77,76,75,75,74,73,72,71,70,69,68,67,65,64,63,62],[695,515,53,63,64,65,65,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,72,72,72,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,65,65,64,63],[708,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[28,512,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[41,512,64,3,5,8,10,12,15,17,19,21,23,25,26,28,29,30,31,32,33,33,34,34,34,33,33,32,31,30,29,28,26,25,23,21,19,17,15,12,10,8,5,3],[54,512,109,3,7,11,15,19,23,27,30,34,37,40,43,45,48,50,51,53,54,55,55,55,55,55,54,53,51,50,48,45,43,40,37,34,30,27,23,19,15,11,7,3],[67,512,131,3,8,13,18,23,27,32,36,40,44,48,51,54,57,59,61,63,64,65,66,66,66,65,64,63,61,59,57,54,51,48,44,40,36,32,27,23,18,13,8,3],[80,512,149,3,9,14,20,25,30,35,40,45,49,54,57,61,64,67,69,71,72,74,74,74,74,74,72,71,69,67,64,61,57,54,49,45,40,35,30,25,20,14,9,3],[93,512,162,3,9,15,21,27,33,38,44,49,54,58,62,66,69,72,75,77,79,80,81,81,81,80,79,77,75,72,69,66,62,58,54,49,44,38,33,27,21,15,9,3],[106,512,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[119,512,182,3,10,17,23,30,36,43,49,54,60,65,69,74,77,81,84,86,88,89,90,90,90,89,88,86,84,81,77,74,69,65,60,54,49,43,36,30,23,17,10,3],[131,512,190,3,10,17,24,31,38,45,51,57,62,68,73,77,81,85,88,90,92,93,94,95,94,93,92,90,88,85,81,77,73,68,62,57,51,45,38,31,24,17,10,3],[144,512,198,3,10,18,25,32,39,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,39,32,25,18,10,3],[157,512,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,101,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[170,512,209,3,11,19,26,34,41,49,55,62,68,74,79,84,89,92,96,98,101,102,103,103,103,102,101,98,96,92,89,84,79,74,68,62,55,49,41,34,26,19,11,3],[183,512,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[196,512,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[209,512,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,103,104,105,104,103,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[222,512,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[235,512,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,93,97,99,102,103,104,104,104,103,101,99,97,93,90,85,81,75,69,63,56,49,42,35,27,19,11,3],[248,512,213,3,11,19,27,35,42,50,57,63,70,75,80,84,88,92,96,98,100,102,103,103,103,102,100,98,95,92,88,84,80,75,70,63,57,50,42,35,27,19,11,3],[261,512,213,3,11,19,27,35,42,50,57,63,70,75,79,83,87,91,95,98,100,101,102,102,102,101,99,97,94,91,87,82,78,75,70,63,57,50,42,35,27,19,11,3],[274,512,214,3,11,19,27,35,42,50,57,63,68,72,77,83,87,91,95,97,99,100,101,101,101,100,98,96,94,90,86,81,75,71,68,63,57,50,42,35,27,19,11,3],[287,512,214,3,11,19,27,35,42,50,57,62,64,70,77,83,88,92,95,97,99,100,100,100,100,99,98,96,94,91,87,81,75,68,63,61,57,50,42,35,27,19,11,3],[300,512,214,3,11,19,27,35,42,50,56,57,61,70,79,84,89,92,94,96,97,99,99,100,99,98,97,95,93,90,87,82,76,68,59,55,56,50,42,35,27,19,11,3],[312,512,213,3,11,19,27,35,42,49,54,54,61,72,80,85,88,90,91,93,94,96,98,98,98,96,94,91,90,88,85,82,77,69,59,51,53,49,42,35,27,19,11,3],[325,512,213,3,11,19,27,35,42,49,50,53,63,73,79,83,86,87,88,89,90,93,96,97,96,93,89,87,86,85,83,80,76,70,60,50,47,49,42,35,27,19,11,3],[338,512,213,3,11,19,27,35,42,47,47,53,64,72,77,81,83,85,85,85,86,89,94,97,95,89,85,83,83,82,80,78,74,69,60,50,45,48,42,35,27,19,11,3],[351,512,212,3,11,19,27,34,42,44,46,54,63,70,74,78,80,82,83,83,83,87,95,99,95,88,82,81,81,80,78,75,71,67,60,51,45,46,42,34,27,19,11,3],[364,512,211,3,11,19,27,34,41,44,48,55,63,68,72,75,79,81,82,82,83,88,97,102,98,89,82,80,80,79,76,72,69,64,59,51,44,42,41,34,27,19,11,3],[377,512,210,3,11,19,27,34,41,45,50,57,63,68,72,75,78,81,82,83,85,92,102,107,103,93,85,81,80,78,76,72,68,64,59,52,44,41,41,34,27,19,11,3],[390,512,210,3,11,19,27,34,41,45,51,59,64,69,73,76,79,81,83,85,89,98,108,112,109,99,89,83,81,79,77,73,70,65,60,53,44,41,41,34,27,19,11,3],[403,512,209,3,11,19,26,34,40,45,53,61,66,71,75,79,81,83,85,88,93,103,113,118,114,104,93,87,83,81,78,76,72,68,62,55,46,42,41,34,26,19,11,3],[416,512,208,3,11,19,26,34,39,45,54,62,68,74,78,81,83,85,87,91,98,109,119,123,120,110,98,90,86,83,80,78,74,70,64,57,49,43,41,34,26,19,11,3],[429,512,207,3,11,19,26,34,38,44,55,64,70,75,80,83,85,87,90,94,103,114,123,125,123,115,103,94,88,85,83,80,76,72,66,59,50,43,40,34,26,19,11,3],[442,512,206,3,11,19,26,34,39,45,56,65,71,77,81,84,87,89,92,97,107,117,124,126,124,118,107,97,90,87,84,81,78,73,67,61,51,43,40,34,26,19,11,3],[455,512,205,3,11,18,26,33,39,46,57,66,73,78,82,86,88,90,92,97,106,114,120,123,121,115,107,97,91,88,86,83,79,74,68,62,53,43,39,33,26,18,11,3],[468,512,204,3,11,18,26,33,39,46,57,67,73,78,83,86,88,90,92,97,103,108,113,116,114,109,103,96,91,88,86,84,80,75,69,62,52,42,37,33,26,18,11,3],[481,512,203,3,11,18,26,33,40,47,58,67,74,79,83,86,88,90,93,96,101,105,108,109,108,104,100,96,91,88,86,83,80,75,70,63,53,42,37,33,26,18,11,3],[494,512,202,4,11,19,26,34,41,49,58,67,73,78,82,85,87,90,93,97,100,104,106,106,105,103,100,96,92,88,85,83,79,75,69,62,54,44,38,33,26,19,11,4],[506,512,200,6,13,20,27,35,42,50,58,65,71,77,81,84,87,89,93,97,101,104,105,106,105,103,100,96,92,88,85,82,78,73,68,61,53,45,40,34,27,20,13,6],[519,512,198,8,15,22,29,36,42,49,57,64,70,75,79,82,85,88,92,96,100,103,105,106,105,103,100,96,91,86,83,80,76,71,66,60,53,46,42,36,29,22,15,8],[532,512,196,12,19,25,32,38,44,49,56,63,68,73,77,80,83,85,89,94,98,101,103,104,103,101,98,94,88,84,81,78,74,70,64,58,51,47,44,38,32,25,19,12],[545,512,193,16,22,29,35,41,45,48,54,61,67,72,76,79,81,84,88,93,97,99,101,102,101,99,96,92,87,82,79,76,73,68,63,56,49,46,46,41,35,29,22,16],[558,512,190,21,27,32,38,43,46,48,54,60,66,71,75,78,81,84,88,93,97,100,102,102,101,100,97,92,87,82,79,75,72,67,61,55,48,46,48,43,38,32,27,21],[571,512,186,26,31,36,41,46,48,49,54,59,64,69,74,77,81,84,88,93,97,100,102,102,102,100,97,92,87,83,78,75,71,66,60,54,48,49,51,46,41,36,31,26],[584,512,182,31,36,41,45,50,53,53,53,57,63,68,72,77,81,84,88,92,96,99,100,101,100,98,95,91,87,83,78,74,69,64,58,52,50,55,54,50,45,41,36,31],[597,512,177,37,41,45,49,53,57,58,56,56,61,66,71,76,80,84,88,92,95,97,98,99,98,97,94,91,87,83,78,73,68,62,55,50,53,59,57,53,49,45,41,37],[610,512,171,42,45,49,53,56,60,63,63,59,60,65,71,76,80,85,89,92,95,97,98,98,98,96,94,91,87,83,78,73,67,60,54,54,62,63,60,56,53,49,45,42],[623,512,164,47,50,53,56,59,62,65,67,67,64,66,71,76,81,85,88,91,94,96,97,97,96,95,93,91,87,83,78,73,67,62,60,66,67,65,62,59,56,53,50,47],[636,512,154,51,54,57,59,62,64,67,69,71,71,70,73,77,81,84,87,90,92,93,93,94,93,93,91,89,86,83,79,74,70,68,70,71,69,67,64,62,59,57,54,51],[649,512,141,56,58,60,62,64,66,68,70,72,73,74,75,77,80,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,74,73,72,70,68,66,64,62,60,58,56],[662,512,124,59,61,63,64,66,67,69,71,72,73,75,76,77,78,80,81,82,83,83,83,84,83,83,83,82,81,79,78,76,75,75,73,72,71,69,67,66,64,63,61,59],[675,512,94,62,63,64,65,66,68,69,70,71,72,73,73,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[688,512,51,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[700,512,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[36,517,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[48,517,61,3,5,8,10,12,14,16,18,20,22,24,25,27,28,29,30,31,31,32,32,32,32,32,31,31,30,29,28,27,25,24,22,20,18,16,14,12,10,8,5,3],[61,517,104,3,7,11,15,18,22,26,29,32,35,38,41,43,46,47,49,50,51,52,53,53,53,52,51,50,49,47,46,43,41,38,35,32,29,26,22,18,15,11,7,3],[73,517,125,3,8,12,17,22,26,30,34,38,42,46,49,52,54,57,59,60,61,62,63,63,63,62,61,60,59,57,54,52,49,46,42,38,34,30,26,22,17,12,8,3],[85,517,141,3,8,14,19,24,29,34,39,43,47,51,55,58,61,64,66,68,69,70,71,71,71,70,69,68,66,64,61,58,55,51,47,43,39,34,29,24,19,14,8,3],[97,517,154,3,9,15,20,26,31,37,42,47,51,55,59,63,66,69,71,73,75,76,77,77,77,76,75,73,71,69,66,63,59,55,51,47,42,37,31,26,20,15,9,3],[110,517,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,80,81,82,82,82,81,80,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[122,517,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[134,517,181,3,10,17,23,30,36,43,49,54,60,65,69,73,77,81,83,86,88,89,90,90,90,89,88,86,83,81,77,73,69,65,60,54,49,43,36,30,23,17,10,3],[147,517,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[159,517,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,95,96,97,96,95,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[171,517,199,3,10,18,25,32,40,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,40,32,25,18,10,3],[184,517,200,3,11,18,25,33,40,47,53,59,65,71,76,81,85,89,92,94,96,98,99,99,99,98,96,94,92,89,85,81,76,71,65,59,53,47,40,33,25,18,11,3],[196,517,201,3,11,18,26,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,26,18,11,3],[208,517,201,3,11,18,26,33,40,47,54,60,66,71,77,81,86,89,92,95,97,99,99,100,99,99,97,95,92,89,86,81,77,71,66,60,54,47,40,33,26,18,11,3],[220,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,86,89,93,95,97,99,100,100,100,99,97,95,93,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[233,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,85,89,92,95,97,98,99,99,99,98,97,95,92,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[245,517,203,3,11,18,26,33,40,47,54,60,66,72,77,81,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,77,72,66,60,54,47,40,33,26,18,11,3],[257,517,203,3,11,18,26,33,40,47,54,60,66,71,75,79,84,87,91,93,95,96,97,97,97,96,95,93,90,87,83,78,74,71,66,60,54,47,40,33,26,18,11,3],[270,517,203,3,11,18,26,33,40,47,54,60,65,69,74,79,84,88,91,93,95,96,96,97,96,95,94,92,90,87,83,78,72,68,65,60,54,47,40,33,26,18,11,3],[282,517,203,3,11,18,26,33,40,47,54,59,62,68,74,80,85,88,91,93,94,96,96,96,96,95,94,92,90,87,83,78,72,65,61,60,54,47,40,33,26,18,11,3],[294,517,203,3,11,18,26,33,40,47,54,55,60,68,76,81,85,88,90,92,93,94,95,95,95,94,93,91,89,86,83,79,73,65,58,58,54,47,40,33,26,18,11,3],[307,517,203,3,11,18,26,33,40,47,52,53,60,70,77,81,84,86,87,89,90,92,94,94,94,92,90,88,86,85,82,79,74,66,57,53,53,47,40,33,26,18,11,3],[319,517,203,3,11,18,26,33,40,47,49,53,62,70,76,80,82,84,85,85,87,89,92,94,93,90,87,85,83,82,80,78,74,67,58,51,51,47,40,33,26,18,11,3],[331,517,202,3,11,18,26,33,40,46,47,53,62,70,74,78,80,82,83,83,84,87,91,94,92,88,83,82,81,80,78,76,72,67,58,49,46,46,40,33,26,18,11,3],[343,517,202,3,11,18,26,33,40,44,47,54,62,68,72,76,78,81,81,81,82,85,92,96,93,86,81,80,79,78,76,73,70,65,58,49,45,46,40,33,26,18,11,3],[356,517,201,3,11,18,26,33,40,44,48,55,62,67,71,74,77,80,81,81,81,86,94,99,96,87,81,79,79,77,75,71,68,63,57,50,45,45,40,33,26,18,11,3],[368,517,200,3,11,18,25,33,39,44,50,57,63,67,71,75,78,80,81,82,84,90,99,104,101,91,83,80,79,77,75,71,67,63,58,51,44,42,39,33,25,18,11,3],[380,517,200,3,11,18,25,33,38,44,51,59,64,69,73,76,79,81,82,84,87,95,104,110,107,97,87,82,80,78,76,72,69,64,59,53,45,41,39,33,25,18,11,3],[393,517,199,3,10,18,25,32,38,44,53,61,67,71,75,78,81,82,84,86,91,100,110,115,112,102,92,85,82,80,77,75,71,67,61,55,47,41,39,33,25,18,10,3],[405,517,198,3,10,18,25,32,39,46,55,63,69,74,78,81,83,85,87,90,95,105,115,119,117,108,96,88,85,82,80,77,74,69,63,56,48,42,39,32,25,18,10,3],[417,517,197,3,10,18,25,32,39,47,57,65,70,75,80,83,85,87,89,93,100,110,119,122,120,112,101,92,87,85,82,79,76,71,65,58,48,41,39,32,25,18,10,3],[430,517,196,3,10,18,25,32,39,47,57,66,72,77,81,84,87,89,91,95,103,112,119,122,121,114,104,94,89,86,84,81,78,73,67,59,49,42,39,32,25,18,10,3],[442,517,195,3,10,18,25,32,40,48,59,67,73,78,82,86,88,90,91,95,102,110,115,118,117,111,103,95,90,88,85,83,79,74,68,61,50,43,39,32,25,18,10,3],[454,517,194,3,10,18,25,32,40,49,59,68,74,79,83,86,88,90,92,95,100,105,109,112,110,106,100,95,90,88,86,84,80,75,69,62,51,43,38,32,25,18,10,3],[466,517,193,3,10,18,25,32,39,48,59,68,75,79,83,86,88,90,92,95,99,103,106,107,106,103,99,95,91,88,86,84,80,76,70,63,52,43,38,32,25,18,10,3],[479,517,192,4,11,18,25,32,39,49,59,68,74,79,83,86,88,90,93,96,100,103,105,105,105,103,99,95,92,89,86,83,80,75,70,63,54,45,39,32,25,18,11,4],[491,517,190,6,13,20,26,33,40,50,59,67,73,78,82,85,87,89,92,96,100,103,105,105,105,103,100,96,92,88,85,83,79,74,69,62,54,46,40,33,26,20,13,6],[503,517,188,8,15,22,28,35,41,50,59,66,72,77,81,83,85,88,91,95,99,102,104,105,104,102,99,95,91,87,84,81,77,73,67,61,53,46,41,35,28,22,15,8],[516,517,186,12,18,25,31,37,43,50,58,65,71,76,79,82,84,86,88,92,97,100,102,103,102,100,97,93,89,85,82,80,76,71,66,60,52,47,43,37,31,25,18,12],[528,517,183,16,22,28,34,39,44,50,56,64,70,75,78,81,83,85,88,93,97,99,101,102,101,99,97,93,88,84,81,78,75,70,65,58,51,47,45,39,34,28,22,16],[540,517,180,21,26,32,37,42,46,50,56,63,68,73,77,80,83,86,89,93,97,100,102,103,102,100,97,93,88,84,81,78,74,69,64,57,49,47,47,42,37,32,26,21],[553,517,177,26,31,36,41,45,49,51,56,62,67,72,76,79,83,86,90,93,97,100,102,103,102,100,97,93,88,84,80,77,73,68,63,56,50,49,50,45,41,36,31,26],[565,517,173,31,36,40,45,49,52,53,56,61,66,71,75,79,83,86,90,93,96,99,100,101,100,99,96,92,88,84,80,76,72,67,61,55,52,54,53,49,45,40,36,31],[577,517,168,37,41,44,48,52,55,55,55,59,64,69,74,78,83,86,90,93,96,98,99,100,99,98,95,92,89,84,80,76,71,65,59,54,55,58,56,52,48,44,41,37],[589,517,163,42,45,49,52,55,59,60,58,60,63,68,73,78,83,87,91,94,96,98,99,99,99,98,95,92,89,85,80,75,70,64,58,57,61,62,59,55,52,49,45,42],[602,517,156,47,50,53,56,59,61,64,66,66,66,69,73,78,83,87,90,93,95,97,98,98,97,96,94,92,89,85,80,75,70,65,63,66,66,64,61,59,56,53,50,47],[614,517,146,51,54,56,59,61,64,66,68,70,71,72,74,78,82,85,88,91,92,94,94,94,94,93,92,90,87,84,80,76,72,69,70,70,68,66,64,61,59,56,54,51],[626,517,134,56,58,60,62,64,66,68,69,71,73,74,75,78,81,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,73,73,71,69,68,66,64,62,60,58,56],[639,517,118,59,61,62,64,66,67,69,70,71,73,74,75,76,78,79,81,82,82,83,83,83,83,83,82,81,80,79,78,76,75,74,73,71,70,69,67,66,64,62,61,59],[651,517,90,62,63,64,65,66,67,68,69,70,71,72,73,74,74,75,75,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,70,69,68,67,66,65,64,63,62],[663,517,49,63,64,65,65,66,66,67,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,67,66,66,65,65,64,63],[676,517,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]]]");function $h(n){const{x:e,d:t,a:i,v:r,steer:s,px:a,pd:o,pa:l,boatSpeed:c,stroke:u,distance:d}=n;return{x:e,d:t,a:i,v:r,steer:s,px:a,pd:o,pa:l,boatSpeed:c,stroke:u,distance:d}}function z2(n,e,t){const i={...n};for(const r of Object.keys(e))i[r]=e[r]+(n[r]-e[r])*Xt(t,0,1);return i}function la(n,e){const t=Math.min(Math.abs(n-Te(e)),Math.abs(n-_t(e)));return yn(n,e)+(t<5?.065:t<12?.02:-.09)}function Qh(n,e,t){return bn.some(([i,r,s,a])=>Math.abs(n-i)<s+t&&Math.abs(e-r)<a+t)}function jh(n,e,t,i){const r=e-n.x,s=t-n.d;return Math.abs(r*Math.cos(n.a)-s*Math.sin(n.a))<1.14+i&&Math.abs(r*Math.sin(n.a)+s*Math.cos(n.a))<2.55+i}function k2(n,e,t,i){const r=Math.max(1,Math.hypot(e,t)),s=(i?5:2.55)/60/r,a=Math.cos(n.pa),o=Math.sin(n.pa),l=s*(a*e+o*t),c=s*(a*t-o*e),u=n.px,d=n.pd;function f(p,g){var x;return!(g<Ii||g>Tt||Math.min(Math.abs(p-Te(g)),Math.abs(p-_t(g)))>36||p<(((x=ct(g))==null?void 0:x.near)??-1/0)+1||n.tent&&Math.hypot(p-Te(1770)+9,g-1774)<2.1||Math.abs(yn(p,g)-yn(u,d))>.33||Qh(p,g,.23)||jh(n,p,g,.2))}return f(u+l,d+c)?(n.px+=l,n.pd+=c):f(u+l,d)?n.px+=l:f(u,d+c)&&(n.pd+=c),Math.hypot(n.px-u,n.pd-d)}class G2{constructor(){Bi(this,"heading",0);Bi(this,"radius",0);Bi(this,"tilt",0)}update(e,t,i,r,s,a){const o=e.mode==="drive",l=o?e.x:e.px,c=o?e.d:e.pd,u=a?1:-Math.expm1(-s*(o?11:20)),d=t-this.heading;this.heading+=Math.atan2(Math.sin(d),Math.cos(d))*u,this.tilt+=(i-this.tilt)*u;const f=Math.sin(this.heading),p=-Math.cos(this.heading);let g=r;const x=o?2.9:e.mode==="sit"?1.55:.48;for(let A=x;A<r;A+=.13){const w=l-f*A,R=c+p*A;if(Qh(w,R,.19)||!o&&jh(e,w,R,.14)||e.mode!=="boat"&&yn(w,R)>la(l,c)+1.25){g=Math.max(x,A-.19);break}}this.radius+=(g-this.radius)*(a?1:-Math.expm1(-s*(g<this.radius?24:6)));const _=(e.mode==="boat"?ct(c).level:o?ot(c)+.07:la(l,c))+(o?1.3:e.mode==="sit"?1.04:1.22),S=(o?.25:e.mode==="boat"?.38:.29)-this.tilt;return{x:l-f*this.radius,d:c+p*this.radius,y:Math.max(_+this.radius*S,la(l-f*this.radius,c+p*this.radius)+.35),aimY:_}}}const H2=new S0,ef=[];function Iu(){return Promise.all(ef)}function tn(n,e=!1){let t,i;ef.push(new Promise((s,a)=>{t=s,i=a}));const r=H2.load(n,()=>t(),void 0,()=>i(new Error("Could not load scenery. Check your connection and reload.")));return e||(r.colorSpace=$t),r.wrapS=r.wrapT=Lr,r.anisotropy=4,r}function V2(){const n=tn("./reflection.webp");n.mapping=is;const e=tn("./tarmac.webp"),t=tn("./tarmac-n.webp",!0),i=tn("./tarmac-r.webp",!0),r=new Ot({map:e,normalMap:t,normalScale:new Se(.29,.29),roughnessMap:i,roughness:.58,envMap:n,envMapIntensity:.56,vertexColors:!0});r.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 float damp = texture2D(roughnessMap, vRoughnessMapUv * .19).g;
 roughnessFactor *= mix(.68,1.42,smoothstep(.63,.85,damp));
 `)};const s=tn("./earth.webp"),a=new Ot({map:s,vertexColors:!0}),o=new Ot({map:tn("./meadow.webp"),color:9747548,vertexColors:!0}),l=new Ot({map:i,vertexColors:!0,roughness:.65}),c=new Ot({map:tn("./stone.webp"),color:11574147}),u=tn("./trees.webp"),d=tn("./plants.webp");u.anisotropy=d.anisotropy=1;const f=m=>new Sn({map:m,alphaTest:.39,side:sn,vertexColors:!0,forceSinglePass:!0}),p=new Ot({map:tn("./verge.webp"),vertexColors:!0}),g=tn("./planks.webp"),x=tn("./iron.webp");return g.repeat.set(2,1.2),{env:n,planks:g,verge:p,iron:x,asphalt:r,grass:o,earth:a,stripe:l,stone:c,canopy:f(u),understory:f(d)}}const W2=[[[.01,.35],[.01,.35],[.01,.35],[.01,.354],[.01,.354]],[[.379,.625],[.38,.626],[.382,.66],[.354,.686],[.35,.686]],[[.64,.999],[.64,.999],[.66,.999],[.69,.999],[.69,.999]]];function Nu(n,e){const t=[],i=[],r=[],s=[];function a(l,c,u,d,f,p,g,x){const m=e?4:1,_=t.length/3;for(let S=0;S<=m;S++){const A=S/m,w=x*(e?.22+.67*A:.07+.66*A);for(let R=0;R<=1;R++){const M=f*(R-.5);t.push(c+M*Math.cos(g),u+A*p,-d-M*Math.sin(g)),e?i.push(W2[l][S][R],.005+.993*A):i.push(l%2*.5+.006+R*.488,(l<2?.515:.012)+A*.48),r.push(w,w*.994,w*.93)}if(S>0){const R=_+S*2;s.push(R-2,R-1,R,R,R-1,R+1)}}}function o(){const l=new ft;l.setAttribute("position",new Oe(t,3)),l.setAttribute("uv",new Oe(i,2)),l.setAttribute("color",new Oe(r,3)),l.setIndex(s);const c=new et(l,n);return c.castShadow=e,c}return{add:a,mesh:o}}function X2(n,e,t,i){const r=Nu(t.canopy,!0),s=Nu(t.understory,!1);function a(o,l,c,u){const d=ct(l);if(l>=3600&&l<4e3&&o<Te(l)&&o>Te(l)-47||Math.abs(l-6350)<95&&d&&o<d.far-10||d&&o<Te(l)-7&&o>d.far-4)return;const f=yn(o,l)-.52,p=(i()-.5)*.86+(d&&o<d.far?1.53:-Math.sign(o-Te(l))*.49),g=c*(u===1?.68:.72+i()*.25),x=.45+i()*.51;r.add(u,o,f,l,g,c,p,x)}if(e===3300)for(let o=0;o<115;o++){const l=3350+Math.sin(o*3.45)*46,c=ct(l).near-3-29*Math.sin(o*16.57)**2,u=8+Math.sin(o*.79)*3;for(const d of[0,1.57])r.add(2,c,3.85,l,u*.95,u,d,.5+.3*Math.sin(o)**2)}for(let o=0;o<(e<1900?360:185);o++){const l=e+i()*100,c=Te(l)+(i()-.5)*205,u=Math.min(Math.abs(c-Te(l)),Math.abs(c-_t(l)));u<16||Du(l)&&u<42||a(c,l,8+i()*18,o%9===0?1:o%2?2:0)}for(let o=e;o<e+100;o+=.5){const l=ct(o);if(l&&l.offset<100&&Number.isInteger(o)){const f=l.far-1.1-3.1*Math.sin(o*1.61)**2,p=1.65+2.3*Math.sin(o*2.354)**2;s.add(o%2?2:3,f,yn(f,o)-.6,o,p*1.36,p,1.54+.52*Math.sin(o*4.37),.42+.22*Math.sin(o*1.84)**2),o>6200?o%5===0&&Math.sin(o*.078)>.03&&a(l.far-5,o,4+Math.sin(o*3.4)**2*6,o%3):o%4===0&&a(l.far-5,o,10+6*Math.sin(o*.8)**2,2)}const c=It.some(f=>Math.abs(o-f)<15),u=Du(o),d=ot(o);for(const f of[-1,1]){const p=Te(o);if(f<0&&o>=3600&&o<4e3){if(Number.isInteger(o))for(let g=0;g<16;g++){const x=p-8.8-g*1.94;s.add(0,x,d+.12,o,2.44,.63+i()*.26,.8+i()*.6,.81)}continue}if(c){if(o>1900){if(u&&Number.isInteger(o))for(let g=0;g<10;g++){const x=p+f*(19+g*2.62);s.add(2,x,yn(x,o)-.34,o,3.5,2,-f*.8,.79)}continue}Number.isInteger(o)&&f===1&&(a(p+17+i()*9,o,10+i()*11,o%4===0?1:2),s.add(3,p+14,d-.31,o,5.6,4.7,-.7,.8));continue}if(!(f<0&&Math.abs(p-_t(o))>1&&Math.abs(p-_t(o))<21)){if(o%7===0&&(!u||o%24===0)){const g=p+f*(9+i()*5);a(g,o,9+i()*10,i()<.205?1:i()>.5?0:2)}for(let g=0;g<(e<1900?3:2);g++){const x=p+f*(5.16+i()*3.9),m=.35+i()*.83;s.add(g<2?0:1,x,d-.23,o+i(),m*1.61,m,.8*(i()-.5),.52+i()*.59)}if(Number.isInteger(o)){const g=1+i()*2.1;if(s.add(o%5===0?3:o%3===0?2:1,p+f*(8.2+i()*(f<0&&ct(o)?2:4)),d-.36,o,g*1.53,g,i()-.5,.72),u)for(let x=0;x<10;x++){const m=p+f*(12+3.2*x);s.add(2,m,yn(m,o)-.36,o,3.42,1.98,-f*.8,.65+i()*.31)}}}}}n.add(r.mesh(),s.mesh())}function q2(n,e){const t=new F,i=new Jn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{sunUv:{value:new Se},light:{value:0},aspect:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform vec2 sunUv;uniform float light,aspect;
 void main(){
 vec2 p=(st-sunUv)*vec2(aspect,1.);
 float d=length(p);
 float glare=light*(.28*exp(-5.*d)+.32*exp(-19.*d));
 float edge=.27*smoothstep(.32,.79,length(st-.5));
 gl_FragColor=vec4(mix(vec3(.005,.012,.019),vec3(1.,.69,.29),glare/max(.001,glare+edge)),glare+edge);
 #include <colorspace_fragment>
 }`}),r=new et(new di(2,2),i);return r.frustumCulled=!1,r.renderOrder=100,n.add(r),(s,a)=>{e.updateMatrixWorld(),t.set(.066,.142,-1).transformDirection(e.matrixWorldInverse),i.uniforms.light.value=t.z<-.2&&!s&&!a?1:0,t.applyMatrix4(e.projectionMatrix),i.uniforms.sunUv.value.set(t.x*.5+.5,t.y*.5+.5),i.uniforms.aspect.value=innerWidth/innerHeight}}const gl=[1518145,7612471,16772571,15655350,12917302,1648715,6797222,3553345],_l=[0,1,2,-1,3,4,5,-1,-1];function tf(n){const e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){const s=(r+i*128)*4,a=7*Math.sin(r*39+i*19)+6*((r+i)%2),o=n&&r%16<2?48:0;e[s]=e[s+1]=e[s+2]=194+a+o,e[s+3]=255}const t=new Ra(e,128,128);return t.wrapS=t.wrapT=Lr,t.generateMipmaps=!0,t.minFilter=Li,t.magFilter=Yt,t.repeat.set(5,2),t.needsUpdate=!0,t}const Y2=tf(!1),J2=tf(!0),K2=new Ms(1,18,14),Eo=new Map;function Z2(n){if(!Eo.has(n)){const e=gl.includes(n)||n===1911100||n===15458508;Eo.set(n,new Ot({color:n,roughness:e?.97:.79,map:e?n===gl[7]?J2:Y2:null}))}return Eo.get(n)}function yi(n,e,t,i){const r=new Bt;return n.add(r),r.position.set(e,t,i),r}function Ri(n,e,t,i,r,s){const a=new et(e,typeof t=="number"?Z2(t):t);return a.position.set(i,r,s),a.castShadow=a.receiveShadow=!0,n.add(a),a}function nn(n,e,t,i,r,s,a,o){const l=Ri(n,K2,e,t,i,r);return l.scale.set(s,a,o),l}function ei(n,e,t){const i=t.map(([a,o])=>new Se(o,a)),r=new Hl(i,40),s=r.attributes.position;for(let a=0;a<s.count;a++){const[,o,l,c=0]=t[a%t.length],u=s.getY(a),d=Math.atan2(s.getX(a),s.getZ(a)),p=1+Math.min(1,o*10)*Math.sin(Math.PI*(a%t.length)/(t.length-1))*(.024*Math.sin(9*d+3*u)+.018*Math.sin(15*d-11*u));s.setX(a,s.getX(a)*p),s.setZ(a,s.getZ(a)*l/(o||1)*p+c)}return r.computeVertexNormals(),Ri(n,r,e,0,0,0)}function bi(n,e,t,...i){const r=new Gl(i.map(([s,a,o])=>new F(s,a,o)));return Ri(n,new Pa(r,12,t,6,!1),e,0,0,0)}function $2(n,e,t,i){const r=yi(n,0,.669,.004),s=1446676,a=B2[e],o=[],l=[],c=[],u=[],d=[],f=new Le(i),p=new Le(s),g=bd.smoothstep,x=80;for(let S=0;S<a.length;S++){const[A,w,R,...M]=a[S],h=S/(a.length-1),v=g(h,.67,1),b=R*445e-6,y=.157-h*.267,C=.003+.061*v;for(let P=0;P<x;P++){const D=(P-20)*Math.PI/40,O=Math.cos(D),z=Math.sin(D),H=Math.max(O,0),k=z*b,Q=P<=40?M[P]/1e3:C+O*b*(1.34-.48*v),I=.32+.33*g(-O,-.24,.57)+.025*Math.sin(4*D),q=1-g(h,I-.035,I+.03),re=.001*(q*(1-g(O,.15,.85)))*Math.sin(P*7+S*11);o.push(k+z*re,y+re,Q+O*re),l.push((e%4+(w+z*R)/1e3)/4,1-(Math.floor(e/4)+A/1e3)/2);const pe=f.clone().lerp(p,q);if(c.push(pe.r,pe.g,pe.b),u.push(g(H,.12,.68)*g(h,.018,.135)*(1-g(h,.93,1))),S){const J=S*x+P,oe=S*x+(P+1)%x;d.push(J-x,J,oe,oe,oe-x,J-x)}}}const m=new ft;for(const[S,A,w]of[["position",o,3],["uv",l,2],["color",c,3],["blend",u,1]])m.setAttribute(S,new Oe(A,w));m.setIndex(d),m.computeVertexNormals();const _=new Ot({map:t,vertexColors:!0,roughness:.84});_.onBeforeCompile=S=>{S.vertexShader=`attribute float blend;varying float portraitMix;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
portraitMix=blend;`),S.fragmentShader=`varying float portraitMix;
`+S.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb, texture2D(map,vMapUv).rgb,portraitMix);`)},Ri(r,m,_,0,0,0);for(const S of[-1,1])nn(r,i,.096*S,.001,.001,.015,.03,.018),nn(r,i,.096*S,-.019,.003,.012,.016,.013),(e===6||e===7)&&bi(r,1578009,.003,[S*.072,.021,.063],[S*.087,.018,.041],[S*.101,.024,-.007]);if(e===1||e===2){const S=e===1,A=[],w=[],R=[[],[]];for(const[h,v,b,y]of[[.169,.003,.004,.9],[.158,.055,.071,.85],[.13,.09,.111,.82],[.086,.11,.136,.85],[.015,.121,.141,.91],[-.045,.125,.143,.89],[-.124,.136,.148,.77],[-.184,.16,.144,.92],[-.262,.175,.148,1.48],[-.334,.159,.15,1.71]]){const C=A.length/3;for(let P=0;P<=44;P++){const D=y+(2*Math.PI-2*y)*P/44,O=.003*Math.sin(13*D+h*3)*g(-h,-.04,.24),z=Math.sin(D)*(v+O),H=Math.cos(D)*(b+O)-.003;A.push(z,h,H),(P===0||P===44)&&R[P===0?0:1].push(new F(z,h,H));const k=C+P;C&&P&&w.push(k-46,k-1,k,k,k-45,k-46)}}const M=new ft;M.setAttribute("position",new Oe(A,3)),M.setIndex(w),M.computeVertexNormals(),Ri(r,M,new Ot({color:S?6758450:s,side:sn}),0,0,0);for(const h of R)Ri(r,new Pa(new Gl(h),32,S?.003:.009,6,!1),S?14462064:2301472,0,0,0)}return r}function wo(n,e){const t=new Bt,i=yi(t,0,.91,0),r=yi(i,0,0,0),s=gl[n],a=[12154192,10379840,13141089,12089677,10971462,10183237,9920329,9590589][n],o=n===0||n===7,l=n>=1&&n<=4,c=n===1||n===2,u=l?15458508:1911100;ei(r,s,[[l?-.23:-.077,.201,.14],[0,.185,.123],[.032,.19,.122],[.044,.184,.117],[.056,.187,.121],[.13,c?.15:.174,.108],[.22,.177,.115],[.32,.195,.122],[.39,.215,.121],[.432,.219,.114],[.48,.17,.098],[.523,.082,.072],[.526,.001,.001]]),ei(r,a,[[.47,.091,.083],[.516,.067,.065],[.552,.058,.056,-.004],[.608,.055,.055,-.007],[.665,.062,.055,-.007]]);const d=yi(r,0,.004,0);if(ei(d,o?16774106:n===6?5607299:s,[[.493,.098,.096],[.515,.09,.094],[o||l?.538:.522,.076,.083],[o||l?.538:.524,.062,.061]]),o){for(const m of[-1,1]){const _=new ft;_.setAttribute("position",new Oe([m*.061,.517,.102,m*.152,.462,.108,m*.113,.412,.128,m*.155,.406,.115,0,.171,.124,m*.047,.369,.137],3)),_.setIndex([0,1,2,0,2,5,5,2,3,5,3,4]),_.computeVertexNormals(),Ri(r,_,new Ot({color:n===0?2373452:4605262,side:sn}),0,0,0)}for(let m=0;m<2;m++)nn(r,1053722,0,.151-m*.09,.117,.009,.009,.004)}n===6&&(bi(r,4816242,.006,[-.087,.506,.035],[-.06,.489,.089],[0,.478,.105],[.06,.489,.089],[.087,.506,.035]),bi(r,5344642,.002,[-.129,.355,.096],[-.117,.287,.102],[-.084,.27,.114],[-.048,.29,.121],[-.047,.356,.125],[-.129,.355,.096]));const f=$2(r,n,e,a),p=new et(new Er(.37,24),new Sn({color:1447698,transparent:!0,opacity:.31,depthWrite:!1}));if(p.rotation.x=-Math.PI/2,p.position.y=.024,p.scale.y=.72,t.add(p),n===6){for(const m of[-1,1])bi(r,5519138,.019,[m*.159,.17,.066],[m*.158,.383,.099],[m*.132,.5,.016],[m*.129,.434,-.12],[m*.126,.22,-.148]);nn(r,5716777,0,.265,-.149,.166,.215,.088),nn(r,11168045,0,.231,-.177,.157,.178,.087),nn(r,8078887,0,.18,-.228,.118,.084,.057),bi(r,5322017,.01,[-.133,.34,-.204],[0,.31,-.257],[.133,.34,-.204])}const g=[],x=[];for(const m of[-1,1]){const _=yi(i,.096*m,0,0);ei(_,u,[[-.424,.065,.074],[-.35,.072,.077],[-.1,.085,.093],[.015,.076,.078],[.04,.068,.07]]);const S=yi(_,0,-.413,0);ei(S,u,[[-.418,.059,.063],[-.39,.065,.06],[-.16,.067,.075],[-.04,.062,.068],[.036,.063,.069]]),nn(S,2105120,0,-.433,.037,.069,.058,.139),nn(S,n===6?14866107:1249810,0,-.47,.04,.071,.023,.14),g.push({thigh:_,shin:S});const A=yi(r,.196*m,.399,0);A.rotation.z=m*.116,ei(A,n===6?a:s,[[-.322,.031,.037],[-.288,.052,.057],[-.244,.056,.062],[-.157,.065,.071],[-.1,.068,.074],[-.019,.074,.082],[.023,.069,.079],[.056,.05,.06],[.071,.021,.031],[.074,.001,.001]]),n===6&&ei(A,s,[[-.176,.068,.074],[-.174,.076,.081],[-.163,.076,.081],[-.157,.074,.079],[-.09,.077,.085],[-.02,.079,.09],[.021,.076,.086],[.058,.058,.065],[.075,.024,.032],[.079,.001,.001]]);const w=yi(A,0,-.29,0);ei(w,n===6?a:s,[[-.28,.032,.037],[-.248,.036,.039],[-.215,.041,.051],[-.066,.059,.062],[.027,.051,.055]]),n!==6&&ei(w,s,[[-.265,.04,.046],[-.261,.044,.048],[-.224,.044,.049],[-.218,.04,.045]]),nn(w,a,0,-.292,.005,.032,.058,.047);for(let R=0;R<4;R++){const M=nn(w,a,-m*.008,-.352+.004*Math.abs(R-2),-.025+.02*R,.014,.039-.004*Math.abs(R-2),.011);M.rotation.z=-m*.24}nn(w,a,-m*.03,-.285,.038,.016,.043,.019),m===1&&nn(w,2105376,0,-.228,0,.046,.024,.061),x.push({shoulder:A,elbow:w})}if(o){const m=new ft;m.setAttribute("position",new Oe([-.065,.519,.089,0,.517,.096,.065,.519,.089,-.064,.435,.115,0,.435,.126,.064,.435,.115,-.045,.33,.128,0,.33,.132,.045,.33,.128,0,.207,.125],3)),m.setIndex([0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8,6,9,7,7,9,8]),m.computeVertexNormals(),Ri(r,m,16774886,0,0,0);for(let _=0;_<3;_++)nn(r,12298386,0,.433-_*.068,.133,.005,.005,.004)}if(l||n===5){bi(r,n===2?16358038:n===1?14064217:n===3?13408605:2695212,.012,[0,.49,.095],[0,.32,.124],[0,.185,.117]);for(let _=0;_<5;_++)nn(r,13806951,0,.453-_*.054,.133,.007,.007,.006)}if(c){const m=n===2?16361635:6957618;for(let _=0;_<4;_++)bi(r,m,.023,[-.18,.437+_*.011,.051],[-.071,.384+_*.019,.136],[.048,.361+_*.022,.145],[.171,.417+_*.014,.082],[.154+_*.014,.267,.116],[.073+_*.021,-.16,.153]);bi(r,n===2?16768975:14793083,.004,[-.18,.43,.073],[-.071,.379,.159],[.048,.356,.165],[.177,.421,.104],[.146,.27,.136],[.066,-.16,.171])}return t.scale.setScalar(c?.94:1),n===5&&(t.scale.x=1.13),{root:t,pose(m,_,S,A){i.position.y=S?.685:.91+Math.sin(m*2)*.018*_,r.rotation.y=Math.cos(m)*_*.14,r.rotation.x=S?.13:_*.064,f.rotation.y=A,f.rotation.x=.025*Math.cos(m*2)*_,i.rotation.y=-.064*Math.cos(m)*_,r.rotation.z=.029*Math.sin(m)*_,g.forEach(({thigh:w,shin:R},M)=>{const h=Math.sin(m+M*Math.PI)*_;w.rotation.x=S?-1.57:-h*.55,R.rotation.x=S?1.54:Math.max(0,Math.cos(m+M*Math.PI))*_*.65,x[M].shoulder.rotation.x=S?-.58:h*.45+.052,x[M].elbow.rotation.z=(M?1:-1)*(-.11+.045*_),x[M].elbow.rotation.x=S?-.81:-.18-.35*_})}}}function Q2(n,e){const t=tn("./people.webp"),i=[wo(6,t),wo(7,t)],r=_l.map((d,f)=>{if(d<0)return;const p=wo(d,t),g=e[f];return n.add(p.root),p.root.position.set(g.x,ot(g.d)+.04,-g.d),p});i.forEach(d=>n.add(d.root));let s=0,a=0,o=0,l=0,c=0,u=!1;return(d,f,p)=>{const g=d.mode!=="drive",x=d.mode==="sit",m=d.px-l,_=d.pd-c,S=Math.hypot(m,_);if(!u||S>1)a=d.pa,o=0;else if(S>1e-4&&g){const A=Math.atan2(m,_)-a;a+=Math.atan2(Math.sin(A),Math.cos(A))*(1-Math.exp(-f*19)),s+=S*3.94}o+=(Math.min(1,S/Math.max(.001,f)/2.5)-o)*(1-Math.exp(-f*17)),u=g,l=d.px,c=d.pd,i.forEach((A,w)=>{if(A.root.visible=g&&w===Number(d.flags.includes("blazer")),!!A.root.visible){if(d.mode==="boat"){const R=Fa(d,gi(c),2,p);A.root.position.set(l,R.y+.014,-c),A.root.rotation.y=R.angle,A.pose(0,0,!0,0);return}if(A.root.position.set(l,la(l,c),-c),x){const R=[e[3],e[7],e[8]].find(M=>Math.hypot(M.x-l,M.d-c)<4);R&&A.root.position.set(R.x,ot(R.d),-R.d)}A.root.rotation.y=Math.PI-(x?-Math.PI/2:a),A.pose(s,o,x,0)}}),r.forEach((A,w)=>{if(!A)return;const R=e[w],M=(u?l:d.x)-R.x,h=(u?c:d.d)-R.d;if(A.root.visible=Math.abs(h)<58,!A.root.visible)return;const b=(Math.hypot(M,h)<6?Math.atan2(M,-h):Math.sign(-R.x)*1.18)-A.root.rotation.y;A.root.rotation.y+=Math.atan2(Math.sin(b),Math.cos(b))*(1-Math.exp(-f*6)),A.pose(0,0,!1,.11*Math.sin(d.time*.38+w))})}}const js=[370,245,164,116];class nf{constructor(){Bi(this,"gear",0);Bi(this,"rpm",840);Bi(this,"shift",0)}display(e,t){return e<-.1?"R":t?"4L":Math.abs(e)<.14?"P":"D"+(this.gear+1)}update(e,t,i,r,s,a){const o=Math.abs(e),l=i||e*t<0,c=s&&!l&&t!==0,u=e<0||e===0&&t<0;if(this.shift=Math.max(0,this.shift-a),r||u||o<1)this.gear=0,this.shift=0;else if(!this.shift){const _=this.gear;for(;this.gear<js.length-1&&o*js[this.gear]>2680;)this.gear++;for(;this.gear>0&&o*js[this.gear]<1260;)this.gear--;this.gear>_&&(this.shift=.135)}const d=o*(r?425:u?341:js[this.gear]),f=1150+d*.33,p=c?Math.max(f,d+105):d,g=Math.max(840,Math.min(l?this.rpm:3380,p));this.rpm+=(g-this.rpm)*-Math.expm1(-a/(l?.052:g>this.rpm?.092:.075));const x=Math.min(1,Math.max(0,(this.rpm-900)/570)),m=c?1-.52*Math.min(1,this.shift/.1):l?.08:.23;return{rpm:this.rpm,load:m,blend:x,stopping:l,speed:o}}}const jl=["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3",null,"./6.mp3","./7.mp3","./8.mp3"];function j2(n,e){const t=n.sampleRate,[i,r]=e===8?[.382354,5.38]:e===3?[3.830938,7.87]:[e===0?.283229:.05,n.duration-.05],s=Math.round(i*t),a=Math.round(r*t),o=Math.round(.1*t);for(let l=0;l<n.numberOfChannels;l++){const c=n.getChannelData(l);for(let u=0;u<o;u++){const d=.5-.5*Math.cos(Math.PI*u/(o-1));c[a-o+u]=c[a-o+u]*(1-d)+c[s+u]*d}}return{start:(s+o)/t,end:a/t}}let jt,vr;const vl=[],ec=[];let xa=!1,rf=jl.map(()=>0),sf=jl.map(()=>1);function af(n){if(xa=n,!n){jt==null||jt.suspend();return}if(window.AudioContext){if(!jt){const e=jt=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-8,t.knee.value=6,t.ratio.value=12,t.connect(e.destination),jl.forEach(async(i,r)=>{if(i)try{const s=await e.decodeAudioData(await(await fetch(i)).arrayBuffer());if(vl[r]=s,r===6)return;const a=e.createBufferSource(),o=e.createGain(),l=j2(s,r);a.loopStart=l.start,a.loopEnd=l.end,a.buffer=s,a.loop=!0,o.gain.value=0,r===8?(vr=e.createBiquadFilter(),vr.type="lowpass",vr.Q.value=-3,a.connect(vr).connect(o).connect(t)):a.connect(o).connect(t),a.start(0,l.start),ec[r]={source:a,volume:o},of(r)}catch{console.warn("Sound unavailable",r)}})}jt.resume().catch(()=>{})}}function of(n){const e=ec[n];!e||!jt||(e.volume.gain.setTargetAtTime(rf[n],jt.currentTime,n===8||n===0?.022:.054),e.source.playbackRate.setTargetAtTime(sf[n],jt.currentTime,.022))}function Uu(n){if(!jt||!xa||!vl[6])return;const e=jt.createBufferSource(),t=jt.createGain();e.buffer=vl[6],t.gain.value=n/55,e.connect(t).connect(jt.destination),e.start()}let jr=new nf;function eg(n,e){return jr.display(n,e)}function tg(n,e,t,i,r=0,s=!1,a=!1,o=0){!i&&(jr.rpm!==840||jr.gear!==0)&&(jr=new nf);const{speed:l,load:c,rpm:u,blend:d,stopping:f}=jr.update((i==null?void 0:i.v)??0,(i==null?void 0:i.pedal)??0,(i==null?void 0:i.brake)??!1,(i==null?void 0:i.low)??!1,!!(i!=null&&i.fuel),r),p=i!=null&&i.fuel?n/45:0,g=Math.min(1,l/14)**.76*(f?1.52:1),x=i?.05/(1+l*.18):1;xa&&vr&&jt&&vr.frequency.setTargetAtTime(1100+1.1*u+c*4e3,jt.currentTime,.036);const m=d*Math.PI/2;rf=[p*Math.cos(m)*(.69+.29*c),x*e/(s?29:11),s?e/(i?190:85):0,a?0:g*t/155,a?g*t/132:0,0,0,o*x*e/49,p*Math.sin(m)*(.23+.56*c)*(.8+.2*u/2700)],sf=[Math.min(1.8,u/840),1,1,.7+l*.022,.78+l*.028,1,1,1,u/1740],xa&&ec.forEach((_,S)=>of(S))}class Ba extends et{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,r=t.color!==void 0?new Le(t.color):new Le(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Ba.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new ni,d=new F,f=new F,p=new F,g=new it,x=new F(0,0,-1),m=new nt,_=new F,S=new F,A=new nt,w=new it,R=new Fn(s,a,{samples:c,type:Bn}),M=new Jn({name:l.name!==void 0?l.name:"unspecified",uniforms:Ah.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=R.texture,M.uniforms.color.value=r,M.uniforms.textureMatrix.value=w,this.material=M,this.onBeforeRender=function(h,v,b){const y=this.getReflectionCamera(b);if(f.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(b.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),_.subVectors(f,p),_.dot(d)>0===!0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),S.subVectors(f,x),S.reflect(d).negate(),S.add(f),y.position.copy(_),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(d),y.lookAt(S),y.far=b.far,y.updateMatrixWorld(),y.projectionMatrix.copy(b.projectionMatrix),y.projectionMatrix.elements[8]*=-1,y.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(y.projectionMatrix),w.multiply(y.matrixWorldInverse),w.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(y.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const P=y.projectionMatrix;y.isOrthographicCamera?(A.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],A.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],A.z=-b.far,A.w=1):(A.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],A.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],A.z=-1,A.w=(1+P.elements[10])/P.elements[14]),m.multiplyScalar(2/m.dot(A)),P.elements[2]=m.x,P.elements[6]=m.y,y.isOrthographicCamera?(P.elements[10]=m.z-o,P.elements[14]=m.w-1):(P.elements[10]=m.z+1-o,P.elements[14]=m.w),i.visible=!1;const D=h.getRenderTarget(),O=h.xr.enabled,z=h.shadowMap.autoUpdate;h.xr.enabled=!1,h.shadowMap.autoUpdate=!1,h.setRenderTarget(R),h.state.buffers.depth.setMask(!0),h.autoClear===!1&&h.clear(),h.render(v,y),h.xr.enabled=O,h.shadowMap.autoUpdate=z,h.setRenderTarget(D);const H=b.viewport;H!==void 0&&h.state.viewport(H),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=()=>{super.dispose(),R.dispose(),i.material.dispose()},this.getReflectionCamera=function(h){let v=this._reflectionCameras.get(h);return v===void 0&&(v=h.clone(),this._reflectionCameras.set(h,v)),v}}}Ba.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ng(){const e=new Uint8Array(262144);for(let i=0;i<256*256;i++){const r=i%256*Math.PI*2/256,s=Math.floor(i/256)*Math.PI*2/256;let a=0,o=0;for(let l=1;l<=19;l++){const c=Math.round(6*Math.cos(l*7.7)),u=Math.round(10*Math.sin(l*5.19)),d=Math.sin(r*c+s*u+l*7.53+Math.sin(r*2+s*3+l));a+=c*d,o+=u*d}e[4*i]=128+Math.min(125,Math.max(-125,a*5)),e[4*i+1]=128+Math.min(125,Math.max(-125,o*4)),e[4*i+3]=255}const t=new Ra(e,256,256);return t.wrapS=t.wrapT=Lr,t.generateMipmaps=!0,t.minFilter=Li,t.magFilter=Yt,t.needsUpdate=!0,t}const ig=`
uniform mat4 textureMatrix;
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 reflection=textureMatrix*vec4(position,1.);
 edge=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,rg=`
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
}`;function sg(n,e,t){const i=ng(),r=Ua.map(s=>{const a=[],o=[],l=[],c=[],u=[],d=[],f=[];for(let S=0;S<=224;S++){const A=s+S-112,{near:w,far:R}=ct(A);for(let h=0;h<=1;h++){const v=h?w+1:R-1;a.push(v,A-s,0),o.push(w-v,v-R)}const M=S*2;S&&l.push(M-2,M-1,M,M,M-1,M+1);for(let h=0;h<=20;h++){const v=w-2+Math.min(12,Te(A)-10.98-w+2)*h/20;c.push(v,yn(v,A)-.109+.11*Math.max(0,(h-18)/2),-A),u.push(v/3.7,A/3.7);const b=.44+.48*Math.min(1,Math.max(0,(v-w)/3));d.push(b,b*.95,b*.83);const y=S*21+h;S&&h&&f.push(y-22,y-21,y,y,y-1,y-22)}}const p=new ft;p.setAttribute("position",new Oe(c,3)),p.setAttribute("uv",new Oe(u,2)),p.setAttribute("color",new Oe(d,3)),p.setIndex(f),p.computeVertexNormals();const g=new et(p,e);g.receiveShadow=!0,n.add(g);const x=new ft;x.setAttribute("position",new Oe(a,3)),x.setAttribute("uv",new Oe(o,2)),x.setIndex(l);const m=new Ba(x,{textureWidth:t?256:640,textureHeight:t?144:360,multisample:0,shader:{vertexShader:ig,fragmentShader:rg,uniforms:{color:{value:new Le},textureMatrix:{value:null},tDiffuse:{value:null},seconds:{value:0},light:{value:1},propulsion:{value:0},ripples:{value:null},deep:{value:new Le},haze:{value:new Le},glint:{value:new Le},craft:{value:[new nt,new nt,new nt]}}}});m.getRenderTarget().texture.type=an;const _=m.material.uniforms;return _.ripples.value=i,m.rotation.x=-Math.PI/2,m.position.set(0,ct(s).level,-s),n.add(m),{origin:s,water:m,bank:g,u:_}});return(s,a,o,l,c)=>{var u;for(const{origin:d,water:f,u:p,bank:g}of r){if(f.visible=g.visible=Math.abs(s-d)<220,!f.visible)continue;const x=Kl(a),m=x<.22,_=x<.85;p.seconds.value=o,p.propulsion.value=c.mode==="boat"?Math.min(1,Math.abs(c.boatSpeed)/3):0,p.light.value=.065+x*.935,p.haze.value.copy(l),p.deep.value.set(((u=mi.find(S=>S.d===d))==null?void 0:u.water)??(d===0?2316629:1337705)).multiplyScalar(p.light.value),p.glint.value.set(m?6455459:_?16755804:16772550);for(let S=0;S<3;S++){if(!Xi.includes(d)){p.craft.value[S].set(1e4,1e4,0,1);continue}const{x:A,d:w,angle:R}=Fa(c,d,S,o),M=S===2&&c.boatSpeed<0?-1:1;p.craft.value[S].set(A,-w,M*Math.sin(R),M*Math.cos(R))}}}}const Kr=new F;function xn(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Kr.copy(e),Kr[i]=0,Kr.normalize();const c=.5*a/(a+o),u=1-Kr.angleTo(n)/l;return Math.sign(Kr[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Ma extends Qt{constructor(e=1,t=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,x=new F,m=.5/a;for(let _=0,S=0;_<d.length;_+=3,S+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[_+0]=u.x*Math.sign(l.x)+c.x*s,d[_+1]=u.y*Math.sign(l.y)+c.y*s,d[_+2]=u.z*Math.sign(l.z)+c.z*s,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/g)){case 0:x.set(1,0,0),p[S+0]=xn(x,c,"z","y",s,i),p[S+1]=1-xn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),p[S+0]=1-xn(x,c,"z","y",s,i),p[S+1]=1-xn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),p[S+0]=1-xn(x,c,"x","z",s,e),p[S+1]=xn(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),p[S+0]=1-xn(x,c,"x","z",s,e),p[S+1]=1-xn(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),p[S+0]=1-xn(x,c,"x","y",s,e),p[S+1]=1-xn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),p[S+0]=xn(x,c,"x","y",s,e),p[S+1]=1-xn(x,c,"y","x",s,t);break}}static fromJSON(e){return new Ma(e.width,e.height,e.depth,e.segments,e.radius)}}function ag(n,e,t,i,r,s,a,o,l){n.add(e);function c(I,q,ee=0,re=0){return new m0({color:I,roughness:q,metalness:ee,clearcoat:re,clearcoatRoughness:.13,envMap:a,envMapIntensity:1.35})}const u=c(15886616,.26,.48,1),d=c(1516843,.13,.43,.88),f=c(16772304,.32,.22,.55),p=c(12107194,.29,.86),g=c(1317147,.44,.51),x=c(3356730,.59,.18),m=c(1119254,.92),_=c(2303011,.86),S=c(7627582,.91),A=c(12339224,.76),w=new Sn({color:16729138}),R=new Sn({color:16773839}),M=new Sn({color:16750882}),h=new Map;function v(I,q,ee,re,pe,J=0,oe=0,Me=0){I.index&&(I=I.toNonIndexed()),I.rotateX(J),I.rotateY(oe),I.rotateZ(Me),I.translate(ee,re,pe),h.has(q)||h.set(q,[]),h.get(q).push(I)}function b(I,q,ee,re,pe,J,oe,Me=0,Ce=0,me=0,Be=0){v(Me?new Ma(pe,J,oe,Me>.06?3:1,Me):new Qt(pe,J,oe),I,q,ee,re,Ce,me,Be)}function y(I,q,ee,re,pe,J){v(new oi(pe,pe,J,48),I,q,ee,re,Math.PI/2)}function C(I,q,ee,re,pe,J){v(new gs(pe,J,8,48),I,q,ee,re)}function P(I){for(const[q,ee]of h){const re=new et(Hh(ee),q);re.castShadow=re.receiveShadow=!0,I.add(re),ee.forEach(pe=>pe.dispose())}h.clear()}d.onBeforeCompile=I=>{I.uniforms.dawn={value:o},I.uniforms.leaves={value:l},I.fragmentShader=`uniform sampler2D dawn,leaves;
`+I.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float az=atan(ray.x,ray.z);
 ray.y+=.364;
 float v=clamp(.13+ray.y*.61,.02,.96);
 vec4 trees=texture2D(leaves,vec2(fract(.42+az*.56),clamp(.06+ray.y*1.29,.012,.995)));
 vec3 reflected=texture2D(dawn,vec2(.36+az*.25,v)).rgb;
 float edge=smoothstep(-.14,.29,ray.y);
 outgoingLight=outgoingLight*.19+mix(vec3(.006,.014,.017),reflected*.29,edge)*(1.-trees.a*.92);
 #include <opaque_fragment>
 `)};const D=new Bt;y(m,0,0,0,.46,.32);for(const I of[-1,1]){C(m,0,0,I*.133,.363,.077),C(_,0,0,I*.197,.399,.006),y(g,0,0,I*.18,.288,.05),C(p,0,0,I*.209,.269,.012),y(x,0,0,I*.21,.094,.04),y(p,0,0,I*.231,.056,.01);for(let q=0;q<40;q++){const ee=q*Math.PI/20,re=Math.cos(ee),pe=Math.sin(ee);b(_,.455*re,.455*pe,I*.094,.055,.056,.18,0,.14*I,0,ee),q%5===0&&(b(x,.16*re,.16*pe,I*.207,.18,.045,.024,0,0,0,ee),y(p,.078*re,.078*pe,I*.231,.012,.014)),q%2===0&&y(p,.249*re,.249*pe,I*.209,.007,.013)}}P(D);for(const I of[-1,1])for(const q of[-1.44,1.44]){const ee=new Bt,re=D.clone();re.rotation.y=I*Math.PI/2,ee.add(re),n.add(ee),ee.position.set(I*.993,.48,q),t.push(ee)}b(g,0,.56,0,1.84,.36,4.46,.09),b(u,0,1.016,0,2.08,.873,4.53,.14),b(u,0,1.407,-1.64,2.01,.17,1.23,.085),b(u,0,1.483,-1.672,1.18,.094,.947,.045);for(const I of[-1,1]){b(x,I*.85,1.496,-1.586,.212,.018,.361,.009);for(let q=0;q<8;q++)b(g,I*.85,1.509,-1.735+q*.04,.173,.014,.016)}b(g,0,1.785,.474,1.99,.873,3.464,.124),b(d,0,1.79,.5,2.003,.798,3.453,.095),b(u,0,1.794,2.183,2.036,.92,.174,.085),b(g,0,1.803,2.263,1.86,.746,.06,.025),b(d,0,1.807,2.295,1.785,.677,.031,.014,-.035);for(let I=0;I<10;I++)b(x,0,1.52+I*.06,2.324-I*.0021,1.71,.003,.003);b(g,.38,1.583,2.34,.73,.034,.034,.009,0,0,.13),y(g,.724,1.633,2.34,.055,.062),b(g,-.893,2.52,1.839,.015,.635,.015,0,0,0,.11);for(let I=0;I<5;I++)b(x,-.307,2.45+I*.064,1.695,.68,.007,.006);for(const I of[-.68,-.51,.197])b(p,I,1.434,2.275,.027,.034,.023,.008);b(f,0,2.25,.487,2.083,.151,3.68,.072),b(g,0,2.18,.5,2.084,.033,3.66,.015),b(g,0,2.165,2.335,.59,.079,.09,.027),b(w,0,2.163,2.385,.48,.037,.012);for(const I of[-1,1]){for(const pe of[-1.44,1.44])v(new gs(.57,.091,8,28,Math.PI),x,I*1.078,.54,pe,0,I*Math.PI/2),b(g,I*1.012,.31,pe+.51,.36,.45,.052,.018);b(x,I*1.041,.56,0,.166,.256,1.76,.05),b(p,I*1.051,.418,0,.23,.054,1.75,.02);for(const pe of[-1.146,-.122,.997,2.11])b(u,I*.99,1.774,pe,.088,.9,.111,.035);for(const pe of[-.14,.95])b(g,I*1.048,1.281,pe-.16,.065,.054,.24,.022),b(x,I*1.04,1.036,pe,.006,.607,.014);b(g,I*1.137,1.64,-.946,.307,.202,.161,.052),b(d,I*1.15,1.64,-.859,.245,.157,.018,.008),b(g,I*1.04,1.166,0,.024,.061,4.23),b(f,I*1.045,1.22,0,.013,.018,4.21),b(x,I*1.036,.721,0,.056,.083,2.03,.019);for(const pe of[-.33,.96])b(g,I*1.006,1.785,pe,.041,.8,.04);b(g,I*.699,1.198,2.293,.089,.285,.066,.016),b(g,I*.871,1.014,2.248,.263,.65,.103,.045);const q=new et(new Ma(.19,.44,.055,2,.025),c(10817547,.17,.24,.9));q.position.set(I*.871,1.059,2.307),i.push(q),e.add(q);for(const pe of[-.098,.103])b(w,I*.871,1.059+pe,2.34,.149,.024,.016),b(w,I*.871,1.139+pe,2.34,.149,.021,.016),b(w,I*.934,1.1+pe,2.34,.021,.093,.016);b(R,I*.87,.8,2.318,.152,.045,.038),b(M,I*.87,.729,2.318,.152,.036,.038),b(g,I*.681,.541,2.357,.25,.1,.044,.017),b(w,I*.681,.546,2.383,.171,.026,.016),C(A,I*.565,.383,2.304,.059,.022),b(g,I*.799,1.182,-2.247,.459,.32,.085,.04),y(d,I*.794,1.18,-2.305,.138,.06),C(R,I*.794,1.18,-2.342,.109,.014);const ee=new E0(16769716,0,65,.46,.59,1.52);ee.position.set(I*.74,1.24,-2.4),ee.target.position.set(I*2,.12,-19),e.add(ee,ee.target),r.push(ee);const re=new et(new Qt(.7,.024,.018),g);re.position.set(I*.425,1.598,-1.272),e.add(re),s.push(re),b(g,I*.892,2.51,.45,.047,.049,3.08,.015);for(let pe=0;pe<7;pe++)b(g,I*.893,2.42,pe*.49-1,.039,.21,.039)}for(const I of[-2.247,2.247])b(x,0,.556,I,2.189,.259,.222,.066),b(g,0,.448,I,1.91,.104,.255,.045),b(p,0,.465,I*1.06,.931,.082,.075,.021);b(g,0,1.151,-2.261,1.149,.394,.075,.031);for(let I=0;I<6;I++)b(x,0,1.01+I*.057,-2.305,1.056,.024,.028);for(let I=0;I<=8;I++)b(g,0,2.353,-1+I*.378,1.846,.059,.086,.023);for(const I of[-1.039,1.989])for(let q=0;q<3;q++)b(g,0,2.39+q*.061,I,1.81,.036,.035,.01);b(S,-.308,2.633,.815,1.04,.543,1.758,.171);for(const I of[-.62,-.059])b(g,I,2.631,.815,.074,.569,1.786,.031),b(p,I,2.692,1.721,.101,.073,.026,.01),b(g,I,2.692,1.736,.056,.034,.01);for(const I of[.298,1.13]){b(A,.523,2.638,I,.542,.516,.752,.062),b(g,.523,2.783,I,.555,.034,.77,.012);for(let q=0;q<4;q++)b(x,.358+q*.11,2.594,I+.375,.043,.236,.028,.013)}b(x,0,2.524,-.606,1.583,.32,.688,.09);for(const I of[.522,.798])b(g,I,1.72,2.41,.037,1.625,.054,.015);for(let I=0;I<7;I++)b(g,.66,1.052+I*.241,2.411,.279,.033,.061,.014);b(g,.47,.827,2.303,.656,.214,.073,.031),b(g,0,.697,2.259,1.36,.034,.029),P(e);const O=D.clone();O.position.set(-.137,1.287,2.518),e.add(O);const z=document.createElement("canvas");z.width=z.height=128;const H=z.getContext("2d"),k=H.createRadialGradient(64,64,1,64,64,64);k.addColorStop(0,"#000"),k.addColorStop(.61,"#000d"),k.addColorStop(1,"#0000"),H.fillStyle=k,H.fillRect(0,0,128,128);const Q=new et(new di(3.94,7),new Sn({map:new Bl(z),transparent:!0,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.y=.098,e.add(Q)}const Wi=document.createElement("canvas");function og(n,e,t,i,r){var R;const s=innerWidth,a=innerHeight;(Wi.width!==s||Wi.height!==a)&&(Wi.width=s,Wi.height=a);const o=Wi.getContext("2d"),l=n.mode==="drive",c=l?n.x:n.px,u=l?n.d:n.pd,d=Math.min(s/32,a/29)*(l?[1,1.38,.7][t]:1.32),f=(l?n.a:n.pa)+i,p=Math.ceil(Math.hypot(s,a)/d)+8,g=Ai(n);function x(M,h,v,b,y){o.fillStyle=M,o.fillRect(h,v,b,y)}function m(M,h,v,b,y=b){o.fillStyle=M,o.beginPath(),o.ellipse(h,v,b,y,0,0,Math.PI*2),o.fill()}x("#6e9149",0,0,s,a),o.save(),o.translate(s/2,a*.56),o.scale(d,d),o.rotate(-f),o.translate(-c,u);const _=Math.floor(u)-p,S=_+2*p;for(const M of Ua)if(!(Math.abs(M-u)>p+110)){for(let h=-110;h<110;h++){const{near:v,far:b}=ct(h+M);x("#b89f70",b,-M-h,v-b+3,1.1),x("#478d83",b,-M-h,v-b,1.1),x("#23615e",b+2,-M-h,v-b-5,1.1)}if(Xi.includes(M))for(let h=0;h<3;h++){const v=Fa(n,M,h,performance.now()/1e3);o.save(),o.translate(v.x,-v.d),o.rotate(v.angle),m("#523620",0,0,.85,3.5),x(h===2?"#3e9be5":"#c6a366",-.74,h===2?-2:-1,1.48,h===2?4:2.5),h===2&&m("#ffe2a1",0,2.62,.37),o.restore()}}function A(M,h,v,b,y=!1,C=!1){o.strokeStyle=v,o.lineWidth=b,o.setLineDash(C?[3,5]:[]),o.beginPath();for(let P=Math.max(_,Ii);P<=Math.min(S,Tt);P++)(!y||Na(P))&&o.lineTo(M(P)+h,-P);o.stroke()}A(_t,0,g?"#754c32":"#ad8556",8,!0);for(const M of[-1,1])A(_t,M,"#5a453555",.58,!0);A(Te,0,"#c9a574",10.8),A(Te,0,g?"#344750":"#464e4e",9.2);for(const M of[-1,1])A(Te,M*4.15,"#ece2b9",.14);A(Te,0,"#e9be63",.15,!1,!0);for(let M=_;M<S;M+=1){const h=Math.sin(M*235.19)*12345,v=h-Math.floor(h);for(const b of[-1,1]){const y=(b<0?_t(M):Te(M))+b*(6+v*12);if(y<(((R=ct(M))==null?void 0:R.near)??-1/0)+2||e.some(P=>Math.abs(P.d-M)<6&&Math.abs(P.x-y)<9))continue;const C=.45+v*1.86;m("#1a37294f",y+.45,-M+.55,C),m(M%3?"#335f39":"#386d47",y,-M,C),m(M%3?"#53883c":"#659947",y-.23,-M-.3,C*.76),m("#92ae54",y-.42,-M-.61,C*.43)}}function w(M,h,v){o.save(),o.translate(h,-v),o.rotate(f),o.scale(1/d,1/d),o.font="bold 13px sans-serif",o.textAlign="center";const b=o.measureText(M).width+16;x("#102e2a",-b/2,-32,b,22),o.fillStyle="#fff4d5",o.fillText(M,0,-17),o.restore()}if(!l&&n.mode!=="boat"){const M=er(n);Math.abs(u-M.d)<p&&w("Boat",M.x,M.d)}e.forEach((M,h)=>{if(Math.abs(M.d-u)>p)return;const v=Math.sign(M.x-Te(M.d));if(h>=9){if(M.d>=2500)for(let b=0;b<30;b++){const y=M.x-10-b*7%13,C=-M.d+b*11%31-15;M.d===2500&&m("#faf4e0",y+5,C,.35+b%4*.22),M.d===3350&&m("#224930",y,C,1.7),M.d===4300&&x("#4b7523",M.x-3-b%6*2,-M.d+Math.floor(b/6)*4-10,1.4,3.9),M.d===5250&&b%10===0&&m(["#d29435","#963d26","#259a82"][b/10],y-4,C,1,3),M.d===6350&&b%5===0&&x("#d5c595",y,C,.21,4)}m("#ffcf65",M.x,-M.d,.36),w(M.label.split(" · ")[0],M.x,M.d);return}if([3,7,8].includes(h))x("#744127",M.x-.38,-M.d-1.2,.76,2.4),h===8&&n.tent&&(x("#ea9536",M.x-4,-M.d-6,4,4),x("#fbd079",M.x-4,-M.d-6,2,4));else{const b=M.x+v*5;x("#422f21",b-2.55,-M.d-3.7,5.1,7.4),x("#be5837",b-2.45,-M.d-3.6,4.9,7.2),x("#e18450",b-2.45,-M.d-3.6,2.45,7.2);for(let y=0;y<10;y++)x(y%2?"#ffdb94":"#af3b28",M.x+v*1.75-.79,-M.d-3+y*.6,1.58,.6);m("#ffc066",M.x,-M.d,.46),m("#452d25",M.x,-M.d,.29)}w(M.label.split(" · ")[0],M.x,M.d)}),o.save(),o.translate(n.x,-n.d),o.rotate(n.a),x("#222727",-1.12,-2.22,2.24,4.44);for(const M of[-1,1]){for(const h of[-1.81,.95])x("#151f20",M*1.06-.24,h,.48,.92);x(r?"#ff2613":"#b33927",M*.77-.19,2.08,.38,.24),x("#fff3ad",M*.75-.19,-2.3,.38,.23)}if(x("#e76d27",-1,-2.04,2,4.06),x("#233c42",-.91,-1.15,1.82,2.96),x("#ffe6ac",-.92,-.55,1.84,2),x("#343834",-.79,-.45,1.58,1.76),x("#8c814d",-.65,-.3,1.3,1.47),x("#363726",-.05,-.3,.1,1.47),m("#20201e",0,2,.57,.3),o.restore(),l||(o.save(),o.translate(c,-u),o.rotate(-f),m("#18222185",.07,.17,.59,.4),m(n.flags.includes("blazer")?"#353941":"#79cbb6",0,0,.48,.23),m("#a1724b",0,0,.21),m("#181919",0,.03,.195),o.restore()),o.restore(),x("rgba(19,32,71,"+.45*(1-Kl(n.time))+")",0,0,s,a),g)for(let M=0;M<100;M++)x("#cee2ed99",M*179%s,(performance.now()*.43+M*301)%a,1,8)}let lf,ea=0,cf,uf;const lg=new G2;let Fu="",hf,xl,At,_s=!1;const Un=[["Pial · Guesthouse",-7,2],["Nazma Parvin · Fuel & supplies",7,8],["Anila · Tea house",-7,389],["Viewpoint bench",-9,398],["Najmush Sakib · Post runner",7,395],["Rana Shanto · Jaintapur Bazar",-7,1120],["Afran Sheikh Sujan · Workshop",7,1126],["Jaflong bench",-9,1470],["Bichanakandi Camp",-7,1770]].map(([n,e,t])=>({label:String(n),x:Te(+t)+Number(e),d:+t}));Un.push(...Ql);const tc=[],St=new Od,Kt=new hn(61,1,.06,570),un=new R0(16769184,2.25),ca=new y0(16774883,8491117,1.45),as=new Fl(13098964,.008),Sa=new Bt,Dn=new Bt,Vn=new Bt,Ml=[],ff=[],df=[],pf=[];let li,ya,os,Sl="",Ou=4221;const rn=()=>(Ou=Ou*16807%2147483647)/2147483647,Ln=7750952,mf=1976360,yl=16770222,cg=13912867,ug=15296544,ti=new Qt,ua=new zl(1);new oi(1,1,1,12);const hg=new ms(1,1,8),To=new Map;function ba(n,e,t,i,r,s,a,o,l){To.has(t)||To.set(t,new Ot({color:t,roughness:.8}));const c=new et(e,To.get(t));return c.position.set(i,r,s),c.scale.set(a,o,l),n.add(c),c.castShadow=c.receiveShadow=!0,c}function yt(n,e,t,i,r,s,a,o){return ba(n,ti,e,t,i,r,s,a,o)}function xr(n,e,t,i,r,s,a,o="#194339"){const l=document.createElement("canvas");l.width=512,l.height=128;const c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,128),c.strokeStyle=c.fillStyle="#fff1c6",c.lineWidth=5,c.strokeRect(6,6,500,116),c.textAlign="center",c.font="bold 52px sans-serif",c.fillText(e,256,83,477);const u=new Bl(l);u.colorSpace=$t;const d=new et(new di(s,a),new Sn({map:u,side:sn}));return d.position.set(t,i,r),n.add(d),d}function fg(){St.add(Sa),ag(Sa,Dn,Ml,ff,df,pf,At.env,xl,At.canopy.map),xr(Dn,"MM   042",.47,.827,2.344,.59,.158,"#c98017"),xr(Dn,"T A M A R",-.087,2.021,2.32,.67,.113,"#142124")}function mr(n,e,t,i,r,s,a,o=!1){const l=[],c=[],u=[],d=[],f=a===5264469,p=a===15392185,g=o?Ua.some(_=>_>=n-122&&_<=e+122)?320:70:f?20:1;for(let _=n;_<=e;_+=2)for(let S=0;S<=g;S++){const A=t(_)+i+(r-i)*S/g;c.push(A,(o?yn(A,_):ot(_))+s,-_);const w=i+(r-i)*S/g,R=o?6:f||p?4.6:3.4;l.push(w/R,_/R);const M=Math.pow(Math.sin(w*1.37),6),h=new Le(o||f?16777215:p?16774351:a===7488813?9136471:13680550);if(h.multiplyScalar(f?.89-.18*M+.045*Math.sin(_*.68)+.056*rn():o?.7+rn()*.48:.91+rn()*.09),d.push(h.r,h.g,h.b),_===n||!S)continue;const v=c.length/3-1;u.push(v-g-2,v-g-1,v,v,v-1,v-g-2)}const x=new ft;x.setAttribute("position",new Oe(c,3)),x.setAttribute("color",new Oe(d,3)),x.setAttribute("uv",new Oe(l,2)),x.setIndex(u),x.computeVertexNormals();const m=new et(x,o?At.grass:f?At.asphalt:p?At.stripe:t===_t?At.earth:At.verge);St.add(m),m.receiveShadow=!0,tc.push({start:n,end:e,parts:[m]})}function dg(){for(let e=-200;e<Tt+200;e+=200){if(mr(e,e+200,()=>45,-210,210,-.15,7574594,!0),e>Tt)continue;const t=Math.max(Ii-4,e),i=Math.min(Tt+4,e+200);mr(t,i,Te,-5.35,5.35,.01,12098675),mr(t,i,Te,-4.6,4.6,.04,5264469);for(const r of[-4.2,4.2])mr(t,i,Te,r,r+.1,.06,15392185)}for(const[e,t,i]of[[510,660,9598555],[660,896,7488813],[896,1020,9598555]])mr(e,t,_t,-4,4,.025,i);for(const e of It.filter(t=>t!==660))mr(e-14,e+18,Te,-11,11,0,12821369);lf=sg(St,At.verge,qe.quality==="Low");for(let e=-100;e<Tt+100;e+=100){let t=function(a,o,l,c,u,d,f,p,g=0,x=0){if(!r.has(a)){const _=new Yd(a,a===ua?At.stone:new Ot,e>=3600&&e<4e3?650:350);_.count=0,_.castShadow=_.receiveShadow=!0,St.add(_),r.set(a,_)}const m=r.get(a);s.position.set(l,c,-u),s.scale.set(d,f,p),s.rotation.set(0,g,x),s.updateMatrix(),m.setMatrixAt(m.count,s.matrix),m.setColorAt(m.count++,new Le(o))};const i=St.children.length,r=new Map,s=new kt;if(X2(St,e,At,rn),e>=3600&&e<4e3)for(let a=e;a<e+100;a+=2)for(let o=0;o<4;o++){const l=Te(a)-12-o*8;t(ti,[11843145,9940791,13415244,9282617][(o+Math.floor(a/36))%4],l,ot(a)-.09,a,8.2,.65,2.05),t(ti,7365159,l+3.91,ot(a),a,.31,.74,2.12)}for(let a=e;a<e+100;a+=4){if(!(a>16&&a<87||a>245&&a<366||a>1380&&a<1450))continue;const o=Te(a)-5.74,l=ot(a);t(ti,6244665,o,l+.49,a,.122,1.13,.13);const c=Te(a+4)-Te(a),u=ot(a+4)-l;for(const d of[.45,.89])t(ti,9005131,o+c*.5,l+u*.5+d,a+2,.082,.139,Math.hypot(c,4)+.1,-Math.atan2(c,4))}for(let a=e;a<e+100;a+=2){const o=Te(a),l=ot(a),c=Math.atan(Te(a+1)-o);a>=Ii&&a<=Tt&&a%10===0&&t(ti,16767875,o,l+.075,a,.13,.02,3,-c);for(const u of[-1,1])if(a%14===0&&(!Na(a)||u===1)&&It.every(d=>Math.abs(a-d)>18)&&(t(ti,yl,o+u*5.2,l+.4,a,.17,1,.17),t(ti,mf,o+u*5.2,l+.72,a,.18,.22,.18)),a>535&&a<1e3&&Math.abs(o-_t(a))>10&&(t(ti,5847849,_t(a)+u*1,l+.047,a,.58,.02,2.2,_t(a)-_t(a+1)),rn()<.22&&t(ua,10458496,_t(a)+u*3,l,a,.38,.29,.52)),rn()<.61&&It.every(d=>Math.abs(d-a)>15)){const d=o+u*(6.2+rn()*4);t(ua,16777215,d,l-.21,a,.6+rn(),.32+rn()*.66,.69+rn(),rn()*3)}}tc.push({start:e,end:e+100,parts:St.children.slice(i)})}const n=new Ms(1,22,15);for(let e=0;e<(Tt+200)/33;e++){const t=(e%2?1:-1)*(125+rn()*75);e*33>6100&&t<0||ba(St,n,3763810,Math.sign(t)*(Math.abs(t)+50),-58,-e*33,75,80+rn()*28,112)}}function pg(){for(const[n,{x:e,d:t,label:i}]of Un.slice(0,9).entries()){const r=ot(t),s=Math.sign(e-Te(t)),a=new Bt;if(a.position.set(e,r,-t),St.add(a),n===3||n===7||n===8){for(const o of[-.9,.9])yt(a,Ln,0,.24,o,.47,.55,.14);for(const o of[-.24,0,.24])yt(a,10774578,o,.57,0,.21,.1,2.38);if(yt(a,Ln,.32,.92,0,.08,.48,2.38),bn.push([e,t,.38,1.2]),n===8){St.add(Vn),Vn.position.set(e-2,r,-t-4);for(const l of[-.24,.24])yt(Vn,Ln,2.6,.25,l,.62,.54,.08);yt(Vn,10705705,2.6,.55,0,.72,.11,.7),yt(Vn,10705705,2.9,.89,0,.11,.72,.7),ba(Vn,hg,16750133,0,1,0,2.3,2.3,2.3),yt(Vn,mf,0,.54,1.42,.83,1,.28);const o=new T0(16750390,12,7);o.position.set(1,1,2),Vn.add(o),yt(Vn,16764534,1,.53,2,.3,.6,.3)}}else{const o=[14653786,10832940,6395787,0,10768946,15316834,6855064][n],l=yt(a,o,s*5,1.63,0,4,3.7,7);l.material=new Ot({map:At.planks,color:16766631});for(const c of[-1,1]){yt(a,Ln,s*5,1.8,c*3.52,3.98,.19,.09),yt(a,Ln,s*5,.35,c*3.52,3.98,.19,.09);for(const u of[-1,1])yt(a,Ln,s*5+u*1.9,1.65,c*3.52,.14,3.42,.13)}bn.push([e+s*5,t,2,3.5]);for(const c of[-1,1]){yt(a,3231050,s*2.97,1.74,c*2,.12,1.5,1.56);for(const d of[-.7,0,.7])yt(a,yl,s*2.89,1.74,2*c+d,.1,1.6,.07);yt(a,Ln,s*1.6,1.6,c*3,.16,3.7,.16);const u=yt(a,n%2?10700071:3429201,s*4,3.82,c*2,6.5,.18,4.65);u.material=u.material.clone(),u.material.map=At.iron,u.material.metalness=.3,u.rotation.x=c*.34}yt(a,Ln,s*2.91,1.14,0,.2,2.45,1.35),yt(a,Ln,s*1.24,.49,0,.8,.92,4),bn.push([e+s*1.24,t,.42,2]);for(let c=0;c<11;c++)yt(a,c%2?yl:cg,s*.88,2.94,c*.58-2.9,1.64,.13,.59).rotation.z=s*.24;xr(a,i.split(" · ")[1],s*.91,2.38,0,4,.92).rotation.y=-s*Math.PI/2;for(let c=0;c<15;c++)ba(a,ua,c%3?ug:9546296,s*1.22,1,c*.25-1.7,.145,.16,.15);bn.push([e,t,.34,.32])}xr(a,i.split(" · ")[0],0,2.11,.6,i.split(" · ")[0].length>9?2.1:1.15,.29,"#133b32")}for(const[n,e]of It.entries()){const t=Te(e-21)+5.8;yt(St,Ln,t,ot(e-21)+1,21-e,.13,2.7,.13),xr(St,Ur[n],t,ot(e-21)+2.27,21-e,4,.89)}xr(St,"↖ RIDGE  •  MUD     |     PAVED ↗",Te(526)+.5,ot(526)+4,-526,9,1.4);for(const n of[-1,1])yt(St,Ln,Te(526)+n*5,ot(526)+2,-526,.17,4.8,.17)}const Bu=new F,Ao=new F;async function mg(){if(li||_s)return Iu();const n=document.createElement("canvas"),e=location.search.includes("lite")?null:n.getContext("webgl2",{antialias:qe.quality!=="Low",preserveDrawingBuffer:!0}),t=e==null?void 0:e.getExtension("WEBGL_debug_renderer_info"),i=t&&/swiftshader|llvmpipe/i.test(e==null?void 0:e.getParameter(t.UNMASKED_RENDERER_WEBGL));if(!e||i&&!location.search.includes("3d")){_s=!0,document.querySelector("#world").replaceChildren(Wi),Un.slice(0,9).forEach(({x:s,d:a},o)=>{const l=Math.sign(s-Te(a));[3,7,8].includes(o)?bn.push([s,a,.38,1.2]):bn.push([s+l*5,a,2,3.5],[s+l*1.24,a,.42,2],[s,a,.34,.32])});return}li=new A2({canvas:n,context:e,antialias:qe.quality!=="Low",preserveDrawingBuffer:!0}),document.querySelector("#world").append(li.domElement),await document.fonts.load("700 20px Sylhet","সিলেট").catch(()=>{}),At=V2(),hf=q2(St,Kt),xl=tn("./dawn.webp"),li.shadowMap.type=ts,St.add(un,un.target,ca),St.fog=as,un.castShadow=!0,un.shadow.mapSize.setScalar(qe.quality==="High"?2048:1536),un.shadow.bias=-24e-5,un.shadow.radius=2,un.shadow.normalBias=.04,Object.assign(un.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:.5,far:145}),ya=new et(new Ms(470,48,24),new Jn({side:en,uniforms:{horizon:{value:as.color},upper:{value:new Le(16777215)},skyMap:{value:xl}},vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D skyMap;uniform vec3 horizon,upper;void main(){

 vec3 n=normalize(p);
 float u=atan(n.x,-n.z)/3.14159265+.567;
 vec2 st=vec2(1.-abs(mod(u,2.)-1.),clamp(.119+asin(n.y)*.83,.008,.99));
 vec3 c=texture2D(skyMap,st).rgb*upper;
 c=mix(horizon,c,smoothstep(-.06,.112,n.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})),St.add(ya);const r=Array.from({length:3600},()=>rn()*36-18);return os=new Kd(new ft().setAttribute("position",new Oe(r,3)),new Mh({color:14939391,size:.075,transparent:!0,opacity:.7})),St.add(os),dg(),pg(),uf=Q2(St,Un),cf=O2(St,At.stone.map),fg(),Iu()}const zu=new Le;let ku="",Gu=0,gf=1;function Hu(n){gf=n,Sl=""}function _f(n,e,t,i,r,s=!1,a=1/60){if(_s)return og(n,Un,e,t,r);ea+=a,uf(n,a,ea);const o=n.mode==="drive"?n.d:n.pd;cf(o,n.time,ea,n);const l=qe.quality==="Low"?145:qe.quality==="Medium"?260:405;for(const{start:C,end:P,parts:D}of tc)for(const O of D){const z=O instanceof et&&O.material===At.understory?qe.quality==="Low"?55:120:l;O.visible=C<o+z&&P>o-z}const c=qe.quality,u=[innerWidth,innerHeight,c].join();Sl!==u&&(Sl=u,Kt.aspect=innerWidth/innerHeight,Kt.fov=Kt.aspect<1?62:54,Kt.updateProjectionMatrix(),li.setPixelRatio(gf*Math.min(devicePixelRatio,c==="High"?1.7:c==="Low"?.7:1)),li.setSize(innerWidth,innerHeight),li.shadowMap.enabled=c!=="Low");const d=Ai(n),f=Kl(n.time),p=f<.45,g=c+d+Math.floor(n.time*2);if(ku!==g){ku=g;const C=Math.min(1,4*f*(1-f)),P=(D,O,z,H)=>{D.set(O).lerp(zu.set(z),f),d||D.lerp(zu.set(H),C*.73)};P(as.color,d?2503753:3688035,d?8492697:16768945,16756081),P(At.canopy.color,3951978,d?11781057:16777215,16760202),At.understory.color.copy(At.canopy.color),as.density=d?.017:c==="Low"?.013:.007,P(ya.material.uniforms.upper.value,1385275,d?6654112:16775666,16745550),At.asphalt.roughness=d?.37:.76,At.asphalt.envMapIntensity=d?.91:.37,P(un.color,10008051,16765338,16748870),un.intensity=.12+f*(d?.37:3.24),ca.color.set(13229822),ca.groundColor.set(7956563),ca.intensity=.46+f*.97}lf(o,n.time,ea,as.color,n),os.visible=d,Vn.visible=n.tent,un.target.position.set(n.mode==="drive"?n.x:n.px,ot(o),-o),un.position.copy(un.target.position).add(Bu.set(42*Math.cos((n.time-360)*Math.PI/720),17+f*21,-45));const x=n.a,m=Math.sin(x),_=Math.cos(x),S=ot(n.d)+.07;Sa.position.set(n.x,S,-n.d),Sa.rotation.y=-x;const A=Math.atan((ot(n.d+1)-ot(n.d-1))/2),w=d&&Math.abs(n.x-_t(n.d))<4&&Math.abs(n.x-Te(n.d))>5&&!qe.motion?Math.sin(n.distance*1.15)*.007:0,R=s||qe.motion?1:-Math.expm1(-a*10);Dn.position.y+=(w-Dn.position.y)*R,Dn.rotation.x+=(A*_+(r&&n.v>1?-.035:0)-Dn.rotation.x)*R,Dn.rotation.z+=(-m*A+n.steer*n.v*.001-Dn.rotation.z)*R,Ml.forEach((C,P)=>{const D=n.d-m*C.position.x-_*C.position.z;C.position.y=ot(D)+.517-S+w*(P%2?1:-1),C.rotation.order="YXZ",C.rotation.y=P%2?0:-n.steer*.42,C.rotation.x=-n.distance/.46}),ff.forEach(C=>C.material.emissive.set(r?16721920:10356736)),df.forEach(C=>C.intensity=n.lights||p?180:0),pf.forEach(C=>(C.visible=e!==1,C.rotation.z=d?.85+.8*Math.sin(Gu*.13):0));const M=n.mode==="drive",h=(M?n.a:n.pa)+t+(M&&e===0&&!qe.motion?.285*Math.max(0,1-n.distance/26)**2:0),v=Math.sin(h),b=-Math.cos(h);Dn.visible=!M||e===0||e===1&&Math.abs(t)<.65,Ml.forEach(C=>C.visible=Dn.visible);const y=n.mode+(M?e:"");if(!M||e===0){const C=n.mode==="sit"?[Un[3],Un[7],Un[8]].find(O=>Math.hypot(O.x-n.px,O.d-n.pd)<4):void 0,P=C?{...n,px:C.x,pd:C.d}:n,D=lg.update(P,h,i,n.mode==="boat"?9.4:M?8.3+Math.max(0,1-Kt.aspect)*5:4.1,a,s||Fu!==y||qe.motion);Kt.position.set(D.x,D.y,-D.d),n.mode==="boat"&&Math.abs(D.d-22)<4&&(Kt.position.y=Math.min(Kt.position.y,2.6)),Ao.set(M?n.x:P.px,D.aimY+(M?.88:0),M?-n.d:-P.pd)}else{const C=e===1?1.31:.36;Kt.position.set(n.x+m*C,S+(e===1?1.798+A*_*C:1.89),-n.d-_*C),Ao.copy(Kt.position).add(Bu.set(v,i-.06+A*_,b))}Fu=y,Kt.lookAt(Ao),ya.position.copy(Kt.position),os.position.copy(Kt.position),os.position.y-=Gu++*.36%12,hf(d,p),li.render(St,Kt)}const vf=()=>_s?Wi:li.domElement,xf=new Promise((n,e)=>{const t=indexedDB.open("mile-monsoon",1);t.onupgradeneeded=()=>t.result.createObjectStore("trips"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)});async function bl(n=!1){const e=await xf;for(const t of n?["backup"]:["current","backup"]){const i=await new Promise((r,s)=>{const a=e.transaction("trips").objectStore("trips").get(t);a.onsuccess=()=>r(a.result),a.onerror=s});if(i)try{return Jl(i)}catch{}}}async function ls(n){const e=JSON.stringify(n),t=await xf;return new Promise((i,r)=>{const s=t.transaction("trips","readwrite"),a=s.objectStore("trips");if(s.oncomplete=()=>i(),s.onabort=()=>r(s.error),!n){a.clear();return}const o=a.get("current");o.onsuccess=()=>{if(o.result)try{Jl(o.result),a.put(o.result,"backup")}catch{}a.put(e,"current")}})}let El,wr=0,Tr=0,Ar=!1,N,Rr=!1,ii=!1,Ni=0,qt=0,Mn=0,es=0,Mr=0,Vu=0,Ti=!1,gg=0;const dn=new Set,On=n=>N.flags.includes(n),Mf=[["plan","Check the map with Pial"],["stock","Buy water from Nazma Parvin"],["tea","Sip tea at the viewpoint"],["parcel","Carry Najmush Sakib’s parcel to Rana Shanto"],["ridge","Park and get out at Jaintapur Bazar"],["charge","Charge at Afran Sheikh Sujan’s workshop"],["river","Sit for tea at Jaflong"],["bridge","Visit Keane Bridge by the Surma"],["leaves","Pick fresh tea at Malnicherra"],["piyain","Watch the boats at Jaflong"],["seven","Sip seven-layer tea"],["satkora","Taste satkora curry at the bazar"],["sleep","Pitch camp and sleep"],...mi.map(n=>[n.flag,n.name+" · "+n.action])],_g=["Pial","Nazma Parvin","Anila","Viewpoint bench","Najmush Sakib","Rana Shanto","Afran Sheikh Sujan","Jaflong bench","Bichanakandi Camp",...Ql.map(n=>n.label.split(" · ")[0])],Xn=(n,e)=>Math.hypot(N.px-n,N.pd-e),Sf=()=>String(Math.floor(N.time/60)).padStart(2,"0")+":"+String(Math.floor(N.time%60)).padStart(2,"0"),Ea=()=>N.mode==="drive"?N.d:N.pd,nc=()=>It.reduce((n,e,t)=>Math.abs(Ea()-e)<Math.abs(Ea()-It[n])?t:n,0);function ic(){ls(N).catch(()=>je("Local save failed · export before leaving"))}function Ft(n){if(!On(n)){N.flags.push(n);const e=Mf.find(t=>t[0]===n);e&&je("Diary stamp · "+e[1])}}function rc(){let n=3.8,e=-1;return Un.forEach((t,i)=>{const r=Xn(t.x,t.d);r<n&&(n=r,e=i)}),Xn(N.x,N.d)<Math.min(n,3.2)?-2:e}function Wu(n,e){const t=Math.atan2(n-N.px,e-N.pd)-N.pa-qt;return"↑↗→↘↓↙←↖"[(Math.round(t*4/Math.PI)%8+8)%8]+" "+Math.ceil(Xn(n,e))+" m"}function vg(){if(N.mode==="boat"){const e={0:"Surma",1470:"Piyain",5250:"Lalakhal",6350:"Hakaluki"}[gi(N.pd)];if(Oa(N))return e+(Math.abs(N.boatSpeed)>.85?" · Stop to go ashore":" · At the bank");const t=N2(N);return e+" · Road bank "+Wu(t.x,t.d)}if(N.mode==="walk"&&ct(N.pd)){const e=er(N);if($l(N))return"Blue boat · Board here";if(Xn(e.shore,e.d)<35&&rc()<0)return"Blue boat "+Wu(e.shore,e.d)}if(N.mode==="drive"&&!N.fuel)return"Out of fuel · Pause → Recover";if(Zl(N))return"Road ends · Stop to turn around";if(N.mode==="drive"&&(N.d>=1785||Math.cos(N.a)<0)){const e=Math.cos(N.a)>0,t=e?It.findIndex(r=>r>=N.d-14):It.reduce((r,s,a)=>s<=N.d+14?a:r,-1);if(t<0)return"Turning point ahead";const i=Math.abs(N.d-It[t]);return Ur[t]+" · "+(i<=14?e?"Park left":"Park right":Math.round(i)+" m")}if(N.condition<40)return"Condition low · Visit Afran Sheikh Sujan";if(N.free&&N.mode==="drive")return N.d>1745?"Next · Bholaganj Sada Pathor":"Free Drive · Explore Sylhet";if(N.mode==="walk"){const e=Un.reduce((t,i)=>Xn(t.x,t.d)<Xn(i.x,i.d)?t:i);return Xn(e.x,e.d)<24?e.label+" · "+Math.round(Xn(e.x,e.d))+" m":"4×4 · "+Math.round(Xn(N.x,N.d))+" m"}if(N.mode==="sit")return"Enjoy the view";if(N.d<30&&!On("plan"))return"Park & exit · Visit Pial on the left";if(N.d>25&&N.d<365&&!On("leaves"))return"Malnicherra Tea · "+Math.round(390-N.d)+" m";if(N.d>475&&N.d<665)return"Left · Hill track   /   Right · Paved";if(N.d>660&&N.d<1e3)return"Jaintapur Bazar ahead · L for low range";if(N.d>1750)return On("sleep")?"Next · Bholaganj Sada Pathor":"Camp on the left · Exit to set up";const n=[1,3,4,5].find(e=>It[e]+14>=N.d)??5;return Ur[n]+" · "+(It[n]>N.d+12?Math.round(It[n]-N.d)+" m":n===3&&N.parcel==="active"?"Deliver to Rana Shanto":"Park & explore")}function sc(n){const e=document.createElement("div");return e.className="portrait",e.style.backgroundPosition=n%4*100/3+"% "+Math.floor(n/4)*100+"%",e}function wa(){Pr.innerHTML='<div class="nav"></div><div class="cluster" id="buttons"></div><div class="meters"></div><div id="cockpit"></div><div class="touch" id="left" style="left:2vw"></div><div class="touch" id="right" style="right:2vw"></div>',N.mode!=="drive"&&Pr.querySelector(".meters").before(sc(On("blazer")?7:6));const n=(t,i,r)=>{const s=Pe(si(t),r,"round",tt("buttons"));s.title=i,s.setAttribute("aria-label",i)};n("Map","Map",za),n("BookOpen","Diary",oc),n("Backpack","Inventory",cs),N.mode==="drive"?n("Camera","Camera",bf):n("Camera","Take photo",vs),n("Pause","Pause",Cr);const e=Pe("",yf,"prompt",Pr);if(e.id="prompt",N.mode==="walk"){const t=Pe("<span></span>",()=>{},"stick",tt("left"));t.setAttribute("aria-label","Walk");const i=s=>{if(!t.hasPointerCapture(s.pointerId))return;const a=t.getBoundingClientRect(),o=(s.clientX-a.x-a.width/2)/(a.width*.34),l=(s.clientY-a.y-a.height/2)/(a.height*.34),c=Math.max(1,Math.hypot(o,l));wr=o/c,Tr=-l/c,t.firstChild.style.transform="translate("+wr*a.width*.34+"px,"+-Tr*a.height*.34+"px)"};t.onpointerdown=s=>{t.setPointerCapture(s.pointerId),i(s)},t.onpointermove=i,t.onlostpointercapture=()=>{wr=Tr=0,t.firstChild.style.transform=""};const r=Pe("Run",()=>{Ar=!Ar,r.classList.toggle("held",Ar)},"",tt("right"));Pe("↻",()=>{N.pa+=Math.PI},"",tt("right")).title="Turn view around"}if(N.mode==="drive"||N.mode==="boat")for(const[t,i]of[["left","ChevronLeft"],["right","ChevronRight"],["back","ArrowDown"],["forward","ArrowUp"]]){const r=Pe(si(i),()=>{},"",tt(t==="left"||t==="right"?"left":"right"));r.setAttribute("aria-label",t),r.onpointerdown=s=>{r.setPointerCapture(s.pointerId),dn.add(t),r.classList.add("held")},r.onlostpointercapture=()=>{dn.delete(t),r.classList.remove("held")}}if(N.mode==="drive"||N.mode==="boat"){const t=Pe(N.mode==="boat"?"Stop":"P",()=>{},"",tt("right"));t.title="Hold to brake",t.onpointerdown=i=>{Ti=!1,t.setPointerCapture(i.pointerId),dn.add("brake")},t.onlostpointercapture=()=>dn.delete("brake"),N.mode==="drive"&&Pe(N.low?"4L":"4H",()=>{N.low=!N.low,wa()},"",tt("left")),qe.auto&&N.mode==="drive"&&Pe(Ti?"Stop":"Auto",()=>{Ti=!Ti,wa()},"",tt("right"))}ac()}function ac(){const n=N.mode==="drive",e=Math.round((((n?N.a:N.pa)+qt)*180/Math.PI+3600)%360),t=["N","NE","E","SE","S","SW","W","NW","N"][Math.round(e/45)],i=Math.round(Math.abs(N.v)*3.6),r=eg(N.v,N.low);Pr.querySelector(".nav").innerHTML="<small>Day "+N.day+" · "+Sf()+" &nbsp; "+t+" "+e+"° · "+(Ai(N)?"Rain":Ur[nc()])+"</small><br>"+vg(),Pr.querySelector(".meters").innerHTML=N.mode==="boat"?"<b>"+Math.round(Math.abs(N.boatSpeed)*3.6)+"</b><small>km/h · Boat<br>4×4 · "+Math.round(Xn(N.x,N.d))+" m</small>":n?"<b>"+i+"</b><small>km/h · "+r+"<br>"+Yl(N.x,N.d,Ai(N))+" · Fuel "+Math.ceil(N.fuel)+"%</small>":"<small>Cash "+N.money+" · "+Math.ceil(N.phone)+"% ☏</small>";const s=rc(),a=tt("prompt");a.hidden=!1,a.style.display="flex";const o=N.mode==="boat"?Oa(N)?Math.abs(N.boatSpeed)>.85?"Slow down":"Go ashore":"":$l(N)?"Board boat":n?Math.abs(N.v)<.65?Zl(N)?"Turn around":"Exit 4×4":"":N.mode==="sit"?"At the bench":s===-2?"Enter 4×4":s>=0?_g[s]:"";o?a.textContent=qe.keys.interact.toUpperCase()+"  ·  "+o:a.style.display="none",tt("cockpit").classList.toggle("wet",Ai(N));const l=_s||!n||!Ni||Ni===1?"":'<div class="dashboard"><b>'+i+"</b><b>"+r+"</b></div>";tt("cockpit").innerHTML!==l&&(tt("cockpit").innerHTML=l)}function xg(){ii=!0,dn.clear(),wr=Tr=0,Ar=!1,Ti=!1,ys(),ic()}function at(){Sr.innerHTML="",ii=!1,es=performance.now(),El=$h(N),Mr=0,dn.clear(),wr=Tr=0,Ar=!1,wa(),ic()}function Ci(n,e="",t=at,i="River to Ridge"){xg(),Zi(n,t,e,i)}function Cr(){Ci("Paused","Ziaul Hasan Saikot · "+Ur[nc()]+" · Day "+N.day+" · "+Sf());const n=document.createElement("div");n.className="row outfit",n.append(sc(On("blazer")?7:6)),tt("choices").append(n),Pe(On("blazer")?"Wear mint T-shirt":"Wear pinstripe blazer",()=>{On("blazer")?N.flags=N.flags.filter(e=>e!=="blazer"):Ft("blazer"),Cr()},"",n),Pe("Resume",at,"primary"),Pe("Map & route",za),Pe("Journey diary",oc),Pe("Backpack & vehicle",cs),Pe("Recover 4×4 · "+(N.free||!N.fuel?"Free":Math.min(50,N.money)),()=>{L2(N),qt=Mn=0,at()}),Pe("Settings",()=>Ta(Cr)),Pe("Save & return to title",async()=>{Rr=!1,await ls(N).catch(()=>je("Save failed")),qi()})}function za(){Ci(N.phone?"Route map":"Paper map",`Sylhet, Bangladesh · Fictional route
6.4 km · Surma Ghat to Hakaluki Haor · Estimated range `+(N.fuel/26).toFixed(1)+` km
Jaintapur Ridge splits at 510 m. The paved road bends east. The shorter western track turns muddy in rain. Beyond camp, refuel at the five visitor signs. Stop at either road end and use Turn around.`);const n=document.createElement("div");n.className="sylhet",n.textContent=Zh.join("  •  "),tt("choices").append(n);const e=document.createElement("canvas");e.id="map",e.width=760,e.height=820,tt("choices").append(e);const t=e.getContext("2d"),i=s=>133+s*1.45,r=s=>778-s*(740/Tt);for(const s of[_t,Te]){t.beginPath();for(let a=0;a<=Tt;a+=5)t.lineTo(i(s(a)),r(a));t.lineWidth=8,t.strokeStyle=s===Te?"#305448":"#b0773d",t.stroke()}It.forEach((s,a)=>{t.fillStyle="#203c34",t.beginPath(),t.arc(i(Te(s)),r(s),10,0,7),t.fill(),t.font="bold 22px sans-serif",t.fillText((On("visit"+a)?"✓ ":"")+Ur[a]+"   "+s+" m",318,r(s)+7,423)}),t.fillStyle="#e45111",t.beginPath(),t.arc(i(N.mode==="drive"?N.x:N.px),r(Ea()),14,0,7),t.fill(),Pe("Back to the valley",at,"primary")}function oc(){if(Ci("Journey diary","Ziaul Hasan Saikot · "+(N.distance/1e3).toFixed(2)+" km travelled · "+N.flags.filter(n=>n.startsWith("visit")).length+` stops

`+Mf.map(([n,e])=>(On(n)?"✓ ":n==="parcel"&&N.parcel==="declined"?"Skipped · ":"○ ")+e).join(`
`)+`

`+N.notes.join(`
`)),N.phone>=1){const n=document.createElement("textarea");n.placeholder="Write a memory…",n.maxLength=250,tt("choices").append(n),Pe("Add entry",()=>{n.value.trim()&&(N.notes.push("Day "+N.day+" · "+n.value.trim()),N.phone--,oc())},"primary")}Pe("Take a photo",vs)}function vs(){if(N.phone<2)return je("Charge your phone first");N.phone-=2,Ft("photo"),Rf(vf().toDataURL("image/jpeg",.92),"valley-"+Date.now()+".jpg"),at(),je("Photo captured")}function cs(){Ci("Backpack",N.bag.length+"/8 slots · "+N.money+` credits
Food `+Math.ceil(N.food)+"% · Water "+Math.ceil(N.water)+"% · Phone "+Math.ceil(N.phone)+`%
Fuel `+Math.ceil(N.fuel)+"% · Condition "+N.condition+"%"),N.bag.forEach((n,e)=>Pe(n==="Fresh leaves"?"Fresh leaves · for Anila":n==="Parcel"?"Parcel · for Rana Shanto":"Use "+n,()=>{n==="Parcel"||n==="Fresh leaves"||(n==="Seven-layer tea"&&Ft("seven"),n==="Satkora curry"&&Ft("satkora"),N.bag.splice(e,1),n==="Snack"||n==="Meal"||n==="Satkora curry"?N.food=Math.min(100,N.food+48):N.water=Math.min(100,N.water+44),cs())})),N.mode==="drive"&&(Pe(N.charging?"Disconnect phone":"Plug phone into car",()=>{N.charging=!N.charging,cs()}),Pe("Headlights · "+(N.lights?"On":"Off"),()=>{N.lights=!N.lights,cs()})),Pe("Done",at,"primary")}function wl(n){if(n>=9){const s=Ql[n-9];Ci(s.label.split(" · ")[0],s.story,at,"Sylhet · Bangladesh");const a=document.createElement("div");a.className="sylhet",a.textContent=s.label.split(" · ")[1],tt("choices").querySelector("h2").after(a),s.d>1770&&(Ft("visit"+It.indexOf(s.d)),N.free||Pe("Fuel · 220",()=>{if(N.fuel>=100)return je("Tank full");if(!Jr(N,220))return je("Not enough credits");N.fuel=100,at(),je("Tank full")})),On(s.flag)||Pe(s.action,()=>{if(s.flag==="leaves"&&!Jr(N,0,"Fresh leaves"))return je("Free one slot first");N.notes.push(s.label+" — "+s.story.split(".")[0]+"."),Ft(s.flag),at()},"primary"),Pe("Take photo",vs),Pe("Leave",at);return}const e=[0,0,1,1,1,3,3,4,5][n];Ft("visit"+e),e===3&&Ft("ridge");const t=["Welcome to Sylhet! Follow the Surma north past my shop to see Keane Bridge and Ali Amjad’s clock. Malnicherra is the first tea stop.","Water for the climb? Take a snack too. My brother runs the workshop up at the market.","Try seven-layer tea, a specialty of the Sylhet region. You can also pick a bud and two leaves near the garden sign past the bench. Bring them to me for a free brew.","Sit for a moment and watch the mist roll through the tea.",N.parcel==="delivered"?"Rana Shanto sent his thanks!":N.parcel==="active"?"Rana Shanto has a yellow stall on the left at Jaintapur Bazar.":"Would you take this packet of tea to Rana Shanto at Jaintapur Bazar? He’ll pay you 350.",N.parcel==="delivered"?"The tea smells like home. Stay for lunch?":"Try the local beef curry with satkora. The citrus rind gives it a sharp, fragrant bite.","Leave your phone at the outlet. I’ll take a look at the suspension.","Welcome to Jaflong. Follow the stones south to the Piyain sign, or brew tea and watch the boats from here.",N.tent?"The lantern is lit. Rest as long as you like.":"A level clearing above the river. Your kit includes a tent and a chair."];Ci(Un[n].label,(N.time>1e3&&![3,7,8].includes(n)?"Evening, traveller! ":"")+t[n],at,N.money+" credits · "+N.bag.length+"/8 slots"),_l[n]>=0&&tt("choices").querySelector("h2").before(sc(_l[n]));const i=(s,a)=>Pe(s,a,"primary");function r(s,a){Pe(s+" · "+a,()=>{if(s==="Fuel"&&N.fuel>=100)return je("Tank full");if(!Jr(N,a,s==="Fuel"?void 0:s))return je("Check your balance and free slots");s==="Fuel"&&(N.fuel=100),s==="Water"&&Ft("stock"),at(),je(s+" purchased · "+N.money+" left")})}if(n===0&&i("Plan the route",()=>{Ft("plan"),za()}),(n===1||n===5)&&(n===5&&r("Satkora curry",145),r("Water",30),r(n===1?"Snack":"Meal",n===1?55:115),r("Fuel",220)),n===2&&(N.bag.includes("Fresh leaves")&&i("Brew fresh leaves · Free",()=>{N.bag[N.bag.indexOf("Fresh leaves")]="Tea",at(),je("Tea brewed · Find the viewpoint bench")}),r("Seven-layer tea",80),r("Tea",40),r("Coffee",65),Pe("Ask about the ridge",()=>Ci("Anila","The old bridge is closed. Keep right at the split for pavement, or follow the gravel straight ahead. Low range helps on wet clay.",()=>wl(2)))),n===4&&N.parcel==="open"&&(i("Accept parcel",()=>{if(!Jr(N,0,"Parcel"))return je("Free one slot first");N.parcel="active",at()}),Pe("Decline",()=>{N.parcel="declined",at()})),n===5&&N.parcel==="active"&&i("Deliver parcel · +350",()=>{C2(N)&&Ft("parcel"),wl(5)}),n===6&&(i("Charge phone · Free",()=>{N.phone=100,Ft("charge"),at()}),Pe("Repair · 160",()=>{if(N.condition===100)return je("Already in good condition");if(!Jr(N,160))return je("Not enough credits");N.condition=100,at()})),[3,7,8].includes(n)&&(n===8&&(N.free||r("Fuel",220),i(N.tent?"Pack up":"Set up camp",()=>{N.tent=!N.tent,at()}),N.tent&&i("Sleep until morning",()=>{N.time>=405&&N.day++,N.time=405,N.food=N.water=100,N.mode="walk",Ft("sleep"),at(),je("Day "+N.day+" · Saved at Bichanakandi Camp")})),n!==8||N.tent))if(N.mode!=="sit")Pe("Sit down",()=>{N.mode="sit",N.pa=-Math.PI/2,qt=0,at()});else{const s=N.bag.findIndex(a=>["Tea","Coffee","Seven-layer tea"].includes(a));(s>=0||n!==3)&&i(s>=0?"Sip "+N.bag[s]:"Brew & sip camp tea",()=>{s>=0&&(N.bag[s]==="Seven-layer tea"&&Ft("seven"),N.bag.splice(s,1)),N.water=100,Ft(n===3?"tea":n===7?"river":"brew"),at()}),Pe("Take photo",vs),Pe("Stand up",()=>{N.mode="walk",at()})}Pe("Leave",at)}function yf(){if(N.mode==="boat"){if(!U2(N))return je(Oa(N)?"Stop first":"Approach the bank beside the road");qt=Mn=0,at(),je("Moored · Walk uphill to the road");return}if(I2(N)){Ti=!1,Ni=qt=Mn=0,at(),je(matchMedia("(pointer: coarse)").matches?"Arrows to steer · Stop near the bank":"W/S move · A/D turn · Space to stop · E to land");return}if(N.mode==="drive"){if(Math.abs(N.v)>.65)return je("Brake to a stop first");if(P2(N)){Ti=!1,qt=Mn=0,at(),je(N.d>0?"Return via Hakaluki Haor":"North to Bichanakandi");return}for(const e of[-1,1,0]){const t=N.x+(e?e*1.92*Math.cos(N.a):-2.7*Math.sin(N.a)),i=N.d-(e?e*1.92*Math.sin(N.a):2.7*Math.cos(N.a));if(!qh(t,i,.3))continue;N.px=t,N.pd=i,N.pa=N.a,N.mode="walk",Uu(qe.fx),N.v=0,qt=Mn=0;const r=nc();Math.abs(N.d-It[r])<22&&(Ft("visit"+r),r===3&&Ft("ridge")),at(),je(matchMedia("(pointer: coarse)").matches?"Joystick to walk · Drag to look · ↻ to turn":"Drag to orbit · V to face camera · Shift to run");return}return je("Move to an open spot")}const n=rc();n===-2?(Uu(qe.fx),N.mode="drive",qt=Mn=0,at()):n>=0?wl(n):je("Walk closer to interact")}function bf(){Ni=(Ni+1)%3,qt=Mn=0,ac()}function Mg(){const n=r=>({ArrowLeft:"left",ArrowRight:"right",ArrowUp:"forward",ArrowDown:"back"})[r.key]||Object.keys(qe.keys).find(s=>qe.keys[s]===r.key.toLowerCase())||"";window.onkeydown=r=>{var a;if(!Rr)return;if(r.key==="Escape"){r.repeat||(ii?(a=tt("close"))==null||a.click():Cr());return}if(ii||r.repeat)return;if(r.key==="Shift"){dn.add("sprint");return}if(N.mode==="boat"&&r.key.toLowerCase()==="v"){qt=qt===0?Math.PI:0;return}if(N.mode!=="drive"&&r.key.toLowerCase()==="v"){N.pa+=Math.PI;return}const s=n(r);s&&(r.preventDefault(),dn.add(s),s==="interact"&&yf(),s==="camera"&&(N.mode==="drive"?bf():vs()),s==="map"&&za(),s==="low"&&N.mode!=="boat"&&(N.low=!N.low,wa()),s==="lights"&&N.mode!=="boat"&&(N.lights=!N.lights,je(N.lights?"Lights on":"Lights off")))},window.onkeyup=r=>dn.delete(r.key==="Shift"?"sprint":n(r)),window.onblur=window.onorientationchange=()=>{Rr&&!ii&&Cr()},document.onvisibilitychange=()=>{document.hidden&&Rr&&!ii&&Cr()};const e=vf();let t=0,i=0;e.onpointerdown=r=>{t=r.clientX,i=r.clientY,ii||e.setPointerCapture(r.pointerId)},e.onpointermove=r=>{if(ii||!e.hasPointerCapture(r.pointerId))return;const s=(r.clientX-t)*65e-6*qe.sensitivity;N.mode==="drive"||N.mode==="boat"?qt+=s:N.pa+=s,Mn=Xt(Mn-(r.clientY-i)*.003,-.52,.48),t=r.clientX,i=r.clientY},e.onlostpointercapture=()=>{(N.mode==="drive"||N.mode==="boat")&&(qt=Mn=0)},e.addEventListener("webglcontextlost",r=>{r.preventDefault(),Ci("Graphics interrupted","Your progress was saved. Reload to restore the renderer.",()=>location.reload()),Pe("Reload",()=>location.reload())},{once:!0})}function Ef(){const n=i=>Number(dn.has(i)),e=(Ti&&!dn.has("back")?1:n("forward"))-n("back"),t=n("right")-n("left");return{throttle:e,turn:t,brake:dn.has("brake")}}function Sg(){const{throttle:n,turn:e,brake:t}=Ef();D2(N,n,e,t),N.mode==="walk"&&k2(N,e+wr,n+Tr,Ar||dn.has("sprint"))}let Zr=[];function wf(n){if(!Rr||(requestAnimationFrame(wf),ii))return;if(n>es&&Zr.push(n-es),Zr.length===60){Zr.sort((o,l)=>o-l);const a=Zr[56];a>55?Hu(.72):a<24&&Hu(1),Zr=[]}const e=Math.max(0,(n-es)/1e3),t=Math.min(e,.15);for(Xh(N,e-t),Mr+=t,es=n;Mr>=1/60;)Mr-=1/60,El=$h(N),Sg();const{throttle:i,brake:r}=Ef();_f(z2(N,El,Mr*60),Ni,qt,Mn,r||i*N.v<0,!1,t);const s=ct(Ea());ys(N.mode==="drive"?{v:N.v,pedal:i,brake:r,low:N.low,fuel:N.fuel>0}:void 0,t,Ai(N),["Mud","Grass","Gravel"].includes(Yl(N.x,N.d,Ai(N))),N.mode==="boat"?1:s?Xt(1-((N.mode==="drive"?N.x:N.px)-s.near)/13,0,1):0),gg++%3===0&&ac(),n-Vu>8e3&&(Vu=n,ic())}async function yg(n){await mg(),N=n,Ni=qt=Mn=Mr=0,Rr=!0,Mg(),at(),_f(N,Ni,0,0,!1,!0),requestAnimationFrame(wf),je(matchMedia("(pointer: coarse)").matches?"Hold arrows to move · P to brake · Drag to look":"WASD to move · Space to brake · E to interact · Drag to look")}/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(r=>{e[r]!=null&&i.setAttribute(r,String(e[r]))}),t!=null&&t.length&&t.forEach(r=>{const s=Tf(r);i.appendChild(s)}),i},Eg=(n,e={})=>{const i={...bg,...e};return Tf(["svg",i,n])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fg=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Xg={Play:kg,Settings:Gg,VolumeX:Vg,Volume2:Hg,Maximize:Og,Minimize:Bg,ArrowRight:Tg,Disc3:Ng,X:Wg,Map:Fg,Pause:zg,Camera:Pg,Backpack:Rg,BookOpen:Cg,ChevronLeft:Lg,ChevronRight:Dg,ArrowUp:Ag,ArrowDown:wg,LoaderCircle:Ug,Compass:Ig},si=n=>Eg(Xg[n]).outerHTML,Sr=document.querySelector("#menu"),Pr=document.querySelector("#hud"),tt=n=>document.getElementById(n),qe={quality:"Medium",sound:!1,engine:45,fx:55,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(qe,JSON.parse(localStorage.options||"{}"))}catch{}function ys(n,e=0,t=!1,i=!1,r=0){tg(qe.engine,qe.nature,qe.fx,n,e,t,i,r)}function ka(){try{localStorage.options=JSON.stringify(qe)}catch{}document.documentElement.style.fontSize=qe.scale+"%",af(qe.sound)}ys();document.addEventListener("pointerdown",()=>{qe.sound&&af(!0)});ka();let Xu;function je(n){tt("toast").textContent=n,clearTimeout(Xu),Xu=window.setTimeout(()=>tt("toast").textContent="",2600)}function Pe(n,e,t="",i=tt("choices")){const r=document.createElement("button");return r.innerHTML=n,r.className=t,r.onclick=e,i.append(r),r}function Zi(n,e,t="",i="Mile & Monsoon"){var r;if(Sr.querySelector(".home")||(Sr.innerHTML=""),(r=Sr.querySelector(".shade"))==null||r.remove(),Sr.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+i+'</small><button id="close" aria-label="Close" class="round">'+si("X")+"</button></div><h2>"+n+"</h2></section></div>"),tt("close").onclick=e,t){const s=document.createElement("p");s.textContent=t,tt("choices").append(s)}}function Ta(n){Zi("Settings",n);const e={sound:"Sound",engine:"Engine",fx:"Tires, doors & footsteps",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const t in e){const i=qe[t],r=document.createElement("label");r.innerHTML=e[t]+(t==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof i=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(t)?70:0)+'" max="'+(["scale","sensitivity"].includes(t)?150:100)+'">');const s=r.lastChild;s.checked=!!i,s.value=i,s.oninput=()=>{qe[t]=typeof i=="number"?+s.value:typeof i=="boolean"?s.checked:s.value,ka(),ys()},tt("choices").append(r)}Pe("Controls",()=>Af(()=>Ta(n))),Pe("Save management",()=>qg(()=>Ta(n))),Pe("Done",n,"primary")}function Af(n){Zi("Controls",n,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[e,t]of Object.entries(qe.keys)){const i=Pe(e.toUpperCase()+" · "+(t===" "?"Space":t),()=>{i.textContent="Press a key…",i.onkeydown=r=>{r.preventDefault(),r.stopPropagation();const s=r.key.toLowerCase();s.length===1&&!Object.values(qe.keys).includes(s)&&(qe.keys[e]=s,ka()),Af(n)}})}}function Rf(n,e){const t=document.createElement("a");t.href=n,t.download=e,t.click()}async function qg(n){Zi("Local saves",n,"Importing, restoring or resetting ends your current session.");const e=await bl().catch(()=>{});e&&Pe("Export journey",()=>Rf("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(e)),"journey.json")),Pe("Import journey",()=>{const t=document.createElement("input");t.type="file",t.accept=".json",t.onchange=async()=>{try{const i=Jl(await t.files[0].text());confirm("Replace current journey?")&&(await ls(i),location.reload())}catch{je("Cannot load this save")}},t.click()}),Pe("Restore previous save",async()=>{const t=await bl(!0);if(!t)return je("No backup yet");confirm("Restore previous save?")&&(await ls(t),location.reload())}),Pe("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await ls(),location.reload())})}async function qi(){Pr.innerHTML="",ys();const n=await bl().catch(()=>{});Sr.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const e=(s,a,o,l=!1)=>Pe(si(s)+a+(l?si("ArrowRight"):""),o,l?"primary":"",tt("actions"));n&&e("Play","Continue",()=>qu(n),!0);function t(s){const a=()=>qu(oa(s));if(!n)return a();Zi("Start fresh?",qi,"Your current save will be replaced."),Pe("Start trip",a,"primary")}e(n?"BookOpen":"Play","New Journey",()=>t(!1),!n),e("Disc3","Free Drive",()=>t(!0)),e("Settings","Settings",()=>Ta(qi));const i=Pe(si(qe.sound?"Volume2":"VolumeX"),()=>{qe.sound=!qe.sound,ka(),i.innerHTML=si(qe.sound?"Volume2":"VolumeX"),i.title=qe.sound?"Mute":"Enable sound"},"",tt("tools"));i.title=qe.sound?"Mute":"Enable sound";const r=Pe(si(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{je("Fullscreen unavailable")}},"",tt("tools"));r.title="Toggle fullscreen"}document.onfullscreenchange=()=>{tt("tools")&&(tt("tools").lastElementChild.innerHTML=si(document.fullscreenElement?"Minimize":"Maximize"))};async function qu(n){Zi("Loading valley…",qi);try{await yg(n)}catch(e){console.error(e),Zi("Unable to start",qi,String(e)),Pe("Back",qi)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>je("Offline cache unavailable"));qi();
