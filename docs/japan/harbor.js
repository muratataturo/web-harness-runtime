/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
"use strict";(()=>{function ml(i,{change:t,blocked:e=()=>!1,center:n=()=>{},stick:s,meter:r}){let o=new Map,a=new Set,c=(y,w,R)=>Math.min(R,Math.max(w,y)),l=0,h=0,f=null,p={yaw:0,pitch:0,scale:1,manual:!1,reset(){b(),p.yaw=p.pitch=0,p.manual=!1,_(1)},fov(y){return c(Math.atan(Math.tan(y*Math.PI/360)/p.scale)*360/Math.PI,12,105)},elevation(y){let w=c(y+p.pitch,-1.49,1.49);return p.pitch=w-y,w},frame(y){if(e()){b();return}let w=R=>Number(a.has(R));d((l+w("KeyL")-w("KeyJ"))*y*2.2,(h+w("KeyK")-w("KeyI"))*y*1.65)}};function d(y,w){(y||w)&&(p.manual=!0,p.yaw-=y/p.scale,p.pitch-=w/p.scale,t())}function _(y){p.scale=c(y,.75,3),r&&(r.textContent=Number(p.scale.toFixed(2))+"\xD7"),t()}function v(){e()||(p.reset(),n())}function m(){let[y,w]=o.values();return Math.max(8,Math.hypot(y.clientX-w.clientX,y.clientY-w.clientY))}let u=()=>document.pointerLockElement===i;function S(){i.dataset.mouse="drag"}document.addEventListener("pointerlockerror",S),document.addEventListener("pointerlockchange",()=>{b(),u()?i.dataset.mouse="follow":S()}),document.addEventListener("mousemove",y=>{u()&&!e()&&d(y.movementX*.003,y.movementY*.003)});async function g(){if(u())return document.exitPointerLock();try{await i.requestPointerLock()}catch{S()}}i.addEventListener("pointerdown",y=>{u()||e()||y.button!==0||o.size>=2||(i.setPointerCapture(y.pointerId),o.set(y.pointerId,y))}),i.addEventListener("pointermove",y=>{let w=o.get(y.pointerId);if(!w||e())return;let R=o.size===2?m():0;if(o.set(y.pointerId,y),R)_(p.scale*m()/R);else{let M=y.pointerType==="touch"?Math.max(.005,2.5/i.clientWidth):.005;d((y.clientX-w.clientX)*M,(y.clientY-w.clientY)*M)}});for(let y of["lostpointercapture","pointerup","pointercancel"])i.addEventListener(y,w=>o.delete(w.pointerId));i.addEventListener("dblclick",v),i.addEventListener("wheel",y=>{if(e())return;y.preventDefault();let w=y.deltaY*(y.deltaMode===1?16:y.deltaMode===2?i.clientHeight:1);_(p.scale*Math.exp(-w*(y.ctrlKey?.01:.0018)))},{passive:!1});function x(){l=h=0,s&&f!==null&&(s.firstElementChild.style.transform=""),f=null}function b(){o.clear(),a.clear(),x()}if(s){let y=w=>{if(f!==w.pointerId)return;let R=s.getBoundingClientRect(),M=w.clientX-R.left-R.width/2,T=w.clientY-R.top-R.height/2,I=R.width*.31,G=Math.max(I,Math.hypot(M,T));l=M/G,h=T/G,s.firstElementChild.style.transform=`translate(${l*I}px,${h*I}px)`};s.onpointerdown=w=>{f!==null||e()||(f=w.pointerId,s.setPointerCapture(f),y(w))},s.onpointermove=y,s.onlostpointercapture=w=>{f===w.pointerId&&x()}}return addEventListener("keydown",y=>{if(!(e()||y.ctrlKey||y.metaKey||y.altKey||y.isComposing)){if(y.code==="KeyM"&&!y.repeat&&i.requestPointerLock)g();else if(y.code==="KeyP"&&!y.repeat){let w=document.createElement("a");w.download="walk-"+Date.now()+".png",w.href=i.toDataURL("image/png"),w.click()}else if(["KeyI","KeyJ","KeyK","KeyL"].includes(y.code))a.add(y.code);else if(y.code==="KeyR")v();else if(["Equal","NumpadAdd"].includes(y.code)||y.key==="+")_(p.scale*1.15);else if(["Minus","NumpadSubtract"].includes(y.code))_(p.scale/1.15);else return;y.preventDefault()}}),addEventListener("keyup",y=>a.delete(y.code)),addEventListener("blur",b),p}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yl=0,bc=1,Zl=2;var wc=1,Po=2,En=3,_n=0,Be=1,ve=2,Xn=0,yi=1,Tc=2,Ec=3,Ac=4,Jl=5,si=100,$l=101,Kl=102,jl=103,Ql=104,th=200,eh=201,nh=202,ih=203,Qr=204,to=205,sh=206,rh=207,oh=208,ah=209,ch=210,lh=211,hh=212,uh=213,fh=214,Do=0,Lo=1,Uo=2,Mi=3,No=4,Fo=5,Bo=6,Oo=7,Cc=0,dh=1,ph=2,qn=0,mh=1,gh=2,xh=3,_h=4,vh=5,yh=6,Mh=7;var Rc=300,Li=301,Ui=302,li=303,zo=304,pr=306,Si=1e3,ii=1001,ss=1002,Je=1003,Sh=1004;var mr=1005;var vn=1006,ko=1007;var hi=1008;var Ye=1009,Ic=1010,Pc=1011,gs=1012,Vo=1013,An=1014,bn=1015,Cn=1016,Go=1017,Ho=1018,xs=1020,Dc=35902,Lc=35899,Uc=1021,Nc=1022,hn=1023,rs=1026,_s=1027,Wo=1028,Xo=1029,Fc=1030,qo=1031;var Yo=1033,gr=33776,xr=33777,_r=33778,vr=33779,Zo=35840,Jo=35841,$o=35842,Ko=35843,jo=36196,Qo=37492,ta=37496,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,ca=37815,la=37816,ha=37817,ua=37818,fa=37819,da=37820,pa=37821,ma=36492,ga=36494,xa=36495,_a=36283,va=36284,ya=36285,Ma=36286;var Gs=2300,eo=2301,Kr=2302,uc=2400,fc=2401,dc=2402;var bh=3200,wh=3201;var Bc=0,Th=1,Yn="",de="srgb",bi="srgb-linear",Hs="linear",ue="srgb";var vi=7680;var pc=519,Eh=512,Ah=513,Ch=514,Oc=515,Rh=516,Ih=517,Ph=518,Dh=519,mc=35044;var zc="300 es",xn=2e3,Ws=2001;var kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gl=1234567,Os=Math.PI/180,wi=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function kc(i,t){return(i%t+t)%t}function Zu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ju(i,t,e){return i!==t?(e-i)/(t-i):0}function zs(i,t,e){return(1-e)*i+e*t}function $u(i,t,e,n){return zs(i,t,1-Math.exp(-e*n))}function Ku(i,t=1){return t-Math.abs(kc(i,t*2)-t)}function ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ef(i,t){return i+Math.random()*(t-i)}function nf(i){return i*(.5-Math.random())}function sf(i){i!==void 0&&(gl=i);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rf(i){return i*Os}function of(i){return i*wi}function af(i){return(i&i-1)===0&&i!==0}function cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ce={DEG2RAD:Os,RAD2DEG:wi,generateUUID:vs,clamp:te,euclideanModulo:kc,mapLinear:Zu,inverseLerp:Ju,lerp:zs,damp:$u,pingpong:Ku,smoothstep:ju,smootherstep:Qu,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:sf,degToRad:rf,radToDeg:of,isPowerOfTwo:af,ceilPowerOfTwo:cf,floorPowerOfTwo:lf,setQuaternionFromProperEuler:hf,normalize:qe,denormalize:ns},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],_=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=_,t[e+3]=v;return}if(f!==v||c!==p||l!==d||h!==_){let m=1-a,u=c*p+l*d+h*_+f*v,S=u>=0?1:-1,g=1-u*u;if(g>Number.EPSILON){let b=Math.sqrt(g),y=Math.atan2(b,u*S);m=Math.sin(m*y)/b,a=Math.sin(a*y)/b}let x=a*S;if(c=c*m+p*x,l=l*m+d*x,h=h*m+_*x,f=f*m+v*x,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],p=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*f+c*d-l*p,t[e+1]=c*_+h*p+l*f-a*d,t[e+2]=l*_+h*d+a*p-c*f,t[e+3]=h*_-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*_,this._y=l*d*f-p*h*_,this._z=l*h*_+p*d*f,this._w=l*h*f-p*d*_;break;case"YXZ":this._x=p*h*f+l*d*_,this._y=l*d*f-p*h*_,this._z=l*h*_-p*d*f,this._w=l*h*f+p*d*_;break;case"ZXY":this._x=p*h*f-l*d*_,this._y=l*d*f+p*h*_,this._z=l*h*_+p*d*f,this._w=l*h*f-p*d*_;break;case"ZYX":this._x=p*h*f-l*d*_,this._y=l*d*f+p*h*_,this._z=l*h*_-p*d*f,this._w=l*h*f+p*d*_;break;case"YZX":this._x=p*h*f+l*d*_,this._y=l*d*f+p*h*_,this._z=l*h*_-p*d*f,this._w=l*h*f-p*d*_;break;case"XZY":this._x=p*h*f-l*d*_,this._y=l*d*f-p*h*_,this._z=l*h*_+p*d*f,this._w=l*h*f+p*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new V,xl=new yn,$t=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],d=n[5],_=n[8],v=s[0],m=s[3],u=s[6],S=s[1],g=s[4],x=s[7],b=s[2],y=s[5],w=s[8];return r[0]=o*v+a*S+c*b,r[3]=o*m+a*g+c*y,r[6]=o*u+a*x+c*w,r[1]=l*v+h*S+f*b,r[4]=l*m+h*g+f*y,r[7]=l*u+h*x+f*w,r[2]=p*v+d*S+_*b,r[5]=p*m+d*g+_*y,r[8]=p*u+d*x+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,_=e*f+n*p+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=f*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new $t;function Vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=os("canvas");return i.style.display="block",i}var _l={};function as(i){i in _l||(_l[i]=!0,console.warn(i))}function Uh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return as("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return as("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var ie=uf();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gi===void 0&&(Gi=os("canvas")),Gi.width=t.width,Gi.height=t.height;let s=Gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ff=0,cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var df=0,Va=new V,me=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=vn,o=hi,a=hn,c=Ye,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=vs(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};me.DEFAULT_IMAGE=null;me.DEFAULT_MAPPING=Rc;me.DEFAULT_ANISOTROPY=1;var re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],_=c[9],v=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,x=(d+1)/2,b=(u+1)/2,y=(h+p)/4,w=(f+v)/4,R=(_+m)/4;return g>x&&g>b?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=y/n,r=w/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-v)/S,this.z=(p-h)/S,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new me(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends me{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends me{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),Cr.subVectors(this.max,Rs),Hi.subVectors(t.a,Rs),Wi.subVectors(t.b,Rs),Xi.subVectors(t.c,Rs),$n.subVectors(Wi,Hi),Kn.subVectors(Xi,Wi),mi.subVectors(Hi,Xi);let e=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return!Ga(e,Hi,Wi,Xi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,Hi,Wi,Xi,Cr))?!1:(Rr.crossVectors($n,Kn),e=[Rr.x,Rr.y,Rr.z],Ga(e,Hi,Wi,Xi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new V,new V,new V,new V,new V,new V,new V,new V],pn=new V,Ar=new wn,Hi=new V,Wi=new V,Xi=new V,$n=new V,Kn=new V,mi=new V,Rs=new V,Cr=new V,Rr=new V,gi=new V;function Ga(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);let a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pf=new wn,Is=new V,Ha=new V,Vn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Ha)),this.expandByPoint(Is.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nn=new V,Wa=new V,Ir=new V,jn=new V,Xa=new V,Pr=new V,qa=new V,qs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=jn.dot(this.direction),c=-jn.dot(Ir),l=jn.lengthSq(),h=Math.abs(1-o*o),f,p,d,_;if(h>0)if(f=o*c-a,p=o*a-c,_=r*h,f>=0)if(p>=-_)if(p<=_){let v=1/h;f*=v,p*=v,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-_?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=_?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wa).addScaledVector(Ir,p),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),Pr.subVectors(n,t),qa.crossVectors(Xa,Pr);let o=this.direction.dot(qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(Pr.crossVectors(jn,Pr));if(c<0)return null;let l=a*this.direction.dot(Xa.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,p,d,_,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,p,d,_,v,m)}set(t,e,n,s,r,o,a,c,l,h,f,p,d,_,v,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=_,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*f,_=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+_*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,d=c*f,_=l*h,v=l*f;e[0]=p+v*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,d=c*f,_=l*h,v=l*f;e[0]=p-v*a,e[4]=-o*f,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,d=o*f,_=a*h,v=a*f;e[0]=c*h,e[4]=_*l-d,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,d=o*l,_=a*c,v=a*l;e[0]=c*h,e[4]=v-p*f,e[8]=_*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+_,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*c,d=o*l,_=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+v,e[5]=o*h,e[9]=d*f-_,e[2]=_*f-d,e[6]=a*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Qn.crossVectors(n,tn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Qn.crossVectors(n,tn)),Qn.normalize(),Dr.crossVectors(tn,Qn),s[0]=Qn.x,s[4]=Dr.x,s[8]=tn.x,s[1]=Qn.y,s[5]=Dr.y,s[9]=tn.y,s[2]=Qn.z,s[6]=Dr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],d=n[13],_=n[2],v=n[6],m=n[10],u=n[14],S=n[3],g=n[7],x=n[11],b=n[15],y=s[0],w=s[4],R=s[8],M=s[12],T=s[1],I=s[5],G=s[9],F=s[13],k=s[2],D=s[6],U=s[10],Z=s[14],L=s[3],Q=s[7],at=s[11],lt=s[15];return r[0]=o*y+a*T+c*k+l*L,r[4]=o*w+a*I+c*D+l*Q,r[8]=o*R+a*G+c*U+l*at,r[12]=o*M+a*F+c*Z+l*lt,r[1]=h*y+f*T+p*k+d*L,r[5]=h*w+f*I+p*D+d*Q,r[9]=h*R+f*G+p*U+d*at,r[13]=h*M+f*F+p*Z+d*lt,r[2]=_*y+v*T+m*k+u*L,r[6]=_*w+v*I+m*D+u*Q,r[10]=_*R+v*G+m*U+u*at,r[14]=_*M+v*F+m*Z+u*lt,r[3]=S*y+g*T+x*k+b*L,r[7]=S*w+g*I+x*D+b*Q,r[11]=S*R+g*G+x*U+b*at,r[15]=S*M+g*F+x*Z+b*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],_=t[3],v=t[7],m=t[11],u=t[15];return _*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*d-n*c*d)+v*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-n*o*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],_=t[12],v=t[13],m=t[14],u=t[15],S=f*m*l-v*p*l+v*c*d-a*m*d-f*c*u+a*p*u,g=_*p*l-h*m*l-_*c*d+o*m*d+h*c*u-o*p*u,x=h*v*l-_*f*l+_*a*d-o*v*d-h*a*u+o*f*u,b=_*f*c-h*v*c-_*a*p+o*v*p+h*a*m-o*f*m,y=e*S+n*g+s*x+r*b;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/y;return t[0]=S*w,t[1]=(v*p*r-f*m*r-v*s*d+n*m*d+f*s*u-n*p*u)*w,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*u+n*c*u)*w,t[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*d-n*c*d)*w,t[4]=g*w,t[5]=(h*m*r-_*p*r+_*s*d-e*m*d-h*s*u+e*p*u)*w,t[6]=(_*c*r-o*m*r-_*s*l+e*m*l+o*s*u-e*c*u)*w,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*w,t[8]=x*w,t[9]=(_*f*r-h*v*r-_*n*d+e*v*d+h*n*u-e*f*u)*w,t[10]=(o*v*r-_*a*r+_*n*l-e*v*l-o*n*u+e*a*u)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=b*w,t[13]=(h*v*s-_*f*s+_*n*p-e*v*p-h*n*m+e*f*m)*w,t[14]=(_*a*s-o*v*s-_*n*c+e*v*c+o*n*m-e*a*m)*w,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,_=r*f,v=o*h,m=o*f,u=a*f,S=c*l,g=c*h,x=c*f,b=n.x,y=n.y,w=n.z;return s[0]=(1-(v+u))*b,s[1]=(d+x)*b,s[2]=(_-g)*b,s[3]=0,s[4]=(d-x)*y,s[5]=(1-(p+u))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(_+g)*w,s[9]=(m-S)*w,s[10]=(1-(p+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),a=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let l=1/r,h=1/o,f=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),_,v;if(c)_=r/(o-r),v=o*r/(o-r);else if(a===xn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ws)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),_,v;if(c)_=1/(o-r),v=o/(o-r);else if(a===xn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ws)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new V,mn=new ne,mf=new V(0,0,0),gf=new V(1,1,1),Qn=new V,Dr=new V,tn=new V,Ml=new ne,Sl=new yn,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xf=0,bl=new V,Yi=new yn,Fn=new ne,Lr=new V,Ps=new V,_f=new V,vf=new yn,wl=new V(1,0,0),Tl=new V(0,1,0),El=new V(0,0,1),Al={type:"added"},yf={type:"removed"},Zi={type:"childadded",child:null},Ya={type:"childremoved",child:null},Te=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new nn,n=new yn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new $t}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ps,Lr,this.up):Fn.lookAt(Lr,Ps,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Te.DEFAULT_UP=new V(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new V,Bn=new V,Za=new V,On=new V,Ji=new V,$i=new V,Cl=new V,Ja=new V,$a=new V,Ka=new V,ja=new re,Qa=new re,tc=new re,ni=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Bn.subVectors(n,e),Za.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Bn),c=gn.dot(Za),l=Bn.dot(Bn),h=Bn.dot(Za),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*h)*p,_=(o*h-a*c)*p;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ja.setScalar(0),Qa.setScalar(0),tc.setScalar(0),ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Bn.subVectors(t,e),gn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,n),$i.subVectors(r,n),Ja.subVectors(t,n);let c=Ji.dot(Ja),l=$i.dot(Ja);if(c<=0&&l<=0)return e.copy(n);$a.subVectors(t,s);let h=Ji.dot($a),f=$i.dot($a);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ji,o);Ka.subVectors(t,r);let d=Ji.dot(Ka),_=$i.dot(Ka);if(_>=0&&d<=_)return e.copy(r);let v=d*l-c*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector($i,a);let m=h*_-d*f;if(m<=0&&f-h>=0&&d-_>=0)return Cl.subVectors(r,s),a=(f-h)/(f-h+(d-_)),e.copy(s).addScaledVector(Cl,a);let u=1/(m+v+p);return o=v*u,a=p*u,e.copy(n).addScaledVector(Ji,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=kc(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return ie.workingToColorSpace(Ve.copy(this),t),Math.round(te(Ve.r*255,0,255))*65536+Math.round(te(Ve.g*255,0,255))*256+Math.round(te(Ve.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=de){ie.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Ur);let n=zs(ti.h,Ur.h,e),s=zs(ti.s,Ur.s,e),r=zs(ti.l,Ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Jt;Jt.NAMES=Nh;var Mf=0,Gn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=yi,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=to,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ge=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new V,Nr=new Tt,Sf=0,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}};var Zs=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},bf=0,an=new ne,nc=new Te,Ki=new V,en=new wn,Ds=new wn,Ue=new V,xe=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(en.min,Ds.min),en.expandByPoint(Ue),Ue.addVectors(en.max,Ds.max),en.expandByPoint(Ue)):(en.expandByPoint(Ds.min),en.expandByPoint(Ds.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(t,l),Ue.add(Ki)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new V,c[R]=new V;let l=new V,h=new V,f=new V,p=new Tt,d=new Tt,_=new Tt,v=new V,m=new V;function u(R,M,T){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,T),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),_.fromBufferAttribute(r,T),h.sub(l),f.sub(l),d.sub(p),_.sub(p);let I=1/(d.x*_.y-_.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(I),a[R].add(v),a[M].add(v),a[T].add(v),c[R].add(m),c[M].add(m),c[T].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,M=S.length;R<M;++R){let T=S[R],I=T.start,G=T.count;for(let F=I,k=I+G;F<k;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let g=new V,x=new V,b=new V,y=new V;function w(R){b.fromBufferAttribute(s,R),y.copy(b);let M=a[R];g.copy(M),g.sub(b.multiplyScalar(b.dot(M))).normalize(),x.crossVectors(y,M);let I=x.dot(c[R])<0?-1:1;o.setXYZW(R,g.x,g.y,g.z,I)}for(let R=0,M=S.length;R<M;++R){let T=S[R],I=T.start,G=T.count;for(let F=I,k=I+G;F<k;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let p=0,d=t.count;p<d;p+=3){let _=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),d=0,_=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let u=0;u<h;u++)p[_++]=l[d++]}return new Ne(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new ne,xi=new qs,Fr=new Vn,Il=new V,Br=new V,Or=new V,zr=new V,ic=new V,kr=new V,Pl=new V,Vr=new V,Kt=class extends Te{constructor(t=new xe,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(ic.fromBufferAttribute(f,t),o?kr.addScaledVector(ic,h):kr.addScaledVector(ic.sub(e),h))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Fr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Fr,Il)===null||xi.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),xi.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=p.length;_<v;_++){let m=p[_],u=o[m.materialIndex],S=Math.max(m.start,d.start),g=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,b=g;x<b;x+=3){let y=a.getX(x),w=a.getX(x+1),R=a.getX(x+2);s=Gr(this,u,t,n,l,h,f,y,w,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=_,u=v;m<u;m+=3){let S=a.getX(m),g=a.getX(m+1),x=a.getX(m+2);s=Gr(this,o,t,n,l,h,f,S,g,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=p.length;_<v;_++){let m=p[_],u=o[m.materialIndex],S=Math.max(m.start,d.start),g=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,b=g;x<b;x+=3){let y=x,w=x+1,R=x+2;s=Gr(this,u,t,n,l,h,f,y,w,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=_,u=v;m<u;m+=3){let S=m,g=m+1,x=m+2;s=Gr(this,o,t,n,l,h,f,S,g,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wf(i,t,e,n,s,r,o,a){let c;if(t.side===Be?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_n,a),c===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vr);return l<e.near||l>e.far?null:{distance:l,point:Vr.clone(),object:i}}function Gr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Br),i.getVertexPosition(c,Or),i.getVertexPosition(l,zr);let h=wf(i,t,e,n,Br,Or,zr,Pl);if(h){let f=new V;ni.getBarycoord(Pl,Br,Or,zr,f),s&&(h.uv=ni.getInterpolatedAttribute(s,a,c,l,f,new Tt)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,c,l,f,new Tt)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,c,l,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new V,materialIndex:0};ni.getNormal(Br,Or,zr,p.normal),h.face=p,h.barycoord=f}return h}var Tn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function _(v,m,u,S,g,x,b,y,w,R,M){let T=x/w,I=b/R,G=x/2,F=b/2,k=y/2,D=w+1,U=R+1,Z=0,L=0,Q=new V;for(let at=0;at<U;at++){let lt=at*I-F;for(let _t=0;_t<D;_t++){let Vt=_t*T-G;Q[v]=Vt*S,Q[m]=lt*g,Q[u]=k,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[u]=y>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(_t/w),f.push(1-at/R),Z+=1}}for(let at=0;at<R;at++)for(let lt=0;lt<w;lt++){let _t=p+lt+D*at,Vt=p+lt+D*(at+1),qt=p+(lt+1)+D*(at+1),Ct=p+(lt+1)+D*at;c.push(_t,Vt,Ct),c.push(Vt,qt,Ct),L+=6}a.addGroup(d,L,M),d+=L,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Tf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Fh={clone:Ni,merge:Ge},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$s=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new V,Dl=new Tt,Ll=new Tt,Ae=class extends $s{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wi*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ll),e.subVectors(Ll,Dl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Os*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ji=-90,Qi=1,ro=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ae(ji,Qi,t,e);s.layers=this.layers,this.add(s);let r=new Ae(ji,Qi,t,e);r.layers=this.layers,this.add(r);let o=new Ae(ji,Qi,t,e);o.layers=this.layers,this.add(o);let a=new Ae(ji,Qi,t,e);a.layers=this.layers,this.add(a);let c=new Ae(ji,Qi,t,e);c.layers=this.layers,this.add(c);let l=new Ae(ji,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ks=class extends me{constructor(t=[],e=Li,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oo=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ks(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Xn});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=vn),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oe=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cf={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),u=this._getHandJoint(l,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,_=.005;l.inputState.pinching&&p>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},js=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ti=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ao=class extends me{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Je,h=Je,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ts=new ne,Ul=new ne,Hr=[],Nl=new wn,Rf=new ne,Ls=new Kt,Us=new Vn,Mn=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Nl.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(Nl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Us.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),Ul.multiplyMatrices(n,ts),Ls.matrixWorld=Ul,Ls.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){let c=Hr[o];c.instanceId=r,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(s*this.count),s,this.count,Wo,bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sc=new V,If=new V,Pf=new $t,cn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sc.subVectors(n,e).cross(If.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new Vn,Df=new Tt(.5,.5),Wr=new V,us=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],_=r[8],v=r[9],m=r[10],u=r[11],S=r[12],g=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,u-_,b-S).normalize(),s[1].setComponents(l+o,d+h,u+_,b+S).normalize(),s[2].setComponents(l+a,d+f,u+v,b+g).normalize(),s[3].setComponents(l-a,d-f,u-v,b-g).normalize(),n)s[4].setComponents(c,p,m,x).normalize(),s[5].setComponents(l-c,d-p,u-m,b-x).normalize();else if(s[4].setComponents(l-c,d-p,u-m,b-x).normalize(),e===xn)s[5].setComponents(l+c,d+p,u+m,b+x).normalize();else if(e===Ws)s[5].setComponents(c,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);let e=Df.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fs=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},co=new V,lo=new V,Fl=new ne,Ns=new qs,Xr=new Vn,rc=new V,Bl=new V,ho=class extends Te{constructor(t=new xe,e=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)co.fromBufferAttribute(e,s-1),lo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=co.distanceTo(lo);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Fl.copy(s).invert(),Ns.copy(t.ray).applyMatrix4(Fl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=d,m=_-1;v<m;v+=l){let u=h.getX(v),S=h.getX(v+1),g=qr(this,t,Ns,c,u,S,v);g&&e.push(g)}if(this.isLineLoop){let v=h.getX(_-1),m=h.getX(d),u=qr(this,t,Ns,c,v,m,_-1);u&&e.push(u)}}else{let d=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let v=d,m=_-1;v<m;v+=l){let u=qr(this,t,Ns,c,v,v+1,v);u&&e.push(u)}if(this.isLineLoop){let v=qr(this,t,Ns,c,_-1,d,_-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(co.fromBufferAttribute(a,s),lo.fromBufferAttribute(a,r),e.distanceSqToSegment(co,lo,rc,Bl)>n)return;rc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(rc);if(!(l<t.near||l>t.far))return{distance:l,point:Bl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ol=new V,zl=new V,Qs=class extends ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ol.fromBufferAttribute(e,s),zl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ol.distanceTo(zl);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hn=class extends me{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class extends me{constructor(t,e,n=An,s,r,o,a=Je,c=Je,l,h=rs,f=1){if(h!==rs&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tr=class extends me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var er=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new V,h=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nr=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],_=0,v=[],m=n/2,u=0;S(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(d,2));function S(){let x=new V,b=new V,y=0,w=(e-t)/n;for(let R=0;R<=r;R++){let M=[],T=R/r,I=T*(e-t)+t;for(let G=0;G<=s;G++){let F=G/s,k=F*c+a,D=Math.sin(k),U=Math.cos(k);b.x=I*D,b.y=-T*n+m,b.z=I*U,f.push(b.x,b.y,b.z),x.set(D,w,U).normalize(),p.push(x.x,x.y,x.z),d.push(F,1-T),M.push(_++)}v.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let T=v[M][R],I=v[M+1][R],G=v[M+1][R+1],F=v[M][R+1];(t>0||M!==0)&&(h.push(T,I,F),y+=3),(e>0||M!==r-1)&&(h.push(I,G,F),y+=3)}l.addGroup(u,y,0),u+=y}function g(x){let b=_,y=new Tt,w=new V,R=0,M=x===!0?t:e,T=x===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,m*T,0),p.push(0,T,0),d.push(.5,.5),_++;let I=_;for(let G=0;G<=s;G++){let k=G/s*c+a,D=Math.cos(k),U=Math.sin(k);w.x=M*U,w.y=m*T,w.z=M*D,f.push(w.x,w.y,w.z),p.push(0,T,0),y.x=D*.5+.5,y.y=U*.5*T+.5,d.push(y.x,y.y),_++}for(let G=0;G<s;G++){let F=b+G,k=I+G;x===!0?h.push(k,k+1,F):h.push(k+1,k,F),R+=3}l.addGroup(u,R,x===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Tt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new ne;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ir=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uo=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yr=new V,oc=new Hc,ac=new Hc,cc=new Hc,Wn=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),oc.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,_,v,m),ac.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,_,v,m),cc.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),ac.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),cc.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(oc.calc(c),ac.calc(c),cc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Lf(i,t){let e=1-i;return e*e*t}function Uf(i,t){return 2*(1-i)*i*t}function Nf(i,t){return i*i*t}function ks(i,t,e,n){return Lf(i,t)+Uf(i,e)+Nf(i,n)}function Ff(i,t){let e=1-i;return e*e*e*t}function Bf(i,t){let e=1-i;return 3*e*e*i*t}function Of(i,t){return 3*(1-i)*i*i*t}function zf(i,t){return i*i*i*t}function Vs(i,t,e,n,s){return Ff(i,t)+Bf(i,e)+Of(i,n)+zf(i,s)}var fo=class extends ln{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,s.x,r.x,o.x,a.x),Vs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends ln{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,s.x,r.x,o.x,a.x),Vs(t,s.y,r.y,o.y,a.y),Vs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends ln{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends ln{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends ln{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends ln{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y),ks(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(kl(a,c.x,l.x,h.x,f.x),kl(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},kf=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:Wn,CubicBezierCurve:fo,CubicBezierCurve3:po,EllipseCurve:ir,LineCurve:mo,LineCurve3:go,QuadraticBezierCurve:xo,QuadraticBezierCurve3:sr,SplineCurve:_o});function Vf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=qf(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let d=i[p],_=i[p+1];d<a&&(a=d),_<c&&(c=_),d>h&&(h=d),_>f&&(f=_)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return rr(r,o,e,a,c,l,0),o}function Bh(i,t,e,n,s){let r;if(s===id(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Vl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Vl(o/n|0,i[o],i[o+1],r);return r&&ds(r,r.next)&&(ar(r),r=r.next),r}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ds(e,e.next)||we(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Kf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Hf(i,n,s,r):Gf(i)){t.push(c.i,i.i,l.i),ar(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wf(Ai(i),t),rr(i,t,e,n,s,r,2)):o===2&&Xf(i,t,e,n,s,r):rr(Ai(i),t,e,n,s,r,1);break}}}function Gf(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=p&&_.y>=f&&_.y<=d&&Bs(s,a,r,c,o,l,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Hf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),_=Math.min(h,f,p),v=Math.max(a,c,l),m=Math.max(h,f,p),u=gc(d,_,t,e,n),S=gc(v,m,t,e,n),g=i.prevZ,x=i.nextZ;for(;g&&g.z>=u&&x&&x.z<=S;){if(g.x>=d&&g.x<=v&&g.y>=_&&g.y<=m&&g!==s&&g!==o&&Bs(a,h,c,f,l,p,g.x,g.y)&&we(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=d&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&Bs(a,h,c,f,l,p,x.x,x.y)&&we(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=u;){if(g.x>=d&&g.x<=v&&g.y>=_&&g.y<=m&&g!==s&&g!==o&&Bs(a,h,c,f,l,p,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&Bs(a,h,c,f,l,p,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ds(n,s)&&zh(n,e,e.next,s)&&or(n,s)&&or(s,n)&&(t.push(n.i,e.i,s.i),ar(e),ar(e.next),e=i=s),e=e.next}while(e!==i);return Ai(e)}function Xf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&td(o,a)){let c=kh(o,a);o=Ai(o,o.next),c=Ai(c,c.next),rr(o,t,e,n,s,r,0),rr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Bh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Qf(l))}s.sort(Yf);for(let r=0;r<s.length;r++)e=Zf(s[r],e);return e}function Yf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zf(i,t){let e=Jf(i,t);if(!e)return t;let n=kh(e,i);return Ai(n,n.next),Ai(e,e.next)}function Jf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ds(i,e))return e;do{if(ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Oh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);or(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&$f(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function $f(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Kf(i,t,e,n){let s=i;do s.z===0&&(s.z=gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jf(s)}function jf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Oh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Bs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Oh(i,t,e,n,s,r,o,a)}function td(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ed(i,t)&&(or(i,t)&&or(t,i)&&nd(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||ds(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ds(i,t){return i.x===t.x&&i.y===t.y}function zh(i,t,e,n){let s=Jr(we(i,t,e)),r=Jr(we(i,t,n)),o=Jr(we(e,n,i)),a=Jr(we(e,n,t));return!!(s!==r&&o!==a||s===0&&Zr(i,e,t)||r===0&&Zr(i,n,t)||o===0&&Zr(e,i,n)||a===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jr(i){return i>0?1:i<0?-1:0}function ed(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function or(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function nd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kh(i,t){let e=xc(i.i,i.x,i.y),n=xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vl(i,t,e,n){let s=xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function id(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _c=class{static triangulate(t,e,n=2){return Vf(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gl(t),Hl(n,t);let o=t.length;e.forEach(Gl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Hl(n,e[c]);let a=_c.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ci=class i extends xe{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new V,p=new Tt,d=new V,_=new V,v=new V,m=0,u=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,d.x=u*1,d.y=-m,d.z=u*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,d.x=u*1,d.y=-m,d.z=u*0,_.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(_)}for(let S=0;S<=e;S++){let g=n+S*h*s,x=Math.sin(g),b=Math.cos(g);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*x,f.y=t[y].y,f.z=t[y].x*b,o.push(f.x,f.y,f.z),p.x=S/e,p.y=y/(t.length-1),a.push(p.x,p.y);let w=c[3*y+0]*x,R=c[3*y+1],M=c[3*y+0]*b;l.push(w,R,M)}}for(let S=0;S<e;S++)for(let g=0;g<t.length-1;g++){let x=g+S*t.length,b=x,y=x+t.length,w=x+t.length+1,R=x+1;r.push(b,y,R),r.push(w,R,y)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _e=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,d=[],_=[],v=[],m=[];for(let u=0;u<h;u++){let S=u*p-o;for(let g=0;g<l;g++){let x=g*f-r;_.push(x,-S,0),v.push(0,0,1),m.push(g/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<a;S++){let g=S+l*u,x=S+l*(u+1),b=S+1+l*(u+1),y=S+1+l*u;d.push(g,x,y),d.push(x,b,y)}this.setIndex(d),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sn=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new V,p=new V,d=[],_=[],v=[],m=[];for(let u=0;u<=n;u++){let S=[],g=u/n,x=0;u===0&&o===0?x=.5/e:u===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let y=b/e;f.x=-t*Math.cos(s+y*r)*Math.sin(o+g*a),f.y=t*Math.cos(o+g*a),f.z=t*Math.sin(s+y*r)*Math.sin(o+g*a),_.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(y+x,1-g),S.push(l++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let g=h[u][S+1],x=h[u][S],b=h[u+1][S],y=h[u+1][S+1];(u!==0||o>0)&&d.push(g,x,y),(u!==n-1||c<Math.PI)&&d.push(x,b,y)}this.setIndex(d),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ri=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,f=new V,p=new V;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let v=_/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let v=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,u=(s+1)*(d-1)+_,S=(s+1)*d+_;o.push(v,m,S),o.push(m,u,S)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ri=class i extends xe{constructor(t=new sr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new Tt,h=new V,f=[],p=[],d=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(d,2));function v(){for(let g=0;g<e;g++)m(g);m(r===!1?e:0),S(),u()}function m(g){h=t.getPointAt(g/e,h);let x=o.normals[g],b=o.binormals[g];for(let y=0;y<=s;y++){let w=y/s*Math.PI*2,R=Math.sin(w),M=-Math.cos(w);c.x=M*x.x+R*b.x,c.y=M*x.y+R*b.y,c.z=M*x.z+R*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let g=1;g<=e;g++)for(let x=1;x<=s;x++){let b=(s+1)*(g-1)+(x-1),y=(s+1)*g+(x-1),w=(s+1)*g+x,R=(s+1)*(g-1)+x;_.push(b,y,R),_.push(y,w,R)}}function S(){for(let g=0;g<=e;g++)for(let x=0;x<=s;x++)l.x=g/e,l.y=x/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new kf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var jt=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vo=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=t,a=2*e-n;break;case dc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fc:o=t,c=2*n-e;break;case dc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),v=_*_,m=v*_,u=-p*m+2*p*v-p*_,S=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*_+1,g=(-1-d)*m+(1.5+d)*v+.5*_,x=d*m-d*v;for(let b=0;b!==a;++b)r[b]=u*o[h+b]+S*o[l+b]+g*o[c+b]+x*o[f+b];return r}},So=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},bo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,p=f-n,d=f+n;for(let _=0;_!==n;++_){let v=e[f+_];if(v!==e[p+_]||v!==e[d+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=eo;var oi=class extends sn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Gs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="color";var To=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};To.prototype.ValueTypeName="number";var Eo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},cr=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends sn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Gs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="vector";var jr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Co=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],_=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vh=new Co,ms=class{constructor(t){this.manager=t!==void 0?t:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var es=new WeakMap,Ro=class extends ms{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=jr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=es.get(o);f===void 0&&(f=[],es.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=os("img");function c(){h(),e&&e(this);let f=es.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}es.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),jr.remove(`image:${t}`);let p=es.get(this)||[];for(let d=0;d<p.length;d++){let _=p[d];_.onError&&_.onError(f)}es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jr.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var lr=class extends ms{constructor(t){super(t)}load(t,e,n,s){let r=new me,o=new Ro(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Pi=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},hr=class extends Pi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lc=new ne,Wl=new V,Xl=new V,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=class extends ur{constructor(){super(new Ae(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=wi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},fr=class extends Pi{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ql=new ne,Fs=new V,hc=new V,yc=class extends ur{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),hc.copy(n.position),hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hc),n.updateMatrixWorld(),s.makeTranslation(-Fs.x,-Fs.y,-Fs.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,n.coordinateSystem,n.reversedDepth)}},ci=class extends Pi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Di=class extends $s{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mc=class extends ur{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends Pi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Io=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wc="\\[\\]\\.:\\/",rd=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",od="[^"+Wc.replace("\\.","")+"]",ad=/((?:WC+[\/:])*)/.source.replace("WC",Xc),cd=/(WCOD+)?/.source.replace("WCOD",od),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),ud=new RegExp("^"+ad+cd+ld+hd+"$"),fd=["material","materials","bones","map"],Sc=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rd,"")}static parseTrackName(t){let e=ud.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Sc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);function qc(i,t,e,n){let s=dd(n);switch(e){case Uc:return i*t;case Wo:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case Nc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Yo:return i*t*4/s.components*s.byteLength;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case ga:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _a:case va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dd(i){switch(i){case Ye:case Ic:return{byteLength:1,components:1};case gs:case Pc:case Cn:return{byteLength:2,components:1};case Go:case Ho:return{byteLength:2,components:4};case An:case Vo:case bn:return{byteLength:4,components:1};case Dc:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,_)=>d.start-_.start);let p=0;for(let d=1;d<f.length;d++){let _=f[p],v=f[d];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,f[p]=v)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){let v=f[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,vp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,V0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G0=`#define PHONG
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
}`,H0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Md,alphahash_pars_fragment:Sd,alphamap_fragment:bd,alphamap_pars_fragment:wd,alphatest_fragment:Td,alphatest_pars_fragment:Ed,aomap_fragment:Ad,aomap_pars_fragment:Cd,batching_pars_vertex:Rd,batching_vertex:Id,begin_vertex:Pd,beginnormal_vertex:Dd,bsdfs:Ld,iridescence_fragment:Ud,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Vd,color_pars_vertex:Gd,color_vertex:Hd,common:Wd,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Zd,emissivemap_fragment:Jd,emissivemap_pars_fragment:$d,colorspace_fragment:Kd,colorspace_pars_fragment:jd,envmap_fragment:Qd,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:dp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:cp,lightmap_pars_fragment:lp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:fp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:vp,lights_fragment_begin:yp,lights_fragment_maps:Mp,lights_fragment_end:Sp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ep,map_fragment:Ap,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Lp,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Bp,normal_fragment_begin:Op,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Vp,normal_vertex:Gp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:a0,skinning_vertex:c0,skinnormal_vertex:l0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:_0,worldpos_vertex:v0,background_vert:y0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:b0,cube_vert:w0,cube_frag:T0,depth_vert:E0,depth_frag:A0,distanceRGBA_vert:C0,distanceRGBA_frag:R0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:D0,linedashed_frag:L0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:F0,meshlambert_frag:B0,meshmatcap_vert:O0,meshmatcap_frag:z0,meshnormal_vert:k0,meshnormal_frag:V0,meshphong_vert:G0,meshphong_frag:H0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:Z0,points_frag:J0,shadow_vert:$0,shadow_frag:K0,sprite_vert:j0,sprite_frag:Q0},vt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Rn={basic:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ge([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ge([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ge([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ge([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ge([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ge([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ge([vt.common,vt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ge([vt.lights,vt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Rn.physical={uniforms:Ge([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Sa={r:0,b:0,g:0},Fi=new nn,tm=new ne;function em(i,t,e,n,s,r,o){let a=new Jt(0),c=r===!0?0:1,l,h,f=null,p=0,d=null;function _(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?e:t).get(x)),x}function v(g){let x=!1,b=_(g);b===null?u(a,c):b&&b.isColor&&(u(b,1),x=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(g,x){let b=_(x);b&&(b.isCubeTexture||b.mapping===pr)?(h===void 0&&(h=new Kt(new Tn(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Ni(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(x.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(Fi)),h.material.toneMapped=ie.getTransfer(b.colorSpace)!==ue,(f!==b||p!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,d=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Kt(new _e(2,2),new Ie({name:"BackgroundMaterial",uniforms:Ni(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ie.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,d=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function u(g,x){g.getRGB(Sa,Gc(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),c=x,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,u(a,c)},render:v,addToRenderList:m,dispose:S}}function nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(T,I,G,F,k){let D=!1,U=f(F,G,I);r!==U&&(r=U,l(r.object)),D=d(T,F,G,k),D&&_(T,F,G,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(T,I,G,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,I,G){let F=G.wireframe===!0,k=n[T.id];k===void 0&&(k={},n[T.id]=k);let D=k[I.id];D===void 0&&(D={},k[I.id]=D);let U=D[F];return U===void 0&&(U=p(c()),D[F]=U),U}function p(T){let I=[],G=[],F=[];for(let k=0;k<e;k++)I[k]=0,G[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:F,object:T,attributes:{},index:null}}function d(T,I,G,F){let k=r.attributes,D=I.attributes,U=0,Z=G.getAttributes();for(let L in Z)if(Z[L].location>=0){let at=k[L],lt=D[L];if(lt===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(lt=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(lt=T.instanceColor)),at===void 0||at.attribute!==lt||lt&&at.data!==lt.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function _(T,I,G,F){let k={},D=I.attributes,U=0,Z=G.getAttributes();for(let L in Z)if(Z[L].location>=0){let at=D[L];at===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(at=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(at=T.instanceColor));let lt={};lt.attribute=at,at&&at.data&&(lt.data=at.data),k[L]=lt,U++}r.attributes=k,r.attributesNum=U,r.index=F}function v(){let T=r.newAttributes;for(let I=0,G=T.length;I<G;I++)T[I]=0}function m(T){u(T,0)}function u(T,I){let G=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;G[T]=1,F[T]===0&&(i.enableVertexAttribArray(T),F[T]=1),k[T]!==I&&(i.vertexAttribDivisor(T,I),k[T]=I)}function S(){let T=r.newAttributes,I=r.enabledAttributes;for(let G=0,F=I.length;G<F;G++)I[G]!==T[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function g(T,I,G,F,k,D,U){U===!0?i.vertexAttribIPointer(T,I,G,k,D):i.vertexAttribPointer(T,I,G,F,k,D)}function x(T,I,G,F){v();let k=F.attributes,D=G.getAttributes(),U=I.defaultAttributeValues;for(let Z in D){let L=D[Z];if(L.location>=0){let Q=k[Z];if(Q===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let at=Q.normalized,lt=Q.itemSize,_t=t.get(Q);if(_t===void 0)continue;let Vt=_t.buffer,qt=_t.type,Ct=_t.bytesPerElement,K=qt===i.INT||qt===i.UNSIGNED_INT||Q.gpuType===Vo;if(Q.isInterleavedBufferAttribute){let H=Q.data,nt=H.stride,it=Q.offset;if(H.isInstancedInterleavedBuffer){for(let ht=0;ht<L.locationSize;ht++)u(L.location+ht,H.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ht=0;ht<L.locationSize;ht++)m(L.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let ht=0;ht<L.locationSize;ht++)g(L.location+ht,lt/L.locationSize,qt,at,nt*Ct,(it+lt/L.locationSize*ht)*Ct,K)}else{if(Q.isInstancedBufferAttribute){for(let H=0;H<L.locationSize;H++)u(L.location+H,Q.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let H=0;H<L.locationSize;H++)m(L.location+H);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let H=0;H<L.locationSize;H++)g(L.location+H,lt/L.locationSize,qt,at,lt*Ct,lt/L.locationSize*H*Ct,K)}}else if(U!==void 0){let at=U[Z];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(L.location,at);break;case 3:i.vertexAttrib3fv(L.location,at);break;case 4:i.vertexAttrib4fv(L.location,at);break;default:i.vertexAttrib1fv(L.location,at)}}}}S()}function b(){R();for(let T in n){let I=n[T];for(let G in I){let F=I[G];for(let k in F)h(F[k].object),delete F[k];delete I[G]}delete n[T]}}function y(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let G in I){let F=I[G];for(let k in F)h(F[k].object),delete F[k];delete I[G]}delete n[T.id]}function w(T){for(let I in n){let G=n[I];if(G[T.id]===void 0)continue;let F=G[T.id];for(let k in F)h(F[k].object),delete F[k];delete G[T.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function im(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let _=0;_<f;_++)d+=h[_];e.update(d,n,1)}function c(l,h,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],h[_],p[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let _=0;for(let v=0;v<f;v++)_+=h[v]*p[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==hn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ye&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==bn&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:S,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:b,maxSamples:y}}function rm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let _=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,g=S*4,x=u.clippingState||null;c.value=x,x=h(_,p,g,d);for(let b=0;b!==g;++b)x[b]=e[b];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,_){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,_!==!0||m===null){let u=d+v*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<u)&&(m=new Float32Array(u));for(let g=0,x=d;g!==v;++g,x+=4)o.copy(f[g]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function om(i){let t=new WeakMap;function e(o,a){return a===li?o.mapping=Li:a===zo&&(o.mapping=Ui),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===li||a===zo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oo(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ms=4,Gh=[.125,.215,.35,.446,.526,.582],zi=20,Yc=new Di,Hh=new Jt,Zc=null,Jc=0,$c=0,Kc=!1,Oi=(1+Math.sqrt(5))/2,ys=1/Oi,Wh=[new V(-Oi,ys,0),new V(Oi,ys,0),new V(-ys,0,Oi),new V(ys,0,Oi),new V(0,Oi,-ys),new V(0,Oi,ys),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],am=new V,Ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=am}=r;Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Jc,$c),this._renderer.xr.enabled=Kc,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Ui?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Cn,format:hn,colorSpace:bi,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cm(r)),this._blurMaterial=lm(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,s,r){let c=new Ae(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Hh),f.toneMapping=qn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new ge({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new Kt(new Tn,v),u=!1,S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,u=!0):(v.color.copy(Hh),u=!0);for(let g=0;g<6;g++){let x=g%3;x===0?(c.up.set(0,l[g],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[g],r.y,r.z)):x===1?(c.up.set(0,0,l[g]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[g],r.z)):(c.up.set(0,l[g],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[g]));let b=this._cubeSize;ba(s,x*b,g>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Li||t.mapping===Ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ba(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Yc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Kt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zi-1),v=r/_,m=isFinite(r)?1+Math.floor(h*v):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);let u=[],S=0;for(let w=0;w<zi;++w){let R=w/v,M=Math.exp(-R*R/2);u.push(M),w===0?S+=M:w<m&&(S+=2*M)}for(let w=0;w<u.length;w++)u[w]=u[w]/S;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:g}=this;p.dTheta.value=_,p.mipInt.value=g-n;let x=this._sizeLods[s],b=3*x*(s>g-Ms?s-g+Ms:0),y=4*(this._cubeSize-x);ba(e,b,y,3*x,2*x),c.setRenderTarget(e),c.render(f,Yc)}};function cm(i){let t=[],e=[],n=[],s=i,r=i-Ms+1+Gh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ms?c=Gh[o-i+Ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,_=6,v=3,m=2,u=1,S=new Float32Array(v*_*d),g=new Float32Array(m*_*d),x=new Float32Array(u*_*d);for(let y=0;y<d;y++){let w=y%3*2/3-1,R=y>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];S.set(M,v*_*y),g.set(p,m*_*y);let T=[y,y,y,y,y,y];x.set(T,u*_*y)}let b=new xe;b.setAttribute("position",new Ne(S,v)),b.setAttribute("uv",new Ne(g,m)),b.setAttribute("faceIndex",new Ne(x,u)),t.push(b),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){let n=new Fe(i,t,e);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lm(i,t,e){let n=new Float32Array(zi),s=new V(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function qh(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Yh(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===li||c===zo,h=c===Li||c===Ui;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ta(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ta(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function um(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,_=f.attributes.position,v=0;if(d!==null){let S=d.array;v=d.version;for(let g=0,x=S.length;g<x;g+=3){let b=S[g+0],y=S[g+1],w=S[g+2];p.push(b,y,y,w,w,b)}}else if(_!==void 0){let S=_.array;v=_.version;for(let g=0,x=S.length/3-1;g<x;g+=3){let b=g+0,y=g+1,w=g+2;p.push(b,y,y,w,w,b)}}else return;let m=new(Vc(p)?Js:Zs)(p,1);m.version=v;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function dm(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function l(p,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,p*o,_),e.update(d,n,_))}function h(p,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,_);let m=0;for(let u=0;u<_;u++)m+=d[u];e.update(m,n,1)}function f(p,d,_,v){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,_);let u=0;for(let S=0;S<_;S++)u+=d[S]*v[S];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){let n=new WeakMap,s=new re;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],g=0;d===!0&&(g=1),_===!0&&(g=2),v===!0&&(g=3);let x=a.attributes.position.count*g,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*b*4*f),w=new Xs(y,x,b,f);w.type=bn,w.needsUpdate=!0;let R=g*4;for(let T=0;T<f;T++){let I=m[T],G=u[T],F=S[T],k=x*b*4*T;for(let D=0;D<I.count;D++){let U=D*R;d===!0&&(s.fromBufferAttribute(I,D),y[k+U+0]=s.x,y[k+U+1]=s.y,y[k+U+2]=s.z,y[k+U+3]=0),_===!0&&(s.fromBufferAttribute(G,D),y[k+U+4]=s.x,y[k+U+5]=s.y,y[k+U+6]=s.z,y[k+U+7]=0),v===!0&&(s.fromBufferAttribute(F,D),y[k+U+8]=s.x,y[k+U+9]=s.y,y[k+U+10]=s.z,y[k+U+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:w,size:new Tt(x,b)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function gm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var fu=new me,Zh=new Ei(1,1),du=new Xs,pu=new so,mu=new Ks,Jh=[],$h=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Aa(i,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Le(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Le(e,n)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),Le(e,n)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Oc,r=Zh):r=fu,e.setTexture2D(t||r,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pu,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mu,s)}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||du,s)}function Fm(i){switch(i){case 5126:return xm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return Am;case 5125:return Cm;case 36294:return Rm;case 36295:return Im;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}function Bm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function zm(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gm(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hm(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wm(i,t){i.uniform1iv(this.addr,t)}function Xm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Ym(i,t){i.uniform4iv(this.addr,t)}function Zm(i,t){i.uniform1uiv(this.addr,t)}function Jm(i,t){i.uniform2uiv(this.addr,t)}function $m(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function jm(i,t,e){let n=this.cache,s=t.length,r=Aa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fu,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=Aa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pu,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Aa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mu,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=Aa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||du,r[o])}function ng(i){switch(i){case 5126:return Bm;case 35664:return Om;case 35665:return zm;case 35666:return km;case 35674:return Vm;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return Jm;case 36295:return $m;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}},tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),o=jc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tu(e,l===void 0?new Qc(a,i,t):new tl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new el(a),tu(e,f)),e=f}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sg=37297,rg=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nu=new $t;function ag(i){ie._getMatrix(nu,ie.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+og(i.getShaderSource(t),a)}else return r}function cg(i,t){let e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case mh:e="Linear";break;case gh:e="Reinhard";break;case xh:e="Cineon";break;case _h:e="ACESFilmic";break;case yh:e="AgX";break;case Mh:e="Neutral";break;case vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wa=new V;function hg(){ie.getLuminanceCoefficients(wa);let i=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yr(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(pg,gg)}var mg=new Map;function gg(i,t){let e=Qt[t];if(e===void 0){let n=mg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(xg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Po?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function yg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ui:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ui&&(t="ENVMAP_MODE_REFRACTION"),t}function Sg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case dh:t="ENVMAP_BLENDING_MIX";break;case ph:t="ENVMAP_BLENDING_ADD";break}return t}function bg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vg(e),l=yg(e),h=Mg(e),f=Sg(e),p=bg(e),d=ug(e),_=fg(r),v=s.createProgram(),m,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(yr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(yr).join(`
`),u.length>0&&(u+=`
`)):(m=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),u=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==qn?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=nl(o),o=su(o,e),o=ru(o,e),a=nl(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let g=S+m+o,x=S+u+a,b=eu(s,s.VERTEX_SHADER,g),y=eu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,b),s.attachShader(v,y),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(y)||"",D=G.trim(),U=F.trim(),Z=k.trim(),L=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,y);else{let at=iu(s,b,"vertex"),lt=iu(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+at+`
`+lt)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||Z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:L,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:Z,prefix:u}})}s.deleteShader(b),s.deleteShader(y),R=new Ss(s,v),M=dg(s,v)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,sg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=y,this}var Tg=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sl(t),e.set(t,n)),n}},sl=class{constructor(t){this.id=Tg++,this.code=t,this.usedTimes=0}};function Eg(i,t,e,n,s,r,o){let a=new Ys,c=new il,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,T,I,G,F){let k=G.fog,D=F.geometry,U=M.isMeshStandardMaterial?G.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),L=Z&&Z.mapping===pr?Z.image.height:null,Q=_[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let at=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,lt=at!==void 0?at.length:0,_t=0;D.morphAttributes.position!==void 0&&(_t=1),D.morphAttributes.normal!==void 0&&(_t=2),D.morphAttributes.color!==void 0&&(_t=3);let Vt,qt,Ct,K;if(Q){let ut=Rn[Q];Vt=ut.vertexShader,qt=ut.fragmentShader}else Vt=M.vertexShader,qt=M.fragmentShader,c.update(M),Ct=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);let H=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),it=F.isInstancedMesh===!0,ht=F.isBatchedMesh===!0,Mt=!!M.map,Gt=!!M.matcap,z=!!Z,St=!!M.aoMap,Ft=!!M.lightMap,Ut=!!M.bumpMap,Et=!!M.normalMap,le=!!M.displacementMap,Rt=!!M.emissiveMap,Lt=!!M.metalnessMap,Wt=!!M.roughnessMap,ae=M.anisotropy>0,N=M.clearcoat>0,A=M.dispersion>0,E=M.iridescence>0,P=M.sheen>0,B=M.transmission>0,O=ae&&!!M.anisotropyMap,Y=N&&!!M.clearcoatMap,J=N&&!!M.clearcoatNormalMap,ot=N&&!!M.clearcoatRoughnessMap,ct=E&&!!M.iridescenceMap,tt=E&&!!M.iridescenceThicknessMap,et=P&&!!M.sheenColorMap,bt=P&&!!M.sheenRoughnessMap,xt=!!M.specularMap,gt=!!M.specularColorMap,Bt=!!M.specularIntensityMap,W=B&&!!M.transmissionMap,dt=B&&!!M.thicknessMap,pt=!!M.gradientMap,At=!!M.alphaMap,ft=M.alphaTest>0,st=!!M.alphaHash,Pt=!!M.extensions,Xt=qn;M.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let rt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Vt,fragmentShader:qt,defines:M.defines,customVertexShaderID:Ct,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ht,batchingColor:ht&&F._colorsTexture!==null,instancing:it,instancingColor:it&&F.instanceColor!==null,instancingMorph:it&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:bi,alphaToCoverage:!!M.alphaToCoverage,map:Mt,matcap:Gt,envMap:z,envMapMode:z&&Z.mapping,envMapCubeUVHeight:L,aoMap:St,lightMap:Ft,bumpMap:Ut,normalMap:Et,displacementMap:p&&le,emissiveMap:Rt,normalMapObjectSpace:Et&&M.normalMapType===Th,normalMapTangentSpace:Et&&M.normalMapType===Bc,metalnessMap:Lt,roughnessMap:Wt,anisotropy:ae,anisotropyMap:O,clearcoat:N,clearcoatMap:Y,clearcoatNormalMap:J,clearcoatRoughnessMap:ot,dispersion:A,iridescence:E,iridescenceMap:ct,iridescenceThicknessMap:tt,sheen:P,sheenColorMap:et,sheenRoughnessMap:bt,specularMap:xt,specularColorMap:gt,specularIntensityMap:Bt,transmission:B,transmissionMap:W,thicknessMap:dt,gradientMap:pt,opaque:M.transparent===!1&&M.blending===yi&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:ft,alphaHash:st,combine:M.combine,mapUv:Mt&&v(M.map.channel),aoMapUv:St&&v(M.aoMap.channel),lightMapUv:Ft&&v(M.lightMap.channel),bumpMapUv:Ut&&v(M.bumpMap.channel),normalMapUv:Et&&v(M.normalMap.channel),displacementMapUv:le&&v(M.displacementMap.channel),emissiveMapUv:Rt&&v(M.emissiveMap.channel),metalnessMapUv:Lt&&v(M.metalnessMap.channel),roughnessMapUv:Wt&&v(M.roughnessMap.channel),anisotropyMapUv:O&&v(M.anisotropyMap.channel),clearcoatMapUv:Y&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:J&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:et&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(M.sheenRoughnessMap.channel),specularMapUv:xt&&v(M.specularMap.channel),specularColorMapUv:gt&&v(M.specularColorMap.channel),specularIntensityMapUv:Bt&&v(M.specularIntensityMap.channel),transmissionMapUv:W&&v(M.transmissionMap.channel),thicknessMapUv:dt&&v(M.thicknessMap.channel),alphaMapUv:At&&v(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Et||ae),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Mt||At),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:_t,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Rt&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ve,flipSided:M.side===Be,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&M.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function u(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)T.push(I),T.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(T,M),g(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function S(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function g(M,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let T=_[M.type],I;if(T){let G=Rn[T];I=Fh.clone(G.uniforms)}else I=M.uniforms;return I}function b(M,T){let I;for(let G=0,F=h.length;G<F;G++){let k=h[G];if(k.cacheKey===T){I=k,++I.usedTimes;break}}return I===void 0&&(I=new wg(i,T,M,r),h.push(I)),I}function y(M){if(--M.usedTimes===0){let T=h.indexOf(M);h[T]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:R}}function Ag(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,d,_,v,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:_,renderOrder:f.renderOrder,z:v,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=v,u.group=m),t++,u}function a(f,p,d,_,v,m){let u=o(f,p,d,_,v,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,_,v,m){let u=o(f,p,d,_,v,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||Cg),n.length>1&&n.sort(p||cu),s.length>1&&s.sort(p||cu)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lu,i.set(n,[o])):s>=r.length?(o=new lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Jt};break;case"SpotLight":e={position:new V,direction:new V,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ug(i){let t=new Ig,e=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new ne,o=new ne;function a(l){let h=0,f=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,_=0,v=0,m=0,u=0,S=0,g=0,x=0,b=0,y=0,w=0;l.sort(Lg);for(let M=0,T=l.length;M<T;M++){let I=l[M],G=I.color,F=I.intensity,k=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=G.r*F,f+=G.g*F,p+=G.b*F;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],F);w++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,L=e.get(I);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=U,d++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(G).multiplyScalar(F),U.distance=k,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[v]=U;let Z=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[v]=Z.matrix,I.castShadow){let L=e.get(I);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,n.spotShadow[v]=L,n.spotShadowMap[v]=D,x++}v++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(G).multiplyScalar(F),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=U,m++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let Z=I.shadow,L=e.get(I);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,L.shadowCameraNear=Z.camera.near,L.shadowCameraFar=Z.camera.far,n.pointShadow[_]=L,n.pointShadowMap[_]=D,n.pointShadowMatrix[_]=I.shadow.matrix,g++}n.point[_]=U,_++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(F),U.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[u]=U,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==d||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==S||R.numPointShadows!==g||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+b-y,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,R.directionalLength=d,R.pointLength=_,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=S,R.numPointShadows=g,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=w,n.version=Dg++)}function c(l,h){let f=0,p=0,d=0,_=0,v=0,m=h.matrixWorldInverse;for(let u=0,S=l.length;u<S;u++){let g=l[u];if(g.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(g.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(g.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(g.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),p++}else if(g.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function hu(i){let t=new Ug(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ng(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Og(i,t,e){let n=new us,s=new Tt,r=new Tt,o=new re,a=new vo({depthPacking:wh}),c=new yo,l={},h=e.maxTextureSize,f={[_n]:Be,[Be]:_n,[ve]:ve},p=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Fg,fragmentShader:Bg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let _=new xe;_.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let u=this.type;this.render=function(y,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Xn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let F=u!==En&&this.type===En,k=u===En&&this.type!==En;for(let D=0,U=y.length;D<U;D++){let Z=y[D],L=Z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Q=L.getFrameExtents();if(s.multiply(Q),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,L.mapSize.y=r.y)),L.map===null||F===!0||k===!0){let lt=this.type!==En?{minFilter:Je,magFilter:Je}:{};L.map!==null&&L.map.dispose(),L.map=new Fe(s.x,s.y,lt),L.map.texture.name=Z.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let at=L.getViewportCount();for(let lt=0;lt<at;lt++){let _t=L.getViewport(lt);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),G.viewport(o),L.updateMatrices(Z,lt),n=L.getFrustum(),x(w,R,L.camera,Z,this.type)}L.isPointLightShadow!==!0&&this.type===En&&S(L,R),L.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,I)};function S(y,w){let R=t.update(v);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Fe(s.x,s.y)),p.uniforms.shadow_pass.value=y.map.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(w,null,R,p,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(w,null,R,d,v,null)}function g(y,w,R,M){let T=null,I=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)T=I;else if(T=R.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let G=T.uuid,F=w.uuid,k=l[G];k===void 0&&(k={},l[G]=k);let D=k[F];D===void 0&&(D=T.clone(),k[F]=D,w.addEventListener("dispose",b)),T=D}if(T.visible=w.visible,T.wireframe=w.wireframe,M===En?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let G=i.properties.get(T);G.light=R}return T}function x(y,w,R,M,T){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===En)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);let F=t.update(y),k=y.material;if(Array.isArray(k)){let D=F.groups;for(let U=0,Z=D.length;U<Z;U++){let L=D[U],Q=k[L.materialIndex];if(Q&&Q.visible){let at=g(y,Q,M,T);y.onBeforeShadow(i,y,w,R,F,at,L),i.renderBufferDirect(R,null,F,at,y,L),y.onAfterShadow(i,y,w,R,F,at,L)}}}else if(k.visible){let D=g(y,k,M,T);y.onBeforeShadow(i,y,w,R,F,D,null),i.renderBufferDirect(R,null,F,D,y,null),y.onAfterShadow(i,y,w,R,F,D,null)}}let G=y.children;for(let F=0,k=G.length;F<k;F++)x(G[F],w,R,M,T)}function b(y){y.target.removeEventListener("dispose",b);for(let R in l){let M=l[R],T=y.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var zg={[Do]:Lo,[Uo]:Bo,[No]:Oo,[Mi]:Fo,[Lo]:Do,[Bo]:Uo,[Oo]:No,[Fo]:Mi};function kg(i,t){function e(){let W=!1,dt=new re,pt=null,At=new re(0,0,0,0);return{setMask:function(ft){pt!==ft&&!W&&(i.colorMask(ft,ft,ft,ft),pt=ft)},setLocked:function(ft){W=ft},setClear:function(ft,st,Pt,Xt,rt){rt===!0&&(ft*=Xt,st*=Xt,Pt*=Xt),dt.set(ft,st,Pt,Xt),At.equals(dt)===!1&&(i.clearColor(ft,st,Pt,Xt),At.copy(dt))},reset:function(){W=!1,pt=null,At.set(-1,0,0,0)}}}function n(){let W=!1,dt=!1,pt=null,At=null,ft=null;return{setReversed:function(st){if(dt!==st){let Pt=t.get("EXT_clip_control");st?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),dt=st;let Xt=ft;ft=null,this.setClear(Xt)}},getReversed:function(){return dt},setTest:function(st){st?H(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(st){pt!==st&&!W&&(i.depthMask(st),pt=st)},setFunc:function(st){if(dt&&(st=zg[st]),At!==st){switch(st){case Do:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=st}},setLocked:function(st){W=st},setClear:function(st){ft!==st&&(dt&&(st=1-st),i.clearDepth(st),ft=st)},reset:function(){W=!1,pt=null,At=null,ft=null,dt=!1}}}function s(){let W=!1,dt=null,pt=null,At=null,ft=null,st=null,Pt=null,Xt=null,rt=null;return{setTest:function(ut){W||(ut?H(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(ut){dt!==ut&&!W&&(i.stencilMask(ut),dt=ut)},setFunc:function(ut,zt,Yt){(pt!==ut||At!==zt||ft!==Yt)&&(i.stencilFunc(ut,zt,Yt),pt=ut,At=zt,ft=Yt)},setOp:function(ut,zt,Yt){(st!==ut||Pt!==zt||Xt!==Yt)&&(i.stencilOp(ut,zt,Yt),st=ut,Pt=zt,Xt=Yt)},setLocked:function(ut){W=ut},setClear:function(ut){rt!==ut&&(i.clearStencil(ut),rt=ut)},reset:function(){W=!1,dt=null,pt=null,At=null,ft=null,st=null,Pt=null,Xt=null,rt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],_=null,v=!1,m=null,u=null,S=null,g=null,x=null,b=null,y=null,w=new Jt(0,0,0),R=0,M=!1,T=null,I=null,G=null,F=null,k=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=Z>=1):L.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=Z>=2);let Q=null,at={},lt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Vt=new re().fromArray(lt),qt=new re().fromArray(_t);function Ct(W,dt,pt,At){let ft=new Uint8Array(4),st=i.createTexture();i.bindTexture(W,st),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<pt;Pt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(dt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return st}let K={};K[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Mi),Ut(!1),Et(bc),H(i.CULL_FACE),St(Xn);function H(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function nt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function it(W,dt){return f[W]!==dt?(i.bindFramebuffer(W,dt),f[W]=dt,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function ht(W,dt){let pt=d,At=!1;if(W){pt=p.get(dt),pt===void 0&&(pt=[],p.set(dt,pt));let ft=W.textures;if(pt.length!==ft.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Pt=ft.length;st<Pt;st++)pt[st]=i.COLOR_ATTACHMENT0+st;pt.length=ft.length,At=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,At=!0);At&&i.drawBuffers(pt)}function Mt(W){return _!==W?(i.useProgram(W),_=W,!0):!1}let Gt={[si]:i.FUNC_ADD,[$l]:i.FUNC_SUBTRACT,[Kl]:i.FUNC_REVERSE_SUBTRACT};Gt[jl]=i.MIN,Gt[Ql]=i.MAX;let z={[th]:i.ZERO,[eh]:i.ONE,[nh]:i.SRC_COLOR,[Qr]:i.SRC_ALPHA,[ch]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[to]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function St(W,dt,pt,At,ft,st,Pt,Xt,rt,ut){if(W===Xn){v===!0&&(nt(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),W!==Jl){if(W!==m||ut!==M){if((u!==si||x!==si)&&(i.blendEquation(i.FUNC_ADD),u=si,x=si),ut)switch(W){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}S=null,g=null,b=null,y=null,w.set(0,0,0),R=0,m=W,M=ut}return}ft=ft||dt,st=st||pt,Pt=Pt||At,(dt!==u||ft!==x)&&(i.blendEquationSeparate(Gt[dt],Gt[ft]),u=dt,x=ft),(pt!==S||At!==g||st!==b||Pt!==y)&&(i.blendFuncSeparate(z[pt],z[At],z[st],z[Pt]),S=pt,g=At,b=st,y=Pt),(Xt.equals(w)===!1||rt!==R)&&(i.blendColor(Xt.r,Xt.g,Xt.b,rt),w.copy(Xt),R=rt),m=W,M=!1}function Ft(W,dt){W.side===ve?nt(i.CULL_FACE):H(i.CULL_FACE);let pt=W.side===Be;dt&&(pt=!pt),Ut(pt),W.blending===yi&&W.transparent===!1?St(Xn):St(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let At=W.stencilWrite;a.setTest(At),At&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Rt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function Et(W){W!==Yl?(H(i.CULL_FACE),W!==I&&(W===bc?i.cullFace(i.BACK):W===Zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),I=W}function le(W){W!==G&&(U&&i.lineWidth(W),G=W)}function Rt(W,dt,pt){W?(H(i.POLYGON_OFFSET_FILL),(F!==dt||k!==pt)&&(i.polygonOffset(dt,pt),F=dt,k=pt)):nt(i.POLYGON_OFFSET_FILL)}function Lt(W){W?H(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Wt(W){W===void 0&&(W=i.TEXTURE0+D-1),Q!==W&&(i.activeTexture(W),Q=W)}function ae(W,dt,pt){pt===void 0&&(Q===null?pt=i.TEXTURE0+D-1:pt=Q);let At=at[pt];At===void 0&&(At={type:void 0,texture:void 0},at[pt]=At),(At.type!==W||At.texture!==dt)&&(Q!==pt&&(i.activeTexture(pt),Q=pt),i.bindTexture(W,dt||K[W]),At.type=W,At.texture=dt)}function N(){let W=at[Q];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function P(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function B(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function O(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(W){Vt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Vt.copy(W))}function bt(W){qt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),qt.copy(W))}function xt(W,dt){let pt=l.get(dt);pt===void 0&&(pt=new WeakMap,l.set(dt,pt));let At=pt.get(W);At===void 0&&(At=i.getUniformBlockIndex(dt,W.name),pt.set(W,At))}function gt(W,dt){let At=l.get(dt).get(W);c.get(dt)!==At&&(i.uniformBlockBinding(dt,At,W.__bindingPointIndex),c.set(dt,At))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,at={},f={},p=new WeakMap,d=[],_=null,v=!1,m=null,u=null,S=null,g=null,x=null,b=null,y=null,w=new Jt(0,0,0),R=0,M=!1,T=null,I=null,G=null,F=null,k=null,Vt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:nt,bindFramebuffer:it,drawBuffers:ht,useProgram:Mt,setBlending:St,setMaterial:Ft,setFlipSided:Ut,setCullFace:Et,setLineWidth:le,setPolygonOffset:Rt,setScissorTest:Lt,activeTexture:Wt,bindTexture:ae,unbindTexture:N,compressedTexImage2D:A,compressedTexImage3D:E,texImage2D:ct,texImage3D:tt,updateUBOMapping:xt,uniformBlockBinding:gt,texStorage2D:J,texStorage3D:ot,texSubImage2D:P,texSubImage3D:B,compressedTexSubImage2D:O,compressedTexSubImage3D:Y,scissor:et,viewport:bt,reset:Bt}}function Vg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,A){return d?new OffscreenCanvas(N,A):os("canvas")}function v(N,A,E){let P=1,B=ae(N);if((B.width>E||B.height>E)&&(P=E/Math.max(B.width,B.height)),P<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let O=Math.floor(P*B.width),Y=Math.floor(P*B.height);f===void 0&&(f=_(O,Y));let J=A?_(O,Y):f;return J.width=O,J.height=Y,J.getContext("2d").drawImage(N,0,0,O,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+O+"x"+Y+")."),J}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),N;return N}function m(N){return N.generateMipmaps}function u(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(N,A,E,P,B=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let O=A;if(A===i.RED&&(E===i.FLOAT&&(O=i.R32F),E===i.HALF_FLOAT&&(O=i.R16F),E===i.UNSIGNED_BYTE&&(O=i.R8)),A===i.RED_INTEGER&&(E===i.UNSIGNED_BYTE&&(O=i.R8UI),E===i.UNSIGNED_SHORT&&(O=i.R16UI),E===i.UNSIGNED_INT&&(O=i.R32UI),E===i.BYTE&&(O=i.R8I),E===i.SHORT&&(O=i.R16I),E===i.INT&&(O=i.R32I)),A===i.RG&&(E===i.FLOAT&&(O=i.RG32F),E===i.HALF_FLOAT&&(O=i.RG16F),E===i.UNSIGNED_BYTE&&(O=i.RG8)),A===i.RG_INTEGER&&(E===i.UNSIGNED_BYTE&&(O=i.RG8UI),E===i.UNSIGNED_SHORT&&(O=i.RG16UI),E===i.UNSIGNED_INT&&(O=i.RG32UI),E===i.BYTE&&(O=i.RG8I),E===i.SHORT&&(O=i.RG16I),E===i.INT&&(O=i.RG32I)),A===i.RGB_INTEGER&&(E===i.UNSIGNED_BYTE&&(O=i.RGB8UI),E===i.UNSIGNED_SHORT&&(O=i.RGB16UI),E===i.UNSIGNED_INT&&(O=i.RGB32UI),E===i.BYTE&&(O=i.RGB8I),E===i.SHORT&&(O=i.RGB16I),E===i.INT&&(O=i.RGB32I)),A===i.RGBA_INTEGER&&(E===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),E===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),E===i.UNSIGNED_INT&&(O=i.RGBA32UI),E===i.BYTE&&(O=i.RGBA8I),E===i.SHORT&&(O=i.RGBA16I),E===i.INT&&(O=i.RGBA32I)),A===i.RGB&&(E===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),E===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),A===i.RGBA){let Y=B?Hs:ie.getTransfer(P);E===i.FLOAT&&(O=i.RGBA32F),E===i.HALF_FLOAT&&(O=i.RGBA16F),E===i.UNSIGNED_BYTE&&(O=Y===ue?i.SRGB8_ALPHA8:i.RGBA8),E===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),E===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function x(N,A){let E;return N?A===null||A===An||A===xs?E=i.DEPTH24_STENCIL8:A===bn?E=i.DEPTH32F_STENCIL8:A===gs&&(E=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===An||A===xs?E=i.DEPTH_COMPONENT24:A===bn?E=i.DEPTH_COMPONENT32F:A===gs&&(E=i.DEPTH_COMPONENT16),E}function b(N,A){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Je&&N.minFilter!==vn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function y(N){let A=N.target;A.removeEventListener("dispose",y),R(A),A.isVideoTexture&&h.delete(A)}function w(N){let A=N.target;A.removeEventListener("dispose",w),T(A)}function R(N){let A=n.get(N);if(A.__webglInit===void 0)return;let E=N.source,P=p.get(E);if(P){let B=P[A.__cacheKey];B.usedTimes--,B.usedTimes===0&&M(N),Object.keys(P).length===0&&p.delete(E)}n.remove(N)}function M(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let E=N.source,P=p.get(E);delete P[A.__cacheKey],o.memory.textures--}function T(N){let A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(A.__webglFramebuffer[P]))for(let B=0;B<A.__webglFramebuffer[P].length;B++)i.deleteFramebuffer(A.__webglFramebuffer[P][B]);else i.deleteFramebuffer(A.__webglFramebuffer[P]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[P])}else{if(Array.isArray(A.__webglFramebuffer))for(let P=0;P<A.__webglFramebuffer.length;P++)i.deleteFramebuffer(A.__webglFramebuffer[P]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let P=0;P<A.__webglColorRenderbuffer.length;P++)A.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[P]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let E=N.textures;for(let P=0,B=E.length;P<B;P++){let O=n.get(E[P]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(E[P])}n.remove(N)}let I=0;function G(){I=0}function F(){let N=I;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),I+=1,N}function k(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function D(N,A){let E=n.get(N);if(N.isVideoTexture&&Lt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&E.__version!==N.version){let P=N.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(E,N,A);return}}else N.isExternalTexture&&(E.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,E.__webglTexture,i.TEXTURE0+A)}function U(N,A){let E=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&E.__version!==N.version){K(E,N,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,E.__webglTexture,i.TEXTURE0+A)}function Z(N,A){let E=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&E.__version!==N.version){K(E,N,A);return}e.bindTexture(i.TEXTURE_3D,E.__webglTexture,i.TEXTURE0+A)}function L(N,A){let E=n.get(N);if(N.version>0&&E.__version!==N.version){H(E,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+A)}let Q={[Si]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ss]:i.MIRRORED_REPEAT},at={[Je]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},lt={[Eh]:i.NEVER,[Dh]:i.ALWAYS,[Ah]:i.LESS,[Oc]:i.LEQUAL,[Ch]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ih]:i.NOTEQUAL};function _t(N,A){if(A.type===bn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===vn||A.magFilter===ko||A.magFilter===mr||A.magFilter===hi||A.minFilter===vn||A.minFilter===ko||A.minFilter===mr||A.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Q[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,at[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Je||A.minFilter!==mr&&A.minFilter!==hi||A.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let E=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Vt(N,A){let E=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",y));let P=A.source,B=p.get(P);B===void 0&&(B={},p.set(P,B));let O=k(A);if(O!==N.__cacheKey){B[O]===void 0&&(B[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,E=!0),B[O].usedTimes++;let Y=B[N.__cacheKey];Y!==void 0&&(B[N.__cacheKey].usedTimes--,Y.usedTimes===0&&M(A)),N.__cacheKey=O,N.__webglTexture=B[O].texture}return E}function qt(N,A,E){return Math.floor(Math.floor(N/E)/A)}function Ct(N,A,E,P){let O=N.updateRanges;if(O.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,E,P,A.data);else{O.sort((tt,et)=>tt.start-et.start);let Y=0;for(let tt=1;tt<O.length;tt++){let et=O[Y],bt=O[tt],xt=et.start+et.count,gt=qt(bt.start,A.width,4),Bt=qt(et.start,A.width,4);bt.start<=xt+1&&gt===Bt&&qt(bt.start+bt.count-1,A.width,4)===gt?et.count=Math.max(et.count,bt.start+bt.count-et.start):(++Y,O[Y]=bt)}O.length=Y+1;let J=i.getParameter(i.UNPACK_ROW_LENGTH),ot=i.getParameter(i.UNPACK_SKIP_PIXELS),ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let tt=0,et=O.length;tt<et;tt++){let bt=O[tt],xt=Math.floor(bt.start/4),gt=Math.ceil(bt.count/4),Bt=xt%A.width,W=Math.floor(xt/A.width),dt=gt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Bt,W,dt,pt,E,P,A.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,J),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function K(N,A,E){let P=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(P=i.TEXTURE_3D);let B=Vt(N,A),O=A.source;e.bindTexture(P,N.__webglTexture,i.TEXTURE0+E);let Y=n.get(O);if(O.version!==Y.__version||B===!0){e.activeTexture(i.TEXTURE0+E);let J=ie.getPrimaries(ie.workingColorSpace),ot=A.colorSpace===Yn?null:ie.getPrimaries(A.colorSpace),ct=A.colorSpace===Yn||J===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let tt=v(A.image,!1,s.maxTextureSize);tt=Wt(A,tt);let et=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),xt=g(A.internalFormat,et,bt,A.colorSpace,A.isVideoTexture);_t(P,A);let gt,Bt=A.mipmaps,W=A.isVideoTexture!==!0,dt=Y.__version===void 0||B===!0,pt=O.dataReady,At=b(A,tt);if(A.isDepthTexture)xt=x(A.format===_s,A.type),dt&&(W?e.texStorage2D(i.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,et,bt,null));else if(A.isDataTexture)if(Bt.length>0){W&&dt&&e.texStorage2D(i.TEXTURE_2D,At,xt,Bt[0].width,Bt[0].height);for(let ft=0,st=Bt.length;ft<st;ft++)gt=Bt[ft],W?pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,gt.width,gt.height,et,bt,gt.data):e.texImage2D(i.TEXTURE_2D,ft,xt,gt.width,gt.height,0,et,bt,gt.data);A.generateMipmaps=!1}else W?(dt&&e.texStorage2D(i.TEXTURE_2D,At,xt,tt.width,tt.height),pt&&Ct(A,tt,et,bt)):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,et,bt,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){W&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,xt,Bt[0].width,Bt[0].height,tt.depth);for(let ft=0,st=Bt.length;ft<st;ft++)if(gt=Bt[ft],A.format!==hn)if(et!==null)if(W){if(pt)if(A.layerUpdates.size>0){let Pt=qc(gt.width,gt.height,A.format,A.type);for(let Xt of A.layerUpdates){let rt=gt.data.subarray(Xt*Pt/gt.data.BYTES_PER_ELEMENT,(Xt+1)*Pt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Xt,gt.width,gt.height,1,et,rt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,gt.width,gt.height,tt.depth,et,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,xt,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,gt.width,gt.height,tt.depth,et,bt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,xt,gt.width,gt.height,tt.depth,0,et,bt,gt.data)}else{W&&dt&&e.texStorage2D(i.TEXTURE_2D,At,xt,Bt[0].width,Bt[0].height);for(let ft=0,st=Bt.length;ft<st;ft++)gt=Bt[ft],A.format!==hn?et!==null?W?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,gt.width,gt.height,et,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,xt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,gt.width,gt.height,et,bt,gt.data):e.texImage2D(i.TEXTURE_2D,ft,xt,gt.width,gt.height,0,et,bt,gt.data)}else if(A.isDataArrayTexture)if(W){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,xt,tt.width,tt.height,tt.depth),pt)if(A.layerUpdates.size>0){let ft=qc(tt.width,tt.height,A.format,A.type);for(let st of A.layerUpdates){let Pt=tt.data.subarray(st*ft/tt.data.BYTES_PER_ELEMENT,(st+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,tt.width,tt.height,1,et,bt,Pt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,et,bt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,et,bt,tt.data);else if(A.isData3DTexture)W?(dt&&e.texStorage3D(i.TEXTURE_3D,At,xt,tt.width,tt.height,tt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,et,bt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,et,bt,tt.data);else if(A.isFramebufferTexture){if(dt)if(W)e.texStorage2D(i.TEXTURE_2D,At,xt,tt.width,tt.height);else{let ft=tt.width,st=tt.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,xt,ft,st,0,et,bt,null),ft>>=1,st>>=1}}else if(Bt.length>0){if(W&&dt){let ft=ae(Bt[0]);e.texStorage2D(i.TEXTURE_2D,At,xt,ft.width,ft.height)}for(let ft=0,st=Bt.length;ft<st;ft++)gt=Bt[ft],W?pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et,bt,gt):e.texImage2D(i.TEXTURE_2D,ft,xt,et,bt,gt);A.generateMipmaps=!1}else if(W){if(dt){let ft=ae(tt);e.texStorage2D(i.TEXTURE_2D,At,xt,ft.width,ft.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et,bt,tt)}else e.texImage2D(i.TEXTURE_2D,0,xt,et,bt,tt);m(A)&&u(P),Y.__version=O.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function H(N,A,E){if(A.image.length!==6)return;let P=Vt(N,A),B=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+E);let O=n.get(B);if(B.version!==O.__version||P===!0){e.activeTexture(i.TEXTURE0+E);let Y=ie.getPrimaries(ie.workingColorSpace),J=A.colorSpace===Yn?null:ie.getPrimaries(A.colorSpace),ot=A.colorSpace===Yn||Y===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ct=A.isCompressedTexture||A.image[0].isCompressedTexture,tt=A.image[0]&&A.image[0].isDataTexture,et=[];for(let st=0;st<6;st++)!ct&&!tt?et[st]=v(A.image[st],!0,s.maxCubemapSize):et[st]=tt?A.image[st].image:A.image[st],et[st]=Wt(A,et[st]);let bt=et[0],xt=r.convert(A.format,A.colorSpace),gt=r.convert(A.type),Bt=g(A.internalFormat,xt,gt,A.colorSpace),W=A.isVideoTexture!==!0,dt=O.__version===void 0||P===!0,pt=B.dataReady,At=b(A,bt);_t(i.TEXTURE_CUBE_MAP,A);let ft;if(ct){W&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Bt,bt.width,bt.height);for(let st=0;st<6;st++){ft=et[st].mipmaps;for(let Pt=0;Pt<ft.length;Pt++){let Xt=ft[Pt];A.format!==hn?xt!==null?W?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,0,0,Xt.width,Xt.height,xt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,Bt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,0,0,Xt.width,Xt.height,xt,gt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,Bt,Xt.width,Xt.height,0,xt,gt,Xt.data)}}}else{if(ft=A.mipmaps,W&&dt){ft.length>0&&At++;let st=ae(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Bt,st.width,st.height)}for(let st=0;st<6;st++)if(tt){W?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,et[st].width,et[st].height,xt,gt,et[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Bt,et[st].width,et[st].height,0,xt,gt,et[st].data);for(let Pt=0;Pt<ft.length;Pt++){let rt=ft[Pt].image[st].image;W?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,0,0,rt.width,rt.height,xt,gt,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,Bt,rt.width,rt.height,0,xt,gt,rt.data)}}else{W?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,xt,gt,et[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Bt,xt,gt,et[st]);for(let Pt=0;Pt<ft.length;Pt++){let Xt=ft[Pt];W?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,0,0,xt,gt,Xt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,Bt,xt,gt,Xt.image[st])}}}m(A)&&u(i.TEXTURE_CUBE_MAP),O.__version=B.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function nt(N,A,E,P,B,O){let Y=r.convert(E.format,E.colorSpace),J=r.convert(E.type),ot=g(E.internalFormat,Y,J,E.colorSpace),ct=n.get(A),tt=n.get(E);if(tt.__renderTarget=A,!ct.__hasExternalTextures){let et=Math.max(1,A.width>>O),bt=Math.max(1,A.height>>O);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?e.texImage3D(B,O,ot,et,bt,A.depth,0,Y,J,null):e.texImage2D(B,O,ot,et,bt,0,Y,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Rt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,B,tt.__webglTexture,0,le(A)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,B,tt.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(N,A,E){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let P=A.depthTexture,B=P&&P.isDepthTexture?P.type:null,O=x(A.stencilBuffer,B),Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=le(A);Rt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,O,A.width,A.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,O,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,O,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,N)}else{let P=A.textures;for(let B=0;B<P.length;B++){let O=P[B],Y=r.convert(O.format,O.colorSpace),J=r.convert(O.type),ot=g(O.internalFormat,Y,J,O.colorSpace),ct=le(A);E&&Rt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,ot,A.width,A.height):Rt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=n.get(A.depthTexture);P.__renderTarget=A,(!P.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);let B=P.__webglTexture,O=le(A);if(A.depthTexture.format===rs)Rt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0);else if(A.depthTexture.format===_s)Rt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Mt(N){let A=n.get(N),E=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let P=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),P){let B=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,P.removeEventListener("dispose",B)};P.addEventListener("dispose",B),A.__depthDisposeCallback=B}A.__boundDepthTexture=P}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(E)throw new Error("target.depthTexture not supported in Cube render targets");let P=N.texture.mipmaps;P&&P.length>0?ht(A.__webglFramebuffer[0],N):ht(A.__webglFramebuffer,N)}else if(E){A.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[P]),A.__webglDepthbuffer[P]===void 0)A.__webglDepthbuffer[P]=i.createRenderbuffer(),it(A.__webglDepthbuffer[P],N,!1);else{let B=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=A.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,O)}}else{let P=N.texture.mipmaps;if(P&&P.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),it(A.__webglDepthbuffer,N,!1);else{let B=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,O)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(N,A,E){let P=n.get(N);A!==void 0&&nt(P.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),E!==void 0&&Mt(N)}function z(N){let A=N.texture,E=n.get(N),P=n.get(A);N.addEventListener("dispose",w);let B=N.textures,O=N.isWebGLCubeRenderTarget===!0,Y=B.length>1;if(Y||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=A.version,o.memory.textures++),O){E.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps&&A.mipmaps.length>0){E.__webglFramebuffer[J]=[];for(let ot=0;ot<A.mipmaps.length;ot++)E.__webglFramebuffer[J][ot]=i.createFramebuffer()}else E.__webglFramebuffer[J]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){E.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)E.__webglFramebuffer[J]=i.createFramebuffer()}else E.__webglFramebuffer=i.createFramebuffer();if(Y)for(let J=0,ot=B.length;J<ot;J++){let ct=n.get(B[J]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Rt(N)===!1){E.__webglMultisampledFramebuffer=i.createFramebuffer(),E.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let J=0;J<B.length;J++){let ot=B[J];E.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,E.__webglColorRenderbuffer[J]);let ct=r.convert(ot.format,ot.colorSpace),tt=r.convert(ot.type),et=g(ot.internalFormat,ct,tt,ot.colorSpace,N.isXRRenderTarget===!0),bt=le(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,et,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,E.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(E.__webglDepthRenderbuffer=i.createRenderbuffer(),it(E.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),_t(i.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps&&A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)nt(E.__webglFramebuffer[J][ot],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ot);else nt(E.__webglFramebuffer[J],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let J=0,ot=B.length;J<ot;J++){let ct=B[J],tt=n.get(ct),et=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,tt.__webglTexture),_t(et,ct),nt(E.__webglFramebuffer,N,ct,i.COLOR_ATTACHMENT0+J,et,0),m(ct)&&u(et)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,P.__webglTexture),_t(J,A),A.mipmaps&&A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)nt(E.__webglFramebuffer[ot],N,A,i.COLOR_ATTACHMENT0,J,ot);else nt(E.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,J,0);m(A)&&u(J),e.unbindTexture()}N.depthBuffer&&Mt(N)}function St(N){let A=N.textures;for(let E=0,P=A.length;E<P;E++){let B=A[E];if(m(B)){let O=S(N),Y=n.get(B).__webglTexture;e.bindTexture(O,Y),u(O),e.unbindTexture()}}}let Ft=[],Ut=[];function Et(N){if(N.samples>0){if(Rt(N)===!1){let A=N.textures,E=N.width,P=N.height,B=i.COLOR_BUFFER_BIT,O=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(N),J=A.length>1;if(J)for(let ct=0;ct<A.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let ot=N.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let ct=0;ct<A.length;ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ct]);let tt=n.get(A[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,E,P,0,0,E,P,B,i.NEAREST),c===!0&&(Ft.length=0,Ut.length=0,Ft.push(i.COLOR_ATTACHMENT0+ct),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ft.push(O),Ut.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<A.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ct]);let tt=n.get(A[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(N){return Math.min(s.maxSamples,N.samples)}function Rt(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Lt(N){let A=o.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function Wt(N,A){let E=N.colorSpace,P=N.format,B=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||E!==bi&&E!==Yn&&(ie.getTransfer(E)===ue?(P!==hn||B!==Ye)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",E)),A}function ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=Z,this.setTextureCube=L,this.rebindTextures=Gt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Rt}function Gg(i,t){function e(n,s=Yn){let r,o=ie.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Pc)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===hn)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Fc)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===gr||n===xr||n===_r||n===vr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===va||n===ya||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:Hg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,_=null,v=typeof XRWebGLBinding<"u",m=new rl,u={},S=e.getContextAttributes(),g=null,x=null,b=[],y=[],w=new Tt,R=null,M=new Ae;M.viewport=new re;let T=new Ae;T.viewport=new re;let I=[M,T],G=new Io,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let H=b[K];return H===void 0&&(H=new ls,b[K]=H),H.getTargetRaySpace()},this.getControllerGrip=function(K){let H=b[K];return H===void 0&&(H=new ls,b[K]=H),H.getGripSpace()},this.getHand=function(K){let H=b[K];return H===void 0&&(H=new ls,b[K]=H),H.getHandSpace()};function D(K){let H=y.indexOf(K.inputSource);if(H===-1)return;let nt=b[H];nt!==void 0&&(nt.update(K.inputSource,K.frame,l||o),nt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<b.length;K++){let H=y[K];H!==null&&(y[K]=null,b[K].disconnect(H))}F=null,k=null,m.reset();for(let K in u)delete u[K];t.setRenderTarget(g),d=null,p=null,f=null,s=null,x=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,it=null,ht=null;S.depth&&(ht=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=S.stencil?_s:rs,it=S.stencil?xs:An);let Mt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Fe(p.textureWidth,p.textureHeight,{format:hn,type:Ye,depthTexture:new Ei(p.textureWidth,p.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fe(d.framebufferWidth,d.framebufferHeight,{format:hn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let H=0;H<K.removed.length;H++){let nt=K.removed[H],it=y.indexOf(nt);it>=0&&(y[it]=null,b[it].disconnect(nt))}for(let H=0;H<K.added.length;H++){let nt=K.added[H],it=y.indexOf(nt);if(it===-1){for(let Mt=0;Mt<b.length;Mt++)if(Mt>=y.length){y.push(nt),it=Mt;break}else if(y[Mt]===null){y[Mt]=nt,it=Mt;break}if(it===-1)break}let ht=b[it];ht&&ht.connect(nt)}}let L=new V,Q=new V;function at(K,H,nt){L.setFromMatrixPosition(H.matrixWorld),Q.setFromMatrixPosition(nt.matrixWorld);let it=L.distanceTo(Q),ht=H.projectionMatrix.elements,Mt=nt.projectionMatrix.elements,Gt=ht[14]/(ht[10]-1),z=ht[14]/(ht[10]+1),St=(ht[9]+1)/ht[5],Ft=(ht[9]-1)/ht[5],Ut=(ht[8]-1)/ht[0],Et=(Mt[8]+1)/Mt[0],le=Gt*Ut,Rt=Gt*Et,Lt=it/(-Ut+Et),Wt=Lt*-Ut;if(H.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(Lt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ht[10]===-1)K.projectionMatrix.copy(H.projectionMatrix),K.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let ae=Gt+Lt,N=z+Lt,A=le-Wt,E=Rt+(it-Wt),P=St*z/N*ae,B=Ft*z/N*ae;K.projectionMatrix.makePerspective(A,E,P,B,ae,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function lt(K,H){H===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(H.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let H=K.near,nt=K.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),G.near=T.near=M.near=H,G.far=T.far=M.far=nt,(F!==G.near||k!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),F=G.near,k=G.far),G.layers.mask=K.layers.mask|6,M.layers.mask=G.layers.mask&3,T.layers.mask=G.layers.mask&5;let it=K.parent,ht=G.cameras;lt(G,it);for(let Mt=0;Mt<ht.length;Mt++)lt(ht[Mt],it);ht.length===2?at(G,M,T):G.projectionMatrix.copy(M.projectionMatrix),_t(K,G,it)};function _t(K,H,nt){nt===null?K.matrix.copy(H.matrixWorld):(K.matrix.copy(nt.matrixWorld),K.matrix.invert(),K.matrix.multiply(H.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(H.projectionMatrix),K.projectionMatrixInverse.copy(H.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=wi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(K){return u[K]};let Vt=null;function qt(K,H){if(h=H.getViewerPose(l||o),_=H,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let it=!1;nt.length!==G.cameras.length&&(G.cameras.length=0,it=!0);for(let z=0;z<nt.length;z++){let St=nt[z],Ft=null;if(d!==null)Ft=d.getViewport(St);else{let Et=f.getViewSubImage(p,St);Ft=Et.viewport,z===0&&(t.setRenderTargetTextures(x,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(x))}let Ut=I[z];Ut===void 0&&(Ut=new Ae,Ut.layers.enable(z),Ut.viewport=new re,I[z]=Ut),Ut.matrix.fromArray(St.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(St.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),z===0&&(G.matrix.copy(Ut.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),it===!0&&G.cameras.push(Ut)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let z=f.getDepthInformation(nt[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let z=0;z<nt.length;z++){let St=nt[z].camera;if(St){let Ft=u[St];Ft||(Ft=new tr,u[St]=Ft);let Ut=f.getCameraImage(St);Ft.sourceTexture=Ut}}}}for(let nt=0;nt<b.length;nt++){let it=y[nt],ht=b[nt];it!==null&&ht!==void 0&&ht.update(it,H,l||o)}Vt&&Vt(K,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),_=null}let Ct=new uu;Ct.setAnimationLoop(qt),this.setAnimationLoop=function(K){Vt=K},this.dispose=function(){}}},Bi=new nn,Xg=new ne;function qg(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Gc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,S,g,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,S,g):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Be&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Be&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let S=t.get(u),g=S.envMap,x=S.envMapRotation;g&&(m.envMap.value=g,Bi.copy(x),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Bi)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,S,g){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*S,m.scale.value=g*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,S){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Be&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let S=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,g){let x=g.program;n.uniformBlockBinding(S,x)}function l(S,g){let x=s[S.id];x===void 0&&(_(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let b=g.program;n.updateUBOMapping(S,b);let y=t.render.frame;r[S.id]!==y&&(p(S),r[S.id]=y)}function h(S){let g=f();S.__bindingPointIndex=g;let x=i.createBuffer(),b=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,x),x}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let g=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let y=0,w=x.length;y<w;y++){let R=Array.isArray(x[y])?x[y]:[x[y]];for(let M=0,T=R.length;M<T;M++){let I=R[M];if(d(I,y,M,b)===!0){let G=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],k=0;for(let D=0;D<F.length;D++){let U=F[D],Z=v(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,G+k,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,g,x,b){let y=S.value,w=g+"_"+x;if(b[w]===void 0)return typeof y=="number"||typeof y=="boolean"?b[w]=y:b[w]=y.clone(),!0;{let R=b[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return b[w]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function _(S){let g=S.uniforms,x=0,b=16;for(let w=0,R=g.length;w<R;w++){let M=Array.isArray(g[w])?g[w]:[g[w]];for(let T=0,I=M.length;T<I;T++){let G=M[T],F=Array.isArray(G.value)?G.value:[G.value];for(let k=0,D=F.length;k<D;k++){let U=F[k],Z=v(U),L=x%b,Q=L%Z.boundary,at=L+Q;x+=Q,at!==0&&b-at<Z.storage&&(x+=b-at),G.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=Z.storage}}}let y=x%b;return y>0&&(x+=b-y),S.__size=x,S.__cache={},this}function v(S){let g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=48,g.storage=48):S.isMatrix4?(g.boundary=64,g.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),g}function m(S){let g=S.target;g.removeEventListener("dispose",m);let x=o.indexOf(g.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Ea=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,S=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=de;let y=0,w=0,R=null,M=-1,T=null,I=new re,G=new re,F=null,k=new Jt(0),D=0,U=e.width,Z=e.height,L=1,Q=null,at=null,lt=new re(0,0,U,Z),_t=new re(0,0,U,Z),Vt=!1,qt=new us,Ct=!1,K=!1,H=new ne,nt=new V,it=new re,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Gt(){return R===null?L:1}let z=n;function St(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ft,!1),z===null){let X="webgl2";if(z=St(X,C),z===null)throw St(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ft,Ut,Et,le,Rt,Lt,Wt,ae,N,A,E,P,B,O,Y,J,ot,ct,tt,et,bt,xt,gt,Bt;function W(){Ft=new um(z),Ft.init(),xt=new Gg(z,Ft),Ut=new sm(z,Ft,t,xt),Et=new kg(z,Ft),Ut.reversedDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),le=new pm(z),Rt=new Ag,Lt=new Vg(z,Ft,Et,Rt,Ut,xt,le),Wt=new om(x),ae=new hm(x),N=new yd(z),gt=new nm(z,N),A=new fm(z,N,le,gt),E=new gm(z,A,N,le),tt=new mm(z,Ut,Lt),J=new rm(Rt),P=new Eg(x,Wt,ae,Ft,Ut,gt,J),B=new qg(x,Rt),O=new Rg,Y=new Ng(Ft),ct=new em(x,Wt,ae,Et,E,d,c),ot=new Og(x,E,Ut),Bt=new Yg(z,le,Ut,Et),et=new im(z,Ft,le),bt=new dm(z,Ft,le),le.programs=P.programs,x.capabilities=Ut,x.extensions=Ft,x.properties=Rt,x.renderLists=O,x.shadowMap=ot,x.state=Et,x.info=le}W();let dt=new ol(x,z);this.xr=dt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(U,Z,!1))},this.getSize=function(C){return C.set(U,Z)},this.setSize=function(C,X,$=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,Z=X,e.width=Math.floor(C*L),e.height=Math.floor(X*L),$===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(U*L,Z*L).floor()},this.setDrawingBufferSize=function(C,X,$){U=C,Z=X,L=$,e.width=Math.floor(C*$),e.height=Math.floor(X*$),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,X,$,j){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,X,$,j),Et.viewport(I.copy(lt).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(_t)},this.setScissor=function(C,X,$,j){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,X,$,j),Et.scissor(G.copy(_t).multiplyScalar(L).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){Et.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,$=!0){let j=0;if(C){let q=!1;if(R!==null){let mt=R.texture.format;q=mt===Yo||mt===qo||mt===Xo}if(q){let mt=R.texture.type,wt=mt===Ye||mt===An||mt===gs||mt===xs||mt===Go||mt===Ho,Dt=ct.getClearColor(),It=ct.getClearAlpha(),kt=Dt.r,Ht=Dt.g,Nt=Dt.b;wt?(_[0]=kt,_[1]=Ht,_[2]=Nt,_[3]=It,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=kt,v[1]=Ht,v[2]=Nt,v[3]=It,z.clearBufferiv(z.COLOR,0,v))}else j|=z.COLOR_BUFFER_BIT}X&&(j|=z.DEPTH_BUFFER_BIT),$&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),ct.dispose(),O.dispose(),Y.dispose(),Rt.dispose(),Wt.dispose(),ae.dispose(),E.dispose(),gt.dispose(),Bt.dispose(),P.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Yt),dt.removeEventListener("sessionend",Ce),he.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=le.autoReset,X=ot.enabled,$=ot.autoUpdate,j=ot.needsUpdate,q=ot.type;W(),le.autoReset=C,ot.enabled=X,ot.autoUpdate=$,ot.needsUpdate=j,ot.type=q}function ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){let X=C.target;X.removeEventListener("dispose",st),Pt(X)}function Pt(C){Xt(C),Rt.remove(C)}function Xt(C){let X=Rt.get(C).programs;X!==void 0&&(X.forEach(function($){P.releaseProgram($)}),C.isShaderMaterial&&P.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,$,j,q,mt){X===null&&(X=ht);let wt=q.isMesh&&q.matrixWorld.determinant()<0,Dt=Er(C,X,$,j,q);Et.setMaterial(j,wt);let It=$.index,kt=1;if(j.wireframe===!0){if(It=A.getWireframeAttribute($),It===void 0)return;kt=2}let Ht=$.drawRange,Nt=$.attributes.position,ee=Ht.start*kt,fe=(Ht.start+Ht.count)*kt;mt!==null&&(ee=Math.max(ee,mt.start*kt),fe=Math.min(fe,(mt.start+mt.count)*kt)),It!==null?(ee=Math.max(ee,0),fe=Math.min(fe,It.count)):Nt!=null&&(ee=Math.max(ee,0),fe=Math.min(fe,Nt.count));let Ee=fe-ee;if(Ee<0||Ee===1/0)return;gt.setup(q,j,Dt,$,It);let ye,pe=et;if(It!==null&&(ye=N.get(It),pe=bt,pe.setIndex(ye)),q.isMesh)j.wireframe===!0?(Et.setLineWidth(j.wireframeLinewidth*Gt()),pe.setMode(z.LINES)):pe.setMode(z.TRIANGLES);else if(q.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),Et.setLineWidth(Ot*Gt()),q.isLineSegments?pe.setMode(z.LINES):q.isLineLoop?pe.setMode(z.LINE_LOOP):pe.setMode(z.LINE_STRIP)}else q.isPoints?pe.setMode(z.POINTS):q.isSprite&&pe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)as("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ot=q._multiDrawStarts,Se=q._multiDrawCounts,se=q._multiDrawCount,je=It?N.get(It).bytesPerElement:1,Vi=Rt.get(j).currentProgram.getUniforms();for(let Qe=0;Qe<se;Qe++)Vi.setValue(z,"_gl_DrawID",Qe),pe.render(Ot[Qe]/je,Se[Qe])}else if(q.isInstancedMesh)pe.renderInstances(ee,Ee,q.count);else if($.isInstancedBufferGeometry){let Ot=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,Ot);pe.renderInstances(ee,Ee,Se)}else pe.render(ee,Ee)};function rt(C,X,$){C.transparent===!0&&C.side===ve&&C.forceSinglePass===!1?(C.side=Be,C.needsUpdate=!0,dn(C,X,$),C.side=_n,C.needsUpdate=!0,dn(C,X,$),C.side=ve):dn(C,X,$)}this.compile=function(C,X,$=null){$===null&&($=C),u=Y.get($),u.init(X),g.push(u),$.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let j=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let mt=q.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let Dt=mt[wt];rt(Dt,$,q),j.add(Dt)}else rt(mt,$,q),j.add(mt)}),u=g.pop(),j},this.compileAsync=function(C,X,$=null){let j=this.compile(C,X,$);return new Promise(q=>{function mt(){if(j.forEach(function(wt){Rt.get(wt).currentProgram.isReady()&&j.delete(wt)}),j.size===0){q(C);return}setTimeout(mt,10)}Ft.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ut=null;function zt(C){ut&&ut(C)}function Yt(){he.stop()}function Ce(){he.start()}let he=new uu;he.setAnimationLoop(zt),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(C){ut=C,dt.setAnimationLoop(C),C===null?he.stop():he.start()},dt.addEventListener("sessionstart",Yt),dt.addEventListener("sessionend",Ce),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(X),X=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,X,R),u=Y.get(C,g.length),u.init(X),g.push(u),H.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),qt.setFromProjectionMatrix(H,xn,X.reversedDepth),K=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,K),m=O.get(C,S.length),m.init(),S.push(m),dt.enabled===!0&&dt.isPresenting===!0){let mt=x.xr.getDepthSensingMesh();mt!==null&&ze(mt,X,-1/0,x.sortObjects)}ze(C,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,at),Mt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Mt&&ct.addToRenderList(m,C),this.info.render.frame++,Ct===!0&&J.beginShadows();let $=u.state.shadowsArray;ot.render($,C,X),Ct===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,q=m.transmissive;if(u.setupLights(),X.isArrayCamera){let mt=X.cameras;if(q.length>0)for(let wt=0,Dt=mt.length;wt<Dt;wt++){let It=mt[wt];ui(j,q,C,It)}Mt&&ct.render(C);for(let wt=0,Dt=mt.length;wt<Dt;wt++){let It=mt[wt];Ke(m,C,It,It.viewport)}}else q.length>0&&ui(j,q,C,X),Mt&&ct.render(C),Ke(m,C,X);R!==null&&w===0&&(Lt.updateMultisampleRenderTarget(R),Lt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,X),gt.resetDefaultState(),M=-1,T=null,g.pop(),g.length>0?(u=g[g.length-1],Ct===!0&&J.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ze(C,X,$,j){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||qt.intersectsSprite(C)){j&&it.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let wt=E.update(C),Dt=C.material;Dt.visible&&m.push(C,wt,Dt,$,it.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||qt.intersectsObject(C))){let wt=E.update(C),Dt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),it.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),it.copy(wt.boundingSphere.center)),it.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(Dt)){let It=wt.groups;for(let kt=0,Ht=It.length;kt<Ht;kt++){let Nt=It[kt],ee=Dt[Nt.materialIndex];ee&&ee.visible&&m.push(C,wt,ee,$,it.z,Nt)}}else Dt.visible&&m.push(C,wt,Dt,$,it.z,null)}}let mt=C.children;for(let wt=0,Dt=mt.length;wt<Dt;wt++)ze(mt[wt],X,$,j)}function Ke(C,X,$,j){let q=C.opaque,mt=C.transmissive,wt=C.transparent;u.setupLightsView($),Ct===!0&&J.setGlobalState(x.clippingPlanes,$),j&&Et.viewport(I.copy(j)),q.length>0&&Dn(q,X,$),mt.length>0&&Dn(mt,X,$),wt.length>0&&Dn(wt,X,$),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ui(C,X,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new Fe(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Cn:Ye,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let mt=u.state.transmissionRenderTarget[j.id],wt=j.viewport||I;mt.setSize(wt.z*x.transmissionResolutionScale,wt.w*x.transmissionResolutionScale);let Dt=x.getRenderTarget(),It=x.getActiveCubeFace(),kt=x.getActiveMipmapLevel();x.setRenderTarget(mt),x.getClearColor(k),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Mt&&ct.render($);let Ht=x.toneMapping;x.toneMapping=qn;let Nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),Ct===!0&&J.setGlobalState(x.clippingPlanes,j),Dn(C,$,j),Lt.updateMultisampleRenderTarget(mt),Lt.updateRenderTargetMipmap(mt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let fe=0,Ee=X.length;fe<Ee;fe++){let ye=X[fe],pe=ye.object,Ot=ye.geometry,Se=ye.material,se=ye.group;if(Se.side===ve&&pe.layers.test(j.layers)){let je=Se.side;Se.side=Be,Se.needsUpdate=!0,fn(pe,$,j,Ot,Se,se),Se.side=je,Se.needsUpdate=!0,ee=!0}}ee===!0&&(Lt.updateMultisampleRenderTarget(mt),Lt.updateRenderTargetMipmap(mt))}x.setRenderTarget(Dt,It,kt),x.setClearColor(k,D),Nt!==void 0&&(j.viewport=Nt),x.toneMapping=Ht}function Dn(C,X,$){let j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,mt=C.length;q<mt;q++){let wt=C[q],Dt=wt.object,It=wt.geometry,kt=wt.group,Ht=wt.material;Ht.allowOverride===!0&&j!==null&&(Ht=j),Dt.layers.test($.layers)&&fn(Dt,X,$,It,Ht,kt)}}function fn(C,X,$,j,q,mt){C.onBeforeRender(x,X,$,j,q,mt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(x,X,$,j,C,mt),q.transparent===!0&&q.side===ve&&q.forceSinglePass===!1?(q.side=Be,q.needsUpdate=!0,x.renderBufferDirect($,X,j,q,C,mt),q.side=_n,q.needsUpdate=!0,x.renderBufferDirect($,X,j,q,C,mt),q.side=ve):x.renderBufferDirect($,X,j,q,C,mt),C.onAfterRender(x,X,$,j,q,mt)}function dn(C,X,$){X.isScene!==!0&&(X=ht);let j=Rt.get(C),q=u.state.lights,mt=u.state.shadowsArray,wt=q.state.version,Dt=P.getParameters(C,q.state,mt,X,$),It=P.getProgramCacheKey(Dt),kt=j.programs;j.environment=C.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(C.isMeshStandardMaterial?ae:Wt).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",st),kt=new Map,j.programs=kt);let Ht=kt.get(It);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===wt)return Jn(C,Dt),Ht}else Dt.uniforms=P.getUniforms(C),C.onBeforeCompile(Dt,x),Ht=P.acquireProgram(Dt,It),kt.set(It,Ht),j.uniforms=Dt.uniforms;let Nt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=J.uniform),Jn(C,Dt),j.needsLights=di(C),j.lightsStateVersion=wt,j.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.lightProbe.value=q.state.probe,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.directionalShadowMap.value=q.state.directionalShadowMap,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotShadowMap.value=q.state.spotShadowMap,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMap.value=q.state.pointShadowMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=Ht,j.uniformsList=null,Ht}function Tr(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Ss.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Jn(C,X){let $=Rt.get(C);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.batchingColor=X.batchingColor,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.instancingMorph=X.instancingMorph,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function Er(C,X,$,j,q){X.isScene!==!0&&(X=ht),Lt.resetTextureUnits();let mt=X.fog,wt=j.isMeshStandardMaterial?X.environment:null,Dt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bi,It=(j.isMeshStandardMaterial?ae:Wt).get(j.envMap||wt),kt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ht=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!$.morphAttributes.position,ee=!!$.morphAttributes.normal,fe=!!$.morphAttributes.color,Ee=qn;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=x.toneMapping);let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pe=ye!==void 0?ye.length:0,Ot=Rt.get(j),Se=u.state.lights;if(Ct===!0&&(K===!0||C!==T)){let Xe=C===T&&j.id===M;J.setState(j,C,Xe)}let se=!1;j.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Se.state.version||Ot.outputColorSpace!==Dt||q.isBatchedMesh&&Ot.batching===!1||!q.isBatchedMesh&&Ot.batching===!0||q.isBatchedMesh&&Ot.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ot.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ot.instancing===!1||!q.isInstancedMesh&&Ot.instancing===!0||q.isSkinnedMesh&&Ot.skinning===!1||!q.isSkinnedMesh&&Ot.skinning===!0||q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null||Ot.envMap!==It||j.fog===!0&&Ot.fog!==mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==J.numPlanes||Ot.numIntersection!==J.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Nt||Ot.morphNormals!==ee||Ot.morphColors!==fe||Ot.toneMapping!==Ee||Ot.morphTargetsCount!==pe)&&(se=!0):(se=!0,Ot.__version=j.version);let je=Ot.currentProgram;se===!0&&(je=dn(j,X,q));let Vi=!1,Qe=!1,Cs=!1,be=je.getUniforms(),rn=Ot.uniforms;if(Et.useProgram(je.program)&&(Vi=!0,Qe=!0,Cs=!0),j.id!==M&&(M=j.id,Qe=!0),Vi||T!==C){Et.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),be.setValue(z,"projectionMatrix",C.projectionMatrix),be.setValue(z,"viewMatrix",C.matrixWorldInverse);let Ze=be.map.cameraPosition;Ze!==void 0&&Ze.setValue(z,nt.setFromMatrixPosition(C.matrixWorld)),Ut.logarithmicDepthBuffer&&be.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&be.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Qe=!0,Cs=!0)}if(q.isSkinnedMesh){be.setOptional(z,q,"bindMatrix"),be.setOptional(z,q,"bindMatrixInverse");let Xe=q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),be.setValue(z,"boneTexture",Xe.boneTexture,Lt))}q.isBatchedMesh&&(be.setOptional(z,q,"batchingTexture"),be.setValue(z,"batchingTexture",q._matricesTexture,Lt),be.setOptional(z,q,"batchingIdTexture"),be.setValue(z,"batchingIdTexture",q._indirectTexture,Lt),be.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(z,"batchingColorTexture",q._colorsTexture,Lt));let on=$.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&tt.update(q,$,je),(Qe||Ot.receiveShadow!==q.receiveShadow)&&(Ot.receiveShadow=q.receiveShadow,be.setValue(z,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(rn.envMap.value=It,rn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(rn.envMapIntensity.value=X.environmentIntensity),Qe&&(be.setValue(z,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&fi(rn,Cs),mt&&j.fog===!0&&B.refreshFogUniforms(rn,mt),B.refreshMaterialUniforms(rn,j,L,Z,u.state.transmissionRenderTarget[C.id]),Ss.upload(z,Tr(Ot),rn,Lt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ss.upload(z,Tr(Ot),rn,Lt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&be.setValue(z,"center",q.center),be.setValue(z,"modelViewMatrix",q.modelViewMatrix),be.setValue(z,"normalMatrix",q.normalMatrix),be.setValue(z,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Xe=j.uniformsGroups;for(let Ze=0,Ba=Xe.length;Ze<Ba;Ze++){let pi=Xe[Ze];Bt.update(pi,je),Bt.bind(pi,je)}}return je}function fi(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function di(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,X,$){let j=Rt.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Rt.get(C.texture).__webglTexture=X,Rt.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let $=Rt.get(C);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0};let Ln=z.createFramebuffer();this.setRenderTarget=function(C,X=0,$=0){R=C,y=X,w=$;let j=!0,q=null,mt=!1,wt=!1;if(C){let It=Rt.get(C);if(It.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(It.__webglFramebuffer===void 0)Lt.setupRenderTarget(C);else if(It.__hasExternalTextures)Lt.rebindTextures(C,Rt.get(C.texture).__webglTexture,Rt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Nt=C.depthTexture;if(It.__boundDepthTexture!==Nt){if(Nt!==null&&Rt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(C)}}let kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(wt=!0);let Ht=Rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[X])?q=Ht[X][$]:q=Ht[X],mt=!0):C.samples>0&&Lt.useMultisampledRTT(C)===!1?q=Rt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[$]:q=Ht,I.copy(C.viewport),G.copy(C.scissor),F=C.scissorTest}else I.copy(lt).multiplyScalar(L).floor(),G.copy(_t).multiplyScalar(L).floor(),F=Vt;if($!==0&&(q=Ln),Et.bindFramebuffer(z.FRAMEBUFFER,q)&&j&&Et.drawBuffers(C,q),Et.viewport(I),Et.scissor(G),Et.setScissorTest(F),mt){let It=Rt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,$)}else if(wt){let It=X;for(let kt=0;kt<C.textures.length;kt++){let Ht=Rt.get(C.textures[kt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+kt,Ht.__webglTexture,$,It)}}else if(C!==null&&$!==0){let It=Rt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(C,X,$,j,q,mt,wt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){Et.bindFramebuffer(z.FRAMEBUFFER,It);try{let kt=C.textures[Dt],Ht=kt.format,Nt=kt.type;if(!Ut.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-j&&$>=0&&$<=C.height-q&&(C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt),z.readPixels(X,$,j,q,xt.convert(Ht),xt.convert(Nt),mt))}finally{let kt=R!==null?Rt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,X,$,j,q,mt,wt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It)if(X>=0&&X<=C.width-j&&$>=0&&$<=C.height-q){Et.bindFramebuffer(z.FRAMEBUFFER,It);let kt=C.textures[Dt],Ht=kt.format,Nt=kt.type;if(!Ut.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt),z.readPixels(X,$,j,q,xt.convert(Ht),xt.convert(Nt),0);let fe=R!==null?Rt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,fe);let Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Uh(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.deleteBuffer(ee),z.deleteSync(Ee),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,$=0){let j=Math.pow(2,-$),q=Math.floor(C.image.width*j),mt=Math.floor(C.image.height*j),wt=X!==null?X.x:0,Dt=X!==null?X.y:0;Lt.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,wt,Dt,q,mt),Et.unbindTexture()};let Fa=z.createFramebuffer(),As=z.createFramebuffer();this.copyTextureToTexture=function(C,X,$=null,j=null,q=0,mt=null){mt===null&&(q!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=q,q=0):mt=0);let wt,Dt,It,kt,Ht,Nt,ee,fe,Ee,ye=C.isCompressedTexture?C.mipmaps[mt]:C.image;if($!==null)wt=$.max.x-$.min.x,Dt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,kt=$.min.x,Ht=$.min.y,Nt=$.isBox3?$.min.z:0;else{let on=Math.pow(2,-q);wt=Math.floor(ye.width*on),Dt=Math.floor(ye.height*on),C.isDataArrayTexture?It=ye.depth:C.isData3DTexture?It=Math.floor(ye.depth*on):It=1,kt=0,Ht=0,Nt=0}j!==null?(ee=j.x,fe=j.y,Ee=j.z):(ee=0,fe=0,Ee=0);let pe=xt.convert(X.format),Ot=xt.convert(X.type),Se;X.isData3DTexture?(Lt.setTexture3D(X,0),Se=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Lt.setTexture2DArray(X,0),Se=z.TEXTURE_2D_ARRAY):(Lt.setTexture2D(X,0),Se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let se=z.getParameter(z.UNPACK_ROW_LENGTH),je=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Vi=z.getParameter(z.UNPACK_SKIP_PIXELS),Qe=z.getParameter(z.UNPACK_SKIP_ROWS),Cs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ye.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,kt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Nt);let be=C.isDataArrayTexture||C.isData3DTexture,rn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let on=Rt.get(C),Xe=Rt.get(X),Ze=Rt.get(on.__renderTarget),Ba=Rt.get(Xe.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let pi=0;pi<It;pi++)be&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(C).__webglTexture,q,Nt+pi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(X).__webglTexture,mt,Ee+pi)),z.blitFramebuffer(kt,Ht,wt,Dt,ee,fe,wt,Dt,z.DEPTH_BUFFER_BIT,z.NEAREST);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Rt.has(C)){let on=Rt.get(C),Xe=Rt.get(X);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Fa),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,As);for(let Ze=0;Ze<It;Ze++)be?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,q,Nt+Ze):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,q),rn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.__webglTexture,mt,Ee+Ze):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xe.__webglTexture,mt),q!==0?z.blitFramebuffer(kt,Ht,wt,Dt,ee,fe,wt,Dt,z.COLOR_BUFFER_BIT,z.NEAREST):rn?z.copyTexSubImage3D(Se,mt,ee,fe,Ee+Ze,kt,Ht,wt,Dt):z.copyTexSubImage2D(Se,mt,ee,fe,kt,Ht,wt,Dt);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rn?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Se,mt,ee,fe,Ee,wt,Dt,It,pe,Ot,ye.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,mt,ee,fe,Ee,wt,Dt,It,pe,ye.data):z.texSubImage3D(Se,mt,ee,fe,Ee,wt,Dt,It,pe,Ot,ye):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,ee,fe,wt,Dt,pe,Ot,ye.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,ee,fe,ye.width,ye.height,pe,ye.data):z.texSubImage2D(z.TEXTURE_2D,mt,ee,fe,wt,Dt,pe,Ot,ye);z.pixelStorei(z.UNPACK_ROW_LENGTH,se),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,je),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Cs),mt===0&&X.generateMipmaps&&z.generateMipmap(Se),Et.unbindTexture()},this.initRenderTarget=function(C){Rt.get(C).__webglFramebuffer===void 0&&Lt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Lt.setTextureCube(C,0):C.isData3DTexture?Lt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Lt.setTexture2DArray(C,0):Lt.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){y=0,w=0,R=null,Et.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var ki=new Map;async function gu(){let i=JSON.parse(window.surfaceParts.join(""));window.surfaceParts=[],i.fronts=window.cityArt[0],i.trees=window.cityArt[1],i.stores=window.shops,await Promise.all(Object.entries(i).map(async([n,s])=>{let r=new Image;r.src=s,await r.decode();let o=new me(r);o.wrapS=o.wrapT=Si,!n.endsWith("nor_gl")&&!n.endsWith("Rough")&&(o.colorSpace=de),o.anisotropy=4,o.needsUpdate=!0,ki.set(n,o)}));let t=ki.get("skysky"),e=ki.get("citysky");return t.mapping=e.mapping=li,{sky:t,city:e}}var Zg={linen:[.72,1.88,.74,.17],wood:[1.42,1.25,.65,.26],floor:[2.9,1.8,.51,.4],cement:[2.5,1.82,.91,.58],plaster:[2,.84,1,.04],brick:[2.1,1.5,.92,.91],tile:[2.05,3.35,.78,.53],road:[3.4,1.46,.95,.74]};function ll(i,t="#ffffff"){let[e,n,s,r]=Zg[i],o={wood:"oak",floor:"plank",tile:"paving"}[i]||i,a=new jt({color:new Jt(t).multiplyScalar(n),map:ki.get(o+"Diffuse"),normalMap:ki.get(o+"nor_gl"),normalScale:new Tt(r,r),roughnessMap:ki.get(o+"Rough"),roughness:s});return a.customProgramCacheKey=()=>i,a.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 #ifdef USE_INSTANCING
 vec3 meters=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec3 side=abs(normal);
 vec2 measure=side.y>.7?meters.xz:side.x>.7?meters.zy:meters.xy;
 vec2 atlasUv=uv*measure/${e.toFixed(3)};
 vMapUv=vNormalMapUv=vRoughnessMapUv=atlasUv;
 #endif`);let l=o==="linen"?"vec3(1.25,1.,.74)":o==="plaster"?"vec3(1.,1.08,1.24)":"vec3(1.)";c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 diffuseColor.rgb*=${l};
 ${o==="plaster"?"diffuseColor.rgb=mix(diffuse, diffuseColor.rgb,.13);":""}`)},a}function xu(i="#87a9bf",t=1){return new jt({color:i,metalness:.72,roughness:.09,envMapIntensity:1.1,opacity:t,transparent:t<1,depthWrite:t===1})}function Mr(i,t,e,n,s){let r=new _e(1,1,t,e),o=r.attributes.position;for(let l=0;l<=e;l++)for(let h=0;h<=t;h++){let f=h/t,p=l/e;o.setXYZ(l*(t+1)+h,...s(f,p))}r.computeVertexNormals();let a=ll("linen",n);a.side=ve;let c=new Kt(r,a);c.castShadow=c.receiveShadow=!0,i.add(c)}function _u(i,t,e){for(let n of[-1,1])Mr(i,112,26,e,(s,r)=>{let o=Math.sin(s*46+Math.sin(s*17)*.31+r*.51);return[n*(t-.068-s*(.47+.13*r)),2.41-2.39*r+.025*Math.sin(s*15)*r,.24+.078*o+.024*Math.sin(s*92+r)+r*.035]})}function vu(i,t,e,n){let s=t/2;function r(o,a){let c=(o-.5)*(t+.25),l=a*(e-.25)-e/2-.09,h=Math.max(0,Math.abs(c)-s+.01)*1.84+Math.max(0,-l-e/2+.01)*1.59,f=Math.sin(19*c+a*6)*.009+Math.cos(5*c-8*a)*.016+Math.sin(15*c+a*21)*.005+.013*Math.sin(61*a+4*Math.sin(c*20))*Math.pow(Math.abs(c)/s,3)+.004*Math.sin(c*49+a*36);return[ce.clamp(c,-s-.038,s+.038)+Math.sin(l*30)*h*.042,.63+f-h+.047*Math.exp(-Math.pow((a-.93)*47,2)),Math.max(l,-e/2-.049)]}Mr(i,92,95,"#fff8e7",r),Mr(i,88,32,n,(o,a)=>{let[c,l,h]=r(o,.12+a*.28);return[c*1.014,l+.019+.004*Math.cos(o*34),h+.013*Math.cos(o*6)]});for(let o of[.15,.36])Mr(i,76,3,"#dbc3a0",(a,c)=>{let[l,h,f]=r(a,o+c*.006);return[l*1.018,h+.036,f+.013*Math.cos(a*6)]});for(let o=0;o<(t>1.23?2:1);o++){let a=t>1.23?(o-.5)*t*.47:0,c=new oe;c.position.set(a,.69,.672),c.rotation.x=-.26,c.rotation.y=o?.09:-.045;for(let l of[-1,1])Mr(c,48,24,"#fff9ea",(h,f)=>{let p=h*2-1,d=f*2-1,_=Math.pow(Math.max(0,1-p*p)*(1-d*d),.53);return[p*.308,l*_*(.122+.011*Math.sin(f*47+h*31)*(1-_)),d*.206]});i.add(c)}}var cl=new Map;function $e(i,t,e=1,n=1){let s=[i,t,e,n].join("/");if(cl.has(s))return cl.get(s);let r=ki.get(i).image,o=document.createElement("canvas"),a=r.width/2,c=r.height/(i==="stores"?4:2);o.width=a-4,o.height=c-4,o.getContext("2d").drawImage(r,t%2*a+2,Math.floor(t/2)*c+2,a-4,c-4,0,0,a-4,c-4);let l=new Hn(o);l.colorSpace=de,l.wrapS=l.wrapT=Si,l.anisotropy=4,l.repeat.set(e,n);let h=i==="trees",f=new jt({map:l,roughness:.83,side:h?ve:_n,alphaTest:h?.34:0,emissiveMap:l,emissiveIntensity:h?.28:i==="stores"?.9:.14,emissive:16777215});return cl.set(s,f),f}function hl(i,t,e,n,s,r){let o=$e("trees",r%2);for(let a=0;a<3;a++){let c=new _e(s*.93,s),l=new Kt(c,o);l.position.set(t,e+s*.498,n),l.rotation.y=a*Math.PI/3+.073*r,l.receiveShadow=l.castShadow=!0,i.add(l)}}function yu(i,t,e,n,s,r=5){let{box:o,rand:a}=t;for(let c of[-1,1]){let l=e/2+.38;for(let h=0;h<r;h++){let f=1+Math.floor(a()*1.95),p=1+Math.floor(a()*3),d=f*(7.1+a()*2),_=p*(8+a()*2.5),v=c*(l+d/2),m=s-a()*2.2,u=$e("fronts",(h+(c>0?1:3))%4,f,p);o(i,u,v,n+3.24+_/2,m-6,d,_,12),o(i,"#a39d91",v,n+3.2+_,m-6,d+.14,.22,12.22),o(i,"#aba59e",v+.64,n+3.88+_,m-5,2.54,1.16,3.14),o(i,$e("stores",(h*3+(c>0?1:0))%8,f),v,n+1.6,m-4,d,3.24,8.1),o(i,"#64564b",v,n+3.13,m+.22,d+.06,.15,.61);for(let S=0;S<=f;S++)o(i,"#53473e",v-d*.5+S*d/f,n+1.6,m+.07,.17,3.15,.23);h%2===0&&hl(i,v,n,m+2.87,5+a()*2.8,h/2),l+=d+.12+a()*.58}}}var Sr=new V;function un(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Sr.copy(t),Sr[n]=0,Sr.normalize();let l=.5*o/(o+a),h=1-Sr.angleTo(i)/c;return Math.sign(Sr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ca=class i extends Tn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,_=f.length/6,v=new V,m=.5/o;for(let u=0,S=0;u<f.length;u+=3,S+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/_)){case 0:v.set(1,0,0),d[S+0]=un(v,l,"z","y",r,n),d[S+1]=1-un(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[S+0]=1-un(v,l,"z","y",r,n),d[S+1]=1-un(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[S+0]=1-un(v,l,"x","z",r,t),d[S+1]=un(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[S+0]=1-un(v,l,"x","z",r,t),d[S+1]=1-un(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[S+0]=1-un(v,l,"x","y",r,t),d[S+1]=1-un(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[S+0]=un(v,l,"x","y",r,t),d[S+1]=1-un(v,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function We(){let i=796,t=()=>(i=i*16807%2147483647)/2147483647,e=new Map,n=new Map,s=new Tn,r=new Ca(1,1,1,2,.09),o=new nr(.5,.5,1,18),a=new Sn(.5,9,7);function c(g,x,b){let y=document.createElement("canvas");y.width=g,y.height=x,b(y.getContext("2d"),g,x);let w=new Hn(y);return w.colorSpace=de,w.anisotropy=4,w}function l(g){if(g?.isMaterial)return g;if(!e.has(g)){let b=g.startsWith("+")?new ge({color:g.slice(1)}):new jt({color:g,roughness:.76});e.set(g,b)}return e.get(g)}function h(g,x="#ffffff"){let b=g+x;return e.has(b)||e.set(b,ll(g,x)),e.get(b)}function f(g,x="#f7deaa",b="#143634"){return new ge({map:c(1024,160,y=>{y.fillStyle=b,y.fillRect(0,0,1024,160),y.font="bold 78px sans-serif",y.fillStyle=x,y.textAlign="center",y.textBaseline="middle",y.shadowColor=x,y.shadowBlur=14,y.fillText(g,512,86,952)})})}let p=new Te;function d(g,x,b,y,w,R,M,T,I,G=0,F=0){let k=l(b);n.has(g)||n.set(g,new Map);let D=n.get(g),U=k.uuid+x.uuid;D.has(U)||D.set(U,{shape:x,mat:k,sets:[]}),p.position.set(y,w,R),p.scale.set(M,T,I),p.rotation.set(0,G,F),p.updateMatrix(),D.get(U).sets.push(p.matrix.clone())}let _=(g,...x)=>d(g,s,...x),v=(g,...x)=>d(g,r,...x),m=(g,...x)=>d(g,o,...x);function u(g,x,b,y,w){m(g,h("cement","#cda587"),x,b+w*.14,y,w*.245,w*.28,w*.245),m(g,"#684835",x,b+w*.279,y,w*.22,.012,w*.22),m(g,h("cement","#cca487"),x,b+w*.266,y,w*.269,w*.033,w*.269),m(g,"#5d4934",x,b+w*.49,y,.026,w*.48,.026);for(let R=0;R<39;R++){let M=R*2.4,T=w*(.06+.11*t());d(g,a,["#537443","#296040","#88a857"][R%3],x+T*Math.cos(M),b+w*(.48+.4*t()),y+T*Math.sin(M),w*.086,w*.32,w*.012,-M,-.4-t())}}function S(){for(let[g,x]of n)for(let{shape:b,mat:y,sets:w}of x.values()){let R=new Mn(b,y,w.length);w.forEach((M,T)=>R.setMatrixAt(T,M)),R.receiveShadow=!0,R.castShadow=!y.isMeshBasicMaterial&&!y.transparent,g.add(R)}n.clear()}return{box:_,soft:v,tube:m,pot:u,finish:S,texture:h,bedding:vu,curtains:_u,glazing:xu,streetscape:yu,tree:hl,sign:f,rand:t,canvas:c,leaf:(g,...x)=>d(g,a,...x)}}function Mu(i,t,e,n){let s=t.frame(e,3),r=new oe,o=We();r.position.set(s.x-7.27*s.sin,s.y+.979,s.z-7.27*s.cos),r.rotation.y=s.yaw,i.add(r);let a=["\u6B66\u8535\u306E\u591A\u6469\u5DDD","\u99FF\u6CB3\u306E\u8336\u7551","\u8EAB\u5EF6\u5DDD\u306E\u5411\u3053\u3046","\u54C1\u5DDD\u306E\u5FA1\u6BBF\u5C71","\u5C71\u4E0B\u767D\u96E8","\u9060\u6C5F\u306E\u5C71\u4E2D","\u4F43\u5CF6\u306E\u821F"],c=["\u5DDD\u3092\u6E21\u308B\u821F\u306E\u5148\u306B\u3001\u767D\u3044\u5C71\u3002","\u8336\u7551\u306E\u7DD1\u3092\u8D8A\u3048\u3066\u3001\u5BCC\u58EB\u3092\u63A2\u3059\u3002","\u6D41\u308C\u308B\u5DDD\u3068\u3001\u52D5\u304B\u306A\u3044\u5C71\u3002","\u685C\u306E\u5411\u3053\u3046\u3001\u9060\u304F\u306E\u7A1C\u7DDA\u3002","\u4E00\u679A\u306E\u4E2D\u306B\u3001\u6674\u5929\u3068\u96F7\u96E8\u3002","\u5927\u304D\u306A\u6881\u306E\u9699\u9593\u3092\u306E\u305E\u3044\u3066\u3002","\u5E06\u67F1\u306E\u9593\u304B\u3089\u6D6E\u304B\u3076\u5BCC\u58EB\u3002"];o.soft(r,"#14383c",0,.009,0,.686,.018,.334);for(let b of[-1,1]){o.box(r,"#d2b98b",b*.167,.03,0,.325,.026,.316);for(let y=0;y<4;y++)o.box(r,"#aa8d5d",b*.167,.022+y*.005,0,.3258,8e-4,.317)}o.box(r,"#ad3125",-.16,.017,.177,.032,.002,.062),o.finish();let l=n.map(({image:b},y)=>[-1,1].map(w=>{let R=o.canvas(768,736,M=>{M.fillStyle="#f6ecd0",M.fillRect(0,0,768,736);for(let I=0;I<37e3;I++)M.fillStyle=I%2?"#4423130a":"#fff9de2f",M.fillRect(o.rand()*768,o.rand()*736,2.4,1.3);if(M.textAlign="center",M.fillStyle="#242b29",w<0)M.font="32px serif",M.fillText("\u845B \u98FE \u5317 \u658E\u3000\uFF0F\u3000\u51A8 \u5DBD \u4E09 \u5341 \u516D \u666F",384,112),M.fillStyle="#a53d2a",M.fillRect(352,183,64,64),M.fillStyle="#fff7e2",M.font="bold 38px serif",M.fillText("\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03"[y+1],384,228),M.fillStyle="#153139",M.font="bold 68px serif",M.fillText(a[y],384,376),M.font="33px serif",M.fillText(c[y],384,483),M.font="26px serif",M.fillText("\u3057\u307E\u306A\u307F\u6587\u5EAB   \u30FB   \u5C3E\u9053",384,652);else{let I=668*b.height/b.width;M.drawImage(b,50,355-I/2,668,I),M.font="26px serif",M.fillText("The Met   /   Public Domain     "+window.prints[y].id,384,664)}let T=M.createLinearGradient(w<0?768:0,0,w<0?686:82,0);T.addColorStop(0,"#4d2c11a1"),T.addColorStop(.58,"#4d2c1110"),T.addColorStop(1,"#fffaf900"),M.fillStyle=T,M.fillRect(0,0,768,736)});return R.anisotropy=8,new ge({map:R})})),h=.33,f=.316,p=new _e(h,f,40,1);p.rotateX(-Math.PI/2);let d=l[0].map((b,y)=>{let w=new Kt(p,b);return w.position.set((y-.5)*h,.044,0),r.add(w),w}),_=p.clone(),v=_.clone();v.setIndex([..._.index.array].reverse());for(let b=0;b<v.attributes.uv.count;b++)v.attributes.uv.setX(b,1-v.attributes.uv.getX(b));let m=[_,v].map(b=>{let y=new Kt(b,l[0][0]);return y.visible=!1,y.frustumCulled=!1,r.add(y),y}),u=0,S=0;function g(b){S=ce.clamp(S+b,0,l.length-1)}function x(b,y,w){if(r.visible=b,!b)return;u=w?S:u+ce.clamp(S-u,-y*1.68,y*1.68);let R=Math.floor(u),M=Math.ceil(u),T=u-R;d[0].material=l[R][0],d[1].material=l[M][1],m[0].material=l[R][1],m[1].material=l[M][0];for(let k of m)k.visible=R!==M;if(R===M)return;let I=Math.PI*ce.smoothstep(T,0,1),G=0,F=.045;for(let k=0;k<=40;k++){if(k){let D=I+.64*Math.sin(I)*(.5-(k-.5)/40);G+=Math.cos(D)*h/40,F+=Math.sin(D)*h/40}for(let D of m){let U=D.geometry.attributes.position;for(let Z of[k,k+41])U.setX(Z,G),U.setY(Z,F);U.needsUpdate=!0}}}return{get title(){return a[S]},get note(){return c[S]},change:g,update:x,get turning(){return S!==u},get page(){return S+1},length:l.length}}function Su(i,t,e,n){let s=t.frame(e,3),r=new oe,o=We();r.position.set(s.x,s.y,s.z),r.rotation.y=s.yaw,i.add(r);let a=new oe;a.position.set(2.098,1.169,-5.3),a.rotation.y=-Math.PI/2,r.add(a);let c=(H,nt=.3,it=0)=>new jt({color:H,roughness:nt,metalness:it,envMapIntensity:1.28}),l=new fr(16771012,1.19,1.8,.72,.56,2);l.target.position.set(0,.03,0),a.add(l.target),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.near=.1,l.shadow.bias=-22e-5,l.shadow.normalBias=59e-5,l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!0,l.position.set(-.48,.58,-.24),a.add(l);let h=c(12093260,.21,.75),f=c(16773835,.53),p=c(15591893,.21),d=o.texture("wood","#77351c"),_=o.texture("linen","#efe2c6"),v=c(1271141,.15),m=c(9777673,.114),u=c(11669264,.14);v.map=o.canvas(768,384,H=>{let nt=H.createLinearGradient(0,0,0,384);for(let[it,ht]of[[0,"#c6bb95"],[.35,"#fbffea"],[.72,"#bfebdd"],[1,"#5d7c81"]])nt.addColorStop(it,ht);H.fillStyle=nt,H.fillRect(0,0,768,384);for(let it=0;it<320;it++)H.fillStyle=it%2?"#ffedc407":"#3526090d",H.fillRect(0,o.rand()*384,768,o.rand()*4);for(let it=0;it<10200;it++)H.fillStyle=it%7?"#ffefc53a":"#2f220eb0",H.beginPath(),H.arc(o.rand()*768,o.rand()*384,o.rand()**3*1.6,0,Math.PI*2),H.fill()}),v.bumpMap=v.map,v.bumpScale=32e-5;function S(H,nt,it,ht,Mt){let Gt=new Kt(nt,H);return Gt.position.set(it,ht,Mt),a.add(Gt),Gt.castShadow=Gt.receiveShadow=!0,Gt}let g=(H,nt,it,ht,Mt)=>S(H,new Ci(nt.map(([Gt,z])=>new Tt(Gt,z)),72),it,ht,Mt),x=(H,nt,it,ht,Mt,Gt)=>{let z=S(H,new Ri(nt,it,10,72),ht,Mt,Gt);z.rotation.x=Math.PI/2},b=(H,nt,it)=>S(H,new ri(new Wn(nt.map(ht=>new V(...ht))),35,it,10),0,0,0);o.soft(a,d,0,.011,0,.645,.023,.43),o.box(a,_,0,.024,0,.592,.002,.378);for(let H of[-1,1])o.soft(a,d,0,.022,H*.208,.64,.021,.014),o.soft(a,d,H*.315,.022,0,.014,.021,.421);let y=.123,w=-.029;function R(H,nt,it){g(p,[[0,0],[.052,0],[it*.85,.01],[it,.023],[it,.026],[it*.91,.025],[it*.72,.011],[.04,.008],[0,.008]],H,.025,nt),x(h,it-.002,.0013,H,.051,nt),x(v,it-.01,.001,H,.049,nt)}R(y,w,.106),g(v,[[0,0],[.036,0],[.036,.006],[.041,.009],[.049,.013],[.056,.023],[.063,.044],[.066,.082],[.067,.088],[.066,.09],[.062,.09],[.061,.086],[.058,.046],[.047,.022],[0,.02]],y,.034,w),x(h,.065,.0016,y,.123,w),b(v,[[y+.061,.105,w],[y+.096,.106,w],[y+.104,.089,w],[y+.086,.063,w],[y+.056,.057,w]],.0067);let M=S(new jt({map:n,roughness:.32,bumpMap:n,bumpScale:12e-5}),new er(.062,72),y,.117,w);M.rotation.x=-Math.PI/2;let T=-.133,I=-.021;R(T,I,.121),g(m,[[0,0],[.074,.001],[.074,.004],[0,.004]],T,.034,I);let G=c(16768923,.27);G.map=o.canvas(768,512,H=>{let nt=H.createLinearGradient(0,0,0,512);for(let[it,ht]of[[0,"#91300a"],[.36,"#b74916"],[.46,"#f1a44b"],[.58,"#fff6d2"],[.9,"#ffe9c1"],[1,"#a74114"]])nt.addColorStop(it,ht);H.fillStyle=nt,H.fillRect(0,0,768,512);for(let it=0;it<9e3;it++)H.fillStyle=it%5?"#bb773413":"#62230438",H.beginPath(),H.arc(768*o.rand(),512*o.rand(),o.rand()**4*1.77,0,Math.PI*2),H.fill()}),G.bumpMap=G.map,G.bumpScale=19e-5,g(G,[[0,0],[.057,0],[.058,.003],[.046,.081],[.044,.085],[0,.086]],T,.038,I),g(m,[[.047,0],[.046,.007],[.044,.009],[0,.009]],T,.115,I);for(let H=0;H<13;H++){let nt=H*2.39996,it=.005+.042*o.rand()**3,ht=[0,.1,.55,.94,1].map(Mt=>{let Gt=.0466+.15*Mt*it,z=nt+Mt*.04;return[T+Gt*Math.cos(z),.116-Mt*it,I+Gt*Math.sin(z)]});b(m,ht,5e-4+o.rand()*85e-5)}let F=[];for(let H=0;H<=64;H++){let nt=H/64,it=nt*6.9*Math.PI,ht=.027*(1-nt);F.push(new V(T+ht*Math.cos(it),.132+.046*nt,I+ht*Math.sin(it)))}let k=new ri(new Wn(F),152,.012,36),D=k.attributes.position,U=new V,Z=new V;for(let H=0;H<=152;H++){U.copy(k.parameters.path.getPointAt(H/152));for(let nt=0;nt<=36;nt++){let it=H*37+nt;Z.fromBufferAttribute(D,it).sub(U),Z.multiplyScalar((1+.19*Math.sin(nt*Math.PI/3+H*.14))*(1-.72*(H/152)**7)),D.setXYZ(it,U.x+Z.x,U.y+Z.y,U.z+Z.z)}}k.computeVertexNormals(),S(f,k,0,0,0),S(u,new Sn(.018,48,32),T,.185,I).scale.set(1,.92,1.02);for(let H=0;H<135;H++){let nt=o.rand()*Math.PI*2,it=.002+o.rand()*.0027;o.leaf(a,H%2?"#c28132":"#8c4a21",T+(.076+o.rand()*.016)*Math.cos(nt),.043,I+(.076+o.rand()*.016)*Math.sin(nt),it,it*.68,it*1.47,nt)}b(c(5452050),[[T,.195,I],[T+.01,.22,I],[T+.021,.23,I-.018]],.0015);let Q=c(13947069,.17,.83),at=g(Q,[[0,0],[.009,.001],[.014,.003],[.018,.006],[.019,.009],[.0186,.0096],[.0175,.0086],[.013,.004],[.008,.002],[0,.001]],-.074,.026,.141);at.scale.x=1.6;for(let H of[-.075,.07])o.leaf(a,Q,H+.042,.034,.141,.017,.006,.017);o.soft(a,Q,.041,.033,.141,.187,.007,.014),o.soft(a,Q,.12,.033,.141,.047,.008,.021);let lt=o.canvas(128,128,H=>{let nt=H.createRadialGradient(64,64,0,64,64,64);nt.addColorStop(0,"#25180fed"),nt.addColorStop(.58,"#25180fbc"),nt.addColorStop(1,"#25180f00"),H.fillStyle=nt,H.fillRect(0,0,128,128)});for(let[H,nt,it,ht=it]of[[-.074,.141,.083,.047],[.035,.141,.218,.025],[.115,.141,.07,.034],[y,w,.236],[T,I,.271]]){let Mt=S(new ge({map:lt,transparent:!0,depthWrite:!1}),new _e(it,ht),H,.026,nt);Mt.rotation.x=-Math.PI/2,Mt.castShadow=!1}let _t=-.356;g(v,[[.025,0],[.04,.037],[.04,.068],[.018,.115],[.019,.139],[.015,.139]],_t,0,-.29);for(let H=0;H<6;H++){let nt=_t+Math.sin(H*2.3)*.093,it=.276+H*.026;b(c(6574884),[[_t,.104,-.29],[_t,.16,-.29],[nt,it,-.285]],.0016);for(let ht=0;ht<3;ht++)o.leaf(a,ht===1?"#537c26":"#304b27",nt+.021*(ht-1),it+ht*.014,-.285,.025,.066,.01,H*.92,(1-ht)*.84)}let Vt=new ge({map:o.canvas(512,638,H=>{H.fillStyle="#dfc697",H.fillRect(0,0,512,638),H.textAlign="center",H.fillStyle="#5c351a",H.font="42px serif",H.fillText("\u5C3E\u9053\u73C8\u7432",256,100),H.fillRect(55,147,402,3),H.font="italic 34px serif",H.fillText("Coffee & Pudding",256,229),H.font="bold 52px serif",H.fillText("\u81EA\u5BB6\u88FD\u30D7\u30EA\u30F3",256,354),H.font="30px serif",H.fillText("\u307B\u308D\u82E6\u3044\u30AB\u30E9\u30E1\u30EB\u3068",256,442),H.fillText("\u5B63\u7BC0\u306E\u679C\u5B9F",256,493),H.fillRect(55,548,402,2)})});o.box(a,Vt,.265,.122,-.302,.193,.244,.009,-.22),o.finish();let qt=new Ie({transparent:!0,depthWrite:!1,side:ve,uniforms:{t:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float t;void main(){
 float h=q.y, u=q.x-.5;float w=t*1.3-h*5.;
 float x=u+.087*sin(w)+.024*sin(w*3.+t);
 float d=smoothstep(0.,.12,h)*(1.-smoothstep(.2,1.,h));
 float s=exp(-250.*x*x)+.62*exp(-196.*pow(abs(u-.14*cos(w*1.6)),2.));
 gl_FragColor=vec4(1.,.94,.82,.147*d*s);
 }`}),Ct=S(qt,new _e(.165,.232,1,1),y,.234,w);Ct.castShadow=!1;let K=a.getWorldPosition(new V);return(H,nt,it)=>(r.visible=Math.abs(H-e)<14,qt.uniforms.t.value=nt*.001,l.visible=r.visible&&it.distanceToSquared(K)<16,l.visible&&l.shadow.needsUpdate)}function bu(i,t,e){let n=new Fe(768,432,{type:i.extensions.has("EXT_color_buffer_float")?Cn:Ye}),s=new Ae;s.layers.set(5);let r=new V,o=new cn,a=new re,c=new re,l={wetImage:{value:n.texture},wetProjection:{value:new ne},wetness:{value:0}},h=-1/0;function f(v){if(v.userData.pavement)return;v.userData.pavement=!0;let m=v.onBeforeCompile,u=v.customProgramCacheKey();v.customProgramCacheKey=()=>u+"-wet",v.onBeforeCompile=(S,g)=>{m.call(v,S,g),Object.assign(S.uniforms,l),S.vertexShader=`varying vec3 wetPosition;
`+S.vertexShader.replace("#include <project_vertex>",`
       #include <project_vertex>
       vec4 wp=vec4(transformed,1.);
       #ifdef USE_INSTANCING
        wp=instanceMatrix*wp;
       #endif
       wetPosition=(modelMatrix*wp).xyz;`),S.fragmentShader=`
        uniform sampler2D wetImage;
        uniform mat4 wetProjection;
        uniform float wetness;
        varying vec3 wetPosition;
        float speckle(vec2 p){
          vec3 a=fract(p.xyx*.1031);
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        float grain(vec2 p){
          vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
          return mix(mix(speckle(i),speckle(i+vec2(1.,0.)),u.x),mix(speckle(i+vec2(0.,1.)),speckle(i+1.),u.x),u.y);
        }
        `+S.fragmentShader.replace("#include <opaque_fragment>",`
         vec4 mirror=wetProjection*vec4(wetPosition,1.);
         vec2 at=.5+.5*mirror.xy/max(.01,mirror.w);
         vec3 eye=cameraPosition-wetPosition;
         vec3 wn=inverseTransformDirection(normal,viewMatrix);
         float strength=wetness*smoothstep(.68,.94,wn.y)*(1.-smoothstep(23.,47.,length(eye)));
         if(strength>.001){
           vec2 uv=wetPosition.xz;
           vec2 nm=texture2D(normalMap,vNormalMapUv).xy-.5;
           float level=grain(uv*.62)*.47+grain(uv*1.76)*.23+grain(uv*7.91)*.2+grain(uv*31.)*.1;
           float water=smoothstep(.35,.65,level);
           float seam=1.-smoothstep(.016,.18,dot(nm,nm));
           float gloss=mix(.22,.97,water)*seam;
           vec2 warp=vec2(grain(uv*61.),grain(uv*84.))-.5;
           at+=(warp*.009+nm*.056+vec2(grain(uv*4.2)-.5)*.008)*(1.25-.75*gloss);
           float edge=smoothstep(0.,.061,min(min(at.x,at.y),min(1.-at.x,1.-at.y)));
           vec2 dx=vec2(.0017,.0121)*(1.24-gloss);
           vec3 sampleColor=texture2D(wetImage,at).rgb*.36;
           sampleColor+=(texture2D(wetImage,at+dx).rgb+texture2D(wetImage,at-dx).rgb)*.21;
           sampleColor+=(texture2D(wetImage,at+2.4*dx).rgb+texture2D(wetImage,at-2.4*dx).rgb)*.11;
           float fresnel=pow(1.-clamp(dot(wn,normalize(eye)),0.,1.),3.);
           outgoingLight*=1.-strength*(.24+.42*gloss);
           outgoingLight+=min(vec3(3.),sampleColor)*strength*(.068+.35*gloss)*edge*(.42+fresnel);
         }
         #include <opaque_fragment>`)}}function p(v){v.isMesh&&!v.material.userData?.pavement&&v.layers.enable(5)}function d(v){for(let m of v)m.traverse(p)}function _(v,m,u,S){if(l.wetness.value=u,!u||!S&&v-h<30)return;i.domElement.width<768?n.setSize(384,216):n.setSize(768,432),h=v,s.position.copy(e.position),s.position.y=m*2-e.position.y,e.getWorldDirection(r),r.y*=-1,s.up.set(0,-1,0),s.lookAt(r.add(s.position)),s.updateMatrixWorld(),s.projectionMatrix.copy(e.projectionMatrix),o.normal.set(0,1,0),o.constant=-m+.045,o.applyMatrix4(s.matrixWorldInverse),a.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let x=s.projectionMatrix.elements;c.set((Math.sign(a.x)+x[8])/x[0],(Math.sign(a.y)+x[9])/x[5],-1,(1+x[10])/x[14]),a.multiplyScalar(2/a.dot(c)),x[2]=a.x,x[6]=a.y,x[10]=a.z+1,x[14]=a.w,l.wetProjection.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let b=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(n),i.render(t,s),i.setRenderTarget(null),i.shadowMap.needsUpdate=b}return{coat:f,register:d,render:_}}function wu(i,t){let e=We(),n=new oe;i.add(n);let s={value:0};function r(v,m){let u=e.canvas(256,384,g=>{let x=g.createLinearGradient(0,0,0,384);x.addColorStop(0,m),x.addColorStop(.28,v),x.addColorStop(.54,"#fff0c5"),x.addColorStop(.82,v),x.addColorStop(1,m),g.fillStyle=x,g.fillRect(0,0,256,384);for(let b=0;b<4e3;b++)g.fillStyle=e.rand()>.5?"#ffffff26":"#540f0e0c",g.fillRect(e.rand()*256,e.rand()*384,1+e.rand()*4,.6+e.rand()*4);g.fillStyle="#451c1366";for(let b=0;b<32;b++)g.fillRect(0,12*b,256,1.9);g.strokeStyle=m,g.lineWidth=4;for(let b=-1;b<=4;b++)for(let y=0;y<3;y++)for(let w=0;w<4;w++)g.beginPath(),g.arc(b*64+y%2*32,304+y*21,8+8*w,Math.PI,Math.PI*2),g.stroke()});return new jt({color:15241552,map:u,emissiveMap:u,emissive:m==="#682018"?16737585:16759399,emissiveIntensity:2.72,roughness:.79})}let o=r("#f5c98a","#914a1e"),a=r("#f66d38","#682018"),c=new jt({side:ve,color:10432547,roughness:.65});c.onBeforeCompile=v=>{v.uniforms.windTime=s,v.vertexShader=`uniform float windTime;
`+v.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float tail=1.-uv.y;
     float beat=windTime*2.1+instanceMatrix[3].z*.79;
     transformed.x+=tail*.044*sin(beat);
     transformed.z+=tail*.046*sin(beat-3.*tail);
     `)};let l="#2c2120",h="#dcac6c",f="#342c29",p=[];for(let v=0;v<=28;v++){let m=v/28,u=.083+.115*Math.pow(Math.sin(m*Math.PI),.57)+.003*(v%2);p.push(new Tt(u,(m-.5)*.48))}let d=new Ci(p,24),_=[];for(let v=0;v<20;v++){let m=t.streetStart+13.8+12*v,u=t.frame(m,3),S=new oe;n.add(S),S.position.set(u.x,u.y,u.z),S.rotation.y=u.yaw;let g=new Te,x=[[],[]],b=[],y=w=>4.418+.069*w*w;for(let w=-4;w<=4;w++){let R=w*.708,M=y(R)-.414-.073*Math.cos(w*2.16+v),T=(w+v)%3===0?1:0;e.tube(S,f,0,(y(R)+M)/2,R,.008,y(R)-M,.008),e.tube(S,l,0,M+.245,R,.174,.058,.174),e.tube(S,l,0,M-.244,R,.161,.051,.161),e.tube(S,h,0,M-.272,R,.127,.021,.127),g.position.set(0,M,R),g.updateMatrix(),x[T].push(g.matrix.clone()),g.position.y=M-.39,g.rotation.y=1.16+.33*Math.cos(w),g.updateMatrix(),b.push(g.matrix.clone()),w!==4&&e.box(S,f,0,.5*(y(R)+y(R+.708)),R+.354,.727,.017,.014,-Math.PI/2,Math.atan2(y(R+.708)-y(R),.708))}for(let[w,R,M]of[[d,a,x[0]],[d,o,x[1]],[new _e(.073,.232,1,5),c,b]]){let T=new Mn(w,R,M.length);M.forEach((I,G)=>T.setMatrixAt(G,I)),S.add(T)}e.finish(),_.push({g:S,distance:m})}return(v,m,u)=>{s.value=v/1e3,n.visible=u;for(let{g:S,distance:g}of _)S.visible=Math.abs(m-g)<76}}async function Tu(){async function i(n,s){let r=new Image;return r.src=n,await r.decode(),Array.from({length:4},(o,a)=>{let c=new me(r);return c.colorSpace=de,c.anisotropy=8,c.repeat.set(.489,.489),c.offset.set(a%2*.5+.005,a<2?.505:.005),c.needsUpdate=!0,new jt({map:c,emissiveMap:c,emissive:16770766,emissiveIntensity:s?1.25:a%2===0?.41:.04,roughness:.68})})}let[t,e]=await Promise.all([i(window.stock,!0),i(window.windows,!1)]);return{stock:t,windows:e}}function Eu(i,t,e,n){let s=We(),{box:r,tube:o,texture:a,leaf:c,soft:l}=s,h=a("wood","#6a3824"),f=a("wood","#cc905a"),p="#283332",d=new jt({color:13032677,roughness:.22}),_=new jt({color:13596208,roughness:.19}),v=a("linen","#f9deb1"),m=new jt({color:10976075,metalness:.68,roughness:.26}),u=new jt({color:16760952,emissive:16752973,emissiveIntensity:5}),S=new jt({color:16760178,emissive:16767114,emissiveIntensity:2.1}),g=["#853321","#244552","#435549","#d9bf94","#86582a","#b3966c","#34333e"],x=s.glazing("#9ba4a0",.104),b=[];function y(F,k){let D=t.frame(F,3),U=new oe;return U.position.set(D.x,D.y,D.z),U.rotation.y=D.yaw+(k>0?Math.PI:0),i.add(U),b.push({g:U,distance:F}),U}function w(F,k,D,U,Z=3.24){o(F,p,k,(D+Z)/2,U,.013,Z-D,.013),o(F,m,k,D+.16,U,.067,.17,.067),c(F,u,k,D-.026,U,.224,.225,.224);for(let L=0;L<6;L++)o(F,L===5?S:p,k,D+.14-.022*L,U,.116+.058*L,.027,.116+.058*L)}function R(F,k,D,U,Z,L=0){for(let Q=0;Q<Z;Q++){let lt=.225+s.rand()*.131,_t=k+Math.cos(L)*.117*Q,Vt=U-Math.sin(L)*.117*Q,qt=g[Math.floor(s.rand()*g.length)];for(let Ct=-1;Ct<=1;Ct++){let K=lt+(Ct===0?0:s.rand()*.064-.032),H=.117/3;r(F,Ct===0?qt:g[Math.floor(s.rand()*g.length)],_t+Ct*H*Math.cos(L),D+K/2,Vt-Ct*H*Math.sin(L),H-.002,K,.213+s.rand()*.019,L)}for(let Ct of[.057,lt-.043])r(F,m,_t+.111*Math.sin(L),D+Ct,Vt+.111*Math.cos(L),.117-.024,.011,.006,L)}}function M(F,k,D,U,Z){if(Z===1){R(F,k-.58,D,U,11);return}for(let L=-3;L<=3;L++){let Q=k+.175*L;if(Z===3)o(F,_,Q,D+.116,U,.134,.231,.134),o(F,m,Q,D+.261,U,.055,.071,.055),o(F,v,Q,D+.106,U,.136,.082,.136);else if(Z===2){let at=1+Math.floor(s.rand()*4);for(let lt=0;lt<at;lt++){let _t=D+.04+lt*.054;c(F,d,Q,_t,U,.162,.091,.162),o(F,p,Q,_t+.024,U,.15,.009,.15)}}else o(F,L%2?d:f,Q,D+.078,U,.149,.155,.149),o(F,m,Q,D+.165,U,.159,.036,.159),o(F,v,Q,D+.069,U,.15,.062,.15)}}function T(F){let k=a("floor","#d5a277");e.coat(k),r(F,k,0,-.098,-7.56,6,.2,8.04),r(F,h,0,3.45,-7.57,6,.32,8.13);for(let U=-4;U<=4;U++)r(F,f,U*.657,3.246,-7.47,.081,.13,7.73);r(F,h,0,1.65,-11.47,6,3.34,.2);for(let U of[-1,1]){r(F,e.stock[1],U*1.42,1.59,-11.26,2.81,3.18,.15),r(F,h,U*2.904,1.68,-7.6,.19,3.44,7.6);for(let Z=0;Z<3;Z++)r(F,e.stock[1],U*2.74,1.51,-5.12-Z*2.46,2.47,2.94,.142,-U*Math.PI/2),r(F,f,U*2.586,1.54,-3.94-Z*2.46,.35,3.12,.107);for(let Z=0;Z<7;Z++)r(F,h,U*2.579,.23+Z*.414,-7.61,.414,.048,7.6),Z%2===0&&R(F,U*2.56,.256+Z*.414,-8.22-U*1.39,24,-U*Math.PI/2);r(F,h,U*1.947,1.52,-3.923,1.91,3.04,.153),r(F,e.stock[1],U*1.947,1.47,-3.812,1.75,2.69,.114),r(F,x,U*1.947,1.51,-3.723,1.79,2.85,.046),r(F,m,U,1.49,-3.85,.058,2.97,.218);for(let Z=0;Z<3;Z++)w(F,U*1.64,2.59,-5-Z*2.76)}r(F,f,0,1.232,-11.03,5.48,.08,.56),R(F,-2.51,1.28,-10.943,44);for(let U=0;U<3;U++){let Z=[-1.17,.38,1.27][U];w(F,Z,2.26,-7.44),r(F,h,Z,.435,-7.51,.16,.87,.62)}l(F,f,0,.918,-7.51,2.74,.12,1.225);let D=["\u5CF6\u3092\u6E21\u308B","\u702C\u6238\u5185\u7D00\u884C","\u5742\u3068\u6D77","\u5C3E\u9053\u6563\u6B69"];for(let U=-4;U<=4;U++)for(let Z of[-1,1]){if(Z===1&&Math.abs(U)<2)continue;let L=1+Math.floor(s.rand()*6),Q=-7.48+Z*.286,at=U*.282;for(let lt=0;lt<L;lt++){let _t=1+lt*.055,Vt=(s.rand()-.5)*.17;r(F,"#ecdbbc",at,_t,Q,.244,.044,.349,Vt),r(F,g[(U+4+lt)%7],at,_t+.026,Q,.25,.009,.358,Vt)}Z===1&&U%2===0&&r(F,s.sign(D[(U/2+2)%4],"#362a22","#ecd8b3"),at,1.012+L*.055,Q+.125,.244,.078,.012)}for(let U=0;U<2;U++)s.pot(F,U?2:-2,0,U?-10.2:-4.74,1.53);r(F,s.sign("\u3057\u307E\u306A\u307F\u6587\u5EAB","#f3d8aa","#243738"),0,2.52,-11.04,1.87,.456,.086)}for(let F=0;F<41;F++){let k=t.streetStart+F*6+3;for(let D of[-1,1]){let U=y(k,D);if(D<0&&k===n){T(U),s.finish();continue}if(D<0&&F===3||(F*3+D)%8===2)continue;let Z=(F*3+(D===1?2:0))%8,L=[0,1,3,2,0,3,2,0][Z];r(U,e.stock[L],0,1.51,-6.93,5.92,3.06,.08),r(U,h,0,3.114,-5.45,6,.14,3.2),r(U,h,0,-.05,-5.45,6,.12,3.2);for(let Q of[-1,1])r(U,h,Q*2.954,1.48,-5.45,.1,3.087,3.2),w(U,Q*1.29,2.25,-4.77,3.12),r(U,f,Q*1.742,.617,-4.568,1.779,.091,.61),r(U,h,Q*1.742,.31,-4.568,1.734,.592,.56),M(U,Q*1.742,.664,-4.57,L),r(U,f,Q*1.742,1.36,-4.64,1.779,.048,.44),M(U,Q*1.742,1.389,-4.68,(L+2)%4),r(U,S,Q*1.742,1.324,-4.46,1.69,.019,.024);s.finish()}}let I=[0,1,2,3].map(()=>new ci(16756319,0,6,1.75));i.add(...I);let G=t.frame(n,3);return(F,k,D)=>{for(let{g:U,distance:Z}of b)U.visible=Math.abs(F-Z)<62;for(let[U,Z]of I.entries()){let L=Math.floor((F-t.streetStart)/6)+(U-1),Q=t.streetStart+6*L+3,at=1-ce.smoothstep(Math.abs(Q-F),4,9);Z.intensity=L<0||L>=41?0:(k?10:5.4)*at;let lt=t.frame(Q,3),_t=L%2===0?2.62:-2.62;if(Z.position.set(lt.x+_t*lt.sin,lt.y+2.33,lt.z+_t*lt.cos),D){let Vt=-(U>1?9.38:5.6),qt=U%2?1.46:-1.46;Z.position.set(G.x+qt*G.cos+Vt*G.sin,G.y+2.57,G.z-qt*G.sin+Vt*G.cos),Z.intensity=5.34}}}}var Pe={x:587,z:1280,yaw:.414},Ra=Math.cos(Pe.yaw),Ia=Math.sin(Pe.yaw);function Pa(i,t){return{x:(i-Pe.x)*Ra-(t-Pe.z)*Ia,z:(i-Pe.x)*Ia+(t-Pe.z)*Ra}}function Da(i,t){return{x:Pe.x+i*Ra+t*Ia,z:Pe.z-i*Ia+t*Ra}}var Zn=i=>4.11-Math.min(1,Math.max(0,(i-14)/71))*1.54,ws=[];for(let i of[-1,1]){ws.push([i*2.81,-23.55,.96,.99]),ws.push([i*8.62,-6.2,.43,.43]);for(let t of[23,37,51,65,79])ws.push([i*6.55,t,1.56,2.7]);for(let t of[15,32,49,66])ws.push([t*i,99,2.3,1.38]);for(let t of[117,134,151])ws.push([i*4.25,t,.72,.72])}function Jg(i,t){return(Math.abs(i)<3.44&&t>=-27.56&&t<-12||i>-28&&i<30&&t>-14.6&&t<=13.45||Math.abs(i)<9.6&&t>10&&t<96||Math.abs(i)<76&&t>90&&t<107.5||Math.abs(i)<4.91&&t>104&&t<162)&&!ws.some(([n,s,r,o])=>Math.abs(i-n)<r&&Math.abs(t-s)<o)}function br(i){return i.streetStart+9}function ul(i,t,e){let n=br(i),s=i.frame(n,3);return{x:s.x+t*s.cos-e*s.sin,z:s.z-t*s.sin-e*s.cos,height:s.y,s:n,yaw:s.yaw,book:!0}}function Au(i,t,e,n,s){let r=Pa(n,s);if(Jg(r.x,r.z))return{s:Math.max(0,r.x*(1-Math.min(1,Math.abs(r.z)/15))),height:Zn(r.z),port:r.z>12,plaza:!0,station:r.z<-14.7};if(r.z<-12&&Math.abs(r.x)<30)return null;if(Math.abs(n-954)<32&&Math.abs(s-594)<32){let S=$g(i,n,s);if(S)return S}function o(S,g){let x=i.frame(S,g),b=n-x.x,y=s-x.z;return{a:b*x.cos-y*x.sin,b:b*x.sin+y*x.cos,y:x.y}}let a=o(i.end,8);if(a.a>=-.6&&a.a<22.64&&Math.abs(a.b)<16.32)return a.a>4.36&&a.a<5.6&&Math.abs(a.b)>1.65||a.a>2.4&&a.a<10&&Math.abs(a.b)>10.5||a.a>12.35&&a.a<13.66&&Math.abs(a.b)>2.39&&Math.abs(a.b)<13.4?null:{height:a.y,s:i.end+Math.max(0,a.a),gallery:a.a>5};let c=o(br(i),3),l=Math.abs(c.a),h=-c.b;if(h>1.85&&h<10.52&&l<(h<4.33?.74:2.066))return h>6.56&&h<8.44&&l<1.622?null:{height:c.y,s:br(i),book:h>3.64};let f=o(e,3);if(Math.abs(f.a)<1.06&&f.b>=-8.7&&f.b<-1.5)return{height:f.y,s:e,room:-f.b};let{p,d}=t.nearest(n,s);if(!p||d>7)return null;let _=o(p.s,1),v=Math.max(0,Math.min(i.end,p.s+_.a)),m=o(v,1),u=v<i.streetStart?3.43:v<i.streetEnd?2.2:i.width(v)-.48;return Math.abs(m.b)>u||Math.abs(m.a)>1.15||v<.1&&m.a<-.2?null:{height:m.y,s:v,room:0}}function Cu(i,t,e,n,s){let r=Math.ceil(Math.hypot(e,n)/.095);for(let o=0;o<r;o++){let a=t.x+e/r,c=t.z+n/r;for(let[l,h]of[[a,c],[a,t.z],[t.x,c]]){let f=s(l,h);if(!(!f||Math.abs(f.height-t.height)>.47)){Object.assign(t,f,{x:l,z:h,port:!!f.port,book:!!f.book,spiral:!!f.spiral,station:!!f.station,gallery:!!f.gallery}),i.s=f.s,i.room=f.room||0;break}}}}var Ts={radius:8.5,centre:13.25,angle:Math.PI*1.68,drop:8.02,count:64};function Ru(i,t){let{radius:e,centre:n,angle:s,drop:r}=Ts,o=i.frame(i.marks.\u5C55\u671B\u53F0,3),a=t*s,c=Math.sin(a)*e,l=n-Math.cos(a)*e;return{x:o.x+c*o.cos+l*o.sin,z:o.z-c*o.sin+l*o.cos,height:o.y-r*t,yaw:o.yaw-a-Math.PI/2,s:o.s,spiral:!0}}function $g(i,t,e){let n=i.frame(i.marks.\u5C55\u671B\u53F0,3),s=(t-n.x)*n.cos-(e-n.z)*n.sin,r=(t-n.x)*n.sin+(e-n.z)*n.cos;if(Math.abs(s)<1.35&&r>1&&r<5.5&&(s<=0||r<Ts.centre-Ts.radius-.88))return{height:n.y,s:n.s,spiral:!0};let{radius:o,centre:a,angle:c,drop:l}=Ts,h=Math.atan2(s,a-r),f=(h<0?h+Math.PI*2:h)/c;return f>1||Math.abs(Math.hypot(s,r-a)-o)>1.04?null:{height:n.y-f*l,s:n.s,spiral:!0}}function Iu(i){let t=new Map;for(let n=0;n<=i.end;n+=1.6){let s=i.point(n);s.s=n;let r=s.x>>5,o=s.z>>5;for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++){let l=a+128*c;t.has(l)||t.set(l,[]),t.get(l).push(s)}}function e(n,s){let r=1e6,o,a=t.get((n>>5)+128*(s>>5));if(a)for(let c of a){let l=(n-c.x)**2+(s-c.z)**2;l<r&&(r=l,o=c)}return{d:Math.sqrt(r),p:o}}return e}function Pu(i){let t,e=!1,n,s,r,o,a,c,l=!1,h,f=0,p=0,d=0;function _(){n=new AudioContext,s=n.createGain(),s.gain.value=.32,s.connect(n.destination);let S=n.createBuffer(2,4*n.sampleRate,n.sampleRate);for(let x=0;x<2;x++){let b=S.getChannelData(x);for(let y=0;y<b.length;y++)b[y]=Math.random()*2-1}function g(x,b){let y=n.createBufferSource(),w=n.createBiquadFilter(),R=n.createGain();return y.buffer=S,y.loop=!0,w.type="bandpass",w.frequency.value=x,w.Q.value=b,R.gain.value=0,y.connect(w).connect(R).connect(s),y.start(0,Math.random()*3),R.gain}r=g(380,.71),o=g(1170,.64),a=g(94,1.87),c=g(514,1.15),t=g(2830,.52)}function v(S,g,x,b,y,w){let R=n.createOscillator(),M=n.createGain(),T=n.createStereoPanner();T.pan.value=w,R.frequency.setValueAtTime(g,S),R.frequency.exponentialRampToValueAtTime(x,S+b),M.gain.setValueAtTime(1e-4,S),M.gain.exponentialRampToValueAtTime(y,S+.016),M.gain.exponentialRampToValueAtTime(1e-4,S+b),R.connect(M).connect(T).connect(s),R.start(S),R.stop(S+b+.01)}i.hidden=!window.AudioContext,i.onclick=async()=>{n||_(),l=!l,l?await n.resume():await n.suspend(),h=null,i.setAttribute("aria-pressed",l),i.textContent=l?"\u97F3\u3092\u5207\u308B":"\u74B0\u5883\u97F3"},document.addEventListener("visibilitychange",()=>{l&&(document.hidden?n.suspend():n.resume())}),addEventListener("pagehide",()=>n?.close(),{once:!0});function m(S){if(!l||n.state!=="running")return;let g=n.currentTime;if(S==="page")t.cancelScheduledValues(g),t.setValueAtTime(1e-4,g),t.linearRampToValueAtTime(.091,g+.066),t.exponentialRampToValueAtTime(.02,g+.156),t.linearRampToValueAtTime(.059,g+.238),t.exponentialRampToValueAtTime(1e-4,g+.42);else if(S==="cup")v(g+.68,1812,1806,.21,.026,.28),v(g+.702,3279,3275,.18,.014,.27);else if(S==="bell")for(let[x,b]of[1174,1760,2348,3520].entries())v(g+.03*x,b,b*.998,.94-x*.146,.025/(1+x),-.5),v(g+.16+x*.022,b*.8,b*.799,.67-x*.12,.015/(1+x),-.4)}function u(S,g,x,b,y,w,R){if(R&&!e&&m("bell"),e=R,!l||n.state!=="running")return;let M=n.currentTime,T=b?1:x<180?.34:.06,I=.68+.15*Math.sin(M*.59)+.09*Math.sin(M*1.31);if(r.setTargetAtTime(y?.029:w?.37:.235*I,M,.36),o.setTargetAtTime((y?.03:T)*(.24+.111*Math.sin(M*1.27)+.051*Math.sin(M*2.9)),M,.18),a.setTargetAtTime(y?.035:.36*T,M,.52),h&&!w){let G=Math.hypot(S-h.x,g-h.z);G<1.15&&(d+=G),d>.73&&M-f>.26&&(c.cancelScheduledValues(M),c.setValueAtTime(.01,M),c.linearRampToValueAtTime(y?.15:.28,M+.016),c.exponentialRampToValueAtTime(1e-4,M+.16),v(M,b?169:115,68,.12,.079,Math.sin(M*3)*.24),f=M,d=0)}if(h={x:S,z:g},M>p&&!y){p=M+6+Math.random()*11;let G=Math.random()*1.6-.8;if(b)v(M,870,641,.57,.023,G),v(M+.38,972,716,.44,.016,G);else if(x>510)for(let F=0;F<3;F++)v(M+F*.155,2410+F*118,1870+F*260,.132,.021,G)}}return{update:u,action:m}}function Du(i,t){let e=new oe,n=We(),s=t.frame(t.marks.\u5C55\u671B\u53F0,3);e.position.set(s.x,s.y,s.z),e.rotation.y=s.yaw,i.add(e);let r=n.texture("cement","#ded6c7"),o="#d8dad6",{radius:a,centre:c,angle:l,drop:h,count:f}=Ts,p=(...d)=>n.box(e,...d);p(r,0,-.27,3.32,3.58,.52,3.18);for(let d=0;d<f;d++){let _=(d+.5)/f,v=_*l,m=Math.sin(v),u=-Math.cos(v),S=-h*d/f,g=(x,b,y,w,R,M=0)=>p(x,m*(a+M),S+b,c+u*(a+M),y,w,R,-v);if(g(r,-.28,.91,.56,2.83),g(r,.185,.84,1.47,.225,-1.31),g(o,1,.79,.092,.3,-1.31),d>1)for(let x=0;x<5;x++){let b=v+(x-2)*l/f/5;p(o,Math.sin(b)*(a+1.33),S+.52,c-Math.cos(b)*(a+1.33),.034,1.11,.053,-b)}if(d>1&&g(o,1.091,1.02,.069,.082,1.33),g(o,.75,.74,.063,.059,-1.15),d%9===4)for(let x of[-1,1])g(o,-6.4,.27,12.4,.27,x*.87)}for(let d of[-1,1]){p(o,d*1.68,.99,2.85,.058,.076,1.55);for(let _=0;_<10;_++)p(o,d*1.68,.5,2.31+_*.145,.031,.99,.03)}p(o,-1.67,.99,4.82,.058,.076,2.56);for(let d=0;d<18;d++)p(o,-1.67,.5,3.57+d*.145,.031,.99,.03);return p(r,-.835,-.28,5.36,1.68,.56,1.57),p(r,-.835,.185,6.03,1.68,1.47,.225),p(o,-.835,1,6.03,1.68,.092,.3),n.finish(),e}function Lu(i,t){let e=new oe,n=We();e.position.set(Pe.x,4.11,Pe.z),e.rotation.y=Pe.yaw,i.add(e);let s=(...g)=>n.box(e,...g),r=(...g)=>n.tube(e,...g),o=n.texture("cement","#d8d5d0"),a=n.texture("plaster","#ede7d8"),c=n.texture("tile","#cebda5"),l=n.texture("wood","#b58866"),h="#828c8c",f="#eaeee9",p="#3e4546",d="#404852",_=n.glazing("#90b2bd",.27),v=n.glazing("#7797a8",.55),m=new jt({emissive:"#fff0c9",emissiveIntensity:2.3,color:"#ffffff"}),S=((g,x=1024,b=192)=>new ge({map:n.canvas(x,b,g)}))(g=>{g.fillStyle="#bbbdb9",g.fillRect(0,0,1024,192),g.fillStyle="#105787",g.textAlign="center",g.font="bold 101px sans-serif",g.fillText("\u5C3E \u9053 \u99C5",512,133),g.font="600 49px sans-serif",g.fillText("ONOMICHI",181,120),g.fillText("STATION",827,120)});t.coat(c),s(c,0,-.225,-11,64,.43,51),s(p,0,3.97,-35,57,8,.31),s(p,0,7,-24.7,12,4,.24);for(let g=-8;g<9;g++)s(h,g*.57,7,-24.49,.054,3.41,.17),s(f,g*.57,2,-34.57,.081,3.21,.17);for(let g of[1.35,2.15,2.71])s(m,0,g,-34.63,10,.055,.09);for(let g of[-1,1])s(p,g*2.81,1.26,-23.55,.93,2.5,.84),s(n.sign(g===1?"\u304D\u3063\u3077":"\u3054\u6848\u5185"),g*2.81,2.33,-23.1,1.34,.31,.05),s(m,g*2.81,1.67,-23.1,.69,.63,.09),s(h,g*2.81,1.06,-22.99,.92,.21,.38),s(a,g*3.71,2.11,-25.45,.22,4.22,10.28);s(f,0,4.3,-27,57,.41,19),s(a,0,7,-30,57,5,10.5),s(d,0,9.62,-26.6,58,.29,21.4);for(let g of[-1,1]){s(o,g*28.4,4.3,-25,.32,8.6,20),s(a,g*17.4,6.81,-21.2,22.2,4.58,9),s(v,g*17.25,6.7,-16.56,22,3,.16),s(o,g*17.46,4.5,-25,22,1.27,19),s(c,g*17,2.34,-26.5,23,.26,.25);for(let b=0;b<=14;b++){let y=g*(5.77+1.53*b);s(f,y,6.54,-16.37,.105,3.64,.17),s(h,y,5.66,-15.88,.049,1.18,.049),s(p,y,5.16,-15.88,1.54,.075,.44)}for(let b=0;b<4;b++)s(h,g*17.3,5.46+.19*b,-15.85,23,.044,.044);for(let b=0;b<4;b++){let y=g*(7.52+b*5.89);s(o,y-g*2.96,2.05,-16,.64,4.1,1);for(let w=0;w<19;w++)s(f,y-g*2.96,.16+w*.194,-15.474,.638,.017,.044);s(_,y,1.96,-16.42,5.36,3.84,.042);for(let w of[.22,2.48,3.24,3.8])s(h,y,w,-16.31,5.53,.105,.13);for(let w of[-1.34,0,1.34])s(h,y+w,2,-16.31,.057,3.84,.14);if(s(g>0?l:f,y,2.92,-16.34,5.22,.56,.038),g<0)for(let[w,R]of["#dd6527","#168365","#a53119"].entries())s(R,y,2.78+w*.126,-16.3,5.2,.091,.029);s(t.stock[(b+(g<0?1:0))%4],y,1.96,-19.88,5.93,3.98,.132),s(l,y,.49,-17.88,5.28,.96,.75),s(p,y,.995,-17.88,5.42,.089,.89);for(let w=-2;w<=2;w++){let R=y+w*.92;s(m,R,2.28,-17.82,.171,.283,.171),r(p,R,3.09,-17.82,.025,1.47,.025),r(p,R,2.41,-17.82,.375,.079,.375);for(let M=-1;M<=1;M++)r(M===0?"#ad7341":f,R+M*.238,1.156,-17.7,.186,.22,.186),r(p,R+M*.238,1.29,-17.7,.121,.028,.121)}s(m,y,3.84,-18.3,4.61,.06,.16)}s(o,g*4.35,1.94,-16.15,.81,3.9,1.3),s(a,g*4.35,2.01,-18.7,.31,4.02,4.27);let x=g*8.62;r("#365350",x,2.71,-6.2,.107,5.42,.107),r("#365350",x,.66,-6.2,.26,1.32,.26);for(let b of[-1,1])s("#365350",x+b*.26,4.83,-6.2,.92,.065,.074,0,b*.91),r(m,x+b*.58,5.39,-6.2,.34,.53,.34),r("#365350",x+b*.58,5.12,-6.2,.41,.071,.41),r("#365350",x+b*.58,5.69,-6.2,.55,.107,.55),r("#365350",x+b*.58,5.81,-6.2,.31,.19,.31)}for(let g=0;g<14;g++)s(d,0,4.38+.146*g,-13.49-.314*g,58,.127,.38),s(p,0,4.44+.146*g,-13.44-.314*g,58,.038,.074);for(let g=-113;g<=113;g++)s("#555c61",g*.255,5.38,-15.52,4.72,.09,.076,Math.PI/2,.435);s(h,0,4.31,-13.42,58,.22,.28),s(f,0,4.14,-15.6,58,.14,4.73),s(o,0,3.73,-15.96,8.3,1.19,.45),s(S,0,3.59,-15.711,6.49,1.19,.052),s(n.glazing("#78979b",.81),0,7.86,-16,5.2,.12,12.3,Math.PI/2,.51);for(let g=-4;g<=4;g++)s(h,g*1.52,7.95,-16,.072,.17,5.29,Math.PI/2,.51);s(h,0,6.63,-13.71,12.48,.143,.18);for(let g=-2;g<=2;g++){let x=g*1.46;s(h,x,.48,-29.3,.33,.95,2.2),s(p,x,.96,-29.3,.35,.12,2.23),s("+#84eea5",x,.79,-28.18,.29,.09,.062)}s(n.sign("\u6539\u672D\u53E3    Tickets  /  Platforms","#edeee8","#183042"),0,2.58,-27.42,5.05,.66,.1);for(let g=0;g<=9;g++){let x=-17.2-g*1.67;s(m,0,4.04,x,7.97,.052,.125);for(let b of[-1,1])s(h,b*4.06,3.61,x,1.56,.102,.13,0,b*1.03)}for(let g=0;g<20;g++){let x=-22.1-g*.411;s(o,-8,.1+g*.163,x,2.34,.197,.46),s(f,-6,.239+g*.163,x,1.82,.064,.407),s(h,-5.13,.126+g*.081,x,.064,.237+g*.163,.408)}for(let g=0;g<7;g++){s(f,7,.16+g*.47,-24.5,5.7,.052,.84);for(let x=0;x<7;x++)s(h,4.34+x*.853,.38+g*.47,-24.54,.046,.453,.83);for(let x=0;x<34;x++)n.rand()>.28&&s([l,"#37516d","#894029",f,"#659c94"][x%5],4.53+x*.145,.33+g*.47,-24.32,.105,.3,.38)}for(let g=0;g<27;g++){s("#d8a32d",0,.014,-27+g*1.01,.37,.027,1.003);for(let x=-1;x<=1;x++)s("#ffcb43",x*.092,.031,-27+g*1.01,.036,.015,.917)}return n.finish(),e}function Nu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xe,l=0;for(let h=0;h<i.length;++h){let f=i[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let _=0;_<d.count;++_)f.push(d.getX(_)+h);h+=i[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Uu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][p]);let _=Uu(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Uu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ne(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,d=h.count;p<d;p++)for(let _=0;_<e;_++){let v=h.getComponent(p,_);a.setComponent(p+f,_,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Es=Math.PI*2,Kg=[[3363427,2436147,2955800,9654840],[13014114,2634055,2105121,2442309],[10042668,2569283,3614244,3681324],[4350041,3682868,2695975,12351824],[14540245,2766918,2236451,10775607],[2631730,10191721,4927527,6845042],[5791884,2697778,2629416,14398343]],fl=new Map,jg=new jt({roughness:.79,vertexColors:!0,side:ve});function Qg(i){let t=i%14;if(fl.has(t))return fl.get(t);let[e,n,s,r]=Kg[t%7],o=[13140056,14854786,13602930,11629652][t%4],a=t%2,c=t%3===1,l=t%4!==2,h=14933972,f=1710362,p={},d=[];function _(S,g,x=0,b=0,y=0){S.translate(x,b,y);let w=S.index?S.toNonIndexed():S;w.deleteAttribute("uv");let R=new Jt(g),M=new Float32Array(w.attributes.position.count*3);for(let T=0;T<M.length;T+=3)R.toArray(M,T);w.setAttribute("color",new Ne(M,3)),d.push(w)}function v(S){p[S]=Nu(d),d=[]}function m(S,g,x,b,y,w,R,M=0){let T=new Sn(1,12,9);T.scale(y,w,R),T.rotateX(M),_(T,S,g,x,b)}function u(S,g,x=0,b=0,y=0){let w=[],R=[];for(let I=0;I<g.length;I++){let[G,F,k,D=0]=g[I];for(let U=0;U<18;U++){let Z=Es*U/18,L=1+y*(Math.sin(Z*7+I*.47)+.4*Math.sin(5*Z-I));if(w.push(F*Math.cos(Z)*L,G,k*Math.sin(Z)*L+D),I){let Q=(I-1)*18+U,at=(I-1)*18+(U+1)%18;R.push(Q,Q+18,at,at,Q+18,at+18)}}}let T=new xe;T.setAttribute("position",new Zt(w,3)),T.setIndex(R),T.computeVertexNormals(),_(T,S,x,0,b)}u(e,[[-.09,.03,.025],[-.08,.187,.136],[-.061,.19,.14],[.024,.18,.129],[.05,.186,.13],[.125,.166,.119],[.26,.174,.13,.011],[.36,.195,.136,.012],[.447,.213,.107],[.48,.155,.083],[.512,.073,.068],[.52,.02,.02]],0,0,.026),u(o,[[.48,.061,.059],[.58,.063,.063],[.62,.054,.055]],0,.012),u(e,[[.458,.14,.105],[.508,.105,.088],[.556,.094,.084],[.559,.062,.061]]),m(f,0,.161,.129,.003,.242,.005);for(let S of[-1,1])m(e,S*.186,.416,.002,.068,.073,.082),l&&(m(r,S*.134,.339,.106,.027,.156,.023,-.19),m(r,S*.135,.455,0,.031,.053,.102));l&&(u(r,[[.06,.076,.034],[.078,.157,.073],[.13,.165,.079],[.389,.151,.085],[.435,.137,.058],[.46,.03,.015]],0,-.163,.019),m(r,0,.18,-.232,.138,.094,.04),m(f,0,.246,-.256,.11,.006,.007),m(15517854,0,.34,-.247,.035,.021,.007)),v("body"),u(o,[[-.138,.031,.041,.038],[-.123,.058,.064,.029],[-.059,.083,.096,.013],[.011,.088,.099],[.079,.084,.087],[.124,.036,.043],[.13,.002,.002]]),m(o,0,-.052,.11,.012,.023,.015,-.26);for(let S of[-1,1])m(o,S*.087,-.039,0,.014,.029,.018),m(4337453,S*.034,-.025,.104,.014,.0038,.0038),m(s,S*.033,-.005,.102,.019,.003,.004);m(8867140,0,-.093,.102,.023,.003,.002),m(s,0,.06,-.006,.101,.094,.116),m(s,0,-.017,-.061,.097,a?.19:.096,.067,.15);for(let S=0;S<14;S++){let g=S*.284-.24;m(s,.089*Math.cos(g),.026-.041*Math.sin(g),-.098*Math.sin(g),.018,a?.124:.052,.026,.19)}return a&&m(s,0,-.097,-.129,.056,.124,.055,.36),c&&(m(r,0,.095,0,.11,.079,.118),m(r,0,.064,.091,.102,.009,.106,.094)),v("face"),u(n,[[-.46,.056,.051],[-.422,.07,.071],[-.383,.074,.082,.012],[-.27,.085,.083],[-.123,.093,.107],[.005,.096,.106],[.054,.073,.067]],0,0,.026),v("thigh"),u(n,[[-.411,.049,.057],[-.38,.065,.073],[-.354,.058,.068],[-.312,.064,.071],[-.245,.058,.064],[-.143,.069,.074,-.012],[-.025,.064,.065],[.023,.069,.073],[.05,.05,.058]],0,0,.03),v("shin"),m(t%3?f:h,0,-.022,.054,.063,.059,.139),m(h,0,-.057,.055,.065,.018,.143),m(e,0,.001,.048,.051,.039,.055),v("shoe"),u(e,[[-.317,.045,.049],[-.285,.054,.062],[-.218,.066,.062],[-.11,.064,.068],[-.05,.076,.078],[.02,.062,.057]],0,0,.033),v("sleeve"),u(e,[[-.268,.041,.048],[-.236,.05,.054],[-.162,.05,.053],[-.07,.059,.065],[-.023,.059,.06],[.038,.047,.043]],0,0,.026),m(o,0,-.314,0,.03,.076,.041),m(o,0,-.301,.033,.023,.036,.023),v("hand"),fl.set(t,p),p}function tx(i){let t=Qg(i),e=new oe;function n(l,h,f,p,d){let _=new Kt(t[h],jg);return _.position.set(f,p,d),_.receiveShadow=!0,l.add(_),_}let s=n(e,"body",0,0,0),r=n(s,"face",0,.682,.04),o=[-1,1].map(l=>{let h=n(e,"thigh",l*.09,0,0),f=n(h,"shin",0,-.42,0),p=n(f,"shoe",0,-.402,0),d=n(s,"sleeve",l*.214,.415,0);d.rotation.z=.1*l;let _=n(d,"hand",0,-.29,0);return{thigh:h,shin:f,shoe:p,arm:d,hand:_}}),a=.935+.038*(i%4);e.scale.setScalar(a);function c(l,h){let f=l*h/(1.29*a)+i*.253,p=h?Math.cos(f*Es):0,d=h?.829-.019*Math.cos(f*Es*2):.872;s.position.y=d,s.rotation.y=-p*.122,s.rotation.x=.044+.01*Math.sin(2*l),r.rotation.y=.21*Math.sin(l*.82+i),r.rotation.x=.053+.025*Math.sin(l*1.3);for(let[_,{thigh:v,shin:m,shoe:u,arm:S,hand:g}]of o.entries()){let x=(f+_*.5)%1,b=x<.5?.5-x*2:-.5+.5*(1-Math.cos((x-.5)*Es)),y=x<.5?0:Math.sin((x-.5)*Es),w=h?.645*b:_?-.08:.08,R=d-.075-(h?.113*y:0),M=Math.acos(ce.clamp((R*R+w*w-.42**2-.402**2)/(2*.42*.402),-1,1));v.position.y=d,v.rotation.x=-Math.atan2(w,R)-Math.atan2(.402*Math.sin(M),.42+.402*Math.cos(M)),m.rotation.x=M,u.rotation.x=-v.rotation.x-M+(h?.26*y:0),S.rotation.x=.075+(h?.32*Math.cos(x*Es):0),g.rotation.x=-.21-.17*Math.max(-S.rotation.x,0)}}return{root:e,animate:c}}function Fu(i,t){let e=[],n=(c,l,h,f,p,d)=>{let _=tx(c);i.add(_.root),e.push({..._,area:l,along:h,side:f,speed:p,dir:d})};for(let c=0;c<23;c++)n(c,"arcade",8+c*37%223,c%2?1.43:-1.31,c%5===3?0:.92+c%4*.11,c%2?-1:1);for(let c=0;c<11;c++)n(c+4,"road",16+c*21,c%2?1.66:-2.17,c===1?0:1.15,c%2?-1:1);for(let c=0;c<12;c++)n(c+7,"slope",45+61*c,c%2?-.84:.8,.82,c%2?-1:1);for(let c of[[2,118,-1.22,1.09,1],[8,151,1.48,0,1],[3,122,-2.05,1.08,1],[5,147,2,1.12,-1],[7,36,-1.6,1,1],[4,76,2.3,1.2,-1],[10,97,-2.5,0,1]])n(c[0],"pier",...c.slice(1));for(let[c,l,h]of[[1,20,5],[10,20,-9],[5,19,-5],[3,18,-4.2]])n(c,"hall",l,h,0,1);for(let[c,l,h]of[[2,-5,-7],[6,8,-4],[11,8.8,-4.2],[9,-12,-3]])n(c,"plaza",l,h,0,1);let s=new _e(1,1);s.rotateX(-Math.PI/2);let r=new Mn(s,new Ie({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.018,.009,.004,.56*max(0.,1.-4.*dot(q,q)));}"}),e.length);r.frustumCulled=!1,i.add(r);let o=new ne;function a(c,l){return(c%l+l)%l}return(c,l)=>{let h=0;for(let{root:f,animate:p,area:d,along:_,side:v,speed:m,dir:u}of e){let S,g,x,b,y=c*m*u;if(d==="pier"||d==="plaza"){let R=d==="pier"?v:_,M=d==="pier"?a(_+y-16,140)+16:v;({x:S,z:x}=Da(R,M)),g=Zn(M),b=Pe.yaw+(u<0?Math.PI:0)}else{let R=d==="arcade"?t.streetStart+a(_+y,244):d==="road"?a(_+y,236):d==="hall"?t.end:t.streetEnd+a(_+y,750),M=t.frame(R,d==="hall"?8:1),T=d==="hall"?_:0;S=M.x+M.sin*v+M.cos*T,x=M.z+M.cos*v-M.sin*T,g=M.y+(T?.01:0),b=M.yaw+u*Math.PI/2}let w=Math.hypot(S-l.x,x-l.z,l.y-g);f.visible=w<69&&Math.hypot(S-l.x,x-l.z)>.56,f.visible&&(f.position.set(S,g,x),f.rotation.y=b,p(c,m),o.makeScale(.84,1,.73).setPosition(S,g+.023,x),r.setMatrixAt(h++,o))}r.count=h,r.instanceMatrix.needsUpdate=!0}}async function Bu(i,t){let e=new Image;e.src=window.evening,await e.decode();let n=new me(e);n.colorSpace=de,n.needsUpdate=!0,n.mapping=li;let s={day:{value:i.sky},dusk:{value:n},late:{value:0}},r=new Ie({depthWrite:!1,side:Be,uniforms:s,vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 ray;uniform sampler2D day,dusk;uniform float late;
 void main(){
 vec3 v=normalize(ray);
 vec2 uv=vec2(atan(v.z,v.x)*.15915494+.5,asin(clamp(v.y,-1.,1.))*.31830989+.5);
 vec3 clouds=texture2D(day,uv).rgb;
 vec3 eve=texture2D(dusk,vec2(fract(uv.x-.121),clamp(uv.y-.018,.5,1.))).rgb;
 vec3 sun=normalize(vec3(.18,mix(.32,.084,late),1.));
 float dist=length(v-sun);
 float high=smoothstep(.0,.5,v.y);
 vec3 sky=mix(mix(vec3(.7,.83,.9),clouds*1.21,smoothstep(.0,.2,v.y)),eve*mix(vec3(2.3,1.14,.72),vec3(.76,.66,.93),high),late);
 sky+=vec3(1.,.44,.12)*late*.13*clouds;
 vec3 hue=mix(vec3(1.,.93,.77),vec3(1.,.52,.21),late);
 sky+=hue*(.052/(dist+.043)+1.91*exp(-18.*dist)+18.*(1.-smoothstep(.012,.014,dist)));
 gl_FragColor=vec4(sky,1.);
 }`}),o=new Kt(new Sn(1,56,28),r);return o.frustumCulled=!1,o.renderOrder=-10,o.layers.enable(3),t.add(o),a=>{s.late.value=+a,t.environment=a?n:i.city,t.fog=new js(a?16758142:11587037,64e-5)}}function Ou(i,t,e){let n=new Tt,s=i.extensions.has("EXT_color_buffer_float")?Cn:Ye,r=new Fe(1,1,{type:s,depthTexture:new Ei(1,1,An),samples:Math.min(2,i.capabilities.maxSamples)}),o=new Fe(1,1,{type:s}),a=new Ti,c=new Di(-1,1,1,-1,0,1),l="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",h={source:{value:r.texture},z:{value:r.depthTexture},bloom:{value:o.texture},size:{value:n},inv:{value:e.projectionMatrixInverse},late:{value:0},inside:{value:0},focus:{value:0}},f=S=>new Ie({depthTest:!1,depthWrite:!1,vertexShader:l,fragmentShader:S,uniforms:h}),p=f(`varying vec2 v;uniform sampler2D source;uniform vec2 size;
 void main(){
 vec3 total=vec3(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
 vec3 c=texture2D(source,v+vec2(float(x),float(y))*2.3/size).rgb;
 total+=clamp(c-.79,0.,4.);}
 gl_FragColor=vec4(total/9.,1.);
 }`),d=f(`varying vec2 v;uniform sampler2D source,z,bloom;uniform vec2 size;uniform mat4 inv;uniform float late,inside,focus;
 vec3 point(vec2 p){
 vec4 q=inv*vec4(p*2.-1.,texture2D(z,p).r*2.-1.,1.);
 return q.xyz/q.w;
 }
 void main(){
 vec3 p=point(v),n=normalize(cross(dFdx(p),dFdy(p)));
 float dist=-p.z;
 float rad=mix(1.21,.58,inside);
 float pixel=clamp(rad*size.y/(dist*inv[1][1]*2.),3.,98.);
 float t=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 vec2 d=vec2(cos(t),sin(t));
 float ao=0.;
 if(dist<140.)for(int i=0;i<16;i++){
 d=mat2(-.73737,.67549,-.67549,-.73737)*d;
 float k=(float(i)+1.)/16.;
 vec3 vec=point(v+d*(1.8+pixel*k*k)/size)-p;
 float l=length(vec);
 ao+=max(.0,dot(n,vec)/max(l,.00001)-.065)*max(0.,1.-l/rad);
 }
 vec3 b=texture2D(bloom,v).rgb;
 vec2 dir=vec2(.0,1.);
 for(int i=0;i<12;i++){
 dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 b+=texture2D(bloom,v+dir*(6.+2.7*float(i))/size).rgb;
 }
 vec3 c=texture2D(source,v).rgb;
 vec2 s=vec2(1.,0.)/size;
 vec3 sharp=c*4.-texture2D(source,v+s).rgb-texture2D(source,v-s).rgb-texture2D(source,v+s.yx).rgb-texture2D(source,v-s.yx).rgb;
 c+=clamp(sharp,-c*.5,c*.65)*.14;
 // Defocus depends on diopter difference to the surface under the reticle.
 float plane=focus>0.?max(.25,-point(vec2(.5)).z):1.;
 float coc=focus*smoothstep(.27,.98,abs(1./plane-1./max(.1,dist)));
 if(coc>.001){
   vec3 acc=c;
   for(int j=0;j<22;j++){
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    acc+=texture2D(source,v+dir*sqrt(float(j)+1.)*vec2(size.y/size.x,1.)*.00155*coc).rgb;
   }
   c=acc/23.;
 }
 c*=clamp(1.-.18*ao,.3,1.)*mix(.91,1.13,inside);
 c+=b*(.013+.012*late);
 c*=1.11-.65*dot(v-.5,v-.5);
 vec3 mapped=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 mapped+=vec3(.004,.01,.016)*pow(1.-mapped.g,3.);
 gl_FragColor=vec4(mapped,1.);
 #include <colorspace_fragment>
 }`),_=new Kt(new _e(2,2),p);a.add(_);let v=1,m=0,u=0;return(S,g,x,b,y)=>{h.focus.value=y,x&&b>0&&(m=b>.041?m+1:0,u=b<.023?u+1:0,m>9&&(v=Math.max(.76,v-.12),m=0),u>60&&(v=Math.min(1,v+.12),u=0)),i.getDrawingBufferSize(n),x&&n.multiplyScalar(v).floor(),r.setSize(n.x,n.y),o.setSize(Math.ceil(n.x/6),Math.ceil(n.y/6)),h.late.value=+g,h.inside.value=+S,i.setRenderTarget(r),i.render(t,e),_.material=p,i.setRenderTarget(o),i.render(a,c),_.material=d,i.setRenderTarget(null),i.render(a,c)}}function zu(i){let t=new Kt(new _e(2048,2048),new Ie({uniforms:{photo:{value:i},time:{value:0},sunset:{value:0},reflection:{value:null},projection:{value:new ne},close:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;
 uniform float time,sunset,close;
 uniform sampler2D photo,reflection;
 uniform mat4 projection;
 float hash(vec2 p){
 vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){
 vec2 f=fract(p),j=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(j),hash(j+vec2(1.,0.)),f.x),mix(hash(j+vec2(0.,1.)),hash(j+1.),f.x),f.y);}
 void main(){
 vec3 eye=normalize(cameraPosition-p);
 float dist=distance(cameraPosition,p);
 float size=mix(1.,.047,smoothstep(50.,970.,dist));
 vec2 uv=p.xz*size;
 vec2 a=vec2(.83*uv.x+uv.y*.23,uv.y*2.47-uv.x*1.38);
 float wave=noise(a+vec2(.16,.38)*time)*.51+noise(a*2.05-vec2(.24,.5)*time)*.32+noise(uv*.45-time*.12)*.17;
 float crosswave=noise(a*3.51+vec2(.26,.82)*time)*.37+noise(a*1.44-time*.47)*.63;
 vec3 n=normalize(vec3((wave-.5)*.39,1.,(crosswave-.5)*.36));
 vec3 reflected=reflect(-eye,n);
 float ndotv=clamp(dot(n,eye),.0,1.);
 float fresnel=.072+.84*pow(1.-ndotv,3.3);
 float glint=max(.0,dot(reflected,normalize(vec3(.18,mix(.32,.084,sunset),1.))));
 vec3 blue=mix(vec3(.012,.074,.094),vec3(.034,.205,.227),wave);
 vec3 color=mix(blue,blue*vec3(.81,.52,.62),sunset);
 vec3 sky=mix(vec3(.35,.58,.84),vec3(.86,.28,.118),sunset);
 if(close>.0){
 vec4 hit=projection*vec4(p,1.);
 vec2 st=hit.xy/hit.w*.5+.5;
 vec2 warp=vec2(n.x,n.z)*vec2(.18,.34)*smoothstep(0.,3.,dist);
 vec3 mirror=texture2D(reflection,clamp(st+warp,.001,.999)).rgb;
 sky=mix(sky,mirror,close*(1.-smoothstep(110.,410.,dist)));
 }
 color=mix(color,sky,fresnel);
 float shimmer=pow(glint,22.);
 color+=mix(vec3(.9,.92,1.),vec3(1.,.52,.13),sunset)*(14.*pow(glint,1045.)+1.34*pow(glint,140.)+.16*shimmer);
 vec2 u=p.xz/2048.;
 float rim=smoothstep(0.,.12,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));
 vec3 local=texture2D(photo,vec2(u.x,1.-u.y)).rgb;
 vec3 air=mix(vec3(.48,.65,.74),vec3(.86,.44,.19),sunset);
 gl_FragColor=vec4(mix(mix(local*.78,color,rim),air,.38*smoothstep(650.,2150.,dist)),1.);}`}));return t.rotation.x=-Math.PI/2,t.position.set(1024,.19,1024),t}function ku(i,t,e,n){let s=new Fe(608,342),r=new Ae;r.layers.set(3);let o=new V,a=n.material.uniforms;a.reflection.value=s.texture;let c=-500;return(l,h,f)=>{if(a.time.value=l*.001,a.close.value=h?1:0,!h||!f&&l-c<64)return;c=l,r.position.copy(e.position),r.position.y=2*n.position.y-e.position.y,e.getWorldDirection(o),o.y*=-1,r.up.set(0,-1,0),r.lookAt(o.add(r.position)),r.projectionMatrix.copy(e.projectionMatrix),r.updateMatrixWorld(),a.projection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let p=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(s),i.render(t,r),i.setRenderTarget(null),i.shadowMap.needsUpdate=p}}var dl="#bc3d22",La="#1f5968",In="#f7efe3",Oe="#233338",Ua="#748389";var wr=[-1,1];function Vu(i,t){let e=new oe;e.position.set(Pe.x,0,Pe.z),e.rotation.y=Pe.yaw,i.add(e);let n=We(),s=(...m)=>n.box(e,...m),r=(...m)=>n.tube(e,...m),o=n.texture("cement","#c2b29d"),a=n.texture("wood","#a87951"),c=n.texture("floor","#c39871"),l=n.texture("tile","#e2d8c4");t(l),t(c);let h=new jt({emissive:"#ffb163",emissiveIntensity:3});function f(m,u,S){r(Oe,m,u+2.27,S,.091,4.55,.091),r(Oe,m,u+.41,S,.195,.82,.195),r(Oe,m,u+.82,S,.234,.05,.234),r(Oe,m,u+4.51,S,.67,.095,.67),r(h,m,u+4.32,S,.36,.32,.36),r(Oe,m,u+4.15,S,.43,.04,.43);for(let g of wr)r(Oe,m+g*.18,u+4.33,S,.025,.41,.025)}s(l,0,4.001,4.6,64,.21,18.8),s(l,0,3.241,49.5,71.1,.21,22,Math.PI/2,Math.atan(1.54/71)),s(o,0,1.11,96.6,164,2.91,23.5),s(l,0,2.55,96.55,164,.04,23.4);for(let m=0;m<113;m++){let u=108.45+m*.483;if(s(c,0,2.485,u,10.87,.167,.479),m%3===0)for(let S of[-4.55,4.55])r(Oe,S,2.574,u,.055,.012,.055)}function p(m,u,S,g){let x=new Wn([new V(m,3.55,u),new V(m+S*.5*(1-g),3.21,u+S*.5*g),new V(m+S*(1-g),3.55,u+S*g)]);return new ri(x,12,.037,6,!1)}let d=new jt({color:"#8d7456"});for(let m of wr){for(let u=0;u<=13;u++){let S=108.25+u*4.16,g=m*5.2;r(a,g,1.77,S,.35,3.99,.35),r(Oe,g,3.72,S,.39,.14,.39);for(let x=0;x<4;x++)r(d,g,3.28+x*.066,S,.396,.062,.396);u<13&&e.add(new Kt(p(g,S,4.16,1),d))}for(let u=0;u<=18;u++){let S=5.25+u*4;if(r(Oe,m*S,3.1,108,.089,1.1,.089),u<18)for(let g of[2.91,3.22,3.65])s(g>3.4?a:Ua,m*(S+2),g,108,4,.067,.071)}for(let u of[117,134,151])f(m*4.25,2.57,u),s(m<0?La:dl,m*3.88,5.23,u,.65,1.69,.034),s(Oe,m*3.87,6.12,u,.9,.046,.046);for(let u=0;u<69;u++)s(o,m*10,1.72,16+u,2.13,3.42-u*.045,1.01);for(let u of[15,32,49,66]){let S=u*m;f(S,2.57,94),s(o,S,2.84,99,4,.61,2.1),s("#476231",S,3.15,99,3.83,.09,1.94),n.tree(e,S,3,98.9,8.3+u%3,u%2);for(let g=0;g<5;g++)s(a,S,3.09,100.06+g*.102,3.86,.09,.096);for(let g of wr)s(Oe,S+g*1.4,2.81,100.32,.1,.56,.4)}for(let u of[23,37,51,65,79]){let S=m*6.55,g=Zn(u);s(o,S,g+.2,u,2.8,.52,4.78),s("#4c6830",S,g+.46,u,2.65,.085,4.63),n.tree(e,S,g+.35,u,7+u%3,u%3===0?2:1),f(S-m*1.33,g,u-2.22);for(let x=-3;x<=3;x++)s(a,S-m*1.41,g+.49,u+x*.42,.21,.06,.4)}for(let u=0;u<5;u++){let S=27+u*13;s($e("fronts",(u+(m>0?1:0))%4,2,1),m*21,7.24,S,13.4,9+3*(u%3),17,-m*Math.PI/2),s($e("stores",(u*3+(m+1))%8),m*12.43,4.79,S,12.9,3.78,.29,-m*Math.PI/2),s(Oe,m*11.43,6.78,S,2.36,.2,13.16)}}for(let m=0;m<5;m++)s(Oe,0,2.75+.21*m,162.55,10.45,.052,.055);for(let m of[-5.2,0,5.2])r(a,m,2,162.55,.24,3.35,.24);s(o,-37,2,74,43,2.1,27),s(In,-37,6,74,38,6,21),s(n.glazing("#577680"),-37,6.6,84.6,38,4.9,.45);for(let m=-9;m<=9;m++)s(Oe,-37+m*2,6.2,84.92,.1,5.83,.16);for(let m=0;m<4;m++)s(La,-51+m*9,9.51,74,11.95,.47,29,0,.16),s(In,-51+m*9,9.2,74,11.95,.085,29,0,.16);s(n.sign("\u5C3E \u9053 \u6E2F   /   ONOMICHI PORT","#fff5d8","#164354"),-37,7.76,85.18,16,1.85,.16),n.finish();let _=[];function v(m,u,S,g,x,b){let y=new oe,w=new oe;e.add(w),w.add(y),y.scale.setScalar(S);let R=(...F)=>n.box(y,...F),M=(...F)=>n.tube(y,...F),T=n.glazing("#304956"),I=[[-15,3.4],[-13,4.36],[6,4.36],[10,3.85],[13,2.44],[15,.1]];function G(F,k,D,U,Z){let L=[];for(let lt=0;lt<I.length-1;lt++){let[_t,Vt]=I[lt],[qt,Ct]=I[lt+1],K=(H,nt,it,ht)=>[H+nt*.26,nt,ht*it];for(let H of wr){let nt=K(_t,F,Vt*D,H),it=K(_t,k,Vt*U,H),ht=K(qt,k,Ct*U,H),Mt=K(qt,F,Ct*D,H);L.push(...nt,...it,...ht,...nt,...ht,...Mt)}}let Q=new xe;Q.setAttribute("position",new Zt(L,3)),Q.computeVertexNormals();let at=new Kt(Q,new jt({color:Z,side:ve}));at.castShadow=at.receiveShadow=!0,y.add(at)}G(-1,.5,.72,.88,Oe),G(.5,1.32,.88,1,x),G(1.32,1.59,1,1.02,In),R(x,-14.65,.7,0,.15,1.66,6.53),R(In,-2,1.57,0,24,.16,8.45),R(In,-1,3.14,0,17.76,3.18,6.65),R(x,-1,4.76,0,19.12,.24,7.99),R(In,3,5.95,0,7.24,2.19,5.24),R(In,3,7.05,0,8.12,.24,5.92);for(let F of wr){R(T,3,6.27,F*2.66,7.2,1.05,.077),R(T,3+F*3.66,6.27,0,.09,1.07,5.37);for(let k=-3;k<=3;k++)R(In,3+k,6.26,F*2.72,.064,1.15,.077);for(let k=-6;k<=6;k++)R(T,k*1.27-.91,3.49,F*3.39,1.16,1.29,.098),R(Oe,k*1.27-.91,2.74,F*3.39,1.16,.073,.081);for(let k=-11;k<9;k++)M(Ua,k,2.17,F*3.93,.047,1.14,.047);for(let k of[1.9,2.21,2.64])R(Ua,-1.4,k,F*3.93,19.6,.046,.051);for(let k of[-9,-4,1,6]){let D=new Kt(new Ri(.39,.117,10,28),new jt({color:2106153}));D.position.set(k,1.35,F*4.44),y.add(D)}R(n.sign("\u305B \u3068 \u3046 \u3061   SETOUCHI","#ffeabd","#153745"),-3,2.12,F*3.46,8.2,.79,.16,F===1?0:Math.PI)}for(let F of[-6,-4])M(Oe,F,5.77,0,.91,2.03,.91),M(x,F,5.73,0,.94,1.03,.94);M(In,3,8.63,0,.094,3.27,.094),R(Ua,3,9.03,0,.091,.068,3.19),M(h,3,10.29,0,.17,.17,.17),n.finish(),_.push({port:w,hull:y,x:m,z:u,dir:g,speed:b,size:S})}return v(-20,139,.85,.15,dl,0),v(43,164,.65,2.81,La,0),v(0,208,1,0,La,3.6),v(0,276,.68,Math.PI,dl,-2.47),v(0,241,.46,0,In,5.32),e.traverse(m=>m.layers.enable(3)),(m,u)=>{h.emissiveIntensity=u?5:1.6;for(let{port:S,hull:g,x,z:b,dir:y,speed:w}of _){let R=w?(m*w+8e3+(b===208?.45:b===241?.61:.31)*800)%800-400:x;S.position.set(R,.24+.066*Math.sin(m*1.3+b),b+(w?Math.sin(R*.014)*7:0)),S.rotation.y=y,g.rotation.x=.017*Math.sin(m*.81+b),g.rotation.z=.006*Math.sin(m+b)}}}var ex=[[587,1280,"\u99C5\u524D"],[614,1268],[646,1251],[676,1224],[697,1202],[731,1174],[770,1151],[785,1147,"\u5546\u5E97\u8857"],[834,1127],[877,1110],[931,1090],[964,1078],[1025,1053],[1015,1032,"\u5742\u9053"],[1e3,1002],[987,966],[974,939],[941,950],[925,944],[906,946],[893,936],[891,916],[870,918],[864,900],[873,886],[875,866],[859,841],[837,835],[830,817],[805,819],[782,812],[763,796],[759,769],[770,743],[788,724],[816,727],[844,701],[860,679],[870,659],[882,641],[898,622],[915,613],[930,602],[954,594,"\u5C55\u671B\u53F0"],[964,583],[961,572],[926,556],[897,543],[868,536],[852,544],[828,574],[805,594],[782,609],[765,623],[770,641],[795,653],[801,664],[794,673,"\u7F8E\u8853\u9928"]];function Gu(i){return(t,e)=>{let n=Math.max(0,Math.min(510.999,t/4-.5)),s=Math.max(0,Math.min(510.999,e/4-.5)),r=Math.floor(n)+512*Math.floor(s),o=n%1,a=s%1;return((i[r]*(1-o)+i[r+1]*o)*(1-a)+(i[r+512]*(1-o)+i[r+513]*o)*a)/10}}var pl=4007501668e-2*Math.cos(34.41*Math.PI/180)/2**25;function Hu(i){let t=[],e={},n=ex.map(([d,_,v],m)=>[d,_,i(d,_)+.26+(m===43?6:m===42||m===44?4:0),v]),s=(d,_,v)=>Math.min(v,Math.max(_,d)),r=0;for(let d=0;d<n.length;d++){let _=n[d],v=n[d-1]||_,m=n[d+1]||_,u=n[d+2]||m,S=Math.ceil(Math.hypot(_[0]-m[0],_[1]-m[1])*2)||1;for(let g=0;g<S;g++){let b=function(T){let I=_[T],G=m[T],F=(G-v[T])/2,k=(u[T]-I)/2;return I+x*(F+x*(3*(G-I)-2*F-k+x*(2*(I-G)+F+k)))};var p=b;let x=g/S,y=b(0),w=b(1),R=b(2),M=t.at(-1);M&&(r+=Math.hypot(y-M.x,w-M.z,R-M.y)),t.push({x:y,z:w,y:R,s:r}),!g&&_[3]&&(e[_[3]]=r)}}let o=e.\u7F8E\u8853\u9928;function a(d){let _=0,v=t.length-1;for(d=s(d,0,o);v-_>1;){let g=_+v>>1;t[g].s<=d?_=g:v=g}let m=t[_],u=t[v],S=(d-m.s)/(u.s-m.s);return{x:m.x+(u.x-m.x)*S,y:m.y+(u.y-m.y)*S,z:m.z+(u.z-m.z)*S}}function c(d,_=1){let v=a(d),m=a(d-_),u=a(d+_),S=Math.atan2(m.z-u.z,u.x-m.x);return{...v,yaw:S,cos:Math.cos(S),sin:Math.sin(S),s:d,slope:Math.atan2(u.y-m.y,Math.hypot(u.x-m.x,u.z-m.z))}}let l=e.\u5546\u5E97\u8857+5,h=e.\u5742\u9053-34;return{marks:e,end:o,point:a,frame:c,samples:t,width:d=>d<l?5:d<h?3.7:Math.abs(d-e.\u5C55\u671B\u53F0)<32?2.25:d>o-20?5:1.75,streetStart:l,streetEnd:h}}function Wu(i,t,e,n){let r=(57014+i/512)*360/65536-180,o=Math.atan(Math.sinh(Math.PI*(1-2*(26088+t/512)/65536)))*180/Math.PI;return"https://www.google.com/maps/@?"+new URLSearchParams({api:1,map_action:"pano",viewpoint:o.toFixed(6)+","+r.toFixed(6),heading:((360-Math.round(e*180/Math.PI)%360)%360).toString(),pitch:Math.round(n*180/Math.PI).toString()})}async function Xu(i){let t=new Blob([Uint8Array.from(atob(i),e=>e.charCodeAt(0))]);return new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function qu(i,t){let e=Gu(new Int16Array(await Xu(t.dem))),n=JSON.parse(new TextDecoder().decode(await Xu(t.base))),s=Hu(e),r=new Image;r.src=t.photo,await r.decode();let o=new me(r);o.colorSpace=de,o.anisotropy=4,o.needsUpdate=!0;let a=Iu(s);function c(x,b){let y=e(x,b),w=Pa(x,b);if(w.z>13&&w.z<94&&Math.abs(w.x)<14||w.z>=90&&w.z<108&&Math.abs(w.x)<82)return Zn(w.z)-.34;if(w.z>=108&&w.z<320&&Math.abs(w.x)<82)return-1.2;let{d:R,p:M}=a(x,b);if(!M)return y;if(Math.hypot(x-794,b-673)<28)return Math.min(y,118.4);let T=s.width(M.s),I=ce.smoothstep(R,T+2,T+11);return y*I+(1-I)*Math.min(M.y-.32,y)}let l=new _e(1,1,511,511),h=l.attributes.position;for(let x=0;x<h.count;x++){let b=x%512*4+2,y=Math.floor(x/512)*4+2;h.setXYZ(x,b,c(b,y)-.32,y)}l.computeVertexNormals();let f=new Kt(l,new jt({map:o,roughness:1,color:11710636}));f.receiveShadow=!0,i.add(f);let p=981,d=()=>(p=p*16807%2147483647)/2147483647,_=Array.from({length:5},()=>({vertices:[],uv:[],colors:[]})),v={value:0},m=[4608608,5263450,7886149,8811632,6780035,5002578,10788244];for(let[x,...b]of n.blocks){let y=[],w=0,R=0;for(let at=0;at<b.length;at+=2){let lt=new Tt(b[at],b[at+1]);y.push(lt),w+=lt.x,R+=lt.y}w/=y.length,R/=y.length;let M=Pa(w,R);if(M.z>8&&M.z<133&&Math.abs(M.x)<(M.z>65?84:45))continue;let T=Math.abs(ps.area(y)),{p:I,d:G}=a(w,R),F=Math.max(...y.map(at=>Math.hypot(at.x-w,at.y-R)));if(T<7||T>23e3||F>100||G<F+10||Math.hypot(w-587,R-1280)<F+36||Math.hypot(w-794,R-673)<F+40)continue;let k=e(w,R),D=x===3102?Math.min(8,2+Math.floor(Math.sqrt(T)/6)):T<39?1:2,U=k+D*3.1,Z=new Jt(m[Math.floor(d()*m.length)]),L=_[4];for(let at of ps.triangulateShape(y,[]))for(let lt of at){let _t=y[lt];L.vertices.push(_t.x,U,_t.y),L.colors.push(Z.r,Z.g,Z.b)}let Q=_[Math.floor(d()*4)];for(let at=0;at<y.length;at++){let lt=y[at],_t=y[(at+1)%y.length],Vt=Math.max(1,Math.round(lt.distanceTo(_t)/8)),qt=Math.min(k-2,e(lt.x,lt.y)-1,e(_t.x,_t.y)-1);Q.vertices.push(lt.x,qt,lt.y,_t.x,qt,_t.y,_t.x,U,_t.y,lt.x,qt,lt.y,_t.x,U,_t.y,lt.x,U,lt.y);let Ct=(U-qt)/8;Q.uv.push(0,0,Vt,0,Vt,Ct,0,0,Vt,Ct,0,Ct)}}for(let[x,b]of _.entries()){let y=new xe;y.setAttribute("position",new Zt(b.vertices,3)),x===4?y.setAttribute("color",new Zt(b.colors,3)):y.setAttribute("uv",new Zt(b.uv,2)),y.computeVertexNormals();let w=x===4?new jt({vertexColors:!0}):$e("fronts",x).clone();w.side=ve,x!==4&&(w.onBeforeCompile=M=>{M.uniforms.late=v,M.vertexShader=`varying vec3 worldStreet;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldStreet=position;`),M.fragmentShader=`uniform float late; varying vec3 worldStreet;
`+M.fragmentShader.replace("#include <emissivemap_fragment>",`
 #include <emissivemap_fragment>
 vec2 slot=vec2(vMapUv.x*4.,vMapUv.y*3.);
 vec2 corner=abs(fract(slot)-.5);
 float room=step(max(corner.x*1.1,corner.y*1.35),.33);
 float occupied=fract(sin(dot(floor(slot)+floor(worldStreet.xz/9.),vec2(33.1,97.7)))*2127.8);
 totalEmissiveRadiance+=late*room*smoothstep(.55,.87,occupied)*vec3(1.95,.87,.25);
 `)});let R=new Kt(y,w);R.receiveShadow=!0,i.add(R)}let u=[];for(let x of[...n.roads,...n.rails.map(b=>[1.4,...b])]){let[b,...y]=x;for(let w=0;w+3<y.length;w+=2){let R=y[w],M=y[w+1],T=y[w+2],I=y[w+3],G=Math.hypot(T-R,I-M);if(!G||G>80||a((R+T)/2,(I+M)/2).d<G*.5+8)continue;let F=(I-M)*b/(2*G),k=(R-T)*b/(2*G),D=Math.ceil(G/3),U=(Z,L)=>{let Q=R+(T-R)*Z/D+F*L,at=M+(I-M)*Z/D+k*L;return[Q,c(Q,at)-.19,at]};for(let Z=0;Z<D;Z++){let L=U(Z,-1),Q=U(Z,1),at=U(Z+1,1),lt=U(Z+1,-1);u.push(...L,...Q,...at,...L,...at,...lt)}}}let S=new xe;S.setAttribute("position",new Zt(u,3)),i.add(new Kt(S,new ge({side:ve,color:4276806})));let g=zu(o);return i.add(g),{route:s,h:e,nearest:a,sea:g,img:r,random:d,windowLight:v}}function nx(i){let t=document.createElement("canvas"),e=t.width=i.image.width,n=t.height=i.image.height,s=t.getContext("2d");s.drawImage(i.image,0,0);let r=s.getImageData(0,0,e,n),o=new Float32Array(e*n);for(let c=0;c<o.length;c++){let l=r.data[4*c+1]/255;o[c]=l*.21+ce.smoothstep(l,.09,.37)*.89}for(let c=0;c<n;c++)for(let l=0;l<e;l++){let h=c*e+l,f=l===0||l===e-1?0:o[h-1]-o[h+1],p=c===0||c===n-1?0:o[h+e]-o[h-e],d=127.5/Math.sqrt(1+f*f+p*p);r.data[4*h]=127.5+f*d,r.data[4*h+1]=127.5+p*d,r.data[4*h+2]=127.5+d}s.putImageData(r,0,0);let a=new Hn(t);for(let c of[i,a])c.wrapS=c.wrapT=ss,c.repeat.set(1.5,1.5),c.anisotropy=8;return new jt({map:i,normalMap:a,normalScale:new Tt(.57,.57),roughness:.64})}function Yu(i,{route:t,h:e,random:n,nearest:s,prints:r},o,a){let c=We(),{texture:l,sign:h}=c,f=l("cement","#d5cec0"),p=l("wood","#5c3825"),d=l("wood","#ce995f"),_=l("plaster","#f6ece0"),v=l("floor","#d79c6a"),m=l("tile","#eaded1"),u="#243134",S="#374353",g="#ad3520",x="#ba8546",b="+#ffedbb",y=new jt({color:"#ffb74e",emissive:"#ff9520",emissiveIntensity:3}),w=c.glazing("#7797a0",.15),R=c.glazing("#567482"),M=[-1,1],T=new Map,I,G;function F(E,P=1){I=t.frame(E,P);let B=Math.floor(E/72);if(!T.has(B)){let O=new oe;i.add(O),T.set(B,O)}G=T.get(B)}let k=E=>(P,B,O,Y,J,ot,ct,tt=0,et=0)=>E(G,P,I.x+B*I.cos+Y*I.sin,I.y+O,I.z-B*I.sin+Y*I.cos,J,ot,ct,I.yaw+tt,et),D=k(c.box),U=k(c.tube);function Z(E,P,B){U(u,E,B+.41,P,.032,.62,.032),U(y,E,B,P,.32,.49,.32);for(let O=-3;O<=3;O++)U(O===-3||O===3?u:x,E,B+O*.079,P,.33,O%3===0?.04:.009,.33)}function L(E,P,B=1){U(f,E,.23,P,.52,.46,.52),U(p,E,.46,P,.49,.025,.49);for(let O=0;O<13;O++){let Y=O*2.4;k(c.leaf)(O%3?"#445b27":"#749136",E+.18*Math.cos(Y),.57+B*n()*.26,P+.18*Math.sin(Y),.14,B*(.35+n()*.3),.036,Y,.54)}}function Q(E,P,B){let O=c.canvas(1024,256,(Y,J,ot)=>{Y.fillStyle=B,Y.fillRect(0,0,J,ot),Y.strokeStyle=P,Y.lineWidth=3,Y.strokeRect(13,13,J-26,ot-26),Y.fillStyle=P,Y.textAlign="center",Y.textBaseline="middle",Y.font="bold 132px serif",Y.fillText(E,J/2,ot*.51,J*.87)});return new ge({map:O})}function at(){let E=[],P=[];for(let J=0;J<t.end;J+=.65){let ot=Math.min(J+.65,t.end),ct=t.frame(J),tt=t.frame(ot),et=t.width(J),bt=t.width(ot),xt=(pt,At)=>[pt.x+pt.sin*At,pt.y,pt.z+pt.cos*At],gt=xt(ct,-et),Bt=xt(ct,et),W=xt(tt,bt),dt=xt(tt,-bt);E.push(...gt,...Bt,...W,...gt,...W,...dt),P.push(J/2,-et/2,J/2,et/2,ot/2,bt/2,J/2,-et/2,ot/2,bt/2,ot/2,-bt/2)}let B=new xe;B.setAttribute("position",new Zt(E,3)),B.setAttribute("uv",new Zt(P,2)),B.computeVertexNormals();let O=nx(a);o.coat(O);let Y=new Kt(B,O);Y.receiveShadow=!0,i.add(Y);for(let J=0;J<t.end;J+=1.45){F(J);let ot=t.width(J),ct=Math.abs(J-t.marks.\u5C55\u671B\u53F0)<32;if(D(f,0,-.59,0,1.64,1.1,ot*2-.08,0,I.slope),J>t.streetEnd&&Math.abs(I.slope)>.155){let tt=Math.ceil(Math.abs(Math.sin(I.slope))*1.45/.145);for(let et=0;et<tt;et++){let bt=(et+.5)*1.45/tt-.725;D(f,bt*Math.cos(I.slope),bt*Math.sin(I.slope)-.07,0,1.47/tt,.28,ot*2)}}for(let tt of M){let et=tt*(ot-.07);if(D(ct?u:f,0,.05,et,1.58,.14,.15,0,I.slope),J<t.streetEnd){D(J<t.streetStart?x:p,0,.009,et*.7,1.51,.014,J<t.streetStart?.24:.08,0,I.slope);continue}if(!(J>t.end-20)){if(ct){if(tt===1&&Math.abs(J-t.marks.\u5C55\u671B\u53F0)<2.08)continue;for(let bt=-4;bt<=4;bt++)D("#e6e8e5",bt*.16,.59+bt*.16*Math.sin(I.slope),et,.035,1.07,.042);D("#efede9",0,1.12,et,1.63,.079,.067,0,I.slope);continue}U(p,0,.56,et,.069,1.15,.069);for(let bt of[.44,1.08])D(bt>1?d:u,0,bt,et,1.58,bt>1?.067:.021,bt>1?.09:.026,0,I.slope)}}ct&&D("#b4b6b4",0,-6,0,.18,11.6,.26)}}o.coat(m),o.coat(v),at();let _t=["\u5C3E\u9053\u73C8\u7432","\u3057\u307E\u306A\u307F\u6587\u5EAB","\u679C\u5B9F\u3068\u6C37","\u5E06\u5E03\u306E\u5E97","\u6E2F\u306E\u98DF\u5802","\u702C\u6238\u5185\u5546\u5E97","\u66AE\u3089\u3057\u306E\u5668","\u8336\u3000\u623F"].map((E,P)=>Q(E,"#ffe5b2",[u,"#623524","#874329","#203f55"][P%4])),Vt=["#a62f21","#173e4c","#eee1c7","#d88742","#464c35"],qt=t.streetStart+21,Ct=new jt({color:15329229,emissive:16774091,emissiveIntensity:.83,roughness:.54}),K="#87965f",H=c.canvas(1024,132,(E,P,B)=>{E.fillStyle="#21314d",E.fillRect(0,0,P,B),E.fillStyle="#faf9e6",E.font="bold 64px sans-serif",E.fillText("\u25C0 \u53E4\u5BFA\u3081\u3050\u308A \u5165\u53E3",34,72),E.fillText("\u5C3E \u9053 \u672C \u901A \u308A",598,72),E.font="24px sans-serif",E.fillText("SENKOJI PARK  &  OLD TEMPLES",66,112),E.fillText("WELCOME TO ONOMICHI",617,112)}),nt=c.canvas(256,256,E=>{E.fillStyle="#182233",E.fillRect(0,0,256,256),E.fillStyle="#f4f3de",E.beginPath(),E.arc(128,128,112,0,2*Math.PI),E.fill(),E.translate(128,128),E.fillStyle="#192223",E.textAlign="center",E.font="bold 28px serif";for(let P=1;P<=12;P++)E.fillText(String(P),Math.sin(P*Math.PI/6)*86,9-Math.cos(P*Math.PI/6)*86);E.rotate(-.79),E.fillRect(-5,-56,10,67),E.rotate(1.95),E.fillRect(-3,-85,6,88)});for(let E=0;E<41;E++){let P=t.streetStart+E*6+3;F(P,3);for(let B of M){let O=B===-1&&E===1,Y=B===-1&&(E===3||O),J=(E*3+(B===1?2:0))%8,ot=Vt[(E+(B+1)*2)%5],ct=6.75+n()*2,tt=B>0?Math.PI:0;if(!Y&&(E*2+B+3)%5===0){D(p,0,.51,B*2.96,2.1,.96,.61),D(d,0,1.02,B*2.96,2.19,.09,.7);for(let et=0;et<18;et++)k(c.leaf)(et%3?"#de8129":"#e9af38",n()*1.74-.87,1.15+n()*.11,B*(2.73+n()*.41),.23,.2,.22)}if(D(o.windows[(E+(B===1?2:0))%4],0,ct-1,B*7,6.22,ct-3.1,6.6,tt),!Y&&(E*3+B)%8===2){D(f,0,1.54,B*4,6.2,3.24,.26);for(let et=0;et<36;et++)D("#8f918d",0,et*.085,B*3.83,5.94,.016,.072)}else if(!Y){D($e("stores",J),0,1.54,B*7.2,6.18,3.11,.15,tt);for(let et=-2;et<=2;et++)D(p,et*1.44,1.64,B*3.94,.117,3.3,.25);D(w,0,1.46,B*3.97,5.43,2.66,.036),D(d,0,.4,B*3.84,5.98,.16,.41)}if(D(p,0,3.12,B*3.6,6.1,.21,1.21),D(d,0,3.25,B*3.51,6.12,.079,1.24),D(O?_t[1]:Y?_t[0]:_t[J],0,3.65,B*3.68,3.51,.85,.14,tt),E%3===2||Y)for(let et=0;et<9;et++){let bt=(et-4)*.59,xt=.46+.11*Math.cos(E*3+et*2);D(ot,bt,3-xt/2,B*3.28,.574,xt,.044),D("#ebd097",bt,2.98-xt,B*3.248,.54,.027,.024)}E%3!==0&&Z(-2.21,B*3.08,2.49),(E+B)%3===0&&L(1.95,B*2.85,1.35),E%2===0&&(D(u,-2.58,3.03,B*3.53,.13,6.06,.14),D(S,-2.58,5.91,B*3.63,.32,.35,.63)),D("#bfbba8",0,5.86,B*2.77,6.31,.19,2.05);for(let et=-1;et<=1;et++)D(b,et*2,5.739,B*2.65,1.77,.044,.073);D(Ct,0,6.32,B*.889,1.88,.068,6.21,Math.PI/2,.239*B),D(K,0,6.015,B*1.81,6.37,.213,.145);for(let et=-2;et<=2;et++)D(K,et*1.22,6.24,B*.88,1.9,.147,.086,Math.PI/2,.239*B)}D(K,0,6.42,0,6.2,.204,.13),E%6===3&&D(u,0,5.78,0,.062,.087,7.22),E===1&&(D(new ge({map:H}),0,4.98,0,7.14,.995,.1,-Math.PI/2),D(new ge({map:nt}),-.122,4.89,0,1.176,1.176,.215,-Math.PI/2))}F(t.streetStart,5),D(u,0,5.97,0,7.84,1.77,.42,-Math.PI/2),D(Q("\u5C3E \u9053 \u672C \u901A \u308A","#ffebc9","#613421"),-.24,5.97,0,7.44,1.48,.12,-Math.PI/2),F(qt,3);let it=k(c.soft),ht=k(c.leaf),Mt=new jt({color:16774618,roughness:.18}),Gt=new jt({color:12175045,metalness:.75,roughness:.24});function z(E,P,B){let O=E*2.052,Y=1.19,J=B===1?Mt:E===1?"#2a6662":"#943b2a";it(p,O,1.179,P,.43,.021,.605),D("#e9d990",O,Y+.001,P,.366,.002,.551);let ot=P-.137*E;U(Mt,O,Y+.009,ot,.19,.018,.19),U(J,O,Y+.068,ot,.126,.103,.126),U(Mt,O,Y+.12,ot,.128,.006,.128),U("#422014",O,Y+.124,ot,.118,.003,.118);for(let tt=0;tt<7;tt++){let et=tt*.065;U("#ecc690",O-.012+.024*et,Y+.126+et*.001,ot-.026+.11*et,.042-.058*et,.001,.01)}for(let tt=0;tt<12;tt++){let et=tt*Math.PI/11;ht(J,O,Y+.072+.033*Math.cos(et),ot-E*(.057+.042*Math.sin(et)),.014,.017,.018)}let ct=P+E*.099;if(U(Mt,O,Y+.01,ct,.223,.019,.223),B%2){for(let tt=0;tt<3;tt++)it("#c28339",O,Y+.035+tt*.029,ct,.14,.028,.13,.07*tt);it("#fff2a0",O,Y+.086,ct,.055,.016,.055,.32)}else U("#ffcd77",O,Y+.066,ct,.128,.09,.128),U("#954322",O,Y+.113,ct,.127,.006,.127),ht(Mt,O,Y+.13,ct,.071,.046,.071),ht(g,O,Y+.161,ct,.034,.039,.034);D(Gt,O-E*.139,Y+.01,ct,.013,.008,.183),ht(Gt,O-E*.139,Y+.012,ct-.091,.035,.014,.056)}D(v,0,-.085,-7.3,6,.18,7.5),D(_,0,1.8,-11,6.1,3.6,.2),D(p,0,3.3,-7.5,6.2,.21,7);for(let E of M){D(_,E*3,1.75,-7.5,.19,3.55,7),D(p,E*2.35,.54,-7.5,.96,1.08,5.1),D(d,E*2.35,1.12,-7.5,1.22,.096,5.4);for(let P=0;P<5;P++){let B=-5.3-P;U(u,E*1.53,.36,B,.1,.72,.1),U(p,E*1.53,.76,B,.54,.1,.54),P!==3&&!(P===0&&E===1)&&z(E,B,P),Z(E*2,B,2.42)}}D(o.stock[0],0,1.59,-10.67,5.843,3.21,.15);for(let E=0;E<6;E++){let P=.37+E*.46;E<2&&D(d,0,P,-10.49,5.95,.076,.48);for(let B=-10;B<=10;B++){if(E>=2&&Math.abs(B)<6)continue;let O=B*.27,Y=[_,R,x,g,u][Math.floor(n()*5)],J=.14+n()*.21;E>=2||(U(Y,O,P+.04+J/2,-10.36,.19,J,.19),U(d,O,P+.06+J,-10.36,.195,.035,.195),U(_,O,P+.12,-10.36,.193,.063,.193))}}D(_t[0],0,2.883,-10.2,1.64,.393,.14),D(p,0,.54,-9.77,5.49,1.13,.59),D(d,0,1.14,-9.65,5.52,.11,.88),it("#235455",.79,1.48,-9.7,1.16,.58,.46),it(Gt,.79,1.234,-9.52,1.18,.07,.61),it(Gt,.79,1.699,-9.48,1.19,.158,.458);for(let E=-1;E<=1;E++){let P=.79+E*.352;U(Gt,P,1.554,-9.366,.134,.15,.137),D(u,P+.08,1.527,-9.291,.18,.044,.06,.19),U(Mt,P,1.328,-9.34,.128,.124,.128);for(let B=-2;B<=2;B++)D(B?u:y,P+B*.043,1.699,-9.244,.028,.034,.017)}for(let E=0;E<7;E++)U(Mt,.33+E*.15,1.844,-9.521,.135,.132,.135);for(let E of[1.203,1.457,1.717])if(D(Gt,-.874,E,-9.56,1.36,.023,.586),!(E>1.7)){for(let P=0;P<5;P++){let B=-1.4+.26*P;U(Mt,B,E+.025,-9.49,.207,.022,.207);for(let O=0;O<4;O++)U(O%2?Mt:"#d89549",B,E+.051+O*.028,-9.49,.156,.029,.156);for(let O=-1;O<=1;O++)ht(E>1.4?g:"#ffcb36",B+O*.041,E+.162,-9.49,.043,.05,.048)}D(b,-.87,E+.219,-9.332,1.28,.014,.018)}D(c.glazing("#c3e8df",.12),-.874,1.458,-9.254,1.35,.5,.012);for(let E of[-1.54,-.21])D(x,E,1.46,-9.25,.03,.538,.028);for(let E of M){let P=new ge({map:c.canvas(512,768,B=>{B.fillStyle="#192e28",B.fillRect(0,0,512,768),B.textAlign="center",B.fillStyle="#f9d796",B.font="italic 63px serif",B.fillText(E===1?"P\xE2tisserie":"Hand drip",256,108),B.fillRect(62,155,388,3),B.font="44px serif",B.fillStyle="#fff3dc",(E===1?["\u5CF6\u30EC\u30E2\u30F3\u30B1\u30FC\u30AD","\u81EA\u5BB6\u88FD\u30D7\u30EA\u30F3","\u539A\u5207\u308A\u30C8\u30FC\u30B9\u30C8","\u5B63\u7BC0\u306E\u30BF\u30EB\u30C8"]:["\u30CF\u30A6\u30B9\u30D6\u30EC\u30F3\u30C9","\u6DF1\u714E\u308A\u73C8\u7432","\u30AB\u30D5\u30A7\u30AA\u30EC","\u30A2\u30A4\u30B9\u30B3\u30FC\u30D2\u30FC"]).forEach((Y,J)=>B.fillText(Y,256,267+J*113)),B.fillStyle="#f9d796",B.font="30px serif",B.fillText("ONOMICHI   \u2022   COFFEE",256,710)})});D(d,E*2.18,2.14,-10.143,1.13,1.598,.084),D(P,E*2.18,2.14,-10.097,1.06,1.525,.02)}for(let E=0;E<25;E++)D(p,E*.24-2.88,3.12,-7.36,.082,.12,7.44);for(let E of M){for(let P=0;P<5;P++)D(d,E*2.84,1.76,-5.3-P,.24,3.31,.098);D(St(E),E*2.71,1.95,-7,2.15,1.4,.07,-E*Math.PI/2)}function St(E){return new ge({map:r[E===1?2:6]})}L(-1.21,-9.09,1.9),L(1.31,-9.08,1.68);for(let E=10;E<t.streetStart-8;E+=10){F(E);for(let P of M)U(u,0,2.3,P*4.23,.095,4.6,.095),D(u,0,4.61,P*3.94,.18,.12,1.19),D(b,0,4.51,P*3.52,.19,.06,.6),D(P===1?"#245e69":g,0,3.19,P*3.83,.64,1.63,.056,Math.PI/2),!(E<44)&&(P===-1||E>124)&&(D($e("fronts",Math.floor(E/10)%4),0,4.9,P*15,10.24,10.71,12,P===1?Math.PI:0),D($e("stores",Math.floor(E/10)%8),0,1.48,P*8.88,10.09,3.08,.44,P===1?Math.PI:0),D(u,0,3.23,P*8.29,10.24,.18,2.31))}for(let E=t.streetEnd+6;E<t.end-35;E+=7.6){if(Math.abs(E-t.marks.\u5C55\u671B\u53F0)<49)continue;F(E);let P=e(I.x+I.sin*5,I.z+I.cos*5)>I.y?1:-1,B=Math.max(1.1,Math.min(4,e(I.x+I.sin*5*P,I.z+I.cos*5*P)-I.y));for(let O=-2;O<=2;O++)D(f,O*1.5,B/2-1+O*1.5*Math.sin(I.slope),P*3.44,1.57,B+2.4,1.05),D(S,O*1.5,B+.24+O*1.5*Math.sin(I.slope),P*3.44,1.61,.15,1.18);if(E<t.marks.\u5742\u9053+245&&n()>.22){D(_,0,2.2,P*8,7.8,8.1,6.85),D(o.windows[Math.floor(E/7.6)%4],0,4.915,P*4.45,7.78,2.68,.195,P>0?Math.PI:0);for(let O of M)U("#695c50",O*3.66,3.014,P*4.244,.111,6.03,.111);D("#323b40",0,3.51,P*4.19,7.91,.158,1.12),D(p,0,2.16,P*4.5,6.32,2.16,.2);for(let O=-11;O<=11;O++)D(d,O*.27,2.22,P*4.38,.09,2.24,.12);for(let O of M){D(S,O*1.9,6.79,P*7.63,4.62,.24,8.21,0,-O*.37);for(let Y=-10;Y<=10;Y++)D(u,O*1.9,6.94,P*7.63+Y*.4,4.59,.064,.085,0,-O*.37)}}Math.floor(E/7.6)%3===0&&(U(p,0,1.19,P*2.2,.128,2.38,.128),Z(0,P*2.2,2.41),D(u,0,2.73,P*2.2,.62,.08,.62))}F(t.end,8);let Ft=r.map(E=>new ge({map:E}));D(m,4,-.46,0,32,.9,45),D(v,14,-.16,0,19,.33,34),D(f,24,3,0,1,9,36),D(f,14,8.17,0,26,.58,42),D(u,14,8.59,0,26.7,.16,42.7),D(d,14,7.82,0,26,.15,42);for(let E of M){D(_,14,3.8,E*17,20,8,.34),D(w,5,3.85,E*9.5,.14,7.7,15),D(f,6,2,E*15,6,7.9,7);for(let P=0;P<8;P++)D(u,4.89,3.9,E*(2+P*1.5),.11,7.8,.12);for(let P=0;P<5;P++)if(D(f,13,2.3,E*(3.8+P*2),.4,4.6,2.06),P===2){D(Q("\u51A8\u5DBD\u4E09\u5341\u516D\u666F","#ffefcf",u),12.76,2.26,E*7.8,4.72,1.28,.08,-Math.PI/2);for(let B=-4;B<=4;B++)D(d,12.73,1.15,E*7.8+B*.48,.08,1,.11)}}for(let E=-3;E<=3;E++){let P=Ft[E+3],B=P.map.image.height/P.map.image.width*2.74;D(p,23.37,2.05,E*4,.21,B+.52,3.28),D(_,23.23,2.05,E*4,.05,B+.42,3.17),D(P,23.19,2.05,E*4,2.74,B,.035,-Math.PI/2),D(_,23.39,.57,E*4,.04,.17,.45),U(u,22,5.46,E*4,.25,.47,.25),U(y,22,5.21,E*4,.2,.04,.2),D(p,22,6.58,E*4,.05,2.3,.04),D(b,14,7.68,E*4,17,.08,.13)}D(Q("\u5C3E\u9053\u5E02\u7ACB\u7F8E\u8853\u9928","#f6ebdd","#293c3e"),4.75,4.42,0,6.42,1.55,.24,-Math.PI/2);function Ut(E,P,B){let O=(Y,J,ot,ct,tt,et)=>D(et,E+(Y+ot)/2,(J+ct)/2,P,Math.hypot(ot-Y,ct-J),tt,tt,0,Math.atan2(ct-J,ot-Y));for(let Y of M){let J=Y*.54;for(let ot=0;ot<24;ot++){let ct=ot*Math.PI/12,tt=ct+Math.PI/12;O(J+.32*Math.sin(ct),.34+.32*Math.cos(ct),J+.32*Math.sin(tt),.34+.32*Math.cos(tt),.045,u),ot%2===0&&O(J,.34,J+.31*Math.sin(ct),.34+.31*Math.cos(ct),.008,f)}}for(let[Y,J,ot,ct]of[[-.54,.34,-.19,.78],[-.54,.34,-.06,.33],[-.06,.33,-.23,.91],[-.06,.33,.38,.72],[-.19,.78,.38,.72],[.54,.34,.32,1.01]])O(Y,J,ot,ct,.043,B);D(p,E-.24,.93,P,.26,.073,.19),D(u,E+.34,1.02,P,.044,.052,.54),D(d,E+.54,.88,P,.34,.25,.38);for(let Y=0;Y<4;Y++)D(p,E+.54,.8+Y*.068,P,.35,.014,.39)}function Et(E,P){D(d,E,1,P,1.23,2,.74),D("#a7221f",E,1,P,1.21,1.99,.79);let B=P>0?-1:1;for(let O=0;O<3;O++){D(b,E,1.09+O*.292,P+B*.41,1.09,.259,.032);for(let Y=-4;Y<=4;Y++){let J=[g,x,u,f,"#224873"][(O*7+Y+4)%5];U(J,E+Y*.114,1.08+O*.292,P+B*.45,.086,.153,.086),U(_,E+Y*.114,1.168+O*.292,P+B*.45,.07,.026,.07)}}D(u,E,.39,P+B*.41,.76,.17,.045)}let le=["\u53E4\u3000\u66F8","\u5E06\u3000\u5E03","\u5730\u306E\u9B5A","\u548C\u83D3\u5B50","\u6C37"].map((E,P)=>new ge({map:c.canvas(256,768,(B,O,Y)=>{B.fillStyle=["#7d311c","#163440","#174348","#724021","#27718e"][P],B.fillRect(0,0,O,Y),B.strokeStyle="#f2dfb6",B.lineWidth=6,B.strokeRect(15,14,226,740),B.fillStyle="#fff4ce",B.textAlign="center",B.font="bold 144px serif",Array.from(E).forEach((J,ot)=>B.fillText(J,128,240+ot*178)),B.beginPath(),B.arc(128,667,37,0,Math.PI*2),B.fill()})}));for(let[E,P]of[8,15,32,66,118,164,225,252,293,346,397,451].entries()){F(P);let B=E%2?1:-1,O=P<t.streetStart?4.3:2.83;Ut(0,B*O,[x,"#256a74",g][E%3])}for(let E of[98,213,304,414])F(E),Et(0,E<t.streetStart?5.89:3.1);for(let E=0;E<16;E++){F(t.streetStart+E*15+6);let P=(E%2?1:-1)*2.96;U(u,0,1.19,P,.042,2.48,.042),D(le[E%5],-.02,1.54,P,.56,1.71,.047,-Math.PI/2+.25)}let Rt=[],Lt;for(let E=46;E<t.streetStart-6;E+=26){F(E),U(f,0,4.37,-5.42,.23,9.1,.23),D(u,0,8.19,-5.41,.16,.15,2.6),U(S,0,7.37,-5.12,.46,.89,.46);let P={...I};if(Lt)for(let B of[-6.4,-5.5,-4.5]){let O=Y=>new V(ce.lerp(Lt.x+Lt.sin*B,P.x+P.sin*B,Y),ce.lerp(Lt.y,P.y,Y)+8.26-3.43*Y*(1-Y),ce.lerp(Lt.z+Lt.cos*B,P.z+P.cos*B,Y));for(let Y=0;Y<12;Y++)Rt.push(O(Y/12),O((Y+1)/12))}Lt=P}i.add(new Qs(new xe().setFromPoints(Rt),new fs({color:2827554})));let Wt=l("brick","#85786c");for(let E=t.streetEnd+6;E<t.end-42;E+=5.7){if(Math.abs(E-t.marks.\u5C55\u671B\u53F0)<43)continue;F(E);let P=e(I.x+I.sin*5,I.z+I.cos*5)>I.y?1:-1,B=Math.max(.9,Math.min(3,e(I.x+I.sin*4*P,I.z+I.cos*4*P)-I.y));Math.sin(E*.032)>.14&&D(Wt,0,B*.5-1,P*2.87,5.9,B+1.89,.36,0,I.slope);for(let O=-2;O<=2;O++){let Y=O*.86,J=Y*Math.sin(I.slope),ot=(2.16+.34*n())*P;for(let ct=0;ct<9;ct++)k(c.leaf)(["#364a1d","#455e2a","#678447"][ct%3],Y+n()*.34,J+.18+n()*.38,ot+n()*.16,.19,.81,.12,ct*1.2,n()*2-1);if(Math.cos(E*.027)>.68)for(let ct=0;ct<6;ct++)k(c.leaf)(["#9d81b8","#bec7e6","#8d9dc8"][ct%3],Y+n()*.29,J+.68+n()*.19,ot-P*.15,.19,.17,.21)}}c.finish();for(let E of T.values())for(let P of E.children)P.isInstancedMesh&&P.computeBoundingSphere();let ae=[[],[],[],[]],N=new ne;function A(E,P,B,O,Y){for(let J=0;J<3;J++)N.makeRotationY(J*Math.PI/3+E*3).scale(new V(O*.95,O,O)).setPosition(E,P+O*.46,B),ae[Y].push(N.clone())}for(let E=0;E<t.end;E+=2.6){if(E<38||E>=t.streetStart&&E<t.streetEnd||Math.abs(E-t.marks.\u5C55\u671B\u53F0)<42||E>t.end-22)continue;let P=t.frame(E);for(let B of M){let O=t.width(E)+n()*2.8+1.28,Y=P.x+B*P.sin*O,J=P.z+B*P.cos*O,{d:ot}=s(Y,J);if(ot<t.width(E)+2.1||Math.hypot(Y-794,J-673)<30)continue;let ct=E<t.streetStart?P.y-.5:Math.min(P.y,e(Y,J));n()>.53&&A(Y,ct-.25,J,3+n()*5,Math.floor(n()*2)),E>t.streetEnd&&A(Y,ct-.42,J,1.4+n()*2.2,2+Math.floor(n()*2))}}for(let E=0;E<8100;E++){let P=n()*1400+80,B=n()*1010+40,O=e(P,B);O<36||s(P,B).d<10||Math.hypot(P-954,B-602)<42||Math.hypot(P-794,B-673)<29||A(P,O-1.44,B,6+n()*10,E%2)}for(let[E,P]of ae.entries()){let B=$e("trees",E).clone();B.emissiveIntensity=.12;let O=new Mn(new _e,B,P.length);P.forEach((Y,J)=>O.setMatrixAt(J,Y)),O.castShadow=O.receiveShadow=!0,i.add(O)}return{cafe:qt,bins:T,canopy:Ct}}var yt=i=>document.getElementById(i),Pn=ce.clamp,Na=Math.PI,ix=["\u5C3E\u9053\u99C5","\u5C3E\u9053\u672C\u901A\u308A\u5546\u5E97\u8857","\u5343\u5149\u5BFA\u3078\u306E\u5742\u9053","\u5343\u5149\u5BFA\u516C\u5712","\u5C3E\u9053\u5E02\u7ACB\u7F8E\u8853\u9928"];async function sx(i,t){let e=new me(new Image);e.image.src=t.photo,await e.image.decode(),e.needsUpdate=!0,e.colorSpace=de;let n=new Blob([Uint8Array.from(atob(t.dem),c=>c.charCodeAt(0))]),s=new Int16Array(await new Response(n.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=new _e(1,1,255,255),o=r.attributes.position;for(let c=0;c<o.count;c++){let l=c%256,h=Math.floor(c/256),f=l*32-3072,p=h*32-4096,d=f>0&&f<2048&&p>0&&p<2048;o.setXYZ(c,f,d?-6:s[h*1024+2*l]/10-.7,p)}let a=new Kt(r,new ge({map:e,side:ve}));a.layers.enable(3),i.add(a)}async function rx(){let i=yt("view"),t=new Ea({canvas:i,antialias:!1,preserveDrawingBuffer:!0}),e=new Ti,n=new Ae(63,1,.076,7500),s=Ou(t,e,n);t.shadowMap.enabled=!0,t.shadowMap.type=Po,t.shadowMap.autoUpdate=!1;let r=new lr,[o,a,c,l,h]=await Promise.all([gu(),qu(e,window.harbor),Tu(),r.loadAsync(window.stone),r.loadAsync(window.latte),sx(e,window.relief)]);for(let rt of[l,h])rt.colorSpace=de,rt.anisotropy=8;a.prints=await Promise.all(window.prints.map(async rt=>{let ut=new Image;ut.src=rt.src,await ut.decode();let zt=new me(ut);return zt.colorSpace=de,zt.anisotropy=8,zt.needsUpdate=!0,zt}));let f=bu(t,e,n);c.coat=f.coat;let p=e.children.length,{cafe:d,bins:_,canopy:v}=Yu(e,a,c,l),m=Lu(e,c),{route:u,sea:S,img:g}=a,x=br(u),b=Eu(e,u,c,x);Du(e,u);let y=Su(e,u,d,h),w=wu(e,u),R=window.plan?.art!==!1,M=R?u.end+20:u.marks.\u5C55\u671B\u53F0,T=new ci(16760936,25,14,1.75),I=new ci(16771783,36,23);e.add(T,I);let G=new dr,F=new hr;e.add(G,G.target,F),G.castShadow=!0,G.shadow.mapSize.set(2048,2048),G.shadow.bias=-21e-5,G.shadow.normalBias=.026,Object.assign(G.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:.1,far:210}),G.shadow.camera.updateProjectionMatrix(),e.environment=o.city;let k=yt("map").getContext("2d"),D=yt("track");D.max=M;let U=[],Z=[["\u99C5\u524D",0,0,0],["\u672C\u901A\u308A",u.streetStart+1,0,1],["\u55AB\u8336\u5E97",d,4.46,1],["\u77F3\u6BB5",u.marks.\u5742\u9053+119,0,2],["\u5C55\u671B\u53F0",u.marks.\u5C55\u671B\u53F0,0,3],...R?[["\u7F8E\u8853\u9928",u.end-9,0,4],["\u5C55\u793A\u5BA4",u.end+11,0,4]]:[]],L={s:0,room:0,side:0,yaw:0,pitch:0},Q=Pu(yt("audio")),at=Fu(e,u),lt=Vu(e,f.coat),_t=await Bu(o,e),Vt=ku(t,e,n,S);f.register(e.children.slice(p));let qt=(rt,ut)=>{let zt=Au(u,a,d,rt,ut);return zt&&zt.s<=M?zt:null},Ct=Mu(e,u,x,a.prints),K=!1,H=0;function nt(rt){yt("enlarged").hidden=!rt,yt("magnify").setAttribute("aria-pressed",String(rt)),yt("magnify").textContent=rt?"\u898B\u958B\u304D":"\u62E1\u5927"}yt("magnify").onclick=()=>nt(yt("enlarged").hidden),yt("enlarged").onclick=()=>nt(!1);function it(rt){nt(!1),xt(),J.clear(),ct=tt=0,K=rt,A=!0,rt&&document.body.classList.remove("quiet"),yt("folio").hidden=!K,document.body.dataset.album=String(K),K&&yt("next").focus()}yt("read").onclick=()=>it(!0),yt("next").onclick=()=>{Ct.change(1),Q.action("page"),A=!0},yt("prev").onclick=()=>{Ct.change(-1),Q.action("page"),A=!0},yt("closeBook").onclick=()=>{it(!1),yt("read").focus()};let ht=ul(u,0,7.02),Mt=!1,Gt=0;function z(){Mt=!1,Gt=0,A=!0}yt("seat").onclick=()=>{xt(),St&&Bt(2),P&&gt(),Y.reset(),Mt=!Mt,Mt&&Q.action("cup"),L.side=0,L.s=d,A=!0};let St=null,Ft=0,Ut=0;function Et(rt){St=rt,St&&(St.stride=0),yt("roam").setAttribute("aria-pressed",!!rt),yt("roam").textContent=rt?"\u9053\u306B\u623B\u308B":"\u81EA\u7531\u6B69\u884C",A=!0}function le(){xt(),gt();let rt=Da(0,112);Object.assign(L,{s:0,room:0,yaw:0,pitch:-.038}),Et({...rt,height:Zn(112),yaw:Pe.yaw-Math.PI,port:!0})}function Rt(){xt(),gt(),Object.assign(L,{s:x,room:0,yaw:.105,pitch:-.11}),Et(ul(u,0,4.62))}yt("books").onclick=()=>{if(!St?.book)return Rt();xt(),gt(),L.s=x,L.room=0},yt("pier").onclick=()=>{if(St?.port){Bt(0);return}le()},yt("spiral").onclick=()=>{xt(),gt(),L.s=u.marks.\u5C55\u671B\u53F0,L.room=0,L.pitch=-.24,Et(Ru(u,.091))},yt("roam").onclick=()=>{if((Mt||Gt>0)&&(Bt(2),pt(!1)),xt(),St){gt(),L.room=0;return}P&&(P=!1,yt("air").setAttribute("aria-pressed",!1),pt(!1));let{x:rt,y:ut,z:zt}=n.position;Et({x:rt,z:zt,height:ut-1.63,yaw:n.rotation.y-L.yaw-Y.yaw,gallery:L.s>u.end+5})};let Lt=0,Wt=!1,ae=!1,N=1,A=!0,E=!1,P=!1,B=performance.now(),O=!1,Y=ml(i,{change:()=>{O=!0},blocked:()=>K,center:()=>{L.yaw=L.pitch=0},stick:yt("gaze"),meter:yt("scale")}),J=new Set,ot=yt("pad"),ct=0,tt=0;function et(){G.color.set(Wt?16753492:16769710),G.intensity=Wt?3.35:4.2,F.color.set(Wt?8491215:12835070),F.groundColor.set(Wt?13465686:16767662),F.intensity=Wt?.57:.98,_t(Wt),v.emissive.set(Wt?5401766:16774091),v.emissiveIntensity=Wt?.31:.68,v.color.set(Wt?3690360:15329229),e.backgroundIntensity=Wt?1.44:1.03,e.environmentIntensity=Wt?.21:.4,S.material.uniforms.sunset.value=+Wt,a.windowLight.value=+Wt,e.backgroundRotation.y=Wt?-1.9:0,yt("light").textContent=Wt?"\u663C\u666F":"\u5915\u666F",document.body.dataset.dusk=String(Wt),A=!0}function bt(){let rt=innerWidth,ut=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,2160/rt,1620/ut,2)),t.setSize(rt,ut,!1),n.aspect=rt/ut,n.fov=rt<ut?80:62,n.updateProjectionMatrix(),A=!0}function xt(){Lt=0,ae=!1,yt("auto").textContent="\u25B6 \u81EA\u52D5\u3067\u6B69\u304F"}function gt(){Y.reset(),(K||H)&&(it(!1),H=0),z(),Et(null),L.yaw=L.pitch=L.side=0,P=!1,yt("air").setAttribute("aria-pressed",!1),A=!0}function Bt(rt){let[,ut,zt]=Z[rt];xt(),gt(),Object.assign(L,{s:ut,room:zt}),rt||(L.yaw=Na/2,L.pitch=.161),rt===1&&(L.pitch=.036),rt===4&&(L.yaw=-1.76,L.pitch=-.142),rt===5&&(L.pitch=.17),rt===6&&(L.pitch=.055,L.yaw=.54),zt&&(L.yaw=Na/2-.29,L.pitch=-.115)}for(let[rt,[ut]]of Z.entries()){let zt=document.createElement("button");zt.textContent=ut,zt.onclick=()=>Bt(rt),U.push(zt),document.querySelector("nav").append(zt)}function W(rt){if(L.room>0){let ut=Math.min(rt,L.room);L.room=Pn(L.room-ut,0,8.27),rt-=ut}L.s=Pn(L.s+rt,0,M),L.s===M&&xt(),A=!0}yt("auto").onclick=()=>{if(z(),ae)return xt();St&&(gt(),L.room=0),L.s>=M&&Bt(0),Lt=0,ae=!0,yt("auto").textContent="\u2161 \u4E00\u6642\u505C\u6B62"},yt("street").onclick=xt,yt("aim").onclick=()=>{Y.reset(),L.yaw=L.pitch=0},yt("air").onclick=()=>{z(),P=!P,yt("air").setAttribute("aria-pressed",P),A=!0},yt("light").onclick=()=>{Wt=!Wt,et()},yt("speed").onclick=()=>{N=N===1?4:N===4?12:1,yt("speed").textContent=N===1?"\u7B49\u901F":N+"\u500D\u901F"},yt("door").onclick=()=>{z(),xt(),Lt=L.room>3.67?-1:1},yt("photo").onclick=()=>document.body.classList.toggle("quiet"),D.oninput=()=>{xt(),gt(),L.s=+D.value,L.room=0};function dt(rt,ut,zt){k.fillStyle="#122d3a",k.fillRect(0,0,300,300),k.globalAlpha=.64;let Yt=.297,Ce=150-rt*Yt,he=150-ut*Yt;k.drawImage(g,Ce,he,2048*Yt,2048*Yt),k.globalAlpha=1,k.save(),k.translate(Ce,he),k.scale(Yt,Yt),k.beginPath();for(let ze=0;ze<=M;ze+=4){let Ke=u.point(ze);k.lineTo(Ke.x,Ke.z)}k.lineWidth=12,k.strokeStyle="#172a30",k.stroke(),k.lineWidth=6,k.strokeStyle="#ffdb8b",k.stroke(),k.translate(rt,ut),k.scale(1.5,1.5),k.rotate(-zt),k.beginPath(),k.moveTo(0,-28),k.lineTo(19,20),k.lineTo(0,13),k.lineTo(-19,20),k.closePath(),k.lineWidth=5,k.strokeStyle="white",k.stroke(),k.fillStyle="#ed5324",k.fill(),k.restore(),k.font="600 21px system-ui",k.fillStyle="#fff",k.fillText("N",142,29)}function pt(rt){let ut=L.s,zt=ut>u.end?ut-u.end:0,Yt=u.frame(Math.min(ut,u.end),ut>u.end-6?8:3),Ce=ce.smootherstep(Gt,0,1),he=ce.lerp(L.side-L.room,-5.3,Ce),ze=Ce*1.476,Ke=ce.smootherstep(H,0,1),ui=ce.radToDeg(2*Math.atan(Math.max(.245,.405/n.aspect)/.709)),Dn=ce.lerp(Y.fov(ce.lerp(innerWidth<innerHeight?80:62,innerWidth<innerHeight?66:38,Ce)),ui,Ke);n.fov!==Dn&&(n.fov=Dn,n.updateProjectionMatrix());let fn=St?.x??Yt.x+he*Yt.sin+(zt+ze)*Yt.cos,dn=St?.z??Yt.z+he*Yt.cos-(zt+ze)*Yt.sin,Tr=(St?.height??Yt.y)+1.63-.024*Ce+(rt&&!st.matches?St?.021*Math.sin(St.stride*6.1):.033*Math.sin((L.s+L.room)*8.2):0),Jn=(St?.yaw??Yt.yaw-Na/2)+(1-Ce)*L.yaw+Y.yaw,Er=Y.elevation(P?L.pitch*.5-.315:ce.lerp(Pn(L.pitch+(St?0:Yt.slope*.65),-1.28,1.35),-.515,Ce));n.position.set(fn,Tr+(P?83:0),dn),P&&n.position.add(new V(Math.sin(Jn)*55,0,Math.cos(Jn)*55)),!St&&!P&&Math.abs(ut-u.marks.\u5C55\u671B\u53F0)<8&&(n.position.y+=.38*ce.smootherstep(8-Math.abs(ut-u.marks.\u5C55\u671B\u53F0),0,7));let fi=u.frame(d,3);T.position.set(fi.x-fi.sin*7,fi.y+2.73,fi.z-fi.cos*7);let di=u.frame(u.end,8);if(I.position.set(di.x+di.cos*18,di.y+4.53,di.z-di.sin*18),n.rotation.set(Er,Jn,0,"YXZ"),Ke>0){n.position.lerp(new V(ht.x,ht.height+1.722,ht.z),Ke);let C=new yn().setFromEuler(new nn(-1.233,ht.yaw,0,"YXZ"));n.quaternion.slerp(C,Ke)}(G.target.position.distanceTo(n.position)>9||A&&!rt)&&(G.target.position.copy(n.position),G.position.copy(n.position).add(Wt?new V(9,5,50):new V(15,38,51)),t.shadowMap.needsUpdate=!0);for(let[C,X]of _)X.visible=Math.abs(C*72+36-ut)<236||Math.hypot(u.point(C*72).x-fn,u.point(C*72).z-dn)<170;m.visible=ut<230||P;let Ln=!P&&(L.room>3.7||zt>5||!!St?.station||!!St?.book);b(ut,Wt,St?.book),y(ut,Ft,n.position)&&(t.shadowMap.needsUpdate=!0),Ct.update(Math.abs(ut-x)<22,Ut,st.matches),T.intensity=ce.lerp(19,8,Ce),w(Ft,ut,Wt),at(Ft/1e3,n.position),lt(Ft/1e3,Wt),Vt(Ft,!!St?.port,(A||O)&&!rt);let Fa=ut<u.streetEnd+5&&!P;f.render(Ft,St?.height??Yt.y,Fa?Ln?.39:Wt?1:.42:0,(A||O)&&!rt),Q.update(fn,dn,ut,St?.port,Ln,P,!!St?.book||L.room>3.7),s(Ln,Wt,rt,Ut,Ce),i.dataset.camera=[n.rotation.y,n.rotation.x,n.fov].map(C=>C.toFixed(4)).join(","),document.body.dataset.roam=St?.port?"port":St?"free":"guide",document.body.dataset.position=fn.toFixed(2)+","+dn.toFixed(2);let As=ut<u.streetStart-10?0:ut<u.streetEnd?1:ut<u.marks.\u5C55\u671B\u53F0-53?2:ut<u.end-88?3:4;yt("help").textContent=zt>4?"\u67B6\u7A7A\u306E\u5317\u658E\u5C55\u3000\u4F5C\u54C1\u753B\u50CF The Met, Public Domain":L.room>1?"\u5E97\u5185\u306E\u4E00\u4F8B\u3000\u2191 \u3067\u901A\u308A\u306B\u623B\u308B":Math.abs(ut-d)<3?"\u2190 \u5DE6\u306E\u55AB\u8336\u5E97\u3078":"\u2191 \u2193 \u3067\u9053\u306A\u308A\u306B\u79FB\u52D5",yt("books").textContent=St?.book?"\u901A\u308A\u306B\u623B\u308B":"\u53E4\u66F8\u5E97\u3078",yt("pier").textContent=St?.port?"\u99C5\u3078\u623B\u308B":"\u685F\u6A4B\u3078",yt("spiral").hidden=Math.abs(L.s-u.marks.\u5C55\u671B\u53F0)>60,yt("read").hidden=!St?.book||P,K&&yt("pageNo").dataset.number!==String(Ct.page)&&(yt("pageNo").textContent=Ct.page+" / "+Ct.length,yt("pageNo").dataset.number=String(Ct.page),yt("folioTitle").textContent=Ct.title,yt("folioNote").textContent=Ct.note,yt("artwork").src=window.prints[Ct.page-1].src,yt("artwork").alt=window.prints[Ct.page-1].title),yt("prev").disabled=Ct.page===1,yt("next").disabled=Ct.page===Ct.length,yt("seat").hidden=P||L.room<3.7,yt("seat").textContent=Mt?"\u5E2D\u3092\u7ACB\u3064":"\u5E2D\u306B\u7740\u304F",document.body.dataset.seated=String(Gt===1),yt("door").hidden=!!Gt||Mt||!!St||P||Math.abs(ut-d)>7,yt("door").textContent=L.room>3.67?"\u901A\u308A\u3078\u623B\u308B":"\u55AB\u8336\u5E97\u306B\u5165\u308B",yt("place").textContent=St?.book?"\u3057\u307E\u306A\u307F\u6587\u5EAB":St?.spiral?"\u5C55\u671B\u53F0\u306E\u3089\u305B\u3093\u968E\u6BB5":St?.station?"\u5C3E\u9053\u99C5 \u30B3\u30F3\u30B3\u30FC\u30B9":St?.port?"\u5C3E\u9053\u6E2F":L.room>3.7?"\u672C\u901A\u308A\u306E\u55AB\u8336\u5E97":ix[As],yt("alt").textContent=St?.book?"\u67B6\u7A7A\u306E\u53E4\u66F8\u5E97\u3000\u30FB\u3000\u672C\u901A\u308A\u5546\u5E97\u8857":St?.spiral?"\u5343\u5149\u5BFA\u516C\u5712\u3000\u30FB\u3000\u5C55\u671B\u6B69\u5ECA":St?.port?"\u99C5\u524D\u5E83\u5834\u3000\u30FB\u3000\u6D77\u6CBF\u3044\u306E\u904A\u6B69\u9053":`${Math.round(ut*pl).toLocaleString("ja-JP")} / ${Math.round(M*pl).toLocaleString("ja-JP")} m\u3000\u3000\u6A19\u9AD8 \u7D04 ${Math.round(St?.height??Yt.y)} m`,D.value=ut,U.forEach((C,X)=>C.setAttribute("aria-pressed",X===2?L.room>3.7:X===6?zt>5:!Ln&&!St?.port&&Z[X][3]===As)),St&&(yt("help").textContent="WASD / \u5DE6\u30D1\u30C3\u30C9\u3067\u79FB\u52D5\u3000Shift \u3067\u65E9\u6B69\u304D"),Mt&&(yt("help").textContent="\u55AB\u8336\u306E\u4E00\u4F8B\u3000\u81EA\u5BB6\u88FD\u30D7\u30EA\u30F3\u3068\u30AB\u30D5\u30A7\u30AA\u30EC"),K&&(yt("help").textContent="\u845B\u98FE\u5317\u658E\u3000\u4F5C\u54C1\u753B\u50CF The Met, Public Domain"),yt("street").hidden=Ln,Ln||(yt("street").href=Wu(fn,dn,Jn,Er)),dt(fn,dn,Jn),document.body.dataset.at=String(As),document.body.dataset.indoor=String(Ln),document.body.dataset.distance=ut.toFixed(2),O=!1,A=!1}let At=["KeyW","KeyS","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];addEventListener("keydown",rt=>{if(!(rt.metaKey||rt.altKey||rt.ctrlKey||rt.isComposing)){if(K){rt.code==="Escape"&&(yt("enlarged").hidden?yt("closeBook").click():nt(!1)),rt.code==="ArrowRight"&&yt("next").click(),rt.code==="ArrowLeft"&&yt("prev").click();return}if(rt.code==="ShiftLeft"||rt.code==="ShiftRight"){J.add(rt.code);return}rt.code==="KeyF"&&!rt.repeat&&!rt.ctrlKey&&!rt.metaKey&&!rt.altKey&&yt("roam").click(),rt.code==="KeyH"&&yt("photo").click(),!(!At.includes(rt.code)||rt.target===D&&rt.code.startsWith("Arrow"))&&(rt.preventDefault(),xt(),J.add(rt.code))}}),addEventListener("keyup",rt=>J.delete(rt.code)),addEventListener("blur",()=>{J.clear(),xt(),ct=tt=0}),ot.onpointerdown=rt=>{ot.setPointerCapture(rt.pointerId),ot.onpointermove(rt)},ot.onpointermove=rt=>{if(!ot.hasPointerCapture(rt.pointerId))return;xt();let ut=ot.getBoundingClientRect(),zt=rt.clientX-ut.left-ut.width/2,Yt=rt.clientY-ut.top-ut.height/2,Ce=Math.max(24,Math.hypot(zt,Yt));ct=zt/Ce,tt=-Yt/Ce,ot.firstChild.style.transform=`translate(${ct*22}px,${-tt*22}px)`},ot.onlostpointercapture=()=>{ct=tt=0,ot.firstChild.style.transform=""};let ft=(rt,ut)=>Number(J.has(rt)||J.has(ut)),st=matchMedia("(prefers-reduced-motion: reduce)"),Pt=0;function Xt(rt){let ut=Pn((rt-B)/1e3,0,.15);B=rt,Ft=rt,Ut=ut,Y.frame(ut);let zt=ae?1:tt+ft("KeyW","ArrowUp")-ft("KeyS","ArrowDown"),Yt=ct+ft("KeyD","ArrowRight")-ft("KeyA","ArrowLeft");(zt||Yt)&&(Mt||Gt)&&z(),H!==Number(K)&&(H=st.matches?Number(K):Pn(H+ut*(K?1:-1),0,1),A=!0),Ct.turning&&(A=!0),Gt!==Number(Mt)&&(Gt=st.matches?Number(Mt):Pn(Gt+ut*(Mt?1:-1),0,1),A=!0);let Ce=!!(zt||Yt||Lt);if(Lt){let he=1-Math.exp(-ut*3.6);L.s+=(d-L.s)*he,L.side*=1-he,L.room=Pn(L.room+Lt*ut*2.25,0,5.72),L.yaw+=(Na/2-.14-L.yaw)*he,L.pitch*=1-he,(L.room===5.72||L.room===0)&&(Lt=0),A=!0}if(St){if(zt||Yt){let he=ut*(J.has("ShiftLeft")||J.has("ShiftRight")?4.8:2.54)/Math.max(1,Math.hypot(zt,Yt)),ze=St.yaw+L.yaw+Y.yaw,Ke=Math.cos(ze),ui=Math.sin(ze),{x:Dn,z:fn}=St;Cu(L,St,he*(Ke*Yt-ui*zt),-he*(Ke*zt+ui*Yt),qt),St.stride+=Math.hypot(St.x-Dn,St.z-fn),L.s>M&&(L.s=M,Et(null),L.yaw=0),A=!0}}else{if(zt){if(!Y.manual){let he=Math.exp(-ut*1.55),ze=ae?1-ce.smootherstep(Math.abs(L.s-u.marks.\u5C55\u671B\u53F0),4,30):0;L.yaw=L.yaw*he-1.59*ze*(1-he),L.pitch=L.pitch*he-.28*ze*(1-he)}W(ut*1.65*zt*(L.room||L.s>u.end?1:N))}if(Yt||zt){if(Math.abs(L.s-d)<2.3&&Yt<0)L.s=d,L.room=Pn(L.room-Yt*ut*2,0,8.27);else if(L.room>0)L.room=Pn(L.room-Yt*ut*2,0,8.27);else{let he=L.s>u.end+14?Math.min(15,1.4+(L.s-u.end-14)*4):L.s>u.end-6?1.4:L.s>u.streetStart&&L.s<u.streetEnd?2.18:u.width(L.s)-.91;L.side=Pn(L.side+Yt*ut*2,-he,he)}A=!0}}(A||O||Ce!==E||!document.hidden&&!st.matches&&rt-Pt>42)&&(pt(Ce),Pt=rt),E=Ce,requestAnimationFrame(Xt)}addEventListener("resize",bt),bt(),et(),location.hash==="#lanterns"||!location.hash&&window.plan?.start===8?(Bt(1),Wt=!0,et()):location.hash==="#coffee"?(Bt(2),Mt=!0,Gt=1):location.hash==="#books"||window.plan?.start===9?Rt():window.plan?.start===7||location.hash==="#port"?le():Bt(window.plan?.start||0),pt(!1),yt("wait").hidden=!0,requestAnimationFrame(Xt)}rx().catch(i=>{console.error(i),yt("wait").textContent="\u8857\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\u3002WebGL 2\u3068\u5730\u5F62\u30D5\u30A1\u30A4\u30EB\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"});})();
