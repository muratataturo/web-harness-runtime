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
"use strict";(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ol=0,mc=1,zl=2;var gc=1,wo=2,An=3,mn=0,Ne=1,ge=2,Wn=0,xi=1,xc=2,_c=3,vc=4,kl=5,ii=100,Vl=101,Gl=102,Hl=103,Wl=104,Xl=200,ql=201,Yl=202,Zl=203,Wr=204,Xr=205,Jl=206,$l=207,Kl=208,jl=209,Ql=210,th=211,eh=212,nh=213,ih=214,To=0,Eo=1,Ao=2,_i=3,Co=4,Ro=5,Io=6,Po=7,yc=0,sh=1,rh=2,Xn=0,oh=1,ah=2,ch=3,lh=4,hh=5,uh=6,fh=7;var Mc=300,Ri=301,Ii=302,ai=303,Do=304,ar=306,vi=1e3,ni=1001,qr=1002,qe=1003,dh=1004;var cr=1005;var gn=1006,Lo=1007;var ci=1008;var We=1009,Sc=1010,bc=1011,hs=1012,Uo=1013,Cn=1014,yn=1015,Rn=1016,No=1017,Fo=1018,us=1020,wc=35902,Tc=35899,Ec=1021,Ac=1022,cn=1023,Qi=1026,fs=1027,Bo=1028,Oo=1029,Cc=1030,zo=1031;var ko=1033,lr=33776,hr=33777,ur=33778,fr=33779,Vo=35840,Go=35841,Ho=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37808,Jo=37809,$o=37810,Ko=37811,jo=37812,Qo=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,oa=37820,aa=37821,ca=36492,la=36494,ha=36495,ua=36283,fa=36284,da=36285,pa=36286;var Bs=2300,Yr=2301,Hr=2302,sc=2400,rc=2401,oc=2402;var ph=3200,mh=3201;var Rc=0,gh=1,qn="",he="srgb",yi="srgb-linear",Os="linear",re="srgb";var gi=7680;var ac=519,xh=512,_h=513,vh=514,Ic=515,yh=516,Mh=517,Sh=518,bh=519,cc=35044;var Pc="300 es",pn=2e3,zs=2001;var kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],al=1234567,Ls=Math.PI/180,ts=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Dc(i,t){return(i%t+t)%t}function Vu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gu(i,t,e){return i!==t?(e-i)/(t-i):0}function Us(i,t,e){return(1-e)*i+e*t}function Hu(i,t,e,n){return Us(i,t,1-Math.exp(-e*n))}function Wu(i,t=1){return t-Math.abs(Dc(i,t*2)-t)}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function Ju(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(al=i);let t=al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(i){return i*Ls}function ju(i){return i*ts}function Qu(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),m=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*m,a*l);break;case"YZY":i.set(c*m,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*m,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe={DEG2RAD:Ls,RAD2DEG:ts,generateUUID:ds,clamp:$t,euclideanModulo:Dc,mapLinear:Vu,inverseLerp:Gu,lerp:Us,damp:Hu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:Zu,randFloatSpread:Ju,seededRandom:$u,degToRad:Ku,radToDeg:ju,isPowerOfTwo:Qu,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:He,denormalize:Ki},Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],m=r[o+0],d=r[o+1],_=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=_,t[e+3]=y;return}if(u!==y||c!==m||l!==d||h!==_){let p=1-a,f=c*m+l*d+h*_+u*y,S=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,f*S);p=Math.sin(p*w)/T,a=Math.sin(a*w)/T}let v=a*S;if(c=c*p+m*v,l=l*p+d*v,h=h*p+_*v,u=u*p+y*v,p===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],m=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*d-l*m,t[e+1]=c*_+h*m+l*u-a*d,t[e+2]=l*_+h*d+a*m-c*u,t[e+3]=h*_-a*u-c*m-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),m=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=m*h*u+l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u-m*d*_;break;case"YXZ":this._x=m*h*u+l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u+m*d*_;break;case"ZXY":this._x=m*h*u-l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u-m*d*_;break;case"ZYX":this._x=m*h*u-l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u+m*d*_;break;case"YZX":this._x=m*h*u+l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u-m*d*_;break;case"XZY":this._x=m*h*u-l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u+m*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],m=n+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,m=Math.sin(e*h)/l;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new O,cl=new xn,Yt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],m=n[2],d=n[5],_=n[8],y=s[0],p=s[3],f=s[6],S=s[1],x=s[4],v=s[7],T=s[2],w=s[5],E=s[8];return r[0]=o*y+a*S+c*T,r[3]=o*p+a*x+c*w,r[6]=o*f+a*v+c*E,r[1]=l*y+h*S+u*T,r[4]=l*p+h*x+u*w,r[7]=l*f+h*v+u*E,r[2]=m*y+d*S+_*T,r[5]=m*p+d*x+_*w,r[8]=m*f+d*v+_*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,m=a*c-h*r,d=l*r-o*c,_=e*u+n*m+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=m*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Da=new Yt;function Lc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){let i=ks("canvas");return i.style.display="block",i}var ll={};function es(i){i in ll||(ll[i]=!0,console.warn(i))}function Th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:he},outputColorSpaceConfig:{drawingBufferColorSpace:he}},[he]:{primaries:t,whitePoint:n,transfer:re,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:he}}}),i}var ee=sf();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=ks("canvas")),Oi.width=t.width,Oi.height=t.height;let s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,ns=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var of=0,Ua=new O,me=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=gn,o=ci,a=cn,c=We,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ds(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ua).x}get height(){return this.source.getSize(Ua).y}get depth(){return this.source.getSize(Ua).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};me.DEFAULT_IMAGE=null;me.DEFAULT_MAPPING=Mc;me.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],m=c[1],d=c[5],_=c[9],y=c[2],p=c[6],f=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+y)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(d+1)/2,T=(f+1)/2,w=(h+m)/4,E=(u+y)/4,R=(_+p)/4;return x>v&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=E/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(u-y)*(u-y)+(m-h)*(m-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(u-y)/S,this.z=(m-h)/S,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jr=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new me(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Jr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vs=class extends me{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends me{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),yr.subVectors(this.max,ws),zi.subVectors(t.a,ws),ki.subVectors(t.b,ws),Vi.subVectors(t.c,ws),Jn.subVectors(ki,zi),$n.subVectors(Vi,ki),fi.subVectors(zi,Vi);let e=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-fi.z,fi.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,fi.z,0,-fi.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-fi.y,fi.x,0];return!Na(e,zi,ki,Vi,yr)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,zi,ki,Vi,yr))?!1:(Mr.crossVectors(Jn,$n),e=[Mr.x,Mr.y,Mr.z],Na(e,zi,ki,Vi,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,vr=new wn,zi=new O,ki=new O,Vi=new O,Jn=new O,$n=new O,fi=new O,ws=new O,yr=new O,Mr=new O,di=new O;function Na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var af=new wn,Ts=new O,Fa=new O,Vn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):af.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Fa)),this.expandByPoint(Ts.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nn=new O,Ba=new O,Sr=new O,Kn=new O,Oa=new O,br=new O,za=new O,Gs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ba.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Ba);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=Kn.dot(this.direction),c=-Kn.dot(Sr),l=Kn.lengthSq(),h=Math.abs(1-o*o),u,m,d,_;if(h>0)if(u=o*c-a,m=o*a-c,_=r*h,u>=0)if(m>=-_)if(m<=_){let y=1/h;u*=y,m*=y,d=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m<=-_?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l):m<=_?(u=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ba).addScaledVector(Sr,m),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,c=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,c=(t.min.z-m.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Oa.subVectors(e,t),br.subVectors(n,t),za.crossVectors(Oa,br);let o=this.direction.dot(za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);let c=a*this.direction.dot(br.crossVectors(Kn,br));if(c<0)return null;let l=a*this.direction.dot(Oa.cross(Kn));if(l<0||c+l>o)return null;let h=-a*Kn.dot(za);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,m,d,_,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,m,d,_,y,p)}set(t,e,n,s,r,o,a,c,l,h,u,m,d,_,y,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=m,f[3]=d,f[7]=_,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,d=o*u,_=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+_*l,e[5]=m-y*l,e[9]=-a*c,e[2]=y-m*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*h,d=c*u,_=l*h,y=l*u;e[0]=m+y*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=y+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*h,d=c*u,_=l*h,y=l*u;e[0]=m-y*a,e[4]=-o*u,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=y-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*h,d=o*u,_=a*h,y=a*u;e[0]=c*h,e[4]=_*l-d,e[8]=m*l+y,e[1]=c*u,e[5]=y*l+m,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,d=o*l,_=a*c,y=a*l;e[0]=c*h,e[4]=y-m*u,e[8]=_*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+_,e[10]=m-y*u}else if(t.order==="XZY"){let m=o*c,d=o*l,_=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=m*u+y,e[5]=o*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=a*h,e[10]=y*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,lf)}lookAt(t,e,n){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),jn.crossVectors(n,$e),jn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),jn.crossVectors(n,$e)),jn.normalize(),wr.crossVectors($e,jn),s[0]=jn.x,s[4]=wr.x,s[8]=$e.x,s[1]=jn.y,s[5]=wr.y,s[9]=$e.y,s[2]=jn.z,s[6]=wr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],m=n[9],d=n[13],_=n[2],y=n[6],p=n[10],f=n[14],S=n[3],x=n[7],v=n[11],T=n[15],w=s[0],E=s[4],R=s[8],M=s[12],b=s[1],D=s[5],V=s[9],N=s[13],I=s[2],P=s[6],B=s[10],J=s[14],W=s[3],tt=s[7],at=s[11],H=s[15];return r[0]=o*w+a*b+c*I+l*W,r[4]=o*E+a*D+c*P+l*tt,r[8]=o*R+a*V+c*B+l*at,r[12]=o*M+a*N+c*J+l*H,r[1]=h*w+u*b+m*I+d*W,r[5]=h*E+u*D+m*P+d*tt,r[9]=h*R+u*V+m*B+d*at,r[13]=h*M+u*N+m*J+d*H,r[2]=_*w+y*b+p*I+f*W,r[6]=_*E+y*D+p*P+f*tt,r[10]=_*R+y*V+p*B+f*at,r[14]=_*M+y*N+p*J+f*H,r[3]=S*w+x*b+v*I+T*W,r[7]=S*E+x*D+v*P+T*tt,r[11]=S*R+x*V+v*B+T*at,r[15]=S*M+x*N+v*J+T*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],m=t[10],d=t[14],_=t[3],y=t[7],p=t[11],f=t[15];return _*(+r*c*u-s*l*u-r*a*m+n*l*m+s*a*d-n*c*d)+y*(+e*c*d-e*l*m+r*o*m-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*m+s*o*u-n*o*m+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],m=t[10],d=t[11],_=t[12],y=t[13],p=t[14],f=t[15],S=u*p*l-y*m*l+y*c*d-a*p*d-u*c*f+a*m*f,x=_*m*l-h*p*l-_*c*d+o*p*d+h*c*f-o*m*f,v=h*y*l-_*u*l+_*a*d-o*y*d-h*a*f+o*u*f,T=_*u*c-h*y*c-_*a*m+o*y*m+h*a*p-o*u*p,w=e*S+n*x+s*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=S*E,t[1]=(y*m*r-u*p*r-y*s*d+n*p*d+u*s*f-n*m*f)*E,t[2]=(a*p*r-y*c*r+y*s*l-n*p*l-a*s*f+n*c*f)*E,t[3]=(u*c*r-a*m*r-u*s*l+n*m*l+a*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*p*r-_*m*r+_*s*d-e*p*d-h*s*f+e*m*f)*E,t[6]=(_*c*r-o*p*r-_*s*l+e*p*l+o*s*f-e*c*f)*E,t[7]=(o*m*r-h*c*r+h*s*l-e*m*l-o*s*d+e*c*d)*E,t[8]=v*E,t[9]=(_*u*r-h*y*r-_*n*d+e*y*d+h*n*f-e*u*f)*E,t[10]=(o*y*r-_*a*r+_*n*l-e*y*l-o*n*f+e*a*f)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=T*E,t[13]=(h*y*s-_*u*s+_*n*m-e*y*m-h*n*p+e*u*p)*E,t[14]=(_*a*s-o*y*s-_*n*c+e*y*c+o*n*p-e*a*p)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*m+e*a*m)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,m=r*l,d=r*h,_=r*u,y=o*h,p=o*u,f=a*u,S=c*l,x=c*h,v=c*u,T=n.x,w=n.y,E=n.z;return s[0]=(1-(y+f))*T,s[1]=(d+v)*T,s[2]=(_-x)*T,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(m+f))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(_+x)*E,s[9]=(p-S)*E,s[10]=(1-(m+y))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gi.set(s[0],s[1],s[2]).length(),o=Gi.set(s[4],s[5],s[6]).length(),a=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let l=1/r,h=1/o,u=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),_,y;if(c)_=r/(o-r),y=o*r/(o-r);else if(a===pn)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===zs)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),_,y;if(c)_=1/(o-r),y=o/(o-r);else if(a===pn)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===zs)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gi=new O,fn=new Qt,cf=new O(0,0,0),lf=new O(1,1,1),jn=new O,wr=new O,$e=new O,fl=new Qt,dl=new xn,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,pl=new O,Hi=new xn,Fn=new Qt,Tr=new O,Es=new O,uf=new O,ff=new xn,ml=new O(1,0,0),gl=new O(0,1,0),xl=new O(0,0,1),_l={type:"added"},df={type:"removed"},Wi={type:"childadded",child:null},ka={type:"childremoved",child:null},Ee=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new je,n=new xn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Yt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(ml,t)}rotateY(t){return this.rotateOnAxis(gl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ml,t)}translateY(t){return this.translateOnAxis(gl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Es,Tr,this.up):Fn.lookAt(Tr,Es,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new O(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new O,Bn=new O,Va=new O,On=new O,Xi=new O,qi=new O,vl=new O,Ga=new O,Ha=new O,Wa=new O,Xa=new ie,qa=new ie,Ya=new ie,ei=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Bn.subVectors(n,e),Va.subVectors(t,e);let o=dn.dot(dn),a=dn.dot(Bn),c=dn.dot(Va),l=Bn.dot(Bn),h=Bn.dot(Va),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(l*c-a*h)*m,_=(o*h-a*c)*m;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Bn.subVectors(t,e),dn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),dn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xi.subVectors(s,n),qi.subVectors(r,n),Ga.subVectors(t,n);let c=Xi.dot(Ga),l=qi.dot(Ga);if(c<=0&&l<=0)return e.copy(n);Ha.subVectors(t,s);let h=Xi.dot(Ha),u=qi.dot(Ha);if(h>=0&&u<=h)return e.copy(s);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);Wa.subVectors(t,r);let d=Xi.dot(Wa),_=qi.dot(Wa);if(_>=0&&d<=_)return e.copy(r);let y=d*l-c*_;if(y<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(qi,a);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return vl.subVectors(r,s),a=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(vl,a);let f=1/(p+y+m);return o=y*f,a=m*f,e.copy(n).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Dc(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=he){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return ee.workingToColorSpace(Oe.copy(this),t),Math.round($t(Oe.r*255,0,255))*65536+Math.round($t(Oe.g*255,0,255))*256+Math.round($t(Oe.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=he){ee.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==he?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Er);let n=Us(Qn.h,Er.h,e),s=Us(Qn.s,Er.s,e),r=Us(Qn.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new qt;qt.NAMES=Eh;var pf=0,Gn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=xi,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wr,this.blendDst=Xr,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wr&&(n.blendSrc=this.blendSrc),this.blendDst!==Xr&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ue=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new O,Ar=new Et,mf=0,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}};var Ws=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},gf=0,rn=new Qt,Ja=new Ee,Yi=new O,Ke=new wn,As=new wn,De=new O,fe=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lc(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Ke.min,As.min),Ke.expandByPoint(De),De.addVectors(Ke.max,As.max),Ke.expandByPoint(De)):(Ke.expandByPoint(As.min),Ke.expandByPoint(As.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(t,l),De.add(Yi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new O,c[R]=new O;let l=new O,h=new O,u=new O,m=new Et,d=new Et,_=new Et,y=new O,p=new O;function f(R,M,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),m.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),_.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(m),_.sub(m);let D=1/(d.x*_.y-_.x*d.y);isFinite(D)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(D),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(D),a[R].add(y),a[M].add(y),a[b].add(y),c[R].add(p),c[M].add(p),c[b].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,M=S.length;R<M;++R){let b=S[R],D=b.start,V=b.count;for(let N=D,I=D+V;N<I;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new O,v=new O,T=new O,w=new O;function E(R){T.fromBufferAttribute(s,R),w.copy(T);let M=a[R];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(w,M);let D=v.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,M=S.length;R<M;++R){let b=S[R],D=b.start,V=b.count;for(let N=D,I=D+V;N<I;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let m=0,d=t.count;m<d;m+=3){let _=t.getX(m+0),y=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,m=new l.constructor(c.length*h),d=0,_=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let f=0;f<h;f++)m[_++]=l[d++]}return new Le(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let m=l[h],d=t(m,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yl=new Qt,pi=new Gs,Cr=new Vn,Ml=new O,Rr=new O,Ir=new O,Pr=new O,$a=new O,Dr=new O,Sl=new O,Lr=new O,Zt=class extends Ee{constructor(t=new fe,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&($a.fromBufferAttribute(u,t),o?Dr.addScaledVector($a,h):Dr.addScaledVector($a.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(Cr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Cr,Ml)===null||pi.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(yl.copy(r).invert(),pi.copy(t.ray).applyMatrix4(yl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=m.length;_<y;_++){let p=m[_],f=o[p.materialIndex],S=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=S,T=x;v<T;v+=3){let w=a.getX(v),E=a.getX(v+1),R=a.getX(v+2);s=Ur(this,f,t,n,l,h,u,w,E,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=_,f=y;p<f;p+=3){let S=a.getX(p),x=a.getX(p+1),v=a.getX(p+2);s=Ur(this,o,t,n,l,h,u,S,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,y=m.length;_<y;_++){let p=m[_],f=o[p.materialIndex],S=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=S,T=x;v<T;v+=3){let w=v,E=v+1,R=v+2;s=Ur(this,f,t,n,l,h,u,w,E,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=_,f=y;p<f;p+=3){let S=p,x=p+1,v=p+2;s=Ur(this,o,t,n,l,h,u,S,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function xf(i,t,e,n,s,r,o,a){let c;if(t.side===Ne?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===mn,a),c===null)return null;Lr.copy(a),Lr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lr);return l<e.near||l>e.far?null:{distance:l,point:Lr.clone(),object:i}}function Ur(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Rr),i.getVertexPosition(c,Ir),i.getVertexPosition(l,Pr);let h=xf(i,t,e,n,Rr,Ir,Pr,Sl);if(h){let u=new O;ei.getBarycoord(Sl,Rr,Ir,Pr,u),s&&(h.uv=ei.getInterpolatedAttribute(s,a,c,l,u,new Et)),r&&(h.uv1=ei.getInterpolatedAttribute(r,a,c,l,u,new Et)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new O,materialIndex:0};ei.getNormal(Rr,Ir,Pr,m.normal),h.face=m,h.barycoord=u}return h}var Tn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],m=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function _(y,p,f,S,x,v,T,w,E,R,M){let b=v/E,D=T/R,V=v/2,N=T/2,I=w/2,P=E+1,B=R+1,J=0,W=0,tt=new O;for(let at=0;at<B;at++){let H=at*D-N;for(let et=0;et<P;et++){let lt=et*b-V;tt[y]=lt*S,tt[p]=H*x,tt[f]=I,l.push(tt.x,tt.y,tt.z),tt[y]=0,tt[p]=0,tt[f]=w>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(et/E),u.push(1-at/R),J+=1}}for(let at=0;at<R;at++)for(let H=0;H<E;H++){let et=m+H+P*at,lt=m+H+P*(at+1),xt=m+(H+1)+P*(at+1),vt=m+(H+1)+P*at;c.push(et,lt,vt),c.push(lt,xt,vt),W+=6}a.addGroup(d,W,M),d+=W,m+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Pi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=Pi(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Ah={clone:Pi,merge:ze},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pi(t.uniforms),this.uniformsGroups=_f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qs=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new O,bl=new Et,wl=new Et,Te=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,bl,wl),e.subVectors(wl,bl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zi=-90,Ji=1,Kr=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(Zi,Ji,t,e);s.layers=this.layers,this.add(s);let r=new Te(Zi,Ji,t,e);r.layers=this.layers,this.add(r);let o=new Te(Zi,Ji,t,e);o.layers=this.layers,this.add(o);let a=new Te(Zi,Ji,t,e);a.layers=this.layers,this.add(a);let c=new Te(Zi,Ji,t,e);c.layers=this.layers,this.add(c);let l=new Te(Zi,Ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,m,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ys=class extends me{constructor(t=[],e=Ri,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jr=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Wn});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=gn),new Kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},se=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mf={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),f=this._getHandJoint(l,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&m>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mi=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qr=class extends me{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qe,h=qe,u,m){super(null,o,a,c,l,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$i=new Qt,Tl=new Qt,Nr=[],El=new wn,Sf=new Qt,Cs=new Zt,Rs=new Vn,_n=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),El.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(El)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Rs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$i),Tl.multiplyMatrices(n,$i),Cs.matrixWorld=Tl,Cs.raycast(t,Nr);for(let o=0,a=Nr.length;o<a;o++){let c=Nr[o];c.instanceId=r,c.object=this,e.push(c)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,Bo,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ka=new O,bf=new O,wf=new Yt,on=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ka.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wf.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Vn,Tf=new Et(.5,.5),Fr=new O,rs=class{constructor(t=new on,e=new on,n=new on,s=new on,r=new on,o=new on){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],m=r[6],d=r[7],_=r[8],y=r[9],p=r[10],f=r[11],S=r[12],x=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,f-_,T-S).normalize(),s[1].setComponents(l+o,d+h,f+_,T+S).normalize(),s[2].setComponents(l+a,d+u,f+y,T+x).normalize(),s[3].setComponents(l-a,d-u,f-y,T-x).normalize(),n)s[4].setComponents(c,m,p,v).normalize(),s[5].setComponents(l-c,d-m,f-p,T-v).normalize();else if(s[4].setComponents(l-c,d-m,f-p,T-v).normalize(),e===pn)s[5].setComponents(l+c,d+m,f+p,T+v).normalize();else if(e===zs)s[5].setComponents(c,m,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=Tf.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var os=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},to=new O,eo=new O,Al=new Qt,Is=new Gs,Br=new Vn,ja=new O,Cl=new O,no=class extends Ee{constructor(t=new fe,e=new os){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)to.fromBufferAttribute(e,s-1),eo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=to.distanceTo(eo);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Al.copy(s).invert(),Is.copy(t.ray).applyMatrix4(Al);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let y=d,p=_-1;y<p;y+=l){let f=h.getX(y),S=h.getX(y+1),x=Or(this,t,Is,c,f,S,y);x&&e.push(x)}if(this.isLineLoop){let y=h.getX(_-1),p=h.getX(d),f=Or(this,t,Is,c,y,p,_-1);f&&e.push(f)}}else{let d=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let y=d,p=_-1;y<p;y+=l){let f=Or(this,t,Is,c,y,y+1,y);f&&e.push(f)}if(this.isLineLoop){let y=Or(this,t,Is,c,_-1,d,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Or(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(to.fromBufferAttribute(a,s),eo.fromBufferAttribute(a,r),e.distanceSqToSegment(to,eo,ja,Cl)>n)return;ja.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ja);if(!(l<t.near||l>t.far))return{distance:l,point:Cl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Rl=new O,Il=new O,Js=class extends no{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Rl.fromBufferAttribute(e,s),Il.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rl.distanceTo(Il);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends me{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bi=class extends me{constructor(t,e,n=Cn,s,r,o,a=qe,c=qe,l,h=Qi,u=1){if(h!==Qi&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$s=class extends me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ks=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},js=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],_=0,y=[],p=n/2,f=0;S(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(d,2));function S(){let v=new O,T=new O,w=0,E=(e-t)/n;for(let R=0;R<=r;R++){let M=[],b=R/r,D=b*(e-t)+t;for(let V=0;V<=s;V++){let N=V/s,I=N*c+a,P=Math.sin(I),B=Math.cos(I);T.x=D*P,T.y=-b*n+p,T.z=D*B,u.push(T.x,T.y,T.z),v.set(P,E,B).normalize(),m.push(v.x,v.y,v.z),d.push(N,1-b),M.push(_++)}y.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let b=y[M][R],D=y[M+1][R],V=y[M+1][R+1],N=y[M][R+1];(t>0||M!==0)&&(h.push(b,D,N),w+=3),(e>0||M!==r-1)&&(h.push(D,V,N),w+=3)}l.addGroup(f,w,0),f+=w}function x(v){let T=_,w=new Et,E=new O,R=0,M=v===!0?t:e,b=v===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*b,0),m.push(0,b,0),d.push(.5,.5),_++;let D=_;for(let V=0;V<=s;V++){let I=V/s*c+a,P=Math.cos(I),B=Math.sin(I);E.x=M*B,E.y=p*b,E.z=M*P,u.push(E.x,E.y,E.z),m.push(0,b,0),w.x=P*.5+.5,w.y=B*.5*b+.5,d.push(w.x,w.y),_++}for(let V=0;V<s;V++){let N=T+V,I=D+V;v===!0?h.push(I,I+1,N):h.push(I+1,I,N),R+=3}l.addGroup(f,R,v===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Et:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Qt;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*h-d*u+this.aX,l=m*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zr=new O,Qa=new Nc,tc=new Nc,ec=new Nc,Hn=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),l=zr);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(h),d);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),Qa.initNonuniformCatmullRom(l.x,u.x,m.x,h.x,_,y,p),tc.initNonuniformCatmullRom(l.y,u.y,m.y,h.y,_,y,p),ec.initNonuniformCatmullRom(l.z,u.z,m.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(l.x,u.x,m.x,h.x,this.tension),tc.initCatmullRom(l.y,u.y,m.y,h.y,this.tension),ec.initCatmullRom(l.z,u.z,m.z,h.z,this.tension));return n.set(Qa.calc(c),tc.calc(c),ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ef(i,t){let e=1-i;return e*e*t}function Af(i,t){return 2*(1-i)*i*t}function Cf(i,t){return i*i*t}function Ns(i,t,e,n){return Ef(i,t)+Af(i,e)+Cf(i,n)}function Rf(i,t){let e=1-i;return e*e*e*t}function If(i,t){let e=1-i;return 3*e*e*i*t}function Pf(i,t){return 3*(1-i)*i*i*t}function Df(i,t){return i*i*i*t}function Fs(i,t,e,n,s){return Rf(i,t)+If(i,e)+Pf(i,n)+Df(i,s)}var so=class extends an{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends an{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y),Fs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends an{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends an{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends an{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends an{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y),Ns(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pl(a,c.x,l.x,h.x,u.x),Pl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Lf=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:Hn,CubicBezierCurve:so,CubicBezierCurve3:ro,EllipseCurve:Qs,LineCurve:oo,LineCurve3:ao,QuadraticBezierCurve:co,QuadraticBezierCurve3:tr,SplineCurve:lo});function Uf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ch(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=zf(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let m=e;m<s;m+=e){let d=i[m],_=i[m+1];d<a&&(a=d),_<c&&(c=_),d>h&&(h=d),_>u&&(u=_)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return er(r,o,e,a,c,l,0),o}function Ch(i,t,e,n,s){let r;if(s===$f(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Dl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Dl(o/n|0,i[o],i[o+1],r);return r&&as(r,r.next)&&(ir(r),r=r.next),r}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(as(e,e.next)||Me(e.prev,e,e.next)===0)){if(ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function er(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Wf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Ff(i,n,s,r):Nf(i)){t.push(c.i,i.i,l.i),ir(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Bf(wi(i),t),er(i,t,e,n,s,r,2)):o===2&&Of(i,t,e,n,s,r):er(wi(i),t,e,n,s,r,1);break}}}function Nf(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),m=Math.max(s,r,o),d=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=m&&_.y>=u&&_.y<=d&&Ds(s,a,r,c,o,l,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ff(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,m=o.y,d=Math.min(a,c,l),_=Math.min(h,u,m),y=Math.max(a,c,l),p=Math.max(h,u,m),f=lc(d,_,t,e,n),S=lc(y,p,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=f&&v&&v.z<=S;){if(x.x>=d&&x.x<=y&&x.y>=_&&x.y<=p&&x!==s&&x!==o&&Ds(a,h,c,u,l,m,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=y&&v.y>=_&&v.y<=p&&v!==s&&v!==o&&Ds(a,h,c,u,l,m,v.x,v.y)&&Me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=d&&x.x<=y&&x.y>=_&&x.y<=p&&x!==s&&x!==o&&Ds(a,h,c,u,l,m,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=S;){if(v.x>=d&&v.x<=y&&v.y>=_&&v.y<=p&&v!==s&&v!==o&&Ds(a,h,c,u,l,m,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Bf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!as(n,s)&&Ih(n,e,e.next,s)&&nr(n,s)&&nr(s,n)&&(t.push(n.i,e.i,s.i),ir(e),ir(e.next),e=i=s),e=e.next}while(e!==i);return wi(e)}function Of(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yf(o,a)){let c=Ph(o,a);o=wi(o,o.next),c=wi(c,c.next),er(o,t,e,n,s,r,0),er(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ch(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qf(l))}s.sort(kf);for(let r=0;r<s.length;r++)e=Vf(s[r],e);return e}function kf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vf(i,t){let e=Gf(i,t);if(!e)return t;let n=Ph(e,i);return wi(n,n.next),wi(e,e.next)}function Gf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(as(i,e))return e;do{if(as(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Rh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);nr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Hf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Hf(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function Wf(i,t,e,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xf(s)}function Xf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ds(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rh(i,t,e,n,s,r,o,a)}function Yf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zf(i,t)&&(nr(i,t)&&nr(t,i)&&Jf(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||as(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function Ih(i,t,e,n){let s=Vr(Me(i,t,e)),r=Vr(Me(i,t,n)),o=Vr(Me(e,n,i)),a=Vr(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&kr(i,e,t)||r===0&&kr(i,n,t)||o===0&&kr(e,i,n)||a===0&&kr(e,t,n))}function kr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vr(i){return i>0?1:i<0?-1:0}function Zf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function nr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Jf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ph(i,t){let e=hc(i.i,i.x,i.y),n=hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dl(i,t,e,n){let s=hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $f(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var uc=class{static triangulate(t,e,n=2){return Uf(t,e,n)}},cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ll(t),Ul(n,t);let o=t.length;e.forEach(Ll);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ul(n,e[c]);let a=uc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ll(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ul(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ti=class i extends fe{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new O,m=new Et,d=new O,_=new O,y=new O,p=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,d.x=f*1,d.y=-p,d.z=f*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,d.x=f*1,d.y=-p,d.z=f*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(_)}for(let S=0;S<=e;S++){let x=n+S*h*s,v=Math.sin(x),T=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*T,o.push(u.x,u.y,u.z),m.x=S/e,m.y=w/(t.length-1),a.push(m.x,m.y);let E=c[3*w+0]*v,R=c[3*w+1],M=c[3*w+0]*T;l.push(E,R,M)}}for(let S=0;S<e;S++)for(let x=0;x<t.length-1;x++){let v=x+S*t.length,T=v,w=v+t.length,E=v+t.length+1,R=v+1;r.push(T,w,R),r.push(E,R,w)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var de=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,m=e/c,d=[],_=[],y=[],p=[];for(let f=0;f<h;f++){let S=f*m-o;for(let x=0;x<l;x++){let v=x*u-r;_.push(v,-S,0),y.push(0,0,1),p.push(x/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let x=S+l*f,v=S+l*(f+1),T=S+1+l*(f+1),w=S+1+l*f;d.push(x,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new Xt(_,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vn=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,m=new O,d=[],_=[],y=[],p=[];for(let f=0;f<=n;f++){let S=[],x=f/n,v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),m.copy(u).normalize(),y.push(m.x,m.y,m.z),p.push(w+v,1-x),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let x=h[f][S+1],v=h[f][S],T=h[f+1][S],w=h[f+1][S+1];(f!==0||o>0)&&d.push(x,v,w),(f!==n-1||c<Math.PI)&&d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new Xt(_,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ei=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,m=new O;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let y=_/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let y=(s+1)*d+_-1,p=(s+1)*(d-1)+_-1,f=(s+1)*(d-1)+_,S=(s+1)*d+_;o.push(y,p,S),o.push(p,f,S)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var si=class i extends fe{constructor(t=new tr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Et,h=new O,u=[],m=[],d=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(d,2));function y(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),S(),f()}function p(x){h=t.getPointAt(x/e,h);let v=o.normals[x],T=o.binormals[x];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);c.x=M*v.x+R*T.x,c.y=M*v.y+R*T.y,c.z=M*v.z+R*T.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let T=(s+1)*(x-1)+(v-1),w=(s+1)*x+(v-1),E=(s+1)*x+v,R=(s+1)*(x-1)+v;_.push(T,w,R),_.push(w,E,R)}}function S(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Kt=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ho=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:r=t,a=2*e-n;break;case oc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rc:o=t,c=2*n-e;break;case oc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,f=-m*p+2*m*y-m*_,S=(1+m)*p+(-1.5-2*m)*y+(-.5+m)*_+1,x=(-1-d)*p+(1.5+d)*y+.5*_,v=d*p-d*y;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+S*o[l+T]+x*o[c+T]+v*o[u+T];return r}},po=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[c+m]*h;return r}},mo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case Yr:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Hr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Kf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,m=u-n,d=u+n;for(let _=0;_!==n;++_){let y=e[u+_];if(y!==e[m+_]||y!==e[d+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,m=o*n;for(let d=0;d!==n;++d)e[m+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Yr;var ri=class extends Qe{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Bs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="color";var xo=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="number";var _o=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},sr=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Qe{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Bs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="vector";var yo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dh=new yo,Mo=class{constructor(t){this.manager=t!==void 0?t:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rr=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nc=new Qt,Nl=new O,Fl=new O,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=We,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nl),Fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fl),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bl=new Qt,Ps=new O,ic=new O,fc=class extends So{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),ic.copy(n.position),ic.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ic),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Bl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,n.coordinateSystem,n.reversedDepth)}},En=class extends ls{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ci=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends So{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bo=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fc="\\[\\]\\.:\\/",jf=new RegExp("["+Fc+"]","g"),Bc="[^"+Fc+"]",Qf="[^"+Fc.replace("\\.","")+"]",td=/((?:WC+[\/:])*)/.source.replace("WC",Bc),ed=/(WCOD+)?/.source.replace("WCOD",Qf),nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),sd=new RegExp("^"+td+ed+nd+id+"$"),rd=["material","materials","bones","map"],pc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jf,"")}static parseTrackName(t){let e=sd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=pc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jg=new Float32Array(1);function Oc(i,t,e,n){let s=od(n);switch(e){case Ec:return i*t;case Bo:return i*t/s.components*s.byteLength;case Oo:return i*t/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case Ac:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case ko:return i*t*4/s.components*s.byteLength;case lr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ca:case la:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function od(i){switch(i){case We:case Sc:return{byteLength:1,components:1};case hs:case bc:case Rn:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case Cn:case Uo:case yn:return{byteLength:4,components:1};case wc:case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let m=0;for(let d=1;d<u.length;d++){let _=u[m],y=u[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++m,u[m]=y)}u.length=m+1;for(let d=0,_=u.length;d<_;d++){let y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zd=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,fp=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,k0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:xd,alphatest_fragment:_d,alphatest_pars_fragment:vd,aomap_fragment:yd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:bd,begin_vertex:wd,beginnormal_vertex:Td,bsdfs:Ed,iridescence_fragment:Ad,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Dd,color_fragment:Ld,color_pars_fragment:Ud,color_pars_vertex:Nd,color_vertex:Fd,common:Bd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:zd,displacementmap_pars_vertex:kd,displacementmap_vertex:Vd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Hd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:qd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:Zd,envmap_pars_vertex:Jd,envmap_physical_pars_fragment:op,envmap_vertex:$d,fog_vertex:Kd,fog_pars_vertex:jd,fog_fragment:Qd,fog_pars_fragment:tp,gradientmap_pars_fragment:ep,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:cp,lights_phong_fragment:lp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:fp,lights_fragment_begin:dp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:vp,map_fragment:yp,map_pars_fragment:Mp,map_particle_fragment:Sp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:Ep,morphcolor_vertex:Ap,morphnormal_vertex:Cp,morphtarget_pars_vertex:Rp,morphtarget_vertex:Ip,normal_fragment_begin:Pp,normal_fragment_maps:Dp,normal_pars_fragment:Lp,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:zp,iridescence_pars_fragment:kp,opaque_fragment:Vp,packing:Gp,premultiplied_alpha_fragment:Hp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:$p,shadowmap_vertex:Kp,shadowmask_pars_fragment:jp,skinbase_vertex:Qp,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:c0,uv_pars_fragment:l0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:y0,distanceRGBA_vert:M0,distanceRGBA_frag:S0,equirect_vert:b0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:E0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:D0,meshnormal_vert:L0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:B0,meshphysical_frag:O0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:V0,points_frag:G0,shadow_vert:H0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},Mt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},In={basic:{uniforms:ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ze([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ze([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ze([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ze([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ze([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ze([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ze([Mt.common,Mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ze([Mt.lights,Mt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};In.physical={uniforms:ze([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ma={r:0,b:0,g:0},Di=new je,Y0=new Qt;function Z0(i,t,e,n,s,r,o){let a=new qt(0),c=r===!0?0:1,l,h,u=null,m=0,d=null;function _(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function y(x){let v=!1,T=_(x);T===null?f(a,c):T&&T.isColor&&(f(T,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,v){let T=_(v);T&&(T.isCubeTexture||T.mapping===ar)?(h===void 0&&(h=new Zt(new Tn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Pi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(v.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(Di)),h.material.toneMapped=ee.getTransfer(T.colorSpace)!==re,(u!==T||m!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,m=T.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Zt(new de(2,2),new Ce({name:"BackgroundMaterial",uniforms:Pi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(T.colorSpace)!==re,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||m!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,m=T.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,v){x.getRGB(ma,Uc(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:y,addToRenderList:p,dispose:S}}function J0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(b,D,V,N,I){let P=!1,B=u(N,V,D);r!==B&&(r=B,l(r.object)),P=d(b,N,V,I),P&&_(b,N,V,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(b,D,V,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,V){let N=V.wireframe===!0,I=n[b.id];I===void 0&&(I={},n[b.id]=I);let P=I[D.id];P===void 0&&(P={},I[D.id]=P);let B=P[N];return B===void 0&&(B=m(c()),P[N]=B),B}function m(b){let D=[],V=[],N=[];for(let I=0;I<e;I++)D[I]=0,V[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,D,V,N){let I=r.attributes,P=D.attributes,B=0,J=V.getAttributes();for(let W in J)if(J[W].location>=0){let at=I[W],H=P[W];if(H===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),at===void 0||at.attribute!==H||H&&at.data!==H.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function _(b,D,V,N){let I={},P=D.attributes,B=0,J=V.getAttributes();for(let W in J)if(J[W].location>=0){let at=P[W];at===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));let H={};H.attribute=at,at&&at.data&&(H.data=at.data),I[W]=H,B++}r.attributes=I,r.attributesNum=B,r.index=N}function y(){let b=r.newAttributes;for(let D=0,V=b.length;D<V;D++)b[D]=0}function p(b){f(b,0)}function f(b,D){let V=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;V[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),I[b]!==D&&(i.vertexAttribDivisor(b,D),I[b]=D)}function S(){let b=r.newAttributes,D=r.enabledAttributes;for(let V=0,N=D.length;V<N;V++)D[V]!==b[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function x(b,D,V,N,I,P,B){B===!0?i.vertexAttribIPointer(b,D,V,I,P):i.vertexAttribPointer(b,D,V,N,I,P)}function v(b,D,V,N){y();let I=N.attributes,P=V.getAttributes(),B=D.defaultAttributeValues;for(let J in P){let W=P[J];if(W.location>=0){let tt=I[J];if(tt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){let at=tt.normalized,H=tt.itemSize,et=t.get(tt);if(et===void 0)continue;let lt=et.buffer,xt=et.type,vt=et.bytesPerElement,K=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===Uo;if(tt.isInterleavedBufferAttribute){let it=tt.data,dt=it.stride,At=tt.offset;if(it.isInstancedInterleavedBuffer){for(let yt=0;yt<W.locationSize;yt++)f(W.location+yt,it.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let yt=0;yt<W.locationSize;yt++)p(W.location+yt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let yt=0;yt<W.locationSize;yt++)x(W.location+yt,H/W.locationSize,xt,at,dt*vt,(At+H/W.locationSize*yt)*vt,K)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)f(W.location+it,tt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<W.locationSize;it++)p(W.location+it);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let it=0;it<W.locationSize;it++)x(W.location+it,H/W.locationSize,xt,at,H*vt,H/W.locationSize*it*vt,K)}}else if(B!==void 0){let at=B[J];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}S()}function T(){R();for(let b in n){let D=n[b];for(let V in D){let N=D[V];for(let I in N)h(N[I].object),delete N[I];delete D[V]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let V in D){let N=D[V];for(let I in N)h(N[I].object),delete N[I];delete D[V]}delete n[b.id]}function E(b){for(let D in n){let V=n[D];if(V[b.id]===void 0)continue;let N=V[b.id];for(let I in N)h(N[I].object),delete N[I];delete V[b.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function $0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];e.update(d,n,1)}function c(l,h,u,m){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],h[_],m[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,m,0,u);let _=0;for(let y=0;y<u;y++)_+=h[y]*m[y];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function K0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==We&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==yn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function j0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new on,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||n!==0||s;return s=m,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,d){let _=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,x=S*4,v=f.clippingState||null;c.value=v,v=h(_,m,x,d);for(let T=0;T!==x;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,m,d,_){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,_!==!0||p===null){let f=d+y*4,S=m.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let x=0,v=d;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function Q0(i){let t=new WeakMap;function e(o,a){return a===ai?o.mapping=Ri:a===Do&&(o.mapping=Ii),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ai||a===Do)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ms=4,Lh=[.125,.215,.35,.446,.526,.582],Ni=20,zc=new Ci,Uh=new qt,kc=null,Vc=0,Gc=0,Hc=!1,Ui=(1+Math.sqrt(5))/2,ps=1/Ui,Nh=[new O(-Ui,ps,0),new O(Ui,ps,0),new O(-ps,0,Ui),new O(ps,0,Ui),new O(0,Ui,-ps),new O(0,Ui,ps),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],tm=new O,_a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=tm}=r;kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,Vc,Gc),this._renderer.xr.enabled=Hc,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ri||t.mapping===Ii?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Rn,format:cn,colorSpace:yi,depthBuffer:!1},s=Fh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=em(r)),this._blurMaterial=nm(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,n,s,r){let c=new Te(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,d=u.toneMapping;u.getClearColor(Uh),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new ue({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),p=new Zt(new Tn,y),f=!1,S=t.background;S?S.isColor&&(y.color.copy(S),t.background=null,f=!0):(y.color.copy(Uh),f=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let T=this._cubeSize;ga(s,v*T,x>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=m,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ri||t.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,zc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nh[(s-r-1)%Nh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],l),m=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),y=r/_,p=isFinite(r)?1+Math.floor(h*y):Ni;p>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ni}`);let f=[],S=0;for(let E=0;E<Ni;++E){let R=E/y,M=Math.exp(-R*R/2);f.push(M),E===0?S+=M:E<p&&(S+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/S;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:x}=this;m.dTheta.value=_,m.mipInt.value=x-n;let v=this._sizeLods[s],T=3*v*(s>x-ms?s-x+ms:0),w=4*(this._cubeSize-v);ga(e,T,w,3*v,2*v),c.setRenderTarget(e),c.render(u,zc)}};function em(i){let t=[],e=[],n=[],s=i,r=i-ms+1+Lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ms?c=Lh[o-i+ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,m=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,y=3,p=2,f=1,S=new Float32Array(y*_*d),x=new Float32Array(p*_*d),v=new Float32Array(f*_*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,R=w>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(M,y*_*w),x.set(m,p*_*w);let b=[w,w,w,w,w,w];v.set(b,f*_*w)}let T=new fe;T.setAttribute("position",new Le(S,y)),T.setAttribute("uv",new Le(x,p)),T.setAttribute("faceIndex",new Le(v,f)),t.push(T),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fh(i,t,e){let n=new Ue(i,t,e);return n.texture.mapping=ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function nm(i,t,e){let n=new Float32Array(Ni),s=new O(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Bh(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Oh(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function im(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ai||c===Do,h=c===Ri||c===Ii;if(l||h){let u=t.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new _a(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _a(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rm(i,t,e,n){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(t.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(u){let m=u.attributes;for(let d in m)t.update(m[d],i.ARRAY_BUFFER)}function l(u){let m=[],d=u.index,_=u.attributes.position,y=0;if(d!==null){let S=d.array;y=d.version;for(let x=0,v=S.length;x<v;x+=3){let T=S[x+0],w=S[x+1],E=S[x+2];m.push(T,w,w,E,E,T)}}else if(_!==void 0){let S=_.array;y=_.version;for(let x=0,v=S.length/3-1;x<v;x+=3){let T=x+0,w=x+1,E=x+2;m.push(T,w,w,E,E,T)}}else return;let p=new(Lc(m)?Xs:Ws)(m,1);p.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let m=r.get(u);if(m){let d=u.index;d!==null&&m.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function om(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,m*o,_),e.update(d,n,_))}function h(m,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,_);let p=0;for(let f=0;f<_;f++)p+=d[f];e.update(p,n,1)}function u(m,d,_,y){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)l(m[f]/o,d[f],y[f]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,y,0,_);let f=0;for(let S=0;S<_;S++)f+=d[S]*y[S];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cm(i,t,e){let n=new WeakMap,s=new ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;d===!0&&(x=1),_===!0&&(x=2),y===!0&&(x=3);let v=a.attributes.position.count*x,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*T*4*u),E=new Vs(w,v,T,u);E.type=yn,E.needsUpdate=!0;let R=x*4;for(let b=0;b<u;b++){let D=p[b],V=f[b],N=S[b],I=v*T*4*b;for(let P=0;P<D.count;P++){let B=P*R;d===!0&&(s.fromBufferAttribute(D,P),w[I+B+0]=s.x,w[I+B+1]=s.y,w[I+B+2]=s.z,w[I+B+3]=0),_===!0&&(s.fromBufferAttribute(V,P),w[I+B+4]=s.x,w[I+B+5]=s.y,w[I+B+6]=s.z,w[I+B+7]=0),y===!0&&(s.fromBufferAttribute(N,P),w[I+B+8]=s.x,w[I+B+9]=s.y,w[I+B+10]=s.z,w[I+B+11]=N.itemSize===4?s.w:1)}}m={count:u,texture:E,size:new Et(v,T)},n.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function lm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var iu=new me,zh=new bi(1,1),su=new Vs,ru=new $r,ou=new Ys,kh=[],Vh=[],Gh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Pe(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),Pe(e,n)}}function gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Pe(e,n)}}function xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zh.compareFunction=Ic,r=zh):r=iu,e.setTexture2D(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ru,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ou,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||su,s)}function Rm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return fm;case 35666:return dm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return xm;case 35667:case 35671:return _m;case 35668:case 35672:return vm;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return Sm;case 36295:return bm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Cm}}function Im(i,t){i.uniform1fv(this.addr,t)}function Pm(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dm(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Um(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nm(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fm(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bm(i,t){i.uniform1iv(this.addr,t)}function Om(i,t){i.uniform2iv(this.addr,t)}function zm(i,t){i.uniform3iv(this.addr,t)}function km(i,t){i.uniform4iv(this.addr,t)}function Vm(i,t){i.uniform1uiv(this.addr,t)}function Gm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Wm(i,t){i.uniform4uiv(this.addr,t)}function Xm(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||iu,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ru,r[o])}function Ym(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ou,r[o])}function Zm(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||su,r[o])}function Jm(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Dm;case 35666:return Lm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Bm;case 35667:case 35671:return Om;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Gm;case 36295:return Hm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Zm}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jm(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function $m(i,t,e){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),o=Wc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xh(e,l===void 0?new Xc(a,i,t):new qc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Yc(a),Xh(e,u)),e=u}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$m(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Km=37297,jm=0;function Qm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yh=new Yt;function tg(i){ee._getMatrix(Yh,ee.workingColorSpace,i);let t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qm(i.getShaderSource(t),a)}else return r}function eg(i,t){let e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(i,t){let e;switch(t){case oh:e="Linear";break;case ah:e="Reinhard";break;case ch:e="Cineon";break;case lh:e="ACESFilmic";break;case uh:e="AgX";break;case fh:e="Neutral";break;case hh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new O;function ig(){ee.getLuminanceCoefficients(xa);let i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function Jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(ag,lg)}var cg=new Map;function lg(i,t){let e=Jt[t];if(e===void 0){let n=cg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(hg,ug)}function ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case Ii:t="ENVMAP_TYPE_CUBE";break;case ar:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ii&&(t="ENVMAP_MODE_REFRACTION"),t}function mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yc:t="ENVMAP_BLENDING_MULTIPLY";break;case sh:t="ENVMAP_BLENDING_MIX";break;case rh:t="ENVMAP_BLENDING_ADD";break}return t}function gg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=fg(e),l=dg(e),h=pg(e),u=mg(e),m=gg(e),d=sg(e),_=rg(r),y=s.createProgram(),p,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(dr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Zc(o),o=Jh(o,e),o=$h(o,e),a=Zc(a),a=Jh(a,e),a=$h(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=S+p+o,v=S+f+a,T=qh(s,s.VERTEX_SHADER,x),w=qh(s,s.FRAGMENT_SHADER,v);s.attachShader(y,T),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(D){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(y)||"",N=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(w)||"",P=V.trim(),B=N.trim(),J=I.trim(),W=!0,tt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,w);else{let at=Zh(s,T,"vertex"),H=Zh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+at+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(B===""||J==="")&&(tt=!1);tt&&(D.diagnostics={runnable:W,programLog:P,vertexShader:{log:B,prefix:p},fragmentShader:{log:J,prefix:f}})}s.deleteShader(T),s.deleteShader(w),R=new gs(s,y),M=og(s,y)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Km)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=w,this}var _g=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function vg(i,t,e,n,s,r,o){let a=new Hs,c=new Jc,l=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,D,V,N){let I=V.fog,P=N.geometry,B=M.isMeshStandardMaterial?V.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),W=J&&J.mapping===ar?J.image.height:null,tt=_[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let at=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=at!==void 0?at.length:0,et=0;P.morphAttributes.position!==void 0&&(et=1),P.morphAttributes.normal!==void 0&&(et=2),P.morphAttributes.color!==void 0&&(et=3);let lt,xt,vt,K;if(tt){let Ft=In[tt];lt=Ft.vertexShader,xt=Ft.fragmentShader}else lt=M.vertexShader,xt=M.fragmentShader,c.update(M),vt=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);let it=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),At=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,ut=!!M.map,pe=!!M.matcap,z=!!J,te=!!M.aoMap,kt=!!M.lightMap,Nt=!!M.bumpMap,Tt=!!M.normalMap,Lt=!!M.displacementMap,St=!!M.emissiveMap,Ot=!!M.metalnessMap,Gt=!!M.roughnessMap,ce=M.anisotropy>0,L=M.clearcoat>0,g=M.dispersion>0,A=M.iridescence>0,U=M.sheen>0,k=M.transmission>0,F=ce&&!!M.anisotropyMap,st=L&&!!M.clearcoatMap,nt=L&&!!M.clearcoatNormalMap,ot=L&&!!M.clearcoatRoughnessMap,rt=A&&!!M.iridescenceMap,$=A&&!!M.iridescenceThicknessMap,pt=U&&!!M.sheenColorMap,Dt=U&&!!M.sheenRoughnessMap,It=!!M.specularMap,gt=!!M.specularColorMap,Ht=!!M.specularIntensityMap,G=k&&!!M.transmissionMap,ht=k&&!!M.thicknessMap,mt=!!M.gradientMap,Ct=!!M.alphaMap,X=M.alphaTest>0,q=!!M.alphaHash,ct=!!M.extensions,_t=Xn;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Wt={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:xt,defines:M.defines,customVertexShaderID:vt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:At,instancingColor:At&&N.instanceColor!==null,instancingMorph:At&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:yi,alphaToCoverage:!!M.alphaToCoverage,map:ut,matcap:pe,envMap:z,envMapMode:z&&J.mapping,envMapCubeUVHeight:W,aoMap:te,lightMap:kt,bumpMap:Nt,normalMap:Tt,displacementMap:m&&Lt,emissiveMap:St,normalMapObjectSpace:Tt&&M.normalMapType===gh,normalMapTangentSpace:Tt&&M.normalMapType===Rc,metalnessMap:Ot,roughnessMap:Gt,anisotropy:ce,anisotropyMap:F,clearcoat:L,clearcoatMap:st,clearcoatNormalMap:nt,clearcoatRoughnessMap:ot,dispersion:g,iridescence:A,iridescenceMap:rt,iridescenceThicknessMap:$,sheen:U,sheenColorMap:pt,sheenRoughnessMap:Dt,specularMap:It,specularColorMap:gt,specularIntensityMap:Ht,transmission:k,transmissionMap:G,thicknessMap:ht,gradientMap:mt,opaque:M.transparent===!1&&M.blending===xi&&M.alphaToCoverage===!1,alphaMap:Ct,alphaTest:X,alphaHash:q,combine:M.combine,mapUv:ut&&y(M.map.channel),aoMapUv:te&&y(M.aoMap.channel),lightMapUv:kt&&y(M.lightMap.channel),bumpMapUv:Nt&&y(M.bumpMap.channel),normalMapUv:Tt&&y(M.normalMap.channel),displacementMapUv:Lt&&y(M.displacementMap.channel),emissiveMapUv:St&&y(M.emissiveMap.channel),metalnessMapUv:Ot&&y(M.metalnessMap.channel),roughnessMapUv:Gt&&y(M.roughnessMap.channel),anisotropyMapUv:F&&y(M.anisotropyMap.channel),clearcoatMapUv:st&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:$&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&y(M.sheenRoughnessMap.channel),specularMapUv:It&&y(M.specularMap.channel),specularColorMapUv:gt&&y(M.specularColorMap.channel),specularIntensityMapUv:Ht&&y(M.specularIntensityMap.channel),transmissionMapUv:G&&y(M.transmissionMap.channel),thicknessMapUv:ht&&y(M.thicknessMap.channel),alphaMapUv:Ct&&y(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Tt||ce),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(ut||Ct),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:N.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:et,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ut&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ge,flipSided:M.side===Ne,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ct&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&M.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(S(b,M),x(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=_[M.type],D;if(b){let V=In[b];D=Ah.clone(V.uniforms)}else D=M.uniforms;return D}function T(M,b){let D;for(let V=0,N=h.length;V<N;V++){let I=h[V];if(I.cacheKey===b){D=I,++D.usedTimes;break}}return D===void 0&&(D=new xg(i,b,M,r),h.push(D)),D}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function yg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,m,d,_,y,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:m,material:d,groupOrder:_,renderOrder:u.renderOrder,z:y,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=d,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=y,f.group=p),t++,f}function a(u,m,d,_,y,p){let f=o(u,m,d,_,y,p);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(u,m,d,_,y,p){let f=o(u,m,d,_,y,p);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,m){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(m||Qh),s.length>1&&s.sort(m||Qh)}function h(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Sg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tu,i.set(n,[o])):s>=r.length?(o=new tu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new qt};break;case"SpotLight":e={position:new O,direction:new O,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tg=0;function Eg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ag(i){let t=new bg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Qt,o=new Qt;function a(l){let h=0,u=0,m=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,_=0,y=0,p=0,f=0,S=0,x=0,v=0,T=0,w=0,E=0;l.sort(Eg);for(let M=0,b=l.length;M<b;M++){let D=l[M],V=D.color,N=D.intensity,I=D.distance,P=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=V.r*N,u+=V.g*N,m+=V.b*N;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],N);E++}else if(D.isDirectionalLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=D.shadow.matrix,S++}n.directional[d]=B,d++}else if(D.isSpotLight){let B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(V).multiplyScalar(N),B.distance=I,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[y]=B;let J=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,J.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[y]=J.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=P,v++}y++}else if(D.isRectAreaLight){let B=t.get(D);B.color.copy(V).multiplyScalar(N),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=B,p++}else if(D.isPointLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let J=D.shadow,W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=P,n.pointShadowMatrix[_]=D.shadow.matrix,x++}n.point[_]=B,_++}else if(D.isHemisphereLight){let B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(N),B.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[f]=B,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let R=n.hash;(R.directionalLength!==d||R.pointLength!==_||R.spotLength!==y||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==S||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=p,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=d,R.pointLength=_,R.spotLength=y,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=S,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=E,n.version=Tg++)}function c(l,h){let u=0,m=0,d=0,_=0,y=0,p=h.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let x=l[f];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(x.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(x.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let v=n.point[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),m++}else if(x.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:a,setupView:c,state:n}}function eu(i){let t=new Ag(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eu(i),t.set(s,[a])):r>=o.length?(a=new eu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Pg(i,t,e){let n=new rs,s=new Et,r=new Et,o=new ie,a=new ho({depthPacking:mh}),c=new uo,l={},h=e.maxTextureSize,u={[mn]:Ne,[Ne]:mn,[ge]:ge},m=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Rg,fragmentShader:Ig}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let _=new fe;_.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Zt(_,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let f=this.type;this.render=function(w,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Wn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let N=f!==An&&this.type===An,I=f===An&&this.type!==An;for(let P=0,B=w.length;P<B;P++){let J=w[P],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();if(s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||N===!0||I===!0){let H=this.type!==An?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new Ue(s.x,s.y,H),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let at=W.getViewportCount();for(let H=0;H<at;H++){let et=W.getViewport(H);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(o),W.updateMatrices(J,H),n=W.getFrustum(),v(E,R,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===An&&S(W,R),W.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,D)};function S(w,E){let R=t.update(y);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ue(s.x,s.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,m,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,d,y,null)}function x(w,E,R,M){let b=null,D=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let V=b.uuid,N=E.uuid,I=l[V];I===void 0&&(I={},l[V]=I);let P=I[N];P===void 0&&(P=b.clone(),I[N]=P,E.addEventListener("dispose",T)),b=P}if(b.visible=E.visible,b.wireframe=E.wireframe,M===An?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=i.properties.get(b);V.light=R}return b}function v(w,E,R,M,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===An)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=t.update(w),I=w.material;if(Array.isArray(I)){let P=N.groups;for(let B=0,J=P.length;B<J;B++){let W=P[B],tt=I[W.materialIndex];if(tt&&tt.visible){let at=x(w,tt,M,b);w.onBeforeShadow(i,w,E,R,N,at,W),i.renderBufferDirect(R,null,N,at,w,W),w.onAfterShadow(i,w,E,R,N,at,W)}}}else if(I.visible){let P=x(w,I,M,b);w.onBeforeShadow(i,w,E,R,N,P,null),i.renderBufferDirect(R,null,N,P,w,null),w.onAfterShadow(i,w,E,R,N,P,null)}}let V=w.children;for(let N=0,I=V.length;N<I;N++)v(V[N],E,R,M,b)}function T(w){w.target.removeEventListener("dispose",T);for(let R in l){let M=l[R],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Dg={[To]:Eo,[Ao]:Io,[Co]:Po,[_i]:Ro,[Eo]:To,[Io]:Ao,[Po]:Co,[Ro]:_i};function Lg(i,t){function e(){let G=!1,ht=new ie,mt=null,Ct=new ie(0,0,0,0);return{setMask:function(X){mt!==X&&!G&&(i.colorMask(X,X,X,X),mt=X)},setLocked:function(X){G=X},setClear:function(X,q,ct,_t,Wt){Wt===!0&&(X*=_t,q*=_t,ct*=_t),ht.set(X,q,ct,_t),Ct.equals(ht)===!1&&(i.clearColor(X,q,ct,_t),Ct.copy(ht))},reset:function(){G=!1,mt=null,Ct.set(-1,0,0,0)}}}function n(){let G=!1,ht=!1,mt=null,Ct=null,X=null;return{setReversed:function(q){if(ht!==q){let ct=t.get("EXT_clip_control");q?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ht=q;let _t=X;X=null,this.setClear(_t)}},getReversed:function(){return ht},setTest:function(q){q?it(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(q){mt!==q&&!G&&(i.depthMask(q),mt=q)},setFunc:function(q){if(ht&&(q=Dg[q]),Ct!==q){switch(q){case To:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=q}},setLocked:function(q){G=q},setClear:function(q){X!==q&&(ht&&(q=1-q),i.clearDepth(q),X=q)},reset:function(){G=!1,mt=null,Ct=null,X=null,ht=!1}}}function s(){let G=!1,ht=null,mt=null,Ct=null,X=null,q=null,ct=null,_t=null,Wt=null;return{setTest:function(Ft){G||(Ft?it(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Ft){ht!==Ft&&!G&&(i.stencilMask(Ft),ht=Ft)},setFunc:function(Ft,Se,we){(mt!==Ft||Ct!==Se||X!==we)&&(i.stencilFunc(Ft,Se,we),mt=Ft,Ct=Se,X=we)},setOp:function(Ft,Se,we){(q!==Ft||ct!==Se||_t!==we)&&(i.stencilOp(Ft,Se,we),q=Ft,ct=Se,_t=we)},setLocked:function(Ft){G=Ft},setClear:function(Ft){Wt!==Ft&&(i.clearStencil(Ft),Wt=Ft)},reset:function(){G=!1,ht=null,mt=null,Ct=null,X=null,q=null,ct=null,_t=null,Wt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},m=new WeakMap,d=[],_=null,y=!1,p=null,f=null,S=null,x=null,v=null,T=null,w=null,E=new qt(0,0,0),R=0,M=!1,b=null,D=null,V=null,N=null,I=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let tt=null,at={},H=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),lt=new ie().fromArray(H),xt=new ie().fromArray(et);function vt(G,ht,mt,Ct){let X=new Uint8Array(4),q=i.createTexture();i.bindTexture(G,q),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<mt;ct++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(ht+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return q}let K={};K[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(_i),Nt(!1),Tt(mc),it(i.CULL_FACE),te(Wn);function it(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function dt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function At(G,ht){return u[G]!==ht?(i.bindFramebuffer(G,ht),u[G]=ht,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function yt(G,ht){let mt=d,Ct=!1;if(G){mt=m.get(ht),mt===void 0&&(mt=[],m.set(ht,mt));let X=G.textures;if(mt.length!==X.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let q=0,ct=X.length;q<ct;q++)mt[q]=i.COLOR_ATTACHMENT0+q;mt.length=X.length,Ct=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(mt)}function ut(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let pe={[ii]:i.FUNC_ADD,[Vl]:i.FUNC_SUBTRACT,[Gl]:i.FUNC_REVERSE_SUBTRACT};pe[Hl]=i.MIN,pe[Wl]=i.MAX;let z={[Xl]:i.ZERO,[ql]:i.ONE,[Yl]:i.SRC_COLOR,[Wr]:i.SRC_ALPHA,[Ql]:i.SRC_ALPHA_SATURATE,[Kl]:i.DST_COLOR,[Jl]:i.DST_ALPHA,[Zl]:i.ONE_MINUS_SRC_COLOR,[Xr]:i.ONE_MINUS_SRC_ALPHA,[jl]:i.ONE_MINUS_DST_COLOR,[$l]:i.ONE_MINUS_DST_ALPHA,[th]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function te(G,ht,mt,Ct,X,q,ct,_t,Wt,Ft){if(G===Wn){y===!0&&(dt(i.BLEND),y=!1);return}if(y===!1&&(it(i.BLEND),y=!0),G!==kl){if(G!==p||Ft!==M){if((f!==ii||v!==ii)&&(i.blendEquation(i.FUNC_ADD),f=ii,v=ii),Ft)switch(G){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,x=null,T=null,w=null,E.set(0,0,0),R=0,p=G,M=Ft}return}X=X||ht,q=q||mt,ct=ct||Ct,(ht!==f||X!==v)&&(i.blendEquationSeparate(pe[ht],pe[X]),f=ht,v=X),(mt!==S||Ct!==x||q!==T||ct!==w)&&(i.blendFuncSeparate(z[mt],z[Ct],z[q],z[ct]),S=mt,x=Ct,T=q,w=ct),(_t.equals(E)===!1||Wt!==R)&&(i.blendColor(_t.r,_t.g,_t.b,Wt),E.copy(_t),R=Wt),p=G,M=!1}function kt(G,ht){G.side===ge?dt(i.CULL_FACE):it(i.CULL_FACE);let mt=G.side===Ne;ht&&(mt=!mt),Nt(mt),G.blending===xi&&G.transparent===!1?te(Wn):te(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),St(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function Tt(G){G!==Ol?(it(i.CULL_FACE),G!==D&&(G===mc?i.cullFace(i.BACK):G===zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),D=G}function Lt(G){G!==V&&(B&&i.lineWidth(G),V=G)}function St(G,ht,mt){G?(it(i.POLYGON_OFFSET_FILL),(N!==ht||I!==mt)&&(i.polygonOffset(ht,mt),N=ht,I=mt)):dt(i.POLYGON_OFFSET_FILL)}function Ot(G){G?it(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Gt(G){G===void 0&&(G=i.TEXTURE0+P-1),tt!==G&&(i.activeTexture(G),tt=G)}function ce(G,ht,mt){mt===void 0&&(tt===null?mt=i.TEXTURE0+P-1:mt=tt);let Ct=at[mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},at[mt]=Ct),(Ct.type!==G||Ct.texture!==ht)&&(tt!==mt&&(i.activeTexture(mt),tt=mt),i.bindTexture(G,ht||K[G]),Ct.type=G,Ct.texture=ht)}function L(){let G=at[tt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function U(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function k(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(G){lt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),lt.copy(G))}function Dt(G){xt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),xt.copy(G))}function It(G,ht){let mt=l.get(ht);mt===void 0&&(mt=new WeakMap,l.set(ht,mt));let Ct=mt.get(G);Ct===void 0&&(Ct=i.getUniformBlockIndex(ht,G.name),mt.set(G,Ct))}function gt(G,ht){let Ct=l.get(ht).get(G);c.get(ht)!==Ct&&(i.uniformBlockBinding(ht,Ct,G.__bindingPointIndex),c.set(ht,Ct))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,at={},u={},m=new WeakMap,d=[],_=null,y=!1,p=null,f=null,S=null,x=null,v=null,T=null,w=null,E=new qt(0,0,0),R=0,M=!1,b=null,D=null,V=null,N=null,I=null,lt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:dt,bindFramebuffer:At,drawBuffers:yt,useProgram:ut,setBlending:te,setMaterial:kt,setFlipSided:Nt,setCullFace:Tt,setLineWidth:Lt,setPolygonOffset:St,setScissorTest:Ot,activeTexture:Gt,bindTexture:ce,unbindTexture:L,compressedTexImage2D:g,compressedTexImage3D:A,texImage2D:rt,texImage3D:$,updateUBOMapping:It,uniformBlockBinding:gt,texStorage2D:nt,texStorage3D:ot,texSubImage2D:U,texSubImage3D:k,compressedTexSubImage2D:F,compressedTexSubImage3D:st,scissor:pt,viewport:Dt,reset:Ht}}function Ug(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,u,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,g){return d?new OffscreenCanvas(L,g):ks("canvas")}function y(L,g,A){let U=1,k=ce(L);if((k.width>A||k.height>A)&&(U=A/Math.max(k.width,k.height)),U<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let F=Math.floor(U*k.width),st=Math.floor(U*k.height);u===void 0&&(u=_(F,st));let nt=g?_(F,st):u;return nt.width=F,nt.height=st,nt.getContext("2d").drawImage(L,0,0,F,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+F+"x"+st+")."),nt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),L;return L}function p(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,g,A,U,k=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let F=g;if(g===i.RED&&(A===i.FLOAT&&(F=i.R32F),A===i.HALF_FLOAT&&(F=i.R16F),A===i.UNSIGNED_BYTE&&(F=i.R8)),g===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.R8UI),A===i.UNSIGNED_SHORT&&(F=i.R16UI),A===i.UNSIGNED_INT&&(F=i.R32UI),A===i.BYTE&&(F=i.R8I),A===i.SHORT&&(F=i.R16I),A===i.INT&&(F=i.R32I)),g===i.RG&&(A===i.FLOAT&&(F=i.RG32F),A===i.HALF_FLOAT&&(F=i.RG16F),A===i.UNSIGNED_BYTE&&(F=i.RG8)),g===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RG8UI),A===i.UNSIGNED_SHORT&&(F=i.RG16UI),A===i.UNSIGNED_INT&&(F=i.RG32UI),A===i.BYTE&&(F=i.RG8I),A===i.SHORT&&(F=i.RG16I),A===i.INT&&(F=i.RG32I)),g===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RGB8UI),A===i.UNSIGNED_SHORT&&(F=i.RGB16UI),A===i.UNSIGNED_INT&&(F=i.RGB32UI),A===i.BYTE&&(F=i.RGB8I),A===i.SHORT&&(F=i.RGB16I),A===i.INT&&(F=i.RGB32I)),g===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),A===i.UNSIGNED_INT&&(F=i.RGBA32UI),A===i.BYTE&&(F=i.RGBA8I),A===i.SHORT&&(F=i.RGBA16I),A===i.INT&&(F=i.RGBA32I)),g===i.RGB&&(A===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),A===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),g===i.RGBA){let st=k?Os:ee.getTransfer(U);A===i.FLOAT&&(F=i.RGBA32F),A===i.HALF_FLOAT&&(F=i.RGBA16F),A===i.UNSIGNED_BYTE&&(F=st===re?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function v(L,g){let A;return L?g===null||g===Cn||g===us?A=i.DEPTH24_STENCIL8:g===yn?A=i.DEPTH32F_STENCIL8:g===hs&&(A=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Cn||g===us?A=i.DEPTH_COMPONENT24:g===yn?A=i.DEPTH_COMPONENT32F:g===hs&&(A=i.DEPTH_COMPONENT16),A}function T(L,g){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==qe&&L.minFilter!==gn?Math.log2(Math.max(g.width,g.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?g.mipmaps.length:1}function w(L){let g=L.target;g.removeEventListener("dispose",w),R(g),g.isVideoTexture&&h.delete(g)}function E(L){let g=L.target;g.removeEventListener("dispose",E),b(g)}function R(L){let g=n.get(L);if(g.__webglInit===void 0)return;let A=L.source,U=m.get(A);if(U){let k=U[g.__cacheKey];k.usedTimes--,k.usedTimes===0&&M(L),Object.keys(U).length===0&&m.delete(A)}n.remove(L)}function M(L){let g=n.get(L);i.deleteTexture(g.__webglTexture);let A=L.source,U=m.get(A);delete U[g.__cacheKey],o.memory.textures--}function b(L){let g=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(g.__webglFramebuffer[U]))for(let k=0;k<g.__webglFramebuffer[U].length;k++)i.deleteFramebuffer(g.__webglFramebuffer[U][k]);else i.deleteFramebuffer(g.__webglFramebuffer[U]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[U])}else{if(Array.isArray(g.__webglFramebuffer))for(let U=0;U<g.__webglFramebuffer.length;U++)i.deleteFramebuffer(g.__webglFramebuffer[U]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let U=0;U<g.__webglColorRenderbuffer.length;U++)g.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[U]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let A=L.textures;for(let U=0,k=A.length;U<k;U++){let F=n.get(A[U]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(A[U])}n.remove(L)}let D=0;function V(){D=0}function N(){let L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function I(L){let g=[];return g.push(L.wrapS),g.push(L.wrapT),g.push(L.wrapR||0),g.push(L.magFilter),g.push(L.minFilter),g.push(L.anisotropy),g.push(L.internalFormat),g.push(L.format),g.push(L.type),g.push(L.generateMipmaps),g.push(L.premultiplyAlpha),g.push(L.flipY),g.push(L.unpackAlignment),g.push(L.colorSpace),g.join()}function P(L,g){let A=n.get(L);if(L.isVideoTexture&&Ot(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&A.__version!==L.version){let U=L.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(A,L,g);return}}else L.isExternalTexture&&(A.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+g)}function B(L,g){let A=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&A.__version!==L.version){K(A,L,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+g)}function J(L,g){let A=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&A.__version!==L.version){K(A,L,g);return}e.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+g)}function W(L,g){let A=n.get(L);if(L.version>0&&A.__version!==L.version){it(A,L,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+g)}let tt={[vi]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},at={[qe]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},H={[xh]:i.NEVER,[bh]:i.ALWAYS,[_h]:i.LESS,[Ic]:i.LEQUAL,[vh]:i.EQUAL,[Sh]:i.GEQUAL,[yh]:i.GREATER,[Mh]:i.NOTEQUAL};function et(L,g){if(g.type===yn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===gn||g.magFilter===Lo||g.magFilter===cr||g.magFilter===ci||g.minFilter===gn||g.minFilter===Lo||g.minFilter===cr||g.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[g.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[g.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[g.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,at[g.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,at[g.minFilter]),g.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,H[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===qe||g.minFilter!==cr&&g.minFilter!==ci||g.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let A=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function lt(L,g){let A=!1;L.__webglInit===void 0&&(L.__webglInit=!0,g.addEventListener("dispose",w));let U=g.source,k=m.get(U);k===void 0&&(k={},m.set(U,k));let F=I(g);if(F!==L.__cacheKey){k[F]===void 0&&(k[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,A=!0),k[F].usedTimes++;let st=k[L.__cacheKey];st!==void 0&&(k[L.__cacheKey].usedTimes--,st.usedTimes===0&&M(g)),L.__cacheKey=F,L.__webglTexture=k[F].texture}return A}function xt(L,g,A){return Math.floor(Math.floor(L/A)/g)}function vt(L,g,A,U){let F=L.updateRanges;if(F.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,A,U,g.data);else{F.sort(($,pt)=>$.start-pt.start);let st=0;for(let $=1;$<F.length;$++){let pt=F[st],Dt=F[$],It=pt.start+pt.count,gt=xt(Dt.start,g.width,4),Ht=xt(pt.start,g.width,4);Dt.start<=It+1&&gt===Ht&&xt(Dt.start+Dt.count-1,g.width,4)===gt?pt.count=Math.max(pt.count,Dt.start+Dt.count-pt.start):(++st,F[st]=Dt)}F.length=st+1;let nt=i.getParameter(i.UNPACK_ROW_LENGTH),ot=i.getParameter(i.UNPACK_SKIP_PIXELS),rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let $=0,pt=F.length;$<pt;$++){let Dt=F[$],It=Math.floor(Dt.start/4),gt=Math.ceil(Dt.count/4),Ht=It%g.width,G=Math.floor(It/g.width),ht=gt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Ht,G,ht,mt,A,U,g.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function K(L,g,A){let U=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(U=i.TEXTURE_3D);let k=lt(L,g),F=g.source;e.bindTexture(U,L.__webglTexture,i.TEXTURE0+A);let st=n.get(F);if(F.version!==st.__version||k===!0){e.activeTexture(i.TEXTURE0+A);let nt=ee.getPrimaries(ee.workingColorSpace),ot=g.colorSpace===qn?null:ee.getPrimaries(g.colorSpace),rt=g.colorSpace===qn||nt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let $=y(g.image,!1,s.maxTextureSize);$=Gt(g,$);let pt=r.convert(g.format,g.colorSpace),Dt=r.convert(g.type),It=x(g.internalFormat,pt,Dt,g.colorSpace,g.isVideoTexture);et(U,g);let gt,Ht=g.mipmaps,G=g.isVideoTexture!==!0,ht=st.__version===void 0||k===!0,mt=F.dataReady,Ct=T(g,$);if(g.isDepthTexture)It=v(g.format===fs,g.type),ht&&(G?e.texStorage2D(i.TEXTURE_2D,1,It,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,It,$.width,$.height,0,pt,Dt,null));else if(g.isDataTexture)if(Ht.length>0){G&&ht&&e.texStorage2D(i.TEXTURE_2D,Ct,It,Ht[0].width,Ht[0].height);for(let X=0,q=Ht.length;X<q;X++)gt=Ht[X],G?mt&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,pt,Dt,gt.data):e.texImage2D(i.TEXTURE_2D,X,It,gt.width,gt.height,0,pt,Dt,gt.data);g.generateMipmaps=!1}else G?(ht&&e.texStorage2D(i.TEXTURE_2D,Ct,It,$.width,$.height),mt&&vt(g,$,pt,Dt)):e.texImage2D(i.TEXTURE_2D,0,It,$.width,$.height,0,pt,Dt,$.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){G&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,It,Ht[0].width,Ht[0].height,$.depth);for(let X=0,q=Ht.length;X<q;X++)if(gt=Ht[X],g.format!==cn)if(pt!==null)if(G){if(mt)if(g.layerUpdates.size>0){let ct=Oc(gt.width,gt.height,g.format,g.type);for(let _t of g.layerUpdates){let Wt=gt.data.subarray(_t*ct/gt.data.BYTES_PER_ELEMENT,(_t+1)*ct/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,_t,gt.width,gt.height,1,pt,Wt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,$.depth,pt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,It,gt.width,gt.height,$.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,$.depth,pt,Dt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,It,gt.width,gt.height,$.depth,0,pt,Dt,gt.data)}else{G&&ht&&e.texStorage2D(i.TEXTURE_2D,Ct,It,Ht[0].width,Ht[0].height);for(let X=0,q=Ht.length;X<q;X++)gt=Ht[X],g.format!==cn?pt!==null?G?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,pt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,It,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?mt&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,pt,Dt,gt.data):e.texImage2D(i.TEXTURE_2D,X,It,gt.width,gt.height,0,pt,Dt,gt.data)}else if(g.isDataArrayTexture)if(G){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,It,$.width,$.height,$.depth),mt)if(g.layerUpdates.size>0){let X=Oc($.width,$.height,g.format,g.type);for(let q of g.layerUpdates){let ct=$.data.subarray(q*X/$.data.BYTES_PER_ELEMENT,(q+1)*X/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,$.width,$.height,1,pt,Dt,ct)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pt,Dt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,$.width,$.height,$.depth,0,pt,Dt,$.data);else if(g.isData3DTexture)G?(ht&&e.texStorage3D(i.TEXTURE_3D,Ct,It,$.width,$.height,$.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pt,Dt,$.data)):e.texImage3D(i.TEXTURE_3D,0,It,$.width,$.height,$.depth,0,pt,Dt,$.data);else if(g.isFramebufferTexture){if(ht)if(G)e.texStorage2D(i.TEXTURE_2D,Ct,It,$.width,$.height);else{let X=$.width,q=$.height;for(let ct=0;ct<Ct;ct++)e.texImage2D(i.TEXTURE_2D,ct,It,X,q,0,pt,Dt,null),X>>=1,q>>=1}}else if(Ht.length>0){if(G&&ht){let X=ce(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Ct,It,X.width,X.height)}for(let X=0,q=Ht.length;X<q;X++)gt=Ht[X],G?mt&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,pt,Dt,gt):e.texImage2D(i.TEXTURE_2D,X,It,pt,Dt,gt);g.generateMipmaps=!1}else if(G){if(ht){let X=ce($);e.texStorage2D(i.TEXTURE_2D,Ct,It,X.width,X.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Dt,$)}else e.texImage2D(i.TEXTURE_2D,0,It,pt,Dt,$);p(g)&&f(U),st.__version=F.version,g.onUpdate&&g.onUpdate(g)}L.__version=g.version}function it(L,g,A){if(g.image.length!==6)return;let U=lt(L,g),k=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+A);let F=n.get(k);if(k.version!==F.__version||U===!0){e.activeTexture(i.TEXTURE0+A);let st=ee.getPrimaries(ee.workingColorSpace),nt=g.colorSpace===qn?null:ee.getPrimaries(g.colorSpace),ot=g.colorSpace===qn||st===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let rt=g.isCompressedTexture||g.image[0].isCompressedTexture,$=g.image[0]&&g.image[0].isDataTexture,pt=[];for(let q=0;q<6;q++)!rt&&!$?pt[q]=y(g.image[q],!0,s.maxCubemapSize):pt[q]=$?g.image[q].image:g.image[q],pt[q]=Gt(g,pt[q]);let Dt=pt[0],It=r.convert(g.format,g.colorSpace),gt=r.convert(g.type),Ht=x(g.internalFormat,It,gt,g.colorSpace),G=g.isVideoTexture!==!0,ht=F.__version===void 0||U===!0,mt=k.dataReady,Ct=T(g,Dt);et(i.TEXTURE_CUBE_MAP,g);let X;if(rt){G&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ht,Dt.width,Dt.height);for(let q=0;q<6;q++){X=pt[q].mipmaps;for(let ct=0;ct<X.length;ct++){let _t=X[ct];g.format!==cn?It!==null?G?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,0,0,_t.width,_t.height,It,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,Ht,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,0,0,_t.width,_t.height,It,gt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,Ht,_t.width,_t.height,0,It,gt,_t.data)}}}else{if(X=g.mipmaps,G&&ht){X.length>0&&Ct++;let q=ce(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ht,q.width,q.height)}for(let q=0;q<6;q++)if($){G?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,pt[q].width,pt[q].height,It,gt,pt[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,pt[q].width,pt[q].height,0,It,gt,pt[q].data);for(let ct=0;ct<X.length;ct++){let Wt=X[ct].image[q].image;G?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,0,0,Wt.width,Wt.height,It,gt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,Ht,Wt.width,Wt.height,0,It,gt,Wt.data)}}else{G?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,It,gt,pt[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,It,gt,pt[q]);for(let ct=0;ct<X.length;ct++){let _t=X[ct];G?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,0,0,It,gt,_t.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,Ht,It,gt,_t.image[q])}}}p(g)&&f(i.TEXTURE_CUBE_MAP),F.__version=k.version,g.onUpdate&&g.onUpdate(g)}L.__version=g.version}function dt(L,g,A,U,k,F){let st=r.convert(A.format,A.colorSpace),nt=r.convert(A.type),ot=x(A.internalFormat,st,nt,A.colorSpace),rt=n.get(g),$=n.get(A);if($.__renderTarget=g,!rt.__hasExternalTextures){let pt=Math.max(1,g.width>>F),Dt=Math.max(1,g.height>>F);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,F,ot,pt,Dt,g.depth,0,st,nt,null):e.texImage2D(k,F,ot,pt,Dt,0,st,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),St(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,k,$.__webglTexture,0,Lt(g)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,k,$.__webglTexture,F),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(L,g,A){if(i.bindRenderbuffer(i.RENDERBUFFER,L),g.depthBuffer){let U=g.depthTexture,k=U&&U.isDepthTexture?U.type:null,F=v(g.stencilBuffer,k),st=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=Lt(g);St(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,F,g.width,g.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,F,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,F,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,L)}else{let U=g.textures;for(let k=0;k<U.length;k++){let F=U[k],st=r.convert(F.format,F.colorSpace),nt=r.convert(F.type),ot=x(F.internalFormat,st,nt,F.colorSpace),rt=Lt(g);A&&St(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ot,g.width,g.height):St(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,ot,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ot,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(L,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(g.depthTexture);U.__renderTarget=g,(!U.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),P(g.depthTexture,0);let k=U.__webglTexture,F=Lt(g);if(g.depthTexture.format===Qi)St(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(g.depthTexture.format===fs)St(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function ut(L){let g=n.get(L),A=L.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==L.depthTexture){let U=L.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),U){let k=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,U.removeEventListener("dispose",k)};U.addEventListener("dispose",k),g.__depthDisposeCallback=k}g.__boundDepthTexture=U}if(L.depthTexture&&!g.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");let U=L.texture.mipmaps;U&&U.length>0?yt(g.__webglFramebuffer[0],L):yt(g.__webglFramebuffer,L)}else if(A){g.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[U]),g.__webglDepthbuffer[U]===void 0)g.__webglDepthbuffer[U]=i.createRenderbuffer(),At(g.__webglDepthbuffer[U],L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=g.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,F)}}else{let U=L.texture.mipmaps;if(U&&U.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),At(g.__webglDepthbuffer,L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,F)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(L,g,A){let U=n.get(L);g!==void 0&&dt(U.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&ut(L)}function z(L){let g=L.texture,A=n.get(L),U=n.get(g);L.addEventListener("dispose",E);let k=L.textures,F=L.isWebGLCubeRenderTarget===!0,st=k.length>1;if(st||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=g.version,o.memory.textures++),F){A.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(g.mipmaps&&g.mipmaps.length>0){A.__webglFramebuffer[nt]=[];for(let ot=0;ot<g.mipmaps.length;ot++)A.__webglFramebuffer[nt][ot]=i.createFramebuffer()}else A.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){A.__webglFramebuffer=[];for(let nt=0;nt<g.mipmaps.length;nt++)A.__webglFramebuffer[nt]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(st)for(let nt=0,ot=k.length;nt<ot;nt++){let rt=n.get(k[nt]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&St(L)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let nt=0;nt<k.length;nt++){let ot=k[nt];A.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[nt]);let rt=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),pt=x(ot.internalFormat,rt,$,ot.colorSpace,L.isXRRenderTarget===!0),Dt=Lt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,A.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),At(A.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),et(i.TEXTURE_CUBE_MAP,g);for(let nt=0;nt<6;nt++)if(g.mipmaps&&g.mipmaps.length>0)for(let ot=0;ot<g.mipmaps.length;ot++)dt(A.__webglFramebuffer[nt][ot],L,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ot);else dt(A.__webglFramebuffer[nt],L,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);p(g)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let nt=0,ot=k.length;nt<ot;nt++){let rt=k[nt],$=n.get(rt),pt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),et(pt,rt),dt(A.__webglFramebuffer,L,rt,i.COLOR_ATTACHMENT0+nt,pt,0),p(rt)&&f(pt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),et(nt,g),g.mipmaps&&g.mipmaps.length>0)for(let ot=0;ot<g.mipmaps.length;ot++)dt(A.__webglFramebuffer[ot],L,g,i.COLOR_ATTACHMENT0,nt,ot);else dt(A.__webglFramebuffer,L,g,i.COLOR_ATTACHMENT0,nt,0);p(g)&&f(nt),e.unbindTexture()}L.depthBuffer&&ut(L)}function te(L){let g=L.textures;for(let A=0,U=g.length;A<U;A++){let k=g[A];if(p(k)){let F=S(L),st=n.get(k).__webglTexture;e.bindTexture(F,st),f(F),e.unbindTexture()}}}let kt=[],Nt=[];function Tt(L){if(L.samples>0){if(St(L)===!1){let g=L.textures,A=L.width,U=L.height,k=i.COLOR_BUFFER_BIT,F=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(L),nt=g.length>1;if(nt)for(let rt=0;rt<g.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let ot=L.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let rt=0;rt<g.length;rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let $=n.get(g[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,A,U,0,0,A,U,k,i.NEAREST),c===!0&&(kt.length=0,Nt.length=0,kt.push(i.COLOR_ATTACHMENT0+rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(kt.push(F),Nt.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let rt=0;rt<g.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let $=n.get(g[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let g=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Lt(L){return Math.min(s.maxSamples,L.samples)}function St(L){let g=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ot(L){let g=o.render.frame;h.get(L)!==g&&(h.set(L,g),L.update())}function Gt(L,g){let A=L.colorSpace,U=L.format,k=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||A!==yi&&A!==qn&&(ee.getTransfer(A)===re?(U!==cn||k!==We)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),g}function ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=P,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=pe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=St}function Ng(i,t){function e(n,s=qn){let r,o=ee.getTransfer(s);if(n===We)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===bc)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Ac)return i.RGB;if(n===cn)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===lr||n===hr||n===ur||n===fr)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Go||n===Ho||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===la||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===fa||n===da||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:Fg,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new de(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,m=null,d=null,_=null,y=typeof XRWebGLBinding<"u",p=new Kc,f={},S=e.getContextAttributes(),x=null,v=null,T=[],w=[],E=new Et,R=null,M=new Te;M.viewport=new ie;let b=new Te;b.viewport=new ie;let D=[M,b],V=new bo,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=T[K];return it===void 0&&(it=new is,T[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=T[K];return it===void 0&&(it=new is,T[K]=it),it.getGripSpace()},this.getHand=function(K){let it=T[K];return it===void 0&&(it=new is,T[K]=it),it.getHandSpace()};function P(K){let it=w.indexOf(K.inputSource);if(it===-1)return;let dt=T[it];dt!==void 0&&(dt.update(K.inputSource,K.frame,l||o),dt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){let it=w[K];it!==null&&(w[K]=null,T[K].disconnect(it))}N=null,I=null,p.reset();for(let K in f)delete f[K];t.setRenderTarget(x),d=null,m=null,u=null,s=null,v=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,At=null,yt=null;S.depth&&(yt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=S.stencil?fs:Qi,At=S.stencil?us:Cn);let ut={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(ut),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new Ue(m.textureWidth,m.textureHeight,{format:cn,type:We,depthTexture:new bi(m.textureWidth,m.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ue(d.framebufferWidth,d.framebufferHeight,{format:cn,type:We,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(K){for(let it=0;it<K.removed.length;it++){let dt=K.removed[it],At=w.indexOf(dt);At>=0&&(w[At]=null,T[At].disconnect(dt))}for(let it=0;it<K.added.length;it++){let dt=K.added[it],At=w.indexOf(dt);if(At===-1){for(let ut=0;ut<T.length;ut++)if(ut>=w.length){w.push(dt),At=ut;break}else if(w[ut]===null){w[ut]=dt,At=ut;break}if(At===-1)break}let yt=T[At];yt&&yt.connect(dt)}}let W=new O,tt=new O;function at(K,it,dt){W.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(dt.matrixWorld);let At=W.distanceTo(tt),yt=it.projectionMatrix.elements,ut=dt.projectionMatrix.elements,pe=yt[14]/(yt[10]-1),z=yt[14]/(yt[10]+1),te=(yt[9]+1)/yt[5],kt=(yt[9]-1)/yt[5],Nt=(yt[8]-1)/yt[0],Tt=(ut[8]+1)/ut[0],Lt=pe*Nt,St=pe*Tt,Ot=At/(-Nt+Tt),Gt=Ot*-Nt;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Gt),K.translateZ(Ot),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ce=pe+Ot,L=z+Ot,g=Lt-Gt,A=St+(At-Gt),U=te*z/L*ce,k=kt*z/L*ce;K.projectionMatrix.makePerspective(g,A,U,k,ce,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function H(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let it=K.near,dt=K.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(dt=p.depthFar)),V.near=b.near=M.near=it,V.far=b.far=M.far=dt,(N!==V.near||I!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,I=V.far),V.layers.mask=K.layers.mask|6,M.layers.mask=V.layers.mask&3,b.layers.mask=V.layers.mask&5;let At=K.parent,yt=V.cameras;H(V,At);for(let ut=0;ut<yt.length;ut++)H(yt[ut],At);yt.length===2?at(V,M,b):V.projectionMatrix.copy(M.projectionMatrix),et(K,V,At)};function et(K,it,dt){dt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ts*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(K){c=K,m!==null&&(m.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(K){return f[K]};let lt=null;function xt(K,it){if(h=it.getViewerPose(l||o),_=it,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let At=!1;dt.length!==V.cameras.length&&(V.cameras.length=0,At=!0);for(let z=0;z<dt.length;z++){let te=dt[z],kt=null;if(d!==null)kt=d.getViewport(te);else{let Tt=u.getViewSubImage(m,te);kt=Tt.viewport,z===0&&(t.setRenderTargetTextures(v,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(v))}let Nt=D[z];Nt===void 0&&(Nt=new Te,Nt.layers.enable(z),Nt.viewport=new ie,D[z]=Nt),Nt.matrix.fromArray(te.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(te.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(kt.x,kt.y,kt.width,kt.height),z===0&&(V.matrix.copy(Nt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),At===!0&&V.cameras.push(Nt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let z=u.getDepthInformation(dt[0]);z&&z.isValid&&z.texture&&p.init(z,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<dt.length;z++){let te=dt[z].camera;if(te){let kt=f[te];kt||(kt=new $s,f[te]=kt);let Nt=u.getCameraImage(te);kt.sourceTexture=Nt}}}}for(let dt=0;dt<T.length;dt++){let At=w[dt],yt=T[dt];At!==null&&yt!==void 0&&yt.update(At,it,l||o)}lt&&lt(K,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),_=null}let vt=new nu;vt.setAnimationLoop(xt),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}},Li=new je,Og=new Qt;function zg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Uc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,v)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,S,x):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ne&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ne&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=t.get(f),x=S.envMap,v=S.envMapRotation;x&&(p.envMap.value=x,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),p.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Li)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,S,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=x*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let S=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,x){let v=x.program;n.uniformBlockBinding(S,v)}function l(S,x){let v=s[S.id];v===void 0&&(_(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",p));let T=x.program;n.updateUBOMapping(S,T);let w=t.render.frame;r[S.id]!==w&&(m(S),r[S.id]=w)}function h(S){let x=u();S.__bindingPointIndex=x;let v=i.createBuffer(),T=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(S){let x=s[S.id],v=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,E=v.length;w<E;w++){let R=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,b=R.length;M<b;M++){let D=R[M];if(d(D,w,M,T)===!0){let V=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],I=0;for(let P=0;P<N.length;P++){let B=N[P],J=y(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,V+I,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,x,v,T){let w=S.value,E=x+"_"+v;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function _(S){let x=S.uniforms,v=0,T=16;for(let E=0,R=x.length;E<R;E++){let M=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,D=M.length;b<D;b++){let V=M[b],N=Array.isArray(V.value)?V.value:[V.value];for(let I=0,P=N.length;I<P;I++){let B=N[I],J=y(B),W=v%T,tt=W%J.boundary,at=W+tt;v+=tt,at!==0&&T-at<J.storage&&(v+=T-at),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=J.storage}}}let w=v%T;return w>0&&(v+=T-w),S.__size=v,S.__cache={},this}function y(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function p(S){let x=S.target;x.removeEventListener("dispose",p);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var va=class{constructor(t={}){let{canvas:e=wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),y=new Int32Array(4),p=null,f=null,S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=he;let w=0,E=0,R=null,M=-1,b=null,D=new ie,V=new ie,N=null,I=new qt(0),P=0,B=e.width,J=e.height,W=1,tt=null,at=null,H=new ie(0,0,B,J),et=new ie(0,0,B,J),lt=!1,xt=new rs,vt=!1,K=!1,it=new Qt,dt=new O,At=new ie,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function pe(){return R===null?W:1}let z=n;function te(C,Y){return e.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",X,!1),z===null){let Y="webgl2";if(z=te(Y,C),z===null)throw te(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let kt,Nt,Tt,Lt,St,Ot,Gt,ce,L,g,A,U,k,F,st,nt,ot,rt,$,pt,Dt,It,gt,Ht;function G(){kt=new sm(z),kt.init(),It=new Ng(z,kt),Nt=new K0(z,kt,t,It),Tt=new Lg(z,kt),Nt.reversedDepthBuffer&&m&&Tt.buffers.depth.setReversed(!0),Lt=new am(z),St=new yg,Ot=new Ug(z,kt,Tt,St,Nt,It,Lt),Gt=new Q0(v),ce=new im(v),L=new dd(z),gt=new J0(z,L),g=new rm(z,L,Lt,gt),A=new lm(z,g,L,Lt),$=new cm(z,Nt,Ot),nt=new j0(St),U=new vg(v,Gt,ce,kt,Nt,gt,nt),k=new zg(v,St),F=new Sg,st=new Cg(kt),rt=new Z0(v,Gt,ce,Tt,A,d,c),ot=new Pg(v,A,Nt),Ht=new kg(z,Lt,Nt,Tt),pt=new $0(z,kt,Lt),Dt=new om(z,kt,Lt),Lt.programs=U.programs,v.capabilities=Nt,v.extensions=kt,v.properties=St,v.renderLists=F,v.shadowMap=ot,v.state=Tt,v.info=Lt}G();let ht=new jc(v,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(B,J,!1))},this.getSize=function(C){return C.set(B,J)},this.setSize=function(C,Y,j=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,J=Y,e.width=Math.floor(C*W),e.height=Math.floor(Y*W),j===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(B*W,J*W).floor()},this.setDrawingBufferSize=function(C,Y,j){B=C,J=Y,W=j,e.width=Math.floor(C*j),e.height=Math.floor(Y*j),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,Y,j,Q){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,Y,j,Q),Tt.viewport(D.copy(H).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(et)},this.setScissor=function(C,Y,j,Q){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,Y,j,Q),Tt.scissor(V.copy(et).multiplyScalar(W).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){Tt.setScissorTest(lt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,j=!0){let Q=0;if(C){let Z=!1;if(R!==null){let ft=R.texture.format;Z=ft===ko||ft===zo||ft===Oo}if(Z){let ft=R.texture.type,wt=ft===We||ft===Cn||ft===hs||ft===us||ft===No||ft===Fo,Pt=rt.getClearColor(),Rt=rt.getClearAlpha(),zt=Pt.r,Vt=Pt.g,Ut=Pt.b;wt?(_[0]=zt,_[1]=Vt,_[2]=Ut,_[3]=Rt,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=zt,y[1]=Vt,y[2]=Ut,y[3]=Rt,z.clearBufferiv(z.COLOR,0,y))}else Q|=z.COLOR_BUFFER_BIT}Y&&(Q|=z.DEPTH_BUFFER_BIT),j&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",X,!1),rt.dispose(),F.dispose(),st.dispose(),St.dispose(),Gt.dispose(),ce.dispose(),A.dispose(),gt.dispose(),Ht.dispose(),U.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",we),ht.removeEventListener("sessionend",li),tn.stop()};function mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Lt.autoReset,Y=ot.enabled,j=ot.autoUpdate,Q=ot.needsUpdate,Z=ot.type;G(),Lt.autoReset=C,ot.enabled=Y,ot.autoUpdate=j,ot.needsUpdate=Q,ot.type=Z}function X(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function q(C){let Y=C.target;Y.removeEventListener("dispose",q),ct(Y)}function ct(C){_t(C),St.remove(C)}function _t(C){let Y=St.get(C).programs;Y!==void 0&&(Y.forEach(function(j){U.releaseProgram(j)}),C.isShaderMaterial&&U.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,j,Q,Z,ft){Y===null&&(Y=yt);let wt=Z.isMesh&&Z.matrixWorld.determinant()<0,Pt=Ra(C,Y,j,Q,Z);Tt.setMaterial(Q,wt);let Rt=j.index,zt=1;if(Q.wireframe===!0){if(Rt=g.getWireframeAttribute(j),Rt===void 0)return;zt=2}let Vt=j.drawRange,Ut=j.attributes.position,jt=Vt.start*zt,ae=(Vt.start+Vt.count)*zt;ft!==null&&(jt=Math.max(jt,ft.start*zt),ae=Math.min(ae,(ft.start+ft.count)*zt)),Rt!==null?(jt=Math.max(jt,0),ae=Math.min(ae,Rt.count)):Ut!=null&&(jt=Math.max(jt,0),ae=Math.min(ae,Ut.count));let be=ae-jt;if(be<0||be===1/0)return;gt.setup(Z,Q,Pt,j,Rt);let xe,le=pt;if(Rt!==null&&(xe=L.get(Rt),le=Dt,le.setIndex(xe)),Z.isMesh)Q.wireframe===!0?(Tt.setLineWidth(Q.wireframeLinewidth*pe()),le.setMode(z.LINES)):le.setMode(z.TRIANGLES);else if(Z.isLine){let Bt=Q.linewidth;Bt===void 0&&(Bt=1),Tt.setLineWidth(Bt*pe()),Z.isLineSegments?le.setMode(z.LINES):Z.isLineLoop?le.setMode(z.LINE_LOOP):le.setMode(z.LINE_STRIP)}else Z.isPoints?le.setMode(z.POINTS):Z.isSprite&&le.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))le.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Bt=Z._multiDrawStarts,ve=Z._multiDrawCounts,ne=Z._multiDrawCount,Ze=Rt?L.get(Rt).bytesPerElement:1,Bi=St.get(Q).currentProgram.getUniforms();for(let Je=0;Je<ne;Je++)Bi.setValue(z,"_gl_DrawID",Je),le.render(Bt[Je]/Ze,ve[Je])}else if(Z.isInstancedMesh)le.renderInstances(jt,be,Z.count);else if(j.isInstancedBufferGeometry){let Bt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ve=Math.min(j.instanceCount,Bt);le.renderInstances(jt,be,ve)}else le.render(jt,be)};function Wt(C,Y,j){C.transparent===!0&&C.side===ge&&C.forceSinglePass===!1?(C.side=Ne,C.needsUpdate=!0,Sn(C,Y,j),C.side=mn,C.needsUpdate=!0,Sn(C,Y,j),C.side=ge):Sn(C,Y,j)}this.compile=function(C,Y,j=null){j===null&&(j=C),f=st.get(j),f.init(Y),x.push(f),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),C!==j&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights();let Q=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ft=Z.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){let Pt=ft[wt];Wt(Pt,j,Z),Q.add(Pt)}else Wt(ft,j,Z),Q.add(ft)}),f=x.pop(),Q},this.compileAsync=function(C,Y,j=null){let Q=this.compile(C,Y,j);return new Promise(Z=>{function ft(){if(Q.forEach(function(wt){St.get(wt).currentProgram.isReady()&&Q.delete(wt)}),Q.size===0){Z(C);return}setTimeout(ft,10)}kt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ft=null;function Se(C){Ft&&Ft(C)}function we(){tn.stop()}function li(){tn.start()}let tn=new nu;tn.setAnimationLoop(Se),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(C){Ft=C,ht.setAnimationLoop(C),C===null?tn.stop():tn.start()},ht.addEventListener("sessionstart",we),ht.addEventListener("sessionend",li),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,Y,R),f=st.get(C,x.length),f.init(Y),x.push(f),it.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),xt.setFromProjectionMatrix(it,pn,Y.reversedDepth),K=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,K),p=F.get(C,S.length),p.init(),S.push(p),ht.enabled===!0&&ht.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&en(ft,Y,-1/0,v.sortObjects)}en(C,Y,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(tt,at),ut=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ut&&rt.addToRenderList(p,C),this.info.render.frame++,vt===!0&&nt.beginShadows();let j=f.state.shadowsArray;ot.render(j,C,Y),vt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,Z=p.transmissive;if(f.setupLights(),Y.isArrayCamera){let ft=Y.cameras;if(Z.length>0)for(let wt=0,Pt=ft.length;wt<Pt;wt++){let Rt=ft[wt];_r(Q,Z,C,Rt)}ut&&rt.render(C);for(let wt=0,Pt=ft.length;wt<Pt;wt++){let Rt=ft[wt];Dn(p,C,Rt,Rt.viewport)}}else Z.length>0&&_r(Q,Z,C,Y),ut&&rt.render(C),Dn(p,C,Y);R!==null&&E===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,Y),gt.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(f=x[x.length-1],vt===!0&&nt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function en(C,Y,j,Q){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xt.intersectsSprite(C)){Q&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);let wt=A.update(C),Pt=C.material;Pt.visible&&p.push(C,wt,Pt,j,At.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xt.intersectsObject(C))){let wt=A.update(C),Pt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),At.copy(wt.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Pt)){let Rt=wt.groups;for(let zt=0,Vt=Rt.length;zt<Vt;zt++){let Ut=Rt[zt],jt=Pt[Ut.materialIndex];jt&&jt.visible&&p.push(C,wt,jt,j,At.z,Ut)}}else Pt.visible&&p.push(C,wt,Pt,j,At.z,null)}}let ft=C.children;for(let wt=0,Pt=ft.length;wt<Pt;wt++)en(ft[wt],Y,j,Q)}function Dn(C,Y,j,Q){let Z=C.opaque,ft=C.transmissive,wt=C.transparent;f.setupLightsView(j),vt===!0&&nt.setGlobalState(v.clippingPlanes,j),Q&&Tt.viewport(D.copy(Q)),Z.length>0&&Mn(Z,Y,j),ft.length>0&&Mn(ft,Y,j),wt.length>0&&Mn(wt,Y,j),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function _r(C,Y,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new Ue(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Rn:We,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ft=f.state.transmissionRenderTarget[Q.id],wt=Q.viewport||D;ft.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);let Pt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(I),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),ut&&rt.render(j);let Vt=v.toneMapping;v.toneMapping=Xn;let Ut=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),vt===!0&&nt.setGlobalState(v.clippingPlanes,Q),Mn(C,j,Q),Ot.updateMultisampleRenderTarget(ft),Ot.updateRenderTargetMipmap(ft),kt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ae=0,be=Y.length;ae<be;ae++){let xe=Y[ae],le=xe.object,Bt=xe.geometry,ve=xe.material,ne=xe.group;if(ve.side===ge&&le.layers.test(Q.layers)){let Ze=ve.side;ve.side=Ne,ve.needsUpdate=!0,Ms(le,j,Q,Bt,ve,ne),ve.side=Ze,ve.needsUpdate=!0,jt=!0}}jt===!0&&(Ot.updateMultisampleRenderTarget(ft),Ot.updateRenderTargetMipmap(ft))}v.setRenderTarget(Pt,Rt,zt),v.setClearColor(I,P),Ut!==void 0&&(Q.viewport=Ut),v.toneMapping=Vt}function Mn(C,Y,j){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,ft=C.length;Z<ft;Z++){let wt=C[Z],Pt=wt.object,Rt=wt.geometry,zt=wt.group,Vt=wt.material;Vt.allowOverride===!0&&Q!==null&&(Vt=Q),Pt.layers.test(j.layers)&&Ms(Pt,Y,j,Rt,Vt,zt)}}function Ms(C,Y,j,Q,Z,ft){C.onBeforeRender(v,Y,j,Q,Z,ft),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(v,Y,j,Q,C,ft),Z.transparent===!0&&Z.side===ge&&Z.forceSinglePass===!1?(Z.side=Ne,Z.needsUpdate=!0,v.renderBufferDirect(j,Y,Q,Z,C,ft),Z.side=mn,Z.needsUpdate=!0,v.renderBufferDirect(j,Y,Q,Z,C,ft),Z.side=ge):v.renderBufferDirect(j,Y,Q,Z,C,ft),C.onAfterRender(v,Y,j,Q,Z,ft)}function Sn(C,Y,j){Y.isScene!==!0&&(Y=yt);let Q=St.get(C),Z=f.state.lights,ft=f.state.shadowsArray,wt=Z.state.version,Pt=U.getParameters(C,Z.state,ft,Y,j),Rt=U.getProgramCacheKey(Pt),zt=Q.programs;Q.environment=C.isMeshStandardMaterial?Y.environment:null,Q.fog=Y.fog,Q.envMap=(C.isMeshStandardMaterial?ce:Gt).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",q),zt=new Map,Q.programs=zt);let Vt=zt.get(Rt);if(Vt!==void 0){if(Q.currentProgram===Vt&&Q.lightsStateVersion===wt)return bn(C,Pt),Vt}else Pt.uniforms=U.getUniforms(C),C.onBeforeCompile(Pt,v),Vt=U.acquireProgram(Pt,Rt),zt.set(Rt,Vt),Q.uniforms=Pt.uniforms;let Ut=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=nt.uniform),bn(C,Pt),Q.needsLights=Ln(C),Q.lightsStateVersion=wt,Q.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.lightProbe.value=Z.state.probe,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.directionalShadowMap.value=Z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotShadowMap.value=Z.state.spotShadowMap,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMap.value=Z.state.pointShadowMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=Vt,Q.uniformsList=null,Vt}function Zn(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=gs.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function bn(C,Y){let j=St.get(C);j.outputColorSpace=Y.outputColorSpace,j.batching=Y.batching,j.batchingColor=Y.batchingColor,j.instancing=Y.instancing,j.instancingColor=Y.instancingColor,j.instancingMorph=Y.instancingMorph,j.skinning=Y.skinning,j.morphTargets=Y.morphTargets,j.morphNormals=Y.morphNormals,j.morphColors=Y.morphColors,j.morphTargetsCount=Y.morphTargetsCount,j.numClippingPlanes=Y.numClippingPlanes,j.numIntersection=Y.numClipIntersection,j.vertexAlphas=Y.vertexAlphas,j.vertexTangents=Y.vertexTangents,j.toneMapping=Y.toneMapping}function Ra(C,Y,j,Q,Z){Y.isScene!==!0&&(Y=yt),Ot.resetTextureUnits();let ft=Y.fog,wt=Q.isMeshStandardMaterial?Y.environment:null,Pt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:yi,Rt=(Q.isMeshStandardMaterial?ce:Gt).get(Q.envMap||wt),zt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Vt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ut=!!j.morphAttributes.position,jt=!!j.morphAttributes.normal,ae=!!j.morphAttributes.color,be=Xn;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=v.toneMapping);let xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=xe!==void 0?xe.length:0,Bt=St.get(Q),ve=f.state.lights;if(vt===!0&&(K===!0||C!==b)){let Ge=C===b&&Q.id===M;nt.setState(Q,C,Ge)}let ne=!1;Q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ve.state.version||Bt.outputColorSpace!==Pt||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==Rt||Q.fog===!0&&Bt.fog!==ft||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Vt||Bt.morphTargets!==Ut||Bt.morphNormals!==jt||Bt.morphColors!==ae||Bt.toneMapping!==be||Bt.morphTargetsCount!==le)&&(ne=!0):(ne=!0,Bt.__version=Q.version);let Ze=Bt.currentProgram;ne===!0&&(Ze=Sn(Q,Y,Z));let Bi=!1,Je=!1,bs=!1,ye=Ze.getUniforms(),nn=Bt.uniforms;if(Tt.useProgram(Ze.program)&&(Bi=!0,Je=!0,bs=!0),Q.id!==M&&(M=Q.id,Je=!0),Bi||b!==C){Tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",C.projectionMatrix),ye.setValue(z,"viewMatrix",C.matrixWorldInverse);let Xe=ye.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,dt.setFromMatrixPosition(C.matrixWorld)),Nt.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ye.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Je=!0,bs=!0)}if(Z.isSkinnedMesh){ye.setOptional(z,Z,"bindMatrix"),ye.setOptional(z,Z,"bindMatrixInverse");let Ge=Z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(z,"boneTexture",Ge.boneTexture,Ot))}Z.isBatchedMesh&&(ye.setOptional(z,Z,"batchingTexture"),ye.setValue(z,"batchingTexture",Z._matricesTexture,Ot),ye.setOptional(z,Z,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",Z._indirectTexture,Ot),ye.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",Z._colorsTexture,Ot));let sn=j.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&$.update(Z,j,Ze),(Je||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,ye.setValue(z,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(nn.envMap.value=Rt,nn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&Y.environment!==null&&(nn.envMapIntensity.value=Y.environmentIntensity),Je&&(ye.setValue(z,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Ss(nn,bs),ft&&Q.fog===!0&&k.refreshFogUniforms(nn,ft),k.refreshMaterialUniforms(nn,Q,W,J,f.state.transmissionRenderTarget[C.id]),gs.upload(z,Zn(Bt),nn,Ot)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(gs.upload(z,Zn(Bt),nn,Ot),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ye.setValue(z,"center",Z.center),ye.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ye.setValue(z,"normalMatrix",Z.normalMatrix),ye.setValue(z,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Ge=Q.uniformsGroups;for(let Xe=0,Ia=Ge.length;Xe<Ia;Xe++){let ui=Ge[Xe];Ht.update(ui,Ze),Ht.bind(ui,Ze)}}return Ze}function Ss(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Ln(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Y,j){let Q=St.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),St.get(C.texture).__webglTexture=Y,St.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let j=St.get(C);j.__webglFramebuffer=Y,j.__useDefaultFramebuffer=Y===void 0};let hi=z.createFramebuffer();this.setRenderTarget=function(C,Y=0,j=0){R=C,w=Y,E=j;let Q=!0,Z=null,ft=!1,wt=!1;if(C){let Rt=St.get(C);if(Rt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(z.FRAMEBUFFER,null),Q=!1;else if(Rt.__webglFramebuffer===void 0)Ot.setupRenderTarget(C);else if(Rt.__hasExternalTextures)Ot.rebindTextures(C,St.get(C.texture).__webglTexture,St.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ut=C.depthTexture;if(Rt.__boundDepthTexture!==Ut){if(Ut!==null&&St.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(C)}}let zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);let Vt=St.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[Y])?Z=Vt[Y][j]:Z=Vt[Y],ft=!0):C.samples>0&&Ot.useMultisampledRTT(C)===!1?Z=St.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?Z=Vt[j]:Z=Vt,D.copy(C.viewport),V.copy(C.scissor),N=C.scissorTest}else D.copy(H).multiplyScalar(W).floor(),V.copy(et).multiplyScalar(W).floor(),N=lt;if(j!==0&&(Z=hi),Tt.bindFramebuffer(z.FRAMEBUFFER,Z)&&Q&&Tt.drawBuffers(C,Z),Tt.viewport(D),Tt.scissor(V),Tt.setScissorTest(N),ft){let Rt=St.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Rt.__webglTexture,j)}else if(wt){let Rt=Y;for(let zt=0;zt<C.textures.length;zt++){let Vt=St.get(C.textures[zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,j,Rt)}}else if(C!==null&&j!==0){let Rt=St.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(C,Y,j,Q,Z,ft,wt,Pt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){Tt.bindFramebuffer(z.FRAMEBUFFER,Rt);try{let zt=C.textures[Pt],Vt=zt.format,Ut=zt.type;if(!Nt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-Q&&j>=0&&j<=C.height-Z&&(C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pt),z.readPixels(Y,j,Q,Z,It.convert(Vt),It.convert(Ut),ft))}finally{let zt=R!==null?St.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,Y,j,Q,Z,ft,wt,Pt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(Y>=0&&Y<=C.width-Q&&j>=0&&j<=C.height-Z){Tt.bindFramebuffer(z.FRAMEBUFFER,Rt);let zt=C.textures[Pt],Vt=zt.format,Ut=zt.type;if(!Nt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pt),z.readPixels(Y,j,Q,Z,It.convert(Vt),It.convert(Ut),0);let ae=R!==null?St.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,ae);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Th(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,jt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.deleteBuffer(jt),z.deleteSync(be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,j=0){let Q=Math.pow(2,-j),Z=Math.floor(C.image.width*Q),ft=Math.floor(C.image.height*Q),wt=Y!==null?Y.x:0,Pt=Y!==null?Y.y:0;Ot.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,wt,Pt,Z,ft),Tt.unbindTexture()};let zu=z.createFramebuffer(),ku=z.createFramebuffer();this.copyTextureToTexture=function(C,Y,j=null,Q=null,Z=0,ft=null){ft===null&&(Z!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=Z,Z=0):ft=0);let wt,Pt,Rt,zt,Vt,Ut,jt,ae,be,xe=C.isCompressedTexture?C.mipmaps[ft]:C.image;if(j!==null)wt=j.max.x-j.min.x,Pt=j.max.y-j.min.y,Rt=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,Vt=j.min.y,Ut=j.isBox3?j.min.z:0;else{let sn=Math.pow(2,-Z);wt=Math.floor(xe.width*sn),Pt=Math.floor(xe.height*sn),C.isDataArrayTexture?Rt=xe.depth:C.isData3DTexture?Rt=Math.floor(xe.depth*sn):Rt=1,zt=0,Vt=0,Ut=0}Q!==null?(jt=Q.x,ae=Q.y,be=Q.z):(jt=0,ae=0,be=0);let le=It.convert(Y.format),Bt=It.convert(Y.type),ve;Y.isData3DTexture?(Ot.setTexture3D(Y,0),ve=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ot.setTexture2DArray(Y,0),ve=z.TEXTURE_2D_ARRAY):(Ot.setTexture2D(Y,0),ve=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let ne=z.getParameter(z.UNPACK_ROW_LENGTH),Ze=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Bi=z.getParameter(z.UNPACK_SKIP_PIXELS),Je=z.getParameter(z.UNPACK_SKIP_ROWS),bs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,xe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ut);let ye=C.isDataArrayTexture||C.isData3DTexture,nn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let sn=St.get(C),Ge=St.get(Y),Xe=St.get(sn.__renderTarget),Ia=St.get(Ge.__renderTarget);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ia.__webglFramebuffer);for(let ui=0;ui<Rt;ui++)ye&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(C).__webglTexture,Z,Ut+ui),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(Y).__webglTexture,ft,be+ui)),z.blitFramebuffer(zt,Vt,wt,Pt,jt,ae,wt,Pt,z.DEPTH_BUFFER_BIT,z.NEAREST);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||St.has(C)){let sn=St.get(C),Ge=St.get(Y);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,zu),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ku);for(let Xe=0;Xe<Rt;Xe++)ye?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,Z,Ut+Xe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,Z),nn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.__webglTexture,ft,be+Xe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ge.__webglTexture,ft),Z!==0?z.blitFramebuffer(zt,Vt,wt,Pt,jt,ae,wt,Pt,z.COLOR_BUFFER_BIT,z.NEAREST):nn?z.copyTexSubImage3D(ve,ft,jt,ae,be+Xe,zt,Vt,wt,Pt):z.copyTexSubImage2D(ve,ft,jt,ae,zt,Vt,wt,Pt);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(ve,ft,jt,ae,be,wt,Pt,Rt,le,Bt,xe.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(ve,ft,jt,ae,be,wt,Pt,Rt,le,xe.data):z.texSubImage3D(ve,ft,jt,ae,be,wt,Pt,Rt,le,Bt,xe):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,jt,ae,wt,Pt,le,Bt,xe.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,jt,ae,xe.width,xe.height,le,xe.data):z.texSubImage2D(z.TEXTURE_2D,ft,jt,ae,wt,Pt,le,Bt,xe);z.pixelStorei(z.UNPACK_ROW_LENGTH,ne),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ze),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Je),z.pixelStorei(z.UNPACK_SKIP_IMAGES,bs),ft===0&&Y.generateMipmaps&&z.generateMipmap(ve),Tt.unbindTexture()},this.initRenderTarget=function(C){St.get(C).__webglFramebuffer===void 0&&Ot.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ot.setTextureCube(C,0):C.isData3DTexture?Ot.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ot.setTexture2DArray(C,0):Ot.setTexture2D(C,0),Tt.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,Tt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Fi=new Map;async function au(){let i=JSON.parse(window.surfaceParts.join(""));window.surfaceParts=[],i.fronts=window.cityArt[0],i.trees=window.cityArt[1],i.stores=window.shops,await Promise.all(Object.entries(i).map(async([n,s])=>{let r=new Image;r.src=s,await r.decode();let o=new me(r);o.wrapS=o.wrapT=vi,!n.endsWith("nor_gl")&&!n.endsWith("Rough")&&(o.colorSpace=he),o.anisotropy=4,o.needsUpdate=!0,Fi.set(n,o)}));let t=Fi.get("skysky"),e=Fi.get("citysky");return t.mapping=e.mapping=ai,{sky:t,city:e}}var Vg={linen:[.72,1.88,.74,.17],wood:[1.42,1.25,.65,.26],floor:[2.9,1.8,.51,.4],cement:[2.5,1.82,.91,.58],plaster:[2,.84,1,.04],brick:[2.1,1.5,.92,.91],tile:[2.05,3.35,.78,.53],road:[3.4,1.46,.95,.74]};function el(i,t="#ffffff"){let[e,n,s,r]=Vg[i],o={wood:"oak",floor:"plank",tile:"paving"}[i]||i,a=new Kt({color:new qt(t).multiplyScalar(n),map:Fi.get(o+"Diffuse"),normalMap:Fi.get(o+"nor_gl"),normalScale:new Et(r,r),roughnessMap:Fi.get(o+"Rough"),roughness:s});return a.customProgramCacheKey=()=>i,a.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <uv_vertex>",`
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
 ${o==="plaster"?"diffuseColor.rgb=mix(diffuse, diffuseColor.rgb,.13);":""}`)},a}function cu(i="#87a9bf",t=1){return new Kt({color:i,metalness:.72,roughness:.09,envMapIntensity:1.1,opacity:t,transparent:t<1,depthWrite:t===1})}function pr(i,t,e,n,s){let r=new de(1,1,t,e),o=r.attributes.position;for(let l=0;l<=e;l++)for(let h=0;h<=t;h++){let u=h/t,m=l/e;o.setXYZ(l*(t+1)+h,...s(u,m))}r.computeVertexNormals();let a=el("linen",n);a.side=ge;let c=new Zt(r,a);c.castShadow=c.receiveShadow=!0,i.add(c)}function lu(i,t,e){for(let n of[-1,1])pr(i,112,26,e,(s,r)=>{let o=Math.sin(s*46+Math.sin(s*17)*.31+r*.51);return[n*(t-.068-s*(.47+.13*r)),2.41-2.39*r+.025*Math.sin(s*15)*r,.24+.078*o+.024*Math.sin(s*92+r)+r*.035]})}function hu(i,t,e,n){let s=t/2;function r(o,a){let c=(o-.5)*(t+.25),l=a*(e-.25)-e/2-.09,h=Math.max(0,Math.abs(c)-s+.01)*1.84+Math.max(0,-l-e/2+.01)*1.59,u=Math.sin(19*c+a*6)*.009+Math.cos(5*c-8*a)*.016+Math.sin(15*c+a*21)*.005+.013*Math.sin(61*a+4*Math.sin(c*20))*Math.pow(Math.abs(c)/s,3)+.004*Math.sin(c*49+a*36);return[oe.clamp(c,-s-.038,s+.038)+Math.sin(l*30)*h*.042,.63+u-h+.047*Math.exp(-Math.pow((a-.93)*47,2)),Math.max(l,-e/2-.049)]}pr(i,92,95,"#fff8e7",r),pr(i,88,32,n,(o,a)=>{let[c,l,h]=r(o,.12+a*.28);return[c*1.014,l+.019+.004*Math.cos(o*34),h+.013*Math.cos(o*6)]});for(let o of[.15,.36])pr(i,76,3,"#dbc3a0",(a,c)=>{let[l,h,u]=r(a,o+c*.006);return[l*1.018,h+.036,u+.013*Math.cos(a*6)]});for(let o=0;o<(t>1.23?2:1);o++){let a=t>1.23?(o-.5)*t*.47:0,c=new se;c.position.set(a,.69,.672),c.rotation.x=-.26,c.rotation.y=o?.09:-.045;for(let l of[-1,1])pr(c,48,24,"#fff9ea",(h,u)=>{let m=h*2-1,d=u*2-1,_=Math.pow(Math.max(0,1-m*m)*(1-d*d),.53);return[m*.308,l*_*(.122+.011*Math.sin(u*47+h*31)*(1-_)),d*.206]});i.add(c)}}var tl=new Map;function Ye(i,t,e=1,n=1){let s=[i,t,e,n].join("/");if(tl.has(s))return tl.get(s);let r=Fi.get(i).image,o=document.createElement("canvas"),a=r.width/2,c=r.height/(i==="stores"?4:2);o.width=a-4,o.height=c-4,o.getContext("2d").drawImage(r,t%2*a+2,Math.floor(t/2)*c+2,a-4,c-4,0,0,a-4,c-4);let l=new Si(o);l.colorSpace=he,l.wrapS=l.wrapT=vi,l.anisotropy=4,l.repeat.set(e,n);let h=i==="trees",u=new Kt({map:l,roughness:.83,side:h?ge:mn,alphaTest:h?.34:0,emissiveMap:l,emissiveIntensity:h?.28:i==="stores"?.9:.14,emissive:16777215});return tl.set(s,u),u}function nl(i,t,e,n,s,r){let o=Ye("trees",r%2);for(let a=0;a<3;a++){let c=new de(s*.93,s),l=new Zt(c,o);l.position.set(t,e+s*.498,n),l.rotation.y=a*Math.PI/3+.073*r,l.receiveShadow=l.castShadow=!0,i.add(l)}}function uu(i,t,e,n,s,r=5){let{box:o,rand:a}=t;for(let c of[-1,1]){let l=e/2+.38;for(let h=0;h<r;h++){let u=1+Math.floor(a()*1.95),m=1+Math.floor(a()*3),d=u*(7.1+a()*2),_=m*(8+a()*2.5),y=c*(l+d/2),p=s-a()*2.2,f=Ye("fronts",(h+(c>0?1:3))%4,u,m);o(i,f,y,n+3.24+_/2,p-6,d,_,12),o(i,"#a39d91",y,n+3.2+_,p-6,d+.14,.22,12.22),o(i,"#aba59e",y+.64,n+3.88+_,p-5,2.54,1.16,3.14),o(i,Ye("stores",(h*3+(c>0?1:0))%8,u),y,n+1.6,p-4,d,3.24,8.1),o(i,"#64564b",y,n+3.13,p+.22,d+.06,.15,.61);for(let S=0;S<=u;S++)o(i,"#53473e",y-d*.5+S*d/u,n+1.6,p+.07,.17,3.15,.23);h%2===0&&nl(i,y,n,p+2.87,5+a()*2.8,h/2),l+=d+.12+a()*.58}}}var mr=new O;function ln(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mr.copy(t),mr[n]=0,mr.normalize();let l=.5*o/(o+a),h=1-mr.angleTo(i)/c;return Math.sign(mr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ma=class i extends Tn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,m=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,y=new O,p=.5/o;for(let f=0,S=0;f<u.length;f+=3,S+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,m[f+0]=l.x,m[f+1]=l.y,m[f+2]=l.z,Math.floor(f/_)){case 0:y.set(1,0,0),d[S+0]=ln(y,l,"z","y",r,n),d[S+1]=1-ln(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),d[S+0]=1-ln(y,l,"z","y",r,n),d[S+1]=1-ln(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),d[S+0]=1-ln(y,l,"x","z",r,t),d[S+1]=ln(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),d[S+0]=1-ln(y,l,"x","z",r,t),d[S+1]=1-ln(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),d[S+0]=1-ln(y,l,"x","y",r,t),d[S+1]=1-ln(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),d[S+0]=ln(y,l,"x","y",r,t),d[S+1]=1-ln(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ve(){let i=796,t=()=>(i=i*16807%2147483647)/2147483647,e=new Map,n=new Map,s=new Tn,r=new Ma(1,1,1,2,.09),o=new js(.5,.5,1,18),a=new vn(.5,9,7);function c(x,v,T){let w=document.createElement("canvas");w.width=x,w.height=v,T(w.getContext("2d"),x,v);let E=new Si(w);return E.colorSpace=he,E.anisotropy=4,E}function l(x){if(x?.isMaterial)return x;if(!e.has(x)){let T=x.startsWith("+")?new ue({color:x.slice(1)}):new Kt({color:x,roughness:.76});e.set(x,T)}return e.get(x)}function h(x,v="#ffffff"){let T=x+v;return e.has(T)||e.set(T,el(x,v)),e.get(T)}function u(x,v="#f7deaa",T="#143634"){return new ue({map:c(1024,160,w=>{w.fillStyle=T,w.fillRect(0,0,1024,160),w.font="bold 78px sans-serif",w.fillStyle=v,w.textAlign="center",w.textBaseline="middle",w.shadowColor=v,w.shadowBlur=14,w.fillText(x,512,86,952)})})}let m=new Ee;function d(x,v,T,w,E,R,M,b,D,V=0,N=0){let I=l(T);n.has(x)||n.set(x,new Map);let P=n.get(x),B=I.uuid+v.uuid;P.has(B)||P.set(B,{shape:v,mat:I,sets:[]}),m.position.set(w,E,R),m.scale.set(M,b,D),m.rotation.set(0,V,N),m.updateMatrix(),P.get(B).sets.push(m.matrix.clone())}let _=(x,...v)=>d(x,s,...v),y=(x,...v)=>d(x,r,...v),p=(x,...v)=>d(x,o,...v);function f(x,v,T,w,E){p(x,h("cement","#cda587"),v,T+E*.14,w,E*.245,E*.28,E*.245),p(x,"#684835",v,T+E*.279,w,E*.22,.012,E*.22),p(x,h("cement","#cca487"),v,T+E*.266,w,E*.269,E*.033,E*.269),p(x,"#5d4934",v,T+E*.49,w,.026,E*.48,.026);for(let R=0;R<39;R++){let M=R*2.4,b=E*(.06+.11*t());d(x,a,["#537443","#296040","#88a857"][R%3],v+b*Math.cos(M),T+E*(.48+.4*t()),w+b*Math.sin(M),E*.086,E*.32,E*.012,-M,-.4-t())}}function S(){for(let[x,v]of n)for(let{shape:T,mat:w,sets:E}of v.values()){let R=new _n(T,w,E.length);E.forEach((M,b)=>R.setMatrixAt(b,M)),R.receiveShadow=!0,R.castShadow=!w.isMeshBasicMaterial&&!w.transparent,x.add(R)}n.clear()}return{box:_,soft:y,tube:p,pot:f,finish:S,texture:h,bedding:hu,curtains:lu,glazing:cu,streetscape:uu,tree:nl,sign:u,rand:t,canvas:c,leaf:(x,...v)=>d(x,a,...v)}}function fu(i,t,e,n){let s=t.frame(e,3),r=new se,o=Ve();r.position.set(s.x-7.27*s.sin,s.y+.979,s.z-7.27*s.cos),r.rotation.y=s.yaw,i.add(r);let a=["\u6B66\u8535\u306E\u591A\u6469\u5DDD","\u99FF\u6CB3\u306E\u8336\u7551","\u8EAB\u5EF6\u5DDD\u306E\u5411\u3053\u3046","\u54C1\u5DDD\u306E\u5FA1\u6BBF\u5C71","\u5C71\u4E0B\u767D\u96E8","\u9060\u6C5F\u306E\u5C71\u4E2D","\u4F43\u5CF6\u306E\u821F"],c=["\u5DDD\u3092\u6E21\u308B\u821F\u306E\u5148\u306B\u3001\u767D\u3044\u5C71\u3002","\u8336\u7551\u306E\u7DD1\u3092\u8D8A\u3048\u3066\u3001\u5BCC\u58EB\u3092\u63A2\u3059\u3002","\u6D41\u308C\u308B\u5DDD\u3068\u3001\u52D5\u304B\u306A\u3044\u5C71\u3002","\u685C\u306E\u5411\u3053\u3046\u3001\u9060\u304F\u306E\u7A1C\u7DDA\u3002","\u4E00\u679A\u306E\u4E2D\u306B\u3001\u6674\u5929\u3068\u96F7\u96E8\u3002","\u5927\u304D\u306A\u6881\u306E\u9699\u9593\u3092\u306E\u305E\u3044\u3066\u3002","\u5E06\u67F1\u306E\u9593\u304B\u3089\u6D6E\u304B\u3076\u5BCC\u58EB\u3002"];o.soft(r,"#14383c",0,.009,0,.686,.018,.334);for(let T of[-1,1]){o.box(r,"#d2b98b",T*.167,.03,0,.325,.026,.316);for(let w=0;w<4;w++)o.box(r,"#aa8d5d",T*.167,.022+w*.005,0,.3258,8e-4,.317)}o.box(r,"#ad3125",-.16,.017,.177,.032,.002,.062),o.finish();let l=n.map(({image:T},w)=>[-1,1].map(E=>{let R=o.canvas(768,736,M=>{M.fillStyle="#f6ecd0",M.fillRect(0,0,768,736);for(let D=0;D<37e3;D++)M.fillStyle=D%2?"#4423130a":"#fff9de2f",M.fillRect(o.rand()*768,o.rand()*736,2.4,1.3);if(M.textAlign="center",M.fillStyle="#242b29",E<0)M.font="32px serif",M.fillText("\u845B \u98FE \u5317 \u658E\u3000\uFF0F\u3000\u51A8 \u5DBD \u4E09 \u5341 \u516D \u666F",384,112),M.fillStyle="#a53d2a",M.fillRect(352,183,64,64),M.fillStyle="#fff7e2",M.font="bold 38px serif",M.fillText("\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03"[w+1],384,228),M.fillStyle="#153139",M.font="bold 68px serif",M.fillText(a[w],384,376),M.font="33px serif",M.fillText(c[w],384,483),M.font="26px serif",M.fillText("\u3057\u307E\u306A\u307F\u6587\u5EAB   \u30FB   \u5C3E\u9053",384,652);else{let D=668*T.height/T.width;M.drawImage(T,50,355-D/2,668,D),M.font="26px serif",M.fillText("The Met   /   Public Domain     "+window.prints[w].id,384,664)}let b=M.createLinearGradient(E<0?768:0,0,E<0?686:82,0);b.addColorStop(0,"#4d2c11a1"),b.addColorStop(.58,"#4d2c1110"),b.addColorStop(1,"#fffaf900"),M.fillStyle=b,M.fillRect(0,0,768,736)});return R.anisotropy=8,new ue({map:R})})),h=.33,u=.316,m=new de(h,u,40,1);m.rotateX(-Math.PI/2);let d=l[0].map((T,w)=>{let E=new Zt(m,T);return E.position.set((w-.5)*h,.044,0),r.add(E),E}),_=m.clone(),y=_.clone();y.setIndex([..._.index.array].reverse());for(let T=0;T<y.attributes.uv.count;T++)y.attributes.uv.setX(T,1-y.attributes.uv.getX(T));let p=[_,y].map(T=>{let w=new Zt(T,l[0][0]);return w.visible=!1,w.frustumCulled=!1,r.add(w),w}),f=0,S=0;function x(T){S=oe.clamp(S+T,0,l.length-1)}function v(T,w,E){if(r.visible=T,!T)return;f=E?S:f+oe.clamp(S-f,-w*1.68,w*1.68);let R=Math.floor(f),M=Math.ceil(f),b=f-R;d[0].material=l[R][0],d[1].material=l[M][1],p[0].material=l[R][1],p[1].material=l[M][0];for(let I of p)I.visible=R!==M;if(R===M)return;let D=Math.PI*oe.smoothstep(b,0,1),V=0,N=.045;for(let I=0;I<=40;I++){if(I){let P=D+.64*Math.sin(D)*(.5-(I-.5)/40);V+=Math.cos(P)*h/40,N+=Math.sin(P)*h/40}for(let P of p){let B=P.geometry.attributes.position;for(let J of[I,I+41])B.setX(J,V),B.setY(J,N);B.needsUpdate=!0}}}return{get title(){return a[S]},get note(){return c[S]},change:x,update:v,get turning(){return S!==f},get page(){return S+1},length:l.length}}function du(i,t,e){let n=t.frame(e,3),s=new se,r=Ve();s.position.set(n.x,n.y,n.z),s.rotation.y=n.yaw,i.add(s);let o=new se;o.position.set(2.098,1.169,-5.3),o.rotation.y=-Math.PI/2,s.add(o);let a=(H,et=.3,lt=0)=>new Kt({color:H,roughness:et,metalness:lt,envMapIntensity:1.28}),c=new En(16769713,.91,1.64,2);c.position.set(-.39,.63,.23),o.add(c);let l=a(12093260,.21,.75),h=a(16773835,.53),u=a(15591893,.21),m=r.texture("wood","#77351c"),d=r.texture("linen","#efe2c6"),_=a(1271141,.15),y=a(9777673,.114),p=a(11669264,.14);function f(H,et,lt,xt,vt){let K=new Zt(et,H);return K.position.set(lt,xt,vt),o.add(K),K.castShadow=K.receiveShadow=!0,K}let S=(H,et,lt,xt,vt)=>f(H,new Ti(et.map(([K,it])=>new Et(K,it)),72),lt,xt,vt),x=(H,et,lt,xt,vt,K)=>{let it=f(H,new Ei(et,lt,10,72),xt,vt,K);it.rotation.x=Math.PI/2},v=(H,et,lt)=>f(H,new si(new Hn(et.map(xt=>new O(...xt))),35,lt,10),0,0,0);r.soft(o,m,0,.011,0,.645,.023,.43),r.box(o,d,0,.024,0,.592,.002,.378);for(let H of[-1,1])r.soft(o,m,0,.022,H*.208,.64,.021,.014),r.soft(o,m,H*.315,.022,0,.014,.021,.421);let T=.123,w=-.029;function E(H,et,lt){S(u,[[0,0],[.052,0],[lt*.85,.01],[lt,.023],[lt,.026],[lt*.91,.025],[lt*.72,.011],[.04,.008],[0,.008]],H,.025,et),x(l,lt-.002,.0013,H,.051,et),x(_,lt-.01,.001,H,.049,et)}E(T,w,.106),S(_,[[0,0],[.036,0],[.036,.006],[.041,.009],[.049,.013],[.056,.023],[.063,.044],[.066,.082],[.067,.088],[.066,.09],[.062,.09],[.061,.086],[.058,.046],[.047,.022],[0,.02]],T,.034,w),x(l,.065,.0016,T,.123,w),v(_,[[T+.061,.105,w],[T+.096,.106,w],[T+.104,.089,w],[T+.086,.063,w],[T+.056,.057,w]],.0067);let R=r.canvas(512,512,H=>{let et=H.createRadialGradient(253,255,106,256,256,256);et.addColorStop(0,"#b05d29"),et.addColorStop(.76,"#cf8843"),et.addColorStop(.91,"#f1bb7c"),et.addColorStop(.98,"#9c4821"),et.addColorStop(1,"#fff0c5"),H.fillStyle=et,H.fillRect(0,0,512,512),H.translate(256,256),H.rotate(-.38),H.fillStyle="#fff6e1";for(let lt of[-1,1]){H.save(),H.scale(lt,1);for(let xt=0;xt<13;xt++){let vt=91-17*xt,K=144*Math.sqrt(1-((xt-4)/9.4)**2);H.beginPath(),H.moveTo(0,vt+24),H.bezierCurveTo(.12*K,vt-14,K,vt+9,K,vt-58),H.bezierCurveTo(K*1.01,vt+13,.49*K,vt+4,0,vt+31),H.fill()}H.beginPath(),H.moveTo(0,-117),H.bezierCurveTo(51,-181,72,-121,0,-67),H.fill(),H.restore()}H.beginPath(),H.moveTo(0,-96),H.quadraticCurveTo(-15,140,11,164),H.quadraticCurveTo(3,134,0,-96),H.fill();for(let lt=0;lt<21e3;lt++){let xt=r.rand()*6.28,vt=250*Math.sqrt(r.rand());H.fillStyle=lt%2?"#8337171a":"#fff0ad3b",H.fillRect(vt*Math.cos(xt),vt*Math.sin(xt),1+r.rand()*2,1+r.rand())}}),M=f(new Kt({map:R,roughness:.26}),new Ks(.062,72),T,.117,w);M.rotation.x=-Math.PI/2;let b=-.133,D=-.021;E(b,D,.121),S(y,[[0,0],[.074,.001],[.074,.004],[0,.004]],b,.034,D);let V=a(16759640,.25);S(V,[[0,0],[.057,0],[.058,.003],[.046,.081],[.044,.085],[0,.086]],b,.038,D),S(y,[[.047,0],[.046,.007],[.044,.009],[0,.009]],b,.115,D);let N=[];for(let H=0;H<=64;H++){let et=H/64,lt=et*6.9*Math.PI,xt=.027*(1-et);N.push(new O(b+xt*Math.cos(lt),.132+.046*et,D+xt*Math.sin(lt)))}f(h,new si(new Hn(N),96,.0105,12),0,0,0),f(p,new vn(.019,36,24),b,.185,D);for(let H=0;H<9;H++){let et=H*Math.PI*2/9,lt=[];for(let xt=0;xt<8;xt++){let vt=xt/7,K=et+1.6*vt,it=.027*(1-vt*.91);lt.push([b+it*Math.cos(K),.133+vt*.034,D+it*Math.sin(K)])}v(h,lt,.0084)}for(let H=0;H<135;H++){let et=r.rand()*Math.PI*2,lt=.002+r.rand()*.0027;r.leaf(o,H%2?"#c28132":"#8c4a21",b+(.076+r.rand()*.016)*Math.cos(et),.043,D+(.076+r.rand()*.016)*Math.sin(et),lt,lt*.68,lt*1.47,et)}v(a(5452050),[[b,.195,D],[b+.01,.22,D],[b+.021,.23,D-.018]],.0015);let I=a(11710361,.24,.63),P=S(I,[[0,0],[.009,.001],[.014,.003],[.018,.006],[.019,.009],[.0186,.0096],[.0175,.0086],[.013,.004],[.008,.002],[0,.001]],-.074,.026,.141);P.scale.x=1.6;for(let H of[-.075,.07])r.leaf(o,I,H+.042,.034,.141,.017,.006,.017);r.soft(o,I,.041,.033,.141,.187,.007,.014),r.soft(o,I,.12,.033,.141,.047,.008,.021);let B=r.canvas(128,128,H=>{let et=H.createRadialGradient(64,64,0,64,64,64);et.addColorStop(0,"#25180fed"),et.addColorStop(.58,"#25180fbc"),et.addColorStop(1,"#25180f00"),H.fillStyle=et,H.fillRect(0,0,128,128)});for(let[H,et,lt]of[[T,w,.236],[b,D,.271]]){let xt=f(new ue({map:B,transparent:!0,depthWrite:!1}),new de(lt,lt),H,.026,et);xt.rotation.x=-Math.PI/2,xt.castShadow=!1}let J=-.356;S(_,[[.025,0],[.04,.037],[.04,.068],[.018,.115],[.019,.139],[.015,.139]],J,0,-.29);for(let H=0;H<6;H++){let et=J+Math.sin(H*2.3)*.093,lt=.276+H*.026;v(a(6574884),[[J,.104,-.29],[J,.16,-.29],[et,lt,-.285]],.0016);for(let xt=0;xt<3;xt++)r.leaf(o,xt===1?"#537c26":"#304b27",et+.021*(xt-1),lt+xt*.014,-.285,.025,.066,.01,H*.92,(1-xt)*.84)}let W=new ue({map:r.canvas(512,638,H=>{H.fillStyle="#dfc697",H.fillRect(0,0,512,638),H.textAlign="center",H.fillStyle="#5c351a",H.font="42px serif",H.fillText("\u5C3E\u9053\u73C8\u7432",256,100),H.fillRect(55,147,402,3),H.font="italic 34px serif",H.fillText("Coffee & Pudding",256,229),H.font="bold 52px serif",H.fillText("\u81EA\u5BB6\u88FD\u30D7\u30EA\u30F3",256,354),H.font="30px serif",H.fillText("\u307B\u308D\u82E6\u3044\u30AB\u30E9\u30E1\u30EB\u3068",256,442),H.fillText("\u5B63\u7BC0\u306E\u679C\u5B9F",256,493),H.fillRect(55,548,402,2)})});r.box(o,W,.265,.122,-.302,.193,.244,.009,-.22),r.finish();let tt=new Ce({transparent:!0,depthWrite:!1,side:ge,uniforms:{t:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float t;void main(){
 float h=q.y, u=q.x-.5;float w=t*1.3-h*5.;
 float x=u+.087*sin(w)+.024*sin(w*3.+t);
 float d=smoothstep(0.,.12,h)*(1.-smoothstep(.2,1.,h));
 float s=exp(-250.*x*x)+.62*exp(-196.*pow(abs(u-.14*cos(w*1.6)),2.));
 gl_FragColor=vec4(1.,.94,.82,.147*d*s);
 }`}),at=f(tt,new de(.165,.232,1,1),T,.234,w);return at.castShadow=!1,(H,et)=>{s.visible=Math.abs(H-e)<14,tt.uniforms.t.value=et*.001}}function pu(i,t,e){let n=new Ue(768,432,{type:i.extensions.has("EXT_color_buffer_float")?Rn:We}),s=new Te;s.layers.set(5);let r=new O,o=new on,a=new ie,c=new ie,l={wetImage:{value:n.texture},wetProjection:{value:new Qt},wetness:{value:0}},h=-1/0;function u(y){if(y.userData.pavement)return;y.userData.pavement=!0;let p=y.onBeforeCompile,f=y.customProgramCacheKey();y.customProgramCacheKey=()=>f+"-wet",y.onBeforeCompile=(S,x)=>{p.call(y,S,x),Object.assign(S.uniforms,l),S.vertexShader=`varying vec3 wetPosition;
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
         #include <opaque_fragment>`)}}function m(y){y.isMesh&&!y.material.userData?.pavement&&y.layers.enable(5)}function d(y){for(let p of y)p.traverse(m)}function _(y,p,f,S){if(l.wetness.value=f,!f||!S&&y-h<30)return;h=y,s.position.copy(e.position),s.position.y=p*2-e.position.y,e.getWorldDirection(r),r.y*=-1,s.up.set(0,-1,0),s.lookAt(r.add(s.position)),s.updateMatrixWorld(),s.projectionMatrix.copy(e.projectionMatrix),o.normal.set(0,1,0),o.constant=-p+.045,o.applyMatrix4(s.matrixWorldInverse),a.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let x=s.projectionMatrix.elements;c.set((Math.sign(a.x)+x[8])/x[0],(Math.sign(a.y)+x[9])/x[5],-1,(1+x[10])/x[14]),a.multiplyScalar(2/a.dot(c)),x[2]=a.x,x[6]=a.y,x[10]=a.z+1,x[14]=a.w,l.wetProjection.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let v=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(n),i.render(t,s),i.setRenderTarget(null),i.shadowMap.needsUpdate=v}return{coat:u,register:d,render:_}}function mu(i,t){let e=Ve(),n=new se;i.add(n);let s={value:0};function r(y,p){let f=e.canvas(256,384,x=>{let v=x.createLinearGradient(0,0,0,384);v.addColorStop(0,p),v.addColorStop(.28,y),v.addColorStop(.54,"#fff0c5"),v.addColorStop(.82,y),v.addColorStop(1,p),x.fillStyle=v,x.fillRect(0,0,256,384);for(let T=0;T<4e3;T++)x.fillStyle=e.rand()>.5?"#ffffff26":"#540f0e0c",x.fillRect(e.rand()*256,e.rand()*384,1+e.rand()*4,.6+e.rand()*4);x.fillStyle="#451c1366";for(let T=0;T<32;T++)x.fillRect(0,12*T,256,1.9);x.strokeStyle=p,x.lineWidth=4;for(let T=-1;T<=4;T++)for(let w=0;w<3;w++)for(let E=0;E<4;E++)x.beginPath(),x.arc(T*64+w%2*32,304+w*21,8+8*E,Math.PI,Math.PI*2),x.stroke()});return new Kt({color:15241552,map:f,emissiveMap:f,emissive:p==="#682018"?16737585:16759399,emissiveIntensity:2.72,roughness:.79})}let o=r("#f5c98a","#914a1e"),a=r("#f66d38","#682018"),c=new Kt({side:ge,color:10432547,roughness:.65});c.onBeforeCompile=y=>{y.uniforms.windTime=s,y.vertexShader=`uniform float windTime;
`+y.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float tail=1.-uv.y;
     float beat=windTime*2.1+instanceMatrix[3].z*.79;
     transformed.x+=tail*.044*sin(beat);
     transformed.z+=tail*.046*sin(beat-3.*tail);
     `)};let l="#2c2120",h="#dcac6c",u="#342c29",m=[];for(let y=0;y<=28;y++){let p=y/28,f=.083+.115*Math.pow(Math.sin(p*Math.PI),.57)+.003*(y%2);m.push(new Et(f,(p-.5)*.48))}let d=new Ti(m,24),_=[];for(let y=0;y<20;y++){let p=t.streetStart+13.8+12*y,f=t.frame(p,3),S=new se;n.add(S),S.position.set(f.x,f.y,f.z),S.rotation.y=f.yaw;let x=new Ee,v=[[],[]],T=[],w=E=>4.418+.069*E*E;for(let E=-4;E<=4;E++){let R=E*.708,M=w(R)-.414-.073*Math.cos(E*2.16+y),b=(E+y)%3===0?1:0;e.tube(S,u,0,(w(R)+M)/2,R,.008,w(R)-M,.008),e.tube(S,l,0,M+.245,R,.174,.058,.174),e.tube(S,l,0,M-.244,R,.161,.051,.161),e.tube(S,h,0,M-.272,R,.127,.021,.127),x.position.set(0,M,R),x.updateMatrix(),v[b].push(x.matrix.clone()),x.position.y=M-.39,x.rotation.y=1.16+.33*Math.cos(E),x.updateMatrix(),T.push(x.matrix.clone()),E!==4&&e.box(S,u,0,.5*(w(R)+w(R+.708)),R+.354,.727,.017,.014,-Math.PI/2,Math.atan2(w(R+.708)-w(R),.708))}for(let[E,R,M]of[[d,a,v[0]],[d,o,v[1]],[new de(.073,.232,1,5),c,T]]){let b=new _n(E,R,M.length);M.forEach((D,V)=>b.setMatrixAt(V,D)),S.add(b)}e.finish(),_.push({g:S,distance:p})}return(y,p,f)=>{s.value=y/1e3,n.visible=f;for(let{g:S,distance:x}of _)S.visible=Math.abs(p-x)<76}}async function gu(){async function i(n,s){let r=new Image;return r.src=n,await r.decode(),Array.from({length:4},(o,a)=>{let c=new me(r);return c.colorSpace=he,c.anisotropy=8,c.repeat.set(.489,.489),c.offset.set(a%2*.5+.005,a<2?.505:.005),c.needsUpdate=!0,new Kt({map:c,emissiveMap:c,emissive:16770766,emissiveIntensity:s?1.25:a%2===0?.41:.04,roughness:.68})})}let[t,e]=await Promise.all([i(window.stock,!0),i(window.windows,!1)]);return{stock:t,windows:e}}function xu(i,t,e,n){let s=Ve(),{box:r,tube:o,texture:a,leaf:c,soft:l}=s,h=a("wood","#6a3824"),u=a("wood","#cc905a"),m="#283332",d=new Kt({color:13032677,roughness:.22}),_=new Kt({color:13596208,roughness:.19}),y=a("linen","#f9deb1"),p=new Kt({color:10976075,metalness:.68,roughness:.26}),f=new Kt({color:16760952,emissive:16752973,emissiveIntensity:5}),S=new Kt({color:16760178,emissive:16767114,emissiveIntensity:2.1}),x=["#853321","#244552","#435549","#d9bf94","#86582a","#b3966c","#34333e"],v=s.glazing("#9ba4a0",.104),T=[];function w(N,I){let P=t.frame(N,3),B=new se;return B.position.set(P.x,P.y,P.z),B.rotation.y=P.yaw+(I>0?Math.PI:0),i.add(B),T.push({g:B,distance:N}),B}function E(N,I,P,B,J=3.24){o(N,m,I,(P+J)/2,B,.013,J-P,.013),o(N,p,I,P+.16,B,.067,.17,.067),c(N,f,I,P-.026,B,.224,.225,.224);for(let W=0;W<6;W++)o(N,W===5?S:m,I,P+.14-.022*W,B,.116+.058*W,.027,.116+.058*W)}function R(N,I,P,B,J,W=0){for(let tt=0;tt<J;tt++){let H=.225+s.rand()*.131,et=I+Math.cos(W)*.117*tt,lt=B-Math.sin(W)*.117*tt,xt=x[Math.floor(s.rand()*x.length)];for(let vt=-1;vt<=1;vt++){let K=H+(vt===0?0:s.rand()*.064-.032),it=.117/3;r(N,vt===0?xt:x[Math.floor(s.rand()*x.length)],et+vt*it*Math.cos(W),P+K/2,lt-vt*it*Math.sin(W),it-.002,K,.213+s.rand()*.019,W)}for(let vt of[.057,H-.043])r(N,p,et+.111*Math.sin(W),P+vt,lt+.111*Math.cos(W),.117-.024,.011,.006,W)}}function M(N,I,P,B,J){if(J===1){R(N,I-.58,P,B,11);return}for(let W=-3;W<=3;W++){let tt=I+.175*W;if(J===3)o(N,_,tt,P+.116,B,.134,.231,.134),o(N,p,tt,P+.261,B,.055,.071,.055),o(N,y,tt,P+.106,B,.136,.082,.136);else if(J===2){let at=1+Math.floor(s.rand()*4);for(let H=0;H<at;H++){let et=P+.04+H*.054;c(N,d,tt,et,B,.162,.091,.162),o(N,m,tt,et+.024,B,.15,.009,.15)}}else o(N,W%2?d:u,tt,P+.078,B,.149,.155,.149),o(N,p,tt,P+.165,B,.159,.036,.159),o(N,y,tt,P+.069,B,.15,.062,.15)}}function b(N){let I=a("floor","#d5a277");e.coat(I),r(N,I,0,-.098,-7.56,6,.2,8.04),r(N,h,0,3.45,-7.57,6,.32,8.13);for(let B=-4;B<=4;B++)r(N,u,B*.657,3.246,-7.47,.081,.13,7.73);r(N,h,0,1.65,-11.47,6,3.34,.2);for(let B of[-1,1]){r(N,e.stock[1],B*1.42,1.59,-11.26,2.81,3.18,.15),r(N,h,B*2.904,1.68,-7.6,.19,3.44,7.6);for(let J=0;J<3;J++)r(N,e.stock[1],B*2.74,1.51,-5.12-J*2.46,2.47,2.94,.142,-B*Math.PI/2),r(N,u,B*2.586,1.54,-3.94-J*2.46,.35,3.12,.107);for(let J=0;J<7;J++)r(N,h,B*2.579,.23+J*.414,-7.61,.414,.048,7.6),J%2===0&&R(N,B*2.56,.256+J*.414,-8.22-B*1.39,24,-B*Math.PI/2);r(N,h,B*1.947,1.52,-3.923,1.91,3.04,.153),r(N,e.stock[1],B*1.947,1.47,-3.812,1.75,2.69,.114),r(N,v,B*1.947,1.51,-3.723,1.79,2.85,.046),r(N,p,B,1.49,-3.85,.058,2.97,.218);for(let J=0;J<3;J++)E(N,B*1.64,2.59,-5-J*2.76)}r(N,u,0,1.232,-11.03,5.48,.08,.56),R(N,-2.51,1.28,-10.943,44);for(let B=0;B<3;B++){let J=[-1.17,.38,1.27][B];E(N,J,2.26,-7.44),r(N,h,J,.435,-7.51,.16,.87,.62)}l(N,u,0,.918,-7.51,2.74,.12,1.225);let P=["\u5CF6\u3092\u6E21\u308B","\u702C\u6238\u5185\u7D00\u884C","\u5742\u3068\u6D77","\u5C3E\u9053\u6563\u6B69"];for(let B=-4;B<=4;B++)for(let J of[-1,1]){if(J===1&&Math.abs(B)<2)continue;let W=1+Math.floor(s.rand()*6),tt=-7.48+J*.286,at=B*.282;for(let H=0;H<W;H++){let et=1+H*.055,lt=(s.rand()-.5)*.17;r(N,"#ecdbbc",at,et,tt,.244,.044,.349,lt),r(N,x[(B+4+H)%7],at,et+.026,tt,.25,.009,.358,lt)}J===1&&B%2===0&&r(N,s.sign(P[(B/2+2)%4],"#362a22","#ecd8b3"),at,1.012+W*.055,tt+.125,.244,.078,.012)}for(let B=0;B<2;B++)s.pot(N,B?2:-2,0,B?-10.2:-4.74,1.53);r(N,s.sign("\u3057\u307E\u306A\u307F\u6587\u5EAB","#f3d8aa","#243738"),0,2.52,-11.04,1.87,.456,.086)}for(let N=0;N<41;N++){let I=t.streetStart+N*6+3;for(let P of[-1,1]){let B=w(I,P);if(P<0&&I===n){b(B),s.finish();continue}if(P<0&&N===3||(N*3+P)%8===2)continue;let J=(N*3+(P===1?2:0))%8,W=[0,1,3,2,0,3,2,0][J];r(B,e.stock[W],0,1.51,-6.93,5.92,3.06,.08),r(B,h,0,3.114,-5.45,6,.14,3.2),r(B,h,0,-.05,-5.45,6,.12,3.2);for(let tt of[-1,1])r(B,h,tt*2.954,1.48,-5.45,.1,3.087,3.2),E(B,tt*1.29,2.25,-4.77,3.12),r(B,u,tt*1.742,.617,-4.568,1.779,.091,.61),r(B,h,tt*1.742,.31,-4.568,1.734,.592,.56),M(B,tt*1.742,.664,-4.57,W),r(B,u,tt*1.742,1.36,-4.64,1.779,.048,.44),M(B,tt*1.742,1.389,-4.68,(W+2)%4),r(B,S,tt*1.742,1.324,-4.46,1.69,.019,.024);s.finish()}}let D=[0,1,2,3].map(()=>new En(16756319,0,6,1.75));i.add(...D);let V=t.frame(n,3);return(N,I,P)=>{for(let{g:B,distance:J}of T)B.visible=Math.abs(N-J)<62;for(let[B,J]of D.entries()){let W=Math.floor((N-t.streetStart)/6)+(B-1),tt=t.streetStart+6*W+3,at=1-oe.smoothstep(Math.abs(tt-N),4,9);J.intensity=W<0||W>=41?0:(I?10:5.4)*at;let H=t.frame(tt,3),et=W%2===0?2.62:-2.62;if(J.position.set(H.x+et*H.sin,H.y+2.33,H.z+et*H.cos),P){let lt=-(B>1?9.38:5.6),xt=B%2?1.46:-1.46;J.position.set(V.x+xt*V.cos+lt*V.sin,V.y+2.57,V.z-xt*V.sin+lt*V.cos),J.intensity=5.34}}}}var Re={x:587,z:1280,yaw:.414},Sa=Math.cos(Re.yaw),ba=Math.sin(Re.yaw);function wa(i,t){return{x:(i-Re.x)*Sa-(t-Re.z)*ba,z:(i-Re.x)*ba+(t-Re.z)*Sa}}function Ta(i,t){return{x:Re.x+i*Sa+t*ba,z:Re.z-i*ba+t*Sa}}var Yn=i=>4.11-Math.min(1,Math.max(0,(i-14)/71))*1.54,_s=[];for(let i of[-1,1]){_s.push([i*2.81,-23.55,.96,.99]),_s.push([i*8.62,-6.2,.43,.43]);for(let t of[23,37,51,65,79])_s.push([i*6.55,t,1.56,2.7]);for(let t of[15,32,49,66])_s.push([t*i,99,2.3,1.38]);for(let t of[117,134,151])_s.push([i*4.25,t,.72,.72])}function Gg(i,t){return(Math.abs(i)<3.44&&t>=-27.56&&t<-12||i>-28&&i<30&&t>-14.6&&t<=13.45||Math.abs(i)<9.6&&t>10&&t<96||Math.abs(i)<76&&t>90&&t<107.5||Math.abs(i)<4.91&&t>104&&t<162)&&!_s.some(([n,s,r,o])=>Math.abs(i-n)<r&&Math.abs(t-s)<o)}function gr(i){return i.streetStart+9}function il(i,t,e){let n=gr(i),s=i.frame(n,3);return{x:s.x+t*s.cos-e*s.sin,z:s.z-t*s.sin-e*s.cos,height:s.y,s:n,yaw:s.yaw,book:!0}}function _u(i,t,e,n,s){let r=wa(n,s);if(Gg(r.x,r.z))return{s:Math.max(0,r.x*(1-Math.min(1,Math.abs(r.z)/15))),height:Yn(r.z),port:r.z>12,plaza:!0,station:r.z<-14.7};if(r.z<-12&&Math.abs(r.x)<30)return null;if(Math.abs(n-954)<32&&Math.abs(s-594)<32){let S=Hg(i,n,s);if(S)return S}function o(S,x){let v=i.frame(S,x),T=n-v.x,w=s-v.z;return{a:T*v.cos-w*v.sin,b:T*v.sin+w*v.cos,y:v.y}}let a=o(i.end,8);if(a.a>=-.6&&a.a<22.64&&Math.abs(a.b)<16.32)return a.a>4.36&&a.a<5.6&&Math.abs(a.b)>1.65||a.a>2.4&&a.a<10&&Math.abs(a.b)>10.5||a.a>12.35&&a.a<13.66&&Math.abs(a.b)>2.39&&Math.abs(a.b)<13.4?null:{height:a.y,s:i.end+Math.max(0,a.a),gallery:a.a>5};let c=o(gr(i),3),l=Math.abs(c.a),h=-c.b;if(h>1.85&&h<10.52&&l<(h<4.33?.74:2.066))return h>6.56&&h<8.44&&l<1.622?null:{height:c.y,s:gr(i),book:h>3.64};let u=o(e,3);if(Math.abs(u.a)<1.06&&u.b>=-8.7&&u.b<-1.5)return{height:u.y,s:e,room:-u.b};let{p:m,d}=t.nearest(n,s);if(!m||d>7)return null;let _=o(m.s,1),y=Math.max(0,Math.min(i.end,m.s+_.a)),p=o(y,1),f=y<i.streetStart?3.43:y<i.streetEnd?2.2:i.width(y)-.48;return Math.abs(p.b)>f||Math.abs(p.a)>1.15||y<.1&&p.a<-.2?null:{height:p.y,s:y,room:0}}function vu(i,t,e,n,s){let r=Math.ceil(Math.hypot(e,n)/.095);for(let o=0;o<r;o++){let a=t.x+e/r,c=t.z+n/r;for(let[l,h]of[[a,c],[a,t.z],[t.x,c]]){let u=s(l,h);if(!(!u||Math.abs(u.height-t.height)>.47)){Object.assign(t,u,{x:l,z:h,port:!!u.port,book:!!u.book,spiral:!!u.spiral,station:!!u.station,gallery:!!u.gallery}),i.s=u.s,i.room=u.room||0;break}}}}var vs={radius:8.5,centre:13.25,angle:Math.PI*1.68,drop:8.02,count:64};function yu(i,t){let{radius:e,centre:n,angle:s,drop:r}=vs,o=i.frame(i.marks.\u5C55\u671B\u53F0,3),a=t*s,c=Math.sin(a)*e,l=n-Math.cos(a)*e;return{x:o.x+c*o.cos+l*o.sin,z:o.z-c*o.sin+l*o.cos,height:o.y-r*t,yaw:o.yaw-a-Math.PI/2,s:o.s,spiral:!0}}function Hg(i,t,e){let n=i.frame(i.marks.\u5C55\u671B\u53F0,3),s=(t-n.x)*n.cos-(e-n.z)*n.sin,r=(t-n.x)*n.sin+(e-n.z)*n.cos;if(Math.abs(s)<1.35&&r>1&&r<5.5&&(s<=0||r<vs.centre-vs.radius-.88))return{height:n.y,s:n.s,spiral:!0};let{radius:o,centre:a,angle:c,drop:l}=vs,h=Math.atan2(s,a-r),u=(h<0?h+Math.PI*2:h)/c;return u>1||Math.abs(Math.hypot(s,r-a)-o)>1.04?null:{height:n.y-u*l,s:n.s,spiral:!0}}function Mu(i){let t=new Map;for(let n=0;n<=i.end;n+=1.6){let s=i.point(n);s.s=n;let r=s.x>>5,o=s.z>>5;for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++){let l=a+128*c;t.has(l)||t.set(l,[]),t.get(l).push(s)}}function e(n,s){let r=1e6,o,a=t.get((n>>5)+128*(s>>5));if(a)for(let c of a){let l=(n-c.x)**2+(s-c.z)**2;l<r&&(r=l,o=c)}return{d:Math.sqrt(r),p:o}}return e}function Su(i){let t,e=!1,n,s,r,o,a,c,l=!1,h,u=0,m=0,d=0;function _(){n=new AudioContext,s=n.createGain(),s.gain.value=.32,s.connect(n.destination);let S=n.createBuffer(2,4*n.sampleRate,n.sampleRate);for(let v=0;v<2;v++){let T=S.getChannelData(v);for(let w=0;w<T.length;w++)T[w]=Math.random()*2-1}function x(v,T){let w=n.createBufferSource(),E=n.createBiquadFilter(),R=n.createGain();return w.buffer=S,w.loop=!0,E.type="bandpass",E.frequency.value=v,E.Q.value=T,R.gain.value=0,w.connect(E).connect(R).connect(s),w.start(0,Math.random()*3),R.gain}r=x(380,.71),o=x(1170,.64),a=x(94,1.87),c=x(514,1.15),t=x(2830,.52)}function y(S,x,v,T,w,E){let R=n.createOscillator(),M=n.createGain(),b=n.createStereoPanner();b.pan.value=E,R.frequency.setValueAtTime(x,S),R.frequency.exponentialRampToValueAtTime(v,S+T),M.gain.setValueAtTime(1e-4,S),M.gain.exponentialRampToValueAtTime(w,S+.016),M.gain.exponentialRampToValueAtTime(1e-4,S+T),R.connect(M).connect(b).connect(s),R.start(S),R.stop(S+T+.01)}i.hidden=!window.AudioContext,i.onclick=async()=>{n||_(),l=!l,l?await n.resume():await n.suspend(),h=null,i.setAttribute("aria-pressed",l),i.textContent=l?"\u97F3\u3092\u5207\u308B":"\u74B0\u5883\u97F3"},document.addEventListener("visibilitychange",()=>{l&&(document.hidden?n.suspend():n.resume())}),addEventListener("pagehide",()=>n?.close(),{once:!0});function p(S){if(!l||n.state!=="running")return;let x=n.currentTime;if(S==="page")t.cancelScheduledValues(x),t.setValueAtTime(1e-4,x),t.linearRampToValueAtTime(.091,x+.066),t.exponentialRampToValueAtTime(.02,x+.156),t.linearRampToValueAtTime(.059,x+.238),t.exponentialRampToValueAtTime(1e-4,x+.42);else if(S==="cup")y(x+.68,1812,1806,.21,.026,.28),y(x+.702,3279,3275,.18,.014,.27);else if(S==="bell")for(let[v,T]of[1174,1760,2348,3520].entries())y(x+.03*v,T,T*.998,.94-v*.146,.025/(1+v),-.5),y(x+.16+v*.022,T*.8,T*.799,.67-v*.12,.015/(1+v),-.4)}function f(S,x,v,T,w,E,R){if(R&&!e&&p("bell"),e=R,!l||n.state!=="running")return;let M=n.currentTime,b=T?1:v<180?.34:.06,D=.68+.15*Math.sin(M*.59)+.09*Math.sin(M*1.31);if(r.setTargetAtTime(w?.029:E?.37:.235*D,M,.36),o.setTargetAtTime((w?.03:b)*(.24+.111*Math.sin(M*1.27)+.051*Math.sin(M*2.9)),M,.18),a.setTargetAtTime(w?.035:.36*b,M,.52),h&&!E){let V=Math.hypot(S-h.x,x-h.z);V<1.15&&(d+=V),d>.73&&M-u>.26&&(c.cancelScheduledValues(M),c.setValueAtTime(.01,M),c.linearRampToValueAtTime(w?.15:.28,M+.016),c.exponentialRampToValueAtTime(1e-4,M+.16),y(M,T?169:115,68,.12,.079,Math.sin(M*3)*.24),u=M,d=0)}if(h={x:S,z:x},M>m&&!w){m=M+6+Math.random()*11;let V=Math.random()*1.6-.8;if(T)y(M,870,641,.57,.023,V),y(M+.38,972,716,.44,.016,V);else if(v>510)for(let N=0;N<3;N++)y(M+N*.155,2410+N*118,1870+N*260,.132,.021,V)}}return{update:f,action:p}}function bu(i,t){let e=new se,n=Ve(),s=t.frame(t.marks.\u5C55\u671B\u53F0,3);e.position.set(s.x,s.y,s.z),e.rotation.y=s.yaw,i.add(e);let r=n.texture("cement","#ded6c7"),o="#d8dad6",{radius:a,centre:c,angle:l,drop:h,count:u}=vs,m=(...d)=>n.box(e,...d);m(r,0,-.27,3.32,3.58,.52,3.18);for(let d=0;d<u;d++){let _=(d+.5)/u,y=_*l,p=Math.sin(y),f=-Math.cos(y),S=-h*d/u,x=(v,T,w,E,R,M=0)=>m(v,p*(a+M),S+T,c+f*(a+M),w,E,R,-y);if(x(r,-.28,.91,.56,2.83),x(r,.185,.84,1.47,.225,-1.31),x(o,1,.79,.092,.3,-1.31),d>1)for(let v=0;v<5;v++){let T=y+(v-2)*l/u/5;m(o,Math.sin(T)*(a+1.33),S+.52,c-Math.cos(T)*(a+1.33),.034,1.11,.053,-T)}if(d>1&&x(o,1.091,1.02,.069,.082,1.33),x(o,.75,.74,.063,.059,-1.15),d%9===4)for(let v of[-1,1])x(o,-6.4,.27,12.4,.27,v*.87)}for(let d of[-1,1]){m(o,d*1.68,.99,2.85,.058,.076,1.55);for(let _=0;_<10;_++)m(o,d*1.68,.5,2.31+_*.145,.031,.99,.03)}m(o,-1.67,.99,4.82,.058,.076,2.56);for(let d=0;d<18;d++)m(o,-1.67,.5,3.57+d*.145,.031,.99,.03);return m(r,-.835,-.28,5.36,1.68,.56,1.57),m(r,-.835,.185,6.03,1.68,1.47,.225),m(o,-.835,1,6.03,1.68,.092,.3),n.finish(),e}function wu(i,t){let e=new se,n=Ve();e.position.set(Re.x,4.11,Re.z),e.rotation.y=Re.yaw,i.add(e);let s=(...x)=>n.box(e,...x),r=(...x)=>n.tube(e,...x),o=n.texture("cement","#d8d5d0"),a=n.texture("plaster","#ede7d8"),c=n.texture("tile","#cebda5"),l=n.texture("wood","#b58866"),h="#828c8c",u="#eaeee9",m="#3e4546",d="#404852",_=n.glazing("#90b2bd",.27),y=n.glazing("#7797a8",.55),p=new Kt({emissive:"#fff0c9",emissiveIntensity:2.3,color:"#ffffff"}),S=((x,v=1024,T=192)=>new ue({map:n.canvas(v,T,x)}))(x=>{x.fillStyle="#bbbdb9",x.fillRect(0,0,1024,192),x.fillStyle="#105787",x.textAlign="center",x.font="bold 101px sans-serif",x.fillText("\u5C3E \u9053 \u99C5",512,133),x.font="600 49px sans-serif",x.fillText("ONOMICHI",181,120),x.fillText("STATION",827,120)});t.coat(c),s(c,0,-.225,-11,64,.43,51),s(m,0,3.97,-35,57,8,.31),s(m,0,7,-24.7,12,4,.24);for(let x=-8;x<9;x++)s(h,x*.57,7,-24.49,.054,3.41,.17),s(u,x*.57,2,-34.57,.081,3.21,.17);for(let x of[1.35,2.15,2.71])s(p,0,x,-34.63,10,.055,.09);for(let x of[-1,1])s(m,x*2.81,1.26,-23.55,.93,2.5,.84),s(n.sign(x===1?"\u304D\u3063\u3077":"\u3054\u6848\u5185"),x*2.81,2.33,-23.1,1.34,.31,.05),s(p,x*2.81,1.67,-23.1,.69,.63,.09),s(h,x*2.81,1.06,-22.99,.92,.21,.38),s(a,x*3.71,2.11,-25.45,.22,4.22,10.28);s(u,0,4.3,-27,57,.41,19),s(a,0,7,-30,57,5,10.5),s(d,0,9.62,-26.6,58,.29,21.4);for(let x of[-1,1]){s(o,x*28.4,4.3,-25,.32,8.6,20),s(a,x*17.4,6.81,-21.2,22.2,4.58,9),s(y,x*17.25,6.7,-16.56,22,3,.16),s(o,x*17.46,4.5,-25,22,1.27,19),s(c,x*17,2.34,-26.5,23,.26,.25);for(let T=0;T<=14;T++){let w=x*(5.77+1.53*T);s(u,w,6.54,-16.37,.105,3.64,.17),s(h,w,5.66,-15.88,.049,1.18,.049),s(m,w,5.16,-15.88,1.54,.075,.44)}for(let T=0;T<4;T++)s(h,x*17.3,5.46+.19*T,-15.85,23,.044,.044);for(let T=0;T<4;T++){let w=x*(7.52+T*5.89);s(o,w-x*2.96,2.05,-16,.64,4.1,1);for(let E=0;E<19;E++)s(u,w-x*2.96,.16+E*.194,-15.474,.638,.017,.044);s(_,w,1.96,-16.42,5.36,3.84,.042);for(let E of[.22,2.48,3.24,3.8])s(h,w,E,-16.31,5.53,.105,.13);for(let E of[-1.34,0,1.34])s(h,w+E,2,-16.31,.057,3.84,.14);if(s(x>0?l:u,w,2.92,-16.34,5.22,.56,.038),x<0)for(let[E,R]of["#dd6527","#168365","#a53119"].entries())s(R,w,2.78+E*.126,-16.3,5.2,.091,.029);s(t.stock[(T+(x<0?1:0))%4],w,1.96,-19.88,5.93,3.98,.132),s(l,w,.49,-17.88,5.28,.96,.75),s(m,w,.995,-17.88,5.42,.089,.89);for(let E=-2;E<=2;E++){let R=w+E*.92;s(p,R,2.28,-17.82,.171,.283,.171),r(m,R,3.09,-17.82,.025,1.47,.025),r(m,R,2.41,-17.82,.375,.079,.375);for(let M=-1;M<=1;M++)r(M===0?"#ad7341":u,R+M*.238,1.156,-17.7,.186,.22,.186),r(m,R+M*.238,1.29,-17.7,.121,.028,.121)}s(p,w,3.84,-18.3,4.61,.06,.16)}s(o,x*4.35,1.94,-16.15,.81,3.9,1.3),s(a,x*4.35,2.01,-18.7,.31,4.02,4.27);let v=x*8.62;r("#365350",v,2.71,-6.2,.107,5.42,.107),r("#365350",v,.66,-6.2,.26,1.32,.26);for(let T of[-1,1])s("#365350",v+T*.26,4.83,-6.2,.92,.065,.074,0,T*.91),r(p,v+T*.58,5.39,-6.2,.34,.53,.34),r("#365350",v+T*.58,5.12,-6.2,.41,.071,.41),r("#365350",v+T*.58,5.69,-6.2,.55,.107,.55),r("#365350",v+T*.58,5.81,-6.2,.31,.19,.31)}for(let x=0;x<14;x++)s(d,0,4.38+.146*x,-13.49-.314*x,58,.127,.38),s(m,0,4.44+.146*x,-13.44-.314*x,58,.038,.074);for(let x=-113;x<=113;x++)s("#555c61",x*.255,5.38,-15.52,4.72,.09,.076,Math.PI/2,.435);s(h,0,4.31,-13.42,58,.22,.28),s(u,0,4.14,-15.6,58,.14,4.73),s(o,0,3.73,-15.96,8.3,1.19,.45),s(S,0,3.59,-15.711,6.49,1.19,.052),s(n.glazing("#78979b",.81),0,7.86,-16,5.2,.12,12.3,Math.PI/2,.51);for(let x=-4;x<=4;x++)s(h,x*1.52,7.95,-16,.072,.17,5.29,Math.PI/2,.51);s(h,0,6.63,-13.71,12.48,.143,.18);for(let x=-2;x<=2;x++){let v=x*1.46;s(h,v,.48,-29.3,.33,.95,2.2),s(m,v,.96,-29.3,.35,.12,2.23),s("+#84eea5",v,.79,-28.18,.29,.09,.062)}s(n.sign("\u6539\u672D\u53E3    Tickets  /  Platforms","#edeee8","#183042"),0,2.58,-27.42,5.05,.66,.1);for(let x=0;x<=9;x++){let v=-17.2-x*1.67;s(p,0,4.04,v,7.97,.052,.125);for(let T of[-1,1])s(h,T*4.06,3.61,v,1.56,.102,.13,0,T*1.03)}for(let x=0;x<20;x++){let v=-22.1-x*.411;s(o,-8,.1+x*.163,v,2.34,.197,.46),s(u,-6,.239+x*.163,v,1.82,.064,.407),s(h,-5.13,.126+x*.081,v,.064,.237+x*.163,.408)}for(let x=0;x<7;x++){s(u,7,.16+x*.47,-24.5,5.7,.052,.84);for(let v=0;v<7;v++)s(h,4.34+v*.853,.38+x*.47,-24.54,.046,.453,.83);for(let v=0;v<34;v++)n.rand()>.28&&s([l,"#37516d","#894029",u,"#659c94"][v%5],4.53+v*.145,.33+x*.47,-24.32,.105,.3,.38)}for(let x=0;x<27;x++){s("#d8a32d",0,.014,-27+x*1.01,.37,.027,1.003);for(let v=-1;v<=1;v++)s("#ffcb43",v*.092,.031,-27+x*1.01,.036,.015,.917)}return n.finish(),e}function Eu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new fe,l=0;for(let h=0;h<i.length;++h){let u=i[h],m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[m].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let m=0;m<u;++m){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][m]);let _=Tu(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Tu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let m=0,d=h.count;m<d;m++)for(let _=0;_<e;_++){let y=h.getComponent(m,_);a.setComponent(m+u,_,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ys=Math.PI*2,Wg=[[3363427,2436147,2955800,9654840],[13014114,2634055,2105121,2442309],[10042668,2569283,3614244,3681324],[4350041,3682868,2695975,12351824],[14540245,2766918,2236451,10775607],[2631730,10191721,4927527,6845042],[5791884,2697778,2629416,14398343]],sl=new Map,Xg=new Kt({roughness:.79,vertexColors:!0,side:ge});function qg(i){let t=i%14;if(sl.has(t))return sl.get(t);let[e,n,s,r]=Wg[t%7],o=[13140056,14854786,13602930,11629652][t%4],a=t%2,c=t%3===1,l=t%4!==2,h=14933972,u=1710362,m={},d=[];function _(S,x,v=0,T=0,w=0){S.translate(v,T,w);let E=S.index?S.toNonIndexed():S;E.deleteAttribute("uv");let R=new qt(x),M=new Float32Array(E.attributes.position.count*3);for(let b=0;b<M.length;b+=3)R.toArray(M,b);E.setAttribute("color",new Le(M,3)),d.push(E)}function y(S){m[S]=Eu(d),d=[]}function p(S,x,v,T,w,E,R,M=0){let b=new vn(1,12,9);b.scale(w,E,R),b.rotateX(M),_(b,S,x,v,T)}function f(S,x,v=0,T=0,w=0){let E=[],R=[];for(let D=0;D<x.length;D++){let[V,N,I,P=0]=x[D];for(let B=0;B<18;B++){let J=ys*B/18,W=1+w*(Math.sin(J*7+D*.47)+.4*Math.sin(5*J-D));if(E.push(N*Math.cos(J)*W,V,I*Math.sin(J)*W+P),D){let tt=(D-1)*18+B,at=(D-1)*18+(B+1)%18;R.push(tt,tt+18,at,at,tt+18,at+18)}}}let b=new fe;b.setAttribute("position",new Xt(E,3)),b.setIndex(R),b.computeVertexNormals(),_(b,S,v,0,T)}f(e,[[-.09,.03,.025],[-.08,.187,.136],[-.061,.19,.14],[.024,.18,.129],[.05,.186,.13],[.125,.166,.119],[.26,.174,.13,.011],[.36,.195,.136,.012],[.447,.213,.107],[.48,.155,.083],[.512,.073,.068],[.52,.02,.02]],0,0,.026),f(o,[[.48,.061,.059],[.58,.063,.063],[.62,.054,.055]],0,.012),f(e,[[.458,.14,.105],[.508,.105,.088],[.556,.094,.084],[.559,.062,.061]]),p(u,0,.161,.129,.003,.242,.005);for(let S of[-1,1])p(e,S*.186,.416,.002,.068,.073,.082),l&&(p(r,S*.134,.339,.106,.027,.156,.023,-.19),p(r,S*.135,.455,0,.031,.053,.102));l&&(f(r,[[.06,.076,.034],[.078,.157,.073],[.13,.165,.079],[.389,.151,.085],[.435,.137,.058],[.46,.03,.015]],0,-.163,.019),p(r,0,.18,-.232,.138,.094,.04),p(u,0,.246,-.256,.11,.006,.007),p(15517854,0,.34,-.247,.035,.021,.007)),y("body"),f(o,[[-.138,.031,.041,.038],[-.123,.058,.064,.029],[-.059,.083,.096,.013],[.011,.088,.099],[.079,.084,.087],[.124,.036,.043],[.13,.002,.002]]),p(o,0,-.052,.11,.012,.023,.015,-.26);for(let S of[-1,1])p(o,S*.087,-.039,0,.014,.029,.018),p(4337453,S*.034,-.025,.104,.014,.0038,.0038),p(s,S*.033,-.005,.102,.019,.003,.004);p(8867140,0,-.093,.102,.023,.003,.002),p(s,0,.06,-.006,.101,.094,.116),p(s,0,-.017,-.061,.097,a?.19:.096,.067,.15);for(let S=0;S<14;S++){let x=S*.284-.24;p(s,.089*Math.cos(x),.026-.041*Math.sin(x),-.098*Math.sin(x),.018,a?.124:.052,.026,.19)}return a&&p(s,0,-.097,-.129,.056,.124,.055,.36),c&&(p(r,0,.095,0,.11,.079,.118),p(r,0,.064,.091,.102,.009,.106,.094)),y("face"),f(n,[[-.46,.056,.051],[-.422,.07,.071],[-.383,.074,.082,.012],[-.27,.085,.083],[-.123,.093,.107],[.005,.096,.106],[.054,.073,.067]],0,0,.026),y("thigh"),f(n,[[-.411,.049,.057],[-.38,.065,.073],[-.354,.058,.068],[-.312,.064,.071],[-.245,.058,.064],[-.143,.069,.074,-.012],[-.025,.064,.065],[.023,.069,.073],[.05,.05,.058]],0,0,.03),y("shin"),p(t%3?u:h,0,-.022,.054,.063,.059,.139),p(h,0,-.057,.055,.065,.018,.143),p(e,0,.001,.048,.051,.039,.055),y("shoe"),f(e,[[-.317,.045,.049],[-.285,.054,.062],[-.218,.066,.062],[-.11,.064,.068],[-.05,.076,.078],[.02,.062,.057]],0,0,.033),y("sleeve"),f(e,[[-.268,.041,.048],[-.236,.05,.054],[-.162,.05,.053],[-.07,.059,.065],[-.023,.059,.06],[.038,.047,.043]],0,0,.026),p(o,0,-.314,0,.03,.076,.041),p(o,0,-.301,.033,.023,.036,.023),y("hand"),sl.set(t,m),m}function Yg(i){let t=qg(i),e=new se;function n(l,h,u,m,d){let _=new Zt(t[h],Xg);return _.position.set(u,m,d),_.receiveShadow=!0,l.add(_),_}let s=n(e,"body",0,0,0),r=n(s,"face",0,.682,.04),o=[-1,1].map(l=>{let h=n(e,"thigh",l*.09,0,0),u=n(h,"shin",0,-.42,0),m=n(u,"shoe",0,-.402,0),d=n(s,"sleeve",l*.214,.415,0);d.rotation.z=.1*l;let _=n(d,"hand",0,-.29,0);return{thigh:h,shin:u,shoe:m,arm:d,hand:_}}),a=.935+.038*(i%4);e.scale.setScalar(a);function c(l,h){let u=l*h/(1.29*a)+i*.253,m=h?Math.cos(u*ys):0,d=h?.829-.019*Math.cos(u*ys*2):.872;s.position.y=d,s.rotation.y=-m*.122,s.rotation.x=.044+.01*Math.sin(2*l),r.rotation.y=.21*Math.sin(l*.82+i),r.rotation.x=.053+.025*Math.sin(l*1.3);for(let[_,{thigh:y,shin:p,shoe:f,arm:S,hand:x}]of o.entries()){let v=(u+_*.5)%1,T=v<.5?.5-v*2:-.5+.5*(1-Math.cos((v-.5)*ys)),w=v<.5?0:Math.sin((v-.5)*ys),E=h?.645*T:_?-.08:.08,R=d-.075-(h?.113*w:0),M=Math.acos(oe.clamp((R*R+E*E-.42**2-.402**2)/(2*.42*.402),-1,1));y.position.y=d,y.rotation.x=-Math.atan2(E,R)-Math.atan2(.402*Math.sin(M),.42+.402*Math.cos(M)),p.rotation.x=M,f.rotation.x=-y.rotation.x-M+(h?.26*w:0),S.rotation.x=.075+(h?.32*Math.cos(v*ys):0),x.rotation.x=-.21-.17*Math.max(-S.rotation.x,0)}}return{root:e,animate:c}}function Au(i,t){let e=[],n=(c,l,h,u,m,d)=>{let _=Yg(c);i.add(_.root),e.push({..._,area:l,along:h,side:u,speed:m,dir:d})};for(let c=0;c<23;c++)n(c,"arcade",8+c*37%223,c%2?1.43:-1.31,c%5===3?0:.92+c%4*.11,c%2?-1:1);for(let c=0;c<11;c++)n(c+4,"road",16+c*21,c%2?1.66:-2.17,c===1?0:1.15,c%2?-1:1);for(let c=0;c<12;c++)n(c+7,"slope",45+61*c,c%2?-.84:.8,.82,c%2?-1:1);for(let c of[[2,118,-1.22,1.09,1],[8,151,1.48,0,1],[3,122,-2.05,1.08,1],[5,147,2,1.12,-1],[7,36,-1.6,1,1],[4,76,2.3,1.2,-1],[10,97,-2.5,0,1]])n(c[0],"pier",...c.slice(1));for(let[c,l,h]of[[1,20,5],[10,20,-9],[5,19,-5],[3,18,-4.2]])n(c,"hall",l,h,0,1);for(let[c,l,h]of[[2,-5,-7],[6,8,-4],[11,8.8,-4.2],[9,-12,-3]])n(c,"plaza",l,h,0,1);let s=new de(1,1);s.rotateX(-Math.PI/2);let r=new _n(s,new Ce({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.018,.009,.004,.56*max(0.,1.-4.*dot(q,q)));}"}),e.length);r.frustumCulled=!1,i.add(r);let o=new Qt;function a(c,l){return(c%l+l)%l}return(c,l)=>{let h=0;for(let{root:u,animate:m,area:d,along:_,side:y,speed:p,dir:f}of e){let S,x,v,T,w=c*p*f;if(d==="pier"||d==="plaza"){let R=d==="pier"?y:_,M=d==="pier"?a(_+w-16,140)+16:y;({x:S,z:v}=Ta(R,M)),x=Yn(M),T=Re.yaw+(f<0?Math.PI:0)}else{let R=d==="arcade"?t.streetStart+a(_+w,244):d==="road"?a(_+w,236):d==="hall"?t.end:t.streetEnd+a(_+w,750),M=t.frame(R,d==="hall"?8:1),b=d==="hall"?_:0;S=M.x+M.sin*y+M.cos*b,v=M.z+M.cos*y-M.sin*b,x=M.y+(b?.01:0),T=M.yaw+f*Math.PI/2}let E=Math.hypot(S-l.x,v-l.z,l.y-x);u.visible=E<69&&Math.hypot(S-l.x,v-l.z)>.56,u.visible&&(u.position.set(S,x,v),u.rotation.y=T,m(c,p),o.makeScale(.84,1,.73).setPosition(S,x+.023,v),r.setMatrixAt(h++,o))}r.count=h,r.instanceMatrix.needsUpdate=!0}}async function Cu(i,t){let e=new Image;e.src=window.evening,await e.decode();let n=new me(e);n.colorSpace=he,n.needsUpdate=!0,n.mapping=ai;let s={day:{value:i.sky},dusk:{value:n},late:{value:0}},r=new Ce({depthWrite:!1,side:Ne,uniforms:s,vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 ray;uniform sampler2D day,dusk;uniform float late;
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
 }`}),o=new Zt(new vn(1,56,28),r);return o.frustumCulled=!1,o.renderOrder=-10,o.layers.enable(3),t.add(o),a=>{s.late.value=+a,t.environment=a?n:i.city,t.fog=new Zs(a?16758142:11587037,64e-5)}}function Ru(i,t,e){let n=new Et,s=i.extensions.has("EXT_color_buffer_float")?Rn:We,r=new Ue(1,1,{type:s,depthTexture:new bi(1,1,Cn),samples:Math.min(2,i.capabilities.maxSamples)}),o=new Ue(1,1,{type:s}),a=new Mi,c=new Ci(-1,1,1,-1,0,1),l="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",h={source:{value:r.texture},z:{value:r.depthTexture},bloom:{value:o.texture},size:{value:n},inv:{value:e.projectionMatrixInverse},late:{value:0},inside:{value:0},focus:{value:0}},u=S=>new Ce({depthTest:!1,depthWrite:!1,vertexShader:l,fragmentShader:S,uniforms:h}),m=u(`varying vec2 v;uniform sampler2D source;uniform vec2 size;
 void main(){
 vec3 total=vec3(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
 vec3 c=texture2D(source,v+vec2(float(x),float(y))*2.3/size).rgb;
 total+=clamp(c-.79,0.,4.);}
 gl_FragColor=vec4(total/9.,1.);
 }`),d=u(`varying vec2 v;uniform sampler2D source,z,bloom;uniform vec2 size;uniform mat4 inv;uniform float late,inside,focus;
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
 if(focus>0.&&dist>.83){
   float coc=focus*smoothstep(.83,1.74,dist);
   vec3 acc=c;
   for(int j=0;j<22;j++){
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    acc+=texture2D(source,v+dir*sqrt(float(j)+1.)*.00162*coc).rgb;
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
 }`),_=new Zt(new de(2,2),m);a.add(_);let y=1,p=0,f=0;return(S,x,v,T,w)=>{h.focus.value=w,v&&T>0&&(p=T>.041?p+1:0,f=T<.023?f+1:0,p>9&&(y=Math.max(.76,y-.12),p=0),f>60&&(y=Math.min(1,y+.12),f=0)),i.getDrawingBufferSize(n),v&&n.multiplyScalar(y).floor(),r.setSize(n.x,n.y),o.setSize(Math.ceil(n.x/6),Math.ceil(n.y/6)),h.late.value=+x,h.inside.value=+S,i.setRenderTarget(r),i.render(t,e),_.material=m,i.setRenderTarget(o),i.render(a,c),_.material=d,i.setRenderTarget(null),i.render(a,c)}}function Iu(i){let t=new Zt(new de(2048,2048),new Ce({uniforms:{photo:{value:i},time:{value:0},sunset:{value:0},reflection:{value:null},projection:{value:new Qt},close:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;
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
 gl_FragColor=vec4(mix(mix(local*.78,color,rim),air,.38*smoothstep(650.,2150.,dist)),1.);}`}));return t.rotation.x=-Math.PI/2,t.position.set(1024,.19,1024),t}function Pu(i,t,e,n){let s=new Ue(608,342),r=new Te;r.layers.set(3);let o=new O,a=n.material.uniforms;a.reflection.value=s.texture;let c=-500;return(l,h,u)=>{if(a.time.value=l*.001,a.close.value=h?1:0,!h||!u&&l-c<64)return;c=l,r.position.copy(e.position),r.position.y=2*n.position.y-e.position.y,e.getWorldDirection(o),o.y*=-1,r.up.set(0,-1,0),r.lookAt(o.add(r.position)),r.projectionMatrix.copy(e.projectionMatrix),r.updateMatrixWorld(),a.projection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let m=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(s),i.render(t,r),i.setRenderTarget(null),i.shadowMap.needsUpdate=m}}var rl="#bc3d22",Ea="#1f5968",Pn="#f7efe3",Fe="#233338",Aa="#748389";var xr=[-1,1];function Du(i,t){let e=new se;e.position.set(Re.x,0,Re.z),e.rotation.y=Re.yaw,i.add(e);let n=Ve(),s=(...p)=>n.box(e,...p),r=(...p)=>n.tube(e,...p),o=n.texture("cement","#c2b29d"),a=n.texture("wood","#a87951"),c=n.texture("floor","#c39871"),l=n.texture("tile","#e2d8c4");t(l),t(c);let h=new Kt({emissive:"#ffb163",emissiveIntensity:3});function u(p,f,S){r(Fe,p,f+2.27,S,.091,4.55,.091),r(Fe,p,f+.41,S,.195,.82,.195),r(Fe,p,f+.82,S,.234,.05,.234),r(Fe,p,f+4.51,S,.67,.095,.67),r(h,p,f+4.32,S,.36,.32,.36),r(Fe,p,f+4.15,S,.43,.04,.43);for(let x of xr)r(Fe,p+x*.18,f+4.33,S,.025,.41,.025)}s(l,0,4.001,4.6,64,.21,18.8),s(l,0,3.241,49.5,71.1,.21,22,Math.PI/2,Math.atan(1.54/71)),s(o,0,1.11,96.6,164,2.91,23.5),s(l,0,2.55,96.55,164,.04,23.4);for(let p=0;p<113;p++){let f=108.45+p*.483;if(s(c,0,2.485,f,10.87,.167,.479),p%3===0)for(let S of[-4.55,4.55])r(Fe,S,2.574,f,.055,.012,.055)}function m(p,f,S,x){let v=new Hn([new O(p,3.55,f),new O(p+S*.5*(1-x),3.21,f+S*.5*x),new O(p+S*(1-x),3.55,f+S*x)]);return new si(v,12,.037,6,!1)}let d=new Kt({color:"#8d7456"});for(let p of xr){for(let f=0;f<=13;f++){let S=108.25+f*4.16,x=p*5.2;r(a,x,1.77,S,.35,3.99,.35),r(Fe,x,3.72,S,.39,.14,.39);for(let v=0;v<4;v++)r(d,x,3.28+v*.066,S,.396,.062,.396);f<13&&e.add(new Zt(m(x,S,4.16,1),d))}for(let f=0;f<=18;f++){let S=5.25+f*4;if(r(Fe,p*S,3.1,108,.089,1.1,.089),f<18)for(let x of[2.91,3.22,3.65])s(x>3.4?a:Aa,p*(S+2),x,108,4,.067,.071)}for(let f of[117,134,151])u(p*4.25,2.57,f),s(p<0?Ea:rl,p*3.88,5.23,f,.65,1.69,.034),s(Fe,p*3.87,6.12,f,.9,.046,.046);for(let f=0;f<69;f++)s(o,p*10,1.72,16+f,2.13,3.42-f*.045,1.01);for(let f of[15,32,49,66]){let S=f*p;u(S,2.57,94),s(o,S,2.84,99,4,.61,2.1),s("#476231",S,3.15,99,3.83,.09,1.94),n.tree(e,S,3,98.9,8.3+f%3,f%2);for(let x=0;x<5;x++)s(a,S,3.09,100.06+x*.102,3.86,.09,.096);for(let x of xr)s(Fe,S+x*1.4,2.81,100.32,.1,.56,.4)}for(let f of[23,37,51,65,79]){let S=p*6.55,x=Yn(f);s(o,S,x+.2,f,2.8,.52,4.78),s("#4c6830",S,x+.46,f,2.65,.085,4.63),n.tree(e,S,x+.35,f,7+f%3,f%3===0?2:1),u(S-p*1.33,x,f-2.22);for(let v=-3;v<=3;v++)s(a,S-p*1.41,x+.49,f+v*.42,.21,.06,.4)}for(let f=0;f<5;f++){let S=27+f*13;s(Ye("fronts",(f+(p>0?1:0))%4,2,1),p*21,7.24,S,13.4,9+3*(f%3),17,-p*Math.PI/2),s(Ye("stores",(f*3+(p+1))%8),p*12.43,4.79,S,12.9,3.78,.29,-p*Math.PI/2),s(Fe,p*11.43,6.78,S,2.36,.2,13.16)}}for(let p=0;p<5;p++)s(Fe,0,2.75+.21*p,162.55,10.45,.052,.055);for(let p of[-5.2,0,5.2])r(a,p,2,162.55,.24,3.35,.24);s(o,-37,2,74,43,2.1,27),s(Pn,-37,6,74,38,6,21),s(n.glazing("#577680"),-37,6.6,84.6,38,4.9,.45);for(let p=-9;p<=9;p++)s(Fe,-37+p*2,6.2,84.92,.1,5.83,.16);for(let p=0;p<4;p++)s(Ea,-51+p*9,9.51,74,11.95,.47,29,0,.16),s(Pn,-51+p*9,9.2,74,11.95,.085,29,0,.16);s(n.sign("\u5C3E \u9053 \u6E2F   /   ONOMICHI PORT","#fff5d8","#164354"),-37,7.76,85.18,16,1.85,.16),n.finish();let _=[];function y(p,f,S,x,v,T){let w=new se,E=new se;e.add(E),E.add(w),w.scale.setScalar(S);let R=(...N)=>n.box(w,...N),M=(...N)=>n.tube(w,...N),b=n.glazing("#304956"),D=[[-15,3.4],[-13,4.36],[6,4.36],[10,3.85],[13,2.44],[15,.1]];function V(N,I,P,B,J){let W=[];for(let H=0;H<D.length-1;H++){let[et,lt]=D[H],[xt,vt]=D[H+1],K=(it,dt,At,yt)=>[it+dt*.26,dt,yt*At];for(let it of xr){let dt=K(et,N,lt*P,it),At=K(et,I,lt*B,it),yt=K(xt,I,vt*B,it),ut=K(xt,N,vt*P,it);W.push(...dt,...At,...yt,...dt,...yt,...ut)}}let tt=new fe;tt.setAttribute("position",new Xt(W,3)),tt.computeVertexNormals();let at=new Zt(tt,new Kt({color:J,side:ge}));at.castShadow=at.receiveShadow=!0,w.add(at)}V(-1,.5,.72,.88,Fe),V(.5,1.32,.88,1,v),V(1.32,1.59,1,1.02,Pn),R(v,-14.65,.7,0,.15,1.66,6.53),R(Pn,-2,1.57,0,24,.16,8.45),R(Pn,-1,3.14,0,17.76,3.18,6.65),R(v,-1,4.76,0,19.12,.24,7.99),R(Pn,3,5.95,0,7.24,2.19,5.24),R(Pn,3,7.05,0,8.12,.24,5.92);for(let N of xr){R(b,3,6.27,N*2.66,7.2,1.05,.077),R(b,3+N*3.66,6.27,0,.09,1.07,5.37);for(let I=-3;I<=3;I++)R(Pn,3+I,6.26,N*2.72,.064,1.15,.077);for(let I=-6;I<=6;I++)R(b,I*1.27-.91,3.49,N*3.39,1.16,1.29,.098),R(Fe,I*1.27-.91,2.74,N*3.39,1.16,.073,.081);for(let I=-11;I<9;I++)M(Aa,I,2.17,N*3.93,.047,1.14,.047);for(let I of[1.9,2.21,2.64])R(Aa,-1.4,I,N*3.93,19.6,.046,.051);for(let I of[-9,-4,1,6]){let P=new Zt(new Ei(.39,.117,10,28),new Kt({color:2106153}));P.position.set(I,1.35,N*4.44),w.add(P)}R(n.sign("\u305B \u3068 \u3046 \u3061   SETOUCHI","#ffeabd","#153745"),-3,2.12,N*3.46,8.2,.79,.16,N===1?0:Math.PI)}for(let N of[-6,-4])M(Fe,N,5.77,0,.91,2.03,.91),M(v,N,5.73,0,.94,1.03,.94);M(Pn,3,8.63,0,.094,3.27,.094),R(Aa,3,9.03,0,.091,.068,3.19),M(h,3,10.29,0,.17,.17,.17),n.finish(),_.push({port:E,hull:w,x:p,z:f,dir:x,speed:T,size:S})}return y(-20,139,.85,.15,rl,0),y(43,164,.65,2.81,Ea,0),y(0,208,1,0,Ea,3.6),y(0,276,.68,Math.PI,rl,-2.47),y(0,241,.46,0,Pn,5.32),e.traverse(p=>p.layers.enable(3)),(p,f)=>{h.emissiveIntensity=f?5:1.6;for(let{port:S,hull:x,x:v,z:T,dir:w,speed:E}of _){let R=E?(p*E+8e3+(T===208?.45:T===241?.61:.31)*800)%800-400:v;S.position.set(R,.24+.066*Math.sin(p*1.3+T),T+(E?Math.sin(R*.014)*7:0)),S.rotation.y=w,x.rotation.x=.017*Math.sin(p*.81+T),x.rotation.z=.006*Math.sin(p+T)}}}var Zg=[[587,1280,"\u99C5\u524D"],[614,1268],[646,1251],[676,1224],[697,1202],[731,1174],[770,1151],[785,1147,"\u5546\u5E97\u8857"],[834,1127],[877,1110],[931,1090],[964,1078],[1025,1053],[1015,1032,"\u5742\u9053"],[1e3,1002],[987,966],[974,939],[941,950],[925,944],[906,946],[893,936],[891,916],[870,918],[864,900],[873,886],[875,866],[859,841],[837,835],[830,817],[805,819],[782,812],[763,796],[759,769],[770,743],[788,724],[816,727],[844,701],[860,679],[870,659],[882,641],[898,622],[915,613],[930,602],[954,594,"\u5C55\u671B\u53F0"],[964,583],[961,572],[926,556],[897,543],[868,536],[852,544],[828,574],[805,594],[782,609],[765,623],[770,641],[795,653],[801,664],[794,673,"\u7F8E\u8853\u9928"]];function Lu(i){return(t,e)=>{let n=Math.max(0,Math.min(510.999,t/4-.5)),s=Math.max(0,Math.min(510.999,e/4-.5)),r=Math.floor(n)+512*Math.floor(s),o=n%1,a=s%1;return((i[r]*(1-o)+i[r+1]*o)*(1-a)+(i[r+512]*(1-o)+i[r+513]*o)*a)/10}}var ol=4007501668e-2*Math.cos(34.41*Math.PI/180)/2**25;function Uu(i){let t=[],e={},n=Zg.map(([d,_,y],p)=>[d,_,i(d,_)+.26+(p===43?6:p===42||p===44?4:0),y]),s=(d,_,y)=>Math.min(y,Math.max(_,d)),r=0;for(let d=0;d<n.length;d++){let _=n[d],y=n[d-1]||_,p=n[d+1]||_,f=n[d+2]||p,S=Math.ceil(Math.hypot(_[0]-p[0],_[1]-p[1])*2)||1;for(let x=0;x<S;x++){let T=function(b){let D=_[b],V=p[b],N=(V-y[b])/2,I=(f[b]-D)/2;return D+v*(N+v*(3*(V-D)-2*N-I+v*(2*(D-V)+N+I)))};var m=T;let v=x/S,w=T(0),E=T(1),R=T(2),M=t.at(-1);M&&(r+=Math.hypot(w-M.x,E-M.z,R-M.y)),t.push({x:w,z:E,y:R,s:r}),!x&&_[3]&&(e[_[3]]=r)}}let o=e.\u7F8E\u8853\u9928;function a(d){let _=0,y=t.length-1;for(d=s(d,0,o);y-_>1;){let x=_+y>>1;t[x].s<=d?_=x:y=x}let p=t[_],f=t[y],S=(d-p.s)/(f.s-p.s);return{x:p.x+(f.x-p.x)*S,y:p.y+(f.y-p.y)*S,z:p.z+(f.z-p.z)*S}}function c(d,_=1){let y=a(d),p=a(d-_),f=a(d+_),S=Math.atan2(p.z-f.z,f.x-p.x);return{...y,yaw:S,cos:Math.cos(S),sin:Math.sin(S),s:d,slope:Math.atan2(f.y-p.y,Math.hypot(f.x-p.x,f.z-p.z))}}let l=e.\u5546\u5E97\u8857+5,h=e.\u5742\u9053-34;return{marks:e,end:o,point:a,frame:c,samples:t,width:d=>d<l?5:d<h?3.7:Math.abs(d-e.\u5C55\u671B\u53F0)<32?2.25:d>o-20?5:1.75,streetStart:l,streetEnd:h}}function Nu(i,t,e,n){let r=(57014+i/512)*360/65536-180,o=Math.atan(Math.sinh(Math.PI*(1-2*(26088+t/512)/65536)))*180/Math.PI;return"https://www.google.com/maps/@?"+new URLSearchParams({api:1,map_action:"pano",viewpoint:o.toFixed(6)+","+r.toFixed(6),heading:((360-Math.round(e*180/Math.PI)%360)%360).toString(),pitch:Math.round(n*180/Math.PI).toString()})}async function Fu(i){let t=new Blob([Uint8Array.from(atob(i),e=>e.charCodeAt(0))]);return new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Bu(i,t){let e=Lu(new Int16Array(await Fu(t.dem))),n=JSON.parse(new TextDecoder().decode(await Fu(t.base))),s=Uu(e),r=new Image;r.src=t.photo,await r.decode();let o=new me(r);o.colorSpace=he,o.anisotropy=4,o.needsUpdate=!0;let a=Mu(s);function c(v,T){let w=e(v,T),E=wa(v,T);if(E.z>13&&E.z<94&&Math.abs(E.x)<14||E.z>=90&&E.z<108&&Math.abs(E.x)<82)return Yn(E.z)-.34;if(E.z>=108&&E.z<320&&Math.abs(E.x)<82)return-1.2;let{d:R,p:M}=a(v,T);if(!M)return w;if(Math.hypot(v-794,T-673)<28)return Math.min(w,118.4);let b=s.width(M.s),D=oe.smoothstep(R,b+2,b+11);return w*D+(1-D)*Math.min(M.y-.32,w)}let l=new de(1,1,511,511),h=l.attributes.position;for(let v=0;v<h.count;v++){let T=v%512*4+2,w=Math.floor(v/512)*4+2;h.setXYZ(v,T,c(T,w)-.32,w)}l.computeVertexNormals();let u=new Zt(l,new Kt({map:o,roughness:1,color:11710636}));u.receiveShadow=!0,i.add(u);let m=981,d=()=>(m=m*16807%2147483647)/2147483647,_=Array.from({length:5},()=>({vertices:[],uv:[],colors:[]})),y={value:0},p=[4608608,5263450,7886149,8811632,6780035,5002578,10788244];for(let[v,...T]of n.blocks){let w=[],E=0,R=0;for(let at=0;at<T.length;at+=2){let H=new Et(T[at],T[at+1]);w.push(H),E+=H.x,R+=H.y}E/=w.length,R/=w.length;let M=wa(E,R);if(M.z>8&&M.z<133&&Math.abs(M.x)<(M.z>65?84:45))continue;let b=Math.abs(cs.area(w)),{p:D,d:V}=a(E,R),N=Math.max(...w.map(at=>Math.hypot(at.x-E,at.y-R)));if(b<7||b>23e3||N>100||V<N+10||Math.hypot(E-587,R-1280)<N+36||Math.hypot(E-794,R-673)<N+40)continue;let I=e(E,R),P=v===3102?Math.min(8,2+Math.floor(Math.sqrt(b)/6)):b<39?1:2,B=I+P*3.1,J=new qt(p[Math.floor(d()*p.length)]),W=_[4];for(let at of cs.triangulateShape(w,[]))for(let H of at){let et=w[H];W.vertices.push(et.x,B,et.y),W.colors.push(J.r,J.g,J.b)}let tt=_[Math.floor(d()*4)];for(let at=0;at<w.length;at++){let H=w[at],et=w[(at+1)%w.length],lt=Math.max(1,Math.round(H.distanceTo(et)/8)),xt=Math.min(I-2,e(H.x,H.y)-1,e(et.x,et.y)-1);tt.vertices.push(H.x,xt,H.y,et.x,xt,et.y,et.x,B,et.y,H.x,xt,H.y,et.x,B,et.y,H.x,B,H.y);let vt=(B-xt)/8;tt.uv.push(0,0,lt,0,lt,vt,0,0,lt,vt,0,vt)}}for(let[v,T]of _.entries()){let w=new fe;w.setAttribute("position",new Xt(T.vertices,3)),v===4?w.setAttribute("color",new Xt(T.colors,3)):w.setAttribute("uv",new Xt(T.uv,2)),w.computeVertexNormals();let E=v===4?new Kt({vertexColors:!0}):Ye("fronts",v).clone();E.side=ge,v!==4&&(E.onBeforeCompile=M=>{M.uniforms.late=y,M.vertexShader=`varying vec3 worldStreet;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldStreet=position;`),M.fragmentShader=`uniform float late; varying vec3 worldStreet;
`+M.fragmentShader.replace("#include <emissivemap_fragment>",`
 #include <emissivemap_fragment>
 vec2 slot=vec2(vMapUv.x*4.,vMapUv.y*3.);
 vec2 corner=abs(fract(slot)-.5);
 float room=step(max(corner.x*1.1,corner.y*1.35),.33);
 float occupied=fract(sin(dot(floor(slot)+floor(worldStreet.xz/9.),vec2(33.1,97.7)))*2127.8);
 totalEmissiveRadiance+=late*room*smoothstep(.55,.87,occupied)*vec3(1.95,.87,.25);
 `)});let R=new Zt(w,E);R.receiveShadow=!0,i.add(R)}let f=[];for(let v of[...n.roads,...n.rails.map(T=>[1.4,...T])]){let[T,...w]=v;for(let E=0;E+3<w.length;E+=2){let R=w[E],M=w[E+1],b=w[E+2],D=w[E+3],V=Math.hypot(b-R,D-M);if(!V||V>80||a((R+b)/2,(D+M)/2).d<V*.5+8)continue;let N=(D-M)*T/(2*V),I=(R-b)*T/(2*V),P=Math.ceil(V/3),B=(J,W)=>{let tt=R+(b-R)*J/P+N*W,at=M+(D-M)*J/P+I*W;return[tt,c(tt,at)-.19,at]};for(let J=0;J<P;J++){let W=B(J,-1),tt=B(J,1),at=B(J+1,1),H=B(J+1,-1);f.push(...W,...tt,...at,...W,...at,...H)}}}let S=new fe;S.setAttribute("position",new Xt(f,3)),i.add(new Zt(S,new ue({side:ge,color:4276806})));let x=Iu(o);return i.add(x),{route:s,h:e,nearest:a,sea:x,img:r,random:d,windowLight:y}}function Ou(i,{route:t,h:e,random:n,nearest:s,prints:r},o){let a=Ve(),{texture:c,sign:l}=a,h=c("cement","#d5cec0"),u=c("wood","#5c3825"),m=c("wood","#ce995f"),d=c("plaster","#f6ece0"),_=c("floor","#d79c6a"),y=c("tile","#eaded1"),p="#243134",f="#374353",S="#ad3520",x="#ba8546",v="+#ffedbb",T=new Kt({color:"#ffb74e",emissive:"#ff9520",emissiveIntensity:3}),w=a.glazing("#7797a0",.15),E=a.glazing("#567482"),R=[-1,1],M=new Map,b,D;function V(g,A=1){b=t.frame(g,A);let U=Math.floor(g/72);if(!M.has(U)){let k=new se;i.add(k),M.set(U,k)}D=M.get(U)}let N=g=>(A,U,k,F,st,nt,ot,rt=0,$=0)=>g(D,A,b.x+U*b.cos+F*b.sin,b.y+k,b.z-U*b.sin+F*b.cos,st,nt,ot,b.yaw+rt,$),I=N(a.box),P=N(a.tube);function B(g,A,U){P(p,g,U+.41,A,.032,.62,.032),P(T,g,U,A,.32,.49,.32);for(let k=-3;k<=3;k++)P(k===-3||k===3?p:x,g,U+k*.079,A,.33,k%3===0?.04:.009,.33)}function J(g,A,U=1){P(h,g,.23,A,.52,.46,.52),P(u,g,.46,A,.49,.025,.49);for(let k=0;k<13;k++){let F=k*2.4;N(a.leaf)(k%3?"#445b27":"#749136",g+.18*Math.cos(F),.57+U*n()*.26,A+.18*Math.sin(F),.14,U*(.35+n()*.3),.036,F,.54)}}function W(g,A,U){let k=a.canvas(1024,256,(F,st,nt)=>{F.fillStyle=U,F.fillRect(0,0,st,nt),F.strokeStyle=A,F.lineWidth=3,F.strokeRect(13,13,st-26,nt-26),F.fillStyle=A,F.textAlign="center",F.textBaseline="middle",F.font="bold 132px serif",F.fillText(g,st/2,nt*.51,st*.87)});return new ue({map:k})}function tt(){let g=[],A=[];for(let F=0;F<t.end;F+=.65){let st=Math.min(F+.65,t.end),nt=t.frame(F),ot=t.frame(st),rt=t.width(F),$=t.width(st),pt=(G,ht)=>[G.x+G.sin*ht,G.y,G.z+G.cos*ht],Dt=pt(nt,-rt),It=pt(nt,rt),gt=pt(ot,$),Ht=pt(ot,-$);g.push(...Dt,...It,...gt,...Dt,...gt,...Ht),A.push(F/2,-rt/2,F/2,rt/2,st/2,$/2,F/2,-rt/2,st/2,$/2,st/2,-$/2)}let U=new fe;U.setAttribute("position",new Xt(g,3)),U.setAttribute("uv",new Xt(A,2)),U.computeVertexNormals();let k=new Zt(U,y);k.receiveShadow=!0,i.add(k);for(let F=0;F<t.end;F+=1.45){V(F);let st=t.width(F),nt=Math.abs(F-t.marks.\u5C55\u671B\u53F0)<32;if(I(h,0,-.59,0,1.64,1.1,st*2-.08,0,b.slope),F>t.streetEnd&&Math.abs(b.slope)>.155){let ot=Math.ceil(Math.abs(Math.sin(b.slope))*1.45/.145);for(let rt=0;rt<ot;rt++){let $=(rt+.5)*1.45/ot-.725;I(h,$*Math.cos(b.slope),$*Math.sin(b.slope)-.07,0,1.47/ot,.28,st*2)}}for(let ot of R){let rt=ot*(st-.07);if(I(nt?p:h,0,.05,rt,1.58,.14,.15,0,b.slope),F<t.streetEnd){I(F<t.streetStart?x:u,0,.009,rt*.7,1.51,.014,F<t.streetStart?.24:.08,0,b.slope);continue}if(!(F>t.end-20)){if(nt){if(ot===1&&Math.abs(F-t.marks.\u5C55\u671B\u53F0)<2.08)continue;for(let $=-4;$<=4;$++)I("#e6e8e5",$*.16,.59+$*.16*Math.sin(b.slope),rt,.035,1.07,.042);I("#efede9",0,1.12,rt,1.63,.079,.067,0,b.slope);continue}P(u,0,.56,rt,.069,1.15,.069);for(let $ of[.44,1.08])I($>1?m:p,0,$,rt,1.58,$>1?.067:.021,$>1?.09:.026,0,b.slope)}}nt&&I("#b4b6b4",0,-6,0,.18,11.6,.26)}}o.coat(y),o.coat(_),tt();let H=["\u5C3E\u9053\u73C8\u7432","\u3057\u307E\u306A\u307F\u6587\u5EAB","\u679C\u5B9F\u3068\u6C37","\u5E06\u5E03\u306E\u5E97","\u6E2F\u306E\u98DF\u5802","\u702C\u6238\u5185\u5546\u5E97","\u66AE\u3089\u3057\u306E\u5668","\u8336\u3000\u623F"].map((g,A)=>W(g,"#ffe5b2",[p,"#623524","#874329","#203f55"][A%4])),et=["#a62f21","#173e4c","#eee1c7","#d88742","#464c35"],lt=t.streetStart+21,xt=new Kt({color:15329229,emissive:16774091,emissiveIntensity:.83,roughness:.54}),vt="#87965f",K=a.canvas(1024,132,(g,A,U)=>{g.fillStyle="#21314d",g.fillRect(0,0,A,U),g.fillStyle="#faf9e6",g.font="bold 64px sans-serif",g.fillText("\u25C0 \u53E4\u5BFA\u3081\u3050\u308A \u5165\u53E3",34,72),g.fillText("\u5C3E \u9053 \u672C \u901A \u308A",598,72),g.font="24px sans-serif",g.fillText("SENKOJI PARK  &  OLD TEMPLES",66,112),g.fillText("WELCOME TO ONOMICHI",617,112)}),it=a.canvas(256,256,g=>{g.fillStyle="#182233",g.fillRect(0,0,256,256),g.fillStyle="#f4f3de",g.beginPath(),g.arc(128,128,112,0,2*Math.PI),g.fill(),g.translate(128,128),g.fillStyle="#192223",g.textAlign="center",g.font="bold 28px serif";for(let A=1;A<=12;A++)g.fillText(String(A),Math.sin(A*Math.PI/6)*86,9-Math.cos(A*Math.PI/6)*86);g.rotate(-.79),g.fillRect(-5,-56,10,67),g.rotate(1.95),g.fillRect(-3,-85,6,88)});for(let g=0;g<41;g++){let A=t.streetStart+g*6+3;V(A,3);for(let U of R){let k=U===-1&&g===1,F=U===-1&&(g===3||k),st=(g*3+(U===1?2:0))%8,nt=et[(g+(U+1)*2)%5],ot=6.75+n()*2,rt=U>0?Math.PI:0;if(!F&&(g*2+U+3)%5===0){I(u,0,.51,U*2.96,2.1,.96,.61),I(m,0,1.02,U*2.96,2.19,.09,.7);for(let $=0;$<18;$++)N(a.leaf)($%3?"#de8129":"#e9af38",n()*1.74-.87,1.15+n()*.11,U*(2.73+n()*.41),.23,.2,.22)}if(I(o.windows[(g+(U===1?2:0))%4],0,ot-1,U*7,6.22,ot-3.1,6.6,rt),!F&&(g*3+U)%8===2){I(h,0,1.54,U*4,6.2,3.24,.26);for(let $=0;$<36;$++)I("#8f918d",0,$*.085,U*3.83,5.94,.016,.072)}else if(!F){I(Ye("stores",st),0,1.54,U*7.2,6.18,3.11,.15,rt);for(let $=-2;$<=2;$++)I(u,$*1.44,1.64,U*3.94,.117,3.3,.25);I(w,0,1.46,U*3.97,5.43,2.66,.036),I(m,0,.4,U*3.84,5.98,.16,.41)}if(I(u,0,3.12,U*3.6,6.1,.21,1.21),I(m,0,3.25,U*3.51,6.12,.079,1.24),I(k?H[1]:F?H[0]:H[st],0,3.65,U*3.68,3.51,.85,.14,rt),g%3===2||F)for(let $=0;$<9;$++){let pt=($-4)*.59,Dt=.46+.11*Math.cos(g*3+$*2);I(nt,pt,3-Dt/2,U*3.28,.574,Dt,.044),I("#ebd097",pt,2.98-Dt,U*3.248,.54,.027,.024)}g%3!==0&&B(-2.21,U*3.08,2.49),(g+U)%3===0&&J(1.95,U*2.85,1.35),g%2===0&&(I(p,-2.58,3.03,U*3.53,.13,6.06,.14),I(f,-2.58,5.91,U*3.63,.32,.35,.63)),I("#bfbba8",0,5.86,U*2.77,6.31,.19,2.05);for(let $=-1;$<=1;$++)I(v,$*2,5.739,U*2.65,1.77,.044,.073);I(xt,0,6.32,U*.889,1.88,.068,6.21,Math.PI/2,.239*U),I(vt,0,6.015,U*1.81,6.37,.213,.145);for(let $=-2;$<=2;$++)I(vt,$*1.22,6.24,U*.88,1.9,.147,.086,Math.PI/2,.239*U)}I(vt,0,6.42,0,6.2,.204,.13),g%6===3&&I(p,0,5.78,0,.062,.087,7.22),g===1&&(I(new ue({map:K}),0,4.98,0,7.14,.995,.1,-Math.PI/2),I(new ue({map:it}),-.122,4.89,0,1.176,1.176,.215,-Math.PI/2))}V(t.streetStart,5),I(p,0,5.97,0,7.84,1.77,.42,-Math.PI/2),I(W("\u5C3E \u9053 \u672C \u901A \u308A","#ffebc9","#613421"),-.24,5.97,0,7.44,1.48,.12,-Math.PI/2),V(lt,3);let dt=N(a.soft),At=N(a.leaf),yt=new Kt({color:16774618,roughness:.18}),ut=new Kt({color:12175045,metalness:.75,roughness:.24});function pe(g,A,U){let k=g*2.052,F=1.19,st=U===1?yt:g===1?"#2a6662":"#943b2a";dt(u,k,1.179,A,.43,.021,.605),I("#e9d990",k,F+.001,A,.366,.002,.551);let nt=A-.137*g;P(yt,k,F+.009,nt,.19,.018,.19),P(st,k,F+.068,nt,.126,.103,.126),P(yt,k,F+.12,nt,.128,.006,.128),P("#422014",k,F+.124,nt,.118,.003,.118);for(let rt=0;rt<7;rt++){let $=rt*.065;P("#ecc690",k-.012+.024*$,F+.126+$*.001,nt-.026+.11*$,.042-.058*$,.001,.01)}for(let rt=0;rt<12;rt++){let $=rt*Math.PI/11;At(st,k,F+.072+.033*Math.cos($),nt-g*(.057+.042*Math.sin($)),.014,.017,.018)}let ot=A+g*.099;if(P(yt,k,F+.01,ot,.223,.019,.223),U%2){for(let rt=0;rt<3;rt++)dt("#c28339",k,F+.035+rt*.029,ot,.14,.028,.13,.07*rt);dt("#fff2a0",k,F+.086,ot,.055,.016,.055,.32)}else P("#ffcd77",k,F+.066,ot,.128,.09,.128),P("#954322",k,F+.113,ot,.127,.006,.127),At(yt,k,F+.13,ot,.071,.046,.071),At(S,k,F+.161,ot,.034,.039,.034);I(ut,k-g*.139,F+.01,ot,.013,.008,.183),At(ut,k-g*.139,F+.012,ot-.091,.035,.014,.056)}I(_,0,-.085,-7.3,6,.18,7.5),I(d,0,1.8,-11,6.1,3.6,.2),I(u,0,3.3,-7.5,6.2,.21,7);for(let g of R){I(d,g*3,1.75,-7.5,.19,3.55,7),I(u,g*2.35,.54,-7.5,.96,1.08,5.1),I(m,g*2.35,1.12,-7.5,1.22,.096,5.4);for(let A=0;A<5;A++){let U=-5.3-A;P(p,g*1.53,.36,U,.1,.72,.1),P(u,g*1.53,.76,U,.54,.1,.54),A!==3&&!(A===0&&g===1)&&pe(g,U,A),B(g*2,U,2.42)}}I(o.stock[0],0,1.59,-10.67,5.843,3.21,.15);for(let g=0;g<6;g++){let A=.37+g*.46;g<2&&I(m,0,A,-10.49,5.95,.076,.48);for(let U=-10;U<=10;U++){if(g>=2&&Math.abs(U)<6)continue;let k=U*.27,F=[d,E,x,S,p][Math.floor(n()*5)],st=.14+n()*.21;g>=2||(P(F,k,A+.04+st/2,-10.36,.19,st,.19),P(m,k,A+.06+st,-10.36,.195,.035,.195),P(d,k,A+.12,-10.36,.193,.063,.193))}}I(H[0],0,2.883,-10.2,1.64,.393,.14),I(u,0,.54,-9.77,5.49,1.13,.59),I(m,0,1.14,-9.65,5.52,.11,.88),dt("#235455",.79,1.48,-9.7,1.16,.58,.46),dt(ut,.79,1.234,-9.52,1.18,.07,.61),dt(ut,.79,1.699,-9.48,1.19,.158,.458);for(let g=-1;g<=1;g++){let A=.79+g*.352;P(ut,A,1.554,-9.366,.134,.15,.137),I(p,A+.08,1.527,-9.291,.18,.044,.06,.19),P(yt,A,1.328,-9.34,.128,.124,.128);for(let U=-2;U<=2;U++)I(U?p:T,A+U*.043,1.699,-9.244,.028,.034,.017)}for(let g=0;g<7;g++)P(yt,.33+g*.15,1.844,-9.521,.135,.132,.135);for(let g of[1.203,1.457,1.717])if(I(ut,-.874,g,-9.56,1.36,.023,.586),!(g>1.7)){for(let A=0;A<5;A++){let U=-1.4+.26*A;P(yt,U,g+.025,-9.49,.207,.022,.207);for(let k=0;k<4;k++)P(k%2?yt:"#d89549",U,g+.051+k*.028,-9.49,.156,.029,.156);for(let k=-1;k<=1;k++)At(g>1.4?S:"#ffcb36",U+k*.041,g+.162,-9.49,.043,.05,.048)}I(v,-.87,g+.219,-9.332,1.28,.014,.018)}I(a.glazing("#c3e8df",.12),-.874,1.458,-9.254,1.35,.5,.012);for(let g of[-1.54,-.21])I(x,g,1.46,-9.25,.03,.538,.028);for(let g of R){let A=new ue({map:a.canvas(512,768,U=>{U.fillStyle="#192e28",U.fillRect(0,0,512,768),U.textAlign="center",U.fillStyle="#f9d796",U.font="italic 63px serif",U.fillText(g===1?"P\xE2tisserie":"Hand drip",256,108),U.fillRect(62,155,388,3),U.font="44px serif",U.fillStyle="#fff3dc",(g===1?["\u5CF6\u30EC\u30E2\u30F3\u30B1\u30FC\u30AD","\u81EA\u5BB6\u88FD\u30D7\u30EA\u30F3","\u539A\u5207\u308A\u30C8\u30FC\u30B9\u30C8","\u5B63\u7BC0\u306E\u30BF\u30EB\u30C8"]:["\u30CF\u30A6\u30B9\u30D6\u30EC\u30F3\u30C9","\u6DF1\u714E\u308A\u73C8\u7432","\u30AB\u30D5\u30A7\u30AA\u30EC","\u30A2\u30A4\u30B9\u30B3\u30FC\u30D2\u30FC"]).forEach((F,st)=>U.fillText(F,256,267+st*113)),U.fillStyle="#f9d796",U.font="30px serif",U.fillText("ONOMICHI   \u2022   COFFEE",256,710)})});I(m,g*2.18,2.14,-10.143,1.13,1.598,.084),I(A,g*2.18,2.14,-10.097,1.06,1.525,.02)}for(let g=0;g<25;g++)I(u,g*.24-2.88,3.12,-7.36,.082,.12,7.44);for(let g of R){for(let A=0;A<5;A++)I(m,g*2.84,1.76,-5.3-A,.24,3.31,.098);I(z(g),g*2.71,1.95,-7,2.15,1.4,.07,-g*Math.PI/2)}function z(g){return new ue({map:r[g===1?2:6]})}J(-1.21,-9.09,1.9),J(1.31,-9.08,1.68);for(let g=10;g<t.streetStart-8;g+=10){V(g);for(let A of R)P(p,0,2.3,A*4.23,.095,4.6,.095),I(p,0,4.61,A*3.94,.18,.12,1.19),I(v,0,4.51,A*3.52,.19,.06,.6),I(A===1?"#245e69":S,0,3.19,A*3.83,.64,1.63,.056,Math.PI/2),!(g<44)&&(A===-1||g>124)&&(I(Ye("fronts",Math.floor(g/10)%4),0,4.9,A*15,10.24,10.71,12,A===1?Math.PI:0),I(Ye("stores",Math.floor(g/10)%8),0,1.48,A*8.88,10.09,3.08,.44,A===1?Math.PI:0),I(p,0,3.23,A*8.29,10.24,.18,2.31))}for(let g=t.streetEnd+6;g<t.end-35;g+=7.6){if(Math.abs(g-t.marks.\u5C55\u671B\u53F0)<49)continue;V(g);let A=e(b.x+b.sin*5,b.z+b.cos*5)>b.y?1:-1,U=Math.max(1.1,Math.min(4,e(b.x+b.sin*5*A,b.z+b.cos*5*A)-b.y));for(let k=-2;k<=2;k++)I(h,k*1.5,U/2-1+k*1.5*Math.sin(b.slope),A*3.44,1.57,U+2.4,1.05),I(f,k*1.5,U+.24+k*1.5*Math.sin(b.slope),A*3.44,1.61,.15,1.18);if(g<t.marks.\u5742\u9053+245&&n()>.22){I(d,0,2.2,A*8,7.8,8.1,6.85),I(o.windows[Math.floor(g/7.6)%4],0,4.915,A*4.45,7.78,2.68,.195,A>0?Math.PI:0);for(let k of R)P("#695c50",k*3.66,3.014,A*4.244,.111,6.03,.111);I("#323b40",0,3.51,A*4.19,7.91,.158,1.12),I(u,0,2.16,A*4.5,6.32,2.16,.2);for(let k=-11;k<=11;k++)I(m,k*.27,2.22,A*4.38,.09,2.24,.12);for(let k of R){I(f,k*1.9,6.79,A*7.63,4.62,.24,8.21,0,-k*.37);for(let F=-10;F<=10;F++)I(p,k*1.9,6.94,A*7.63+F*.4,4.59,.064,.085,0,-k*.37)}}Math.floor(g/7.6)%3===0&&(P(u,0,1.19,A*2.2,.128,2.38,.128),B(0,A*2.2,2.41),I(p,0,2.73,A*2.2,.62,.08,.62))}V(t.end,8);let te=r.map(g=>new ue({map:g}));I(y,4,-.46,0,32,.9,45),I(_,14,-.16,0,19,.33,34),I(h,24,3,0,1,9,36),I(h,14,8.17,0,26,.58,42),I(p,14,8.59,0,26.7,.16,42.7),I(m,14,7.82,0,26,.15,42);for(let g of R){I(d,14,3.8,g*17,20,8,.34),I(w,5,3.85,g*9.5,.14,7.7,15),I(h,6,2,g*15,6,7.9,7);for(let A=0;A<8;A++)I(p,4.89,3.9,g*(2+A*1.5),.11,7.8,.12);for(let A=0;A<5;A++)if(I(h,13,2.3,g*(3.8+A*2),.4,4.6,2.06),A===2){I(W("\u51A8\u5DBD\u4E09\u5341\u516D\u666F","#ffefcf",p),12.76,2.26,g*7.8,4.72,1.28,.08,-Math.PI/2);for(let U=-4;U<=4;U++)I(m,12.73,1.15,g*7.8+U*.48,.08,1,.11)}}for(let g=-3;g<=3;g++){let A=te[g+3],U=A.map.image.height/A.map.image.width*2.74;I(u,23.37,2.05,g*4,.21,U+.52,3.28),I(d,23.23,2.05,g*4,.05,U+.42,3.17),I(A,23.19,2.05,g*4,2.74,U,.035,-Math.PI/2),I(d,23.39,.57,g*4,.04,.17,.45),P(p,22,5.46,g*4,.25,.47,.25),P(T,22,5.21,g*4,.2,.04,.2),I(u,22,6.58,g*4,.05,2.3,.04),I(v,14,7.68,g*4,17,.08,.13)}I(W("\u5C3E\u9053\u5E02\u7ACB\u7F8E\u8853\u9928","#f6ebdd","#293c3e"),4.75,4.42,0,6.42,1.55,.24,-Math.PI/2);function kt(g,A,U){let k=(F,st,nt,ot,rt,$)=>I($,g+(F+nt)/2,(st+ot)/2,A,Math.hypot(nt-F,ot-st),rt,rt,0,Math.atan2(ot-st,nt-F));for(let F of R){let st=F*.54;for(let nt=0;nt<24;nt++){let ot=nt*Math.PI/12,rt=ot+Math.PI/12;k(st+.32*Math.sin(ot),.34+.32*Math.cos(ot),st+.32*Math.sin(rt),.34+.32*Math.cos(rt),.045,p),nt%2===0&&k(st,.34,st+.31*Math.sin(ot),.34+.31*Math.cos(ot),.008,h)}}for(let[F,st,nt,ot]of[[-.54,.34,-.19,.78],[-.54,.34,-.06,.33],[-.06,.33,-.23,.91],[-.06,.33,.38,.72],[-.19,.78,.38,.72],[.54,.34,.32,1.01]])k(F,st,nt,ot,.043,U);I(u,g-.24,.93,A,.26,.073,.19),I(p,g+.34,1.02,A,.044,.052,.54),I(m,g+.54,.88,A,.34,.25,.38);for(let F=0;F<4;F++)I(u,g+.54,.8+F*.068,A,.35,.014,.39)}function Nt(g,A){I(m,g,1,A,1.23,2,.74),I("#a7221f",g,1,A,1.21,1.99,.79);let U=A>0?-1:1;for(let k=0;k<3;k++){I(v,g,1.09+k*.292,A+U*.41,1.09,.259,.032);for(let F=-4;F<=4;F++){let st=[S,x,p,h,"#224873"][(k*7+F+4)%5];P(st,g+F*.114,1.08+k*.292,A+U*.45,.086,.153,.086),P(d,g+F*.114,1.168+k*.292,A+U*.45,.07,.026,.07)}}I(p,g,.39,A+U*.41,.76,.17,.045)}let Tt=["\u53E4\u3000\u66F8","\u5E06\u3000\u5E03","\u5730\u306E\u9B5A","\u548C\u83D3\u5B50","\u6C37"].map((g,A)=>new ue({map:a.canvas(256,768,(U,k,F)=>{U.fillStyle=["#7d311c","#163440","#174348","#724021","#27718e"][A],U.fillRect(0,0,k,F),U.strokeStyle="#f2dfb6",U.lineWidth=6,U.strokeRect(15,14,226,740),U.fillStyle="#fff4ce",U.textAlign="center",U.font="bold 144px serif",Array.from(g).forEach((st,nt)=>U.fillText(st,128,240+nt*178)),U.beginPath(),U.arc(128,667,37,0,Math.PI*2),U.fill()})}));for(let[g,A]of[8,15,32,66,118,164,225,252,293,346,397,451].entries()){V(A);let U=g%2?1:-1,k=A<t.streetStart?4.3:2.83;kt(0,U*k,[x,"#256a74",S][g%3])}for(let g of[98,213,304,414])V(g),Nt(0,g<t.streetStart?5.89:3.1);for(let g=0;g<16;g++){V(t.streetStart+g*15+6);let A=(g%2?1:-1)*2.96;P(p,0,1.19,A,.042,2.48,.042),I(Tt[g%5],-.02,1.54,A,.56,1.71,.047,-Math.PI/2+.25)}let Lt=[],St;for(let g=46;g<t.streetStart-6;g+=26){V(g),P(h,0,4.37,-5.42,.23,9.1,.23),I(p,0,8.19,-5.41,.16,.15,2.6),P(f,0,7.37,-5.12,.46,.89,.46);let A={...b};if(St)for(let U of[-6.4,-5.5,-4.5]){let k=F=>new O(oe.lerp(St.x+St.sin*U,A.x+A.sin*U,F),oe.lerp(St.y,A.y,F)+8.26-3.43*F*(1-F),oe.lerp(St.z+St.cos*U,A.z+A.cos*U,F));for(let F=0;F<12;F++)Lt.push(k(F/12),k((F+1)/12))}St=A}i.add(new Js(new fe().setFromPoints(Lt),new os({color:2827554})));let Ot=c("brick","#85786c");for(let g=t.streetEnd+6;g<t.end-42;g+=5.7){if(Math.abs(g-t.marks.\u5C55\u671B\u53F0)<43)continue;V(g);let A=e(b.x+b.sin*5,b.z+b.cos*5)>b.y?1:-1,U=Math.max(.9,Math.min(3,e(b.x+b.sin*4*A,b.z+b.cos*4*A)-b.y));Math.sin(g*.032)>.14&&I(Ot,0,U*.5-1,A*2.87,5.9,U+1.89,.36,0,b.slope);for(let k=-2;k<=2;k++){let F=k*.86,st=F*Math.sin(b.slope),nt=(2.16+.34*n())*A;for(let ot=0;ot<9;ot++)N(a.leaf)(["#364a1d","#455e2a","#678447"][ot%3],F+n()*.34,st+.18+n()*.38,nt+n()*.16,.19,.81,.12,ot*1.2,n()*2-1);if(Math.cos(g*.027)>.68)for(let ot=0;ot<6;ot++)N(a.leaf)(["#9d81b8","#bec7e6","#8d9dc8"][ot%3],F+n()*.29,st+.68+n()*.19,nt-A*.15,.19,.17,.21)}}a.finish();for(let g of M.values())for(let A of g.children)A.isInstancedMesh&&A.computeBoundingSphere();let Gt=[[],[],[],[]],ce=new Qt;function L(g,A,U,k,F){for(let st=0;st<3;st++)ce.makeRotationY(st*Math.PI/3+g*3).scale(new O(k*.95,k,k)).setPosition(g,A+k*.46,U),Gt[F].push(ce.clone())}for(let g=0;g<t.end;g+=2.6){if(g<38||g>=t.streetStart&&g<t.streetEnd||Math.abs(g-t.marks.\u5C55\u671B\u53F0)<42||g>t.end-22)continue;let A=t.frame(g);for(let U of R){let k=t.width(g)+n()*2.8+1.28,F=A.x+U*A.sin*k,st=A.z+U*A.cos*k,{d:nt}=s(F,st);if(nt<t.width(g)+2.1||Math.hypot(F-794,st-673)<30)continue;let ot=g<t.streetStart?A.y-.5:Math.min(A.y,e(F,st));n()>.53&&L(F,ot-.25,st,3+n()*5,Math.floor(n()*2)),g>t.streetEnd&&L(F,ot-.42,st,1.4+n()*2.2,2+Math.floor(n()*2))}}for(let g=0;g<8100;g++){let A=n()*1400+80,U=n()*1010+40,k=e(A,U);k<36||s(A,U).d<10||Math.hypot(A-954,U-602)<42||Math.hypot(A-794,U-673)<29||L(A,k-1.44,U,6+n()*10,g%2)}for(let[g,A]of Gt.entries()){let U=Ye("trees",g).clone();U.emissiveIntensity=.12;let k=new _n(new de,U,A.length);A.forEach((F,st)=>k.setMatrixAt(st,F)),k.castShadow=k.receiveShadow=!0,i.add(k)}return{cafe:lt,bins:M,canopy:xt}}var bt=i=>document.getElementById(i),hn=oe.clamp,Ca=Math.PI,Jg=["\u5C3E\u9053\u99C5","\u5C3E\u9053\u672C\u901A\u308A\u5546\u5E97\u8857","\u5343\u5149\u5BFA\u3078\u306E\u5742\u9053","\u5343\u5149\u5BFA\u516C\u5712","\u5C3E\u9053\u5E02\u7ACB\u7F8E\u8853\u9928"];async function $g(i,t){let e=new me(new Image);e.image.src=t.photo,await e.image.decode(),e.needsUpdate=!0,e.colorSpace=he;let n=new Blob([Uint8Array.from(atob(t.dem),c=>c.charCodeAt(0))]),s=new Int16Array(await new Response(n.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=new de(1,1,255,255),o=r.attributes.position;for(let c=0;c<o.count;c++){let l=c%256,h=Math.floor(c/256),u=l*32-3072,m=h*32-4096,d=u>0&&u<2048&&m>0&&m<2048;o.setXYZ(c,u,d?-6:s[h*1024+2*l]/10-.7,m)}let a=new Zt(r,new ue({map:e,side:ge}));a.layers.enable(3),i.add(a)}async function Kg(){let i=bt("view"),t=new va({canvas:i,antialias:!1,preserveDrawingBuffer:!0}),e=new Mi,n=new Te(63,1,.076,7500),s=Ru(t,e,n);t.shadowMap.enabled=!0,t.shadowMap.type=wo,t.shadowMap.autoUpdate=!1;let[r,o,a]=await Promise.all([au(),Bu(e,window.harbor),gu(),$g(e,window.relief)]);o.prints=await Promise.all(window.prints.map(async X=>{let q=new Image;q.src=X.src,await q.decode();let ct=new me(q);return ct.colorSpace=he,ct.anisotropy=8,ct.needsUpdate=!0,ct}));let c=pu(t,e,n);a.coat=c.coat;let l=e.children.length,{cafe:h,bins:u,canopy:m}=Ou(e,o,a),d=wu(e,a),{route:_,sea:y,img:p}=o,f=gr(_),S=xu(e,_,a,f);bu(e,_);let x=du(e,_,h),v=mu(e,_),T=window.plan?.art!==!1,w=T?_.end+20:_.marks.\u5C55\u671B\u53F0,E=new En(16760936,25,14,1.75),R=new En(16771783,36,23);e.add(E,R);let M=new or,b=new rr;e.add(M,M.target,b),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-21e-5,M.shadow.normalBias=.026,Object.assign(M.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:.1,far:210}),M.shadow.camera.updateProjectionMatrix(),e.environment=r.city;let D=bt("map").getContext("2d"),V=bt("track");V.max=w;let N=[],I=[["\u99C5\u524D",0,0,0],["\u672C\u901A\u308A",_.streetStart+1,0,1],["\u55AB\u8336\u5E97",h,4.46,1],["\u77F3\u6BB5",_.marks.\u5742\u9053+119,0,2],["\u5C55\u671B\u53F0",_.marks.\u5C55\u671B\u53F0,0,3],...T?[["\u7F8E\u8853\u9928",_.end-9,0,4],["\u5C55\u793A\u5BA4",_.end+11,0,4]]:[]],P={s:0,room:0,side:0,yaw:0,pitch:0},B=Su(bt("audio")),J=Au(e,_),W=Du(e,c.coat),tt=await Cu(r,e),at=Pu(t,e,n,y);c.register(e.children.slice(l));let H=(X,q)=>{let ct=_u(_,o,h,X,q);return ct&&ct.s<=w?ct:null},et=fu(e,_,f,o.prints),lt=!1,xt=0;function vt(X){bt("enlarged").hidden=!X,bt("magnify").setAttribute("aria-pressed",String(X)),bt("magnify").textContent=X?"\u898B\u958B\u304D":"\u62E1\u5927"}bt("magnify").onclick=()=>vt(bt("enlarged").hidden),bt("enlarged").onclick=()=>vt(!1);function K(X){vt(!1),rt(),U.clear(),F=st=0,lt=X,Gt=!0,X&&document.body.classList.remove("quiet"),bt("folio").hidden=!lt,document.body.dataset.album=String(lt),lt&&bt("next").focus()}bt("read").onclick=()=>K(!0),bt("next").onclick=()=>{et.change(1),B.action("page"),Gt=!0},bt("prev").onclick=()=>{et.change(-1),B.action("page"),Gt=!0},bt("closeBook").onclick=()=>{K(!1),bt("read").focus()};let it=il(_,0,7.02),dt=!1,At=0;function yt(){dt=!1,At=0,Gt=!0}bt("seat").onclick=()=>{rt(),ut&&pt(2),L&&$(),dt=!dt,dt&&B.action("cup"),P.side=0,P.s=h,Gt=!0};let ut=null,pe=0,z=0;function te(X){ut=X,ut&&(ut.stride=0),bt("roam").setAttribute("aria-pressed",!!X),bt("roam").textContent=X?"\u9053\u306B\u623B\u308B":"\u81EA\u7531\u6B69\u884C",Gt=!0}function kt(){rt(),$();let X=Ta(0,112);Object.assign(P,{s:0,room:0,yaw:0,pitch:-.038}),te({...X,height:Yn(112),yaw:Re.yaw-Math.PI,port:!0})}function Nt(){rt(),$(),Object.assign(P,{s:f,room:0,yaw:.105,pitch:-.11}),te(il(_,0,4.62))}bt("books").onclick=()=>{if(!ut?.book)return Nt();rt(),$(),P.s=f,P.room=0},bt("pier").onclick=()=>{if(ut?.port){pt(0);return}kt()},bt("spiral").onclick=()=>{rt(),$(),P.s=_.marks.\u5C55\u671B\u53F0,P.room=0,P.pitch=-.24,te(yu(_,.091))},bt("roam").onclick=()=>{if((dt||At>0)&&(pt(2),gt(!1)),rt(),ut){$(),P.room=0;return}L&&(L=!1,bt("air").setAttribute("aria-pressed",!1),gt(!1));let{x:X,y:q,z:ct}=n.position;te({x:X,z:ct,height:q-1.63,yaw:n.rotation.y-P.yaw,gallery:P.s>_.end+5})};let Tt=0,Lt=!1,St=!1,Ot=1,Gt=!0,ce=!1,L=!1,g=performance.now(),A=null,U=new Set,k=bt("pad"),F=0,st=0;function nt(){M.color.set(Lt?16753492:16769710),M.intensity=Lt?3.35:4.2,b.color.set(Lt?8491215:12835070),b.groundColor.set(Lt?13465686:16767662),b.intensity=Lt?.57:.98,tt(Lt),m.emissive.set(Lt?5401766:16774091),m.emissiveIntensity=Lt?.31:.68,m.color.set(Lt?3690360:15329229),e.backgroundIntensity=Lt?1.44:1.03,e.environmentIntensity=Lt?.21:.4,y.material.uniforms.sunset.value=+Lt,o.windowLight.value=+Lt,e.backgroundRotation.y=Lt?-1.9:0,bt("light").textContent=Lt?"\u663C\u666F":"\u5915\u666F",document.body.dataset.dusk=String(Lt),Gt=!0}function ot(){let X=innerWidth,q=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,1480/X,1170/q,1.65)),t.setSize(X,q,!1),n.aspect=X/q,n.fov=X<q?80:62,n.updateProjectionMatrix(),Gt=!0}function rt(){Tt=0,St=!1,bt("auto").textContent="\u25B6 \u81EA\u52D5\u3067\u6B69\u304F"}function $(){(lt||xt)&&(K(!1),xt=0),yt(),te(null),P.yaw=P.pitch=P.side=0,L=!1,bt("air").setAttribute("aria-pressed",!1),Gt=!0}function pt(X){let[,q,ct]=I[X];rt(),$(),Object.assign(P,{s:q,room:ct}),X||(P.yaw=Ca/2,P.pitch=.161),X===1&&(P.pitch=.036),X===4&&(P.yaw=-1.76,P.pitch=-.142),X===5&&(P.pitch=.17),X===6&&(P.pitch=.055,P.yaw=.54),ct&&(P.yaw=Ca/2-.29,P.pitch=-.115)}for(let[X,[q]]of I.entries()){let ct=document.createElement("button");ct.textContent=q,ct.onclick=()=>pt(X),N.push(ct),document.querySelector("nav").append(ct)}function Dt(X){if(P.room>0){let q=Math.min(X,P.room);P.room=hn(P.room-q,0,8.27),X-=q}P.s=hn(P.s+X,0,w),P.s===w&&rt(),Gt=!0}bt("auto").onclick=()=>{if(yt(),St)return rt();ut&&($(),P.room=0),P.s>=w&&pt(0),Tt=0,St=!0,bt("auto").textContent="\u2161 \u4E00\u6642\u505C\u6B62"},bt("street").onclick=rt,bt("aim").onclick=$,bt("air").onclick=()=>{yt(),L=!L,bt("air").setAttribute("aria-pressed",L),Gt=!0},bt("light").onclick=()=>{Lt=!Lt,nt()},bt("speed").onclick=()=>{Ot=Ot===1?4:Ot===4?12:1,bt("speed").textContent=Ot===1?"\u7B49\u901F":Ot+"\u500D\u901F"},bt("door").onclick=()=>{yt(),rt(),Tt=P.room>3.67?-1:1},bt("photo").onclick=()=>document.body.classList.toggle("quiet"),V.oninput=()=>{rt(),$(),P.s=+V.value,P.room=0};function It(X,q,ct){D.fillStyle="#122d3a",D.fillRect(0,0,300,300),D.globalAlpha=.64;let _t=.297,Wt=150-X*_t,Ft=150-q*_t;D.drawImage(p,Wt,Ft,2048*_t,2048*_t),D.globalAlpha=1,D.save(),D.translate(Wt,Ft),D.scale(_t,_t),D.beginPath();for(let Se=0;Se<=w;Se+=4){let we=_.point(Se);D.lineTo(we.x,we.z)}D.lineWidth=12,D.strokeStyle="#172a30",D.stroke(),D.lineWidth=6,D.strokeStyle="#ffdb8b",D.stroke(),D.translate(X,q),D.scale(1.5,1.5),D.rotate(-ct),D.beginPath(),D.moveTo(0,-28),D.lineTo(19,20),D.lineTo(0,13),D.lineTo(-19,20),D.closePath(),D.lineWidth=5,D.strokeStyle="white",D.stroke(),D.fillStyle="#ed5324",D.fill(),D.restore(),D.font="600 21px system-ui",D.fillStyle="#fff",D.fillText("N",142,29)}function gt(X){let q=P.s,ct=q>_.end?q-_.end:0,_t=_.frame(Math.min(q,_.end),q>_.end-6?8:3),Wt=oe.smootherstep(At,0,1),Ft=oe.lerp(P.side-P.room,-5.3,Wt),Se=Wt*1.476,we=oe.smootherstep(xt,0,1),li=oe.radToDeg(2*Math.atan(Math.max(.245,.405/n.aspect)/.709)),tn=oe.lerp(oe.lerp(innerWidth<innerHeight?80:62,innerWidth<innerHeight?66:38,Wt),li,we);n.fov!==tn&&(n.fov=tn,n.updateProjectionMatrix());let en=ut?.x??_t.x+Ft*_t.sin+(ct+Se)*_t.cos,Dn=ut?.z??_t.z+Ft*_t.cos-(ct+Se)*_t.sin,_r=(ut?.height??_t.y)+1.63-.024*Wt+(X&&!ht.matches?ut?.021*Math.sin(ut.stride*6.1):.033*Math.sin((P.s+P.room)*8.2):0),Mn=(ut?.yaw??_t.yaw-Ca/2)+(1-Wt)*P.yaw,Ms=oe.lerp(hn(P.pitch+(ut?0:_t.slope*.65),-1.28,1.35),-.515,Wt);n.position.set(en,_r+(L?83:0),Dn),L&&n.position.add(new O(Math.sin(Mn)*55,0,Math.cos(Mn)*55)),!ut&&!L&&Math.abs(q-_.marks.\u5C55\u671B\u53F0)<8&&(n.position.y+=.38*oe.smootherstep(8-Math.abs(q-_.marks.\u5C55\u671B\u53F0),0,7));let Sn=_.frame(h,3);E.position.set(Sn.x-Sn.sin*7,Sn.y+2.73,Sn.z-Sn.cos*7);let Zn=_.frame(_.end,8);if(R.position.set(Zn.x+Zn.cos*18,Zn.y+4.53,Zn.z-Zn.sin*18),n.rotation.set(L?hn(P.pitch*.5-.315,-1.25,-.075):Ms,Mn,0,"YXZ"),we>0){n.position.lerp(new O(it.x,it.height+1.722,it.z),we);let Ln=new xn().setFromEuler(new je(-1.233,it.yaw,0,"YXZ"));n.quaternion.slerp(Ln,we)}(M.target.position.distanceTo(n.position)>9||Gt&&!X)&&(M.target.position.copy(n.position),M.position.copy(n.position).add(Lt?new O(9,5,50):new O(15,38,51)),t.shadowMap.needsUpdate=!0);for(let[Ln,hi]of u)hi.visible=Math.abs(Ln*72+36-q)<236||Math.hypot(_.point(Ln*72).x-en,_.point(Ln*72).z-Dn)<170;d.visible=q<230||L;let bn=!L&&(P.room>3.7||ct>5||!!ut?.station||!!ut?.book);S(q,Lt,ut?.book),x(q,pe),et.update(Math.abs(q-f)<22,z,ht.matches),E.intensity=oe.lerp(19,8,Wt),v(pe,q,Lt),J(pe/1e3,n.position),W(pe/1e3,Lt),at(pe,!!ut?.port,Gt&&!X);let Ra=q<_.streetEnd+5&&!L;c.render(pe,ut?.height??_t.y,Ra?bn?.39:Lt?1:.42:0,Gt&&!X),B.update(en,Dn,q,ut?.port,bn,L,!!ut?.book||P.room>3.7),s(bn,Lt,X,z,Wt),document.body.dataset.roam=ut?.port?"port":ut?"free":"guide",document.body.dataset.position=en.toFixed(2)+","+Dn.toFixed(2);let Ss=q<_.streetStart-10?0:q<_.streetEnd?1:q<_.marks.\u5C55\u671B\u53F0-53?2:q<_.end-88?3:4;bt("help").textContent=ct>4?"\u67B6\u7A7A\u306E\u5317\u658E\u5C55\u3000\u4F5C\u54C1\u753B\u50CF The Met, Public Domain":P.room>1?"\u5E97\u5185\u306E\u4E00\u4F8B\u3000\u2191 \u3067\u901A\u308A\u306B\u623B\u308B":Math.abs(q-h)<3?"\u2190 \u5DE6\u306E\u55AB\u8336\u5E97\u3078":"\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u56DE\u3059\u3000\u2191 \u2193 \u3067\u9053\u306A\u308A\u306B\u79FB\u52D5",bt("books").textContent=ut?.book?"\u901A\u308A\u306B\u623B\u308B":"\u53E4\u66F8\u5E97\u3078",bt("pier").textContent=ut?.port?"\u99C5\u3078\u623B\u308B":"\u685F\u6A4B\u3078",bt("spiral").hidden=Math.abs(P.s-_.marks.\u5C55\u671B\u53F0)>60,bt("read").hidden=!ut?.book||L,lt&&bt("pageNo").dataset.number!==String(et.page)&&(bt("pageNo").textContent=et.page+" / "+et.length,bt("pageNo").dataset.number=String(et.page),bt("folioTitle").textContent=et.title,bt("folioNote").textContent=et.note,bt("artwork").src=window.prints[et.page-1].src,bt("artwork").alt=window.prints[et.page-1].title),bt("prev").disabled=et.page===1,bt("next").disabled=et.page===et.length,bt("seat").hidden=L||P.room<3.7,bt("seat").textContent=dt?"\u5E2D\u3092\u7ACB\u3064":"\u5E2D\u306B\u7740\u304F",document.body.dataset.seated=String(At===1),bt("door").hidden=!!At||dt||!!ut||L||Math.abs(q-h)>7,bt("door").textContent=P.room>3.67?"\u901A\u308A\u3078\u623B\u308B":"\u55AB\u8336\u5E97\u306B\u5165\u308B",bt("place").textContent=ut?.book?"\u3057\u307E\u306A\u307F\u6587\u5EAB":ut?.spiral?"\u5C55\u671B\u53F0\u306E\u3089\u305B\u3093\u968E\u6BB5":ut?.station?"\u5C3E\u9053\u99C5 \u30B3\u30F3\u30B3\u30FC\u30B9":ut?.port?"\u5C3E\u9053\u6E2F":P.room>3.7?"\u672C\u901A\u308A\u306E\u55AB\u8336\u5E97":Jg[Ss],bt("alt").textContent=ut?.book?"\u67B6\u7A7A\u306E\u53E4\u66F8\u5E97\u3000\u30FB\u3000\u672C\u901A\u308A\u5546\u5E97\u8857":ut?.spiral?"\u5343\u5149\u5BFA\u516C\u5712\u3000\u30FB\u3000\u5C55\u671B\u6B69\u5ECA":ut?.port?"\u99C5\u524D\u5E83\u5834\u3000\u30FB\u3000\u6D77\u6CBF\u3044\u306E\u904A\u6B69\u9053":`${Math.round(q*ol).toLocaleString("ja-JP")} / ${Math.round(w*ol).toLocaleString("ja-JP")} m\u3000\u3000\u6A19\u9AD8 \u7D04 ${Math.round(ut?.height??_t.y)} m`,V.value=q,N.forEach((Ln,hi)=>Ln.setAttribute("aria-pressed",hi===2?P.room>3.7:hi===6?ct>5:!bn&&!ut?.port&&I[hi][3]===Ss)),ut&&(bt("help").textContent="\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u56DE\u3059\u3000WASD / \u5DE6\u30D1\u30C3\u30C9\u3067\u79FB\u52D5\u3000Shift \u3067\u65E9\u6B69\u304D"),dt&&(bt("help").textContent="\u55AB\u8336\u306E\u4E00\u4F8B\u3000\u81EA\u5BB6\u88FD\u30D7\u30EA\u30F3\u3068\u30AB\u30D5\u30A7\u30AA\u30EC"),lt&&(bt("help").textContent="\u845B\u98FE\u5317\u658E\u3000\u4F5C\u54C1\u753B\u50CF The Met, Public Domain"),bt("street").hidden=bn,bn||(bt("street").href=Nu(en,Dn,Mn,Ms)),It(en,Dn,Mn),document.body.dataset.at=String(Ss),document.body.dataset.indoor=String(bn),document.body.dataset.distance=q.toFixed(2),Gt=!1}let Ht=["KeyW","KeyS","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];addEventListener("keydown",X=>{if(lt){X.code==="Escape"&&(bt("enlarged").hidden?bt("closeBook").click():vt(!1)),X.code==="ArrowRight"&&bt("next").click(),X.code==="ArrowLeft"&&bt("prev").click();return}if(X.code==="ShiftLeft"||X.code==="ShiftRight"){U.add(X.code);return}X.code==="KeyF"&&!X.repeat&&!X.ctrlKey&&!X.metaKey&&!X.altKey&&bt("roam").click(),X.code==="KeyH"&&bt("photo").click(),!(!Ht.includes(X.code)||X.target===V&&X.code.startsWith("Arrow"))&&(X.preventDefault(),rt(),U.add(X.code))}),addEventListener("keyup",X=>U.delete(X.code)),addEventListener("blur",()=>{U.clear(),rt(),F=st=0}),k.onpointerdown=X=>{k.setPointerCapture(X.pointerId),k.onpointermove(X)},k.onpointermove=X=>{if(!k.hasPointerCapture(X.pointerId))return;rt();let q=k.getBoundingClientRect(),ct=X.clientX-q.left-q.width/2,_t=X.clientY-q.top-q.height/2,Wt=Math.max(24,Math.hypot(ct,_t));F=ct/Wt,st=-_t/Wt,k.firstChild.style.transform=`translate(${F*22}px,${-st*22}px)`},k.onlostpointercapture=()=>{F=st=0,k.firstChild.style.transform=""},i.onpointerdown=X=>{dt||lt||(i.setPointerCapture(X.pointerId),A=[X.clientX,X.clientY])},i.onpointermove=X=>{A&&(P.yaw-=(X.clientX-A[0])*.005,P.pitch=hn(P.pitch-(X.clientY-A[1])*.005,-1.34,1.34),A=[X.clientX,X.clientY],Gt=!0)},i.onlostpointercapture=()=>A=null;let G=(X,q)=>Number(U.has(X)||U.has(q)),ht=matchMedia("(prefers-reduced-motion: reduce)"),mt=0;function Ct(X){let q=hn((X-g)/1e3,0,.15);g=X,pe=X,z=q;let ct=St?1:st+G("KeyW","ArrowUp")-G("KeyS","ArrowDown"),_t=F+G("KeyD","ArrowRight")-G("KeyA","ArrowLeft");(ct||_t)&&(dt||At)&&yt(),xt!==Number(lt)&&(xt=ht.matches?Number(lt):hn(xt+q*(lt?1:-1),0,1),Gt=!0),et.turning&&(Gt=!0),At!==Number(dt)&&(At=ht.matches?Number(dt):hn(At+q*(dt?1:-1),0,1),Gt=!0);let Wt=!!(ct||_t||A||Tt);if(Tt){let Ft=1-Math.exp(-q*3.6);P.s+=(h-P.s)*Ft,P.side*=1-Ft,P.room=hn(P.room+Tt*q*2.25,0,5.72),P.yaw+=(Ca/2-.14-P.yaw)*Ft,P.pitch*=1-Ft,(P.room===5.72||P.room===0)&&(Tt=0),Gt=!0}if(ut){if(ct||_t){let Ft=q*(U.has("ShiftLeft")||U.has("ShiftRight")?4.8:2.54)/Math.max(1,Math.hypot(ct,_t)),Se=ut.yaw+P.yaw,we=Math.cos(Se),li=Math.sin(Se),{x:tn,z:en}=ut;vu(P,ut,Ft*(we*_t-li*ct),-Ft*(we*ct+li*_t),H),ut.stride+=Math.hypot(ut.x-tn,ut.z-en),P.s>w&&(P.s=w,te(null),P.yaw=0),Gt=!0}}else{if(ct){if(!A){let Ft=Math.exp(-q*1.55),Se=St?1-oe.smootherstep(Math.abs(P.s-_.marks.\u5C55\u671B\u53F0),4,30):0;P.yaw=P.yaw*Ft-1.59*Se*(1-Ft),P.pitch=P.pitch*Ft-.28*Se*(1-Ft)}Dt(q*1.65*ct*(P.room||P.s>_.end?1:Ot))}if(_t||ct){if(Math.abs(P.s-h)<2.3&&_t<0)P.s=h,P.room=hn(P.room-_t*q*2,0,8.27);else if(P.room>0)P.room=hn(P.room-_t*q*2,0,8.27);else{let Ft=P.s>_.end+14?Math.min(15,1.4+(P.s-_.end-14)*4):P.s>_.end-6?1.4:P.s>_.streetStart&&P.s<_.streetEnd?2.18:_.width(P.s)-.91;P.side=hn(P.side+_t*q*2,-Ft,Ft)}Gt=!0}}(Gt||Wt!==ce||!document.hidden&&!ht.matches&&X-mt>42)&&(gt(Wt),mt=X),ce=Wt,requestAnimationFrame(Ct)}addEventListener("resize",ot),ot(),nt(),location.hash==="#lanterns"||window.plan?.start===8?(pt(1),Lt=!0,nt()):location.hash==="#coffee"?(pt(2),dt=!0,At=1):location.hash==="#books"||window.plan?.start===9?Nt():window.plan?.start===7||location.hash==="#port"?kt():pt(window.plan?.start||0),gt(!1),bt("wait").hidden=!0,requestAnimationFrame(Ct)}Kg().catch(i=>{console.error(i),bt("wait").textContent="\u8857\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\u3002WebGL 2\u3068\u5730\u5F62\u30D5\u30A1\u30A4\u30EB\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"});})();
