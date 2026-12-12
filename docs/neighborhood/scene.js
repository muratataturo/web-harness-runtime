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
 */var kl=0,pc=1,Vl=2;var mc=1,vo=2,wn=3,Fn=0,Re=1,he=2,kn=0,fi=1,er=2,gc=3,_c=4,Hl=5,Kn=100,Gl=101,Wl=102,Xl=103,ql=104,Yl=200,Zl=201,$l=202,Jl=203,Vr=204,Hr=205,Kl=206,Ql=207,jl=208,th=209,eh=210,nh=211,ih=212,sh=213,rh=214,yo=0,Mo=1,So=2,pi=3,bo=4,wo=5,To=6,Eo=7,Ao=0,oh=1,ah=2,Vn=0,ch=1,lh=2,hh=3,uh=4,dh=5,fh=6,ph=7;var xc=300,yi=301,Mi=302,Co=303,Ro=304,nr=306,Gr=1e3,$n=1001,Wr=1002,He=1003,mh=1004;var ir=1005;var un=1006,Io=1007;var ni=1008;var mn=1009,vc=1010,yc=1011,cs=1012,Po=1013,ii=1014,gn=1015,ls=1016,Lo=1017,Do=1018,hs=1020,Mc=35902,Sc=35899,bc=1021,wc=1022,sn=1023,Zi=1026,us=1027,Uo=1028,No=1029,Tc=1030,Fo=1031;var Bo=1033,sr=33776,rr=33777,or=33778,ar=33779,Oo=35840,zo=35841,ko=35842,Vo=35843,Ho=36196,Go=37492,Wo=37496,Xo=37808,qo=37809,Yo=37810,Zo=37811,$o=37812,Jo=37813,Ko=37814,Qo=37815,jo=37816,ta=37817,ea=37818,na=37819,ia=37820,sa=37821,ra=36492,oa=36494,aa=36495,ca=36283,la=36284,ha=36285,ua=36286;var Ls=2300,Xr=2301,zr=2302,rc=2400,oc=2401,ac=2402;var gh=3200,da=3201;var fa=0,_h=1,Hn="",_e="srgb",mi="srgb-linear",Ds="linear",ee="srgb";var di=7680;var cc=519,xh=512,vh=513,yh=514,Ec=515,Mh=516,Sh=517,bh=518,wh=519,qr=35044;var Ac="300 es",hn=2e3,Us=2001;var Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,Yr=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),C=Math.atan2(A,p*w);m=Math.sin(m*C)/A,a=Math.sin(a*C)/A}let y=a*w;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new P,dl=new dn,Ht=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],w=s[1],b=s[4],y=s[7],A=s[2],C=s[5],R=s[8];return r[0]=o*_+a*w+l*A,r[3]=o*m+a*b+l*C,r[6]=o*p+a*y+l*R,r[1]=c*_+h*w+u*A,r[4]=c*m+h*b+u*C,r[7]=c*p+h*y+u*R,r[2]=f*_+d*w+g*A,r[5]=f*m+d*b+g*C,r[8]=f*p+d*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new Ht;function Cc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $i(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=$i("canvas");return i.style.display="block",i}var fl={};function Ji(i){i in fl||(fl[i]=!0,console.warn(i))}function Eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){let i={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mi]:{primaries:t,whitePoint:n,transfer:Ds,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),i}var $t=ku();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=$i("canvas")),Ri.width=t.width,Ri.height=t.height;let s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$i("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vu=0,Ki=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hu=0,Fa=new P,Ce=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=un,o=ni,a=sn,l=mn,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Jn(),this.name="",this.source=new Ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=xc;Ce.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,A=(p+1)/2,C=(h+f)/4,R=(u+_)/4,L=(g+m)/4;return b>y&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=R/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$r=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ki(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends $r{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ns=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),mr.subVectors(this.max,Ms),Ii.subVectors(t.a,Ms),Pi.subVectors(t.b,Ms),Li.subVectors(t.c,Ms),Gn.subVectors(Pi,Ii),Wn.subVectors(Li,Pi),ci.subVectors(Ii,Li);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ci.z,ci.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ci.z,0,-ci.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ci.y,ci.x,0];return!Ba(e,Ii,Pi,Li,mr)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,Ii,Pi,Li,mr))?!1:(gr.crossVectors(Gn,Wn),e=[gr.x,gr.y,gr.z],Ba(e,Ii,Pi,Li,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new P,new P,new P,new P,new P,new P,new P,new P],an=new P,pr=new Sn,Ii=new P,Pi=new P,Li=new P,Gn=new P,Wn=new P,ci=new P,Ms=new P,mr=new P,gr=new P,li=new P;function Ba(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){li.fromArray(i,r);let a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gu=new Sn,Ss=new P,Oa=new P,On=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Oa)),this.expandByPoint(Ss.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},In=new P,za=new P,_r=new P,Xn=new P,ka=new P,xr=new P,Va=new P,Qi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=Xn.dot(this.direction),l=-Xn.dot(_r),c=Xn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(za).addScaledVector(_r,f),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),xr.subVectors(n,t),Va.crossVectors(ka,xr);let o=this.direction.dot(Va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);let l=a*this.direction.dot(xr.crossVectors(Xn,xr));if(l<0)return null;let c=a*this.direction.dot(ka.cross(Xn));if(c<0||l+c>o)return null;let h=-a*Xn.dot(Va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wu,t,Xu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),qn.crossVectors(n,Ye),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),qn.crossVectors(n,Ye)),qn.normalize(),vr.crossVectors(Ye,qn),s[0]=qn.x,s[4]=vr.x,s[8]=Ye.x,s[1]=qn.y,s[5]=vr.y,s[9]=Ye.y,s[2]=qn.z,s[6]=vr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],b=n[7],y=n[11],A=n[15],C=s[0],R=s[4],L=s[8],S=s[12],x=s[1],E=s[5],N=s[9],D=s[13],B=s[2],V=s[6],k=s[10],J=s[14],H=s[3],Q=s[7],Y=s[11],tt=s[15];return r[0]=o*C+a*x+l*B+c*H,r[4]=o*R+a*E+l*V+c*Q,r[8]=o*L+a*N+l*k+c*Y,r[12]=o*S+a*D+l*J+c*tt,r[1]=h*C+u*x+f*B+d*H,r[5]=h*R+u*E+f*V+d*Q,r[9]=h*L+u*N+f*k+d*Y,r[13]=h*S+u*D+f*J+d*tt,r[2]=g*C+_*x+m*B+p*H,r[6]=g*R+_*E+m*V+p*Q,r[10]=g*L+_*N+m*k+p*Y,r[14]=g*S+_*D+m*J+p*tt,r[3]=w*C+b*x+y*B+A*H,r[7]=w*R+b*E+y*V+A*Q,r[11]=w*L+b*N+y*k+A*Y,r[15]=w*S+b*D+y*J+A*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,A=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,C=e*w+n*b+s*y+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=w*R,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*R,t[4]=b*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*R,t[8]=y*R,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*R,t[12]=A*R,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,w=l*c,b=l*h,y=l*u,A=n.x,C=n.y,R=n.z;return s[0]=(1-(_+p))*A,s[1]=(d+y)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+b)*R,s[9]=(m-w)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);let c=1/r,h=1/o,u=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===hn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Us)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===hn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Us)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Di=new P,cn=new jt,Wu=new P(0,0,0),Xu=new P(1,1,1),qn=new P,vr=new P,Ye=new P,gl=new jt,_l=new dn,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qu=0,xl=new P,Ui=new dn,Pn=new jt,yr=new P,bs=new P,Yu=new P,Zu=new dn,vl=new P(1,0,0),yl=new P(0,1,0),Ml=new P(0,0,1),Sl={type:"added"},$u={type:"removed"},Ni={type:"childadded",child:null},Ha={type:"childremoved",child:null},Me=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new en,n=new dn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(Ml,t)}translateOnAxis(t,e){return xl.copy(t).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(Ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(bs,yr,this.up):Pn.lookAt(yr,bs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($u),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Me.DEFAULT_UP=new P(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new P,Ln=new P,Ga=new P,Dn=new P,Fi=new P,Bi=new P,bl=new P,Wa=new P,Xa=new P,qa=new P,Ya=new xe,Za=new xe,$a=new xe,Un=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),Ln.subVectors(n,e),Ga.subVectors(t,e);let o=ln.dot(ln),a=ln.dot(Ln),l=ln.dot(Ga),c=Ln.dot(Ln),h=Ln.dot(Ga),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ya.setScalar(0),Za.setScalar(0),$a.setScalar(0),Ya.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(Za,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Ln.subVectors(t,e),ln.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fi.subVectors(s,n),Bi.subVectors(r,n),Wa.subVectors(t,n);let l=Fi.dot(Wa),c=Bi.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,s);let h=Fi.dot(Xa),u=Bi.dot(Xa);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fi,o);qa.subVectors(t,r);let d=Fi.dot(qa),g=Bi.dot(qa);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Bi,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return bl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(bl,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Fi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=zu(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return $t.workingToColorSpace(Le.copy(this),t),Math.round(qt(Le.r*255,0,255))*65536+Math.round(qt(Le.g*255,0,255))*256+Math.round(qt(Le.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=_e){$t.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Mr);let n=La(Yn.h,Mr.h,e),s=La(Yn.s,Mr.s,e),r=La(Yn.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Ut;Ut.NAMES=Ah;var Ju=0,fn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=fi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vr,this.blendDst=Hr,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vr&&(n.blendSrc=this.blendSrc),this.blendDst!==Hr&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pn=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new P,Sr=new _t,Ku=0,le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ku++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qr,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qr&&(t.usage=this.usage),t}};var Fs=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bs=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qu=0,tn=new jt,Ka=new Me,Oi=new P,Ze=new Sn,ws=new Sn,Ee=new P,fe=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cc(t)?Bs:Fs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ze.min,ws.min),Ze.expandByPoint(Ee),Ee.addVectors(Ze.max,ws.max),Ze.expandByPoint(Ee)):(Ze.expandByPoint(ws.min),Ze.expandByPoint(ws.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ee.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(t,c),Ee.add(Oi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let c=new P,h=new P,u=new P,f=new _t,d=new _t,g=new _t,_=new P,m=new P;function p(L,S,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[L].add(_),a[S].add(_),a[x].add(_),l[L].add(m),l[S].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){let x=w[L],E=x.start,N=x.count;for(let D=E,B=E+N;D<B;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new P,y=new P,A=new P,C=new P;function R(L){A.fromBufferAttribute(s,L),C.copy(A);let S=a[L];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(C,S);let E=y.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,E)}for(let L=0,S=w.length;L<S;++L){let x=w[L],E=x.start,N=x.count;for(let D=E,B=E+N;D<B;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new le(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wl=new jt,hi=new Qi,br=new On,Tl=new P,wr=new P,Tr=new P,Er=new P,Qa=new P,Ar=new P,El=new P,Cr=new P,Wt=class extends Me{constructor(t=new fe,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Qa.fromBufferAttribute(u,t),o?Ar.addScaledVector(Qa,h):Ar.addScaledVector(Qa.sub(e),h))}e.add(Ar)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(br.containsPoint(hi.origin)===!1&&(hi.intersectSphere(br,Tl)===null||hi.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(wl.copy(r).invert(),hi.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,A=b;y<A;y+=3){let C=a.getX(y),R=a.getX(y+1),L=a.getX(y+2);s=Rr(this,p,t,n,c,h,u,C,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Rr(this,o,t,n,c,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,A=b;y<A;y+=3){let C=y,R=y+1,L=y+2;s=Rr(this,p,t,n,c,h,u,C,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=m,b=m+1,y=m+2;s=Rr(this,o,t,n,c,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ju(i,t,e,n,s,r,o,a){let l;if(t.side===Re?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fn,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:i}}function Rr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wr),i.getVertexPosition(l,Tr),i.getVertexPosition(c,Er);let h=ju(i,t,e,n,wr,Tr,Er,El);if(h){let u=new P;Un.getBarycoord(El,wr,Tr,Er,u),s&&(h.uv=Un.getInterpolatedAttribute(s,a,l,c,u,new _t)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,l,c,u,new _t)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Un.getNormal(wr,Tr,Er,f.normal),h.face=f,h.barycoord=u}return h}var ze=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(_,m,p,w,b,y,A,C,R,L,S){let x=y/R,E=A/L,N=y/2,D=A/2,B=C/2,V=R+1,k=L+1,J=0,H=0,Q=new P;for(let Y=0;Y<k;Y++){let tt=Y*E-D;for(let ot=0;ot<V;ot++){let pt=ot*x-N;Q[_]=pt*w,Q[m]=tt*b,Q[p]=B,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=C>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ot/R),u.push(1-Y/L),J+=1}}for(let Y=0;Y<L;Y++)for(let tt=0;tt<R;tt++){let ot=f+tt+V*Y,pt=f+tt+V*(Y+1),bt=f+(tt+1)+V*(Y+1),Ot=f+(tt+1)+V*Y;l.push(ot,pt,Ot),l.push(pt,bt,Ot),H+=6}a.addGroup(d,H,S),d+=H,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Ch={clone:Si,merge:Ne},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Os=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new P,Al=new _t,Cl=new _t,Ae=class extends Os{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Al,Cl),e.subVectors(Cl,Al)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zi=-90,ki=1,Kr=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ae(zi,ki,t,e);s.layers=this.layers,this.add(s);let r=new Ae(zi,ki,t,e);r.layers=this.layers,this.add(r);let o=new Ae(zi,ki,t,e);o.layers=this.layers,this.add(o);let a=new Ae(zi,ki,t,e);a.layers=this.layers,this.add(a);let l=new Ae(zi,ki,t,e);l.layers=this.layers,this.add(l);let c=new Ae(zi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zs=class extends Ce{constructor(t=[],e=yi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qr=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:kn});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=un),new Kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pe=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(id)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ks=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vs=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qr,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Be=new P,es=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ns=class extends fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vi,Ts=new P,Hi=new P,Gi=new P,Wi=new _t,Es=new _t,Rh=new jt,Ir=new P,As=new P,Pr=new P,Rl=new _t,ja=new _t,Il=new _t,Gs=class extends Me{constructor(t=new ns){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hs(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new es(n,3,0,!1)),Vi.setAttribute("uv",new es(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Rh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Lr(Ir.set(-.5,-.5,0),Gi,o,Hi,s,r),Lr(As.set(.5,-.5,0),Gi,o,Hi,s,r),Lr(Pr.set(.5,.5,0),Gi,o,Hi,s,r),Rl.set(0,0),ja.set(1,0),Il.set(1,1);let a=t.ray.intersectTriangle(Ir,As,Pr,!1,Ts);if(a===null&&(Lr(As.set(-.5,.5,0),Gi,o,Hi,s,r),ja.set(0,1),a=t.ray.intersectTriangle(Ir,Pr,As,!1,Ts),a===null))return;let l=t.ray.origin.distanceTo(Ts);l<t.near||l>t.far||e.push({distance:l,point:Ts.clone(),uv:Un.getInterpolation(Ts,Ir,As,Pr,Rl,ja,Il,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lr(i,t,e,n,s,r){Wi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*Wi.x-s*Wi.y,Es.y=s*Wi.x+r*Wi.y):Es.copy(Wi),i.copy(t),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(Rh)}var jr=class extends Ce{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,h=He,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xi=new jt,Pl=new jt,Dr=[],Ll=new Sn,sd=new jt,Cs=new Wt,Rs=new On,gi=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Ll.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(Ll)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Rs.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Pl.multiplyMatrices(n,Xi),Cs.matrixWorld=Pl,Cs.raycast(t,Dr);for(let o=0,a=Dr.length;o<a;o++){let l=Dr[o];l.instanceId=r,l.object=this,e.push(l)}Dr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,Uo,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tc=new P,rd=new P,od=new Ht,yn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||od.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new On,ad=new _t(.5,.5),Ur=new P,is=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],w=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,p-g,A-w).normalize(),s[1].setComponents(c+o,d+h,p+g,A+w).normalize(),s[2].setComponents(c+a,d+u,p+_,A+b).normalize(),s[3].setComponents(c-a,d-u,p-_,A-b).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,A-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-y).normalize(),e===hn)s[5].setComponents(c+l,d+f,p+m,A+y).normalize();else if(e===Us)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);let e=ad.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jn=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dl=new jt,lc=new Qi,Nr=new On,Fr=new P,_i=class extends Me{constructor(t=new fe,e=new jn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,t.ray.intersectsSphere(Nr)===!1)return;Dl.copy(s).invert(),lc.copy(t.ray).applyMatrix4(Dl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Fr.fromBufferAttribute(u,m),Ul(Fr,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Fr.fromBufferAttribute(u,g),Ul(Fr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ul(i,t,e,n,s,r,o){let a=lc.distanceSqToPoint(i);if(a<e){let l=new P;lc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $e=class extends Ce{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends Ce{constructor(t,e,n=ii,s,r,o,a=He,l=He,c,h=Zi,u=1){if(h!==Zi&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xs=class extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var bn=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function w(){let y=new P,A=new P,C=0,R=(e-t)/n;for(let L=0;L<=r;L++){let S=[],x=L/r,E=x*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,B=D*l+a,V=Math.sin(B),k=Math.cos(B);A.x=E*V,A.y=-x*n+m,A.z=E*k,u.push(A.x,A.y,A.z),y.set(V,R,k).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-x),S.push(g++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let x=_[S][L],E=_[S+1][L],N=_[S+1][L+1],D=_[S][L+1];(t>0||S!==0)&&(h.push(x,E,D),C+=3),(e>0||S!==r-1)&&(h.push(E,N,D),C+=3)}c.addGroup(p,C,0),p+=C}function b(y){let A=g,C=new _t,R=new P,L=0,S=y===!0?t:e,x=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let E=g;for(let N=0;N<=s;N++){let B=N/s*l+a,V=Math.cos(B),k=Math.sin(B);R.x=S*k,R.y=m*x,R.z=S*V,u.push(R.x,R.y,R.z),f.push(0,x,0),C.x=V*.5+.5,C.y=k*.5*x+.5,d.push(C.x,C.y),g++}for(let N=0;N<s;N++){let D=A+N,B=E+N;y===!0?h.push(B,B+1,D):h.push(B+1,B,D),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new jt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},to=class extends qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Br=new P,ec=new Ic,nc=new Ic,ic=new Ic,ss=class extends nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Br.subVectors(s[0],s[1]).add(s[0]),c=Br);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Br),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),nc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),ic.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ec.calc(l),nc.calc(l),ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function cd(i,t){let e=1-i;return e*e*t}function ld(i,t){return 2*(1-i)*i*t}function hd(i,t){return i*i*t}function Is(i,t,e,n){return cd(i,t)+ld(i,e)+hd(i,n)}function ud(i,t){let e=1-i;return e*e*e*t}function dd(i,t){let e=1-i;return 3*e*e*i*t}function fd(i,t){return 3*(1-i)*i*i*t}function pd(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return ud(i,t)+dd(i,e)+fd(i,n)+pd(i,s)}var eo=class extends nn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends nn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y),Ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends nn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends nn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends nn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Is(t,s.x,r.x,o.x),Is(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ys=class extends nn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Is(t,s.x,r.x,o.x),Is(t,s.y,r.y,o.y),Is(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nl(a,l.x,c.x,h.x,u.x),Nl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},md=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:ss,CubicBezierCurve:eo,CubicBezierCurve3:no,EllipseCurve:qs,LineCurve:io,LineCurve3:so,QuadraticBezierCurve:ro,QuadraticBezierCurve3:Ys,SplineCurve:oo});var be=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let b=0;b<c;b++){let y=b*u-r;g.push(y,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,y=w+c*(p+1),A=w+1+c*(p+1),C=w+1+c*p;d.push(b,y,C),d.push(y,A,C)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ue=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let w=[],b=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let C=A/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+y,1-b),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let b=h[p][w+1],y=h[p][w],A=h[p+1][w],C=h[p+1][w+1];(p!==0||o>0)&&d.push(b,y,C),(p!==n-1||l<Math.PI)&&d.push(y,A,C)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;o.push(_,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zs=class i extends fe{constructor(t=new Ys(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new _t,h=new P,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),w(),p()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],A=o.binormals[b];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,L=Math.sin(R),S=-Math.cos(R);l.x=S*y.x+L*A.x,l.y=S*y.y+L*A.y,l.z=S*y.z+L*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let A=(s+1)*(b-1)+(y-1),C=(s+1)*b+(y-1),R=(s+1)*b+y,L=(s+1)*(b-1)+y;g.push(A,C,L),g.push(C,R,L)}}function w(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new md[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var rs=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oe=class extends fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},os=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},co=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:r=t,a=2*e-n;break;case ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:o=t,l=2*n-e;break;case ac:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+w*o[c+A]+b*o[l+A]+y*o[u+A];return r}},lo=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ho=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new co(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case zr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return zr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Xr;var ti=class extends Je{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Ls;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},$s=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Je{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ls;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="vector";var kr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},go=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ih=new go,as=class{constructor(t){this.manager=t!==void 0?t:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi=new WeakMap,_o=class extends as{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=kr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=qi.get(o);u===void 0&&(u=[],qi.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=$i("img");function l(){h(),e&&e(this);let u=qi.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}qi.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),kr.remove(`image:${t}`);let f=qi.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}qi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kr.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Js=class extends as{constructor(t){super(t)}load(t,e,n,s){let r=new Ce,o=new _o(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ks=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qs=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sc=new jt,Fl=new P,Bl=new P,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fl),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vi=class extends Os{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uc=class extends hc{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xo=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pc="\\[\\]\\.:\\/",_d=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",xd="[^"+Pc.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",Lc),yd=/(WCOD+)?/.source.replace("WCOD",xd),Md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Sd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),bd=new RegExp("^"+vd+yd+Md+Sd+"$"),wd=["material","materials","bones","map"],dc=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(t){let e=bd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=dc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);var Ol=new jt,tr=class{constructor(t,e,n=0,s=1/0){this.ray=new Qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ol.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ol),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(zl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fc(t[s],this,n,e);return n.sort(zl),n}};function zl(i,t){return i.distance-t.distance}function fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fc(r[o],t,e,!0)}}function Dc(i,t,e,n){let s=Td(n);switch(e){case bc:return i*t;case Uo:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Tc:return i*t*2/s.components*s.byteLength;case Fo:return i*t*2/s.components*s.byteLength;case wc:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case Bo:return i*t*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case ko:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ra:case oa:case aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ca:case la:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Td(i){switch(i){case mn:case vc:return{byteLength:1,components:1};case cs:case yc:case ls:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case ii:case Po:case gn:return{byteLength:4,components:1};case Mc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Id(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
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
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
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
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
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
}`,Bp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,Vp=`varying vec3 vWorldDirection;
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
}`,Gp=`uniform float scale;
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Pd,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Bd,aomap_pars_fragment:Od,batching_pars_vertex:zd,batching_vertex:kd,begin_vertex:Vd,beginnormal_vertex:Hd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:$d,color_fragment:Jd,color_pars_fragment:Kd,color_pars_vertex:Qd,color_vertex:jd,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:of,emissivemap_pars_fragment:af,colorspace_fragment:cf,colorspace_pars_fragment:lf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:wf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:_f,fog_pars_fragment:xf,gradientmap_pars_fragment:vf,lightmap_pars_fragment:yf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:Sf,lights_pars_begin:bf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Af,lights_phong_pars_fragment:Cf,lights_physical_fragment:Rf,lights_physical_pars_fragment:If,lights_fragment_begin:Pf,lights_fragment_maps:Lf,lights_fragment_end:Df,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Bf,map_fragment:Of,map_pars_fragment:zf,map_particle_fragment:kf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:Zf,normal_fragment_begin:$f,normal_fragment_maps:Jf,normal_pars_fragment:Kf,normal_pars_vertex:Qf,normal_vertex:jf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:op,premultiplied_alpha_fragment:ap,project_vertex:cp,dithering_fragment:lp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:xp,skinning_vertex:vp,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:bp,tonemapping_pars_fragment:wp,transmission_fragment:Tp,transmission_pars_fragment:Ep,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Ip,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Bp,depth_frag:Op,distanceRGBA_vert:zp,distanceRGBA_frag:kp,equirect_vert:Vp,equirect_frag:Hp,linedashed_vert:Gp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:$p,meshmatcap_frag:Jp,meshnormal_vert:Kp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:om,shadow_vert:am,shadow_frag:cm,sprite_vert:lm,sprite_frag:hm},ut={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Tn={basic:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ne([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ne([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ne([ut.points,ut.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ne([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ne([ut.common,ut.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ne([ut.sprite,ut.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ne([ut.common,ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ne([ut.lights,ut.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Tn.physical={uniforms:Ne([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var pa={r:0,b:0,g:0},bi=new en,um=new jt;function dm(i,t,e,n,s,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function _(b){let y=!1,A=g(b);A===null?p(a,l):A&&A.isColor&&(p(A,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===nr)?(h===void 0&&(h=new Wt(new ze(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Si(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(y.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(bi)),h.material.toneMapped=$t.getTransfer(A.colorSpace)!==ee,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Wt(new be(2,2),new De({name:"BackgroundMaterial",uniforms:Si(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=$t.getTransfer(A.colorSpace)!==ee,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(pa,Rc(i)),n.buffers.color.setClear(pa.r,pa.g,pa.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m,dispose:w}}function fm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,E,N,D,B){let V=!1,k=u(D,N,E);r!==k&&(r=k,c(r.object)),V=d(x,D,N,B),V&&g(x,D,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(x,E,N,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,E,N){let D=N.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let V=B[E.id];V===void 0&&(V={},B[E.id]=V);let k=V[D];return k===void 0&&(k=f(l()),V[D]=k),k}function f(x){let E=[],N=[],D=[];for(let B=0;B<e;B++)E[B]=0,N[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:D,object:x,attributes:{},index:null}}function d(x,E,N,D){let B=r.attributes,V=E.attributes,k=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let Y=B[H],tt=V[H];if(tt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor)),Y===void 0||Y.attribute!==tt||tt&&Y.data!==tt.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(x,E,N,D){let B={},V=E.attributes,k=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let Y=V[H];Y===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor));let tt={};tt.attribute=Y,Y&&Y.data&&(tt.data=Y.data),B[H]=tt,k++}r.attributes=B,r.attributesNum=k,r.index=D}function _(){let x=r.newAttributes;for(let E=0,N=x.length;E<N;E++)x[E]=0}function m(x){p(x,0)}function p(x,E){let N=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;N[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),B[x]!==E&&(i.vertexAttribDivisor(x,E),B[x]=E)}function w(){let x=r.newAttributes,E=r.enabledAttributes;for(let N=0,D=E.length;N<D;N++)E[N]!==x[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function b(x,E,N,D,B,V,k){k===!0?i.vertexAttribIPointer(x,E,N,B,V):i.vertexAttribPointer(x,E,N,D,B,V)}function y(x,E,N,D){_();let B=D.attributes,V=N.getAttributes(),k=E.defaultAttributeValues;for(let J in V){let H=V[J];if(H.location>=0){let Q=B[J];if(Q===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let Y=Q.normalized,tt=Q.itemSize,ot=t.get(Q);if(ot===void 0)continue;let pt=ot.buffer,bt=ot.type,Ot=ot.bytesPerElement,$=bt===i.INT||bt===i.UNSIGNED_INT||Q.gpuType===Po;if(Q.isInterleavedBufferAttribute){let j=Q.data,lt=j.stride,Rt=Q.offset;if(j.isInstancedInterleavedBuffer){for(let xt=0;xt<H.locationSize;xt++)p(H.location+xt,j.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<H.locationSize;xt++)m(H.location+xt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let xt=0;xt<H.locationSize;xt++)b(H.location+xt,tt/H.locationSize,bt,Y,lt*Ot,(Rt+tt/H.locationSize*xt)*Ot,$)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,Q.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let j=0;j<H.locationSize;j++)b(H.location+j,tt/H.locationSize,bt,Y,tt*Ot,tt/H.locationSize*j*Ot,$)}}else if(k!==void 0){let Y=k[J];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(H.location,Y);break;case 3:i.vertexAttrib3fv(H.location,Y);break;case 4:i.vertexAttrib4fv(H.location,Y);break;default:i.vertexAttrib1fv(H.location,Y)}}}}w()}function A(){L();for(let x in n){let E=n[x];for(let N in E){let D=E[N];for(let B in D)h(D[B].object),delete D[B];delete E[N]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let N in E){let D=E[N];for(let B in D)h(D[B].object),delete D[B];delete E[N]}delete n[x.id]}function R(x){for(let E in n){let N=n[E];if(N[x.id]===void 0)continue;let D=N[x.id];for(let B in D)h(D[B].object),delete D[B];delete N[x.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function pm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==gn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:C}}function gm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,b=w*4,y=p.clippingState||null;l.value=y,y=h(g,f,b,d);for(let A=0;A!==b;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function _m(i){let t=new WeakMap;function e(o,a){return a===Co?o.mapping=yi:a===Ro&&(o.mapping=Mi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Co||a===Ro)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fs=4,Ph=[.125,.215,.35,.446,.526,.582],Ei=20,Uc=new vi,Lh=new Ut,Nc=null,Fc=0,Bc=0,Oc=!1,Ti=(1+Math.sqrt(5))/2,ds=1/Ti,Dh=[new P(-Ti,ds,0),new P(Ti,ds,0),new P(-ds,0,Ti),new P(ds,0,Ti),new P(0,Ti,-ds),new P(0,Ti,ds),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],xm=new P,_a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=xm}=r;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Fc,Bc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yi||t.mapping===Mi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:ls,format:sn,colorSpace:mi,depthBuffer:!1},s=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(r)),this._blurMaterial=ym(r,t,e)}return s}_compileMaterial(t){let e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,Uc)}_sceneToCubeUV(t,e,n,s,r){let l=new Ae(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Lh),u.toneMapping=Vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new pn({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),m=new Wt(new ze,_),p=!1,w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,p=!0):(_.color.copy(Lh),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let A=this._cubeSize;ma(s,y*A,b>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===yi||t.mapping===Mi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ma(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dh[(s-r-1)%Dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Wt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ei-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let p=[],w=0;for(let R=0;R<Ei;++R){let L=R/_,S=Math.exp(-L*L/2);p.push(S),R===0?w+=S:R<m&&(w+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let y=this._sizeLods[s],A=3*y*(s>b-fs?s-b+fs:0),C=4*(this._cubeSize-y);ma(e,A,C,3*y,2*y),l.setRenderTarget(e),l.render(u,Uc)}};function vm(i){let t=[],e=[],n=[],s=i,r=i-fs+1+Ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-fs?l=Ph[o-i+fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,L=C>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];w.set(S,_*g*C),b.set(f,m*g*C);let x=[C,C,C,C,C,C];y.set(x,p*g*C)}let A=new fe;A.setAttribute("position",new le(w,_)),A.setAttribute("uv",new le(b,m)),A.setAttribute("faceIndex",new le(y,p)),t.push(A),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(i,t,e){let n=new Oe(i,t,e);return n.texture.mapping=nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ym(i,t,e){let n=new Float32Array(Ei),s=new P(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Nh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Fh(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Mm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Co||l===Ro,h=l===yi||l===Mi;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new _a(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _a(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Sm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let w=d.array;_=d.version;for(let b=0,y=w.length;b<y;b+=3){let A=w[b+0],C=w[b+1],R=w[b+2];f.push(A,C,C,R,R,A)}}else if(g!==void 0){let w=g.array;_=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let A=b+0,C=b+1,R=b+2;f.push(A,C,C,R,R,A)}}else return;let m=new(Cc(f)?Bs:Fs)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*A*4*u),R=new Ns(C,y,A,u);R.type=gn,R.needsUpdate=!0;let L=b*4;for(let x=0;x<u;x++){let E=m[x],N=p[x],D=w[x],B=y*A*4*x;for(let V=0;V<E.count;V++){let k=V*L;d===!0&&(s.fromBufferAttribute(E,V),C[B+k+0]=s.x,C[B+k+1]=s.y,C[B+k+2]=s.z,C[B+k+3]=0),g===!0&&(s.fromBufferAttribute(N,V),C[B+k+4]=s.x,C[B+k+5]=s.y,C[B+k+6]=s.z,C[B+k+7]=0),_===!0&&(s.fromBufferAttribute(D,V),C[B+k+8]=s.x,C[B+k+9]=s.y,C[B+k+10]=s.z,C[B+k+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new _t(y,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Am(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var eu=new Ce,Bh=new Ws(1,1),nu=new Ns,iu=new Jr,su=new zs,Oh=[],zh=[],kh=new Float32Array(16),Vh=new Float32Array(9),Hh=new Float32Array(4);function ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function va(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),Te(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Te(e,n)}}function Um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Te(e,n)}}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bh.compareFunction=Ec,r=Bh):r=eu,e.setTexture2D(t||r,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||iu,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||su,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nu,s)}function Ym(i){switch(i){case 5126:return Cm;case 35664:return Rm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Bm;case 35669:case 35673:return Om;case 5125:return zm;case 36294:return km;case 36295:return Vm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(i,t){i.uniform1fv(this.addr,t)}function $m(i,t){let e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function Jm(i,t){let e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){let e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function Qm(i,t){let e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){let e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t0(i,t){let e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e0(i,t){i.uniform1iv(this.addr,t)}function n0(i,t){i.uniform2iv(this.addr,t)}function i0(i,t){i.uniform3iv(this.addr,t)}function s0(i,t){i.uniform4iv(this.addr,t)}function r0(i,t){i.uniform1uiv(this.addr,t)}function o0(i,t){i.uniform2uiv(this.addr,t)}function a0(i,t){i.uniform3uiv(this.addr,t)}function c0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||eu,r[o])}function h0(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||iu,r[o])}function u0(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||su,r[o])}function d0(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nu,r[o])}function f0(i){switch(i){case 5126:return Zm;case 35664:return $m;case 35665:return Jm;case 35666:return Km;case 35674:return Qm;case 35675:return jm;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}var kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}},Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function p0(i,t,e){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gh(e,c===void 0?new kc(a,i,t):new Vc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Hc(a),Gh(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);p0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var m0=37297,g0=0;function _0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xh=new Ht;function x0(i){$t._getMatrix(Xh,$t.workingColorSpace,i);let t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ds:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_0(i.getShaderSource(t),a)}else return r}function v0(i,t){let e=x0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y0(i,t){let e;switch(t){case ch:e="Linear";break;case lh:e="Reinhard";break;case hh:e="Cineon";break;case uh:e="ACESFilmic";break;case fh:e="AgX";break;case ph:e="Neutral";break;case dh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ga=new P;function M0(){$t.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),t=ga.y.toFixed(4),e=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function b0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cr(i){return i!==""}function Yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(T0,A0)}var E0=new Map;function A0(i,t){let e=Xt[t];if(e===void 0){let n=E0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(C0,R0)}function R0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function I0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function P0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yi:case Mi:t="ENVMAP_TYPE_CUBE";break;case nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Mi&&(t="ENVMAP_MODE_REFRACTION"),t}function D0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ao:t="ENVMAP_BLENDING_MULTIPLY";break;case oh:t="ENVMAP_BLENDING_MIX";break;case ah:t="ENVMAP_BLENDING_ADD";break}return t}function U0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function N0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=I0(e),c=P0(e),h=L0(e),u=D0(e),f=U0(e),d=S0(e),g=b0(r),_=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=Gc(o),o=Yh(o,e),o=Zh(o,e),a=Gc(a),a=Yh(a,e),a=Zh(a,e),o=$h(o),a=$h(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,y=w+p+a,A=Wh(s,s.VERTEX_SHADER,b),C=Wh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(C)||"",V=N.trim(),k=D.trim(),J=B.trim(),H=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,C);else{let Y=qh(s,A,"vertex"),tt=qh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+Y+`
`+tt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||J==="")&&(Q=!1);Q&&(E.diagnostics={runnable:H,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(A),s.deleteShader(C),L=new ps(s,_),S=w0(s,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,m0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var F0=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xc(t),e.set(t,n)),n}},Xc=class{constructor(t){this.id=F0++,this.code=t,this.usedTimes=0}};function B0(i,t,e,n,s,r,o){let a=new ji,l=new Wc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,E,N,D){let B=N.fog,V=D.geometry,k=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=J&&J.mapping===nr?J.image.height:null,Q=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=Y!==void 0?Y.length:0,ot=0;V.morphAttributes.position!==void 0&&(ot=1),V.morphAttributes.normal!==void 0&&(ot=2),V.morphAttributes.color!==void 0&&(ot=3);let pt,bt,Ot,$;if(Q){let Qt=Tn[Q];pt=Qt.vertexShader,bt=Qt.fragmentShader}else pt=S.vertexShader,bt=S.fragmentShader,l.update(S),Ot=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let j=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Rt=D.isInstancedMesh===!0,xt=D.isBatchedMesh===!0,Ft=!!S.map,te=!!S.matcap,I=!!J,ae=!!S.aoMap,zt=!!S.lightMap,Lt=!!S.bumpMap,G=!!S.normalMap,Et=!!S.displacementMap,ct=!!S.emissiveMap,Tt=!!S.metalnessMap,Vt=!!S.roughnessMap,Zt=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,z=S.iridescence>0,Z=S.sheen>0,K=S.transmission>0,W=Zt&&!!S.anisotropyMap,Mt=T&&!!S.clearcoatMap,at=T&&!!S.clearcoatNormalMap,yt=T&&!!S.clearcoatRoughnessMap,At=z&&!!S.iridescenceMap,st=z&&!!S.iridescenceThicknessMap,mt=Z&&!!S.sheenColorMap,Nt=Z&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,dt=!!S.specularColorMap,Gt=!!S.specularIntensityMap,U=K&&!!S.transmissionMap,rt=K&&!!S.thicknessMap,ht=!!S.gradientMap,vt=!!S.alphaMap,nt=S.alphaTest>0,et=!!S.alphaHash,wt=!!S.extensions,kt=Vn;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(kt=i.toneMapping);let ce={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:pt,fragmentShader:bt,defines:S.defines,customVertexShaderID:Ot,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:xt,batchingColor:xt&&D._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&D.instanceColor!==null,instancingMorph:Rt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mi,alphaToCoverage:!!S.alphaToCoverage,map:Ft,matcap:te,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:H,aoMap:ae,lightMap:zt,bumpMap:Lt,normalMap:G,displacementMap:f&&Et,emissiveMap:ct,normalMapObjectSpace:G&&S.normalMapType===_h,normalMapTangentSpace:G&&S.normalMapType===fa,metalnessMap:Tt,roughnessMap:Vt,anisotropy:Zt,anisotropyMap:W,clearcoat:T,clearcoatMap:Mt,clearcoatNormalMap:at,clearcoatRoughnessMap:yt,dispersion:v,iridescence:z,iridescenceMap:At,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:mt,sheenRoughnessMap:Nt,specularMap:Ct,specularColorMap:dt,specularIntensityMap:Gt,transmission:K,transmissionMap:U,thicknessMap:rt,gradientMap:ht,opaque:S.transparent===!1&&S.blending===fi&&S.alphaToCoverage===!1,alphaMap:vt,alphaTest:nt,alphaHash:et,combine:S.combine,mapUv:Ft&&_(S.map.channel),aoMapUv:ae&&_(S.aoMap.channel),lightMapUv:zt&&_(S.lightMap.channel),bumpMapUv:Lt&&_(S.bumpMap.channel),normalMapUv:G&&_(S.normalMap.channel),displacementMapUv:Et&&_(S.displacementMap.channel),emissiveMapUv:ct&&_(S.emissiveMap.channel),metalnessMapUv:Tt&&_(S.metalnessMap.channel),roughnessMapUv:Vt&&_(S.roughnessMap.channel),anisotropyMapUv:W&&_(S.anisotropyMap.channel),clearcoatMapUv:Mt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(S.sheenRoughnessMap.channel),specularMapUv:Ct&&_(S.specularMap.channel),specularColorMapUv:dt&&_(S.specularColorMap.channel),specularIntensityMapUv:Gt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:rt&&_(S.thicknessMap.channel),alphaMapUv:vt&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(G||Zt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Ft||vt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ot,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ft&&S.map.isVideoTexture===!0&&$t.getTransfer(S.map.colorSpace)===ee,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&$t.getTransfer(S.emissiveMap.colorSpace)===ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===he,flipSided:S.side===Re,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function p(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)x.push(E),x.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(w(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function w(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let x=g[S.type],E;if(x){let N=Tn[x];E=Ch.clone(N.uniforms)}else E=S.uniforms;return E}function A(S,x){let E;for(let N=0,D=h.length;N<D;N++){let B=h[N];if(B.cacheKey===x){E=B,++E.usedTimes;break}}return E===void 0&&(E=new N0(i,x,S,r),h.push(E)),E}function C(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:L}}function O0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||z0),n.length>1&&n.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function k0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qh,i.set(n,[o])):s>=r.length?(o=new Qh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function V0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ut};break;case"SpotLight":e={position:new P,direction:new P,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function H0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var G0=0;function W0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X0(i){let t=new V0,e=H0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new jt,o=new jt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,b=0,y=0,A=0,C=0,R=0;c.sort(W0);for(let S=0,x=c.length;S<x;S++){let E=c[S],N=E.color,D=E.intensity,B=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(E.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(E.sh.coefficients[k],D);R++}else if(E.isDirectionalLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,H=e.get(E);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=E.shadow.matrix,w++}n.directional[d]=k,d++}else if(E.isSpotLight){let k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(N).multiplyScalar(D),k.distance=B,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[_]=k;let J=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,J.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[_]=J.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=V,y++}_++}else if(E.isRectAreaLight){let k=t.get(E);k.color.copy(N).multiplyScalar(D),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=k,m++}else if(E.isPointLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let J=E.shadow,H=e.get(E);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=k,g++}else if(E.isHemisphereLight){let k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(D),k.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==A||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=A,L.numLightProbes=R,n.version=G0++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function jh(i){let t=new X0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function q0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jh(i),t.set(s,[a])):r>=o.length?(a=new jh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z0=`uniform sampler2D shadow_pass;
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
}`;function $0(i,t,e){let n=new is,s=new _t,r=new _t,o=new xe,a=new os({depthPacking:da}),l=new ao,c={},h=e.maxTextureSize,u={[Fn]:Re,[Re]:Fn,[he]:he},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Y0,fragmentShader:Z0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let p=this.type;this.render=function(C,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(kn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==wn&&this.type===wn,B=p===wn&&this.type!==wn;for(let V=0,k=C.length;V<k;V++){let J=C[V],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();if(s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||D===!0||B===!0){let tt=this.type!==wn?{minFilter:He,magFilter:He}:{};H.map!==null&&H.map.dispose(),H.map=new Oe(s.x,s.y,tt),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let Y=H.getViewportCount();for(let tt=0;tt<Y;tt++){let ot=H.getViewport(tt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),N.viewport(o),H.updateMatrices(J,tt),n=H.getFrustum(),y(R,L,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===wn&&w(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,E)};function w(C,R){let L=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Oe(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,L,d,_,null)}function b(C,R,L,S){let x=null,E=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)x=E;else if(x=L.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=x.uuid,D=R.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let V=B[D];V===void 0&&(V=x.clone(),B[D]=V,R.addEventListener("dispose",A)),x=V}if(x.visible=R.visible,x.wireframe=R.wireframe,S===wn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=i.properties.get(x);N.light=L}return x}function y(C,R,L,S,x){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===wn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let D=t.update(C),B=C.material;if(Array.isArray(B)){let V=D.groups;for(let k=0,J=V.length;k<J;k++){let H=V[k],Q=B[H.materialIndex];if(Q&&Q.visible){let Y=b(C,Q,S,x);C.onBeforeShadow(i,C,R,L,D,Y,H),i.renderBufferDirect(L,null,D,Y,C,H),C.onAfterShadow(i,C,R,L,D,Y,H)}}}else if(B.visible){let V=b(C,B,S,x);C.onBeforeShadow(i,C,R,L,D,V,null),i.renderBufferDirect(L,null,D,V,C,null),C.onAfterShadow(i,C,R,L,D,V,null)}}let N=C.children;for(let D=0,B=N.length;D<B;D++)y(N[D],R,L,S,x)}function A(C){C.target.removeEventListener("dispose",A);for(let L in c){let S=c[L],x=C.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var J0={[yo]:Mo,[So]:To,[bo]:Eo,[pi]:wo,[Mo]:yo,[To]:So,[Eo]:bo,[wo]:pi};function K0(i,t){function e(){let U=!1,rt=new xe,ht=null,vt=new xe(0,0,0,0);return{setMask:function(nt){ht!==nt&&!U&&(i.colorMask(nt,nt,nt,nt),ht=nt)},setLocked:function(nt){U=nt},setClear:function(nt,et,wt,kt,ce){ce===!0&&(nt*=kt,et*=kt,wt*=kt),rt.set(nt,et,wt,kt),vt.equals(rt)===!1&&(i.clearColor(nt,et,wt,kt),vt.copy(rt))},reset:function(){U=!1,ht=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,ht=null,vt=null,nt=null;return{setReversed:function(et){if(rt!==et){let wt=t.get("EXT_clip_control");et?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),rt=et;let kt=nt;nt=null,this.setClear(kt)}},getReversed:function(){return rt},setTest:function(et){et?j(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(et){ht!==et&&!U&&(i.depthMask(et),ht=et)},setFunc:function(et){if(rt&&(et=J0[et]),vt!==et){switch(et){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case pi:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=et}},setLocked:function(et){U=et},setClear:function(et){nt!==et&&(rt&&(et=1-et),i.clearDepth(et),nt=et)},reset:function(){U=!1,ht=null,vt=null,nt=null,rt=!1}}}function s(){let U=!1,rt=null,ht=null,vt=null,nt=null,et=null,wt=null,kt=null,ce=null;return{setTest:function(Qt){U||(Qt?j(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Qt){rt!==Qt&&!U&&(i.stencilMask(Qt),rt=Qt)},setFunc:function(Qt,Cn,vn){(ht!==Qt||vt!==Cn||nt!==vn)&&(i.stencilFunc(Qt,Cn,vn),ht=Qt,vt=Cn,nt=vn)},setOp:function(Qt,Cn,vn){(et!==Qt||wt!==Cn||kt!==vn)&&(i.stencilOp(Qt,Cn,vn),et=Qt,wt=Cn,kt=vn)},setLocked:function(Qt){U=Qt},setClear:function(Qt){ce!==Qt&&(i.clearStencil(Qt),ce=Qt)},reset:function(){U=!1,rt=null,ht=null,vt=null,nt=null,et=null,wt=null,kt=null,ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,y=null,A=null,C=null,R=new Ut(0,0,0),L=0,S=!1,x=null,E=null,N=null,D=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=J>=2);let Q=null,Y={},tt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),pt=new xe().fromArray(tt),bt=new xe().fromArray(ot);function Ot(U,rt,ht,vt){let nt=new Uint8Array(4),et=i.createTexture();i.bindTexture(U,et),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ht;wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return et}let $={};$[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(pi),Lt(!1),G(pc),j(i.CULL_FACE),ae(kn);function j(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Rt(U,rt){return u[U]!==rt?(i.bindFramebuffer(U,rt),u[U]=rt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function xt(U,rt){let ht=d,vt=!1;if(U){ht=f.get(rt),ht===void 0&&(ht=[],f.set(rt,ht));let nt=U.textures;if(ht.length!==nt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let et=0,wt=nt.length;et<wt;et++)ht[et]=i.COLOR_ATTACHMENT0+et;ht.length=nt.length,vt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ht)}function Ft(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let te={[Kn]:i.FUNC_ADD,[Gl]:i.FUNC_SUBTRACT,[Wl]:i.FUNC_REVERSE_SUBTRACT};te[Xl]=i.MIN,te[ql]=i.MAX;let I={[Yl]:i.ZERO,[Zl]:i.ONE,[$l]:i.SRC_COLOR,[Vr]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[Kl]:i.DST_ALPHA,[Jl]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[sh]:i.CONSTANT_ALPHA,[rh]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(U,rt,ht,vt,nt,et,wt,kt,ce,Qt){if(U===kn){_===!0&&(lt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),U!==Hl){if(U!==m||Qt!==S){if((p!==Kn||y!==Kn)&&(i.blendEquation(i.FUNC_ADD),p=Kn,y=Kn),Qt)switch(U){case fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,b=null,A=null,C=null,R.set(0,0,0),L=0,m=U,S=Qt}return}nt=nt||rt,et=et||ht,wt=wt||vt,(rt!==p||nt!==y)&&(i.blendEquationSeparate(te[rt],te[nt]),p=rt,y=nt),(ht!==w||vt!==b||et!==A||wt!==C)&&(i.blendFuncSeparate(I[ht],I[vt],I[et],I[wt]),w=ht,b=vt,A=et,C=wt),(kt.equals(R)===!1||ce!==L)&&(i.blendColor(kt.r,kt.g,kt.b,ce),R.copy(kt),L=ce),m=U,S=!1}function zt(U,rt){U.side===he?lt(i.CULL_FACE):j(i.CULL_FACE);let ht=U.side===Re;rt&&(ht=!ht),Lt(ht),U.blending===fi&&U.transparent===!1?ae(kn):ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let vt=U.stencilWrite;a.setTest(vt),vt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function G(U){U!==kl?(j(i.CULL_FACE),U!==E&&(U===pc?i.cullFace(i.BACK):U===Vl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),E=U}function Et(U){U!==N&&(k&&i.lineWidth(U),N=U)}function ct(U,rt,ht){U?(j(i.POLYGON_OFFSET_FILL),(D!==rt||B!==ht)&&(i.polygonOffset(rt,ht),D=rt,B=ht)):lt(i.POLYGON_OFFSET_FILL)}function Tt(U){U?j(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Vt(U){U===void 0&&(U=i.TEXTURE0+V-1),Q!==U&&(i.activeTexture(U),Q=U)}function Zt(U,rt,ht){ht===void 0&&(Q===null?ht=i.TEXTURE0+V-1:ht=Q);let vt=Y[ht];vt===void 0&&(vt={type:void 0,texture:void 0},Y[ht]=vt),(vt.type!==U||vt.texture!==rt)&&(Q!==ht&&(i.activeTexture(ht),Q=ht),i.bindTexture(U,rt||$[U]),vt.type=U,vt.texture=rt)}function T(){let U=Y[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(U){pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function Nt(U){bt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function Ct(U,rt){let ht=c.get(rt);ht===void 0&&(ht=new WeakMap,c.set(rt,ht));let vt=ht.get(U);vt===void 0&&(vt=i.getUniformBlockIndex(rt,U.name),ht.set(U,vt))}function dt(U,rt){let vt=c.get(rt).get(U);l.get(rt)!==vt&&(i.uniformBlockBinding(rt,vt,U.__bindingPointIndex),l.set(rt,vt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,Y={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,y=null,A=null,C=null,R=new Ut(0,0,0),L=0,S=!1,x=null,E=null,N=null,D=null,B=null,pt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:lt,bindFramebuffer:Rt,drawBuffers:xt,useProgram:Ft,setBlending:ae,setMaterial:zt,setFlipSided:Lt,setCullFace:G,setLineWidth:Et,setPolygonOffset:ct,setScissorTest:Tt,activeTexture:Vt,bindTexture:Zt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:At,texImage3D:st,updateUBOMapping:Ct,uniformBlockBinding:dt,texStorage2D:at,texStorage3D:yt,texSubImage2D:Z,texSubImage3D:K,compressedTexSubImage2D:W,compressedTexSubImage3D:Mt,scissor:mt,viewport:Nt,reset:Gt}}function Q0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return d?new OffscreenCanvas(T,v):$i("canvas")}function _(T,v,z){let Z=1,K=Zt(T);if((K.width>z||K.height>z)&&(Z=z/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let W=Math.floor(Z*K.width),Mt=Math.floor(Z*K.height);u===void 0&&(u=g(W,Mt));let at=v?g(W,Mt):u;return at.width=W,at.height=Mt,at.getContext("2d").drawImage(T,0,0,W,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+Mt+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,z,Z,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let W=v;if(v===i.RED&&(z===i.FLOAT&&(W=i.R32F),z===i.HALF_FLOAT&&(W=i.R16F),z===i.UNSIGNED_BYTE&&(W=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.R8UI),z===i.UNSIGNED_SHORT&&(W=i.R16UI),z===i.UNSIGNED_INT&&(W=i.R32UI),z===i.BYTE&&(W=i.R8I),z===i.SHORT&&(W=i.R16I),z===i.INT&&(W=i.R32I)),v===i.RG&&(z===i.FLOAT&&(W=i.RG32F),z===i.HALF_FLOAT&&(W=i.RG16F),z===i.UNSIGNED_BYTE&&(W=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RG8UI),z===i.UNSIGNED_SHORT&&(W=i.RG16UI),z===i.UNSIGNED_INT&&(W=i.RG32UI),z===i.BYTE&&(W=i.RG8I),z===i.SHORT&&(W=i.RG16I),z===i.INT&&(W=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGB8UI),z===i.UNSIGNED_SHORT&&(W=i.RGB16UI),z===i.UNSIGNED_INT&&(W=i.RGB32UI),z===i.BYTE&&(W=i.RGB8I),z===i.SHORT&&(W=i.RGB16I),z===i.INT&&(W=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),z===i.UNSIGNED_INT&&(W=i.RGBA32UI),z===i.BYTE&&(W=i.RGBA8I),z===i.SHORT&&(W=i.RGBA16I),z===i.INT&&(W=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),v===i.RGBA){let Mt=K?Ds:$t.getTransfer(Z);z===i.FLOAT&&(W=i.RGBA32F),z===i.HALF_FLOAT&&(W=i.RGBA16F),z===i.UNSIGNED_BYTE&&(W=Mt===ee?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(T,v){let z;return T?v===null||v===ii||v===hs?z=i.DEPTH24_STENCIL8:v===gn?z=i.DEPTH32F_STENCIL8:v===cs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===hs?z=i.DEPTH_COMPONENT24:v===gn?z=i.DEPTH_COMPONENT32F:v===cs&&(z=i.DEPTH_COMPONENT16),z}function A(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==He&&T.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=T.target;v.removeEventListener("dispose",C),L(v),v.isVideoTexture&&h.delete(v)}function R(T){let v=T.target;v.removeEventListener("dispose",R),x(v)}function L(T){let v=n.get(T);if(v.__webglInit===void 0)return;let z=T.source,Z=f.get(z);if(Z){let K=Z[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(T),Object.keys(Z).length===0&&f.delete(z)}n.remove(T)}function S(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let z=T.source,Z=f.get(z);delete Z[v.__cacheKey],o.memory.textures--}function x(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let K=0;K<v.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(v.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=T.textures;for(let Z=0,K=z.length;Z<K;Z++){let W=n.get(z[Z]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(T)}let E=0;function N(){E=0}function D(){let T=E;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),E+=1,T}function B(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function V(T,v){let z=n.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function k(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){$(z,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function J(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){$(z,T,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function H(T,v){let z=n.get(T);if(T.version>0&&z.__version!==T.version){j(z,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let Q={[Gr]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},Y={[He]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},tt={[xh]:i.NEVER,[wh]:i.ALWAYS,[vh]:i.LESS,[Ec]:i.LEQUAL,[yh]:i.EQUAL,[bh]:i.GEQUAL,[Mh]:i.GREATER,[Sh]:i.NOTEQUAL};function ot(T,v){if(v.type===gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===un||v.magFilter===Io||v.magFilter===ir||v.magFilter===ni||v.minFilter===un||v.minFilter===Io||v.minFilter===ir||v.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Q[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Q[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Q[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Y[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Y[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,tt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===He||v.minFilter!==ir&&v.minFilter!==ni||v.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function pt(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",C));let Z=v.source,K=f.get(Z);K===void 0&&(K={},f.set(Z,K));let W=B(v);if(W!==T.__cacheKey){K[W]===void 0&&(K[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[W].usedTimes++;let Mt=K[T.__cacheKey];Mt!==void 0&&(K[T.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(v)),T.__cacheKey=W,T.__webglTexture=K[W].texture}return z}function bt(T,v,z){return Math.floor(Math.floor(T/z)/v)}function Ot(T,v,z,Z){let W=T.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,Z,v.data);else{W.sort((st,mt)=>st.start-mt.start);let Mt=0;for(let st=1;st<W.length;st++){let mt=W[Mt],Nt=W[st],Ct=mt.start+mt.count,dt=bt(Nt.start,v.width,4),Gt=bt(mt.start,v.width,4);Nt.start<=Ct+1&&dt===Gt&&bt(Nt.start+Nt.count-1,v.width,4)===dt?mt.count=Math.max(mt.count,Nt.start+Nt.count-mt.start):(++Mt,W[Mt]=Nt)}W.length=Mt+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let st=0,mt=W.length;st<mt;st++){let Nt=W[st],Ct=Math.floor(Nt.start/4),dt=Math.ceil(Nt.count/4),Gt=Ct%v.width,U=Math.floor(Ct/v.width),rt=dt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Gt,U,rt,ht,z,Z,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function $(T,v,z){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let K=pt(T,v),W=v.source;e.bindTexture(Z,T.__webglTexture,i.TEXTURE0+z);let Mt=n.get(W);if(W.version!==Mt.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let at=$t.getPrimaries($t.workingColorSpace),yt=v.colorSpace===Hn?null:$t.getPrimaries(v.colorSpace),At=v.colorSpace===Hn||at===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let st=_(v.image,!1,s.maxTextureSize);st=Vt(v,st);let mt=r.convert(v.format,v.colorSpace),Nt=r.convert(v.type),Ct=b(v.internalFormat,mt,Nt,v.colorSpace,v.isVideoTexture);ot(Z,v);let dt,Gt=v.mipmaps,U=v.isVideoTexture!==!0,rt=Mt.__version===void 0||K===!0,ht=W.dataReady,vt=A(v,st);if(v.isDepthTexture)Ct=y(v.format===us,v.type),rt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,mt,Nt,null));else if(v.isDataTexture)if(Gt.length>0){U&&rt&&e.texStorage2D(i.TEXTURE_2D,vt,Ct,Gt[0].width,Gt[0].height);for(let nt=0,et=Gt.length;nt<et;nt++)dt=Gt[nt],U?ht&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,Nt,dt.data):e.texImage2D(i.TEXTURE_2D,nt,Ct,dt.width,dt.height,0,mt,Nt,dt.data);v.generateMipmaps=!1}else U?(rt&&e.texStorage2D(i.TEXTURE_2D,vt,Ct,st.width,st.height),ht&&Ot(v,st,mt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,mt,Nt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ct,Gt[0].width,Gt[0].height,st.depth);for(let nt=0,et=Gt.length;nt<et;nt++)if(dt=Gt[nt],v.format!==sn)if(mt!==null)if(U){if(ht)if(v.layerUpdates.size>0){let wt=Dc(dt.width,dt.height,v.format,v.type);for(let kt of v.layerUpdates){let ce=dt.data.subarray(kt*wt/dt.data.BYTES_PER_ELEMENT,(kt+1)*wt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,kt,dt.width,dt.height,1,mt,ce)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,st.depth,mt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Ct,dt.width,dt.height,st.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,st.depth,mt,Nt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Ct,dt.width,dt.height,st.depth,0,mt,Nt,dt.data)}else{U&&rt&&e.texStorage2D(i.TEXTURE_2D,vt,Ct,Gt[0].width,Gt[0].height);for(let nt=0,et=Gt.length;nt<et;nt++)dt=Gt[nt],v.format!==sn?mt!==null?U?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Ct,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,Nt,dt.data):e.texImage2D(i.TEXTURE_2D,nt,Ct,dt.width,dt.height,0,mt,Nt,dt.data)}else if(v.isDataArrayTexture)if(U){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ct,st.width,st.height,st.depth),ht)if(v.layerUpdates.size>0){let nt=Dc(st.width,st.height,v.format,v.type);for(let et of v.layerUpdates){let wt=st.data.subarray(et*nt/st.data.BYTES_PER_ELEMENT,(et+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,mt,Nt,wt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,mt,Nt,st.data);else if(v.isData3DTexture)U?(rt&&e.texStorage3D(i.TEXTURE_3D,vt,Ct,st.width,st.height,st.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,mt,Nt,st.data);else if(v.isFramebufferTexture){if(rt)if(U)e.texStorage2D(i.TEXTURE_2D,vt,Ct,st.width,st.height);else{let nt=st.width,et=st.height;for(let wt=0;wt<vt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ct,nt,et,0,mt,Nt,null),nt>>=1,et>>=1}}else if(Gt.length>0){if(U&&rt){let nt=Zt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ct,nt.width,nt.height)}for(let nt=0,et=Gt.length;nt<et;nt++)dt=Gt[nt],U?ht&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,mt,Nt,dt):e.texImage2D(i.TEXTURE_2D,nt,Ct,mt,Nt,dt);v.generateMipmaps=!1}else if(U){if(rt){let nt=Zt(st);e.texStorage2D(i.TEXTURE_2D,vt,Ct,nt.width,nt.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ct,mt,Nt,st);m(v)&&p(Z),Mt.__version=W.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function j(T,v,z){if(v.image.length!==6)return;let Z=pt(T,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let W=n.get(K);if(K.version!==W.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);let Mt=$t.getPrimaries($t.workingColorSpace),at=v.colorSpace===Hn?null:$t.getPrimaries(v.colorSpace),yt=v.colorSpace===Hn||Mt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let At=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!At&&!st?mt[et]=_(v.image[et],!0,s.maxCubemapSize):mt[et]=st?v.image[et].image:v.image[et],mt[et]=Vt(v,mt[et]);let Nt=mt[0],Ct=r.convert(v.format,v.colorSpace),dt=r.convert(v.type),Gt=b(v.internalFormat,Ct,dt,v.colorSpace),U=v.isVideoTexture!==!0,rt=W.__version===void 0||Z===!0,ht=K.dataReady,vt=A(v,Nt);ot(i.TEXTURE_CUBE_MAP,v);let nt;if(At){U&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Gt,Nt.width,Nt.height);for(let et=0;et<6;et++){nt=mt[et].mipmaps;for(let wt=0;wt<nt.length;wt++){let kt=nt[wt];v.format!==sn?Ct!==null?U?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,kt.width,kt.height,Ct,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,Gt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,kt.width,kt.height,Ct,dt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,Gt,kt.width,kt.height,0,Ct,dt,kt.data)}}}else{if(nt=v.mipmaps,U&&rt){nt.length>0&&vt++;let et=Zt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Gt,et.width,et.height)}for(let et=0;et<6;et++)if(st){U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,Ct,dt,mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Gt,mt[et].width,mt[et].height,0,Ct,dt,mt[et].data);for(let wt=0;wt<nt.length;wt++){let ce=nt[wt].image[et].image;U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,ce.width,ce.height,Ct,dt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,Gt,ce.width,ce.height,0,Ct,dt,ce.data)}}else{U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct,dt,mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Gt,Ct,dt,mt[et]);for(let wt=0;wt<nt.length;wt++){let kt=nt[wt];U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Ct,dt,kt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,Gt,Ct,dt,kt.image[et])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),W.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,z,Z,K,W){let Mt=r.convert(z.format,z.colorSpace),at=r.convert(z.type),yt=b(z.internalFormat,Mt,at,z.colorSpace),At=n.get(v),st=n.get(z);if(st.__renderTarget=v,!At.__hasExternalTextures){let mt=Math.max(1,v.width>>W),Nt=Math.max(1,v.height>>W);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,W,yt,mt,Nt,v.depth,0,Mt,at,null):e.texImage2D(K,W,yt,mt,Nt,0,Mt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ct(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,st.__webglTexture,0,Et(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,st.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(T,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let Z=v.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,W=y(v.stencilBuffer,K),Mt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=Et(v);ct(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,W,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,T)}else{let Z=v.textures;for(let K=0;K<Z.length;K++){let W=Z[K],Mt=r.convert(W.format,W.colorSpace),at=r.convert(W.type),yt=b(W.internalFormat,Mt,at,W.colorSpace),At=Et(v);z&&ct(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,yt,v.width,v.height):ct(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,yt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,yt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);let K=Z.__webglTexture,W=Et(v);if(v.depthTexture.format===Zi)ct(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(v.depthTexture.format===us)ct(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ft(T){let v=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let Z=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=Z}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Z=T.texture.mipmaps;Z&&Z.length>0?xt(v.__webglFramebuffer[0],T):xt(v.__webglFramebuffer,T)}else if(z){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),Rt(v.__webglDepthbuffer[Z],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}else{let Z=T.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Rt(v.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(T,v,z){let Z=n.get(T);v!==void 0&&lt(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ft(T)}function I(T){let v=T.texture,z=n.get(T),Z=n.get(v);T.addEventListener("dispose",R);let K=T.textures,W=T.isWebGLCubeRenderTarget===!0,Mt=K.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,o.memory.textures++),W){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let yt=0;yt<v.mipmaps.length;yt++)z.__webglFramebuffer[at][yt]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let at=0,yt=K.length;at<yt;at++){let At=n.get(K[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ct(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<K.length;at++){let yt=K[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let At=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),mt=b(yt.internalFormat,At,st,yt.colorSpace,T.isXRRenderTarget===!0),Nt=Et(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)lt(z.__webglFramebuffer[at][yt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt);else lt(z.__webglFramebuffer[at],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let at=0,yt=K.length;at<yt;at++){let At=K[at],st=n.get(At),mt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),ot(mt,At),lt(z.__webglFramebuffer,T,At,i.COLOR_ATTACHMENT0+at,mt,0),m(At)&&p(mt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),ot(at,v),v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)lt(z.__webglFramebuffer[yt],T,v,i.COLOR_ATTACHMENT0,at,yt);else lt(z.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,at,0);m(v)&&p(at),e.unbindTexture()}T.depthBuffer&&Ft(T)}function ae(T){let v=T.textures;for(let z=0,Z=v.length;z<Z;z++){let K=v[z];if(m(K)){let W=w(T),Mt=n.get(K).__webglTexture;e.bindTexture(W,Mt),p(W),e.unbindTexture()}}}let zt=[],Lt=[];function G(T){if(T.samples>0){if(ct(T)===!1){let v=T.textures,z=T.width,Z=T.height,K=i.COLOR_BUFFER_BIT,W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(T),at=v.length>1;if(at)for(let At=0;At<v.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let yt=T.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let At=0;At<v.length;At++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let st=n.get(v[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,K,i.NEAREST),l===!0&&(zt.length=0,Lt.length=0,zt.push(i.COLOR_ATTACHMENT0+At),T.depthBuffer&&T.resolveDepthBuffer===!1&&(zt.push(W),Lt.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<v.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let st=n.get(v[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Et(T){return Math.min(s.maxSamples,T.samples)}function ct(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Tt(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Vt(T,v){let z=T.colorSpace,Z=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==mi&&z!==Hn&&($t.getTransfer(z)===ee?(Z!==sn||K!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function Zt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ct}function j0(i,t){function e(n,s=Hn){let r,o=$t.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return i.BYTE;if(n===yc)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===wc)return i.RGB;if(n===sn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Tc)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===sr||n===rr||n===or||n===ar)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===zo||n===ko||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ta)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ea)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===oa||n===aa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ca||n===la||n===ha||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new qc,p={},w=e.getContextAttributes(),b=null,y=null,A=[],C=[],R=new _t,L=null,S=new Ae;S.viewport=new xe;let x=new Ae;x.viewport=new xe;let E=[S,x],N=new xo,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=A[$];return j===void 0&&(j=new ts,A[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=A[$];return j===void 0&&(j=new ts,A[$]=j),j.getGripSpace()},this.getHand=function($){let j=A[$];return j===void 0&&(j=new ts,A[$]=j),j.getHandSpace()};function V($){let j=C.indexOf($.inputSource);if(j===-1)return;let lt=A[j];lt!==void 0&&(lt.update($.inputSource,$.frame,c||o),lt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let $=0;$<A.length;$++){let j=C[$];j!==null&&(C[$]=null,A[$].disconnect(j))}D=null,B=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Rt=null,xt=null;w.depth&&(xt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=w.stencil?us:Zi,Rt=w.stencil?hs:ii);let Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Oe(f.textureWidth,f.textureHeight,{format:sn,type:mn,depthTexture:new Ws(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Oe(d.framebufferWidth,d.framebufferHeight,{format:sn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let j=0;j<$.removed.length;j++){let lt=$.removed[j],Rt=C.indexOf(lt);Rt>=0&&(C[Rt]=null,A[Rt].disconnect(lt))}for(let j=0;j<$.added.length;j++){let lt=$.added[j],Rt=C.indexOf(lt);if(Rt===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=C.length){C.push(lt),Rt=Ft;break}else if(C[Ft]===null){C[Ft]=lt,Rt=Ft;break}if(Rt===-1)break}let xt=A[Rt];xt&&xt.connect(lt)}}let H=new P,Q=new P;function Y($,j,lt){H.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(lt.matrixWorld);let Rt=H.distanceTo(Q),xt=j.projectionMatrix.elements,Ft=lt.projectionMatrix.elements,te=xt[14]/(xt[10]-1),I=xt[14]/(xt[10]+1),ae=(xt[9]+1)/xt[5],zt=(xt[9]-1)/xt[5],Lt=(xt[8]-1)/xt[0],G=(Ft[8]+1)/Ft[0],Et=te*Lt,ct=te*G,Tt=Rt/(-Lt+G),Vt=Tt*-Lt;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Vt),$.translateZ(Tt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),xt[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Zt=te+Tt,T=I+Tt,v=Et-Vt,z=ct+(Rt-Vt),Z=ae*I/T*Zt,K=zt*I/T*Zt;$.projectionMatrix.makePerspective(v,z,Z,K,Zt,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function tt($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,lt=$.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),N.near=x.near=S.near=j,N.far=x.far=S.far=lt,(D!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,B=N.far),N.layers.mask=$.layers.mask|6,S.layers.mask=N.layers.mask&3,x.layers.mask=N.layers.mask&5;let Rt=$.parent,xt=N.cameras;tt(N,Rt);for(let Ft=0;Ft<xt.length;Ft++)tt(xt[Ft],Rt);xt.length===2?Y(N,S,x):N.projectionMatrix.copy(S.projectionMatrix),ot($,N,Rt)};function ot($,j,lt){lt===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Yr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let pt=null;function bt($,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Rt=!1;lt.length!==N.cameras.length&&(N.cameras.length=0,Rt=!0);for(let I=0;I<lt.length;I++){let ae=lt[I],zt=null;if(d!==null)zt=d.getViewport(ae);else{let G=u.getViewSubImage(f,ae);zt=G.viewport,I===0&&(t.setRenderTargetTextures(y,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(y))}let Lt=E[I];Lt===void 0&&(Lt=new Ae,Lt.layers.enable(I),Lt.viewport=new xe,E[I]=Lt),Lt.matrix.fromArray(ae.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(ae.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(zt.x,zt.y,zt.width,zt.height),I===0&&(N.matrix.copy(Lt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Rt===!0&&N.cameras.push(Lt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let I=u.getDepthInformation(lt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<lt.length;I++){let ae=lt[I].camera;if(ae){let zt=p[ae];zt||(zt=new Xs,p[ae]=zt);let Lt=u.getCameraImage(ae);zt.sourceTexture=Lt}}}}for(let lt=0;lt<A.length;lt++){let Rt=C[lt],xt=A[lt];Rt!==null&&xt!==void 0&&xt.update(Rt,j,c||o)}pt&&pt($,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ot=new tu;Ot.setAnimationLoop(bt),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}},wi=new en,ng=new jt;function ig(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Re&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Re&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,wi.copy(y),wi.x*=-1,wi.y*=-1,wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Re&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let y=b.program;n.uniformBlockBinding(w,y)}function c(w,b){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(w,A);let C=t.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){let b=u();w.__bindingPointIndex=b;let y=i.createBuffer(),A=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],y=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,R=y.length;C<R;C++){let L=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,x=L.length;S<x;S++){let E=L[S];if(d(E,C,S,A)===!0){let N=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],B=0;for(let V=0;V<D.length;V++){let k=D[V],J=_(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+B,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,y,A){let C=w.value,R=b+"_"+y;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{let L=A[R];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return A[R]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(w){let b=w.uniforms,y=0,A=16;for(let R=0,L=b.length;R<L;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let x=0,E=S.length;x<E;x++){let N=S[x],D=Array.isArray(N.value)?N.value:[N.value];for(let B=0,V=D.length;B<V;B++){let k=D[B],J=_(k),H=y%A,Q=H%J.boundary,Y=H+Q;y+=Q,Y!==0&&A-Y<J.storage&&(y+=A-Y),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=J.storage}}}let C=y%A;return C>0&&(y+=A-C),w.__size=y,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xa=class{constructor(t={}){let{canvas:e=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=_e;let C=0,R=0,L=null,S=-1,x=null,E=new xe,N=new xe,D=null,B=new Ut(0),V=0,k=e.width,J=e.height,H=1,Q=null,Y=null,tt=new xe(0,0,k,J),ot=new xe(0,0,k,J),pt=!1,bt=new is,Ot=!1,$=!1,j=new jt,lt=new P,Rt=new xe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function te(){return L===null?H:1}let I=n;function ae(M,F){return e.getContext(M,F)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){let F="webgl2";if(I=ae(F,M),I===null)throw ae(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let zt,Lt,G,Et,ct,Tt,Vt,Zt,T,v,z,Z,K,W,Mt,at,yt,At,st,mt,Nt,Ct,dt,Gt;function U(){zt=new Sm(I),zt.init(),Ct=new j0(I,zt),Lt=new mm(I,zt,t,Ct),G=new K0(I,zt),Lt.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),Et=new Tm(I),ct=new O0,Tt=new Q0(I,zt,G,ct,Lt,Ct,Et),Vt=new _m(y),Zt=new Mm(y),T=new Id(I),dt=new fm(I,T),v=new bm(I,T,Et,dt),z=new Am(I,v,T,Et),st=new Em(I,Lt,Tt),at=new gm(ct),Z=new B0(y,Vt,Zt,zt,Lt,dt,at),K=new ig(y,ct),W=new k0,Mt=new q0(zt),At=new dm(y,Vt,Zt,G,z,d,l),yt=new $0(y,z,Lt),Gt=new sg(I,Et,Lt,G),mt=new pm(I,zt,Et),Nt=new wm(I,zt,Et),Et.programs=Z.programs,y.capabilities=Lt,y.extensions=zt,y.properties=ct,y.renderLists=W,y.shadowMap=yt,y.state=G,y.info=Et}U();let rt=new Yc(y,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=zt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=zt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(k,J,!1))},this.getSize=function(M){return M.set(k,J)},this.setSize=function(M,F,X=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,J=F,e.width=Math.floor(M*H),e.height=Math.floor(F*H),X===!0&&(e.style.width=M+"px",e.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(k*H,J*H).floor()},this.setDrawingBufferSize=function(M,F,X){k=M,J=F,H=X,e.width=Math.floor(M*X),e.height=Math.floor(F*X),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(tt)},this.setViewport=function(M,F,X,q){M.isVector4?tt.set(M.x,M.y,M.z,M.w):tt.set(M,F,X,q),G.viewport(E.copy(tt).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(ot)},this.setScissor=function(M,F,X,q){M.isVector4?ot.set(M.x,M.y,M.z,M.w):ot.set(M,F,X,q),G.scissor(N.copy(ot).multiplyScalar(H).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(M){G.setScissorTest(pt=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){Y=M},this.getClearColor=function(M){return M.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,X=!0){let q=0;if(M){let O=!1;if(L!==null){let it=L.texture.format;O=it===Bo||it===Fo||it===No}if(O){let it=L.texture.type,ft=it===mn||it===ii||it===cs||it===hs||it===Lo||it===Do,St=At.getClearColor(),gt=At.getClearAlpha(),Dt=St.r,Bt=St.g,It=St.b;ft?(g[0]=Dt,g[1]=Bt,g[2]=It,g[3]=gt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Dt,_[1]=Bt,_[2]=It,_[3]=gt,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),At.dispose(),W.dispose(),Mt.dispose(),ct.dispose(),Vt.dispose(),Zt.dispose(),z.dispose(),dt.dispose(),Gt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",vn),rt.removeEventListener("sessionend",ol),oi.stop()};function ht(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=Et.autoReset,F=yt.enabled,X=yt.autoUpdate,q=yt.needsUpdate,O=yt.type;U(),Et.autoReset=M,yt.enabled=F,yt.autoUpdate=X,yt.needsUpdate=q,yt.type=O}function nt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function et(M){let F=M.target;F.removeEventListener("dispose",et),wt(F)}function wt(M){kt(M),ct.remove(M)}function kt(M){let F=ct.get(M).programs;F!==void 0&&(F.forEach(function(X){Z.releaseProgram(X)}),M.isShaderMaterial&&Z.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,X,q,O,it){F===null&&(F=xt);let ft=O.isMesh&&O.matrixWorld.determinant()<0,St=Du(M,F,X,q,O);G.setMaterial(q,ft);let gt=X.index,Dt=1;if(q.wireframe===!0){if(gt=v.getWireframeAttribute(X),gt===void 0)return;Dt=2}let Bt=X.drawRange,It=X.attributes.position,Yt=Bt.start*Dt,ne=(Bt.start+Bt.count)*Dt;it!==null&&(Yt=Math.max(Yt,it.start*Dt),ne=Math.min(ne,(it.start+it.count)*Dt)),gt!==null?(Yt=Math.max(Yt,0),ne=Math.min(ne,gt.count)):It!=null&&(Yt=Math.max(Yt,0),ne=Math.min(ne,It.count));let ye=ne-Yt;if(ye<0||ye===1/0)return;dt.setup(O,q,St,X,gt);let ue,re=mt;if(gt!==null&&(ue=T.get(gt),re=Nt,re.setIndex(ue)),O.isMesh)q.wireframe===!0?(G.setLineWidth(q.wireframeLinewidth*te()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(O.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),G.setLineWidth(Pt*te()),O.isLineSegments?re.setMode(I.LINES):O.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else O.isPoints?re.setMode(I.POINTS):O.isSprite&&re.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Pt=O._multiDrawStarts,me=O._multiDrawCounts,Kt=O._multiDrawCount,Xe=gt?T.get(gt).bytesPerElement:1,Ci=ct.get(q).currentProgram.getUniforms();for(let qe=0;qe<Kt;qe++)Ci.setValue(I,"_gl_DrawID",qe),re.render(Pt[qe]/Xe,me[qe])}else if(O.isInstancedMesh)re.renderInstances(Yt,ye,O.count);else if(X.isInstancedBufferGeometry){let Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,me=Math.min(X.instanceCount,Pt);re.renderInstances(Yt,ye,me)}else re.render(Yt,ye)};function ce(M,F,X){M.transparent===!0&&M.side===he&&M.forceSinglePass===!1?(M.side=Re,M.needsUpdate=!0,fr(M,F,X),M.side=Fn,M.needsUpdate=!0,fr(M,F,X),M.side=he):fr(M,F,X)}this.compile=function(M,F,X=null){X===null&&(X=M),p=Mt.get(X),p.init(F),b.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),M!==X&&M.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let q=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let it=O.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let St=it[ft];ce(St,X,O),q.add(St)}else ce(it,X,O),q.add(it)}),p=b.pop(),q},this.compileAsync=function(M,F,X=null){let q=this.compile(M,F,X);return new Promise(O=>{function it(){if(q.forEach(function(ft){ct.get(ft).currentProgram.isReady()&&q.delete(ft)}),q.size===0){O(M);return}setTimeout(it,10)}zt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Qt=null;function Cn(M){Qt&&Qt(M)}function vn(){oi.stop()}function ol(){oi.start()}let oi=new tu;oi.setAnimationLoop(Cn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(M){Qt=M,rt.setAnimationLoop(M),M===null?oi.stop():oi.start()},rt.addEventListener("sessionstart",vn),rt.addEventListener("sessionend",ol),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,F,L),p=Mt.get(M,b.length),p.init(F),b.push(p),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),bt.setFromProjectionMatrix(j,hn,F.reversedDepth),$=this.localClippingEnabled,Ot=at.init(this.clippingPlanes,$),m=W.get(M,w.length),m.init(),w.push(m),rt.enabled===!0&&rt.isPresenting===!0){let it=y.xr.getDepthSensingMesh();it!==null&&Ra(it,F,-1/0,y.sortObjects)}Ra(M,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,Y),Ft=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ft&&At.addToRenderList(m,M),this.info.render.frame++,Ot===!0&&at.beginShadows();let X=p.state.shadowsArray;yt.render(X,M,F),Ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let it=F.cameras;if(O.length>0)for(let ft=0,St=it.length;ft<St;ft++){let gt=it[ft];cl(q,O,M,gt)}Ft&&At.render(M);for(let ft=0,St=it.length;ft<St;ft++){let gt=it[ft];al(m,M,gt,gt.viewport)}}else O.length>0&&cl(q,O,M,F),Ft&&At.render(M),al(m,M,F);L!==null&&R===0&&(Tt.updateMultisampleRenderTarget(L),Tt.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,F),dt.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],Ot===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ra(M,F,X,q){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||bt.intersectsSprite(M)){q&&Rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(j);let ft=z.update(M),St=M.material;St.visible&&m.push(M,ft,St,X,Rt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||bt.intersectsObject(M))){let ft=z.update(M),St=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Rt.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Rt.copy(ft.boundingSphere.center)),Rt.applyMatrix4(M.matrixWorld).applyMatrix4(j)),Array.isArray(St)){let gt=ft.groups;for(let Dt=0,Bt=gt.length;Dt<Bt;Dt++){let It=gt[Dt],Yt=St[It.materialIndex];Yt&&Yt.visible&&m.push(M,ft,Yt,X,Rt.z,It)}}else St.visible&&m.push(M,ft,St,X,Rt.z,null)}}let it=M.children;for(let ft=0,St=it.length;ft<St;ft++)Ra(it[ft],F,X,q)}function al(M,F,X,q){let O=M.opaque,it=M.transmissive,ft=M.transparent;p.setupLightsView(X),Ot===!0&&at.setGlobalState(y.clippingPlanes,X),q&&G.viewport(E.copy(q)),O.length>0&&dr(O,F,X),it.length>0&&dr(it,F,X),ft.length>0&&dr(ft,F,X),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function cl(M,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Oe(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ls:mn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let it=p.state.transmissionRenderTarget[q.id],ft=q.viewport||E;it.setSize(ft.z*y.transmissionResolutionScale,ft.w*y.transmissionResolutionScale);let St=y.getRenderTarget(),gt=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(it),y.getClearColor(B),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Ft&&At.render(X);let Bt=y.toneMapping;y.toneMapping=Vn;let It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ot===!0&&at.setGlobalState(y.clippingPlanes,q),dr(M,X,q),Tt.updateMultisampleRenderTarget(it),Tt.updateRenderTargetMipmap(it),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ne=0,ye=F.length;ne<ye;ne++){let ue=F[ne],re=ue.object,Pt=ue.geometry,me=ue.material,Kt=ue.group;if(me.side===he&&re.layers.test(q.layers)){let Xe=me.side;me.side=Re,me.needsUpdate=!0,ll(re,X,q,Pt,me,Kt),me.side=Xe,me.needsUpdate=!0,Yt=!0}}Yt===!0&&(Tt.updateMultisampleRenderTarget(it),Tt.updateRenderTargetMipmap(it))}y.setRenderTarget(St,gt,Dt),y.setClearColor(B,V),It!==void 0&&(q.viewport=It),y.toneMapping=Bt}function dr(M,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,it=M.length;O<it;O++){let ft=M[O],St=ft.object,gt=ft.geometry,Dt=ft.group,Bt=ft.material;Bt.allowOverride===!0&&q!==null&&(Bt=q),St.layers.test(X.layers)&&ll(St,F,X,gt,Bt,Dt)}}function ll(M,F,X,q,O,it){M.onBeforeRender(y,F,X,q,O,it),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(y,F,X,q,M,it),O.transparent===!0&&O.side===he&&O.forceSinglePass===!1?(O.side=Re,O.needsUpdate=!0,y.renderBufferDirect(X,F,q,O,M,it),O.side=Fn,O.needsUpdate=!0,y.renderBufferDirect(X,F,q,O,M,it),O.side=he):y.renderBufferDirect(X,F,q,O,M,it),M.onAfterRender(y,F,X,q,O,it)}function fr(M,F,X){F.isScene!==!0&&(F=xt);let q=ct.get(M),O=p.state.lights,it=p.state.shadowsArray,ft=O.state.version,St=Z.getParameters(M,O.state,it,F,X),gt=Z.getProgramCacheKey(St),Dt=q.programs;q.environment=M.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(M.isMeshStandardMaterial?Zt:Vt).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Dt===void 0&&(M.addEventListener("dispose",et),Dt=new Map,q.programs=Dt);let Bt=Dt.get(gt);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===ft)return ul(M,St),Bt}else St.uniforms=Z.getUniforms(M),M.onBeforeCompile(St,y),Bt=Z.acquireProgram(St,gt),Dt.set(gt,Bt),q.uniforms=St.uniforms;let It=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(It.clippingPlanes=at.uniform),ul(M,St),q.needsLights=Nu(M),q.lightsStateVersion=ft,q.needsLights&&(It.ambientLightColor.value=O.state.ambient,It.lightProbe.value=O.state.probe,It.directionalLights.value=O.state.directional,It.directionalLightShadows.value=O.state.directionalShadow,It.spotLights.value=O.state.spot,It.spotLightShadows.value=O.state.spotShadow,It.rectAreaLights.value=O.state.rectArea,It.ltc_1.value=O.state.rectAreaLTC1,It.ltc_2.value=O.state.rectAreaLTC2,It.pointLights.value=O.state.point,It.pointLightShadows.value=O.state.pointShadow,It.hemisphereLights.value=O.state.hemi,It.directionalShadowMap.value=O.state.directionalShadowMap,It.directionalShadowMatrix.value=O.state.directionalShadowMatrix,It.spotShadowMap.value=O.state.spotShadowMap,It.spotLightMatrix.value=O.state.spotLightMatrix,It.spotLightMap.value=O.state.spotLightMap,It.pointShadowMap.value=O.state.pointShadowMap,It.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function hl(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=ps.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function ul(M,F){let X=ct.get(M);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Du(M,F,X,q,O){F.isScene!==!0&&(F=xt),Tt.resetTextureUnits();let it=F.fog,ft=q.isMeshStandardMaterial?F.environment:null,St=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:mi,gt=(q.isMeshStandardMaterial?Zt:Vt).get(q.envMap||ft),Dt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,ne=!!X.morphAttributes.color,ye=Vn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ye=y.toneMapping);let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=ue!==void 0?ue.length:0,Pt=ct.get(q),me=p.state.lights;if(Ot===!0&&($===!0||M!==x)){let Fe=M===x&&q.id===S;at.setState(q,M,Fe)}let Kt=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==me.state.version||Pt.outputColorSpace!==St||O.isBatchedMesh&&Pt.batching===!1||!O.isBatchedMesh&&Pt.batching===!0||O.isBatchedMesh&&Pt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pt.instancing===!1||!O.isInstancedMesh&&Pt.instancing===!0||O.isSkinnedMesh&&Pt.skinning===!1||!O.isSkinnedMesh&&Pt.skinning===!0||O.isInstancedMesh&&Pt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pt.instancingMorph===!1&&O.morphTexture!==null||Pt.envMap!==gt||q.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Bt||Pt.morphTargets!==It||Pt.morphNormals!==Yt||Pt.morphColors!==ne||Pt.toneMapping!==ye||Pt.morphTargetsCount!==re)&&(Kt=!0):(Kt=!0,Pt.__version=q.version);let Xe=Pt.currentProgram;Kt===!0&&(Xe=fr(q,F,O));let Ci=!1,qe=!1,ys=!1,ge=Xe.getUniforms(),Qe=Pt.uniforms;if(G.useProgram(Xe.program)&&(Ci=!0,qe=!0,ys=!0),q.id!==S&&(S=q.id,qe=!0),Ci||x!==M){G.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ge.setValue(I,"projectionMatrix",M.projectionMatrix),ge.setValue(I,"viewMatrix",M.matrixWorldInverse);let Ve=ge.map.cameraPosition;Ve!==void 0&&Ve.setValue(I,lt.setFromMatrixPosition(M.matrixWorld)),Lt.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,qe=!0,ys=!0)}if(O.isSkinnedMesh){ge.setOptional(I,O,"bindMatrix"),ge.setOptional(I,O,"bindMatrixInverse");let Fe=O.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(I,"boneTexture",Fe.boneTexture,Tt))}O.isBatchedMesh&&(ge.setOptional(I,O,"batchingTexture"),ge.setValue(I,"batchingTexture",O._matricesTexture,Tt),ge.setOptional(I,O,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",O._indirectTexture,Tt),ge.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",O._colorsTexture,Tt));let je=X.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&st.update(O,X,Xe),(qe||Pt.receiveShadow!==O.receiveShadow)&&(Pt.receiveShadow=O.receiveShadow,ge.setValue(I,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Qe.envMap.value=gt,Qe.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Qe.envMapIntensity.value=F.environmentIntensity),qe&&(ge.setValue(I,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&Uu(Qe,ys),it&&q.fog===!0&&K.refreshFogUniforms(Qe,it),K.refreshMaterialUniforms(Qe,q,H,J,p.state.transmissionRenderTarget[M.id]),ps.upload(I,hl(Pt),Qe,Tt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ps.upload(I,hl(Pt),Qe,Tt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(I,"center",O.center),ge.setValue(I,"modelViewMatrix",O.modelViewMatrix),ge.setValue(I,"normalMatrix",O.normalMatrix),ge.setValue(I,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Fe=q.uniformsGroups;for(let Ve=0,Ia=Fe.length;Ve<Ia;Ve++){let ai=Fe[Ve];Gt.update(ai,Xe),Gt.bind(ai,Xe)}}return Xe}function Uu(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Nu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,F,X){let q=ct.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ct.get(M.texture).__webglTexture=F,ct.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let X=ct.get(M);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Fu=I.createFramebuffer();this.setRenderTarget=function(M,F=0,X=0){L=M,C=F,R=X;let q=!0,O=null,it=!1,ft=!1;if(M){let gt=ct.get(M);if(gt.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(gt.__webglFramebuffer===void 0)Tt.setupRenderTarget(M);else if(gt.__hasExternalTextures)Tt.rebindTextures(M,ct.get(M.texture).__webglTexture,ct.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let It=M.depthTexture;if(gt.__boundDepthTexture!==It){if(It!==null&&ct.has(It)&&(M.width!==It.image.width||M.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(M)}}let Dt=M.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Bt=ct.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?O=Bt[F][X]:O=Bt[F],it=!0):M.samples>0&&Tt.useMultisampledRTT(M)===!1?O=ct.get(M).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[X]:O=Bt,E.copy(M.viewport),N.copy(M.scissor),D=M.scissorTest}else E.copy(tt).multiplyScalar(H).floor(),N.copy(ot).multiplyScalar(H).floor(),D=pt;if(X!==0&&(O=Fu),G.bindFramebuffer(I.FRAMEBUFFER,O)&&q&&G.drawBuffers(M,O),G.viewport(E),G.scissor(N),G.setScissorTest(D),it){let gt=ct.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,X)}else if(ft){let gt=F;for(let Dt=0;Dt<M.textures.length;Dt++){let Bt=ct.get(M.textures[Dt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Dt,Bt.__webglTexture,X,gt)}}else if(M!==null&&X!==0){let gt=ct.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gt.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(M,F,X,q,O,it,ft,St=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){G.bindFramebuffer(I.FRAMEBUFFER,gt);try{let Dt=M.textures[St],Bt=Dt.format,It=Dt.type;if(!Lt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-q&&X>=0&&X<=M.height-O&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(F,X,q,O,Ct.convert(Bt),Ct.convert(It),it))}finally{let Dt=L!==null?ct.get(L).__webglFramebuffer:null;G.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(M,F,X,q,O,it,ft,St=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt)if(F>=0&&F<=M.width-q&&X>=0&&X<=M.height-O){G.bindFramebuffer(I.FRAMEBUFFER,gt);let Dt=M.textures[St],Bt=Dt.format,It=Dt.type;if(!Lt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Yt),I.bufferData(I.PIXEL_PACK_BUFFER,it.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(F,X,q,O,Ct.convert(Bt),Ct.convert(It),0);let ne=L!==null?ct.get(L).__webglFramebuffer:null;G.bindFramebuffer(I.FRAMEBUFFER,ne);let ye=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Eh(I,ye,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Yt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,it),I.deleteBuffer(Yt),I.deleteSync(ye),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,X=0){let q=Math.pow(2,-X),O=Math.floor(M.image.width*q),it=Math.floor(M.image.height*q),ft=F!==null?F.x:0,St=F!==null?F.y:0;Tt.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,ft,St,O,it),G.unbindTexture()};let Bu=I.createFramebuffer(),Ou=I.createFramebuffer();this.copyTextureToTexture=function(M,F,X=null,q=null,O=0,it=null){it===null&&(O!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=O,O=0):it=0);let ft,St,gt,Dt,Bt,It,Yt,ne,ye,ue=M.isCompressedTexture?M.mipmaps[it]:M.image;if(X!==null)ft=X.max.x-X.min.x,St=X.max.y-X.min.y,gt=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,Bt=X.min.y,It=X.isBox3?X.min.z:0;else{let je=Math.pow(2,-O);ft=Math.floor(ue.width*je),St=Math.floor(ue.height*je),M.isDataArrayTexture?gt=ue.depth:M.isData3DTexture?gt=Math.floor(ue.depth*je):gt=1,Dt=0,Bt=0,It=0}q!==null?(Yt=q.x,ne=q.y,ye=q.z):(Yt=0,ne=0,ye=0);let re=Ct.convert(F.format),Pt=Ct.convert(F.type),me;F.isData3DTexture?(Tt.setTexture3D(F,0),me=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Tt.setTexture2DArray(F,0),me=I.TEXTURE_2D_ARRAY):(Tt.setTexture2D(F,0),me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Kt=I.getParameter(I.UNPACK_ROW_LENGTH),Xe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ci=I.getParameter(I.UNPACK_SKIP_PIXELS),qe=I.getParameter(I.UNPACK_SKIP_ROWS),ys=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,It);let ge=M.isDataArrayTexture||M.isData3DTexture,Qe=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let je=ct.get(M),Fe=ct.get(F),Ve=ct.get(je.__renderTarget),Ia=ct.get(Fe.__renderTarget);G.bindFramebuffer(I.READ_FRAMEBUFFER,Ve.__webglFramebuffer),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ia.__webglFramebuffer);for(let ai=0;ai<gt;ai++)ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(M).__webglTexture,O,It+ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(F).__webglTexture,it,ye+ai)),I.blitFramebuffer(Dt,Bt,ft,St,Yt,ne,ft,St,I.DEPTH_BUFFER_BIT,I.NEAREST);G.bindFramebuffer(I.READ_FRAMEBUFFER,null),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||ct.has(M)){let je=ct.get(M),Fe=ct.get(F);G.bindFramebuffer(I.READ_FRAMEBUFFER,Bu),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ou);for(let Ve=0;Ve<gt;Ve++)ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.__webglTexture,O,It+Ve):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,je.__webglTexture,O),Qe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,it,ye+Ve):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,it),O!==0?I.blitFramebuffer(Dt,Bt,ft,St,Yt,ne,ft,St,I.COLOR_BUFFER_BIT,I.NEAREST):Qe?I.copyTexSubImage3D(me,it,Yt,ne,ye+Ve,Dt,Bt,ft,St):I.copyTexSubImage2D(me,it,Yt,ne,Dt,Bt,ft,St);G.bindFramebuffer(I.READ_FRAMEBUFFER,null),G.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Qe?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(me,it,Yt,ne,ye,ft,St,gt,re,Pt,ue.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(me,it,Yt,ne,ye,ft,St,gt,re,ue.data):I.texSubImage3D(me,it,Yt,ne,ye,ft,St,gt,re,Pt,ue):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,it,Yt,ne,ft,St,re,Pt,ue.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,it,Yt,ne,ue.width,ue.height,re,ue.data):I.texSubImage2D(I.TEXTURE_2D,it,Yt,ne,ft,St,re,Pt,ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ci),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ys),it===0&&F.generateMipmaps&&I.generateMipmap(me),G.unbindTexture()},this.initRenderTarget=function(M){ct.get(M).__webglFramebuffer===void 0&&Tt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Tt.setTextureCube(M,0):M.isData3DTexture?Tt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Tt.setTexture2DArray(M,0):Tt.setTexture2D(M,0),G.unbindTexture()},this.resetState=function(){C=0,R=0,L=null,G.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var rg={100522651035:{width:2.94,floor:8,floors:11,side:1,finish:"sand",note:"\u6D0B\u5BA46.7\u5E16\u3002\u7384\u95A2\u304B\u3089\u898B\u3066\u5DE6\u306B\u30AD\u30C3\u30C1\u30F3\u3068\u53CE\u7D0D\u3001\u53F3\u306B\u6D74\u5BA4\u3002"},100528368342:{width:2.94,floor:4,floors:11,side:-1,finish:"sand",note:"\u6D0B\u5BA46.7\u5E16\u3002\u53F3\u306B\u30AD\u30C3\u30C1\u30F3\u3001\u5DE6\u306B\u6D74\u5BA4\u3002\u7A93\u5074\u306B\u53CE\u7D0D\u306E\u3042\u308B\u914D\u7F6E\u3002"},100539969708:{width:3.14,floor:5,floors:8,side:-1,finish:"slate",note:"\u7384\u95A2\u53F3\u306E\u8ABF\u7406\u30B9\u30DA\u30FC\u30B9\u304B\u3089\u6D0B\u5BA4\u3078\u3002\u9ED2\u3044\u7A93\u67A0\u3068\u7E26\u683C\u5B50\u306E\u5916\u89B3\u3002"},100537522060:{width:4.9,floor:34,floors:58,side:-1,finish:"tower",note:"LD9.4\u5E16\u3068\u6D0B\u5BA44.9\u5E16\u304C\u30D0\u30EB\u30B3\u30CB\u30FC\u306B\u9762\u3057\u3001\u5965\u306B\u30AD\u30C3\u30C1\u30F32.3\u5E16\u3002"},100528609478:{width:4.84,floor:8,floors:10,side:1,finish:"brick",note:"LDK10.9\u5E16\u306B\u6CBF\u3063\u3066\u6D0B\u5BA43.2\u5E16\u30683.0\u5E16\u3092\u7E26\u306B\u914D\u7F6E\u3002"},100540393584:{width:3.13,floor:4,floors:10,side:1,finish:"honey",note:"\u6D0B\u5BA412\u5E16\u306E\u5965\u884C\u304D\u3068\u3001\u53F3\u624B\u306E\u30AD\u30C3\u30C1\u30F3\u304B\u3089\u7A93\u307E\u3067\u306E\u8DDD\u96E2\u3092\u4F53\u611F\u3002"},100534366433:{width:2.97,floor:7,floors:15,side:-1,finish:"slate",note:"\u7A93\u5074\u306E\u6D0B\u5BA4\u3068\u5965\u306E\u30C0\u30A4\u30CB\u30F3\u30B0\u3092\u5F15\u304D\u6238\u3067\u4ED5\u5207\u308B\u69CB\u6210\u3002"},322644:{sqm:14,width:2.85,bed:1.4,finish:"blue",note:"\u30C0\u30D6\u30EB\u306E\u63B2\u8F09\u4F8B\u3002\u6DE1\u3044\u30D6\u30EB\u30FC\u306E\u58C1\u3001\u30D9\u30C3\u30C9\u30B9\u30ED\u30FC\u3068\u7A93\u969B\u306E\u30AB\u30FC\u30C6\u30F3\u3002",type:"\u30C0\u30D6\u30EB"},302874:{sqm:11,width:2.45,bed:1.4,finish:"ink",note:"\u63B2\u8F09\u56F3\u306E\u6D74\u5BA4\u3068\u673A\u3092\u5165\u53E3\u5074\u306B\u3001\u5E45140cm\u306E\u30D9\u30C3\u30C9\u3092\u7A93\u5074\u306B\u914D\u7F6E\u3002",type:"\u30C0\u30D6\u30EB"},383360:{sqm:16,width:3.08,bed:1.6,finish:"indigo",type:"\u30C0\u30D6\u30EBA",note:"\u516C\u5F0F\u306E\u30D9\u30C3\u30C9\u5E45160cm\u3001\u9577\u3055203cm\u3002\u30B7\u30E3\u30EF\u30FC\u3068\u6D17\u9762\u3092\u5165\u53E3\u5074\u306B\u96C6\u7D04\u3002",source:"https://www.tobuhotel.co.jp/asakusa/rooms/"},328827:{sqm:14,width:2.9,bed:1.4,finish:"wine",type:"\u30C0\u30D6\u30EBB",note:"\u516C\u5F0F\u306E\u5BA2\u5BA4\u9762\u7A4D\u3068\u30D0\u30B9\u30FB\u30C8\u30A4\u30EC\u4ED8\u304D\u306E\u4ED5\u69D8\u3092\u53C2\u7167\u3002\u914D\u8272\u30FB\u914D\u7F6E\u306F\u63A8\u5B9A\u3002",source:"https://www.pelican.co.jp/asakusacentralhotel/room.html"},J003340648:{seats:40,cols:4,rows:5,finish:"mint",note:"\u516840\u5E2D\u3002\u30C6\u30FC\u30D6\u30EB\u4E2D\u5FC3\u306E\u30D1\u30F3\u30B1\u30FC\u30AD\u30AB\u30D5\u30A7\u3068\u3057\u3066\u69CB\u6210\u3002\u914D\u8272\u30FB\u914D\u7F6E\u306F\u63A8\u5B9A\u3002",source:"https://www.yim.co.jp/shops/detail/35"},J001284849:{seats:35,cols:3,rows:5,counter:5,finish:"neon",note:"\u516835\u5E2D\u3002\u63B2\u8F09\u5199\u771F\u306E\u8D64\u308C\u3093\u304C\u3001\u6728\u306E\u5929\u677F\u3001\u767A\u5149\u3059\u308B\u770B\u677F\u3068\u30AB\u30A6\u30F3\u30BF\u30FC\u3092\u8868\u73FE\u3002"},J002647758:{seats:80,cols:5,rows:8,finish:"bakery",note:"\u516880\u5E2D\u3002\u660E\u308B\u3044\u6728\u76EE\u3068\u308C\u3093\u304C\u306E\u30D1\u30F3\u58F2\u308A\u5834\u3001\u7A93\u306B\u6CBF\u3046\u30D9\u30F3\u30C1\u5E2D\u3092\u8868\u73FE\u3002"},J000126595:{seats:18,cols:2,rows:4,counter:2,finish:"oak",note:"\u516818\u5E2D\u3002\u767D\u3044\u30BF\u30A4\u30EB\u3001\u6DE1\u3044\u6728\u306E\u30C6\u30FC\u30D6\u30EB\u3001\u30B0\u30EC\u30FC\u306E\u30D9\u30F3\u30C1\u3002\u5E2D\u7A2E\u306E\u8A18\u8F09\u306B\u5DEE\u304C\u3042\u308A\u914D\u5206\u306F\u63A8\u5B9A\u3002"},J000103462:{source:"https://www.hotpepper.jp/strJ000103462/",seats:45,cols:2,rows:4,terrace:4,finish:"river",note:"2\u968E\u306E\u5E97\u518516\u5E2D\u3068\u30C6\u30E9\u30B94\u5E2D\u3092\u30E2\u30C7\u30EB\u5316\u3002\u5E2D\u306E\u914D\u7F6E\u306F\u63A8\u5B9A\u3002"}};function ru(i,t){let e=rg[i.id];if(!e)return null;let n=t==="cafes",s=t==="hotels",r=t==="homes",o=n?e.cols*2.14+2.2:e.width,a=n?e.rows*1.96+3.8:(r?i.sqm:e.sqm)/o,l=e.source||(s?i.url+"photo/":n?i.url+"appearance/":i.url),c=r?`${i.layout} \u30FB ${i.sqm}\u33A1 \u30FB ${e.floor}\u968E / ${e.floors}\u968E\u5EFA`:s?`${e.type} \u30FB ${e.sqm}\u33A1\u306E\u4F8B`:`\u5168${e.seats}\u5E2D${e.terrace?" \u30FB 2\u968E\u306E\u4F8B":""}`;return{...e,width:o,depth:a,cafe:n,hotel:s,home:r,item:i,summary:c,source:l,title:i.building||i.name}}var ou="data:image/webp;base64,UklGRmILAQBXRUJQVlA4IFYLAQDQAwedASq/BxkDP02aw1qwv7+/qDP7o/ApiWRtobxiX5zLF/f6c7g/pnBYoF9E5dbP4U7S0/DVRWMI638mdsT+ov/B8Lz0//L9MX/qeBJ3v/lewR5rubv/hbabSS/7/M38Bpl/NxwLfPQ//P3//Ezx/x5P2H37fSp/+84/vf/96dHy//35sP/x+/3wG/evTo9ZX9w6ML1uf7Pp//Xg3XzIfvjf77eqP5Z/kf/j/e+gv5f+0/+v997jf/Vq/+r//PRP/D/73///5/XH///+bzh+yH///8Oai/66Yn/zw6+h7/762f0v/+6efLo/48//tL++wwhSqNhCDsh5YZ1mytPkHKAgsgun16+6bVvTLGe7Z1afDuo+OZ8+ciFOAgzLg1F6ZlDUIm68UpzMMGu0VlK4mYxSYdQJLOq+TNm8+0k4PL4T0tcG56zNWmG/4QPIyEqqJIMw+mNS2dUEyOkaU4SbtGJEOHKAvhUW1PJA4lCsd5+FJ1hBeAj3tpKGJY/G2/UH6O4YoST+WCStSviymQg9qgNMlbOP1Fr4pONjD+wGSNJAfBtMOt4qDBaGWGPvcXjQohhCG5jb3y9OrwNV1JaHD8Y2/bk47Er2B1o26Z08tG9ERWSEUR56eUdqDo2IqEb+uJFCsDQu3PBAuada3y1nJID9Oj/1YTxRPrQ/dKPshzv1I9tzFeCGphuT0fD8GMdG0ZFUFO5A9W7/QufYOu/sFr3o5Qmjp7y+zaaVBXv9PkvkmbQOv+W0qMCy+jflWiTAUeBQS9kY3Aq06GKwwDjdZNSpBDyoRlXSnM+k+2W0gv2G5FOf+XLbN5AWoto3ha6l+UBDhPSvgx4XNQXZZhkkH7zoKFbvvYEnhAZkiRVUhyB3kO/3k3yNKAkfWJ7C0yNFJeSn6mG0MJxbnKd/IMhsSPV4aJPlhNThno+Lo1GiHBXAqcqlZnlozkqREUBagu6af5h0PtbmDTl7ZqtCAaJ1V2WDmdVMl+ubgse0LQMlnDvVTau4CqMB5xJ8Nr8DagOhb31QEjOWWv6LrhSXcmf/L1wBCZGcmlf/+nZ50b/rRVYU5qJfdsV+lgdGrGyxZRe3BwLgXSyU8z97XPhjXfxKwo9oyV3YXQ4a2r3F7AHPicT82Y17DA/GrmbShkJc+u/5o99Mqe8UEzm8s590JqMZzZ2qkolE823hciR5IZBCsZuJ/kg1LFzoJk5hny+SzRZuJcBFwoO1NBd43uXDDQVGW7VuR0+YP4r/TmBK43lw64LJFNLsBhF0QkERz/x75sn2OnAHfA+jqcYj8htNjovKlXzBCVeX8cxAS7kP4w/2156kqc0ICyEbyjB4AkAUiG8/7u/jn+0lAi4tf5GVXMzGkYICKBWrgtuBhyiueIIClgCdjSjZSkhROFVjzUwB/5se5SxCZQ9is+2xlVKIhC89OjRQIuf3CyJlo7e3sLl9AvDVT9rfgdjNUteUY7olgdG1TEdm1C+WlyBdH2FvgWRSN2caX3A724IjUUK7EoOdI/s557tAx4+xy1ug/T4LRsN3XlsIlQJTIw2NGhRPQS+vJ7FpRcXOH3GbKQmxwmNgtwWfea/JRj85W7KxoPfwc7tw9gUX8DMPHMekokYarFkAep7m9DNXvjoDyJBGQNrMopNtrCB4AR0mGj80brfg/kNEaqwUD+5oN4KJMo9vNxmFugJby+gX7dtyrV/AoX2ENKL5wG/PVADhtVcbp+/A3gJZUEcIeRwj/Db0d9DPDAQgG5DqUIJGWug7hcZAtrx2SB9RAFtYU/MCz759vW4thFj23qK8USTk4HxFzPpcfVGpfBXA/T5DhIRDYxNTuzIWjaDlLcSuMw9qQXH+mKC5Uw3iI8QTewmnSWdRVzZ78NPTSfpMPjDoOK1/c0StId5hxhiir47hD1TB+/vrfvssCcHZXZgx3GJvr4/OmopzehAgaVv8JOG9myJi6gnEDs9MA8mBDpN5ZrRP/XwZbyuggmA8VJw/0bYHzEjUv30Esgb+TcWnVpo0y2kZZ6og98N3YGDw0b3rIyFV+cKwDXp/0+R+j9CKHbasrehhBgdGH+73+DkOSyRHJHtVshjlK/IH9NTLAcq6OzCjn3u8UZx7IKv988IaNOnS2KzlxvRpPoVnNW+eTrEyvSnF8k1sCrDCnyUN0CANSyD+uaaAQwlgCG6eXx9f3McJ92ZIHGeu/dbG/+pas8M5lYowOUtHNjY4Ld1vURwWbS0PKin4X8Z+EqtcQ7yUAWXHuuf+hkn3ZXk63+8Zi134tcMCkf7VmFoqHBt7OZ5YVL8yvT38atAFLAdcGC+ftOl18Q3tzQOZ+6fxDKn8LZSFofH/5uGI9tsRmbqb1Ggpt2ofzHvtr3hBZ419h/9f5ElQE2S/DdmxT/Ut71z24jXwe7jbAOUbxR1xgE0DwlksQZ29tc8oczVhXkpwQBVjRDfnHlLuKjUzzL+xKWAG9VWb9t17K1c/CRZJKMjquvxP8mbLlGenc13TKp6GdH7hmMxPlxxEr939IqiUi5hRFJd65xBa0pSIl5eNFmElKNLzQADqKUtg7LvhEzrAKjCzwQlghvQQicKB077PHbyyol0NxeZXnamFtrIOD10ttyWpxXVQc5iGIIUo31AZhfi1gPD0bDM1N3Ka/01Zwo9eFOr+3VW8NBYMeRnvxK3ipvKDUb1cslwHcyn0Z/42fqoMvNxVyUHHeAejwUAtuz/LFbcfSA0opMw1IZCM0+NoEjwTyQDl7m9RxAclBflSAfLFUS3UcyiKSypNlNB3w2fkZsqTyQMn5kpRuzNWTbFygZpSA9UPjPo4VD60YsJvEfmIxz0vBHFeup0FJutqxq3HHuGPFdp52/zZR6gN05xNyenaE1hmkAMFiPPpZJHFWaI2tAskFVwPV5AFXGb/4p/+rXp4lfl0xzIZd7c8orsz4W38DrlTlVQaDsMyrrmXHmnQtlAHyr1xvFI8/Gp0xcGYYBg+4jZrRIhIcOGhDPk0BAo+JslwfyUsPqo7CLkrHekmbCw2g3okCscvC+j9cThWbD9mJIhOl+pPWJbQxm+++wj+vL2Wt/1xtl49blmobz/xS45s5isKdAIBfUtu6/cPhCQL8TvhPQx0JvlBWnAWbGNIwQzlqYdHHQAtmM+/4FqotWMVfh0Y/DeYGlPiqeRZf14XhEZOUMrBrEsButOXIYtPy1XNtYBrWCPPm1HawwngzQ4IZtcz3e1q49TvIzCp8mdc0Stwr8D1hWBA/f+JA/VE48MepNatGSSM/mNG8WxTSa7TuDLuRDxnk90lLcME5k3f2U5Vlcxt7lj/hKjGp2WxKCdHlsykqorLBczihMH8Rby4a7K3J3rouXSz6X5J+2pTgBf0NVSXT4Y1WJ9QF3m2WkoG1771mKv1P6RtoVgy1h8ZNDbcQ6dSdKLJKbP1+/kx4+mSgZr1O5wYAQLZtd2Q6CZ7MZZvid6E0yIa8vpSdv7/3Pb8dwtkXqnD7psCxetFZD9zjcNEONzbRn7oAeKzZUK/A2Ej/ok/zKrBADAU/g0IpYp0ePmV1aK2MwQkEgtGxLyib3tvMUVV7ZIsuuiboKW79g3fxM0/XYLJ4GaYEOn+IHI6B+Clt2qeUY40xGZZ6DgzjOE2NTX6wji7XdLiQrYwiY6wnbG9W98OAzn5leqnO2nLA31Jl+z8UO8WTNVG/MISTebfksa7moYJJw1hUdaXXr4mugxGUMyGNvamlxw4g98r8orueDJMt42I3/g2I59cPJVG9LaIb0IsQ2w9gmx7HQT+PVGkyIUj6vKY+vE7pXT/G55E+As6re9RRkZp5Z3MkqVazdSrdt375rel7EwIuLwmzVQYPCFy/Jq0G7zWLW4mj7aMYg6dhbBYMMLm6dhiAamQBtNHI0F4esrix/bHF2c9crvC8e+P0YDHL8s8aeJQz4LAKlEgp1cfc19IUi7mS4l+nFUg84+KvwKnoLUJ367B6BAoTo0Y/aOJ+HcWwnrCggIVsBUePu6ljgnryiETVQ7hJPGsKkHlofMmAqBO5AM8EaTSdn7HClXHCZBC3EzwiIzN/JbUPA1R9aNWCrALs0O063BXUVj2qKNl7RtjJzC2ggz/jGxxGHGn34BqFrCJlE9Bv2JpDDwcwVteB3Io2DI3DOuQauG8buqyiy+WdB3Vpc22SRYS3ITLLO5K2kuGToXuVBDsWRE/98DHO+qpddS7ldRYFnqUODt2HKl3OLK5F7gAFKyrHe3shFqDuyxqQ6mnyWip4VqR5zhCvUYITIhTDBHe/1C06CgvYB34NTMROIyQ1OPPkqZiBDa2yuBMqU+UfLwvjcftFZ9h7KhV9+2ewGqbo+zGo62hpEOMGWXz5fs+CVxiD6SwQe/ADFZNyTtmhWqfW4daP4eO1WNm2Ca2JVxyiZCkHAY5x1wHMCLl7o5e2MqHZqPnErKUyCG2KeTBOgxOrxa0r7r7bgpKvSFf6xWUQ0mOBXWlAwIodGWOw+qFFt8MXxuTAG1tTSKL4h0FPD497jqGRotBw8qHN2hBYZ19ONOAeMldMj2hJQBIgl6NR6v2ewWOna8Z/nLYbysp/8XMn5qmrXLRyJtCkZy/8UAqC5fQH+xkmptUwP3zrAdcZlKRHjiRqTucmgx4+6wJLv+E/wju8m0Dz24zAjDt4rucOEaiClT79vPjBXvspxpOLDABIj9PBHqxG+CmuBA7sAV/+SVT38HU7Jf8YKPv9Sb2FyfkE8IICrs8O/4KKpG0c3gN8CM4HBh+l3PSdLxw14pZzrxUvnySNTJxKUrYKFdbe48/JIfwdohigcyPwJoVWcfwoBdMkR2IYLZbjMDuoM8Foy10/MymyPN1pgMb0EaewWlBl9ccbxdMpPrRTRsg35mwOq9ePT1THVKzh+BwSOllMDGjd6d7IP+MN+5yEXJCyEIm7HfIFMBTlm7uK+Mx8jaRb0R6BD4dKFmXh7yqznqgJ6DLLRSrMRxM1B0CsrVz7PxoIifvzIV//babDFi92n+IU/ebvUGp1+OL29xnlk2JDsgDbTnTeVxOUkugyyALcy6Jd9SxP1v7hWZ/jpZ1FkJ2OzRSR/gofhHpu79zRdTRpfQb6kGCSXXNlmN/SqoQUfNC9lKscP5YL6jVE2AkpPR8j0xrZJSFdqtL7AK3bBP4OOzUkF/KnZfiGPm3n0qFl7eNtkv12hUATPZjxgFnSpCyGlZLfUOJxIKBn6m26aeQUoYdJITsthH719AxJM1NUn/IhljaDdbKMOabZSNW1Ak5MZ8BuMjMezIBaG3ZOjy38BqGt/zh4uUfllropsSxtnOg6w58qztIYkYI027EUOH8JApy8DAjDhtd3XH8x1vM8cLiNCM29YCcG2urA+v2Als8iB4oqh2vliA+Swx0Z4wzP1+ByytwpuWiYxDplHU+bk3RONksMPEGfYljSKowWJpft2s1W2GNNVLGdmAevm+DeN7+WWiX2wBfSyE/6OTnQWFkhAXSUye5UPDOWOEIXmrMYvs9sJls5HOv8pPVPD6nk1Gv3sZcRFn8YcMZs68Mz1TLsBnmh2VIUMAxXdRhYnRBaKbwoQERx1INMEGf8mkBqQCwAKJMHD6D8u0uEmANUtf1jmTr8C0om4avMmAJDc/8QGjmjC/Ek6HMvPKfdAy9LoErVK/qQbrHKihw0iZuGyrw0Ht8ThxSbmLO8Zw5msKogZ9qQvOmp+NRrywldi3FNGoIrWVojFOPORUoPrX6pZo6MDIPPYRYKhgV6QABSFp5/qg4lJXWOmGqXxarKbcthFOBZa6HUrtfI/Cvkqsa5yZ5EdosWa+pbnKn9/a7w8/ApLIK5ogMaXJfn36DdjRrVista+W8bffRo1VtasEouxCMV7X9ofOI5FO91OPF1wjv/pddPvfZSDhhQb9wlBP4Z4Yw1ac1dLOszd/vSMFgQ86DKTUG5BmhWTYNidT2ctzmHcT4sQ7mDsfWuIo3cJSXGT1lKOLNPnZn+0/uEw7I2psx8h9zMUbVvr9ifD6pZAj1nRG5IXd0+pa3LYlHQ9saDK6AiJtuQRAU1G1ccTJYBrB6qV/naco9Y5JgaPxrBuD6wrRfRRjesIfVx7wOSK1aYWNWdA0IMnyE0uv8jpNevdlbFkGLQhk6nGX6I0UbYynaaicNUO1ga19yCZsFffeV49fGONMkwTgRFz33QFPc01jTuBCuNsLWuX0mO3PzglD2ucmN9+o2saGL8sIF7GsuEmqUrzRiwYb2dt44CEWX0ljf6gBkyNl34kRUa7JGTVl8oFg2FmZd/PhoMDVd72PWPOyAdsQ2t9HQStaIn5ndj0WbuSWL8RotxRgCFcqb395MUQa4w8DO9I1eSZtMGr8XlPN1GBr0hlNK3/oXH19TiJoIoRINx3ao85o97vsKTfgBXBqfRHqvwH8bjcD29PQF3u+Mx0JeZIzF/sAayAQfAvseAtsXaL1S+q0DAJzouPVdY/GImtFj15NGEnIoRIw3LNxl0/vmpYo38/2mnBxSg6mM4qCVOf7Z2f6sUSMxdIeU2i34BN1+7mDYFBcu4HnSluSZe5opQ8qlkQp1f7/cxy+98naZGvm1KWuFiE5TCHUPjb2v/bVAdMIplmL2O7pMlmwrgRH5G+MLDDg8hUNnfozIGn2iTYogUYzpNtqDjczyJsRfefmFre9KuKlbLXIKO76lm14W7Ou1pacQ10vpJ1k7Dh/RwUX0w7HYRRdr9nfZaZSulcK86OPWtaYjy5SgrJ8vQSxoq/BL05ALQtS+1pV8LNmXx2HrARTC63c+glX+yeHxGgGcoTkCO6/PBO+Vh/bPtysToUHBC+dM5FDcGb14igAJM+Nr1RMFwzc2tnwCXdjLkbs3L//a6YuTTOv82uwtvcUdHgGsr/66kj/63p6gFotRiPpo0Jj4KbtqAjqVhiPbZH5El89Qq7tUkgKexu4fZAapfk/1h1LNDhfX13/X24FRxU82FvqywV+0hhpYMdXFvvAKgsyXwjoauJaZA5bmRH1/wkE+Ed7zhT3qB1bH364qmp+PAnXW48ncHftz4o8P9O1AGbp1qScU0Bd/LB7e/yJIqTBladVaK5nJsyE5akEJWiYaOL2PcTaM1Mcp0y/Ut378b0jw7jurixlkkWRii1rriPFdl7hOme0/rkoGNHkxXcmj3vZzjueB8F+BKxtWjbAgboy4ZGi0ulTFbd3XEucxmW0FeueMCgZm091X1LeW+R5cCs8H78mbBcREy0tkV4JCVX1r+B1xFsJSfqNNBWH+8ecnj1Cl26VqnkWXZHVJ9B5xM3lscVqIZ8T9oLzE+EZRpFDtO1Ea3kYgViocywb4Te0cBi4DBsch3mE/vt/bXo7yCtcfRhrJOJi3MZ2kalfSSTtiuBAESRGNdixyFQj9lpVjlW9zGKit7v/k/wEeAYNkA7Pgwu5NvoHqI/MrN5UfPhq54lKAE2t/im5QPRyMmk4UuUU+MRqtINLdZd3GFSxj3LglBeCGFFqo2QdS6mwnucntMC/VF7qeip11ULwmmGjChtWyqvUBrwAcGvQWbuIjpAbtQBilRGw7hR+YRVwnHCFZT4drQSyLvKxY/H5n0c9XWLnN9Smb6W/3f44Y9Lbh90uFAqjpeUtDZqVGsQobxO4YLd0CA/zsNFxCK7Ubx6/bO/Y2xyaPWqtTGjPcoNME3W6HXI92a3li9dgbMH9MM6E/XacoV893lXyc/0O1FcMCkkKp4Z92E4x+3OIUAxKJpxbIK7KpXA/6dFOunF5gqqsKk36ZHYD4FDAqEzbPc6VhTlV1y5JuaNVw7NOeNULigSGvuyYWrA42KS6kkeHraYQ5Mt2fZbqGoEypTNrG0WfrLWiB8owqWC+Kdy0VDHqV/aJx8wC/Co65/ktIH7OCQ/TcYe1g3xjFZDYcAtgMDOGTLhVIAvIlmSk3/HAF84XFYyP5swfSTMm8ZPkfLqK7r/AjGFv7pAxIoifK7PXqoWJSb/Ylc+41cscurLVs7kjeMsEkAk4jM3i+bkkn6haiXbIOzxCHusNie63j+/pxCs7uEyW3M+Kcz+CiDC9nVXX3UepYNvpoGWR+P0luSTJeONNy/vNYxnYFzFAYJXXzX0mY8xZhL7B2wZsPEVa09Zcls0x1RdjLh2iZJ9+0LV5ec6UwZC6GOvTDxc64vY7P0/I9disc+chTLBTKbOQFWlabjWjc/7q996NQLpzYxaZRqruJRUmIbpPWYLBJu7Ia05NcYH4CRu7OTvGON2+3gfRU3cHarf79/KYNNdsHome4S7DejOehc67PMTTrk2FD2DwE+0+WxfCZMpfXaJC+1Iu5fFCsXH7O9hvqrtVhP0yqagx0TX1H8kmdG7m5Y6t9DTASrYb6m0EY7/SOgGU1qZGte/dq8Uz2LgdbIb74J7JL0/fOpufZ7YDAD9EMfTcD50K0C3+jcbDFhJfr1DDj0JDdCQRw/38X6v1dwwMIctE+92UqiiHayZxe8xftM3uxeMssp0kdZVZ0pxJH6CJJQRnKYM+ihdaBsxH0awFdHkpEtFkEPRmR6/xesCNp3VtZEaNcc7Qu+BFKY/AKb4fdyx3mBzbwnIdTTFg2hxCdI7/zM2QITuneojnWR/IZmQzrIkgjQyctGJE0lQRCIaGFEDb5bqGuUQAwR7ibByN/aegejNdli1eeakL1gUzOkxfrrt8AvgWVQFBJDuU4nriLtMbZwfhEDfdLkXr6pDSEEpDpiqi8Y+nbUgKiU7xixKx5U/sK7+lEyCwHAO2otv1n+gPni0o/nKCARUOUQF1FFtuQfS1MJeRQBbT6r8ULV8jJpHT9cSTa7mWoEYzO9HQz4SxJ+TD75QKy9GTZRKjSUmjjt4KKWevIy/lCuXroGLKmLLnNYTRrnsyMQE05aG8znNJEOmfp3BIQR7LU/3FgHnpjwHh+Ew+YlP5TmSqnqXu3L+SmYr1zbBKqxA/PyF9OR9ox/qomBAbRrgGpmXlwHlrarMqpUag7a3gng8zQEg0XBvQ+Yl9aGdLvnVUta05TTQlLt6WVJTWotAQkjzTUX+ufKrJjb2rBY1S40UGM7yLg2rBLt7hYV79DNSk/+FmND0C6uy0LKT5/1CvfwmJYdzauzLCRuKia37t0LfWGzfDNcXhDBh9WA9U6N+1bHpOC4brrFfMaAXbLbpf62Zmv1hjNBmc5v23IaSpfQuJ05VXC9tCsNR7okeUBdTNx5tjaTO/xwvYpZvRr3UrfkzV1UfLXrELt2sg1var8J17BehJDh24vVC3bwSEhvoJaZhRJUSVHdCYLcIXUwmY8y8zZG/6P4fCV2soCmvb//FLIUTL6Zabfn5rBQM9UVU+5D8aB5HQXa1+8MWRFMyyu3rogeS8Yx7I+dq+iEKshNBGWbKCfoMyi8Tmc9Feqj9wnCy62C8lnVKJmlENXRQXkXmYqCB1vZYLLVfzKH+TanwAglkTZoChCcm9keYxQEYEAx+3fGQ3fDYcIUeYY9J2J2IsOfua4iuL6MXdbdLCC9zOrZIlrcTLiHPb8pPAufrIUtr3C5LwYKTVTEfvMIy2B3/W17nyPqHeqy0WA1XDxJbuaoCnpR4ajjlUHIrL2bbd1McnzwL1z6NymeovtQoxn5mrSz65FJJOjshHgW3XccArtVhXT6UPCpSoi5+4VD06HpFSjd/aoHIKoKKP2xxGJL2AX+5twH5grg78aGYKcIDt4h8ukwahoAfOquQToYoidVDetf5Ofa0VOVxcVBv8Lcmw+UhJH1SDMTd2ptE+zTdKr2YK7H/W/9mP27NVCrxNWmrPcEWDL9hCXHcuvWEiTx6I1PTERX7sRcfwVIRdNhQPOTKjSe/Q3pm/jnmOjQwY3VGiYrWZGl2lOSPg5LfBpGHsHE5KuxxWuNUd5UTWTE2IQQoaZW5Yyun84zL+QAR+iQ9gzJqsze1Sm7FsgxF9r1mU95DHlfEl/Y8rBdwkxII3nkmkYz8tDtKFNN1So0R2tVH0AO9Q4EU3ZPhubDVC37Jq9qw4EJ7+JRQJUl5k7EqBmLoPA2j2DDgw4aRV3pcdx94FbnH45yr2tUXPvLpu9qWiztzFPmbxY+0kg31t67UiUnn9YOC3y89OSW0RFJ6ZCrOC4Hf/8+U0LYKUvJRN7LSUbDalOMAWJC5xlLn06O/gleZAVPTuxv+cbIWL6713rGvWYLutkSR39MtEKTgSSCk+AwJ59nieuL4TH6au/76fTc1vuFd5pRjuTtbZVZvzgAsQS7ugUptZhRmZohPh4DQdihOiZQ2YD7XnBmwrJL2ch8jk7dbgXn3GgC1ARTKrZ7Sn2vMxdFKbvBJ9XrAoRNwrhRzbi+y8ZD1yqAU5EOmfSiK5MvlHBwHY9tR0Y5proZGXvcVpD94ejpauFLkjGE5y2tF5NbI3PfpKupkPUkdi+crGn0J+ueYvYAwyhimrXwwDBx3mlYXwgvCeDHfq1GgYTliSJ8uLKMUpsqa9Xcdm4bogkptAoauYw0hpM7KWyG6k0ZdeoAFFoUUv86edx9VeUfZh7HlbOpDyvrgDeJFPg0wsTUaSWxUbEEy5M0t/ZjoqkADf4UPoKSYHmqEkj7mX76giHy5BjveuQTHk1LSSq3ALb9efarQ78xDsE7LUYGbk15lWvtuT8d1ZHdBRCjcDgnWHeZiwL6vPMVCIEQFCnjvFlIC97ZKc25bEf++0mFShAMX8d1BYRke4bkJm7+FlpsaGgokU5J4qadW1TxLH7CxT2yjvBO3JEEPQiW5RREvx6LZ7w+kay0TEZEn6ltpVAiNsKL5Afqrn13OGtJOSh4YD+ZN7obU/VKCs3uCCKwKyUjT5k5adsV7DvqktBCjn8gxbxw7cAKxOrlb4NbxIP04lQEPbCmsOv4ezHxH8I5/gJd3ekfCnaV8d8rFz0+Xk1e+67h6YFHw7SzeVraQhNNSlGhYqXMx+3WxD3Dea2m6CdTqpOTn/102utTY9Uza4XTE2DdsSeAIB4fxdc3IqDxMlyyoIjs9iYxGhvEVlQtCGIMi4a1bPkh+2oPbICf0nbr5+HrqY/dKzlNKboGMx/jWKU0jvQO07z/e0Suk4GXGTWFLqXZR13a2xI5O1Tecq/rT02z5l9TfeESWpq/5MOu3zwiS2g6g7LEylNvVfahMu1dWLRLEFuHO2nSSFIEUpSWnaIN3TBLa4CvzFJZKFbZfsJ4IvXgKfkfoOuTMHQYMo9UpU1F7ayY+fKnxpDexQEWS4zjYil1AaLRaOzR2I/SBiONCblahTarpzHFBbba2OGiwomUM2txLyDlqsxmkPEqbEbI+x6avnqbwmR7EE3etGxMFb8B6jdhZK5H9tD2kiMrk+Y5DQ+zu3B7YcYLdNGUUrJ3D0D12u9h0uIACYTWSWM0ZCzo99SlQjk5ANSaZcp1dpjGP4+4xIJu469UO4bOnBp1wdHE09JK6wJYMIsufU6uE0sdPbW0G6jlG8XavJfe1D88qOw8LzHSJypXsKafTTzxkDTmqQdH79r9k7JC65UrCn4NRpLRZIIizs6+haBJFnvvt7XImHnO45A6m3sDn9j1iZGrXdvafwqF5lRvlEOcyvKSqrHU+Wxg+lvnITMHYTd7GP692HEro5Tmn0XcywAEGJKceu3UiSNDWEMQJ80p6N9Hij/i6SxK9fiaxzsnJ2gUuIgq8JxWCuLHC0thmY/QR56qAhCoChNc0rnAhZ1fwDhf5cZgyd4PmAP+C8gmbBClwyGtGbj9HeDMFJ3U7aq9D78KXLMnEIe020bq/EzfiZyBI0bz7th7abXZyo6/31M2nDJXQbROGD9sOaNaFxtSGZ1+diQQ/RRibjna7iadfHlRVwVbNy37WqdAe2Xxx+YBvVSV+VxpqXx6SHFoquyUKPPYiU04zC5sy+okfj5nQ/g/AMXr4CmewEkwtknnIrMHBAEQbPM5O7sz9pKqc9G5qqM8RlwIdDUxvNnXoKhhJux4LOJbYrB9PV4lJ0rRu+ZxZu+qqLqYaC9thMbBtrSpEpsImfBGrkRkrOvLmN2fk1OqecwLhrYE3cgeMVi3JeMFrVVsiCJ14wlF1Qii0/6EtcPnZvjrGOMgnr6vHlyhj8nX4thveZP7kb/BrhaQIEdkE/H6DKQKet50Ax/xjxdcP2j8Qbrfo5zNZfQStmG04LWLcxfLsE8HHvTWutBVz3jC/+12I9+hO10fpJfrKRrDUnVpOTTr+TWsEcu48iFnMpeLlLrjWLJoIwPECsco/4JjFJXDglVSIUdS0dkhTfv6Rh223X9+0jlYQev/zSCw8Kb4h0+8P2YsScBPYu28uKciCM+CdxWoJaLE4AxycS8MkGoRDeKSihMgMepsdWZTrSidiQKBW53WatbZn5bYlVMJ3wfXGueq5fvujpSrelb/5dMMD67Kxy3KLzYRq7BsaKoK0hRLPSzXNDANEiCCfHmEXUWTAC0to0pO+IZ5eNtzmAlJ2aFf5z1XquSbp60vGEglW4EqoxkpRTwr1e08obelVCWLlufuoFO60LQGIs8h19GKe9ZQnEM8ZIEbIUbIq99lwChL2wwhB7FqW7WtEhY+6SSwRLEQ9YVL2zSUzOF/nP+9fO8M11CQkWfkOXRBLslivCAbcEWxfOQaKR+Kwh6Op87JGxTf3KQj4uckEbGtcItS7gPti1/MVEGm2qt7T+1ODzJSaeve6mCcy5OwWhUxd7SKNl9jc/QA7eWV8jieYj6zzE+KEs4qzy00DZm+b7RR2HpawHUzK8NxsKutH0oNc89SfpRzmBOKxotvBQoGN3yJp/ZmVqLF2lofdMFBR0PfU5vEmus0jjHHulxzUqZcVkzcpsvexKBeKRiovTRwDFMTtUWMfoJQEVC1e+1aNv/nVrF9qdP9hPRcfEX1JFEbRc/pJHpI/JEsG4Lwspedoq3B1jbT5KjWdDbSrYJGm41rtCN5tc3EVcQuDl0SVtbWjhcnbfR7x2BFuiTfw4021B0KCeUf7zSi6Lp0f4yYbrdmtz0geMCAQ7DYPcp2nw2r/pj3KruajpreXOkE14Wa8wbXk8M7EQUiMdbpkFQiwayh7cocpAnfm1uzX34ITEHcvRVZACpm0UzYCB6ACDA9HPD9WNqwq0U/cxZO6+vYIDpYXFxm5f7tw0866bNwLPUlkGO4GtlJemMpJO/Q/ZKenswJQ9G4gd0diJo1ms97CnarQ0YW2FHOJvOCmEQsIXQzFqekJ5tiatW/aEy/E7dEDiKP30+ggfNbOAdaGqIUhb3XNKtJzy0k2icNbQzrJOc36klTH5QGbPpKSf0h6tS1w8G8wgp4bio8pENF/l1vBK25bF6TSkwyE/K0laomE5Z+ad1uvd7wbXI9UH61FhN2g6qU6+cRpCCrvw3kQNt5OJ3FhUF8Y/SejC4aUDg89YH1wFjyqXEBsPeW972LBKelrL1ewfcJXoAmBkbOAFAe+WlvXGw6aCRjtsFjya8ecliXKHFu8m9Tb5mo8AphMaKXkSSXRbiSSbKCqXQVa4/9XEOSo9z4X51tJOUsyvqf3rlQ5oUp924j9o7cFfumiZ0xAK+UlRuSPXuyGO91YDB+w3nGAkWFXLUTc/zuHGaFd7pnn2UO41vJhfPNjdI5zTvEGyimWc76s+Y/9xGWM80J19sG5YGGe5RniL3DG8tTClf1SfBRgKqQZk9VzbY6ktRzTQwV9MpuhexbCA191uEyvyHiQsQ/3TFufipJrS39ONamVE7JfebLlrwe0G3UEZKjgWv1IB04K8BTVMU5lJ0bFFXaWMtOGUz5hLGYlfAOWDCc7XWLJkhhxAdQ37P1wJzDv74BL+WqPjMMpw/EPkMB2zoGCo4nseyi+HvukL8iXdwksnUcy6L/dSdaWjtZXT9P2LZg0nQ5GBn73x4xev8h2samx+RqBnNPhcdGiXWwt1kkX9/piaoJfr+VmDxqWuUcr2FWIk7cRa/K3zNWk38O5wNlUk8BgY7h/L+vLCXAXx/z7aa7LTqCyJOSSz46BossaXSltI7FAtBT3pIVZ+hlxGwMgc6Fj7GrgJ94hFbGmt+bKuLtf8Gc+XRLaSXLfKVsy/xutYvztsrhJBFEQAedZVXNBe74KeEHapCPP5cMJBcVmfvBek8XoT08PWTt2NAlfu2NlKb0e/UNsHfqz+7RS2PHuQZW9gP1wPCNJ1YZPP0L0l1ClSGDn3rAnu2dn21v+40z/5oD0t/f4rOdExXavO1s26FEg0R3U0l8SRHZtlrrLxnGkrbDzXw2cQ5UYGM5ANiJZSp+FJ0IZEGy7k3HP9Sni7wL33sR4wpA+4MnEWs96mLYOTCMiNst3x5vtRafeTwqw+BnUZVw8lD1777H+vYVPS+sLqN+SWFgHmhXx2Qv+Me+ufEaqhtWN++b9J2dT8e6cxigeP/kbsDbMpxlbDJ/rXJm4PQe19Y/XMsWs8CpZd3dz8qOmzCPGx7T8uzxwSZb431JOuxnw4v1CuqHJkN5QnKi3JlEN8sToyuFHItU5GZ7P2ZyuNyYI6yW2MB4eU2SEWgP52U3Fsj8rrMOleBGEjqd99y4zdUoY+9/8A76u/aAXcNeX/vFUTpaKpIccSemZUiVg+l0qBdJM8TG99JMddRq0RFioyuGdO3jirMm2S1icwwSqa58MA3CqRWBWHhQtZN6S4kB6+lAlcNZyUTNUszLkhjbJqT988tYhR2wn64tz92bd0F5rSxryvHiFnYAnsTYte/o76hhZ70zjzCC9tdX+Nl2268SNe7NMfyve1Uh1m1SWqtZxrvN0V3cN5gz5hxAAZLyLAr5HL/LrSHjftypxdV5Js5IS5b9hFb0gXvQtk2tSlO7oC+OGVE4pW2T+1mvffmn4en6GV9/ZNBqJXkMTXqRgNjRG3h5iK+dU3Eysrvs90d9/jtijOqha3Ew1uF1GAQRjEduL51NMWAXpEmoxG5FVW27u0jobHjTA3sFnTpq3sNP5XNLn9BVEInpUYKYFCdLGcd69x1CZ99bELkunPhAokK+cMs65xMCz+W2Xf8YcgO25DbRS8MQXrVtYjoK3KoB/Yc6/4rpnCwzu5YgO2hqJbVtGxFO0Dy8VgkGBY/pbtper65TChIXuuHfMOwAPoZ1nBni9g9xdD4bSE3FANM1fOAO2ak9RxnvqPLt6aYHgyMAJalb+g5wOVL/Lt3aotpZ/8cauzhJXy+tGN+p1aPJm85QfEajVVT5b6ojaZHOc3WGOKJposS8+DmdKh/nk1FC9AnZI1/M9r7MaR0WglZVPIGPV6CL/V6HBkGV3Der5Ncabfu8XcFJxyQW6i2Chm413JzgFrPdkJSDd/v3SW3wl250Aq10A20LqD3oZy6IXjECgks2qHHKM8fcWmTHGEGhvRvy71iKSDaJkB/Ghb1kC7OH5BvuIwqVSvzb74qHKVwB6MknFnCEmV2Mcwy6ZJbq0cwB7gtOe0io2E4qL2iWN2NvumwlfhwzBORzikAlq4TiFxzrUe2FNQaLUnCamLuhQssRsslbomP9h0rZapoMY3MU8DmqXOyzdQH3GR/S32F8gm5T+9a1c0+eAwGIhbv6RlilDKbEeR/FRmNN19kBBH4+Bk3M6ybY6n+NYacCnhswt/P3eI3CFRWCh0Q4FIsdFtpINhJmElmxAoMSztV3T3z0xyF1+EO6B7oar51JO+rwqsRo5Uy6LA7KnJitxR8OOJWq8R228a1zRIJFUUZ/T71MYDVXBlWXLJxkfO4cSvbDPFDMbFcY2hyKxKTOBbxL+zUoHoBe41qWFej/S+SXie5UT3V3lhmdyPxrzx7eCo1RgpWfCzgp2O/RP63hXSB20PFmCPqXAbzscqyhNuy9yuL4FdMrKv5LfIvCZ2wVWTWnW52qcWy5VaAdlTWO9yqOH46FJXqMN8gLE9bhyt774zY30w+N9nRbx4p0kK/4b73FTD7RRj95KzqF8Jrw2eMPnjF/26fGB6V8Av4F/wokRLQlQhjqBBxxkJMhYDZtM0JRMXQ4s/+xrIFIa7rrtg/cZfaQKSp5da1a7cFiRhEo+vmqYN6UbOMZxTcpQnIKWi6Q31rMAk50lZxsB9vaYW/t4j9ZzIfBW43uQuWse39BJ6HWXl+9NcoTdjSUZQPonrXF4k3n76W4vot+0iFpTo75UMMqar01OhTVNXfFF4rXM/tQjP69y6L8NrcqDEFPsH29Lh6UeRHU8fRD4dhzPdF8C3D6K9OcaJqIt5G2eqk/B1fnrX0DI7k23zkkI7WCBZZqwo0zXz8tc5rwFY+JZX0ANn97vERdf3RYSH3PrlXNx8dTosf4dORvwbvmrlR5MmTKudLPADGWJfiXALQqnBjzGcpMtHVUS7/0ZEOyuQfiq4hIsjBnIHNFZbLU9L2o2G2Zjk/VFGmFuTup2SYlwQiH3hfN+X+rzTSBxg3JWyu5DdNxlmhRZNcXlfXQ6diCkjIPzuqypfWQjxvkSBCHeC3MRXlBjuoXSXBTVj+3XyzkuY7PdCBaEiOeZZo68gmrA5GT2w6XvqXpqY9vmamRqMescJvbLVha6cwL80EgF3bi8G9A/l6GsXw8E6k36aIWaLP/SlvyBzy7dDC3gVEnO4mIl/uC3VQSTulw4GB6y/IQp9yabjOpC2K6Vt7xk55OP1cjNxL8FyHjEmrlyT16zcwChyvGIou0Oxf65Eyt6AjsA/4l2KKTnHk11alspQmDEUFqieBAh5PCaN8w3y/TuelWlbz7H3P/v2bND+Y01BVBIjSaS2KYZ2mtJRfxF11B9LYSixoQsPeIS5Pv3ehSeI+i3W0tIXYymM5qp/+FgIhnNnDBRLL5oKYFU5RkrV32EoJdiwAwZIJEWqezPom48ciznPUS9+5zF5UZo3rym3OOwIkLHxAxSfUFSUWuINSVaXKs7ekgGAR/dHijudE0JKIU2Dau3Io3SvehSLsvawlGRB/IJHNjdLM35GluTHQpVvl1QOLntj2BJCpjvzPRI5+Gw/jtK2tPboK1p8s2cTiR5pGesQVzjvIGGMNoOQ+yCJHDMSsrzOMHVCJH1FB8chMy77xpwhlmxrcz6kX8PD4DC57KhcBjojxludrishsQJ8U5ps/AbMY/581wKrz60sper0qhUTXQkli5yI12dBcV2Z9hubAbiM/6angd2EDd/1RvI9GLACgk/a9vbAIrp0WWK6YlZtUEMw/bYLMyST/Gn7XfhdkQIR2gxLVPydlOiAn+sJomct1BhfixCVZVrqrvrma6JGfHuRErAANwZJcthWZw0uM+GLg/27ERRx/nsgdvSaP3DZE/mTQ/dSEZOXFF/a1U5L7/fwBRxCijC9PO/E/u76T6Gmmyrt0tLKMmnXFVdiDdSvZQa2ycoWSmXgbEsRDpFxbxM6pAdthTVrlCVHtuXziTP3EJYk2RHTOp0uImQqEvGV3ffYzwVQxVI7YMOAI2jxUg7ODzsjmBWS+64kUV0S2oLDN2ZdkJouwsx81oZj92y5zZsx7orQO5LY3AFRlfHuHX0BfowmkBvc4UlYDoTEn02P5MJ5p6BEwnqDjZrYpf5n8Q7jqRHXZhSovXu3n3du8j1okamhpoo1+XXOc2lGECE62VUx29AXIKjY4SRFP4rC4Fz1O3k2fuWsKGFis4hvY22O87OGg6HmjtZTVhglEprBtwrouaMN/NUKxh6QqlFJ3zmX5YpZ34WRb55Phcalg/bBZq7QnwK80SbpJ4DpTqdc3ydAo2udCp+wQaWMT4kjyFAaGZhH8kz+JLSBtd7auiN8bgmnnz7lYkZuaKYgGGYNiSJp6Fq70EQ8qhw1qI1zmy3C9vD3wpqnMKcHb6MkGI9Snqaldc7Z8QFXJaMYZbALGOY22xak/vJCoKs64kxSD4pm1DMapyNGVUuZmwfsCzlV52Ke5LV3ePlOdw1TZrwVnNdPU7zfKQiBPOP2kVcxkGlMUbjFzE2I2tiyy5uNqCtgt5qYV6gvoY1IgLEL6+fjQ0dTIeaOqzzx3vfz0ppioidIpzWf9vMOXdIIUrFs/L1Nf/rFjyhYhKGzE6ciIZ/baqNYRv9y/DErjIQQ5t2AMOq92fYmpOWXWWyFWFn3weFLsm26JPHU2Mx99F3kS2B4EzcjmneZtQA7MSAWYn/grxBBtVMEnfJWTfry6NyE0/xMGQz2+QBdC4M7icw+uZVBOuf1hCubAe++xm80taVV6jpwHOtRuI9TqiVGOdVrtLHHtcYIQyIniRUsIPgprXvgCv/RiD3hBNNH11uoKHuxQOYK5CkmQtJcVbhYUrqIb7w6JZ/CwieHoIBFUoCy8oeWcjma0EZfYnWskLJB3bTdO3xfMi7NpQiLwThQ7I6a5FI8ZaFpeey8xQohsuqpl2pUh8aCsByDLJS9+jizm0apbArM8bbKxlABLEdlj2HnezHjoTd4MyyTbEI+kMTdr44V42V2TKeVpG8muWwesSHz2jwquhXZsn5+dYG/AQtc8zB9e+885BdSAcgWmAKDrUUE4EhbtFnkeN578WvWk2HbxfTpGYQJ0f8gTXG7+idQhwu2JZbLK869M+5Q1yQzqVw4+AjNjKJ9Sc/1j3YCPuaFivYx6yqBag4kxIUUt4WSSOIEaXaFyKF05B49jL2gMahVnSX51ecAJLLdyfjoZPviMNdfNPPVUzbeiJ8RIyxhO+/Nd76WkgmbSI88WubVyTQFh++eyBUQFKfQPOIds3bGOAwP4r+JGeKWAlpitrp0O7hG+nSF+1Cn7TF9OncZWDGGnMxzVdZeRijvqH2IoTieA8/atup5Q94ea/g2R1sVYTgLEwzMD7nYk+S+1jnaxtMD7xWiQ1Elxj++cY+HCEO17jkQZTyQkujffNGj75uiZAZZT7Wjg2pSTQdPBRqsfCfYUX7LIBPJF1yOrh8mdPaKdM5xZ4SabGKhYrQC5Ervw1lT70e34QLNcq7vJUkJwJrRduKVKBcEJP2sXWliF6cQkXhdPsx4V24ibeY0jhPlE7x5PLuX3qxLsm8mIP9iR1kYo95r+OV15sTVv80fwUzFF2j/ypJFmM85YJ9QMlFFBd2PkGHGpcy0Q4O0acgnztlxR7a3dlMjVpIa1cCAuLzAVLkrZ0ZnXv1X12Jd5GVRfxtvSQ4bkO8UEjYxC8OEOvAbnh6AC3VKjnOen5TuBhHSEsSOLPm16A6t6HVB3O73O3LSQHTPhiMod5tEIuZITqUEeZMUAlKyeebfX/bWWyMr1mHp08jIAvE35DymcbVfHK0HSi7I9m7Yn/7Xol1oCAAD6SmL1kbwngo6VRG05PAJEUfUS917LPlNyxWRklXZQApz0Gs8/Yfw9XPwpvoxVif/ClHwmtV7jFk0J1Ck9tVK2Kdq2ykjkRJtqzNRCyTlu9ZBtwCtQ2Go/s5op8mPDQbqvqkD1RILzDnT9HTrxTFygd3HcGfZDIlv5qSLhdK6IPWyUWBM0dtk4+LYTeeY/ItCSgEhaPW1NzTwRYEBsUaEJZ/lIZBwEBdOZzZhW4fHJas+rwnjDHTW8JrMCaWfa70QpHw9SnWi3k6R1PaOQHKx6GoK17bsDW7W6zaGr7DIPM6YAVsUGDc4vLXHIxepMjYyw7/FgIh3HLqcJpHVu2XKem89Ix8/ozWnh+0S2uuQdXrxTUirHN0b4u8389ba8yCjPVOKY7dI3IOcZlB7VpfDYyVl9+Qr6rMuGmoiu1EftUBjuWWTSZvBTK99Np+ZgzHppxDUFBE3cutJF3VLc90mu9FaTWe8j083SyeF5kQUwpQjfpFNy1qmDH4r1vJOZPIIr2bdN686sh3YBtE+wzIzKlNxwkXpogoDlpzFeKbs5p24oq0a51htk+MN3sJoPtL6fX0wXl7J39qgScKTOzyVndQfvdHkapbXJbJ2owpk+saZFeqBdYTbkUhz0uYzfHiZnr5sqX498YbBXmdtvec0/+4vsS1i1IXggNOyAEAn1zG+FC/iZwzKYHdRIRLUQIRtcG1YMF9jFw6cNLkiCCxjiKdQsX3Fue28kAXSX0A66OekMAAF+w2OuzD5y2gwIIVzNPHhA0DWsxU/priUlnqBVWnT2xuhoaveAbhMrmmFAra+vJzLP89qVykL/MdzLStdc7FQoc1/CqylzmeYu8s5agGmTgG6L6FZ37gvNttFp69aXI7fAKwzvNPVOvhPiUUQPRjsaiH8s6qiYWdQW9PvNYJmYqvjctweFLlh0nfDT8LwsxFpt+DpP8H7F8Fu7Svpz+dzS2MxJPHIrpsnOdIaUy/y4Ez3Y9yLR6Ic48KrUYkbzuZVM4cJ3vp2/ERO9xOsaufp6zzzva/Ev76soSgUXR6QJN2XRt5ZHH/gDEkyc8GXv74CypOKxtqasWRFs2lFCecgB83qCRK8W5R+uHtRNBtcPjQtzHuOlqBh4MF28uZ78Ls1dVQEF5wFwCsEYiLVspuP2T/Ab8H+Fm24utsaNlPAkLClSETwmszcVj1/qsYbc7i2OjXz9bRwxePfFONKp9Ve3oBtroeCLJJeKv2JIPCMSWSjlwx4ml4lUZ8usszYHSCy3U0ymerAAprOu5u5HuYAACn3WhNvZb3oHc2DYFgGJLd4JKe6cSaLLfTs9zs9g6evh4IJl6gTj01fi6oaFLEFTY81pcuRB2RYbJo3JmWn1bpAB7SYumLFX2jEd/G6Tgz0frZB3BkjU71wWnDvctXfR5ntPpY/PJiQDV8HzLWSx5FlSIdRlly2j49XcpW9qHYwZR/G+N6ZNijo+BDavLl+jJxODmumKXPml0VYYCB1tgS2/BCvlq/mQvY/OH9esRy8ybw94ZVpEWXLu6lE576Bo+xI8cOi1TL2SKx1UjnqjX6MmfIIbxDUL6WfyIECgeywU1aJqza7Q9G30qZpc7pi1gB39sfP/6QlaHm3LnqU1yal7MgnFwHo/UFBzWWa6SXAGBE1zyIx2Aizo2J6DGvjPVlzOTohnHZDJCexjqrS5xAhKEeGPuklEzAxAFgJWyndVNAShNu6kKZNJCqOeYOYovq/uR3rcX1+OyEq9GATfMsyFAFRg2tZ3Z3JFAViAit6HwYupfQGiLkDj6nc2YQ9KdSAK9dzcSAk2f90xAY7TNZPFCGaWyZH/FrYvFuxxwbHkOtSD2EGbBTsDyTqDiSn/aGFJPiAlHl7GkPjSOyQF7vaUeFlVckAiJvBobGasuZagSdhbAlcLdw573VM9nAAXxi8oOoTN51fUM6vyoM+1uB7s5HCoviYwxNYsN3cnaFNHnlr5KHjxAvY97cbruQL9gYRQm3d/WSMyz7t1UBrQvV897pC6xmi4xq6O5IO3UUd68ULsrYwV7UVt3gr0dDQ2k5x2EpOeFU6Fijo+IhlUMwCYq5UxIj/Gt5DbMZxmxn6u0Py3MpXAPkh7CsmP7amsq0pZp9HXtVWr8q6Nh4Txs51VlqOUsb2EJThI7e1Cjbz4dbIcML758Xz9tfOrWHnySizxkFJUJLnVaJgDN/f5Tg33sp3mRcYFW8QHoda7TKAilj99vMc1q8/oNHbI0V+jbuZm32jNi5uRlhztVwyPIanm03VRJoZPcESaGof6d374mOEcYR21yvg5dMttLxuCyYhFi8NAyvoqi+xfbfYaw9tjdU2p4YdtGgN6Qqy8u1dFueTZGbNu2ImjBLlmhlFSOAwpr29bzhbRHXc6Q69yreS4kClWS7mMmE30gASuF2qSaucXKyMflD8H9Kmm+KqZgosjNHWJb2iOMHmVXczW3Rr0AQgVKrTLwJzGUB9eTgimIG8JoCOOyGOZ6TsnOKbygzb2hFzyTPt0EKXy/EHl4Hx+MLD30swnmh7AL6VbkQ7i1p8v7cp1IjANHUIZpH+pPCnh5ujdPo9IX/hC3QQk+hYfJGzKTsElgGSEGJ/gMUPdfAL4keVv7A0eO12XlTcUDX1RyxPA9gwKrFmgHlxtFvUcy4TCaAB6AcjaWoVpnOh0Jg5q779PGnK1W4qMyEUtpmEojYK1WwXpnpzmSDThKT4UPBkImTNr6NT6L5yMLjGk8kzDPM1uOmURBlyyLXOwgl4n0+NQiI0yAOnkh0xAE0sSY/WzgHoAc9UXetHgtNSu8CKc50Ermrw7BqCAYoACIxAyDq9ZXcEa83C8xvlZ2eOp+MTI9ec9+qfE8iLg8kfObs1PXX3o139cRQO2MX8MwsM9YaqIhB+d5Pk9fVFq4LQv+BJwmBUD3c272ErjG1JG6/k2w+S15gEdIYRKh3xA6DrMOqI5ug1dQuvSNFoVtwaQUK3yVluFoSAUqeqEECUs1JIA/iCVPHLDSCAO61wOTk10XO3e5iqkMBzorWYpLrzs+SUZf7tuegwU/KsbOm94lScofRIUbmuVuP22S2/WBPCGef3ChKiQLzpz8fVtOufbwskEYOoRBdVts0wEQ56L/UwQwT2aWjsvsAiWhFzHg30fv+ELvd9wcBOpBmebl5i9VK3sGH1R8PDjjRr+ii/zM0vEEaHahdJ89+ibIGBRQEdPMu9HlPT3dITCiFKqDNv+D6C5ZgaoFASmAhkoRwSBBCgU9HT/XkPG+SrIudtguGR/D/27P7cBTsHYxRgLbSkP8GHyV0P9pqnNl11a0KVwPX2Q2HHKI6ChsdITwe6G3YMrfCewANmfyDvTNRPQLd8Hb6hWJV35iD72AVV40HqPtyTANtTGqgWh1v1UyR3OW6p7N4Nz2jV3DG015npMTZ7RF1npO6b/OLn8hLOnEpMgy3NTbKdx9bLf+fu9nMw3qbQPxfXXHmkDxSu918oFF24yIyxpTgXGN4aUpnJfx5LoM/CENhReHtBWblnntBNb7qpM6r14TQmAUR0GYaEhWTXzXS/J1Zm77svoQpvQj+qRtEp+UFwxZFSXD00qrlCxkq5vUEM2b78S4T9Kx/rIhEu7epgdJ1hhR63kBpvNtNSaEKsHloRHJfNEeCL+HZXZbLuUzfyKw7rPePbSn3/K0mCXqz3/xHo2IMqmCYCC84oeH4n1izg0GpYxLWCjSwWqpdzzwvGJYdlelXkBUY/IIGIrKh6V01qbl3WMDFyXc5R134hvJVmW0+SOoncWov/1r4NiFye+tbPQsTQpbQm6DL5TUs0Z7HueQLxzWKQl0jNuriKAcWrZcms5SBm5QZNc8f1UcxTwBqJaW/cbEEwa2PX8pg9246Em/hFG0DP3+tbaAEx2dZt1eQRpB88krIE2MgiBH4OHZmcyHONT0ojIIPUUhExmUr8r8ASWogpnmJSzLteIa6vQW5ySxuNxgKbp0Q74fMNreAr1fPQQ7nYtZbDpKSr7W3HFcPW/xfjqZ79+aYwHiw34WOrpgQUkZcJrPVT6QjLMgQe0HuSXY27ugBE13/Rdc32QNEnYgAFYuUFOdjTTYyxEGH/tTZVL69PfRBe/XHSVxKQWciO7PLttA9hW2mcFxFHa8f0+9nvhVPLA0UKA7/LgAICsLwAOMtMAGVAAAAAAAX6UTwVkLAroy2kEin3gEUOsPf0xpj4ruuetQPcYNfnzZol319LXZwzh2OxJiEVFkphvmaME3JYI+EAUtyu0ZsGhB61uuHcnWXgbBvmCeTFemt+og7r+RXLjdddtayz8Oebs/5kFnk+bPXZXwTxhIH6Y7NtnBfUcPRakj1xUqUaHJAzGO+7f5n8yCLiQwUAMC3jLSz8Mf3aAAR8bNWPBEu4KeyLyku7U1uNtvc9VLD08VMp4ctIrq09s7ErizxG7uXJg1YN2Fq9JtjX66ffvzcJEEpFIfbfVPqPx10TZv9w6/nfIXFXxrIrdYNjnxw1FBwBIuIOHfAfWclVBezgwBbwpvuPdVKblfWkKl9ROOFZrqR++9aE4iSHdumZFRMLxkosmZj30HpJgFNHcky0TddVDoSpyeE1Jj7/7T36WCVzKrw9fm0w+7e6Q0d/KXIU1YSD0dICjA/w1VBhMBPFmwTq/ZbiPhL0OzCWTILd9SBbgqt/Ds86pSihC2mAAL+aSptmRod2jZtFxPv3acAbkhiKLKWGr9bXCjcTDk32geg0GIQDKE1tSDncnU3UjwcpCq+gdhm5UA9yZVkpU2Z+hyl4toGj/uaEx1xPl69IZQ6mZMpAcy9/y29rA3opBeCUKG81i3xDiQnZNNcYccSuw7bZUOn1ah6GHgB0UOp9MEsmFX9iVTK+pfCYePv3To4fdxb4b2kUSv89PtGKRqB3i5tjCRbE3xZpLJchjsDuTNliboouRqA7ieDCddZisyYZXTKoRJM7hgMoy6jbKhys4xKTnFKZRyzVFlIa/O66wbsxz9sfuLX1RT1JRD7D1X/I59kc6CeunIV2DN/ppHh4vss6LDi8t/vuWvfGoMeTEtVBonFKz7rp9T1xe6YTuApvqrpu9PDesi17LNmW3SmxuXCQA3MzLDoWLkZD5U+lRFsf2aQdIszLnPRvFeyGh2ERlPqPzBAGomPlOikOdd2ewMRyDfmheKJmqc5rNXN402qCKwqKRPJWV1OKVje9Ysnrl7KZT4fFyzebMgxc07eHMd170QP/yCB1DwkLp8OO5wCppIe95CofBXsj2wK0fdnyuBPvuVZm8vl1Ltp+EtRqKoUWyF8JMt0jPRpm8gbCVUVFGL1gYFBw0Lup+/esZjABa8aPisYJkE20ajZ9mf9PbGvL2SNIeH0T4d5Fy+CD/r4WoHYDKOkwtN9VRR1tDrRchq3bn7WGL4ckVpXcR/4Jz3AHofRzfXr67bt2JfFR3R2y1aw/V5NtwqXUZKiSGXfEwUBb435d/XET+sDNRmqD+IDreq3WeeoADplo9QwgXZ6yFRSOHfbTh+D4g2QhsY1Nj81/AKuZDKce71PZeYPdzYkyS8XpyidEwPT1z+CrQlmpacTr83htSewWPKorOXP/2okQiKhPAuo37Dqudd9bXrulsgpE/TETfS6llSLSRnJh2LMCLO50YdPUIcilx/P8gZ6ISpwc+dqaCR6z3ahzg8kMfSezAAXoRH5bnW1m4rY9VOANrkkI16GjnqmO+SQTyZ/8jlvLhZSyxiT+ILpjbsVRgybsQn261u5jz0jxl+8veldNJ7UF5THF8c3NYBqyHkzONDI1Am80P1fC/j2o+1YO0l+PJDPiNaWOUeCg5oFG2jgrinG+DD3vuhveS06OC/txxjzQv8FSZK/+oDAMh6ArAAAA9YNaAMXfW36ZKsVcUUPpXCBxggE0b1CwgTEwU9lzgBOZGigy2TvYeUqCZn2YiVdM1IjCUJfwMgU5PigcgcZrjaQrHLCQrxpl2nSEYgNIkQx3kH8ypU1f/YhfQub0f3wuBDGnoaQOdh59EtbUJNZwOCo9d+XDVKIgX67OzS06BnuqPozJjqfMcotzwO92gk/Wt6ytWaZPYIKbOkgV54hCFJ2WUqDbMyGD4IRkLdYPR1uWd6T+LE1Vt8rZVL0R5qpC4X0O1aZnYGemY/TuTlDZmiePfz7AX5AMcw4PZl6Vvet2pYNSFxJjymvmRxrA9tH878/lWGGg5z/c2edpE8h5LeaDPxpCxUpToEVVeDcp2EtOG4VOey8Zz9a+e/DqiwbR3ufivD6b4tRxAckADFRndLmB+WnDV7cB79/NWpQRfYBBFvQcO838WnrixKkhp1tjxcagNIdX27RdhNdruQwT2P3Xvt+Vq5Bme+7MzZ8A4B2KVELNEupHZo3tDyDn6eifefdy2jpVTqmxynGU00lrcsDkoZx3Am7LsgJSg9Qw3pE48+Xos9VQjrc5rt5oY7xXIPl9NEmgGu7ky9MofOm7pvFUmL6M3KzTI4dNDSiz2//IMABeI4qphSXYkO5bde7vp3XTgC6vzhwznmonZxBNJVhw9+LgvV6hrLMVxm3sn2zkVEmkVIu8s1ogOOLK8EaWY7+qOMfuZAW8zF2QlhISNFe7fgI+zyX0xHHgIl7wgllVSMswCcvonFx5q+sahy7AW4LAJROG6hgqbSlyq61q0aC3hIFMuqJPLmm6dDsZQqIm8xJJcpzoy2GMmF/XV0Wwxbr/QxpwHYRqqkRny6HQCAQtN1IuoG8JAJ7DXoI/k2Z5wn4sySu0GAZ9HtYPRbCu5crXx8Zd40+WYcsUUa0AQxLEpngtI9I6plKxYWwJAeYZtzUB5h4GMoxZhe/+hPhWrQafd1G12ck1KH0TspqATlg1rjNqC0QHOcRVWgapKdljIuTNzP7pFTDqAb5O2RjFnl2yh9nCPGZENLq8GwzyWMHZMeo6+3irsvocOHDg9el6uZ9EP2pAYJeurJgMmVSP01OksZ9p0deVUYJJBCC9h3SzTKQ9+RMrMd4PYffHtsN31cRl/5wO89VA8zne9CS+TmL870VGEhwKJW2HSMqKCKooc9QPSIXk0+xQCQ1UvIi2VTStVNCz8SLgk4eYHOstQEW1C/KhWtUz2shDqWwCyFwTuBT1rujQuYSEznsOX3L7ibQ/JRA3sJJq4USAnRJZdFz/Wjsd2bVClgtb7J3EGn0rw/xVuTDHiPq7DFUV0CK+9/CL5cX66pcF7tysQgtOv4R2xlDxIez2vz6BU0CYQkwVcX84vV+tya9HeOLhikoIMOUuJ14Sw7bvn3EHMADuia7+JLtbEVLvd+T11rJjcsXUi8k2TWyCZu9AlGQrEO2YaVXygNdxIftdsmJLGqDXRSTIFklG49Hp5mrzD3re9GuGgrUU/r87QPD6QqAs2jvawCrnRGIKNATYK38uWcDIS8BgcOT8kzqnadO9ojMXVUi4z3NhKYcUgDAwTSa55bg8fuN59+JFYCQALFddfAiUqIAALPUCj5xHZbz4S0B8D85MAAAHT0YAGGLLWNLyG4IIeKVc5nGJACDzvgnMVGdDqSYtakgOB+PUx0wSJ5z47AUBPxBQwe9/Ptk75yIHDFvMFxdFRX6NC9RmQFm0TEO+orP0/FzpDm5JyOejNuZfBSYkeIMJPulzTvf70HArq+3Gs0SI2Z2nYPABbev+o/0R5EVCJPJPxJBkWGZ1BxrFp5qGk0fmC2zp4ZOAydXzqgHtX57ShArVP37odLlL2rw8TpdG0O6zXNyAWgd2j/P09fUMfiUvoxc9a+FwUgVc50Yg265uK98ztA/4YWtdE//tbHjaikUjb/3inp3DdSOE5nV8Mk98FyM+/ZUDxAvU0eSpCsTSsEWihB2+Sbm/oA4g9D3LkFubYv4e8Q4JehYBxl/qWDuZ/88MhRMiRLik+ShyrrBkhzUHD3CGN/gHJBklhiSr803kB3GYH7eEqYeMbMPKORZtrToADqq4oYseFRo9JdioHaytzvzfymcM4gxsZ6x7r3IefbxOGQlP4c4r7MpQRBko1QccJK1A2+X8NYw86HqN+WVDN4JmrLcdVv0QiS/qh3zPV2K/SmBWtUzNXBGf7xlFsfmmn0CK9zcFwgDFqVvV0bfmp/61cQ0lzhvnp87l/K8QY8/+MQIaxIbhseCTErVr5Wrwdkp3Zk4nUPcolBdntPzdbT95xMuw7dioiSzLllUW5DEI/qAx3jTmtdrPzSJF5xmAazVEQy/JNptEh5Zwy5zOndU5OV4uZkALvVvtzAgWP6A1fqPG/VS3M1lgBrPzUabdxWFYWcPsY8hfVkIxYQT22MTAy7TFgq5YKl0eUMIXeOv6LygprQKpWPdSIKlxLObdsbYGwH1jO9edbGrVVykKHU+cUOc7ZMA8ilKs1+dI2pgfwXby+OijHNzAcgjql4V9EsPcumpJP1wvvIf6+L2DQdRbZhvL5PGKBkWhI/if/QHG0PHDVD6kmp4Bc9+8nP3UfDjgO8a+j1cxE1XJkb5f7LFgI7ukcRL9QacIMX29zuhZ75/19ZvnnK68xMY20lZfrW+tJIwiZKMYdoQKBLHPLsj6fJNmDdwOUAyBfnXZ9bQBsCq+2ezw/Yjd/03nC5g75uxoiL+erOxm+U0QJ19XrD6sj4L8twZVKQ+R+9Vu8sz71Ud+2vhPPWp4aAZIXnTlb7BMHQ19Jd4C9W3tPGmGFC4+l2xS2t8QjGIuXbl8j0YocZRrFR7llOFC4lOF70wi3luN02vtfghZBevs1Tv8wIKfXzEOZbhOJTxVtq3DTYaP8ujYvm4iVEtsLNJVaIKDahbw8JByeZ5uJ9iE8KIFpLUQpejQypJ7d4Ppajy7OB0cuBVVJlrIQx7H9bpyWD/0VSI7AKwiKvUjtgm/Wi+3CxK9JCJvfCoinZVKu/AEVvA07qqmA8nk5OtMvHFy7GmVkT55MyzcWY9pxFNTPULmOSbSrQV7B7by2bAKFNXlZ7gAv0RCLkT13KFercdVoAgLsjaVN8ydjDoO4qCuV+1AOVjcSunMQozAor90B7/bpcxjj6+eHFuR5MkKOIniboHPm74NAwSCiAHTCAq3skKJ2PWBOIujr9mXEK0XNWpy6Wbo5BZlK0fsp2ZkOLsHpm/3rjx/XulpmVnJbGOtAgH8JJBVmACzYAAAAECgA6bSvKja8cYXIys3v+cEGTQAIJACSetDpseThB3RVWPV8rTQ+mudIfJc/gpKH/Tq6vdBcPAMnKWJScrBGbl3BWevrfLUPKw/cQgdLKywSLKNFYwtIK2nXz8Kmnu/tChMxxzhgdmkpzo/Z6/5/lrcKO/PxbdioIXbTRJahdwkGqmlE93+0djJWBlmr53uRAjUFqxXuf8UaSuLlLK10CPm47pGYQ5SnBHDK0hI3aCfmYbi9+DXE6EmMwIYweT4JMFXSWXPUrjkGdr+g1OiUpn5rm35zcuhILxw31nBCWSO/QUv5GZjX7amxUDuUog0wz8R8vgw+ddM3eBfKB9GfOHGOP42f2I9r7XqitG0ka+MbmyBXXg9o5L4RRjgckxiPjN5A9hVAJ6ucjUa9VIvJitfQjFDua6oNXiLBLbQb0ILP/UuY09jRT4YFKs+bMmWbXLt8WkuA9K+C+A1niSAuMRGbdxFCCxUVPOJeSgS1fWiUclYQa+sF/ORzuaGSpCZ1GnyYdaAuu9o6LniL3YIR9AeS15pozltbNd5BRpjOSw0qphhvqqR7fdMKd25G4YvoIUsjuAfqUffIaUinjWNpXVHrOhf/0RoR6K0BQ+825WvCdqbDbN+8210qcOO5RJXcBMFpadGf5Wn4CQvIipnbLeGrgJQqbqmGrY4JPPrxy66FaNFqU7QjIJ3CZ19JZq60UrpHULB78MjyEDEu4crdcI8cY8bAZwry1F77f8kbujMqGvGb/PfNvkgE2RuZ6ijW9E7dYEhktFv8hdTZytHzyZSiIYCwKPmqH48E5rp/1O5pYStjWIiWUXX2u6KbSjLWESFUKpUJbUvms4QMRQ+ESnhww/HiJVIqIqvjaD5CcmuQjWMG34G4WXy4wdHWEJ/yq9Du9nU2kSsWi94DBFcLJ72xiSJQvc1jhQG0ER0wGAglEhr2zyiAq4Xfbz/qoQzG/2YKVDSNYaIgHPaWvnkBkk879eKEosgBduPat5Z8td3/hoLzMY+DqHOlz3efDZZoetfblJVavZlvHyqqSDwtoNQc/AP9RT+5zNaDlEc6DjF1pp3NxWXOOpAHxZKHF85NUF4z6k/YQYM/1nJ/taML8qVSQh9Fhp1yHJXDOpQ/QZ2vFCJxKrRa6BbwK3Befmdsd4QLuXYU1pFGUcJpxbxoCuByEv47yiG48gQpbGJspPS64AAGIAQkySCSu5blBWc1NkuivzULt6637kHYltiuAQfi0z9MRb1FJ5nqFPQwLlvD9ROU3EuT6cWosLjpKKmHtx4Pxo5J6d0gl0FXP6geG575I24vSMf+x+ZO9/W23AmPt6t/py3Yc7NPcKY2iFgsqPgGWPUMbf16GUqZLsU+25Yil/RVmKncYiIbfPELhgx747SVD6ullZDBX6Gmuw127iNKu8QHxntEgEs2p6QQplQjivPoQonp8sA7R1zNeE1/X0FUnFGrzIDDxomY3IT1Tdl7hRLzCvm1KOD14wvB8hoj1AF4VS9X70HQNmB2PNlxdZJjtPC5/Rbo5l/Em4IPoCGJMd/cAI7H/EXmb4gMAAAF0gBSy0sAxUHt4uytgACcg++QCSfos5sbX4iom/wVGe2e54ZEWCwTwtRiNRjZ/qVqOK7NFhwDgnm7qvaMPM8C2YBydwGQoDf9xjG3gmBCIEnBHJQrdv92fmX8lM5jBbLQS+L/IkXESdMKWnoy3CDu2dVxreP/KdF49yWBm4oiMGXFcyvgIgDvNKXVNCjQDYXmgnSnU3SE33SlThEjWs42Zil/owgslpX0pXU3nvqKKRgQ1iwQJCsMkqlUBUNjdQj0I5a/kIEaFp6+7I8kZnqFZD3ExBCUOTvbdp1pJYHlXAAAAAADTtbR2RoWBq8GutOOTeAKegFkdJybRWd8GUw1Yz+T2QyGg4xsHVLcAEGUjcuVMSGamX8/RwNQY7t9zUe/d92z2VmKx2yrotPEW8Jrh19iA5MN7DDO01EZ1CMmzPJ7Xxqw4a1l6aVWKgtpOfyv668Aa4BTBcjAsyvRY+aD6ssTHUaTOoe49vkGNoWDH7QyzsS4k4XWwR6+5UDmBOMfcYu0aMslV0tNTNvZKa9BeWhRZIQgLgFmUT2OPcX0zFwLCIsPs043RbBvmG+/DLhtMNRxWSQ3ifnKiEndOPt7wUm3htZKNxIRmKGh+SXcKlxFjxNGoRAwSnQAWLdUJl8k7F3Q3rLAbTcz8NazujeIt4XVTSf2smIhl1aQkuleraHYhZnZjfxhqSbtGaI/wAlmxcm4OMvreDzODfgjF0B5BpG/FEa2/5H3ckxLIQSSjNLTtL7ycFiVL7ZWbWIT+PuNZKYZA8I3ZOXvQEHHkKv6a71M7s5XE2zpWaBq3ksKxURUk6S/1Cbr4Ulf8/nR3iZFXdPO0emggb7rDoWDB3I4cV235WJOpHPkTMb3Zj+fqYFN1YYs093j+ZH4KmP5cL7xtj56DPqTB5XvwKdO7mLGxVfvTX2GptDR5rSgQ/s09s2mKUdRHQNbU5qXkNnIn6TSy2c8YDYMYdLsopChep4zBFQ3W8KwjWE4zUISF+X2G9hBaECTED1prUsRxai1WI/aC9tpUhbPWFPugolOWFic9E3hTQIW6IkgJydC+V1Zv1S7u9QW09EHRtvjVeAIkTUbebjhtjmm//nfKDxWy4CYO7LM4ZHLf91bbYpAA6GvD61GrRCTRw+jwSsIEOVNk25LazDaZmIfokGAWnVKluZzRtH6x+52x5GIllhObDaWOWWKpScLacozQF438YA62k24JggzLNXxMUS6sD49/o6/Cyh29XXqlIzO4ADzi449kQ4lWC/8iWbMwmiiNMSXwY1A82rAzouj/P6OFqQ+jxBoe6wav8lwNFuDHozTOOFtSBPHvcZJbGD6m3oa/IjmXG1nq9VpzpDBs5XGhkfDMRr1dQyf7kuidBPP19hWBVBFIsXgkYIvWqvXniKbMk29ph/zHabNMQ8h0D1fpmPOcnmvovYURGohoVScgekaYE5fsN5P1YLZh3HM+dY2XjPxzleObwhFWvGgIuLKt1Zm5j0N1qMBRjmPix61YMADUG6zEimSU5/RGqg5JSsmtEYFxP0fj+6ZxFuoWR7RrDEY76FML8prxXUaJM16WqzOdrQrLQIUC971W1ydYu+4usBt7Cm6GZ6h0Sqzqs6h5C1I8ACcwD2BOz5YHOyVQArtoxPYna3r2ncUB6SEFetmtGYhqIRdrioY9PRNaIXvMLXOKEdtAJxg2f3FR7fRMcAquo5PnJy+DLzjrg6hoeGmCEJI6Jd5MwHJzFJ2Hb5SB+G8/xfjSUcy+SFrZAf+pcEyskFPrwHaTECBVmmKmZIt+Cb0722d9YTpQ5Y0duXtOnOsCiK2swQki38I53EAnxFoOyyJUFTxJpELglK7PIcw6SxnRSgZlvJd/AKMK1zML9TSqOvvoVFgQOfqxGwqrk1p1OJtoYmAADXpKZ4QMsls7mQXuDOHAZPOtyCkI8U6V3r4VGrRALWbO/Y1QN6+QlX+njLjZ9p45cMqixWYRRQa2a5vaqxrJnAvn3/Hau/wh4eVVkH/F6dTLjjzqu87jFEhvU19ytkiRE+HUUtNuAkC3UERM4te55Oqlfy0A3UfZDBwCLvoSdyij0+wAc5HbvLScD1ascaHZU6KEl+yXlbg0yWtA48L90T1XDdEoAYyWkkXOgUwtipE0G0ULrn5H+W7rwQgDhn0uGz5tcy8SIsCIOK8JkM4KbpOIW6NbadR9ujbA6AAdzbSEqSq/pYKk+X178OR9Mb0NGMpREjY+54Oyj0vl+mltar3/A/Q9mNIFV5q0cwC9NJFhO6y4QX4Vn0VEqhDiOufYCJO7VtnoyD3VMzCtBzjdrfgj1ggUaEmWL1noYD7Hqjk0CTibwM7rMMHt04DoNh9yxl9YOBT4LrzzdABpZtRg0jMvbL9324w1eguNJWD2dLoZJ1CiM34M24Fp5bkjwMkLDvkeMUjvxI6uLNz7cu8c7iqWTjyprnwBNrtZiRHId5Mcw6+OiNbX6jNjqVxYyqh1QRTEFBRIXMxpEm5y/Xy55CmTtqdEYNsqVAg4p/2ZWTgZXL4zqoL/ZHiF8HLZ1+iwyUMntl7WZQaDUI4Jo4kvlCzAox0knUh46uqKmiS9abY9n+vz7/j9iYDEkYQwwZTkxPgGiVhwWilIuXV4C6r64+UWAPRA6gWmvIGZ2ZhuKxaW4Y5iqN/QMcJeiN3MMuiAPP8qjXmjxq+Oswlc/h0rRRHMizRh8ldsCxPKyTegyGGOXKxc4K+1cFzVCVSO6VJq/nPT5Fbz7XSyZWPLt472n4Hp+wJ2se5/jcQ70ris3SBXoAV3gQWNJREs4IwQ5yGA1IXiir5TuJl5sWbBsgpTK9w5+7cgbZWTchGgDh5vtqWuvOISe2DOc6x3yLkBJ2ym1AJGYBJ9ZeiP7m6spx8esVurI29JBQJFqrq7jkKeIcaxiNbgSI+ZRKoubGyhPfu+EksFKPLUwaZXGxCX/DDECwYfJXoIyXEHBWHHRtDhTRwZaAtyNnTZEvuPRkIpRbEzHJ6s+eTL+pruoC7RcazEekV7KeWMneEx5k23D6e8kqMg72lhLJ/1f5PV5cyuP6P2M21/NOgwZAFpPLmrvcr0dytWLgvIaBzYrVYy7eMvL9TVzHYuZFsFZX5TwBYZ9yEX6K/lX6fTgFolhNMUCiUVjVmAdeRvqGsUxr5ARngAOSAwh1rcGdtekmAC++EgCiia12uljFu5w9gjT2qXVKlmOY6eTbWwTXk4F85rC8ff442jn2Fggn+eKfNtV8C3khQXAzrlOV0tUYOLIzJozzcCqmPrAb2u2eoOjGwMOsJxKCOwC2ahN2XVYqI0P2mNMZItU0SZjLEj25+WALxb962ohWbQ1ru3RJLYyM7P1vxDDG5lZ/7rhC/FBLL2fExfUzaQoVsWjwZ5Q+SmLiia94CMKhIaP6CBOBy7TaCs7PTUOX2VULBQde8xglt/SXhA31gCABEQBR8dCYp9r7uIuT4Ml4v+Zi64gJ5lMyROWR6IxxCrN33j62S/vwtxo/yqXAajq2L4gK4MvxLMdXEGZjOacy9+24ptgAXpfmDk9FeNNC/sPwNvKxNjZTnJFdIz50hdzawh0Tisce6YznI6+GNBqfmVbHlYjpFs5dKqFgu0a4Cg0PRREdIFnA6kWkbf13dXtsl+0XR5mIraIlYRhXXgAAAAP/bmiPRX9zBpdF03aTrF0yWUGDyt5YHSOhYSKa0ard3KgjSIwZzHthLKTKjeGpyQ+MPZQhQbj166vHQi+kbKRINKBVQHxaJ8Jlj7ARwu74BeVxNT6O5Bazsz59MHWYK4Ih3MMckSL1FrI9rgnHEnZCMQYFxGY++l1i79CCT7Dhyo46CKrtFmNRNJCLAa6d1MDbRl+41bmrBrEEeqQ211mVVfKsLtoDoINxSolv0YXMFCf9MFQdA/kJdhaAYYdP69brgiKKxS0mnl6lWu3+w2VTaz2GnwEnd4xgwY7XdmUTca/XpxXvtgIXt3I09b1DYuEB+JkMYTNTlG2pKEancmW4q7P8gSlhfQTSyt8atrg4sKESSqxI8kdYXNLI8/70Qt+ndLOxTo+Q/YhM3NmPCH8lt8pgVYYGqPgmc1+c72n56hIy3ZeFySjtTU7ewWoCFRH991RCSR0+YCrwfjYFMPFrtd1RhdSHAnqyJLubYnc0FmYH+G+MvdS+Bmn0Z/v23xOcDdZwtnUh+E4uggb3aVQjPyMdGffAjHL7cv/gz2c/CZPzCSQB14D17LBPX2AYrFeiTJAb5PzI33fdyFeqFiPlB1wAj8QtPESEn2aX/qFHKmqDsJueEQO89pLU8pvVkDnsiCZlvYrL571zpIWMVy8LYgS+2C6SeJRLp+ZGVnsf2XN9PTKgX7JwN0n9kMLBRTgtXNzOrxgeQhOzlI/hu1ymHu/2+pziwxQUgRDbD2UpNL1VzYmonjXZJeorTVta/3rsiXEiU8DyD3InhEIdbG0uf6yJKZkNWQLqpeyJXDOysHz6Ly04sa+Ab1+NhwpB6+M8I0N/afXpTXG/sSjjl1gCFmt8eysSul/QPEmUVPUdE6flu4YZGpqgZZlvukI2VKgXM8nivUoufFLZg00XUH8P8OzUeITTEuedBtaoZpqhZdIG5+SDQjl7o1TXd2VquKYJqcDajvdR2YllsviT0iSSn/gSmXTh2mpCYIrCc9z+o2WbwAMKFSRRbsYCbmmjMH6ENuIBEvEjSvd9CIAFvO8ppxn/MNp9fWFoIi2zaAVrcv+qEilyGL7jl8Cv1cHEOPHLt8OMrb2C3wGM1+0SUxdbHnOFdezgZBC3EPlZZuRyZmaxvtS0AI1MCS6LRKEv3Z/LfIqIx2HbFgTgN2sI+FglOe4R6i7GYtzIkwYxLjEEB67pqs2M2vhS9jsEarpKgIi9XObI0AD/PUpnzcHSA1bOMZwApplkVkrk2xqo3ygAAAAFUB9HAAiJ7cG7BGCBHn1DOxNeQa7xO+2oC9HwLflq05zDMYKWPreH7CfSeuhNefQAhWikqMNdUvjrUAO+lYWIp1Mo+TIclZdz/86OWpaD+eeiWHqX8qf7PFlwNWzAcgXG0AGnyYRVGqZX5uKogHWFa5QAAFwAAABeUT+AlKAGZQK88Clmes+7DuT2dedQ/p6A4hSphkBSWeLYgt+1rLQgyYSKysBWM6bef6fDnP/GNW7ZNVs7T9EspibS5DjSqB8Zu51FI9beFcwq7gp/vLBx8GQHxrY8wI2oB6Gd2Oe2n3zijGEEx4wG1hedtzWKES81r+KsRk/GqjZCRA+LaG73jN/7vX/h0qZSoMEG1WvjCJCNpUZ7KBiriyNc+PZZqkgfyPFYxa3dg8o2OCX29yvphy5s3p3vyaH7htgP0qO9MhM19H1OAy3wvR1AiuvG5exKrU60cRmBqV1QQxG2HCk/0oWsWtKdeU8whB9NSMLpuEQo+I5TLUbotgDGvcQ+DHpIEZdfuEDtGvl4GGykQ/X/fAGe+IAtFkAWDByLUZ74+CmUDbPCucldFLqUAiv7BVtOKqqEGQla1/KN4T/MhGpFSiR+MTixvORCFVfADpT+O+SimBKyASw21/e4EmJsy6Zz7XmWJog8OwULRdXge7FcHCHG5ue+0pB+zzqii8bRfOAII2G3huOsv2zU1+iBYTK6KDkCMOfLJkCfWV5mkBT2aB9D5VpaH3vyvKgdb+pmUDnz33RNjXmozyH5aaFNsZtesJiwMbNdqkPHyYxgVbdPRyzxNsDt/AAAC2CFw1Y4uqwjyFuCicDvNTYTm0HGWxaBUCEVJeoIPfoJzkIh44WtrcQ3Am3sLv3TZ2qwkArsWnh7LQIFk3WzFytm1EBOMH8oRVATBGyNPy5zmSIxGJO++E4dkTmz/OjV57ZjCWXKNDE7l+sgrC1pWN7Ro+TcEn5UZc1MyiVaUMB/23rl97Py5t2ifznOYfPZtKxYtQH6+mzuchOCz4fKpdif7ppQxlRDtsN2yHN8fnVUZtiguH2Su4jLOOQmcDBF4199xhbeUBVzmPdAVbLyWjiojsY0LFV3VA541G22TRS/j7HRB2c/z5srrBTE4nvtOXK9u5ockPtiUudJzPZ7Op6HQrJoDyVlJbLVymK7sBGutSbVSCoQfGghX8vwEFT/PgADijAMbjBWDunLeO3c1WYkek3RcUmLKACs4yQZvGSj6RPRXv1CvxxG/KLGnFLOYDiFiDey0NRhrBw1sytWGPX2/wgfdxmz7XFBx0+ilHQlVdrN785VaZIqsyylR9Mps72NZiV24LWuOKXTcLl5W1U77s7A5MPPZ9/5TOL8AKVmlCS6Fi/4UkLbrE5OLObHloh6uf2e3qan926kx6c0Ayd09+bc3nPZgkZtuk2XPgNdwQjQAOnxraTy1kHSPKTx6Zv2xuVY37f7wlSWxFPRnVPrGhmof6yRuq/zKg+1ASmWCN2oe3dM1LQ3K/q1169W4zqN2YAw5QXjh5IaEOxCCJF9jrn00jpf22eT+/UTixjjdh8DscBpOtpo2VHpS0UHACgY1BdUCguvdNsBLwMvbaFMR032HfRoHx8KRgy2xVzRkUV5qpR9wzLz4jTXaYfufjs8q1Xov5jzpHPAADBlvjwCMKeXLorfQW46yGzM43AUCUnHncER0/kIbzf4UpdtL0ueDqRQtzhCFAxRodjsz9J/mhvUWvO3ct24yF12NNNlrFi8eyaWdbZtH+2ag9hAgjAYppzML5uMHe6WmUGaNzHIrSiwQ7dLgOFpCtUwVv1cq7gJmClo2dKBbGMP6pZTJfPOwcGFvereQFEBPOmtr5jBgQI18xWwY84bz27zEKwc2rsW/jZLQyM/q3T6huIl8qi6ksaQGxBgx5muy3w3GkcURGlAlsA285G25iMmGYZlCQyjwA7VE7JVz2TiLwkr4PZXMytngf923GKr/q4zm16dPIegKVZgdNcpsqlO5eAE7A2MBFczujHgEGSJAqcGqkbFRYutLi0D9mcWV2cmKbP+gxp+JKkhlieETjZcN54JzqkePLlZJDCLz3o+zPHFSWoyqZ4u5o1C05yxb2VOe64kfPIIJVUHSvEPrjlWMmDPGpzHnNTR3g6ywkSlWgiupCv9lzZdzmco4AwvYIVkwcCohknI1g+EyFOBqrgWmCYZlG2Rmoh0DW2TyFNIYHz080+Zt3r1PYFTzM4KBHnB4HjkgkscFQVMmoy/pL6NMjv4byRTTcjhPNIYTxBPstZ6UQK9YYMeiG1xZVYozlp7Z1N5CLl7VssAg+FADc9ihZIWVB3XA1uYdT0Ure0jxBuYMeEaTy5Ia8WVNZDT/gw3o5ZskH8FxRkp+rv0vlJuqh0LIYonPxx36QuKXF3YFG+B4cbF/CJjZZgidlGM+tkH0081df5ofreRwhiitXSZPjPUAgRZpYM/trkpE27KDNreV0BQS4kZRr94cRRkFmbVE/6hblSloF7pzhWkdRAP3jC0mdyVvdtLuag25e/ZyzpWpjz+pWKUJDhpU29fUlZWcGQySEU8qKyldqD/MNStZGXS4fDoYPyJxqlweqRioXJU5ODwAQpOHwhIY4AyRTtIGR54yO0xfdciqB8wEuFlLCCw8QyQfHy2orq0bPBtZXvK1ZmKctgquo/2ADJ8w3F7qnSPIj3TLnxVFw0U6wykW0b9Le6OqwS0xBbs34TZZourNHU+5f6nEOyIXjD92UV3TIA2blfmmM7GHyQTepLB49x/4cK2xL0hMQ+MWIaEHoF7rPYn3UuVO5mQ3+OXqDw4gkFSx0Abn2YxRTCMT4OYedpgeXWBKb8lJ9zIBJ+FCa726owftMAAAAMBeP1haJ2lkqaqMciSQheftcQDqkMF2tFrsOstiVdpA0DP0SbrPxdjPeQ3VGUtqjcHya5ERSAjt8Ydjp7mEB+Wf6df03YflV0naypCaFiPjIcujAlYrEKX8clazkG4dmSzsLWNON2AI21eApSzpq4osi3fk6Kw45x+feSFpWQNRxNq1xGFGbUYdpPS+mZjBsANbjNSPXLDSUPMvZSdg0HUYZLKesWNJ8TRo3gAaGXHCcqT2AlakdAGduS4zL2a770Y46egAhj2yeO66CfvSjkm5mnRFCBnqUgUi5qVX43FTA/TVQJ9sD8SbVYu+W7xEJiTuZQ6lAVRQ1L60gNngH2lVYs7PuuX0QEfzT2BZC6AI38QmseZOxHnk23Cs4i1jHbuiyCaZiuVE2veYcCpEHrbhbSrftsDpAbC8+JpQXEuMv0KaxcF4SxaEF1EnCclE1h1Uoj/wN7Iy5PUNXipdNk6qalYvaMOIbQNq068oAIXikxR9kqGuSyxiOSdhboYp6kprvdPZ9pOJS7+zK1iXOitZgglEt3PyKtYeat4Zayh2iKlhiWvjgJhXzZJhoNA03cX2T5z7RYTJ82ETGXiWBBP8XuvTtwquPuBrNmvxJE2QjOS5iZLHJFAZB23is0eneJxXVmTkebQjrxSE7wQWv/Ueft9ks8PgoZpBiG2YW2shAOdBbJmCpMOuKDS7bPWODvDllPAk5Ja60UKDl/JAcy9u5AR4g2QAR9Roh3/6azy6bru4l/6l0FZW+URCwlWCpEiUIyPLNCWZOXkLl+zvgoZIsKLZwKhPr/thOrOspSSuR2akAxcvElxFeibZ9C4iWuRUTzPeEDHvRk6CNqZapylUca5Mkl7m4bgjb/voFHgDZZmLaJhrBbQsV9Q5+3wXvCpzUJyG27Q84y2sOVBqjYXaIQJaSULEYE6Wg6g85EL9W73796E7zjwfcjDv+GK0kaKqdUPoqprprLK21+E+GmuEH6DFbQlEPaXVEY0yjERnUz/8454MizeYbnFY5RZODh0K/VdQaHIFU4/nDBDjojMNY+sbr4UIf3+JqRSj8rdDnG9K+TcTIxGBeDEiqQvJi2I6g7f+wo5knLgsR2CiJDb5ov6PvWLug5JjzGJFCyxQZ0hz1EdP5/J8DOxnbJCJc+V7ZcF3AgQAFJhfLMDiRNNb/r8w/qthA16BJ1WcBtRB+IC3ww7wvhcyiMo6kBMgBGtgzQNUyYl9bV4dxMfnb93NJFMxv2qAA9AARjX4qFbO5tNZL/Htokt7Tqh2V4JVN+4wTW8XMsAK6GKGIevb8e96sfFM5L+G3G+Alu974P9pV8tl2MIoAIC2BunQEA6La0ICFx/zS3ToZDOT7qJlN+XEnm89cB37hosHqyAxoWLIIRofILBQjkkPTIJVvgF9ennNAJHpwEwOg/vt8n0xAQMSv9gL+67w+ZmGsxX1pCb6uYAcu6r7K1GkKU8uzBIusS1WPbwcCWKuQRl9djBLTtgp8I5m1eldBILqFkAvu8EADqm8OVwOV7YrTxDj07z60Qil+VJ/naCuM3nIMdUm0uQuxj8YYZesmaXygxL/RL5+UAAEFmpPybR2lZycHKbJ+AE3smJTu7tB6iIBI2c0GOHvK5f718FlxxfhpoU322QlzuETC9Oze64OWVISAzIY9BmGvQK0vF4cwJ1muxhNOx42o0y/IZOJVNvWd/0Nq6B9LUdQA5vphwFf44A4zwo9brdpu27etiZLQkrbEseSKsqes7at1rq2ddl9i5CRgt79o9q2RUa9uM6zsYpNUevGAYPvCRy7Jsc/rG0sXzPqv7AG7BikMngyCBZC41vHqv3/v78A9jQ14gWvSgqGdVa/khif0/w4zIL85ojolfYcWGvnwQEWsUubNZifm54gDwheUNBshIZYpwyQJcmNwSigsf0g2/p+XBsuTyHU6sVUPz7DPX7eREzgrfyEi6J9o93HuHW9L62JcR0WmWslisoLkoL5b0hOecffbekbN/xadWnMWsl1l1datNRRo+tgg2o7nNhGIHPK6PwEWSUgjN8P8rem72VCYwo9Sl2V0dGjPHSduE4Ns2XaiSwmPW6J5x43MPo43lOjtrjR9vYZng2++YXieeYx+WL/f+mTzfm3nhIk1KUDblQSs8iFLIp4FHg0CADjerwuDBqknEtlIWzBaUzFApkmjrV8phhM0pb9rDz7Jwv4iuTd07ulWVrazJ1WjxqBgZVl9/Em9ohdMy4+OpHY4YYI5V0qDL1dFx99Ln3X49XBfteKZQgDjbky12jVW7tasf1/pZZQAHP5W1iA2ZhcdNVnjGygUfGHZNWUJN1V+7tMYtTJ6wuqWAbG0yrrGbA+Sg7FJDtF5NIHb+0Lv2NpsK2li8Owqmfy7VVZVCth4HXReCwdvlFpJhJQ+CYHlToAhwIgJSDaTaR5ktboPSAvYdtWaIKrrJMiQp1hmqmNFgccwmywbdwer61C/T67HUc8iexBTpXka7Gxj52tH0TXQvu8yAhGtodIbT3lSDijJT3G2I1GZsEgzrKZOpbT1XUDm/HglLILY7jSMS/NrC5XbswE0RDKir2yhijmTzdY3AGx+WxjwRiGJDwsi/6HH79ezV//2TVmch5s4/Qicm3+prY5ju5MzZghUsGth6KmHEH2p4SyVy5swPpLquR0VQ11cJe8IWg/dM4/TMjMz8ngsVL3OHpYVI3mmb85/cRdDv44Qnmvf2svWnPgFTDw4dHEPKanJvHVnGM0DOSvzULFat4lLBzMW0abCM3HhbXY/F5cHsHayKtKXO6sS7QgpWpeQvyc8BeiwV4XMcq+7mY1/Yps8Seev8sHkyVhRBEdIVdjDPxf2ZacsIaQIrp0x7WYhMBYF9srLyuAnNgyHnwvB2uX8BwnKnmEwh59/cMIx1guu69JpnrTlDGEJuriBcsKnxvXTdclOB428NYElq9rrRvhXGctuHV5GurR3wUWpuB27RgajuRT9oc3bnulRI5zEMHm+hrrbRu7sXOPLOVOyzfcXv4kZ6AXA+KoYwJw/e+YoBzjwln+3kYEXjkWfqkboYAdaHYJ6tFsCh+T4KKOxpvB4gofvNrCHn2x1cnmjxP+yUeKzJJecI50xYJyhBlbGjssixEqc/AXjeRNpFdrweHUC/gh3tVclu3/XreK9hDm15AYI+oa19XCrn7m73USrQeptXfSfGrbmNPCYyZxebA6YP6+7J7R7psAQRglOQliX335UqKhLE33q89IO1cNCmRsQ4sWR7iyMmPS6rINESkfkEWtyNvFBeoj93tiP44fmFJnA3uMohGQOWdl+TuFA1oO9qPrGftYG8dwu8IBYhonLhYyYzRkRObh2O+1tYiz+Ze6sXKgEetFokQoowk/dHVKQd4uysJDX4dhsqmwJ9isJX5+guphfTZ5RqUeaRE0z3VFW/8rrEdtF8r9eKUZfP7TCMG1DczjkN63ns8hde74GxmRURvU6PnspOAkXxq0eJnUMPOkgvKihX1MWbzZGhgQrJiNfXm5oQkQr3Vibh6up1joihnidUhAZloKnEim7tQAf6ZNcWf6xwkjw+XTYs6BLC2yDka14knGxrCcp/HIE9M6FZVTTAVFMitYbA0XusTcJN8vE4vYotcHfoUOfN8h7kntmaYR6a5e4A91GBlaa7S/YCcaLnjdLCDpLUyUioiyaOWHQCzw9pPMOA5WG1sb3Z2t3jIPBCnrG+msyftkPNgM2UeioKjjKVgsjOHVUF73K8zxVzRMfz3rG5V6tF0dns6/NXNEs6zRYepTDhEV0F5kz91OgbE+84O/Oi12nSkVXiWwVBxhfESz+o5q1x4gjnvC+H9DEhtg0I51KB8XgOzreV4PTWNZE3YTtIWHAWabKlPZr5Ay6pLXiXREqPgLysWtOjXqBRlAvrMvscjWxqG+84MqJQw6enPYvhPX1dFHHSRtcN/5/6m+cWF4w8YLvGwFBGN7KLAh5k2Czu7XpxM2RTn/mrEeqksb7JuhxpWKnOryPO/LNUJmwksrJdTD2MjIjkmd0X9kWHd7X9JlpBX6rKABDM3zMcgGSXrgsbdIDrAN/VGAC+7IPIF+F0d5iTF4VTE2RaGo5u3/Wgef1PuUx9t9SVpJ6R+o9bhKlHBrG/24rr/Xos3WeYBHMCfW6jJ+jVrcPxvtHcGzGw2y4rrLPv1Z6evRBKaui8Rcjd5uDgxafcvJVlPOA/7g/KCAA2HXfc/1csCkSW9SKL9OCrII9vonQk8y+VfbPI5s0E1U7vjUrZ6qP1rypkmNNGGtBCan31CoLlps1DEgT/u38oTLMW/FH79qnsFaqcVZLRo+zXkxVAfaD9LhFChsoj7ezWxScbgm5bGucdjsLDtw/8h/JFW0hsrGVSX22ylSrxIsdO1XE/jPOiRx0Qfrw6dMPL7Q6j/aQb+CTn08FHExHKBf8VZ6/bzaUG8lumCYdq/V3DhQlKw/5SXNCGMD+v/8BX07cXuqsuGcIX2H0okctivxYeMZU1tRfKsfPjJgRW/LSXSN1p27oiQ1oVzcBlDTZUd+1eWt+yLYl8H9CBIYwW0WW7U7LZ42EWZwlR+cJfL4IDb1fO2LoGSMEAExYKxwHiYLFmnc4UI6uJdRq2Tc/cxpWzodQqGjj37AWQVoWyFkXuClcj7EUmycFGrC+qErP8sY+V1u5OtQ/4CplLDIJPmX5lxbVAQ5d2aQwjs2VQaYSGvsrKoxpGRxBpn7nIFJCuM6BdvskXWGjd68bx9r3chzgenDGQA9hYbivYqOgIEBXpnrVjt78aq3t6YC4o1mLI79kpnY0cN6OimhuC8GQiWO+EmZP2YhxiJwb4YYiVvRvDkuXcdjIL7EhMl32TF93SVwzvz5LoXRiDoo3QwSL0qD/yrzTOyErf1CUbJQ/RVmH0QMd3+zHgauqYlwOMm/dOPRd9jnifdRWCbQesOTUY9dE2n7sULxCdAVLZI+2tHIyuNDJeAnxHeIUjtuanxxXP3HGXU9+GH9mlMuMg0mhmWY8orLMG4UVyUoVfMt69Jl3QuB8xzjvHMTOuE14XfEbvvVe+MPs2nj6HZ56fCIQlOW9Bh1MFItgT3YhGCKUT8ZE9VXqWTbhkpGR7BkHfD/utiO5wo/MAt82Qmj46JWXuVjsz68gXiYBUc7pYdqk6mKvZQKA8vewHmBa74JJhaS4n5uJiHksnuOhf4xg61bGL1UXAMirMqckLSIXg56MSQ9Ug3FC7q8stic3ujxbRKfzC/fsXsgXYtox8ASknQpQt8CX0zZfW+o3tU8DmlRjrwifX9DdGCLUtWyT4P0nQYaCISeAKOUhKkovLd/KnLljfoQuVTgYdejWXujhx9vqCA1u4fjAM0CPvF8Y9oAdXX8vCaFeduTWFFaCUaT+/Y+V4TBiV4vbxCiBL5OVmyq8tTrLJW6cYVPo4xzwUc/ET7dz5Sgzs0MSKWZugrNePxjXL/LumQDjH5b+PWz2SiXLMGOPt1VVbySCQR0dF79q0AZ9USsx32sjd3lhFEQBjjHXTMKWILXRLFUQQZ4b5zLSt6dHvAQG86fkUmOXpUhF9cwN5SsbXLqLpsPhKbMwv0FsS248DeRcviUvVaYjetnHWRCQB6Xj/F20WCsbN+t38qfJJL5i6wBrqP+jQ2UpqSOrkHrjoXnQje61demwAJk//dvYqpxWJ9jt2btc9YSMLLj6wC3rBbEKljw/A9q7tJb5D7i9fBGxO+2paKDv/aRvRedI62OPRe8vYACs9RRUxgdTe6Ma9gaij7xJ/el1nNvDOTsCRhVYkQivv6vaQtHEVNXE1805xfk2Aa9Q2Yee79zaH0sZKL27zpHx42fcLfg0Sl4pyBl32ad1xJl/wfHcGZLAsjd450KErtmHBuhx5SOzjvM+kVoPatYyg7aus6czhp0mlWQW3EjWrFxzfwT9oCOls5SQcGaXKQDyQjqrTB3kQ3WTzB6ECLTYgfTuAAAqBYIJKZCdSaTuRW9rH7Bzd+S28f/rhaB0IDta2P6zdnteUWBhPHfUI6q+u7AHJAAAAlIWoSB5wGmAqdSPxNANMJGTALiWG8qh90LY5nNlW893QUugNSWOa6QFy54o4qLPLcojaRMxi3eVk07uS1vp0P5aBZOmECqB3OBu6G8dpl+LfZrSfD5gJhgJ0C7QQ9PB2u4HFXUKgSqTbENTeO2QmF0Bh63iCUJQTkw3FnjnruDuSINCH2SY3E2PpBrjT34HsjgQXfeURE1VS2hO5+2yKJH+3kMAufDW+bpZi+oxK1AHnBS4nEZHeDTRH5dQfjRIz4yWLsErXR0qKAejDAw5Njp7TGAGV7caj4o1kJEDEfeNklEW9iNcn8vdOstZ9EOxOVR80Vj8k5nn8MuBCUF1L7pFcDhIttg+W0vOnVSPIwYmYnJ8AOS4nYi1pbmPBD9TCwbQ7miTdm+xgf4O3juDkyMBBaeuJsLHrVaFbsQ6atqZEra52OZ/W7JREBw+y5KslIBK+I68LGcWgOtcKRnxxmh9nGaSa6aidHVJkF/H/W1gPaSrlvifOztGZU/ZXX/HHROhvUNgAUvg/vsNRIEdnasixkTxCY1biImvmu5LRIBewH5awPPAaJaIpx3zqT8Mg79ObTmqeoNmE6t3HXaJHl6rirJtBvsSQp/MmTYAY3h8TRM8qh1aHOY2ixZDERZfRQHJNojaU7mTMME9mFPdESMvg2W5zEXsUeN1HPwNXDZ6zJ0EE7nsM0hvG7NxwD7ZifMyQiQTasxj5Ltj3XRVjGU246XfybiWSNJfmv8k/CdhdUCpG9RRnzxJvz2//cHcy5H8rUEK5auv8krLhMNyxcoWgGiCfU8w1fcfsNelPBmJhbKfR/zd0EQKVjOq20CfEGC/17McAEuZxIc5a61MQ08HEBhBvp49W8QgtKSKx3fxcCMad3EcfKjSrBW2xSNRqnKQUug9ImrGjDZnQXZZzm3Kb0M54iheK1OFCOSEbPbcZnfy51dNtVaWkVhSny3PWREiBS9JquwHNrqWgP4hLUw4JgNUcMb9pqsWGLhcvBd3YJvpbgiyEz/PAuoTDdqSAFRwq+8AdrMMyhCNodJTLqYCY4D+T1OOLguk8iTMcEwnC9X1CCyQrfW5WLmUUitHd2ktbhR5qlQpJkoIpmkYW4B08A4jHGZSwt+jbiJf2AsyuczoovKuF8rW5zVeLwnY48FnpA2RN06JgF2/yV9Hd4WbD8/iSMgeLoOu8KqT/lbEfrTQKToNErRnvjX6rgQl6sdJ2ZtbqWTDvMu8/Ww6Rrbse2dzXY6MPczu1bkZQVzipuNUAKWAJWrABzEChJjyLrazxlA3whPJdA6mVpXOR4P6HFdzq29SFZmQ2mMdBJBOnaa2Sq646T/ose6YyHuOvqnqVvo2cjNc7LzLz66LFy8sNwHu1HzDVrFwK2NJ+c38np/3LvkDHerPtjtVd37ojyiRxtqyvQUfZNz3pvnKRR7i6OyALdGIKqDR4B5QHU9PbyfghKdtmnAaP01cpOSqmn4nau5w+VvCQpraZgli6DAL3eadDrhL3ClXE/WvW3iEtjARft58t0UYYWX4s39qUPj3kl1mQlDVjnaW4xv7Eg8AxCGP3qJrXpIkXSdmNF7GnH+8j+c04idQjGE/LuFgu9iddS4V1FPQV3yHQ4zl3glgpQhnuqfaWcPtjhOZtdDKvQYiPiWytxh6hOAD1apVr4dGyg0mIvA9NzfzJky61Jq0DSAktN/Yf8tgds82pwTc/39wfegVon2bTx2urDWwBkHF56vtH6HWRoc1DOimpC5Vg62cQ6IFCqQGPbzK8WxaB/hpyPM1EmUeauoGB+KtksBS8JNZt4RRkWMYAZCn5jMoA00i2NorLiSFSSStKA6JHkSiwQwp5j9EaS3kBu9+z1eYV9AKaVC5HIA24LsLxKx2j6eJ5wpJ7r2TLur4g2Aifgrnh4mVQPr/8O1/mJ6sedS+m3RQknJfOExkSBiYKJbIQFEIfJoGEr5+gysNya2TXV1WgjG0x2oUoTWynREEkzSwhKCn51F6pFb0L+fgaRpHcOMeHWORfjwSqM5lrHgbLOHqUFNGrjrJrlx7vxj++8nKFvrlggvTjwjRa2L9z3tl2OMKHwibMPCshyJhzwUzvokiu8Mn3254zaA3T7rGCeG2a8vWUGvLe3Ds1fg1z/sQQAXv+J7EJ1uDoOaYSwKluzYZ/j+KaUx0RfuZPyDeU+Fx+Px2Mlx+6vFOHILx5rE2zvhKxxM2fcXecDjNetZY8/xnYwddnRCsvX784UT4luVUfCpZuEAsWBBcFYcmdTOFdhh8+B0uWl6FABUkgTczV4WtOwp8GtLorFlD2434wua6xHwZHO6r3FBETswYadb25pNIIP8AmScsV4QseW5zN/8RLh+VJRJ2cOZA/Od2xsQ35vfVYLPoDladfGztqPaQAAEOCfTT2tHFvySCzOgeJSsI8boIf3SGPddwul6QLJ4pVxA35JYPRfsTHza9f2PsZDuKhVcadr0JcPtZMbzkcXYuno3yIATa/H3LQ+wbQFiVjYXWLQd1DuRHxE0tX1aRNyjf/ZU66g71AMlv+5edxnUa8lzK9Hy63gqEIL4Pr/Vssf73ZZSqUQGjvTRpXur6if8BLkY/DGOXaLi0P097ZXSfBPUQP2DJEnoJI0PrKPJVOFCUptL3RaoZvpDXE3hTnRAABPU50vilElEk3Dk0KGfMpnTlcbR1j/t8jg4LFjXAuw8SfVatsHydcxW9JppwK+cuL2s+w85bP15+y4UK1lXZ4MfjEl0reIS16rEfGIWA65pEbr3Gzclr6DNeDSKPELd2ETvEoHc16/yQTN+qAhbQiW6t3BUZjwkxn/lnFsv5GFWt6cSYWNlzmTxkS97ll+0gr0n8IV75Xgif/+qINDP6IX94cHSW8Q/8oYQtOrvOQT/rb0svZV5TfrbApXGHaL3wACNPj2IhS3bOMYFk7A/FPGFuSKcGJQKVQzvvHKcfdY0NGlKI1vdmsQw6MZFfOHvje4ljnf02dYdZOeCURV9IwoXJ/5xsvk4sxhA1Is2h/9yGtCmM6wKPMFt6yR+PYvQQOejI606soppaFXTcAvBuHjnR8NEdsY1iYZLoGGdJr4Zf4Eugc4OAt6KSGQeyu4E85HKIo8xgmNZePGdl8QB+v8p3cbvczvv2MSgzwIyCUcOr/0v4mL1p3HFdf1XUdY/yC+3kR3pr4AC5j24+jOgc1XfFbwz97FlIBqUIE8G2lfDHi11j/kLKQdxfZATLVwioQjia3KxYVnYQmUbuIWFpkCRBcZCdcl9JmAFb/r5eTpqNdMU2JQcDI99pn1Kj8ZerEodicOnzu9C9u/JEw9CdY0wuZ4lkwNd7fi11XVHyN1LK3SH/P8DL8ubhJKghVv3YRLYAAP+V21w3v/RPZdE06yjBfHF54eZcj7aEomiRhSdU1LGEXLZwRwwckntE5c0jPdMtmaRoiqkEtUfrndvuG3l145MWpKhxqqzOKdVI3zFYF1WgdiIvvLw0sXK6lsNVQeha2rWhMiqxa/znEbyKt6MzS3q5jm66rotH1eNx1yPaSRxDDiomeW79TV8hV13TmldH+uvVhGZ2p0tgv+Ve4M8dFxzp7hvasGkRAC8jAwzknB+huhTbgNCdOvEmZe7ig6os1GrRUKBmG0/fS+TJ6bHmF2GSrQ1i+QK4BF/4hramsEwqcmy6nIOsQogu1uDlOa3Wbx0afukZhS7FrgxSC5G8vTdQecORYqNm/wkNVXXGTH7of7wOOH7Y+KDSonmP9L4b/mB4l+lUpspwFiqZB1JIvZ25C39HamBHO1QzCgdBq6jGsmqFpSCt5KP+rNc+QYCHfaLbn1WCgqCEolBnhv6e1sWDjqZEe1YqxclBJcSx4I68jKWQbchDZbn/J6KOdpABJE19ifNcgHwrO6BzePcFPM66734wZUviZvUijfciKuxhJ+7N1UGDpNbEmRsKLARltu2hpvVBJcntu/im5SI2vId0tOLcIJt5Xexo3S+f90ayovXB6S310lEHazzOtbTWk9Y0p2WdhI/ZlO/1v8qNwlQHAZaIOroVfMRSM9DlnwAAIm+e0zWnYNPJTzMXTdfKvERyoXSztjiMm/CbWYOXi3kmyCqubFuBi8juMrnN0xo/oOqZJvQd2OdZkO4qfQAJcE+UFAlGKKH1BvCPswyyYmFL4m9ZGSqg2QJOkXZzPmWS+YJs+8Sl8xQ4rvs8Xngd0GO+QD201j6nQubMUXtckbnl1O7roI2j5fAXwFAuhQa4kC6J9aGjK+TZWQvmp00IpAOjhJIUmag70YjicirvbQ0Sg+Jv2AatxZ6QDbWYMUKe35uS5FgDiK+ks22grSFjV+xWWOLMgZqoWfol8dQVC/vXQLOFUj/UX0UuvRwVLCJTkHUMmRh/stoZ9MGU9bbdCuR1J2L4YzL5jRiEazRVoJcz/jxyREkMtgnGWZ7nsXpJcg0kdNjF532hvtLKZnbNNmJLKGatjtxHRQjeBk/qYF7ly/13rkajrjdKZ36Ibkgw7lrR1Vuk5XuAal9M8rXOh+jE6G9pyQ3obVFwaKvwtbHw2r0UF67KYfF4Zp1xQAxNXQPzGf92rTNGrjgYvgNUxSKbZsBTt4Q7eN8ERsEpcyS2r+HJWrCbOfVbenfOTvzWXuq35coMEz/3bRm335wu0K2/6yvlJ1K7aZrT5oZxwukZXa645HBluGC1bQeDkxneC92fTNPZICEoxpxz0PqIlpywvhn9ei3gNjmC9j+DK8wIwzk7hJwgJ44p0xCtFjbMLHmEW5+dpt8Xmqi7saaRzIDDdXo8NVpiLX9/nYv5dQz4ZN6jpfrPTVI7ADvIs31/fkdlvWDVPNm3EVVeZnCv3rGtcFsSwBnQVD545QFM7VH5GPCCJoXpkrEG8v6VexuFWw/SzXAia7UOIjdDKi+J2sJTFAUuvnwbfuuIgrIKpH5Z/GpJIMLLXgEFPKxOF2OF0G0MutqeTU8K3oJLnBXsTlh0yeIcpnzgaumdJ5O4Crz3GtP6FEm65yKQ4r8dVIj1rd+0cxitGCIPt3mnxOiyat+xJo0ECiZ+btW/Bc6aqrlTfYiJ5aqr+PWy1pya/YaiPxNKSZ8h50u4+TRbBi4gxEJhZuGsmgv3L3VJO3R2HNMDCfp/mMzDUJrRxubtwWeQzl/d0LnTmT1zRS2laSeS4YdJBYSdbqCkMu3qAAGGZdQu+D1ezecd0sKjJNdsg+XtRUOoYqRsWFgEryBksfkTIEn3T2Tf+d/BlwEqzt9iDTA48L5h9e3CE46EHbfl0W/upfJIfCJIYMzyAAAAADIF6pJU9dnFDdK1sc8HyEcJPkqx11CoHvILvLvmjdT6sFINhi9hrea47C2VZGVirLvzWS0gdyHiNjIz6gCPWhdZw3J1M0Hcu9FPgRjLvXanoyXUibsfAdZzVAQxmrnl4CTDcMTKUk/UOiNsStLvRWIet6QoKr9C/84ziDLdwbsp4cPm44hz3L+r1sml2sFL7GNZBt8lR60+7uIcNzLKmCcCUTnTUd2BMgYODmM1pMCJotF47kLTjEvATyi6Bh2jnLXPlXCG4T898j07WlLHjbgpHWrUbZ2dgEUuzQDtLKj5zy+ZcOAADuHcsm6r55YBCyznJtfyOdIaNHoNoCWQ1br3748YBePuVqdsMK+N0yMrEUWFh1GJrHuLD0/vlrPF3vqEYT8//TV3g5rWu8Hg9FPihHANt6IlfuvguynKrCnVi7xxDk0rrmAtE3dBqiL8dpIn3T7tr+rD6fMD/3YIGDAqXOYWuNK7Ugk1DzBMkdpjfXxkmCgYhVGXGaHusudV62ffUH12VLczQGQGycrBG6bFxV0OeEQafVTOl5GLms3iQNrCqyNOyJXszrtqmGoJ+F6a2nPmCqdVTG8N5fqQdHr3kaXDnRA5VR3su72fw9xfoYgJFDdMRtZgD0kdQPxYwEHGuQUNdtmuZdUgonzJXFHYswrbrUpCbPvNr2mgClGNy3iULpRIyZSiWJfMTu228RuyztVmcm/2A/iEFNIQAPLtk/AKfGyV0t1WzTEQ3XQXDVBLRWGXXLcUKIKHh7gDF8qOGMS3Gt+qwogiv8tH5fQJJ45QpK94D5aSlELtB5sH2RG927gMD2BPcEdABHihRUKpQ4QUV+X/poTSNpTd0XMfeZmGDAscUJnRthMDadF4Tdtsw1K48H1j4TOu/vqcBdVwWjEUNhp86Pa6VdGVzBecHcaYDIp32UpKY0oJHXnh5KECPSFmKTOy6fUaozQpqG7nvK+HbrXJTQ7orbAIwkzcIZpF72hTiFzn0JBezG91UHuVq2Bx4+x/DKy8iDdkYMIBPvLM3lSOz6ww84nybs6myP5yQD6xun5KyGKTH6h+sv0xs/RceJdiYzbegKvQhmc9l08Lx3ZlOgHzNU4CHCXzIO1jS761Oc4vB4oOE+17Sab4CiBuUGWcZr5rRUYppOZDa3ZoP5Th0Wd2tL1yEXL7Dyf73PAGgLXIIIEEx4jSf1nUpKCCGD1Bw7Sv7DnWjVS4BTJpVCvcvSDSr8E4vUK9LWK9qBgJJu31HHO43WCEjKdZYrupyFIdDhlrZcmY2mQbukqQ9buYnHiz3bzR5k/+un5EejkFEW8Wu9WlEt7tphCUi79rU97pBcQh5hGWIiYjdvTGpXZ+3etcgv+MStnCLGVtYdTxcmwByfHU7twhiWHGyfXQORovOvjguu2HeMtm7UOcKEP4GxZp003j7ffE8VVRbhrjg6HDtKNiwqf5tZzcujIuYoc+tAOdTpxppdDWlE6VsuRQySVeMpUCrVABYC2UVhRtP6AnPdBQj55C7L4nYJff14clbhkVe6ajXKkmmMDlw5QwGPRRcenwIGwreKD0RQxX5nv0heSZpgdnqTgsUbn/V3ItllWvyAKv4GxSQCjDkgjfGzdi3Zm5tyPFOlowGM0UCB/K0qyLwAWcHSuWbcPI8Od6v+Hn8lrL6GoIpGDzpdDWHZL/k0RZg/bEPImXt3+rQXneOtcDilTzlLAhkzRA2lHDDUd/zP0f05xi6Rlv5ARyd2gJ9EBgkV7gwa4pB63mKOfxOaYHG8KdRvh3jwsjI3E5Z3yhXu5JsxAAhxp2w5QAvJIHXunW7NOq/IzF9V8fXgOoe7I3jAL2uFpKSoUMQJeVK4Y4cm+0jZSiPD+QFiEOxd7DM3c9n3T9s1pDyROVtxWKMCqSBQVjFIJF+/h0nF0CCK4j1SepBjFAIZ1Dzvmvq0aLpcawwIeaMq7dGUFaxZPDTAaqe4ZnF3iJ3c2m7dp+WPBWXec8qlBnrSx/Ml9CqRzgk9bvQfyzMU/tnal9zSkbvRQpKWk0Qh75kfZ4viNU5oDyZj4PdXnYXSeh1aUZjiCn0z1QMlFoeB6i+CZM2JYU3Myn7W51k0ybp7tmtEx7oeoS1TbzSpGGp2X73pT/PeAreb9cBHzol3JV3KuGtf1E9e9A5Ty40h/zcgyWki6PCmEYtCrw0dF4lReO4JSfJGyAU6P2dcLobSLBy8DRahm3y+BOmTTPBN2qz6iR3jp4gB82NKM6v2jJH1ly+uBrAzadr+Yx8JwafiAK3qmnR7Fqqyem/PcrW6zqYsPHoobm9e3mdxLCgWVw2c9eRj27Y9PJ/1oGzgLjaajiX7B3kWdCHjmVlGNUTM2gLtwanlQW3kcwmqrR2CbfP7uqWCO6tmrQ3omFtdYouWFNak0c3QSQj6lWzDC3dQ5GTzJS+MmIRvsEHtP+uPC3eybSFRycDHgFOtFMUjvuHajzTlL+vtuCzVnd7O8cLiQA5TglBhhSFIuFiLDAn1534wwKtSJbIdrhSg0T0crL/qAcfANOqyLQvzLBuHmG0qipQHS9Q0N5lKAlRueNvwGMP8eKtzAmnEcBLgFrTqN4zz2xZnxjqtUCbxGzDl8/PRyNmjF6IK6V5s0z/EW/k0FGzZouucvEf7zfTN5SjGkVd1pkA/4VzH/JQHoD2DbBvxeEPtLHZiYoEr/xu6CdpiNm+pxlHXJbToQjYxQe3ZViKWQPN0oieV1HQ0GrcKB1RJWWip16jYL5rMPDO8fPPSwPWrIQ5wcVELB91WQjXqmMhWoE+jSnSLDXzAGesPJAUnF5HhNbRWeR9CDYDvZC9/fePSNTmNmDyE/ToBaflnFCZKavxbN+xLzbYZMceu0jMveM5p93mJYfKUVVLwIoltHXdAeln4Y4olmDoT0toE/ijCQMaHnfVwlj2R2l2HPAANuImEf8aPIjIOA96Fc/VJIRsogKIf/+gB/1jVNQHP4KibOG4ITQ1A2hcp1SBYRxbAbHR/7hhmhrddJ0GtEVP6b39lD7zfYRtgI7mNW6pR1j+ZIu4/NPFLHmlQNzq8pOrwsAcSEWgg9DddedAvfZTw8W+hZiEtPURmuquAN/gmCGtuihOS++vJoCFP55okX5M08tT24V3BKEOFToi6oAMWRqBqPHeMKgODzzqNIedtrz1iFtnB8FYSvim0S/cu9eOp0oiPA2u2lFNpVff2FdgtAJYSKu3BteQxGMYoOOjRx45Y2F3IHFFUbvjCz7mu85w5MCU0T+j3l3tvVtJt8JOZwbgeuG3T3Vc+HrOUZ4T8jd7fT73tfPxrBH+WDlKahowpGuCpB9cTeqqkqlPIfOtcAblE60Z1Jbqdr8Sd8eLsRM8nXyK+fK2I35Am0EPnlSp7HlD/knodgmVxVaoLfmanV6estyXNWBkdUjKHWk5NT2Shl5CiEPWcE87l/pON+97Rm2QJx6g/YoL50N3DAXBB1Ln5Ism2VCYoMHUnhpFK4tzrIoV9dSS7682DReP+QbuDP9lJxq1ArXlKTlttAqUhRJF8RXvavdV2ZgTP8u3jYREjNMMgZvZDKYZvnbjUqk4M3Zbn9qLGVV1NxGofBabutkEkxvmniok43noAz49iCHPM1euTgh4uzwTI/uRU8S/9HDhsPcpbTLh9LUaTgIBF3YV4zwa4Vfg43RkvIhB7O2ibhKzKqzd4+B/tMA/51IwNupvfQASJeFA1QAYXeK2teczt/qC3Sereg4ZNinQl9VT1MZGCTrt1K1aznhwb/h3v8uNXUmwcGVlv4Z0mN/2TG9iOEwCMRFlxQWFqoftWxKvqZKpMzIbpCm49YMXhGSgbmDESQLAYG9+6Xq77tGKxPkqDR8Q8Ny/JRLevBFcXcnWGpXEy5trS69D5UnTWYIcxFAjJZ5/PXGKb18BUTf7dR2d0d1l077Z69OufWYWomuqa1/o/39jcG2hj6MgOcGrMmrb3o/qLrQxYZhIIJj+tmp1uTyEZXRU3fkZCrpz9lRKRJM/8CITnDSelmWQY5qwzQZxRjVuIy2iN4GsejmchzKbaYvebym8VT1bdmBSbqGOgzWplfcOfNdzIksOpEcRT6Gd43zZwTumYOgV4D//4vNqU3uUN2lBmCTp7rxQuqkjJH6z/ZC5WuoJxwzUy0GpD8W8lXm7I7mY9IxgBu6FHxRNlQrXk8AqKvZyZNAdIJT5j9QspttaTIw5oTCjxj/JYgEN2k5prcLmcdwr6Lh7TG0p6AbXJSVqLnXqMsun3ClFX9NnxQ6VNnX/fTvQfr86DqXE+aRN9S9G4NuWByfPTccD9DIgKRcGN03xY/5l9SoicCqUCk7N7yyt0KpBN1P71Dmrv8S55h9AjA3he8JDBOQqtQadHaKF5/kEa4eN81KYT1D022h4vtUZfkEB4XOBIUF0C9LmsSwWZ+93n/Er1BPHMPRSF76HlBwF+L0atWXcpcY59N3+OyPIHwcGfdQQVuLNRNBR24tmmcSa+W491mB9veomyA+udFzgMCszBab+30G9kFbjCyJSGoPIvMynyet3wZvBqOZKlHf+2Ct9xvQNOHWV2z7XyFm3j1swEDs6MAyBlwdKIi+7BkLbrVpYFxW1lWAPkJi6SSEHQI69OHO16Ynz9XiAHtlgidRWCYeYKEfDe7kXQE/f4ViE2mNq0oP1S7UGyWMyC9p9GUljem3EdpK69pUKtnX3IiKu2sQ1c0Rm1GfDUCRbtVfRrB/XLZQGEkYfzNXUm7QObokVLP+7XaR8ZmoeirmVfdz3G2UKc5hDbKnernm64pqT/evMHC4B4YU7gfaaFdGWlLQxNmqkMPIhfQPwKqOP87neqCDyf36bKvqC+l8e3gLpM24JAf6PSpIV1x8mWEtZ27TQktHNPCsSYuph8cpx9+9A4xahbWs8+MC2UyBYrK9WdSrLl1BWA9AtCfqPCTIIdbBIYYpBTKnobUtqIggprvi24Y5iyQAjsr3v5GibprQhbimqRa7/8EFdoFWLCQSipak185lfUa0fQ/uz9aO/2T5Ow/llowba6brJ+deG5PfJsiFhzB5jBLYj2gjWWHxmVJV6eTQcc0PZYgXTktESkUnzAM+jnwGKBoNYgMg07PhmDwB6NVgvXmJy3XsOISHm5W4jmw6jCGNVK0MuFrQTnzRX1+ooo02lq4DBk9wepXK+rOgRDNW9SODtK40pjrv1e4/IZ6Sxdg9NFkrn2uEO97so/cEKLpOK5aOtiCc/fDpTgUZq6OasYJQ3fqpXGQnM2A+4paTiZmTQ64hcMnOkhk3AHCa12XisGyYiVt0f6FF580os0oGiplLoiG9q9BL3tr6obcLukfIgUa47gTazdELef6yu2sdjZnjL/TAoExVornLP+SYHI/BWpgTJ23rUPzU6nHryJU32COKf0cs/Km+HRTwrepr1tFQxFV6nixw2+R+olneDJck4UNeqf+Knm5YwVeALmgc5djtWSh+YDR06ksqBrpCBvY0IKB/RKRc567IsrlcHYBR/1nCjk85rwMjhr1NTuE+DPEO/VmiKqwCB5Oskqe/8fPbQ83Bnyd8X6aZkYUwCKVVMp9HKHEd92KXuFfNfSapBrciPc12iRYVapOMAY0JD+5DPKR4un7KmndkK6AZ1ls9OdAET32Q//6rZ1wF7F2fQYydar+4mc/2IZgNs3wBHDlHQpsg8pHF9AaPu3gm88JmbuiZd3Xy6YYf59wKT+EStzL70VTvqRX5uGYI1BjBlZDYoyZLIPhr4X2s3aYGD9ADdGvIXQ37V0IFcEPWIBUjYviNN09Vqk9X2a4HbyTttRYIrcGpFAdwim68Vs3/OC3rNbli0bnPJCH7M2tSpuHjetQl4QDkaKpH9ySW+EX9pB0MzY4fc6WoYaI1v5SuTNqhWl04p69su0zy6dpK1ADn3OfCAkRlXFtsv/uqhbU0CibhG585ZXzKcePmei+iLjKwAuwssdWVDuPvDC2zSVxNh9wdhvjz2kB6QAFFH0L7gQBY4QVSam7NRvpX0V1jagMvtduKcm3jIH6PnmbfVb0SCHLShcmuJ6Frrf8Luv7/TmAfHT92iP4vx08WdChAV4msBQGNfk7pmnZ/b8ZLUBsryhyOSWSBkgMXWgzeW9FNr6KQVaiCTUdv4CdmeeamTM8T/sh3DLw0PtOIiUdguk5eLsHtuk2XsXWNrM1XyzsuYXx6G2h0elku+gT3Sk+C1RET3ag0xlLqtMNwQgitzvGb4qLpucq8UFNHaNWKRwdsf/4Z97ayUU7V4+pvUabEneYe9sB/OR5qUKv45sPBHG8IqhYzIhIJkvzxbpWIRLhjC5JkMw+Karw1oYj0k0drzWGdKammXQbG8gQEv5CwitAQv3XMuTANVIhrsmrw1vzD0whV49r0HmiGOohguwQQlJ6W7veykeOcHoXKPp2h26tylgJ249lRZguVNYUIWz1iN2r1a+vE+ZJLj13b6NA3oNsjqaD2uKc3mTlPwO01Pksz7kt9b7ivb/vM++PMQXfS822UYP0eTf8wkx87QVpWc8majNOterIr6YWDrEQNLaqsM72D0zdQ6iLNvzlQmBf+jveZDrbUfm5EmGlEiYkNB8mmbagoK3FLczYVta2i7pIMvKJc1wWyj9rTtOB9lSbKhg3nc0g80ExXTwQJbiifF/cYPcc+7SG9LYqkLlvcshAtxHXNTtEgpZ4nFgcqGjgaKMCCFdnLb0MpQcBdSlbWRYDYXXFH8qJrxBOGdoItVzZEBYc7G+tFojJ4+L9Ggx4jmG/mINAXZ7wt0C09zjlCYK64SDt8m1y2K1KPJs87qYldtejCwWfnLbUjJOXHrrOSDwEA+OnLgnOtB60qDpZTdA6PxGFdkWYR8OJKK40BcvAlyJfuQQkzQoYZI3fTng/s8zISZ1ItNIRxLwD5h8mqAHx/EFWTFNeKXhwGuM7kZ9TO9OT3ST9CYIYZ5vZAzYDkYgbAPP9XS6QhunnPWiSJKjG+ahZY7QM49R7zag17P4R6zwTCOxmMvWaS+8TrcQyFf1t0ycxkZeso3wAQH49GV5AOESpErHvRX3OE/RdpuVb0zS6g+MmGg0HoEPJWIMiqiXD4CE3i0yWDF0JLIOIzWq3zexvIiiJmx6cNdGxqK6JnFtCNfbLHKgFgQOqqTImOAHyyfn+9idmtXOQezNrpKczBRFC1rwFfKhhYBhMgHoEvhB4EjamRhOSeUqJ3eVClSiwDLcAjmU1Jd/WhH68X+J1j432ssLLtfVT64hMpGrydyzC6SMXsFfEKcYwpqi3S7TiLkMSAkUdby1UKwfhkMrVQSBlwIB0Jz1w/vmG2J2ultA1VgloDBM4FEj1PkbGKUM4dJi8r+lY1sr5Vtber77Npk6gdT9G7LAsqvaHUWEESauRBlhZcYfkJ4CSepQTrujIapcc2aaRH65GJb0TpHzYcD/FgTOMxgcajzk8kiaTyld9d6dDepv3+2bhc0eA58f3y0cRFS/jzSKFi6ojq/Dvl1acdrzAEFpIODTK19wAIsRJXOZwUlXYFpnqEYT/NH3qQx51xPHL6qDLUUCvMMZC0aF6y0DCuTsiRFBehEDiNfxeLTDVd+zeY/TcGOHx6PSFD7NS0avhkujKmzh4PykGst1hm/34g9Xq5KsQQWbEDayOP/Pw53YcWM9DWcAZdHviJjqfIC+LgO/O6MfknUanZ0qxotzdIApSm+K0yBdg/1JCs71F6cu/M0gopkK05R7oc7f09sDlkdCykQPfhM3PdD4mryMfWZWNOhda9fKXNs+pHAJoEYF33f2eg0CVEALkNDJ2zJRHoenOQvNeI8FbQxhvOmz2kxwZQKMEW8vX8/9hmvDHOt6UxTRTt/IM+xRJ+vtSwvmaL7sIFBnyeXeLeuDP6eSxvvt7H/yOmv57RBxpLcq5nJSxbu2V05FBAWpWym+AkpW0Q7RjA8rOGjWFtuOScwfLO21Ej7QIBesucpLdlJgOGvg0JCgqWrGUiydPnR6+OwTAZYmjL7jlwS/EMVEoKCSyFygCBPhmQtvBVx71KioVsSaoTJsZXPDWKaRVCAmHpBPWuBwF6h6+1rLlZ6c/iKAB/931M3yEU/ab/SDU2mP8R4+tgI7EeJwLvpfUHi9ThZow40w4OaBxAaQErTQ0bR7FcQy8JnlDPr49xfl3ZOrWPSCwhnoQj5bE0/BST/qjkHV042CkTRBT5NWGxM3/64Mi6JB7g8H2xlR3o8wBWhENvgK1WrgjVP+GP+Ow5kQD7oqFxA28J6B8ibhlj5OdNOJhbnibvhjafLMH0PcapTgaDI+LlxgAWC8Y9zbKEqqj0AQlYyNlPJqGraKYzQHRv4GDfM8gXQguML6PlGXmcwXie/N56l/2Fj0jWuV2MUTR8Zxjiy/xSbnN6kcLYgZjKKUiBMQfWYaZU0Mj3xSZM2eEXBd6a9HRR3jtoZATjqiRQLCQCkl7/nQk3VaBnh9YWqPMKBZJNxcudWgKVOkoGj0ofFk2Pv9/Z5fl3RYVV4d43OcbaoAtYuA51AT7DBZdpdxHBZ0FKv0nI1aVwK4TJudEoFgfwkMci9dycBYifpR6RMctIDFVhkBHXjWgNvqsBHnD/xRz5Pa/S3sVPJlaS+5Bj7b4n6mYv6MkN5pKGTfELKFuufJ3CcYs1XgBRHVXX4rRA+IVXFFOxrONUnKEblgQINLhJQbBf0qsAlTiNlRQSd/z5s/C0xG7NtIStYlM4uLYx5o5KfzladjtWYt5zskG3JV6w+u9oOwn+zT2Mz5WSvVsXakFal5ceN17sNOZrkS9cqYlvLAsMuUrFRIeQq4VUGL6znPBdmqfuH9k1RkpephNBI0nBQ5EIGe2GGzIBUMx0J5V376/57mW30d3BeIL8/aRelyX2ZrN8wumbu8HU2+0+le6j+Cj6neySqaS7zyI7tgYm5b+ucPP/LyMStDVO6Kv+t8GEFqSQ8KhzsHAHy+lcL+lPhGgN1nLvlJD9yf/dJ/j1gOZ5GrDZTccA+5GRnA1cxV+bY11GRhH7fTazv4AEK2VMgcbqOPQVjwNJMNpXAhs+TNrr01uxPw0/2Fow4VYsMMyjLKwBFL5tOx2i8FeqjhdQoc+Wcm6HepEnvyvjKsoX+U1FU2Eb4e7P1uvq3DeCKRbdnbPuUQSsXSsUaKRISh4GNzo+cuDYPY7JXIzhxsuYA3XtLkXxeWsXsHBTvU3nYmHAZTZDCBmQ4P4kdx+o5TAaGPvhjMP/kI1jNV/uFlEVD6fP5cfb4oeoNz2PPW0Mf9TnrHZFR3oXmLJcUbygAxYc9N+vWMgfVBzFkvx0l/HW7tcrEbZdFsmeIf4+diHNH1HoABmVpL2HYaeccJrcOFROw2btVJn7aYVmALxniRu+z+WCHAa5xtiQAGy1I81rdHxJByG0/bN2GrQCZ2vdMLPMxIAAhiot0yIr9afQb2plw336ai7HYUGUfr8AOqvZNnf82Pc8GhhzYCCdJacB+vrTMyOBW5fwdFAKhUJHJhH0iS2LBS4Pqa9mzV2ntYiWoZ9xKGYUodpC4zykH02IJIxPdaXUUXh0DNS/zal6e9Z3IXDit53xj2TgCj+XP8eSIP6w1ce3g3bPFgVXWCWlrrb9veDeP49VQDNiwrCweJWT9uDiRIMAhGuGy/hT/x7EFbdGQuuR3DpWFuEcotVRDRAzX1ftZXN/28GkD8dw2qwwjInQZ8IljncEo24bOBgPp5XbUwSjI+3oY/n5yN0kVkYcHoOAukCgewhQLTZ/F4ms+qzbo1obaYxeXcWRcbE3Q5FfQYHcvIFxdfvIBaWViA3xgtI3pK0xBR3lN33nc8NY4skrhAab8iWPNRs8wUhj8CkmMgmOb7Qrj3ISFOUoWASoo72dnYEiGMZbm8YZxXtrfROQqHO9SVQAaqsgNdIzygFhbM9rujudHTc6wX+/2OWx2EX46ayIfFybzlVOZwsrHOCVMMAGRd8gA3OxAM/Yeglu5/4XQhreIqAscxgIj4aWHPXQ91zxDp2jKVfGbaNMDXw50rh/7sIdViP340/MekT3LxwR5SNMSDe4uIHfcYrVb1HoRoqyA5OOwz58qwyr4QKOWe3Yq+cpg1On9YevW1OTn7h210gWWjB465sU9LPIdK/WmVtV3ypT0souKl+d69cBX4dq1wpPj0b/weU3JWwtKO/cKKwtW+o2pnJZiAmZAnyAEp1+gKQOVWw9CWi40xaOLd36Q+rn0/yaE6RMzvnvCyIV5Gjdzf/FxwxqzjusABlkF9qzAyc6LylXQctww04H2iwh/xTEEbxWCB99/AJVqr8THtMVUeSt4uM9VJRBm29+79VMuIkRYtRRiM61yrxe0ZuDPTpoyGIN1WlPL4CX6jjzrNB2ZSH65ViJ6LSM23SMg/VY5jZHJaaJ4twEyc64jSQvjAfAeJz4dEtsS22sqHVppRXfRyg3dmA5EhWYhOY16D2FiFN5H4m+tdayrQsReQGW3aLFVZBg9nGplRtrOlUmgKF1aSpZgss6hpV+PBSMGwuZDtm05W4oIkX75eZwfCHWxLtplq1mlkugoEnyKSgV9KinH7WJ9S3ETE8AcIpxlc/SkgC8y7xt6kT7ClgQ4tImh+aSG9joOEirioLDCEWUF0KypyqFJ6Z0EK5TA1hRN8B6jS3qycwEGe13cvaUu010eNw/je8wqd5jZfCMZCw+45j6sOGnIC+jerC7yMdj1cmord4JQATKI0baSIe1xfVALx2o4bdpyV4OzDZtHu2loRmxM5ipIyLjHt5lE9M42e/Ed17Gq7LZiY7xCyESTtHWZxQm3bPn2LpZy7cDUBqdk9R1PdR+LXUlJw+FJDU1vyd1/Br61QCGFeXzM+IPVWK2R/Xsh5Zizx4txe/qpZ1WtIMjYcwP8jIRBA0xIwmMsm6oEg42ysI8CLRZRROPe/F0hxgqGmsDsr0hEnf8ld9pgjvAxENPIH52l2DDXKNiuWo4I9BqqWKrtB8li+qb7ijwanMtmpBcwf7wYw79d+6MM2Odjcd9XNNWRW7uVrqtgEYWSfpFFQGrkoJvLn7SAiXtn4UKf/iejexZRZmAKfvOKZlMIan9tGxB7qNFAGz2lgzkNSDLZj6wdpQTK/Yhp367izr2g6xDLNgTDBR70kys9lzpTT51Np6VN0bK9+MwcUjHOzqhZuj6qhboxzR1STU5gFsZM1HSiY/+JLIEmv//6/Nm6zjID8L3Muu3WWWtHLe1aRdBPxTZQ2WubYLEGZl3C9r6Dy4nW+QID7ar5YN6vwHiCsgQMU0r70nFk3B+UmnN35uMWV/0be5U+3XGNAcOEl6BQXf8vR/vO468e4lnXXTzYCIuB+hTRIs0lIQr2GNB/Y8LzeqMjcmN7IIIdBDJ+ofBxvoIZHnPErPqRAPjKBhPTLAcf9wT3Q2nqgZa5/TFATQEWboZ1ywPYeT6hQPRx0m1W7kGu83IvNIvqSz1WeW3oKvWZOsG7KlZBAF1B8jfhpU5PajE4/Y/qyrs/3nX/lHCllk5bw9EyAoyrRBq6kxWRMOHi1vg2sZtxyNzx+RNfEgCZNHb9cJZe8tYXkZNj+LMV/pcoqeDXtETGsdbfS1z71+gOoPWhbwTxOjkxbg/DtLDQM9n1Oja9f+kHSQ0xr5XCvFiB6pkif7GaY13pV9pzC2kZLdFDV2PLXG/J72d7u6E5NglU7Rto3dOleHHWfbTjyQ2D84ZLAwdBlPNzUk62vbAx7Pv24lFS2wyHxeBHOL6+JbLczEw997aznEgDx9uJmhNt+/ehhXhcLtorpdu1hEoXu+jkVst1IyO5gabTVYOk2g80YpMBw1WOCbhTszA3JsTYNdaRNkTZdIejJvjHTkq6H7agHrrbs6fHIFx0DnNLnPU50vfrrj7Y+bQPMWKXG2cr9vk90zlupzT0Xw6ZxNwBdROm3U96eQK8B9gvviRiuP/CaiYiDlESeY2RCKyU0AFrlylbH+p2eoKhR3K7Qty88cRpmTA2wgaeHyEsZCC44rMY9fVCTiavdrmbAlTsTgVzLa7dzFjhSfyphIzCHSfkDQ0AOGCb15UufqtRcXRwiJ/t77c+qWGjL/kcTH/BHUC3v0eALuoi7IqHP8sf5tuDUVr2f7F0qhWrlGA5xmjq1E5Pf+omoBxY+lVvGN8uiO4jkZFRFYfodALO+o35cz7lOhri4V/P0ZY0E1f+5xBApiyr/JaOyBwqKqW86dHlAkWBw/XJfZU4b1Wqn5PbUioToyjjgCOCIyVfHY5XupY9nJzq/cIF5t93g3QsOwR7BvPWWh5diPhurWyuFnJk+yIiQWJKX0hDpjOmLMjqz3aC0yfb0/WWDHYUx/RJD/ELbj6SzJBLHJQESkWFLA9J9wIQOU2mgi9IpKs2B7sUyqXyoJMo1lS1woH5r2JNHSkGlcyO/koD97NcrkfxfdthtvY7GSJtwK4QgkVNq9mUKq/tADtiLDL9XE18ha3ABGQS1Dkuow4JaWm+AwyJiCiHweamPgBU+6SW3v5a5BZ+qAWdkt/CJxlzTdOfjaoh4R/PZcmeUJbRGrpbLXBQ/YWVS+39+5B46eaCXbJOu/cDyLb/yoXzetFq885nNMjLd1I5IRXeNZ1Gw8//VKIijrhZXGYGExoQg6pcRo8BozOnQheZIuRqZC7UpbTSMnnWJy8qsJ3foP+D1BuZI/3b6ECTLbyX2KBfY/uFiwD61wsuUnfjbn7scv0KQ11ELU82T3VJqRwUoZXVAI02Wl60lS7LpJGe321QGBCZjrgIzWtAmM2GcGskrjOsbLjDi9J3qT0M9bHCOP1qDjF2bbUQNjZvBofdk6gK1wUbqwt2aVwuL3Yve8ujnt2GrBosS7NzHqYnpAT67mRd7LxTmotE7bxA6xS+g1+mFVoeasxAfJ6+sX0QKSoMX/Ks5MMqzQSjGwdtP5oXk+4dM/dWSmKwXi7xSd65tywa2wwyJNXFIZ5Ckj/1U02jBgod1HTRpAAuys0PSyZoDJHjvaQ55QY5HVD9PsBQFipj2UGPbS3LaQR8ImV28DU6HOZuko4doKgXaNU1JRkQfXhq7cmLKTVpqZNT+SeJQhT3DGc2+4sO+Ft0SpuHPi9VD5pQRU+/0JSgQMl4ezJWvhm6fJlrcUyQ9aBsszOakqg7SzqD0lwmRzbGIU26fF319Lq7AFVeYLY4Yb0zzcv2QzjKy51ZS7MsQlCT2hsGkdeHy++cdWJxy/LUf5TFcmWOuLyZujyYB3N8VMOHaCfRK4VTYCgGbd6qyXOIHpW3nXmB5Iqv38jc6sp+4jPfHWhL83GalnT4dak+tzR6WNJZBuwComBSaWv7gVfMA8Qumo4+SUdTlf8n+XBIUugvVoYNWSUutWdlwdv6kkJ9ZgNzyWjBCni1/3ojj3mbhpfL+7OVLDSMOKjftaSHq8o6NB+vDsqSXpS+F9IDIGm7b8WSwGtViDFIk4i9LNQFKPabwDcSr4Rp05ImIDT+NQzfbIrkuaX88gGWOSKmMVWhw1Yf3/xVV65+RKXBe0mwgBfxh5tgIta08W5TwzyioWMa6qlezdm3aAVOOF0EIbIHySepnkZQErY2JEoAiOxV4UvHQY61opKlDR9/baPbjgtmB+trUZII51ZV4hec5g8fdvU+itIiWZiZQt3DBmS+VEKiWHz23H+TIBjq94JakgWar5VnkAH2t4NEvbgHCa0OGkiYdHLcQAG3kHuKmd5pR5Tj2yqJokso2P5H5Xd/UImK5gwrrIg3S3UJbdF0jSutMlVjUozvaABGbKvKxTEMyySO2rjSsFy0M1V9//hTOfujlo3iHDEQNcti6f6HGRBCHew/km689KQpP59Ti/HuTU5YZhtixIERhX1M7tp/Bc/wUN+QAb3D5wCFyacf6Mrp8lvR75/Kxqm6L5yyjhVGJXzJr7njXQe0QiZjWGHY9kESAg1cJgi+fzA0tHGr/1bouqsILA66sJtoyQ4Wl/pW9BGZ+TwtO2ssKqp0NF0g/AMxMSyP+HI4GCymzwYkj6xNaRrcApZA/syE47OZf3jgIYZBLgX7TypnuPQZynRvz772BADpOR4PwKtN5ub4i0+mtyvxom0RFicHlYo+YXRhO87V3XdV2TJo7p8062X4I5PyDfqeAwMIfzN37Xhr2bz9UAreuvewTEybaYf9DZKVIviwH6aeUBQ+RRo1kDQ54iObLzFaBYDwGuq1H+gZxIxZB1aYQTsjOg/8N8CUxZ8LePaRymvMZzkLpns9hcY1iY9l2QTh6KJoUKbhe2WNjjmP13ug22dGPJOLqLE6yXfm82+EdUwyyZg4FXZjA3E3D4cyIbVeh/As90IHAJfppD5KWK8sBx2Geps/StB+sRqHGmVzeCMB/Y1GzJhozjiCuwfc4BTA521jmic95zRb14uPeWE+Xz6oj36hJnCf2/TVZR81sNIYStoKh4Lk/umYilVkgg7KqO0O+ij+gCktlz6fSflwfDc12NzYYCcuwJeFrKw6wn0x6/e+GKZKHR7L2ZjRNPtlh5ovulCnXVyxPRuwIUv6/C5oPMYREjZamfdloLlUN6mpxR5J2VL0YJdiPAgQGgChDXeMZn+cvjJU0MftIDqddsX4uNYNffI0zHMwjWzzM0tZ7a6h8d2OkElFNfDZsD/9G5jG6sKssjpE/kCMsZcHZdOOfj+hrACsID0LfYK6YF0qMAkcBdge8OIDlhusqYf2cBP04jDqWGmFfBx5d0E/ghMPM5+MKVu9GZNZeCheFjhWTv7LOYsQ9p3gwLLOz3BNKc9noF5JzDufvBPvEEyvsQAiNikgvtQQiUTiDBR3JFILc2aB7rz6k6zaVn4W+U3AfbMSNjBIMxXL0SfhRgZgSydWhfV94Cd6mOqAr307S45SH0xL4M8waVTbl5NIQnlYeZ5AeLbAHyOP3mqUWgtVmOTJeU2xdvVDe6O1Lt+gxykgyjlfq8wJYZj5VRp4Zhvp+bkx+Cyb2nmKZsRA9EJJxoq92zd6eQU+RtBWEEW+gxm7b5ebRJTRb2jZW8A5rKr4Cx4BvFUYKTVBBI8nculrKqVqNZet3RmbuDdZ1id7WYwFnAjO1L0YwDH3CnRUecEqXQ8OtXEGcTTDvagW9Tr6wJWfZULkRavr2ujYl/+EdZEhcsidf1cSTX55cDq5RYez2f6dUCyP88saHH5Rb5yrSTVL4X+OxsORU3m4YVM2AjhxcPz9rcCmvXNDbr4yKKSd3mf/hTVpyojT1hZelGPRnpmhv0VRCrYr7GZsan5nzN+YKGZjXHU9sKqW5a2c8MZxKqWsIZGuKhUpgijtn2rsRAmi5vBa+p8/2QQVSXCIgOwaStlF8dJE/fl+PrLGcsbZnm1YrAVrmHAL6XE3SVZeofglfp+62c4LVDLZyr0ceFXZgdC5drMFnRE6C/2khfyjxfsE9ujJcJTJRUF6T+ez8vFjY/JOLcaqxAUgNsVLyBAIpXueTwBMaGK+8PHwvCZk51tF5T3DmWP0za5FjX82QdVoumv12cLUTbjBVTrgjpSQl784ss/22nA/A96nFbEJ7D+iIlu4P55CfXfWdIpKH0Rmk7IYE9kdyRgB4LC9+nbXwTgfV3eocF6h5MIXEFXOyZdgrK5ZkcvhTKkXVc/xzgXh5GInC0AzziR8pRlsIQJ4oTGchWF5UOfLUImad74HSku4KFJlKeoWGoz0Ft1+Y/XUxYLK3837eS5Era11DGRgfdfaYwuGfX0rnU6FcwRzknXllqYg7AGpUixhhjhBmiCpA6aP6exnZYvBTi4KRxKcKkxZo/SDmsHvZOS8x6PX9MpmE9rMFvkFIJ/AYDG6WbPXw+QeSQ3WargCJ0v/dN6g+i0iwQrggg6hx0M+JvnhskhIANPVfnZonInc2aeXhMQf8X8rCpN/KCO6rGchuDtf/Wq8UdNkl8yy8PWK0rq8O/S4A6WReJBPBZQIldF1Qyn5wvsZ2JnTL8GyNVBjIY394eUkgCK9NZSSZjxdD8yyJoTnQ4oybIC8EYnPXujpYnSGoKfapnSAcESPJQoEPTRqeKwqgl1JZd7/Hkv9016CUAK+7fXArl1dgXjydJfKoOMcoQv58X/hPR7o8Nqt/uwNRStshnH/I05lo2IoBnci9SbnNFRN9es0ptzlylW886PqgGWnMr7O9TPMY2qyB+8EmTdfrXwZ6et3o+qNKWgm8wVwLLHLLaBgmfCHu1mR8Yz6XSCYxhprVMNGvaJWFPvbVsOnr6drbA7ZsRRFnc9UaJffDj1E/FUSIFwu+PaiOJ/u+aRV2FC9YKhL1e+vtTAhE1D3PjRvGVJz1to2EVfJL2gHUhwBgmNbU02cL86jUJe2GJVjh1Pnddvi1ph7xa8WzQOTXCiDunmESCaNPNXeLOdW7yW4Debh8JCCPsLjXSpZg2lJpHATNq29aUyWIHwdlCi8uf/a0wV7whmhb+pfG3z3u/kynbBajEiakM3wH6aPIPpm9KzulfX2yGvOQoQ82DViVzZfN0OUfr4LCKjM7UNGLJWdEHNJL8CCEaY7RBwNajY7xA04TKdyooqHQ9+fsKc7apxj11gZ25+r1eCJ4GT7QaJ+M+9zrwBU7GfgPt9NJ3p6qO2iAxLE87GEab+3sVIDRJ55VQJe0qkdPXAiaG9stmdsFMaIG1dBl66HutHklhO5PCWivGUw2ZJhDv5/2l3XBMZiqGmoISlN0WrtJe64pvS65CNqesE7uXzGfRzF460S4Hvm21MLR+gj27S2p3kHF9ZMyCYzcG4FybNOPC7dk76PuzCdtlkQCuyHntwZjB8ayUXgPzXqqPH06ljwTe+D7sofLyFxJNqOVzkoDhcawXRbokKkbype3egbTFrvPdP+UygZwmlTexRM+3b0JS03shSTNu9Qq6jLKDOnhJ8N9PMfdl0mMMGGF2JrV9svku3dhhJW4KM4tDDjEQ4YGOCRtB8s98RQm6QPK2Y2IIM30vhkOUfErrc3LvOtbl9Ox66BfJe5cEru8ROCAnCb8euz8DSoAnyXLihR9poqEWMknMHrylTDJLnbpgnzCXxs/cy/ALjxQJsBEHws+jXk4GphOkD9mITZ+1lD8G9jtdB4ns6XG+6bmzauTsiLqKG3Tvo9e4WEGAbNgGVwg3nRlopkWcj4zAgvx/Ho1fiFHbLeQGX8A+IFoixzKtjrY32xoJqsSkUMC1Hrd0B13kwX29BEabl45BWZ+IVwnkfuZzELS1SXDXCZB1nCOIpuzllhnch+iQCWX0Ldv6DeUiWfLXzqEQzNwlIJp8/USPR5KuZR2psKvRy8YJze5uMZqkzSEb4fQLqyE1XHy5xzvWgTtbleuzpTKpNeJlUTMlfnzq3K86syzH4pmb32aZNhthN7lerUtNQEH+osWR42Jjdc+slZVnm72FBZYOZD8dPNGf+aJ9j/VBdfzt3jVRIHlvjXmqCjD5EEnm7nRxcSb6zzenAEjT/jG8UN+fME1DJexUOTFbj/l3qPlZuj08vXD1/ubfoXkmUFU45ke/KEnGy062GiatGjvCvUVTctD1d0N2l143zozolPWYm/KoIV8bZspk/MQyXlwY0pbega2ec4k0mOnvR75lG4ImorI57kf0r6R969udQxpVy73Bfk8E0DUA+0KIYIr5/W8aXvwOsrcJ2SSXhjt3Py8glHII0dM1pkgpqXimg8hykUXbfWHjr+54j5+tvvh9CcicEZribZNTP6GPK4mefZzISXbiR6pl63AJovNj1OjTKxUoKPbigfHsCveRjVnY5WosBIygzk81pIlYXIMRKg5OrhN+QwIlbo6CzJBwjDoaIA3rAoAwi7IFK1lambl3iRQpPWPiuklYIo5F9su6nRTTqlRMz+el1UG49MqqMRKqPTG+UJDeqhxux2Z1RTsbh/ZDqFMqdyutp6ZwxkTYrLUg7P7Du4LIGQTZbtmXdhHotpPrPZO0P4Je7rx/LS9J/tPn6I+nf4OqmXvq24fT/mG/MbCWf717M4RITyXWB3pi0vkWWPCFVXMGia/4gV1/zAZfdPe0UQuqNEUs06zRJ/W4Ivwv70KyL60W3cUW61nwyZZQIZPoEOLrdlixffXWzSWpI9iecydYoGTFrZR8NUAr4g1XpATDT82LAqHT2NeBuOJNq9ViLub5orFeAoVAqTon+esBHRednnvFdro3mjmVQi0iY3aptrCoJtxNfjH63kc3hmfMJyweflDcKLZLqnsMaylfJFlUSt2FjNYpcW+HZ7RYy0xOSbpPk5JGIRCsK81TDRthDTbwhjO91jODl51lBGYebIAX7rkpFVKMR5V/b9mESdVE6Do69y/L2HW7wQoQKrBNCuSmrAU3/8wjTsobdUdPgSC/wFpG1FrHw3EIdoHVgQRSv5t0ZPc+YryskMm5a/NSG9LON6M13s87mohoDMyp/YrAIlyyyMHxny2OkMKpdqTSm94f+FvHNbgi4C+0pgaVaCkwUe9wJtfDjUsFMi0oU66Fq8y8YScUsHg0yxmJJ0cj4R6pLd7PmKXsvpPuAyNqXI9ZCg1vGIYlnR7IWaxlURKyfQGowbdr3gHcOAeJ5Zfb7tESm4twz4LJXECG13IzWQGdcWLOrXRpUVM5zcVadV2E8mJtlHbEl05IIMHn+7pAslm4CrGAlYrE6slswx0sUaHGi2FClk7xtskC2cCBbVtnc+fjreAAX5iU/vVq283dL/gJcDA8m+bW+rFIQYSl51uaBgWhzUXbl/eNUZz+eoMvPXjIwrpbBdY6eLtwdrIOUa1y+g71KqNZaITecnkgmmZBeI3MVk4QuXKgbgDc5cm9Lzr1yEeEv0DKjyZJyG3BjYF+WJR335+2XWLH9Y6Ki2uQmUayinrcjRzLEjTVV87+2QX5G2gOgeLK5WM5z1pvTE0aNmZOtwyV7WQzzzLEZ+7ju3HYFD0i0yXW+JIp+YoVXQbppqSUM/fcDv8b1COxYePmXSmrGxjRFjs694phEx7xnk/WtBI+VCS1TdR/O834kCLUri7P3PZ4aErNskPE6JGco2aPR3wnvJZsGqN0iC1qnwleroApQSpRur4et3oz7LAsv9D+/+Du00gBXfo/Z+bf1LFWev+m9WE+sjI63SBdST9zSRWFKEDzwiNn0oz/PCJ4Dc2LO8hsE43UqrHoetnffRwpEPffumryF0mT30+mslOs5zadpLCYGrSm2vrt0U17bY77l6yDczAAbGS+rGSYq8jEuJrSylQbhpWTS5CzeRhJU6bPy081NQP6jYIhZF+wfO0ekQFsCMyzb4FjT/NjNSa3RYbum5zn9DniCWiwokzewVWTZS5qJAbM3TBQGnvxuRyarvFQ73XQJFeia7bdWxXiJ8rXRxAIseWpTQNFgJWpGgycWyfMKnlUWG1NWUc4Iw9grfqQLjVAAdh0yzX1E5uXVTdZRSy4Z5sg0JS0RqagNmGZfaULeo6ILdfOxjkBqqI4BOjcFe4MDYXzYbf7FYyBHaS9rjv3v15ZJkiEvtQP0BK/EihPnNBuQqevCJGvBD/t6eZO82ze3/HmRQ9Zg8lByIHhZh1z7xfrblHFhgfJ3UuSKYNKlPkUUkQYSPg6gUamJ752bgfpT/RnuCf79qavFHvq7V+nN5flXNiNVKB5WGzK7sshFlBjsbB0pXxGkF3MAQ0DW5uzUgQeN3VWzq/rNXpG25oBHLOTAdmOcFS6jn6ijabQNfFulK62b0GJBE3ZpUmQ3Zo9/QJntsfJpCOo0zAiJDlmU7GpUympx0pTRB4KhL+jI4V7lbRnuTGMTkh7xYcPTcRVhmgRzsBlmT63JTcqeKTB7t9+l/Vy+FX1KBoutgHbTuiaPECWTaUATF4co1l0ohsQgkC/rREEQ/mdGXY2XHiOlaejE/p4YrUmZowdEgfKzPtNTI7Mfuw0re5gEYnd2oba/tGjHCwAXYewwaEkKrAXZnVaJyYCzpBXtuM7ytR2G+1KYXNyezufdUSh4YM8Qs6SgzRg+sefOvIS94n4ILXah9HNKUF4ktnArJrryFF0nCZr7eci93qEm6ssjuCA6fqYs6KFqZ5eLzGt7qoReybC81akr5nJRly4zYyNjALwA6Ngu0ekUPrt+oxJABIX4X9zgVS2nnHugvGqVguWIw+OxV1bhvNOawggquHl04p7NQ0/khIVSfyZuZC3jY7Bubevuzzo1oSJm+fk2IRn/dXxUiFBXOKJnAfNTLNwn983IuOO6i4p/Daz9ogV7nq0jvwMlfeyVfRilZKzYXFjhYs2qXqHii9tKik7lsFuSs+V1htOiAeO6OtDJARk8PjaBha2q0PeUerxvlR8t1ZCjUgvP36pTfjAY/ErfdJFieQEUXj5cQNVdV1xdapaIm8CXRkd1sVDNZiC83ThrKjGu1IQ6CBTWVuvGxKQV1j5k1UebJNoSXhREy4oFtC0wRdk1O/uxczgzyC0l0WJcc0vv2SbWC9yM5jytHSnEsjequRTfP6XaEoPBgCfZbxPLgkn2plR2TXrWkEAR3WuQCoyTgOcJUUrn09eWdp3vTxer32lpJrYkf8Ajo+xhaze+sidqMOvavwrL3d77VSeC/x6+axqp0wnZ6RFfE8QLoK3Dg6BWkiQe1mcx1xYQE5fiSeGcXz4GDCi/V/929JvbDltDOqYXgtRZxuGBe7MYBIZqSoxDr7K8F2mVilqiwafWL7Tj0dQgVV7MMuZRJvKLlR2MSx2lyTcTav6Fe0YO7WoRQrkYIAQSc8LMfhyDgT2mSUWd/jiaLgJrKF2nx5xfQbtXNHwc5SE3mMYa7yEHiuHsjy1J+PsY5hxVaQLGHl4Vv1LHyhx7dKBgNVEUXTVvZwM6DyGihgrH+pRPOdzDYDyhn/1FyZ/3byRVqjS9JuuwVUwFW4/cuZbdktASRmcT1aIbdp7iRLJ4qz0WKNLpoh2RSbkpXORBSjAz0xHVvyBeOAHUKRdPLxIOJnMbHKu2b0BogwnDe1S9Wl8Qq+N9BH30Z2hdG5WW7BK7dIEFzYFbUl5+/lt7B/wuECh91l5Ldj6Ouo/UosM3a852AboH91THl2VpZIolNGhdE3PcOIk8R3UYPMrxO70sGD1dJACMqaSx/BaU6PvtZFanrz4ryCQmGa4JwUW1lr+L+hGQ/6BO9sD0ApOTkmHK7Efg9OUr4pHyVA8gICHQCByJnJuuP0xGl2uXSrdSwVFbSm2qJo7iUYPRt1oeVrH/ki0ESEoRw4IoaRW73DAMMfhLQwUYMejJBhOhJH7vzNDu5BAlZlW/Y2nt3LU/Qoq8mF07O3nIXvbCRavcmu1sOHJQhZ0qJ0y+YTM7l4gosIalxH9K4FY+y0HWFu764zEVTqXGJpvExpdIIq7E5ayboPsRtN70Es3r9mHlboVFwEakJ095xBSVpO4XmcqlDBjcWT7KbZOsvuu0Wv8a0IEnwrsbXBzlsaiCESDuasOco9j5eiRztYWbfkyBLCh45hMP1NTPgAJk8kC2WsWuW/QWfa0z5ijQ+kTb0g04z6zkqPkAA1sjLaZRBK3VXUlI39kVl7O8H5qpbnEc1fekIB5MOJDd/cBMdYlv3vL3MfNWMA5oWfgAz7SZkVTQmp5nkbWa83rCs+MRmMf6Zvo1GnWAsucY0xJnqA9CToSwrq2C6ebs4B8rXbwMg9bbeNCeYhAP6qjcjFPv+49mluLeIEyZtBqvAEqStGuf/qVKaQCY6yD4YQYPYTQSiIJ5xoN8ITZEZHPf6PJtCFSTfrG+t9+PG3rG/QBMdMptikzbcEa497JSLwgVldybrmDkOsWDxXEZlpdk0VkwsZhQAQLTvZTiPCU/HJi4okUL3yjPhr80IwCakWsEeQ4FOfvyQm0VII5Z+AB2rk0KeJLAP1Ry+rIuHxb8r9AOb2dyYIeHk/8aRpylMoy9lra1Do7zGB6pg+qtglCsp9/5suRHqC9F5Jwf6PhM6RblkKdbrlIMk/OXPzA+ane1gVPNH+3Nt8Mph4rPRaDUS3dYd52AhLz9kj+1Q9FJvnJJWlFuL7oikuY1xxYOyWVtDJeKtnz0T3F1MxdwLwmrpzgW+TtouiM8/U5FX0AAaJzDFWTHetb1010R07qwq1ZMdBsIF1HYfK56WWTNYZkYKZjdZDETO8N+ORhEk+ZHIKtdmwn59GvoI2COwYPCeoprLzMkW0yjGDeHDFAmS6pGqp8yppE83SzZ8zVhPoV5ZZcrqh76T2AOT613xXxh4MPNRvCELNY/Pi3J0hsO7UoQrju8JQe05SSe5m+A0pWfiOiJhjk+HO+gK5FN+eicUDV1z5FrurHHXZlYqwBGl6C2yflKmsHsWEen8uuJvm92DeH4ltj3OKIKOq2/wXLXZ1112SPaaa40cDgCbRw9WPSb6hjjltyY8d0RL7/uShT/1K3N0dagRorTca6h3VqXKvQ3dEu8gHFJcHnP0XQ0kqlcVgwHmWBo8LMpwzmOiI0DFCeaXsUqjPwvBrJor8H1W8I/fbd+iPKJUUoi88oqmS8qlJhgjMPtvRFMoIx346zJt40VEIBMtrv1AT6xx6B37DJCCKA7xia/Xyss7raPD4a7jHVyMGrEd7PPVJDXfCXaijZG9m4jQpc+7c6jCpanbmNaj0eAacBjfI06KordDXMbHRk691Hgc15A89kQAiHHMsdWpe2iClTxUPe0u8xgUneCmrW8uf9r0OHdoTkZkx+3uDwPnyZq8M3JXxfGIgtEH87p/oBuXxEVZSNq/Hfup7JQjBfqP66hXwxDNEzLofOSiTMYzQda9BRslFjPT3pkZ5owAUoqWieKA5ZBoKSjwC9QP7aZxKX88dZt92ZUjPALfm3fjCnYnAnpuZpXFnl3ua/BuQ7E2EkvkwvYDbC/Gix1nBSMSmo/sy0G+G/yyTG0ZXAuWEA/FpoLEEzn2uD0FhJOSD7DeT9+yaTdRplnIKcFTU3kliW7WAzAKzdukuipFUl8qZ0KnrlLZmSYg2pa+z0PZT8xP2U6tAQkO7rpYFkLQg7pFiyigTyAxbphp7HOkp/7laUzViBggqPjRMEeBOaKG7vMD+vYrsOGvysBQMrE3q/JVWs/f5LsU/2D8gyX6lhHVkAxhvGp/V4Urb88We7CcbVNSCwpzkoXOI2Wyl3lRxMoMry4fmTkVx3C5ct2sU6xOFw6e4uOw+x2vLAmrS5wXFnbZlLzYqbeeUZWHduEAOlkiTJ89XtA4+ZvIY1hjJZOWVtcvw/qZOHy9uFHqT54phXtJBDMwA4HT9Ta+MBSWhOMWuJ7SU4UaazH8gj3VqmDrLvx9SoDEk24hCZaBuwcXk9bp/rjAZEZJylmwStpYVqMWtkOyPHg39RpHVhlhHStH7AHP3BUVk/4Kr1Q91rupKmAex/YQG8nkaFsoTCJIKYTMfyOQls8lPyyAjDVuX3Jh9d63PmqioIfgubrspkGQZWmzYXAUDpyMsgRlXM+oT+1x18kbHCl/yvkOYj+AWWllgAY1G1QGXzdlI7k8o/RuTugwhkkSy/pIglo5L2Sagz5UqJRJidzHz5bmZbrOW7UDxpY5oUSIOpYT+ATbnji1L+CDGOJmT3G4wjhtQalVtG5QG6pclOSZYsR4fDg5xA/AakTk45zUVXECzsEqwOmws9AsOU0oE1lJudsKH4EU37m6XfM8lDIYMXICe1/VrPO/X5be0VGe8ENXqgiwnoARU3sMGzOfqCHNoXBgjCEXIwzi+mCTvey3sD+qTajZ1jCXXCGRdUtrZPgA8nc2ByKAobJXAyyHYCoV3k2yjtCMy+IimjzsJ65By1d8lwxEhpaOmANc+XKwAaYp8U1GV4o9qX2/7CzpZsfhq/+nY6IKWxxsqLW0UOpvmWZFXMAS7O1WlvV8PDkJy4Nk498N+mjtQ1VjgmIvz50rz7DtA0jbSDEMesnoIuAMLhQn0qoyAm1QA8VlFCX6GFSa32V2SUlDHQ6x4z+bWc+pDqVsAPp+BaBqKDjJFwHust8zLOFZnRqYTknvL/ePWEsj1rNZuXSVz2PRRoRTq2UDSP7KXIeGXjnvOh7HseIwA6GbESo1b4ufhrIHWLDCXuratyVwBsYQwnvOTxg2lHLvAz0yCX/miU6onWrhvjxUngd5afgieGgcQ08BxhC0q9zHmnrjWY1wAG53ogQ8SUpY/i9rb5QOmYCZX7y5wWfYOAM3n8RcbU2pw4JLHkA6mjLe7DFICMmtdAbNGfNsJwifqIXO8bSYRZAj8T5jdFBZC5vk37T8VG9eUMa3YNfoXJrIzGHCf2T/3dLPKhnsJHb0u8R+RF2VzA3Om1IlgPLE8YuZgxBB6a0MG48zsqnXh0gnZ0q8tyLqeT1kCt7oyHzzIj4aiavJM/9ZLTtcH4/R6aqxMgW/Pn5Hz6COysUxGgAboZ+FB3wX3RtKKDIAFXkyxOAgk8PXUTjzno2GRf1FCg6HcSG5wJQD1REMNoHh0cuYM2KXYEGLPqaMTjDhwvfrfxy+qOYsbuCfgp89LAxbQeBbHMB8gqW4DFwPupZe6O2L0AY+9NMdgL/4OnzX5OkKVCjTwqrkq7khZbYzRDIgv6fLxm3MtMqnAIC19h02rwQqCb9mAMbkWzx+siRIdtimcnzDusIQB4hBOE3SYuGodLHokIqrOhmuEG0fugIKaIZFSlg7IcLwDf3tFNff/KijdFNkLTorfLSNVx1sjwM35xVpwOtuBcUx1mkL9dzYdzddWFoxpfMs/xJeZ69+sCjkxUMDgB0/QVswAJJ6R0bwH9mDlgyg88ZTq5/N8yJE/U+zsRnDz6NJ75uOH7jFWObKp0LzV6roK9NWR8TEjG3Fg1xD2SeX43k2rT9J+vnXSHc1lYiqQLF+vXdHIeOVTSQYmUAdpQuSRBoB4JYJSrkWga8uEQP0OOWr15AzQvOowoDkS3VIIxCA62i1zNyn4DZtX0R6Qv48Qg6+adzQB8FqlCiBALDO9O2U7x/WQskQvpMzY1XfbQ0IB6iFdLlIh4ibHQWDe8N8nMYJZ6KJYfPMwrYo+oP118fUJt4B/nNUsqmp7sLbLH6ziVH2iLgJhM1M298Ie8tVQf+8DALjTotyTlmTpri04C9bVkVinLlqdtA53BIEdqhnyrSIsx7gkQhjk1fdOkioYKCmmptRR2N2uRbpSq5m9nYPT5RzLBQx1z2Lgc7soKQcQDAuxuIhNPLkBrt6cRbXLi7NMJGGC1KgSLyN41tJPNoYG0j7ZIANCw6C94PA9P5hlHADFAtAPFXt64N8jkXJcIJStEOaFnAmbo+WugE2WgC08rO8W4tlwHPSRi/M01aQq18kW7VJWNMp9+GD7jUvsiro72CKBqtCbgoJ+6p1J9EiFUjwYR8ev9EenExc6dJmfwJlOv8SQcJivrbWcjZjGDqjD7uDjE7wqMqlp/ODu3pYSm94vRSIltsndSbpHHcov6ixCOg6x37TOI4iQekLzwD0v+0dT0xCoy7f7t72d6KIPR8auV0cU3TMLBmMCha2cO7haOCvAi11m+kKD+n1cGsNhFafwH2VTAubPqbTWyR9VLp9qlCwSzmAawZkOg0vCcJ5vncDVjKDI4hgVqgbNvhWKlPaEJf0hMjF6GNh7ADz1X/kNsygzZ+/7rXdIYutaczS0rctTj5o1xMiEJEICg2e7xs/olzhnIAcx0n4qLN57r38NxWr6TxAqW3+68vycXdBRAqeHezOkpHEgHFVQDcFsJRNYHptrN5VfQx3MfEOWoaobvZXBgHWsmjU6jUuFoXCWTSDMhjgo4Vt1P1JPWH3UNR8ptAADY5awnyWaCg7NHdZgqD3JAhSAaqKrUrl5IHzXI+igDUuq5UVhF51WtcXeQ6grZrmPy/vJIN6D0n5QodRhm0TP0ihd0vmfrwXdD/i3eis6v1SpgubwBQjVLNiHxK0qU5NEXOAA5nd/O1c+a7p9HirVja35dm1Ciy9slAiMQOlqIwi433RkHor1RE1984DsIwexrP374p+hIAGoRAjWzuARoAJtSDPw6ZQdwKHzHDdPLp/IX4KwLyttLE7ZMyOPiHoZANqSmTlIgxyPfTq3dsxZPFjkr70WSK4t5armSIbRT3qrvpEPmwGw9hypfU4u9oatIbCHXwMB9tV3HccN/xL/scIDme8qUCQEfaDaIPEIQy7xo1wcgFLOeV3yfbdk4mhoIFKOGMjJPeIcm45RgzWKAqVs8Ep3tGZjGUGIyJuNad/vjXZSljOgThy+j34wAe4AiM/i+nOy3puqVHvg9z7Bgd4FpwQHHFT5c+HMtBwK7vii/ZZevt/FXsJiPkv96jbVWU37mTo1Exxu1tpLQabjdiCUUKf73ZHKD7cATZ9fTjbXm74GuLYInn3Zynq6GLBxyhdDGEjD9zIIIWnFMIX0nZqD6py7EqgzQDwIjptWuj7zJOhbXltVBf89pZCn8orjKbB2/wCkLOAc2HrtWOO9bkiQMkjtjlNizu+rJ6ZgMyQaGxK6cfO/05miPwGZT8VY2xvxdTksFnlOioennsTGQ3ohlk88NOQ7xZyPYWuJSyt1cSSeCrMxd4FJ1B877ziGcYpiMsXydq0uOgXylIbTR/fO6HRPr/C4DhUK2g6S3GyLnMDPAw5G3CFfcLtINB2hFvhwin1QljM7MjJKbMe4SwXkhAPMokN6g2/AIzYH6WOFrDGksw0dcuy5t+orRl5XNhd60pDuQm2aBLxEANraKf6xyGiwhj/InrQCpnu/eNPNEOsJGVLymvRv93fezwU9MVMEiWvoHCZh5xXkQyU32tcFyaGDFMWbMTE2ppfc4kWLYBSbRKyXhxWgow3TmnfIwO50qL1IkE6shGUhPshW3MED1VnL7F8YvniIxPjpE36vGxqIPLugPpYoYUr0fCQWnja56Dp9E5c83hGw04DfZHQGnRHoyj13w3HZHN8l1aEjvFCtVeUsiPjdOYN6plpga6TeGxSBNmdxayrZmCW0kpWRX5yb9UTh4JI0E4lFVeuWF5/zmYBQ1WwaL6jV5oQq3BPJSRVa7BgX8coYkdTT6HG83Xmdb2VyjR12/a6UAhHUADhbQ6QVZwpxj8OMeHHIE/eXUb4T9mBCjMV5rPzQpGnHcZqWPrP25cYWVRsa4vzYFOz3flH5saqNpLV7iNlEYpOebnDKxkX7u2e69V0L98GBORKQuRHv0AUtVJMcT1fDV2rYxzd1D4qpzZ6rwayVntaTAlRjDp8V/gIDlrK36r4eFy+YLUszM43+vzpjrAxLVvPC1hU4k9v13rhyFup4iVxV4gKt4h3rO58F/f7zbFghJInhOOZ9AED8ddW0+7OrZzzRg7W4RfoIcPyhDgpUdGXiuMAoTPUYu5hhmukwMaLmfWUdB0uHx5XzflzcUDsX6W3gn2wZvuz7dRiloXyaHDqXutsv4/4uTGqtXvUGjczCBabQeMoHjWa8tTnzkf3N/Cax3GokG3BnyFLvfoy1oIJYaXPi4fuGZ+wy1ecuqFqjs13qQS/WgJ9VwMi2PTSAC+1VgGV/hxkAywKXk05PpL1m/Dr8ncX41ZHvTXR6bE8oYXKYEqaRHRkvUN2xrb1KyDBkk5rWaWkqk1v01C47r0qJCtIKjnuPrjTdq2diiZZ32seEfHpNyHYvKAqYfJEvQ8Rzhqp9Ui5g4TW/NyOyHTSyGzM/8gEUWQ1lFpHtIBRSdwYYQPEVrBaSdQR3of+8h6jNJJZ+AdzhSbWyXZRnoJdz7ISp1BH1erQzq6L65y/eLFUeWqLuGHTi7E41gFBYnUS+2CfP6UV4YlIHcDvuoZ+XglzJxYtBp+ouORdvZDSNi+LbEVcfI8T3c72BZn9BeoMO75yInoZuiYe/e8NJDdTDldDpayq5eMwYPSRiFGNJ8o6BeSZimJrFzNoAPejj6Du6YG25ZjVMWSdzZBWKjU/wXxT0z7htsQ1IH0cgOfmcp3kd3dzDkjIfR+p//d93Xnq3FcHZZldNACUMpzRwda3M5RgB5gfq8KqtePqStwywiBLMoclhkNfmGngqRgX8UVKX3yQ2KaVUT35F5+BFp8f+7oGGJKUP+CAQftygburN8bxAUEGaCDEbzh6Fdp/SuhvIt56TYWp1IWmjx7VD/2uwIIFLUSxlE7WaIqqjua+1WWIjyVw0GX6GP4kof3PNX9ssVBat3qyyMD1ZYUje27oShlfrVx85P394T7Kh6d37GObX/OHTNAV+JkrSDc4RzBDjoN/2k/OTt3ZsugchsPfIXX72Sd8YdjlGSWC4+h56IOabxtDuY9DJ8CyG4X9TUoyz/d932IhZNvlMxekRhBxEt1n64+Nnh7qZZ4PqP5bymapBSvQYaadvq7Sq4WhxW7uamwi5j6DNjHLPYjfEXc8DcAJV1K3lm7CTqYhXFCz2WQuyTp+kpyVgNerTfcQZHylzLzN2GCkPyetMVXFfLLKZbvba7Xz2WHQ3WXt7b5gV+mBcAFhQAC6XuQhSE02nBlExbDWvkB+OlHk/5gRmyR/aSlRCMnONBZ3ft5QyK6ujAY4Bt286pnGDlTs9dwly3aQHaS1a4CogiHdVR6YxjdTmw9etk9O3q2qpRc4ZHDUethYOKg6UOOoxmraGk5zn5uWq4ot/IHJs0MzibcJwG//csQ3SiaHoYIaEtAWN6nnrNeopZrsBblo6X4xPMX40ogzU/mOa4cr4KhDjVFIH5LPc9qzopm1Pt2JR5g48HkWDiMr5aDWCtz2LjdPcTkDQhR9Rdvrl6LW9FwC/H5eM2JFC/iS/PA48you9JaOaPR9ppv7jnvSDHM953TbINDj+0mcsCbfDmRy+wsNnFiI5IPgR+UgPiDL0uATRDs70q3c3yKO+z9WzNT1yOiSoxArxjvt40XepCD5RNbySZTAJAzqUx++3v9sFEtui5B78tpl2w+pccByOU9iISWegzcHuGLDa58/6KWEqWMkQog3u4VPOLoX3dRKkV+FmYvniNv7OU5VfLn+CkVOfgzhz/dFceirWcVi8S4UMXZY/ihuBjhRAYYhMUhjQy7QUJT9+snpErB/LOGBY5a1EhvD6mB2yltlyZrvnBuU6aHNIwOnzrx7TtvM+0r09gphJbdT+k1SkatpSIjEzbB1CdRHU72srkf7yAzRkWPvIOS/RQ68V8UYQ1drib5oGBQpXqOidDaMl0ic0pFwr1SkN/SMsJLqoMCV2PZnFOf2ywbSlThDYvz4Xy063V5sJaEFAF4tjJo4Fe+KfJoVg8xcBAQw8VagFQNK6c05m12gofZjMhij5qGK4id+PW6SqeoxGHsUZ/tiMeZqmXip9/E/++6bNJf2lH9so6muqv4dPm6L+/XarNWIMqrR7MVg+jm8C4D8sHAG6Xjd81HsPtpeRnX8ezW24WP7M/s8IDEkgX1pQqx6fLOBbIR7rKiy930RIJiPktTalKJi9rBchn99WVa7AkyyhPIQIuyMxKOJ9pmH4B9AN0NDSrRmr4+JSnAixXX1Tz60RBcWTvD1sucy0Q/dQSFbAYrkT0vJ599zNRs911+Xv9fQp/KRbuALvD/H4e0L9KZ0nYGus0qhPcS2AUI27ikpxc/2vkV3ZU+b3N2jdKbdAv3TxuNrcEnDDJANN5n/7t4ctA5M8U6yqR4cp5Cs7b8baw4K3r1yVM074AQsSdeaNzA2m20vPn+I9J1kaeT4cABt8oWULWkuSZJekr1Ac1PnT5C86KjnuA98Jr/7qbNJiPxrAjyzq0rTFOZUV7YEVZt/9AyJazLwa5eNrAASZWlY8iNyPjKTZIz0MNqnOPwGbcxhXQDYRHB5i2oKpYHyu9o5nZhYmf5n/yn+MgUxc2lJIMWke3j7cp4PpljqW51Nbi8IiZXfLSG94MVWOB9dydmbFBqtPwncnIfxjOBzsvjWUGb2sMZxmR0dKHBnOXx1kL0YvPm54HCB+s7fWfzdXxwExQ3sQhHvxUq1lQR9qb9D67XV4taFXNLyNc9JDMHz1rO2LbjvtNDxbI4wx55ZulsyQfB42uZ37UbvqvKpu9lJRZI/NjIG31Y7nWwR1kqM8BEObvri/pgMstlalsWMTKpmF5/vGJ53NwVNv0EYQAXUFDEaQ+Jpdydmnlq/nXrXGwmWNeKY+FXcU76rENdoi0cDISl/i4uVniDPjs2VJc7xMp0aA/Z4UyU2DK0+GiRP+8/eTfJMolIpHEF8t8CxFDGuzBmsrLTz2hgjMLk9/xGaIZOIY1W3ZsB93vpTBP/yqRvNSucuT7Rs0XfynTdPiN9zKakJymPGNxnO3B1LNWtRKJ36UQEnVqsKD9IHorYtwKkIYDnnYDA6xA3uxS6By2Aj+i9S9Pg5SCNOAUH8naJrh2yD/8OKpuROCbQ28M8YhDPYzhuZ939/73RaGalqsmv7Leecj9IC8tpkJnYmGe7g2QL3Q+kNUAqNCfhGZXbS0ZAjwBpxoIhyQkf4V6GNmPNEbDEF+Dgx1GAUwRrHzUjJL2ltFdg3te4On9XOxUauMTS25Oo5D0C5vmwaxwW/1IqhZ3X67/nF1fpCHP3bVCiKlC00I+qhtd0JlZ660X7w/OrAO+c2Fn3ClXU+UWNiLnSpqjbSRAIKuBLTQnCKNKvKwJSN6W03mfpt0wNgsxhJ5zeSZb3Wf2xI32PV9kH/WaEwGGHcuraJFFStlvGxW/DDxS1jKYfJor4cBaZjQi6gSWekAN3IbeNjktdqVbjqvTAFFWYZhgODmj3hb4jDZV6E4T+/B+q0CuwbIwmRygWUJZNmRwWvRV8BG6IXeZCBCpK9ypd64P+3B19iJHkBBBh10sNj+VtIk9KY1VHuMrcHtG/85EH9wmLRBJuinV/6xrTTrIWegAuHmB4uIY5RMRR1/ztGdjiyIFQQeI5prZu8UkWHnFnxPfKCSyWeApu4ahMalZ1mgSu8ksDP5sPO1b4EHtqBhTcNPzvWekB3T6aCnaLBc7R9onmXG/dSS/JhKkYQcmsK7Er4jHlTOR/SKRllNCB7UZExbmZ+z5BcspHlBAbC0IyAlTTrYSXthWJdiZNmXcoFVG10zoBYFXjbeikoH8/najDEiW9GUwjQ/KmRA7YxcTBF020mWxhzOw2AY95ifXn0OmAuCKhhbykHslXSBBogc0WdLKfPojtb8Um4ImHpW84WvV3feT8iFR9Q5vFTFbLE0icCyfmtcw4/Ho1OjIueHZoDr2Jx7/hr1/ff8uX8NVJ/AdkAcZvzFRiHwN5ADsnJ/UaPZAx2RHYMu0G8QyqNpnUxXU/MIzWhSgEYdPExyD5yaTqJD0hjl094Ds+PvTr/O7/hRAb3g63KywvVrsXfAOknCfwn9coIIXm5daHgLbFjgiZIPYwSDCZkPliH0zcKdPfKlY88XO4y+H41UIvnDbe6z+3BwWkhftGQAW0WDWbhm7ugeiWZzRXv6WDNVfQq9CMxj2l5d8odGupRoNPA6KnbAbsDbkTrOShPfzHLuCmX1FbSyO/waYqmVXopT2qm46LmyDlu/1nD159EkJadjvYdhjCS2sIwioghigf1NtiUl5S3b9fyj55c5N+rOqb+dEJhYADYOgihfvgSVo6RsGOYGy3jAnUWe3f5WTDYiaDFDfBwyPrGUSeQhiw8wKl6LzOM1xoXcwQuCQ4z9gDIV3EMkDmQnjhaXegP/MFmtErN99wGNUEzbxBg+Zv47FVjZ8b9O+lyrQhq+zBC2pUJDJMK/6JnxRYm33L7o3OF3KZpRV9qZt5MdRdkXNnqwaSWghIjHBDkQPjjzbQv+p8STJpIwgAWgUlPl4E6wFjsTx5cchxr4MZmFd2O8EREEVwmtOPsEzOVF/JfLv0RLk734f27+HeIWwTpnyhYflsKTYYUmfkJnVaK4aMtgvJZ46/pL2/hkaQmsm6C8vAHZ80276uNqZrJTVGwVMVA/OdaQgkSLI+jbxyPB1F95NfYJ5QlE8YRl7PLW+Th0E9lIGf+IRb02V3EIPQEstLmzXGxwtDYHLfhLeL8cIa7epoHmLhKC4r5UmITET8AvWy1tXuWEcurnAdwWuowhN0DBbnNSd4ozqm7WLBj30P+AEuEPAgSrnJva9pyIAWttpX1XcnSTWmAW90v5400iwsFXSCqM8NvYWiX0NAnN+UWSVul0ZNEDjqY6DXrIiUMeeJ3Ln5lEaU/aJtXyZVs1eIP0cNVIO++pogBHwEbdMgjAo8zNIL3eovvyEtxtM1nD+PrZt6YrIBmO5R+KBW5RKx4Ng5K2Bw5dL+bLtmrU0fN7lIsg9bsd4iLwWB0VLBjYzQepWpJjy1Y9QxTr1adqh2FMbw0bfSujNhraIFCL7bb+7N4HpyUriEpW6zWObCD/lQw7xBPvOGW5zvU9mSpx38AQyxF2L+fJSlXLKVJc9OPXsIj+B0J5zFCmz7CfodvsdONSfDzRS/pjjfAf2VGBt9gDmGQiSHn3AkZIocappNn0kOhRtkQP4WlUCxwXqycCEnNQeoOPv1VNd194PwpZ/dPdgIeXD60iFX53Lbme9KS4jFaaOhjRMzDPRwAkHcK+RTR6CtTs6jcvIVlL+GHA7JNbPsAtt9V8Jk+MOCAQbe5/hgrClLDD7NLg4FbwwT+NsXqNI/HsbPxtFdxr09AfvJHX0E99WPQ5h+It4zczf3gi92upcnUC+GmBKeZb0E1xztd5jwxKEHt7gooURNVkYoBa/9qdiONK6qa6QWCchZk/Om7E6yrrMn7pI0U3M0zCjuZKeKE7p5jpjijrY/kTNpwekeyGGq1g6l+xLJSI46FJVfym82unxTYrnZ+UA4SbrMvZBO+QMbSh2Wc6UJimVPyPb4KZJxTAdxF/6LM+Bz1aDEY+6bH/icpmooIPkgPvo/01Y8KvKy0YKivEiN4tarLvkQp8DP5gnYEBIEWrBP9KBVRAHZnzCq9Xz5ogUfeDS4BUh5Vhvb/fSdvQSNEs+A3cBIH1SaDb1VxXnFbkK/NnOUpgXTPKcWUN+99MKfbDTLd6xnQplVqp/GNYCSakrlus8tUBo+NJ9MvOa4DwjyPIJVeQJ158/1dhdukRS51l5/WHfOhivY+UAok6XHhjsMtrhBvrSbYRSAENAvBdIPazwKC1r99Xbq9AnRg/WgyLtni3mhIml558BNsPyh/470BlbnuSG9n5wPCjQHXrphPOgEyz2hV2B9dZxiWL31P85pSJIPTLDj+SsD0nrQ7QhkV/y/OHd4Lg3Zz5QwQwiZ18666/Z9tGJJFwHF5A10RLs50kBxAgUWlBdFqfexdk5ztgJQWJLACZ1Eqch+wwKpLkg9Te7CMLi8lzP93Io+N1BZjOYR1y6ChSubSDfxzD6EgzehL6tv4DogQaX8bLTpiva/SnjTdVFJYn/ypVuhi1LwKP6tBV4UUOAO8MA4AJBdWjoYcpWqUgPKjqCPRCp1jYU96F4UFTVaKmGuEZzl9E63aWMZN7Vz8Jfeglpo4kX7iRezhyMm+zFD0ksjoM3OujZF8SOfjpIwi9ANLvGjPsKCs6Pvx9/92+BrZt7uizXbtU72miIgjFMJ7TdIVVnDN2tYHXCSUmaBVEliFSZjWc/H0/AwFX9Cbp4t5PVOrZUpVT4XsYDokM04jv+wQ3l5AuQBAyEV5k7Xnme8mUns3vEY+kQmoHjBPgBZD8HF+3W3lllW/riqSUFYFF+WMGtwp5kujjyMUhfURm2dQwJTKcBfIYp9kjvAYRhi0V0DaIyPGkGlFP8wuk2W5XWcwKfCxIUFBv4CEEuFx4d0x+t3n9BlBRGywb8sECCccaYHQAz3VX+Fnej1fXMWw1V2XVmwQZmAD2YhjkTDVOOk9oKThlzNfYGy9+3BgqCWqE4N/q6WtgirYAHWt+s8/EMJA26lsOWFaM3XP0EC8fICYkD7WC5AY0lcZTUw5InkNeb76K9XvsUZ0WjE1ZS7DPZNVjOJpVLBo8v0eaAlyU+L3g3GiKrykz/uG97VMO5quQ5tQQvyoH67hkZMsjUNQJN/ZYooKD+RxCcLd6wNcUoLn0PgDR0UWZ/4ehoB92V76y3MkgQnQ0N/00Mjq5fZogPHgriAnVzFvtyrOrd7/0hE7PZSJihjIBdtamnU7YHwh7I9daAWCdYCoGwPtQu9W1vq+uohzQrRgeIiHtxUaEk+s3tXZftDvhBWMTNengRtZdrk5ioBB9NYCtQjRsnQhkxGsFGAreSrb/AaOmuIrb5ufrY+kVe5vbq2MAfS/88792u+JNTvxSIX/wTLLtzrKbFbSveJKmx6VzahQFRIZiMCQqN37xjhB8lT96kPermVfUP8mA73uSzLLHjncO6Rx7Ff1H/r8Pkg0ssgRj38KYzmJFC2mRm4h/ySIRRdV9KtKcdeh0ZflLEkLHJk1mUGEcuj5rTDHTKFq7vvco/IJRc1PiKnA1p5DyainqGuupStg6JTF4bjXJi0L6cIGEqFBBHjFDpfHqttlf22vw2MU8EQLNgjbL3DjNnjMWNcQH0IF04FxWAQCyPxRbpmlMRJc0wh8dytyg2Lajtb/UAwOL1wjp58Bw0KV3vxHYfDUvZW1ifBh8hj7rp9lPyl6O7EpVtegdvvk4CHXdAHCAqd1r6YikZVxUZRQvkAkqCOFmBsxsuba6De232HmOW/hPdszV5FhbGHq54Bx2/tkb19h06MU8J9z4hXGFOrUXF2JnqJJdkw7AojvC9+m51l6Xu25gZr0Hnu6f5FxJMLZCK4FgcdQo8qScIL5mSDrlnEScJ9+XEHnm5TNB6dffGyxDVxFFO8cTppVm1oNzeq004nseTrOewJKuBUqHdIzIZJZLeaLTKJm6VXUB7Qv1KUEaBmxVL/ln36y4rpNCNDXzIiX+01DR2SChr8+Yr+EtxbnZa0QV9try3SPQkHTNst6ThY34XN8deMTQNIXs0pnuHaD0KQoBa/xVH1TnX7sX3AoBcjJ6rKkAVpdOiF8uKXH2OIlD2Xj3RmT2kcsmsPzZZrgcwE7ukmPCYSBRhhkdPlZhHRWb9u3Oya4ZXD0AMwzEfyBDqn6D9aEkxsBT2eBGyxGVsM+wdOH1XMLMe6fP0jGFN/U98+GLGlm6PNeD4uO21sWfvJ93uQRbhDFOhM7v70rHWBXUuj3M+BKTA/IxUCLxVCSoAE7eHB769/L0j9AQ15DdVzSnhdBuMGT8JXrh79zZpdodRGZagfoTrAO676Ed8BKpIedJP6DG4j5Y/omrIvXDyHRijaBq5KKiF5600nEeXLpQz+4uIS89YyHZ83tlQvvifH9NHar24ZhuzHf4uXUIMhccHcCzJvY3JOCJmCT29rBXGnQez9RLI7SNeyyG8iG5J8UnmIe/t2LPTNJSW8vVcZZHnfTYsNqO0/f/lj7wEIzrAA/q2YnZxcAL9tWaVIOXQb4y35d9bcNbuR42h9KK2pWhU/lI+HOg5MWC8CTwhsO9rrBcO5/Bf2vLvjbtYLLWjgyPW93gGY4h7H2gk5eo8yz1enhrLhOICLKENgIUTRpig6e8Wk9RG4eXiTDpLWQFhk1Wzy7ljazRPIq2/z61ytDy8eukqFskdMlj3u0ArI9JW/eO6u2fFCE8mo5iIA/oXRWecElDW/U9Dg67S76lEBAcCpMwD76GJZUMZHzBmYrYx8JFeAKfdWBu2LIkStuYrQ6Wlw1Tk+XOQqeV6MB0JNTOLULXEHFhHJmUpCrH58jam8MvHbdRixQGjCIWNv9jXXeOQAsc4yHkexLLq31BoJhYnhiN6Cztn2ovVEUio0wRfEvDvm7IREQV2QoDQf36E2/l01S4pBdeshnv2XTiYdKYH8wNQppNuJjAhfHpa+xpDNRsQGUh1rXVGioaLOA8HsrTfMtPJ9pymlA64p3ETeupdbX8ET3dH1m98eUEpD7YpGZajIxnsnQs0qztcEjWlFpJdHGRHs/qsLq3f6FFZCDndpfzIqaLVhHxn5TigbI6Rk6QHWfxXUSshbdy4NDgzd+bGJ5M2v1gLyLfadDMogRMNmkiEKLvKCiBnbr7ivls1de0JkSCmhqKmScXe6eERx9By1vSCdJzy7nljgXI8IhTtuC0mGderg/nXNGyNDry1tYdl0PC8UUYQTjf5BEbIhe7QOukBbni0Lm7h7FAGJzT9qxzNsXXBg2wHUDCQC/+9rRFhk2H1w39LzG6jZRBd4Mzr2y5xFdqMbcYdfA34yrOaY0f4qo+1SDccsJpqGfwcwEa1h0dD/4R+7kBOUH9P/1H4L4xKjWZ3thKtlr9yMjZqq1ldw06ha/Yop/u0xA4Xbd0cBu4NwoRRHGb+7I+I3mnTA5Y3ZgagWFmeK3laJHG7inc/anjx9PdUjF3JWRjMasGoFEOFsPHu34WfjOCiQgC4nd8k4zN18vHjTz7gUZjlUMiKf41jZuMYr/ygJTRX7nVMQdHCO5R6zjBoWhIHxGN4Vc/zztWfY4nLuR5ivTymKIxj7h280fsRsj992l+GwDps4AgH6odBRsPq/Xhs9p1QCchDC6Qr37eq6GLqAx0TjREMPG8O9xGEdG212evUG+PJHFh/9Y6LOWqfoJR7YI6Bn/ZKGU8lqtiw2qAxuB8KIlzlw3BvwjLnICAK5LKTASz0c2Y6LDcw2G1K3KewtnJdrOdE0FpGhOYN3WuQvD21ssojQ3WK5m258UybRwin+QeQDjsPzhrf2++xyutR6xDoHIOsI/6RpgRKHxTySiyRuOuPa4VTeIx9z0sjsRkWN7TMw1++d2VJ6EYk/CFqY1BNaS5LU/EdSyVgqC5FC7pQAuVj5c4DNXoCgMUW2GJh0d3ruvbcYE2r5es66aIkL+8CRH54SD/1uU9MUTBis0ZWpN7WF1Ng9de/otUiBRHtLaGyBoU/C9p73q7YBuSxmcr7fH+Syh7z9GREgylQr567eSNvqNczZv/DZy00JYRCTp7DE72pOkUTLYASAsa8dZ1JqxwoYW2PVclcRvW5j+R+nb0VhSOwlTvIqw6dy9LLcvSIbItTLxY0GT+7HGPuMw4jD+vhz2tDY346c6+kmiakQYqOIu6y41M8cGZnTUR+UJ+t+uh78kecb9NCa+qpBfNnTThQ3vplkZ9CJSbdbFtOyv2ZgVnLHavuimRCnzL0+bnY4agmhOP8LQo8Zt6SgzF+moq4vMxcGQW3ArD6ru/TcMO1qZIXVHQKNHlM8mrHguv7/dqruHObNKz7+z3Cq+7er1xMUexlU5tzktm6/H/JkCTCULVRtKNG8ZKTMFQb5FXWIkVyKOdFxCdHoTw9PD0qJudKjfnmwYU+FGE+ZzGobF2wY5ngNmxJWhcqge0P/7OWdLg+xH5sRbg1/OPa3xLH05f5SsaxaC10vBpphlEf7UZDlDYZ9UAS7/dYxEyRCDI8cB5TKMbGSj0JeqVZC87hNvSFBvoaiZPdzkl+dDaFg/BJeBx06ddE2Cfh/KB4aZ2eFARjgqp7oJEpPoVkZto68jo4L45vZapT7sC+spy7VZwETY1cJ5ZCk/34zMQO2ZKrwrWlr8KXxXYGHMXOVs/LCrBXFCvFbUtJe66xLLUfPkOGfmaEmCpe/wJmPVbxUPlVR3PNVDBJnYBHwKi40i6/6bOs1/3jDBaP4OLx89itJn7Y+mrl6PWs4CVDp0rMRJboHt8Sx56hB4wzOH5GH9AnyzRZ33qC7F+17G/DeThu99fuWnI3718cUqkE/xyOekm9iyxfc1LDpRvs1tLgJ/dYlp0zenJx2jczoP1nLBfACzP+dtidYpiXO9QqTHtJpUpVhbXhLQPI5dWvGTa9K0JPsh2tpzzaitqHY9K6j43PKPmfmnxBESl19Unrj3LyhiS6+25Zjeiic+Np8vwVLPsTYQI92A8GyFdMqDQsaPVahZRB7/dfCJBXa9Pnr2mexzmytKIkXWYqD4v5ZIljuvWV3fyzunHrGjR/CHsiHtAcU/3kM+BaglQUTZ6w2rMzObXi6oT7WuL3fb2etw89EEmhCQeQqqfM0Y1xB//YZSbhGgsLGx2Z0RvCq5SY1FVgMGlQt08aSQXnvkul6V34SGZ5Ej+YJpsLdZ02dTvl6Xl9kNKBVVLdbN+LFWS1FIpbtDDdbveriGsIARSjTQMP2B/mYRzM52FWE+GDxf/IW6LT+1Hy4E1l3wHK+nIWszZVSqy5F/LYj+HfSpEOtdwB8r4HVx5vwZE+hthtxWMW7FaO81PMqQb7HzWBZLzdzG8Zat9SsFHD1a2lxarbCkwqRmZHwfTVpk4k2CZ2kDrRJggGAZi5gKNilAP6n8ll71GWGpWK8cVkjKp4jyz6DAt6vZFsnu0oS58c0mPhDqfXVjnHJTtRiIc0dVMTxSUMmeh1pNeffLtjQz98sHjxahbpZ3093VF0i07qIgFFPv4qPh6AiiuzF5jW+JSZh1W2I6rV60Ph425vRipx38hVNCGdrOw9CUHjVIi0/xYwKXZCJoO6wg9jTpWgKiDwsrsIE4rxHelZfMtJkP7sRRCBgdzeco7urBuhWZMB6yfZ9ZMzeJF3L0P55kXx0kCyN4yEVhivnQKkhzSXahYye1jlH3l3Ic4I2r/rDYQTdJpdt9T2SsSHL9/I1Lmnc2JCVuqGvFvmIsOn2AzCNHe4xT48+lpLbBq9qvhEHD2cP0+tABvmJG+QCjUbMH5aG4M8heilHSxz3Q9pT9JH8Wx4HEnhfoFrmUGYGdubytz/5AmVwMdr7TKH+nvuzcyp/Q0VPyAEYSugMLX0hExx3jd6uvH4TlhveIoaYswUX7J4OhGfyDIe4snsgSeehjGI9D52F+Ri9OPE/S5djQWhaY19cF3zaW5Cl+QXp27H1rWBi7TehApiudk7PJi7hSjDabkbxUdFHdfoRSCJM9v+ldO5n2ruZPjUDDL/IJ1DKZbbmrL1oOIF5CXruMUaeIzA3YCMCkABCZ1/3fDt2QDQ6G3EIQ2xciS6RN7MErRJRViHNWRRySNCmWJTRMQWnKj+mg0Aeix/ENhlw4tMZfr6/nnoaB8wOTRlxgNTMHwrnX0IjBoH/mpdi2DH0l3nXghaCuME7J4vL1pcy0ncuS2A3WXYyml2ZwtIdBUHomMTcr/ErCGJH4drKCd4SY5nlWl6hwJnMSs0fk5UXw4lZGZ/2zvCssuiJcBdSE5aLd7fl1uEaJ1kmoVwCB2hRQXVq6EQeWAP45Cjohg1tf3NUFVXTxqwritFM9XrEFkP7RpXds8nSEstdsWyOdO+IPfckV5EEYmaYlqFi0Pn5J/v0AKzYUYqaA5UkryeSwcvY8luLksINJpQnApFtt2TBcwhh/IxRX7hmK3L/gFhzoyE0EiaudbAuzAhZygdbFqGctT2U1Q4WysTMjUmPZq6AvqDIDMYy3ju5TQg5S//a2dtyJFfkFq6q4mFZjArEsgUPlEZcv8zkKooNwNtdJ5BvWWLVLiagPBIaFVz7Z1YrLZBoX9uD5zR8UHZLR8IZeo7g62+qql3he04V4opQOHb5z9mGY3UmL1/YLfs5BRkg5eyHhoj38WyEcnVZBtB1D0A11/TqV/CjbEFDE/6bp/Y7EEWgaHUJB59rWMj/BHfzW0gfoTyaku+/223MpPRDryTWvjLx6AZ8YqmGhbplGv201FWYNslhQvxG4JHmbMyWlCJu3gZla1Gu5ELiH/c7+e4WXclPjyeLT/xZJDgTkFuZZOR9XjhzLRdpkTUZb8Q7wVU99NVE6f60I4cXi7/xiRe4UIYNJpdsX9W7dRVMifdo4PHXCaYrjOgh96DPehbXuItiubQGRlHuL9hezhkcCv2LHBfpBdqBacVXynVuhg5UeHO/Ttm13YdcszABRwqsZY3bEBhpzuDsPxvJPHUnpP4gcta92vMB2DjHIT+++po5g6XR3lgd/s/VWEVr1jyXMD9dXj3wJQ1qnSCp+Q7ByswA0y4VhdO0HBoKlB0pE8cqEgJuszajD/MApLic3jUmu0XlHFSb01eqKRl57o/QTWkNtwXUbg3rETTwnbihJlg8oOzQPkgXE9VicOQN5Nexx+SmFqEMHCc6CXdmEyIL8VoUTvWhIlvtYHIy/bAAt35ytNEOh9AVBZziezLWMK7bHeL42IgZOJ3oZJYI2yHz33JEAT/ucvqR+CRL5vvnOjit9x0fW50bU6y9PufeCW7Haka1YA9pTSx4iK7Hs/RrcvEA6SoFTa2H874Z0WdXprn/ZxVEEGnqZpmuNMl9vMT+Ya3CLQPBogXl4GqMxfDUFtgFLc3twnooB0cRguEz6M3wrVrJo2Z+SVABZrWBs63KbTJUIXQS34jLBv/ML1kbyZLRMshZMMDWW2shPg9xYn/D5vkb3i8hKnjB2xwDlbWQoHnOn6CExsvhZ4rA3/Uuktbj7WRjfR29nB/DJZeJ+sMMJwPjJNU2p34ZKhkCf/wukowZeCIYUwfviPjNAulzkUp8rJ/uwwtcsr4MFmEFZRarTTPsYVFCCQ4wMD5ge85QdgeSBXSCQe5r8iWdvtwKmXsh8g4ED8u7fi0yw5beNkYb/yuf6eIvv+OVOrieLho3fHvz43QGLAB81H5WlgdBalQc+Itk2EZyZD4POc1+IaTZmB3R2Inkw9XeAXWENgh+oin0EFb9/WhlEg43mVVKbXOyS0Tl4f0FUjl2kyLLlIdq/9AG3LI3CWgrSxoWgHxZKZ/YCoExdkwBDftAOL+OSOGr+KxFPy23gLQil8OjQpt/KcrowZlglH6WCcl+wqL5rRGg0emXWifI35+HaKT/+G/NSFIpEW0pkMNH9PPTzfSvCj1AjB/EesGmFCLtd1U2qiCyLIEJNEScc2xqaT8TAFKMquZsP1JhTrML9IXWyOHXMvtrYdmVLw+B0R/qcc+9k2BGMzKCXMM/ut3BZAILWoyR5vIOFrylWEAWvZNebsc7LVXHt4ANoL1UkbEuBy+eS34ZxrMZClEMsSDJ3lY9PRXwTDWYefaYod+GnJOd0DXXbZNL7SfN+3ah19/RlCnHHQQ9DTxTS+biCt5NCCO42371sUZAqjAkUuUYqgbLPWFkhSYBOpLbewNz2JHGcIc5LyGIVbVK/14vB/xY0tpRMO6/SeCWqrBa4HamTZc7i3c8koV4ZlsqjkJ51zPYziZ7GUZMXmAaGl4mE5ejaLeDD1479PNj55rJwVoabApBxOgkRR5YvWaQtCys81PKE0urn96O/sIGiWXqiQDvmtJuqX/hBK/tVzzdvx8zCoZWSqG3KMWHGPfWzHNk+uZ5ZmeVhI/5SJBMEv1QHbKwHxHKYZi0kAjVFL6Xl1p7yzaMekvERUWyhYMJNSI3c/kdb4QCIk7bCHSd65tvR1YMQumAmpVVhNkhugKu+pE5Kyudst0hv/D+cNjXY8scDXodB4cN3aFBFjYU25fRSWLOVFIcm1E+j5AIcsL4R5mpyEauWwZkcww/36Pz8XAVdLQGqFZTPz7yUxKQJFHdN9Q4glrX+VnBB1Mj888OThoaVWBB6+/99AHaEeJ4bnWDqKGeCFUmxEAgv7QDhVtrFes39FHkPhnzcv6ZnI1Ojc9ldTMso3JC0ub1y3FlQ6Fu3IYU/cU8n78AONylDOKpXlSfExQzshosldg6Sm4blksU+UoXl+G2L2h4c3sLI8N4/LZyM/5IWIOTBLWud9Qjg0rIiq11GgCHMOR07heO8F/06HgU48zOoInkzOQWUHvdVk3sT9lDg8/ZKniyEh0VB0eJWJGrMiSR5y9VrWbBl98gsV06bvBcKvvfWRQS+8P3pFxNhv+sv3KVkxsb0vvBaEn5IY4xEyoI7qvwhIjpm6TGl8Rnwl4rWhAYKDd6R112pI/lism8GLO+tj7CWcNXIfSHcsdyYc+526ZV532c24o8kJb2/qn05LiUVkpcO7fVjT1BbqdtOw5fQsCOb8YYVgktpbjka9NzbZrXmu+4uR0l31MVzuKq58vptJaiEp/VIqiIaLCXgH4HR4lbRM8IKXqtn4TR1eCguSbp4ADA0AiLxEH8fQhbwhdLNVDhCR16VoBrwbmdctI06voew5JsYOOrX2DZyCE9jnf+ZjlW7r49sIywhA1yuU7n/VVpOMZ1zudA1OOxD82GnHfYd+kxokt+1uhn9HC60kZmaueOfaFBGnTqR7QdBOYE7ReDOdup6wNXos/nv2tuq2DlkR7X1UcTdUUSaH0MfgNEMithaNFDPdbjnfGjyCKGjait/m87+erYvbtviyLQ71jwlhU73mdpXVqfeUNWIcgaqYYc1GnNx/V5imeVn77NQ4FbwO2cxd3TxS5S4bcsh5QzE8G1rH8C1crUZzAqGQBgcwzQ/zc0IJ4QZI4uAhG+OHy4ejstLclxraRmaIsvlzcFb3b3xIEF3bAsaZ0s7e0Yfhsf7k5GNXjkLVyVm1aRz6oMuWj+u2gM3BcpslzPsuAAQ1oT+CQoj88LRN5aN/xQW5qlGnrLJFjg9BTmevm38hxA7JSowMR8meIXuDCtKBu8JfPV1R3jP5orRbdjtJOpdY2etNy1t3qcBeG6kkzxfeUcrsjvXhTLk4cJGgDv9sGbd45BYiTTsRnnD7cMCG1+B2JLz0xngXOxMCAAA==";var au="data:image/webp;base64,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";var ya,cg,cu=[];function lu(i){let t=new Image,e=new Ce(t);return t.src=i,cu.push(t.decode().then(()=>{e.needsUpdate=!0})),e}function $c(){return cg??=lu(ou)}function Jc(){return ya||(ya=lu(au),ya.anisotropy=4),ya}var hu=`
 uniform sampler2D sheet;
 vec3 textile(vec2 cell,vec2 st){
 vec2 uv=cell+.009+.482*abs(2.*fract(st*.5)-1.);
 return pow(texture2D(sheet,uv).rgb,vec3(2.2));
 }
`;function uu(){return $c(),Jc(),Promise.all(cu)}function si(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=du(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=du(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function du(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var _n=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function lr(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function lg(i,t){let e=document.createElement("canvas");return e.width=e.height=i,t(e.getContext("2d"),i),new $e(e)}function Kc(){return lg(128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.09,.8],[.2,.44],[.44,.16],[.73,.056],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)})}var Ie=16763500,En=2105914,hr=16774361,Ma=16766652,Qc=12923688,gs=1669511,Sa=16773333,hg=12495290,ur=16775920,fu=673388;function on(i,t=0,e=0,n=0){let s=new pe;return i.add(s),s.position.set(t,e,n),s}function jc(i,t=16){let e=[],n=[],s=[];i.forEach(([o,a,l,c=0,h=0],u)=>{for(let f=0;f<=t;f++){let d=f*Math.PI*2/t+Math.PI,g=e.length/3;e.push(c+a*Math.sin(d),o,h+l*Math.cos(d)),n.push(f/t,u/(i.length-1)),f&&u&&s.push(g-t-2,g-t-1,g,g-t-2,g,g-1)}});let r=new fe;return r.setAttribute("position",new se(e,3)),r.setAttribute("uv",new se(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function pu(i){let t=on(i),e=on(t),n=on(e,0,1.02),s=on(n,0,.766,-.015),r=new Ue(1,16,12),o=new Map,a=[],l=[],c=[],h=[],u=[],f=[],d=new rs({vertexColors:!0,roughness:.58,side:he});d.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);
 outgoingLight+=vec3(1.,.64,.27)*rim*.38*max(0.,normal.y+.31);
 #include <opaque_fragment>`)};function g(x,E,N,D=0,B=0,V=0,k=1,J=1,H=1,Q=0){let Y=new Ut(N);E.scale(k,J,H).rotateZ(Q).translate(D,B,V);let tt=new Float32Array(E.attributes.position.count*3);for(let ot=0;ot<tt.length;ot+=3)Y.toArray(tt,ot);E.setAttribute("color",new le(tt,3)),o.has(x)||o.set(x,[]),o.get(x).push(E)}let _=(x,...E)=>g(x,r.clone(),...E),m=(x,E,N)=>g(x,jc(N),E);function p(x,E,N,D,B,V){g(x,new zn(B,.006,6,32),V,E,N,D)}function w(x,E,N,...D){let B=new ss(D.map(V=>new P(...V)));g(x,new Zs(B,14,N,6,!1),E)}m(n,En,[[-.14,.12,.08],[-.045,.175,.136],[.054,.163,.121],[.205,.124,.098],[.31,.142,.114,0,-.006],[.425,.181,.147,0,-.022],[.49,.174,.132],[.54,.183,.096],[.585,.08,.082]]),m(n,Ma,[[.54,.075,.074],[.64,.061,.06],[.72,.072,.073]]),m(n,gs,[[-.19,.262,.192],[-.156,.251,.174],[.032,.17,.137],[.102,.15,.123]]);for(let[x,E,N,D,B]of[[-.192,.263,.193,.016,Ie],[.03,.177,.141,.088,Qc],[.062,.169,.137,.015,Ie],[.118,.155,.126,.017,Ie],[.543,.115,.113,.085,En],[.619,.107,.104,.012,Ie]])m(n,B,[[x,E,N],[x+D,E*.96,N*.98]]);m(n,hr,[[.388,.236,.146],[.456,.264,.152],[.527,.236,.133],[.575,.123,.113],[.58,.111,.113]]);for(let x=0;x<2;x++){let E=x?1:-1,N=on(e,E*.089,1.01),D=on(N,0,-.459),B=on(n,E*.205,.49),V=on(B,0,-.298);N.knee=D,B.elbow=V,l.push(N),a.push(B),m(N,En,[[-.49,.055,.054],[-.433,.063,.065],[-.32,.076,.086],[-.174,.094,.099],[-.077,.095,.105],[.05,.081,.08]]),m(D,3680832,[[-.466,.05,.062],[-.36,.046,.056],[-.26,.062,.073,0,.012],[-.155,.072,.083,0,.015],[-.06,.065,.067],[.025,.062,.065]]),m(D,En,[[-.54,.061,.121,0,-.044],[-.504,.069,.136,0,-.06],[-.46,.066,.111,0,-.033],[-.425,.053,.062]]),m(D,Ie,[[-.516,.069,.136,0,-.059],[-.506,.071,.137,0,-.06]]);for(let[k,J]of[[-.421,.055],[-.157,.077],[-.116,.077],[-.092,.075]])m(D,Ie,[[k,J,J+.008,0,.011],[k+.012,J,J+.008,0,.011]]);_(D,Ie,0,-.217,.096,.011,.082,.008),w(n,Ie,.007,[E*.223,.412,.056],[E*.14,.402,.126],[E*.044,.423,.147]),m(B,gs,[[-.298,.049,.048],[-.15,.064,.065],[-.071,.085,.091],[.014,.077,.083],[.052,.033,.044]]),m(B,hr,[[-.093,.099,.102],[-.023,.099,.102],[.04,.077,.079],[.066,.03,.03]]),m(B,Ie,[[-.098,.099,.103],[-.083,.101,.104]]),m(V,hr,[[-.293,.058,.062],[-.257,.077,.078],[-.145,.079,.076],[-.073,.072,.071],[.042,.052,.052]]),m(V,En,[[-.316,.046,.044],[-.24,.068,.066],[-.19,.084,.082]]),m(V,Ie,[[-.223,.077,.077],[-.21,.082,.081]]),_(V,En,0,-.336,0,.038,.06,.042);for(let k=0;k<4;k++)_(V,En,-E*.01,-.38,.029-k*.019,.013,.042,.011,-E*.18);_(V,Ma,-E*.028,-.345,-.031,.015,.034,.017,-E*.26)}for(let x of[-1,1])p(n,0,.388,x*.161,.06,Ie),_(n,Ie,0,.388,x*.155,.035,.082,.015),_(n,6684658,0,.398,x*.174,.021,.036,.013);m(s,Ma,[[-.146,.01,.02,0,-.087],[-.121,.066,.056,0,-.064],[-.091,.105,.091,0,-.036],[-.045,.127,.126,0,-.011],[.021,.133,.136],[.105,.112,.107],[.134,.04,.06]]),_(s,hg,0,.04,.035,.158,.167,.158),_(s,Sa,0,.072,.026,.157,.14,.151),_(s,Ma,0,-.061,-.132,.009,.012,.013),_(s,12214876,0,-.091,-.127,.021,.003,.005);for(let x of[-1,1]){let E=on(s,x*.054,-.022,-.123);h.push(E),E.rotation.y=-x*.36,_(E,ur,0,0,-.001,.033,.022,.009),_(E,En,0,0,-.008,.018,.023,.006),_(E,gs,0,-.005,-.011,.016,.017,.004),_(E,En,0,.002,-.014,.01,.015,.003),_(E,ur,-.006,.008,-.017,.005,.006,.002),w(E,En,.004,[-x*.027,.011,-.008],[0,.021,-.013],[x*.031,.019,-.009],[x*.04,.026,-.004]),_(s,9790818,x*.055,.024,-.124,.034,.004,.005,x*.08),_(s,Ie,x*.134,-.071,-.018,.013,.024,.014),_(s,gs,x*.134,-.117,-.018,.009,.031,.011);for(let D=0;D<5;D++){let B=x*(.018+D*.027);m(s,D%2?Sa:ur,[[-.006-D*.008,.001,.001,B+x*.024,-.149+D*.007],[.048,.031,.013,B,-.14+D*.006],[.119,.041,.024,B*.85,-.1],[.17,.03,.024,B*.6,-.034]])}let N=on(s);f.push(N),m(N,Sa,[[-.406,.001,.001,x*.19,-.075],[-.276,.032,.02,x*.14,-.106],[-.088,.038,.046,x*.134,-.07],[.036,.039,.051,x*.124,-.048],[.155,.021,.046,x*.093,-.026]]);for(let D=0;D<6;D++){let B=(D+.15)*.254,V=x*Math.sin(B),k=Math.cos(B);m(s,[Sa,16375504,ur][D%3],[[-.23-.054*Math.cos(D*3),.002,.001,V*.195,k*.197],[-.131,.044,.031,V*.14,k*.154+.014],[-.022,.057,.045,V*.136,k*.15+.011],[.087,.055,.057,V*.119,k*.134+.012],[.163,.044,.045,V*.075,k*.083+.019],[.193,.01,.029,0,.023]])}}let b=on(s,.09,.017,.161);for(let x=0;x<7;x++){let E=x*.8976;_(b,x%2?16741442:Qc,.036*Math.cos(E),.036*Math.sin(E),0,.038,.024,.019,E)}_(b,Ie,0,0,.023,.023,.024,.02);for(let x=0;x<3;x++)_(b,Ie,.052+x*.019,.112-x*.023,0,.009,.103,.011,-.36-x*.19);let y=new oe({side:he});y.onBeforeCompile=x=>{x.uniforms.sheet={value:Jc()},x.vertexShader=`varying vec2 thread;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
thread=uv;`),x.fragmentShader=hu+`varying vec2 thread;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float seam=min(min(thread.x,1.-thread.x),min(thread.y,1.-thread.y));
 diffuseColor.rgb=seam<.024?vec3(1.,.65,.216):textile(vec2(.5,0.),thread*vec2(.76,1.3))*1.48;`)};for(let x=0;x<2;x++){let E=x?1:-1;for(let D=0;D<4;D++){let B=new be(1,1,8,28),V=new Wt(B,D===0?y:new oe({side:he,color:[fu,hr,Qc,Ie][D]}));V.castShadow=!0;let k=B.attributes.position,J=B.attributes.uv;n.add(V),c.push((H,Q,Y)=>{let tt=.3+Q*.57+Y*.27;for(let ot=0;ot<k.count;ot++){let pt=J.getX(ot)-.5,bt=1-J.getY(ot),Ot=4*H-5*bt+D*.68+E,$=[.83,.71,.93,.84][D],j=Math.sin(Ot)*.068,lt=bt*$*(1-Math.abs(pt)*.24*bt),Rt=(tt+j)*(.52+bt*.69),xt=[.18+bt*.19,.1+bt*.095,.041,.014][D],Ft=[.085,.17,.22,.205][D]+[.189,.235,.31,.235][D]*bt;k.setXYZ(ot,E*(Ft+pt*xt)+bt*(j+.098*Math.sin(H*2-3*bt)),[.076,.096,.101,.092][D]-lt*Math.cos(Rt),[.166,.064,.154,.11][D]+lt*Math.sin(Rt)+.036*Math.sin(pt*7+Ot)*bt-.079*pt)}k.needsUpdate=!0,B.computeVertexNormals()})}let N=on(n,0,.444,.245);u.push(N);for(let D=0;D<10;D++){let B=D/9,V=2.67-1.86*Math.pow(B,1.52),k=.43-1.44*B,J=(ot,pt)=>[E*(ot*V+.017),ot*k+Math.sin(ot*3.142)*(.29+.142*pt),ot*.56+pt*.088],H=[],Q=[],Y=[];for(let ot=0;ot<=16;ot++){for(let bt of[-1,1])H.push(...J(ot/16,bt)),Q.push(ot/16,(bt+1)/2);let pt=ot*2;ot&&Y.push(pt-2,pt-1,pt,pt-1,pt+1,pt)}let tt=new fe;tt.setAttribute("position",new se(H,3)),tt.setAttribute("uv",new se(Q,2)),tt.setIndex(Y),tt.computeVertexNormals(),g(N,tt,[hr,gs,fu,gs,ur][D%5]),w(N,Ie,.009,J(.03,.92),J(.33,.92),J(.72,.92),J(1,.92))}}for(let[x,E]of o){let N=new Wt(si(E),d);N.castShadow=!0,x.add(N)}let A=new Wt(new be(1.5,1.16),new pn({map:Kc(),color:2563382,transparent:!0,depthWrite:!1}));A.rotation.x=-Math.PI*.5,i.add(A);let C=0,R=0,L=0;function S(x,E,N,D,B,V,k){let J=1-Math.exp(-E*12);C+=E*(4+N*1.45),R+=(Math.min(1,N/3)-R)*J,L+=((V?1:0)-L)*J,t.rotation.y+=Math.atan2(Math.sin(D-t.rotation.y),Math.cos(D-t.rotation.y))*J;let H=Math.sin(C)*R;n.rotation.x=-.032-.13*R-.51*L,n.rotation.y=H*.143,s.rotation.x=.07*R+.4*L+.014*Math.sin(x*3),s.rotation.y=.13*(1-R)*Math.sin(x*1.3),e.position.y=(.052*Math.abs(Math.cos(C*1))*R+.009*Math.sin(x*3))*(B?0:1);for(let Q=0;Q<2;Q++){let Y=Q?1:-1,tt=l[Q],ot=a[Q];tt.rotation.x=B?-.31+.28*Y:H*.75*Y,tt.knee.rotation.x=B?-.56:-Math.max(0,Math.cos(C)*Y)*R*.94,ot.rotation.x=B?.14:-H*Y*.67,ot.elbow.rotation.x=.19+R*.42,ot.rotation.z=Y*(.15+(B?1.21:.08*R)),h[Q].scale.y=x%4>.125?1:.08;let pt=u[Q];pt.visible=L>.015,pt.scale.setScalar(L),pt.rotation.z=Y*(.066+.091*Math.sin(x*3)),pt.rotation.x=.74,f[Q].rotation.x=.43*R+.084*Math.sin(x*3+Q)}for(let Q of c)Q(x,R,L);A.position.copy(t.position),A.position.y=k+.075,A.material.opacity=.78/(1+t.position.y-k)}return{root:t,motion:S}}function mu(i,t){let e=new _t,n=new _t,s=new Oe(1,1,{samples:t?0:4,colorSpace:_e}),r=new Oe(1,1,{depthBuffer:!1}),o=new vi(-1,1,1,-1,0,2),a=new Wt(new be(2,2)),l={frame:{value:s.texture},glow:{value:r.texture},inv:{value:n}},c=f=>new De({uniforms:l,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
 uniform sampler2D frame,glow;
 uniform vec2 inv;
 void main(){
 ${f}
 }`}),h=c(`
 vec3 c=vec3(0.);
 for(int j=0;j<4;j++){
 vec2 o=vec2(float(j/2),float(j-2*(j/2)))-.5;
 vec3 v=texture2D(frame,coord+o*inv*3.).rgb;
 c+=v*smoothstep(.43,.96,dot(v,vec3(.36,.52,.12)));
 }
 gl_FragColor=vec4(c*.25,1.);
 `),u=c(`
 vec3 base=texture2D(frame,coord).rgb;
 vec3 hot=texture2D(glow,coord).rgb;
 vec2 dir=vec2(1.,0.);
 for(int j=1;j<14;j++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 hot+=texture2D(glow,coord+inv*dir*(float(j)*2.35)).rgb;
 }
 vec3 c=base+hot*vec3(.044,.034,.025);
 c=mix(c,vec3(.018,.032,.069),.16*(1.-smoothstep(.0,.24,c.g)));
 c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.075);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 `);return(f,d)=>{i.getDrawingBufferSize(e),n.set(1/e.x,1/e.y),s.setSize(e.x,e.y),r.setSize(Math.max(1,e.x>>2),Math.max(1,e.y>>2)),i.setRenderTarget(s),i.render(f,d),a.material=h,i.setRenderTarget(r),i.render(a,o),i.setRenderTarget(null),a.material=u,i.render(a,o)}}var _u=`
float hash(vec2 p){
 vec3 a=fract(vec3(p.xyx)*.1031);
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float n(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fb(vec2 p){
 return n(p)*.51+n(p*2.17)*.26+n(p*4.31)*.14+n(p*8.83)*.065+n(p*19.)*.025;
}
`,gu=`varying vec3 v;
void main(){v=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}
`,ug=`
varying vec3 v;
uniform sampler2D panorama;
uniform vec3 sun;
uniform float dusk,t,night;
${_u}
void main(){
 vec3 d=normalize(v-cameraPosition);
 float y=max(.0,d.y);
 float r=length(d-sun);
 float h=pow(y,.57);
 vec3 teal=mix(vec3(.94,.99,1.),vec3(.085,.39,.74),smoothstep(.0,.85,h));
 vec3 peach=mix(vec3(1.,.843,.57),vec3(.29,.34,.68),smoothstep(.0,.92,h));
 vec3 col=mix(teal,peach,dusk);
 col+=vec3(1.,.55,.18)*exp(-r*3.3)*(.22+.52*dusk);
 vec2 p=d.xz/(.045+y)*.64+vec2(.005*t,1.);
 float f=fb(p+fb(p*1.7)*.64);
 float c=smoothstep(.497,.57,f)*smoothstep(.005,.12,y);
 vec3 cl=mix(vec3(.69,.82,.97),vec3(.625,.49,.67),dusk);
 cl=mix(cl,vec3(1.,.988,.924)-dusk*vec3(0.,.185,.35),smoothstep(.08,.28,.75-f+.08*sin(p.y*4.)));
 cl+=vec3(.43,.3,.19)*(1.-smoothstep(.52,.59,f))*(.45+exp(-2.*r));
 col=mix(col,cl,c*.95);
 col+=vec3(1.,.68,.29)*.6*exp(-r*10.);
 col=mix(col,vec3(1.,1.,.9),1.-smoothstep(.042,.045,r));
 // Wrap all the way around without a second sun or a seam at the poles.
 float theta=atan(d.x,-d.z);
 vec2 uv=vec2(.5+theta*.414,.124+asin(clamp(d.y,-1.,1.))*.98);
 uv.x=1.-abs(mod(uv.x,2.)-1.);
 vec3 painting=texture2D(panorama,clamp(uv,.006,.993)).rgb;
 painting=mix(vec3(1.,.69,.424),painting,smoothstep(.005,.057,y));float morning=1.-dusk;
 float l=dot(painting,vec3(.299,.587,.114));
 vec3 blue=mix(vec3(.17,.58,.89),vec3(1.,.995,.92),smoothstep(.41,.93,l));
 painting=mix(painting,blue,morning*max(.21,1.-smoothstep(.12,.56,y)));
 float painted=(1.-smoothstep(.61,.84,y))*(1.-smoothstep(2.13,2.98,abs(theta)));
 col=mix(col,painting,painted);
 col+=vec3(1.,.84,.47)*morning*exp(-r*21.);
 vec3 dark=mix(vec3(.27,.22,.46),vec3(.033,.067,.20),smoothstep(0.,.42,y));
 vec2 star=floor(d.xy*424.);
 dark+=.124*painting*painted+.065*c+smoothstep(.997,1.,hash(star))*smoothstep(.015,.23,y);
 float lunar=length(d-normalize(vec3(.29,.354,-1.)));
 dark+=vec3(.66,.84,1.)*(1.-smoothstep(.041,.044,lunar)+.37*exp(-lunar*13.));
 gl_FragColor=vec4(pow(max(vec3(0.),mix(col,dark,night)),vec3(2.2)),1.);
}
`,dg=`
varying vec3 v;
uniform sampler2D mirror;
uniform mat4 ref;
uniform float t,dusk,night;
uniform vec3 sun;
${_u}
void main(){
 vec3 view=normalize(cameraPosition-v);
 vec2 p=v.xz*vec2(.73,2.5);
 float dist=distance(v,cameraPosition);
 float s=n(p*.24-t*.43)+.5*n(p*.5+t*.56)+.2*n(1.65*p-t);
 vec4 q=ref*vec4(v,1.);
 vec2 uv=q.xy/q.w*.5+.5;
 uv+=vec2((n(p*.35+t*.23)-.5)*.008,(s-.8)*.038);
 vec3 sky=pow(texture2D(mirror,clamp(uv,.002,.998)).rgb,vec3(.4545));
 float f=pow(1.-max(.0,view.y),2.4);
 float shadow=1.-smoothstep(12.,48.,dist);
 vec3 col=mix(vec3(.10,.61,.66),vec3(.065,.39,.51),dusk*.75);
 col+=vec3(.04,.14,.07)*shadow+vec3(.045,.04,.025)*s;
 col=mix(col,sky,smoothstep(0.,1.,.24+.67*f));
 float glint=pow(max(dot(normalize(view.xz),-normalize(sun.xz)),0.),155.);
 col*=1.-night*.45;
 col+=vec3(1.,.78,.39)*(1.-night)*glint*(.12+smoothstep(.86,1.24,s)*1.3)*(.17+.83*dusk);
 col+=vec3(.43,.52,.56)*(smoothstep(1.27,1.42,s)+smoothstep(.78,.93,n(p*vec2(.38,1.5)+t*.48))*.34)*exp(-dist*.011);
 gl_FragColor=vec4(pow(max(col,vec3(.0)),vec3(2.2)),1.);
}
`;function xu(i,t,e){let n=mu(t,e),s=new P,r={value:0},o={value:1},a={value:0},l={night:a,sun:{value:s},t:r,dusk:o},c=new Wt(new Ue(700,36,20),new De({vertexShader:gu,fragmentShader:ug,side:Re,uniforms:{...l,panorama:{value:$c()}},depthWrite:!1}));c.layers.enable(1),c.renderOrder=-100;let h=new Oe(e?384:768,e?224:448),u=new Ae,f=new jt,d=new Wt(new be(1300,1300),new De({vertexShader:gu,fragmentShader:dg,uniforms:{...l,ref:{value:f},mirror:{value:h.texture}}}));d.rotation.x=-Math.PI/2;let g=new js,_=new Qs(16775150,12170189);g.castShadow=!0,Object.assign(g.shadow.camera,{left:-29,right:29,top:29,bottom:-29,near:1,far:155}),g.shadow.mapSize.setScalar(e?1024:2048),g.shadow.normalBias=.026,g.shadow.bias=-28e-5,g.shadow.radius=2.7,i.add(c,d,g,g.target,_),i.fog=new ks(16767661,.0044);function m(w){a.value=Math.max(0,w-1),w=Math.min(w,1),o.value=w,s.set(0,.58-.507*w,-1).normalize(),g.color.set(16774358).lerp(new Ut(16760180),w),g.intensity=2.24+w*.52-a.value*1.84,_.color.set(15398655).lerp(new Ut(16772078),w),_.intensity=1.86-.34*w-a.value*.64,_.color.lerp(new Ut(7574496),a.value),i.fog.color.set(13166331).lerp(new Ut(16765868),w).lerp(new Ut(4208743),a.value)}function p(w,b,y,A){if(r.value=y,g.target.position.copy(b),g.position.copy(b).add(new P(-32,55-o.value*26,-39)),c.position.copy(w.position),A){u.copy(w),u.layers.set(1),u.position.y*=-1;let C=w.getWorldDirection(new P);C.y*=-1,u.lookAt(C.add(u.position)),u.updateMatrixWorld(),f.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),t.setRenderTarget(h),t.shadowMap.autoUpdate=!1,t.render(i,u),t.setRenderTarget(null),t.shadowMap.autoUpdate=!0}n(i,w)}return{paint:p,hour:m,t:r}}var vu={sakae:{lat:35.16185,lon:136.90136,halfX:452,halfZ:553,id:"23106_bldg_lod2",name:"\u767D\u5DDD\u516C\u5712\u30FB\u5927\u9808"},east:{lat:35.15848,lon:136.97526,halfX:302,halfZ:265,id:"23101_bldg_lod1",name:"\u6771\u5C71\u52D5\u690D\u7269\u5712"},lake:{lat:34.68821,lon:137.60253,halfX:490,halfZ:336,id:"22133_bldg_lod2",name:"\u5F01\u5929\u5CF6"}};function _s({lat:i,lon:t}){let e=i*Math.PI/180,n=t*Math.PI/180,s=Math.cos(e),r=Math.sin(e),o=Math.sqrt(1-.00669437999014*r*r),a=110574.27582/o**3,l=111319.49079*s/o,c=[6378137*s/o*Math.cos(n),6378137*s/o*Math.sin(n),633543932729e-5*r/o];return{east:l,north:a,xy:(h,u)=>[(u-t)*l,(i-h)*a],geo:(h,u)=>[i-u/a,t+h/l],ecef:(h,u,f)=>{let d=h-c[0],g=u-c[1],_=f-c[2],m=d*Math.cos(n)+g*Math.sin(n);return[-d*Math.sin(n)+g*Math.cos(n),s*m+r*_,m*r-s*_]}}}function yu(i){let t=lr(828),e=new Ue(1,10,8),n=new Map;function s(a,l,c,h,u,f,d,g){n.has(g)||n.set(g,new oe({color:g}));let _=new Wt(e,n.get(g));return _.scale.set(u,f,d),_.position.set(l,c,h),_.castShadow=!0,a.add(_),_}function r(a,l,c,h){let u=new pe;return a.add(u),u.position.set(l,c,h),u}let o=[];for(let a=0;a<9;a++){let l=a%2?1:-1,c=r(i,-63+l*(2.08+t()*.88),6.07,35+a*4.48),h=[1532537,12078134,4795716,3559771,12546632][a%5],u=[];c.scale.setScalar(.83+t()*.32);let f=[3348787,2826022,7749680][a%3],d=a%2?16696678:14444128,g=(m,p)=>{let w=new Wt(jc(m,12),new oe({color:p,side:he}));w.castShadow=!0,c.add(w)},_=a%3?.38:.65;g([[_,.232,.212],[.88,.18,.14],[1.14,.142,.119],[1.36,.207,.133],[1.44,.18,.125],[1.49,.085,.07]],h),g([[_-.019,.233,.214],[_+.03,.232,.212]],d),g([[1.012,.174,.141],[1.19,.162,.13]],d),g([[1.097,.176,.143],[1.12,.174,.143]],16771756),s(c,0,1.49,0,.069,.111,.073,16434593),s(c,0,1.643,.008,.133,.158,.135,16763298),s(c,0,1.7,-.028,.151,.149,.164,f),a%2&&s(c,0,1.805,-.104,.089,.084,.091,f);for(let m of[-1,1]){s(c,m*.118,1.631,-.012,.036,.123,.093,f),s(c,m*.081,1.727,.083,.052,.093,.048,f).rotation.z=.48*m,s(c,m*.052,1.638,.129,.018,.022,.009,3285815),s(c,m*.053,1.677,.125,.027,.004,.009,f),s(c,m*.233,1.121,.014,.093,.325,.127,h).rotation.z=m*.117,s(c,m*.244,.936,.078,.043,.086,.053,16434593);let p=r(c,m*.092,.837,0);s(p,0,-.346,0,.077,.458,.096,2630459),s(p,0,-.768,.041,.076,.067,.14,3679537),u.push(p)}o.push({body:c,legs:u,sign:l})}return(a,l)=>{for(let[c,{body:h,legs:u,sign:f}]of o.entries())h.visible=h.position.distanceTo(l)<59,h.visible&&(h.rotation.y=f*1.28+.32*Math.sin(a*.48+c),h.position.y=6.07+.018*Math.sin(a*2+c),u[0].rotation.x=.055*Math.cos(a+c),u[1].rotation.x=-u[0].rotation.x)}}function Mu(i,t){let e=()=>{},n=new Map;function s(l,c,h,u,f,d=0){l.rotateY(d),l.translate(h,u,f),n.has(c)||n.set(c,[]),n.get(c).push(l)}let r=(l,c,h,u,f,d,g,_)=>s(new ze(f,d,g),l,c,h,u,_),o=(l,c,h,u,f,d)=>s(new bn(f,f,d,24),l,c,h,u);if(t==="sakae"){let u=function(m,p){let w=new P(...m),b=new P(...p),y=b.clone().sub(w),A=new ze(1.75,y.length(),2.3);A.applyQuaternion(new dn().setFromUnitVectors(new P(0,1,0),y.normalize())),s(A,12830402,...w.lerp(b,.5))};var a=u;let l=new oe({color:14740981});l.onBeforeCompile=m=>{m.vertexShader=`varying vec2 panel;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panel=uv*vec2(80.,42.);`),m.fragmentShader=`varying vec2 panel;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 seams=abs(fract(panel+.5)-.5)/max(fwidth(panel),vec2(.01));
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 float day=length(outgoingLight);
 vec3 metal=mix(vec3(.25,.27,.32),vec3(.89,.95,1.),smoothstep(-.16,.19,reflected.y));
 metal=mix(metal,vec3(.32,.49,.7),smoothstep(.05,.82,reflected.y));
 outgoingLight=mix(outgoingLight,metal*day,.66);
 outgoingLight*=.74+.26*smoothstep(.05,.73,min(seams.x,seams.y));
 outgoingLight+=pow(max(dot(reflected,normalize(vec3(-.6,.68,.4))),.0),70.)*day;
 #include <opaque_fragment>`)};let c=new Wt(new Ue(19.6,96,56),l);c.position.set(-114,30.6,-358),c.castShadow=c.receiveShadow=!0,i.add(c),r(12105643,-164,.16,-283,40,.32,8),r(6400951,-164,.35,-283,39,.08,7),u([-185,.35,-285],[-149,9.6,-285]),u([-149,9.6,-285],[-142,.35,-285]);let f=new Float32Array(864*3),d=new fe,g=new le(f,3);d.setAttribute("position",g);let _=new _i(d,new jn({color:14743551,size:.19,transparent:!0,opacity:.82,depthWrite:!1}));_.frustumCulled=!1,i.add(_),e=m=>{for(let p=0;p<f.length/3;p++){let w=Math.floor(p/24),b=(p%24+m*17+w*.32)%24/24;g.setXYZ(p,-181+w,.45+b*(1-b)*(9+2*Math.sin(w*.35+m)),-286+b*6)}g.needsUpdate=!0};for(let[m,p,w,b]of[[28,354,109,370],[109,370,291,394]]){let y=Math.atan2(b-p,w-m),A=Math.hypot(w-m,b-p),C=(R,L)=>[m+R*Math.cos(y)-L*Math.sin(y),p+R*Math.sin(y)+L*Math.cos(y)];for(let R of[-3.8,-2,0,2,3.8]){let[L,S]=C(A/2,R);r(11548968,L,7.1,S,A,.22,.16,-y)}for(let R=0;R<A;R+=6){let[L,S]=C(R,0);r(10496033,L,7,S,.21,.46,8.3,-y);for(let x of[-1,1]){let[E,N]=C(R,3.89*x);r(8401197,E,3.4,N,.19,6.8,.19,-y);let[D,B]=C(R,x*3);o(4468007,D,6.25,B,.05,1.4),o(16772538,D,5.36,B,.23,.58);let[V,k]=C(R+2.7,x*3.9);r([3168873,12159051,9974817,2181195][(Math.floor(R/6)+(x+1))%4],V,3.28,k,5.32,.4,1.03,-y),r(16772538,V,3.01,k,4.85,.08,.65,-y)}}}for(let m=-440;m<455;m+=40){let p=-56-.014*m;r(9079688,m,6,p,2.7,12,3),r(7829880,m,11,p,3,2,17),r(6579819,m,12,p,40.1,2,19,.014);for(let w of[-1,1])r(12239559,m,13.55,p+w*9,40.1,1.2,.46,.014);for(let w=-15;w<20;w+=10)for(let b of[-1,1])r(15000277,m+w,13.02,p+b*4.5,5,.05,.18,.014)}}if(t==="east"){r(14276552,-103,3.6,-36,26,.62,3,.71);let c=document.createElement("canvas");c.width=1536,c.height=112;let h=c.getContext("2d");h.fillStyle="#f9f7e4",h.fillRect(0,0,1536,112),h.fillStyle="#29634d",h.font="bold 65px sans-serif",h.textAlign="center",h.fillText("\u6771\u5C71\u52D5\u690D\u7269\u5712\u3000\u3000Higashiyama Zoo & Botanical Gardens",768,80,1490);let u=new $e(c);u.colorSpace=_e;let f=new Wt(new be(25,1.82),new pn({map:u}));f.rotation.y=.71+Math.PI,f.position.set(-104.1,4.2,-37.3),i.add(f);for(let d=-6;d<=6;d++){let g=-103+Math.cos(.71)*d*1.92,_=-36-Math.sin(.71)*d*1.92;Math.abs(d)>3?(r(15132378,g,1.5,_,1.91,3,2.2,.71),r(2578016,g-.76,1.86,_-.87,1.63,1.55,.15,.71)):d!==0&&r(7372675,g,.45,_,.29,.9,1.45,.71)}for(let d of[-11,-6,6,11])r(4870473,-103+d*Math.cos(.71),1.8,-36-d*Math.sin(.71),.45,3.6,.54,.71)}if(t==="lake"){for(let[u,f,d,g]of[[-105,-142,-6,-67],[-6,-67,82,-17],[105,-9,206,42]]){let _=-Math.atan2(g-f,d-u);r(10065554,(u+d)/2,-.31,(f+g)/2,Math.hypot(g-f,d-u),1.84,1.14,_)}let l=14366240,c=2237233,h=.56;for(let u of[-1,1]){let f=-143+u*5.9*Math.cos(h),d=163+u*5.9*Math.sin(h);o(l,f,6.8,d,.75,16),o(c,f,.05,d,.9,2.1),o(10131601,f,-.63,d,1.22,.9)}r(l,-143,11.6,163,18,1.05,1.23,-h),r(l,-143,13.4,163,1.42,3,1.14,-h),r(l,-143,15.2,163,21,1.26,1.83,-h);for(let u=-5;u<=5;u++){let f=-143+u*2*Math.cos(h),d=163+u*2*Math.sin(h);r(c,f,16.05+u*u*.03,d,2.13,.62,2.24,-h)}}for(let[l,c]of n){let h=new Wt(si(c),new oe({color:l,emissive:l===16772538?16760418:0}));h.castShadow=h.receiveShadow=!0,i.add(h)}return e}var[fg,pg]=window.cityArt;async function Su(i,t=!0){let e=await new Js().loadAsync(i);return e.colorSpace=_e,e.flipY=t,e.anisotropy=4,e}function tl(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0})}async function mg(i){let t=new Blob([Uint8Array.from(atob(i.mesh),c=>c.charCodeAt(0))]).stream(),e=await new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Int16Array(e),s=i.photo?5:3,r=n.length/s,o=new fe,a=new Float32Array(r*3),l=new Float32Array(r*2);for(let c=0;c<r;c++){let h=c*s;for(let u=0;u<3;u++)a[c*3+u]=n[h+u]/32;i.photo&&(l[c*2]=(n[h+3]&65535)/65535,l[c*2+1]=(n[h+4]&65535)/65535)}return o.setAttribute("position",new le(a,3)),i.photo&&o.setAttribute("uv",new le(l,2)),o.computeVertexNormals(),o}function gg(i,t,e,n,s,r,o,a){let l=new oe({side:he});return l.onBeforeCompile=c=>{Object.assign(c.uniforms,{atlas:{value:i},shops:{value:t},enabled:e,night:n,ortho:{value:s},bounds:{value:new _t(r,o)},park:{value:+a}}),c.vertexShader=`varying vec3 point,face;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 point=position;face=normal;`),c.fragmentShader=`uniform sampler2D atlas,shops,ortho;uniform vec2 bounds;uniform float park;uniform float enabled,night;varying vec3 point,face;
`+c.fragmentShader.replace("#include <color_fragment>",`
 float vert=1.-smoothstep(.25,.68,abs(face.y));
 vec3 col=mix(vec3(.29,.315,.34),vec3(.67,.68,.69),vert);
 if(vert<.5&&point.y>1.) col=texture2D(ortho,.5+point.xz*vec2(1.,-1.)/bounds).rgb*1.12;
 if(enabled>.5&&vert>.0){
 vec2 dir=normalize(face.xz);
 vec2 st=vec2(dot(point.xz,vec2(-dir.y,dir.x)),point.y)/vec2(11.,10.);
 float k=floor(mod(dot(point.xz,dir)*.391,4.));
 vec2 origin=vec2(mod(k,2.),floor(k*.5))*.5;
 vec2 coord=origin+.003+fract(st)*.494;
 vec3 windows=textureGrad(atlas,coord,dFdx(st)*.494,dFdy(st)*.494).rgb;
 if(park>.5&&point.z< -304.&&point.z> -380.&&point.x> -232.&&point.x< -79.){
 vec2 panel=fract(st*vec2(7.,2.2));
 float rim=step(.08,panel.x)*step(.055,panel.y);
 float glazing=step(.49,panel.y)*step(.06,fract(point.y*.07));
 windows=mix(vec3(.14,.18,.22),mix(vec3(.57,.615,.66),vec3(.11,.18,.23),glazing),rim);
 if(point.x> -179.){
 if(length(point.xz-vec2(-114.,-358.))<19.65)discard;
 vec2 joint=step(vec2(.049,.04),fract(st*vec2(6.,2.7)));
 windows=mix(vec3(.17,.21,.24),mix(vec3(.043,.076,.081),vec3(.158,.296,.35),point.y/42.),joint.x*joint.y);
 if(point.x> -97.||point.x< -174.)windows=vec3(.39,.455,.46)*(.69+.31*joint.x);
 }
 }
 float path=point.x<109.?354.+.19753*(point.x-28.):370.+.13187*(point.x-109.);
 if(park>.5&&point.x>28.&&point.x<291.&&abs(point.z-path)<11.&&point.y<3.36&&abs(face.z)>.6){
 vec2 shelf=vec2(point.x/6.,point.y/3.36);
 float idx=mod(floor(shelf.x)*3.+step(0.,point.z-path)*5.,8.);
 vec2 cell=vec2(mod(idx,2.)*.5,floor(idx*.5)*.25);
 windows=textureGrad(shops,cell+.005+fract(shelf)*vec2(.49,.24),dFdx(shelf)*vec2(.49,.24),dFdy(shelf)*vec2(.49,.24)).rgb;
 windows*=2.+night*3.;
 }
 col=mix(col,windows*1.16,vert);
 float lamp=step(.73,fract(sin(dot(floor(st*3.),vec2(12.99,78.23)))*43758.54));
 col+=vec3(3.,1.46,.52)*lamp*night*(1.-smoothstep(.085,.167,windows.r))*vert;
 }
 diffuseColor.rgb=col*(.68+.32*smoothstep(.0,5.,point.y));
 `)},l}function _g(i,t,e,n,s,r){let o=new oe({map:i,alphaTest:.5});return o.onBeforeCompile=a=>{Object.assign(a.uniforms,{roads:{value:t},water:{value:e}}),a.fragmentShader=`uniform sampler2D roads,water;
`+a.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 if(texture2D(water,vMapUv).a>.5)discard;
 vec2 ft=vMapUv*vec2(${n}.,${s}.);
 float road=texture2D(roads,vMapUv).a;
 float nearGround=1.-smoothstep(16.,120.,length(vViewPosition));
 vec2 g=abs(fract(ft*1.42)-.5)/max(fwidth(ft*1.42),vec2(.002));
 float tile=1.-min(min(g.x,g.y),1.);
 float grain=fract(52.982*fract(dot(floor(ft*61.),vec2(.06711,.005837))))-.5;
 vec3 col=diffuseColor.rgb;
 float foliage=smoothstep(.0,.06,col.g-col.r);
 vec3 pave=mix(vec3(.36,.337,.30)*(1.-.16*tile),vec3(.15,.18,.203),road);
 pave=mix(pave,vec3(.16,.28,.091),foliage);
 pave*=1.+grain*(.45-.42*smoothstep(5.,30.,length(vViewPosition)));
 vec2 pt=vec2(ft.x-${n/2}.,${s/2}.-ft.y);
 float path=pt.x<109.?354.+.19753*(pt.x-28.):370.+.13187*(pt.x-109.);
 if(pt.x>28.&&pt.x<291.&&abs(pt.y-path)<4.5){
 float segment=abs(pt.y-path);
 float warm=exp(-.26*pow(segment-3.,2.)-.28*pow(mod(pt.x-1.,6.)-3.,2.));
 pave=mix(vec3(.43,.35,.29),vec3(.23,.22,.205),step(.82,fract(segment*.71)));
 pave*=1.-.27*tile;
 pave+=vec3(.88,.42,.12)*warm;
 }
${r==="asakusa"?` float offset=abs(pt.x+pt.y*.074-3.6);
 if(offset<(pt.y< -75.?18.:pt.y>149.?15.:6.)&&pt.y<193.&&pt.y> -229.){
 vec2 paving=vec2(pt.x+pt.y*.074,pt.y-pt.x*.074)*vec2(1.42,1.95);
 vec2 line=abs(fract(paving)-.5)/max(fwidth(paving),vec2(.001));
 float groove=1.-min(min(line.x,line.y),1.);
 float band=smoothstep(1.88,1.91,offset)*(1.-smoothstep(2.46,2.5,offset));
 pave=vec3(.41,.385,.36)*(.97-.34*groove-.27*band+grain*.14);
 col=mix(col,pave,.72);
 }
`:""}
 diffuseColor.rgb=mix(col*1.24,pave,nearGround*.92);
 `)},o}function xg(i,t,e){let n=new be(1,1);n.translate(0,.5,0);let s=new oe({map:t,side:he,alphaTest:.48}),r=new Float32Array(e.length*3);n.setAttribute("cell",new Qn(r,1));let o=new gi(n,s,r.length),a=new Me;s.onBeforeCompile=c=>{c.vertexShader=`attribute float cell;
`+c.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv=(vec2(mod(cell,2.),floor(cell*.5))+.01+uv*.98)*.5;`),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
 outgoingLight+=.18*diffuseColor.rgb;
 #include <opaque_fragment>`)};let l=new os({depthPacking:da,map:t,alphaTest:.48,side:he});l.onBeforeCompile=c=>{let h=c.fragmentShader;s.onBeforeCompile(c),c.fragmentShader=h},o.customDepthMaterial=l,e.forEach(([c,h,u,f],d)=>{a.position.set(c,-.09,h),a.scale.set(u*.96,u,u);for(let g=0;g<3;g++)a.rotation.y=d*2.39+g*Math.PI/3,a.updateMatrix(),o.setMatrixAt(d*3+g,a.matrix),r[d*3+g]=f}),o.castShadow=!0,i.add(o)}async function bu(i,t,e,n){let{halfX:s,halfZ:r}=e,o=s*2,a=r*2,l=new pe,c=new pe;l.position.y=1,l.add(c);let[h,u,f,d,g]=await Promise.all(["data:image/webp;base64,"+n.ground,"data:image/png;base64,"+n.street,fg,pg,window.shops].map(Y=>Su(Y))),_={value:1},m={value:0},p=gg(f,g,_,m,h,o,a,t==="sakae"),w=tl(o,a);w.translate(s,r);let b=[],y,A;for(let Y of n.data){let tt=await mg(Y),ot=Y.photo?new oe({map:await Su("data:image/webp;base64,"+Y.photo,!1),side:he}):p,pt=new Wt(tt,ot);pt.receiveShadow=pt.castShadow=!0,l.add(pt),Y.arcade?y=pt:b.push(pt);let bt=Y.arcade?tl(o,a):w;Y.arcade&&bt.translate(s,r);let Ot=tt.attributes.position.array;bt.beginPath();for(let $=0;$<Ot.length;$+=9){let j=Ot[$],lt=Ot[$+2],Rt=Ot[$+3],xt=Ot[$+5],Ft=Ot[$+6],te=Ot[$+8];(Rt-j)*(te-lt)-(xt-lt)*(Ft-j)<=0||(bt.moveTo(j,lt),bt.lineTo(Rt,xt),bt.lineTo(Ft,te),bt.closePath())}bt.fill(),bt.stroke(),Y.arcade&&(A=bt.getImageData(0,0,o,a).data)}let C=Y=>Y.getImageData(0,0,o,a).data,R=C(w),L=tl(o,a);if(L.translate(s,r),t==="lake"){L.fillRect(-s,-r,o,a),L.globalCompositeOperation="destination-out";for(let Y of[[[-490,-336],[-249,-287],[-261,-245],[-257,-214],[-225,-229],[-161,-181],[-141,-119],[-120,-123],[-106,-142],[-6,-67],[83,-16],[73,10],[106,-6],[206,46],[220,96],[264,82],[308,33],[350,-38],[490,22],[490,-336],[235,-336],[201,-225],[130,-252],[167,-336]],[[-490,276],[-310,244],[-248,313],[-155,303],[-132,336],[-490,336]],[[-53,151],[-21,184],[-33,248],[-8,273],[13,252],[10,191],[-22,150]],[[490,102],[401,156],[369,236],[391,336],[490,336]],[[300,18],[310,13],[425,142],[417,150]],[[-2,-72],[2,-69],[-15,-48],[6,-36],[5,-33],[-37,-59],[-36,-62],[-18,-51]]]){L.beginPath();for(let tt of Y)L.lineTo(...tt);L.fill()}}e.water?.(L);let S=C(L),x=new $e(L.canvas),E=new Wt(new be(o,a),_g(h,u,x,o,a,t));E.rotation.x=-Math.PI/2,E.receiveShadow=!0,l.add(E),w.resetTransform(),w.clearRect(0,0,o,a),w.drawImage(u.image,0,0,o,a);let N=C(w);w.drawImage(h.image,0,0,o,a);let D=C(w),B=(Y,tt)=>4*(Math.floor(Y+s)+o*Math.floor(tt+r));function V(Y,tt){if(t==="asakusa"){if(tt>147&&tt<169&&Math.abs(Y+.071*tt-3.1)<1.32)return!0;if(_.value&&tt<-204&&tt>-219&&Math.abs(Y-22)<18)return!1}let ot=B(Y,tt)+3;return _.value&&t==="sakae"&&Y>-185&&Y<-140&&tt>-288&&tt<-278?!1:Math.abs(Y)<s-3&&Math.abs(tt)<r-3&&(_.value||!A||A[ot]<50)&&R[ot]<50&&S[ot]<65}let k=[],J=lr(375);for(let Y=-r;Y<r;Y+=5)for(let tt=-s;tt<s;tt+=5){let ot=tt+J()*4,pt=Y+J()*4,bt=B(ot,pt);t==="east"&&Math.hypot(ot+103,pt+36)<22||t==="lake"&&pt>ot*.54-116||t==="sakae"&&ot<-85&&ot>-208&&pt<-200&&pt>-337||V(ot,pt)&&!N[bt+3]&&(!e.tree||e.tree(ot,pt))&&D[bt+1]>D[bt]+7&&D[bt+1]>D[bt+2]+5&&D[bt+1]<139&&k.push([ot,pt,6+J()*8,J()<.085?Math.floor(J()*2):2+Math.floor(J()*2)])}xg(c,d,k);let H=e.decorate?.(c,m)??Mu(c,t);if(t==="sakae")for(let[Y,tt,ot]of[[161,377,1.44],[-191,-267,.4]]){let pt=new pe,bt=yu(pt);pt.rotation.y=ot,pt.position.set(Y,-6.07,tt).sub(new P(-63,0,53).applyAxisAngle(new P(0,1,0),ot)),c.add(pt);let Ot=H,$=new P;H=(j,lt)=>{Ot(j,lt),bt(j,pt.worldToLocal($.copy(lt)))}}let Q=new oe({color:9741485,emissive:2238508,side:he});return Q.onBeforeCompile=Y=>{Y.uniforms.roofs={value:h},Y.vertexShader=`varying vec3 roof;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 roof=position;`),Y.fragmentShader=`varying vec3 roof;uniform sampler2D roofs;
`+Y.fragmentShader.replace("#include <opaque_fragment>",`
   if(roof.y>4.)outgoingLight=texture2D(roofs,.5+roof.xz/vec2(${o}.,-${a}.)).rgb;
   else outgoingLight+=vec3(.155,.151,.16);
   #include <opaque_fragment>`)},i.add(l),{ground:h,clear:V,walls:b,night:m,tick:H,show(Y){_.value=+Y,c.visible=Y,y&&(y.scale.y=Y?.23:1,y.position.y=Y?7.25:0,y.material=Y?Q:p)},dispose(){i.remove(l);let Y=new Set([p,Q]);l.traverse(tt=>{tt.isMesh&&(tt.geometry.dispose(),Y.add(tt.material),tt.customDepthMaterial?.dispose(),tt.dispose?.())});for(let tt of Y)tt.map?.dispose(),tt.dispose();for(let tt of[u,x,f,g])tt.dispose()}}}var wu={sakae:{files:13,counts:{buildings:2611,triangles:58638,textured:341}},east:{files:1,counts:{buildings:436,triangles:10976,textured:0}},lake:{files:2,counts:{buildings:208,triangles:5476,textured:0}}};var Jt=i=>document.querySelector(i),Ke=Jt("#view"),ba=Jt("#load"),el=Jt("#map"),ve=el.getContext("2d"),yg=[["art","\u767D\u5DDD\u516C\u5712","NAGOYA\u3000/\u300001","sakae",-160,-225,16,"\u767D\u5DDD\u516C\u5712\u306E\u5E83\u5834\u304B\u3089\u3001\u79D1\u5B66\u9928\u306E\u9280\u306E\u7403\u4F53\u3078\u3002"],["osu","\u5927\u9808","NAGOYA\u3000/\u300002","sakae",184,381,278,"\u6771\u4EC1\u738B\u9580\u901A\u3092\u897F\u3078\u3002\u8D64\u3044\u6881\u306E\u4E0B\u3092\u6B69\u3044\u3066\u307F\u3088\u3046\u3002"],["east","\u6771\u5C71","NAGOYA\u3000/\u300003","east",-124,-62,141,"\u52D5\u690D\u7269\u5712\u306E\u6B63\u9580\u304B\u3089\u3001\u7DD1\u306E\u6FC3\u3044\u4E18\u306E\u65B9\u3078\u3002"],["lake","\u5F01\u5929\u5CF6","HAMAMATSU\u3000/\u300004","lake",136,5,240,"\u6D5C\u540D\u6E56\u3092\u6E21\u308B\u98A8\u3002\u5357\u897F\u306E\u6C96\u306B\u7ACB\u3064\u8D64\u9CE5\u5C45\u3092\u63A2\u3059\u3002"]];async function Mg(i){if(window.districts)return window.districts[i];window.cityParts=[];try{for(let t=0;t<wu[i].files;t++)await new Promise((e,n)=>{let s=document.createElement("script");s.onload=()=>{s.remove(),e()},s.onerror=()=>n(Error("\u5730\u56F3\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093")),s.src=`city-data/${i}-${t}.js`,document.head.append(s)});return JSON.parse(window.cityParts.join(""))}finally{delete window.cityParts}}function nl(i){console.error(i),ba.hidden=!1,ba.textContent="\u8857\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002WebGL 2 \u5BFE\u5FDC\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u3001\u5730\u56F3\u30C7\u30FC\u30BF\u3068\u4E00\u7DD2\u306B\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"}async function Sg({stops:i=yg,areas:t=vu,initial:e=location.hash.slice(1)}={}){let n=new Vs,s=new Ae(53,1,.13,2e3),r=new xa({canvas:Ke,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=vo;let o=matchMedia("(max-width:820px)").matches,a=xu(n,r,o),l=n.children.find(G=>G.geometry?.type==="PlaneGeometry");l.scale.set(3,3,1);let c=n.children.find(G=>G.isDirectionalLight).shadow,h=pu(n),u=h.root.position;await uu();function f(){s.aspect=Ke.clientWidth/Ke.clientHeight,s.updateProjectionMatrix(),r.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt(27e5/(Ke.clientWidth*Ke.clientHeight)))),r.setSize(Ke.clientWidth,Ke.clientHeight,!1)}f(),window.addEventListener("resize",f);let d,g,_,m,p=!1,w=0,b=0,y=0,A=0,C=0,R=0,L=0,S=0,x=0,E=0,N=0,D=!1,B=!1,V=0,k=0,J=0,H=0,Q=new Set,Y=new P,tt=new P,ot=new tr,pt=Jt("#mode"),bt=Jt("#orbit"),Ot=Jt("#eye");function $(G,Et){G=_n(G,5-_.halfX,_.halfX-5),Et=_n(Et,5-_.halfZ,_.halfZ-5);for(let ct=0;ct<160;ct+=1)for(let Tt=0;Tt<=ct*6;Tt++){let Vt=Tt/Math.max(1,ct*6)*Math.PI*2,Zt=G+ct*Math.sin(Vt),T=Et+ct*Math.cos(Vt);if(d.clear(Zt,T))return u.set(Zt,1,T),V=k=0,!0}return!1}function j(G){D=G,bt.setAttribute("aria-pressed",G)}function lt(G){A=G,C=G>12?_n(.37+G*.00146,.38,1.3):G<1?0:g==="sakae"&&u.z<0?-.018:.065,pt.textContent=G>12?"\u5730\u4E0A\u3078":"\u4E0A\u7A7A\u3078",Ot.setAttribute("aria-pressed",G<1)}async function Rt(G){if(p)return;p=!0,ba.hidden=!1;let[Et,ct,Tt,Vt,Zt,T,v,z]=G;if(Vt!==g){let K=await Mg(Vt);d?.dispose(),_=t[Vt],m=_s(_).geo,d=await bu(n,Vt,_,K),g=Vt,d.show(Jt("#fill").checked),l.visible=Vt==="lake"||!!_.water,_.water&&l.scale.set(_.halfX/650,_.halfZ/650,1);let{buildings:W,textured:Mt}=K.counts;Jt("#coverage").textContent=`${_.name}\u3000${_.halfX*2} \xD7 ${_.halfZ*2} m\u3002\u5EFA\u7269\u30C7\u30FC\u30BF ${W.toLocaleString("ja-JP")} \u4EF6\u3001\u3046\u3061\u753B\u50CF\u3042\u308A ${Mt} \u4EF6\u3002`,Jt("#credit").textContent=_.credit??(Vt==="lake"?"\xA9 PLATEAU \u6D5C\u677E\u5E02 2023\u30FB\u56FD\u571F\u5730\u7406\u9662\uFF08\u52A0\u5DE5\uFF09":"\xA9 PLATEAU \u540D\u53E4\u5C4B\u5E02 2022\u30FBOrtho 2023\uFF08\u52A0\u5DE5\uFF09")}if(!$(Zt,T))throw Error("Starting point inaccessible");w=R=h.root.rotation.y=-v*Math.PI/180,lt(Vt==="lake"?24:Et==="osu"?Jt("#fill").checked?5:155:112),Et==="art"&&(C=.216),Vt==="lake"&&(C=.077);let Z=_.views?.[Et];Z&&(lt(s.aspect<.8&&Z.range<=5?0:Z.range),C=Z.tilt),b=C,y=A,x=0,N=0,L=S=Z?.hour??(Vt==="lake"?1:0),j(!1),Jt("h1").textContent=ct,Jt("#eyebrow").textContent=Tt,Jt("#hint").textContent=z;for(let K of Jt("nav").children)K.setAttribute("aria-pressed",K.dataset.key===Et);p=!1}for(let G of i){let Et=document.createElement("button");Et.textContent=G[1],Et.dataset.key=G[0],Et.onclick=()=>Rt(G).catch(nl),Jt("nav").append(Et)}pt.onclick=()=>lt(A>12?5:155),Ot.onclick=()=>lt(A<1?5:0),bt.onclick=()=>{A<=12&&lt(115),j(!D)},Jt("#time").onclick=()=>L=(L+1)%3,Jt("#fill").onchange=G=>{d.show(G.target.checked),!G.target.checked&&g==="sakae"&&u.z>155&&lt(155)},Jt("#snap").onclick=()=>B=!0,Jt("#details").onclick=()=>Jt("dialog").showModal();function xt(){Jt("#hud").hidden=!Jt("#hud").hidden,Jt("#restore").hidden=!Jt("#hud").hidden}Jt("#restore").onclick=xt,el.onclick=G=>{if(p)return;let Et=el.getBoundingClientRect(),ct=Math.max(_.halfX,_.halfZ)*2;$(((G.clientX-Et.left)/Et.width-.5)*ct,((G.clientY-Et.top)/Et.height-.5)*ct)},window.onkeydown=G=>{Jt("dialog").open||G.metaKey||G.ctrlKey||G.altKey||(Q.add(G.code),!G.repeat&&(G.code==="KeyH"&&xt(),G.code==="KeyF"&&pt.click(),G.code==="KeyP"&&(B=!0)))},window.onkeyup=G=>Q.delete(G.code),window.onblur=()=>{Q.clear(),J=H=0};let Ft;Ke.onpointerdown=G=>{Ke.setPointerCapture(G.pointerId),Ft=G,j(!1)},Ke.onlostpointercapture=()=>Ft=null,Ke.onpointermove=G=>{!Ft||Ft.pointerId!==G.pointerId||(w-=(G.clientX-Ft.clientX)*.005,C=_n(C+(G.clientY-Ft.clientY)*.004,A>12?_.views?0:.12:_.views?-1.45:-.69,1.48),Ft=G)},Ke.onwheel=G=>{G.preventDefault(),lt(_n(Math.max(A,4)*Math.exp(_n(G.deltaY,-120,120)*.005),3,460))};let te=Jt("#drive");te.onpointerdown=G=>{te.setPointerCapture(G.pointerId),te.onpointermove(G)},te.onpointermove=G=>{if(!te.hasPointerCapture(G.pointerId))return;let Et=te.getBoundingClientRect(),ct=G.clientX-Et.left-Et.width/2,Tt=G.clientY-Et.top-Et.height/2,Vt=Math.max(32,Math.hypot(ct,Tt));J=ct/Vt,H=-Tt/Vt,te.firstChild.style.transform=`translate(${32*J}px,${-32*H}px)`},te.onlostpointercapture=()=>{J=H=0,te.firstChild.style.transform=""};function I(){let G=Math.round((-w*180/Math.PI%360+360)%360)%360,[Et,ct]=m(u.x,u.z).map(T=>T.toFixed(6));Jt("#position").textContent=`${Et}\xB0 N\u3000${ct}\xB0 E\u3000\u65B9\u4F4D ${G}\xB0`,Jt("#street").href=`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${Et},${ct}&heading=${G}&pitch=0&fov=90`,Jt("#time").textContent=["\u2600\u3000\u663C","\u25D2\u3000\u5915","\u263E\u3000\u591C"][L],Jt("#stats").textContent=`${A>12?"\u4E0A\u7A7A "+Math.round(s.position.y-1)+" m":A<1?"\u4E00\u4EBA\u79F0":"\u6563\u7B56"}\u3000\uFF0F\u3000\u6B69\u884C ${Math.round(x)} m\u3000\uFF0F\u3000${G}\xB0\u3000\uFF0F\u3000${Jt("#fill").checked?"\u5916\u89B3\u88DC\u5B8C\u3042\u308A":"\u5916\u89B3\u88DC\u5B8C\u306A\u3057"}`,ve.fillStyle="#1c3243",ve.fillRect(0,0,400,400);let Tt=200/Math.max(_.halfX,_.halfZ),Vt=_.halfX*Tt,Zt=_.halfZ*Tt;ve.drawImage(d.ground.image,200-Vt,200-Zt,Vt*2,Zt*2),ve.save(),ve.translate(200+u.x*Tt,200+u.z*Tt),ve.rotate(-w),ve.fillStyle="#ffe9af88",ve.beginPath(),ve.moveTo(0,0),ve.arc(0,0,74,-2.12,-1.02),ve.fill(),ve.fillStyle="#1284ef",ve.lineWidth=4,ve.strokeStyle="white",ve.beginPath(),ve.moveTo(0,-24),ve.lineTo(-15,14),ve.lineTo(0,8),ve.lineTo(15,14),ve.closePath(),ve.fill(),ve.stroke(),ve.restore()}function ae(G){if(p||!d)return;E+=G;let Et=1-Math.exp(-G*5);S+=(L-S)*Et,a.hour(S),d.night.value=Math.max(0,S-1),n.fog.density=_.fog??(g==="lake"?.00135:.0022),b+=(C-b)*Et,y+=(A-y)*Et,D&&(w+=G*.083);let ct=Math.sin(w),Tt=Math.cos(w),Vt=J+Number(Q.has("KeyD")||Q.has("ArrowRight"))-Number(Q.has("KeyA")||Q.has("ArrowLeft")),Zt=H+Number(Q.has("KeyW")||Q.has("ArrowUp"))-Number(Q.has("KeyS")||Q.has("ArrowDown")),T=A>12,v=(T?Math.max(16,A*.28):3.7)*(Q.has("ShiftLeft")||Q.has("ShiftRight")?2:1)/Math.max(1,Math.hypot(Vt,Zt));V+=((Tt*Vt-ct*Zt)*v-V)*(1-Math.exp(-G*14)),k+=((-ct*Vt-Tt*Zt)*v-k)*(1-Math.exp(-G*14));let z=Math.hypot(V,k);if(z>.12&&(R=Math.atan2(-V,-k)),T)u.x=_n(u.x+G*V,4-_.halfX,_.halfX-4),u.z=_n(u.z+G*k,4-_.halfZ,_.halfZ-4);else{if(!d.clear(u.x,u.z)&&!$(u.x,u.z)){lt(130);return}let W=Math.ceil(z*G/.25);for(let Mt=0;Mt<W;Mt++){let at=u.x,yt=u.z;d.clear(at+V*G/W,yt)&&(u.x+=V*G/W),d.clear(u.x,yt+k*G/W)&&(u.z+=k*G/W),x+=Math.hypot(at-u.x,yt-u.z)}}d.tick(E,u),h.motion(E,G,Math.min(8,z),R,!1,!1,1),Y.copy(u),Y.y+=1.65+(g==="lake"?Math.min(11,Math.max(0,y-5)*.58):0),_.aimHeight&&(Y.y+=_.aimHeight*_n((y-12)/_.aimDistance,0,1)),tt.set(ct*Math.cos(b),Math.sin(b),Tt*Math.cos(b));let Z=y<.1?0:y;if(!T&&Z>0){ot.set(Y,tt),ot.far=Z;let W=ot.intersectObjects(d.walls,!1)[0];W&&(Z=Math.max(0,W.distance-.32)),Z=Math.min(Z,1.36/Math.max(.001,-tt.y))}if(h.root.visible=Z>3.2&&!T,!T&&A>1){let W=s.aspect<.85?.27:.92;Y.x+=Tt*W,Y.z-=ct*W}s.position.copy(Y).addScaledVector(tt,Z),_.views&&(s.position.y=Math.max(1.25,s.position.y)),s.lookAt(Y.sub(tt));let K=y>12?Math.ceil(y*.84)+40:32;if(c.camera.right!==K&&(Object.assign(c.camera,{left:-K,right:K,top:K,bottom:-K,near:-K*2,far:K*3+135}),c.camera.updateProjectionMatrix()),a.paint(s,u,E,l.visible&&N%2===0),N%4===0&&I(),N++||(ba.hidden=!0),B){let W=document.createElement("a");W.href=Ke.toDataURL("image/jpeg",.95),W.download=Jt("h1").textContent+"-"+Date.now()+".jpg",W.click(),B=!1}}await Rt(i.find(G=>G[0]===e)??i[0]);let zt=performance.now();function Lt(G){let Et=_n((G-zt)*.001,.001,.08);zt=G;try{ae(Et),requestAnimationFrame(Lt)}catch(ct){nl(ct)}}requestAnimationFrame(Lt)}var Tu=i=>Sg(i).catch(nl);function Eu(i){let t=new pe;t.position.set(22,0,-211),t.rotation.y=-.083;let e=new Map;function n(f,d,g,_,m){e.has(f)||e.set(f,[]),m.translate(d,g,_),e.get(f).push(m)}let s=11281942,r=14206629,o=2629666,a=11249820,l=14132045,c=6497049,h=(f,d,g,_,m,p,w)=>n(f,d,g,_,new ze(m,p,w)),u=(f,d,g,_,m,p)=>n(f,d,g,_,new bn(m,m,p,16));h(o,0,7,-.5,35,11,1.4);for(let f=0;f<13;f++)h(a,0,f*.18,6-f*.44,19,.22,.52);h(a,0,1.16,.58,35,2.36,1.4);for(let f of[-1,1]){for(let d=0;d<14;d++)u(s,f*(9.8+d*.51),3.02,1.53,.064,1.2);h(s,f*13,3.6,1.53,7.5,.12,.17),h(c,f*13,3.72,1.53,7.5,.12,.17)}for(let f=-3;f<=3;f++){let d=f*4.9;h(c,d,6.1,.32,4.4,7,.18);for(let g=-6;g<=6;g++)h(o,d+g*.31,7,.47,.15,4.75,.15);for(let g=0;g<8;g++)h(c,d,4.9+g*.59,.55,4.3,.084,.1)}for(let f=-3.5;f<=3.5;f++){let d=f*4.79;u(s,d,7.2,1.15,.52,10),u(o,d,2.5,1.15,.55,.48);for(let g=0;g<4;g++){h(g%2?r:s,d,10.26+g*.47,1.2,1.48+g*.82,.36,1.55+g*.43);for(let _=-g;_<=g;_++)h(s,d+_*.56,10.68+g*.47,1.48,.29,.47,2.62)}}for(let f=0;f<4;f++)h(f%2?s:c,0,9.34+f*.32,.94,35,.27,.61);h(o,0,13,1.53,39,.5,5),h(c,0,12.7,1.61,39,.16,5);for(let f=-54;f<=54;f++)h(f%5?r:s,f*.35,12.38,1.7,.17,.28,4.9);for(let f=-24;f<=24;f++){let d=f*.89,g=1.28*(d/21)**6;h(4671569,d,13.5+g,1.31,.92,.82,6.5),n(6118489,d,13.72+g,4.54,new bn(.32,.32,.25,14).rotateX(Math.PI/2))}n(10818831,0,7.35,2.75,new Ue(1.57,32,24).scale(1,1.29,1));for(let f of[5.48,9.24])u(o,0,f,2.75,.96,.4);u(l,0,5.23,2.75,.77,.21),u(o,0,10.9,2.75,.05,3.5);for(let f=-8;f<=8;f++){let d=1.575*Math.sqrt(1-(f*.21/2.03)**2);n(c,0,7.35+f*.21,2.75,new zn(d,.014,4,32).rotateX(Math.PI/2))}for(let[f,d]of e){let g=new Wt(si(d),new oe({color:f}));g.castShadow=!0,g.receiveShadow=!0,t.add(g)}i.add(t)}function wa(i){let t=new Map;function e(o,a,l,c,h,u=0,f=0){o.rotateZ(f),o.translate(a,l,c);let d=h+"-"+u;t.has(d)||t.set(d,{color:h,light:u,geos:[]}),t.get(d).geos.push(o)}let n=(o,a,l,c,h,u,f,d=0,g=0)=>e(new ze(c,h,u),o,a,l,f,d,g),s=(o,a,l,c,h,u)=>e(new bn(c,c,h,12),o,a,l,u);function r(){for(let{geos:o,color:a,light:l}of t.values()){let c=new Wt(si(o),new oe({color:a,emissive:l,side:he}));c.castShadow=!l,c.receiveShadow=!0,c.layers.enable(1),i.add(c)}}return{add:e,box:n,post:s,finish:r}}function bg(i){let t=new pe;t.position.set(-49,55,-18),t.rotation.y=-.64,i.add(t);let e=wa(t);for(let r of[-1,1])for(let o of[-1,1])e.box(11*o,-27,6*r,2,60,2,628377,0,o*.39);e.finish();let n=new pe;t.add(n);let s=wa(n);for(let r of[-3,3])for(let o of[47,49.5])s.add(new zn(o,.41,6,120),0,0,r,14085353,4430744);for(let r=0;r<60;r++){let o=r*Math.PI/30,a=Math.cos(o),l=Math.sin(o);s.box(24*a,24*l,0,47,.12,.12,9756372,4620687,o),s.box(49*a,49*l,0,1.1,1.1,6,14610633,15972709),s.add(new Ue(1.65,10,8),49*a,49*l,0,[15225680,2464684,16560207][r%3],8471330)}return s.box(0,0,0,11,7,10,2632753),s.finish(),r=>n.rotation.z=r*Math.PI/450}function wg(i){let t=wa(i);for(let s of[-1,1])for(let r=0;r<50;r++){let o=-98+r*5,a=s>0?-15:-40;Math.abs(o+27)<10||(t.post(o,1,a,.06,1.9,3749946),t.box(o,1.04,a,5,.09,.11,12298124),r%4===0&&(t.post(o,2,a,.1,4,2959656),t.box(o,4,a,.52,.87,.52,16766865,16757837)))}for(let s of[-35,-19]){t.box(s,2.05,-27,.18,.15,23,6698275);for(let r=0;r<47;r++)t.box(s,1.53,-38+r*.48,.09,1,.09,6632744)}let n=["\u305F\u3053\u713C","\u306A\u306B\u308F","\u7518\u5473","\u304A\u597D\u307F\u713C","\u3046\u3069\u3093","\u4E32\u304B\u3064","\u7D14\u55AB\u8336","\u304A\u3067\u3093"].map((s,r)=>{let o=document.createElement("canvas");o.width=192,o.height=512;let a=o.getContext("2d");a.fillStyle=["#d82916","#194e8e","#ffcb65","#5e2429","#167373","#eee3cc","#cd2042","#212036"][r],a.fillRect(0,0,192,512),a.strokeStyle=a.fillStyle=r===2||r===5?"#371829":"#fff0bf",a.lineWidth=5,a.strokeRect(8,8,176,496),a.font="900 110px serif",a.textAlign="center",a.textBaseline="middle",Array.from(s).forEach((c,h)=>a.fillText(c,96,256+118*(h-(s.length-1)/2)));let l=new $e(o);return l.colorSpace=_e,new pn({map:l,side:he})});for(let s=0;s<33;s++)for(let r of[-1,1]){let o=-91+7*s,a=r<0?-44:-15.7;if(Math.abs(o+27)<15||Math.abs(o+5)<7)continue;let l=6.5+s*17%7*.5+Math.sin(s)*1.2,c=l*.5+3+s%4,h=new Wt(new be(l*.34,l),n[(s*5+4+r)%8]);h.position.set(o,c,a),h.rotation.y=r===1?Math.PI:0,h.layers.enable(1),i.add(h),t.box(o,c,a+r*.26,l*.34+.14,l+.18,.42,2500146),t.box(o,3.2,a,6,.16,.18,16763791,s%2?16676142:1296552)}t.finish()}function Tg(i){let t=new pe;t.position.set(-71,0,-6),i.add(t);let e=wa(t);for(let n=0;n<5;n++){let s=8+n*6,r=9.2-n*.78;e.box(0,s-2,0,1.48*r,5,1.48*r,7354403);for(let o=0;o<11;o++){let a=r*(1-.064*o);e.box(0,s+.17*o+.013*o*o,0,2*a,.34,2*a,3159870)}for(let o of[-1,1]){e.box(0,s-.5,r*.91*o,r*1.83,.66,.32,11356707),e.box(r*.91*o,s-.5,0,.32,.66,r*1.83,11356707);for(let a=-3;a<=3;a++)e.post(a*r*.235,s-2,.742*r*o,.24,3.4,11423527),e.post(.742*r*o,s-2,a*r*.235,.24,3.4,11423527)}}e.post(0,40,0,.23,12,10516279);for(let n=0;n<9;n++)e.post(0,36+n*.77,0,1.35-.086*n,.25,11239738);e.add(new Ue(.51),0,45,0,15119447),e.finish()}var Au={kyoto:Tg,yokohama:bg,osaka:wg};var xs={asakusa:{lat:35.71256,lon:139.79648,halfX:190,halfZ:337,name:"\u96F7\u9580\u30FB\u6D45\u8349\u5BFA",city:"\u6D45\u8349",year:2025,models:["https://assets.cms.plateau.reearth.io/assets/75/76c6bc-df54-4bf4-a869-b513526b5bd2/13106_taito-ku_city_2025_citygml_1_op_bldg_3dtiles_lod2/tileset.json"],roads:"https://assets.cms.plateau.reearth.io/assets/94/31fdf5-35b4-492e-9eaa-20ba31b72b35/13106_taito-ku_city_2025_citygml_1_op_tran_mvt_lod1/{z}/{x}/{y}.mvt"},kyoto:{lat:34.9985,lon:135.78002,halfX:245,halfZ:254,city:"\u4EAC\u90FD",name:"\u6771\u5C71\u30FB\u516B\u5742\u306E\u5854",year:2025,models:["https://assets.cms.plateau.reearth.io/assets/dd/3e0851-94fb-4fed-8e44-289d0e3fb41f/26100_kyoto-shi_city_2025_citygml_1_op_bldg_3dtiles_26105_higashiyama-ku_lod3/tileset.json"],roads:"https://assets.cms.plateau.reearth.io/assets/89/762da6-8d40-490a-b9a9-20decdab2486/26100_kyoto-shi_city_2025_citygml_1_op_tran_mvt_lod1/{z}/{x}/{y}.mvt"},osaka:{lat:34.66879,lon:135.50158,halfX:305,halfZ:176,city:"\u5927\u962A",name:"\u9053\u9813\u5800\u30FB\u620E\u6A4B",year:2025,models:["https://assets.cms.plateau.reearth.io/assets/8b/99ba46-8479-4392-aecb-bf5e98e23987/27100_osaka-shi_city_2025_citygml_1_op_bldg_3dtiles_27128_chuo-ku_lod3/tileset.json"],roads:"https://assets.cms.plateau.reearth.io/assets/fe/3d70cc-81df-4e38-becf-cf937a117095/27100_osaka-shi_city_2025_citygml_1_op_tran_mvt_lod1/{z}/{x}/{y}.mvt"},oshiage:{lat:35.70991,lon:139.81102,halfX:367,halfZ:218,city:"\u6771\u4EAC",name:"\u62BC\u4E0A\u30FB\u6771\u4EAC\u30B9\u30AB\u30A4\u30C4\u30EA\u30FC",year:2025,models:["https://assets.cms.plateau.reearth.io/assets/f2/aaaf35-d94c-4c15-affd-d9f652cd16c1/13107_sumida-ku_pref_2025_citygml_1_op_bldg_3dtiles_13107_sumida-ku_lod3/tileset.json"],roads:"https://assets.cms.plateau.reearth.io/assets/4e/6da0e3-f608-45a3-8ce6-38a44a8301ff/13107_sumida-ku_pref_2025_citygml_1_op_tran_mvt_lod1/{z}/{x}/{y}.mvt"},yokohama:{lat:35.45504,lon:139.63726,halfX:552,halfZ:342,city:"\u6A2A\u6D5C",name:"\u307F\u306A\u3068\u307F\u3089\u3044\u30FB\u65B0\u6E2F",year:2024,models:["https://assets.cms.plateau.reearth.io/assets/57/4b4e13-9239-4570-b4c3-18f695ef7035/14100_yokohama-shi_city_2024_citygml_2_op_bldg_3dtiles_14103_nishi-ku_lod3/tileset.json","https://assets.cms.plateau.reearth.io/assets/98/34e4f3-a849-4f12-8bd2-50826a53fa62/14100_yokohama-shi_city_2024_citygml_2_op_bldg_3dtiles_14104_naka-ku_lod3/tileset.json"],roads:"https://assets.cms.plateau.reearth.io/assets/69/36a0fb-7483-4086-9e0e-ef5fa3c3672c/14100_yokohama-shi_city_2024_citygml_2_op_tran_mvt_lod1/{z}/{x}/{y}.mvt"}};var Ta={port:{...xs.yokohama,name:"\u685C\u6728\u753A\u30FB\u99AC\u8ECA\u9053\u30FB\u65B0\u6E2F",lat:35.45188,lon:139.6344,halfX:640,halfZ:462,atlasSize:768},senso:{...xs.asakusa,name:"\u6D45\u8349\u30FB\u96F7\u9580\u30FB\u82B1\u5DDD\u6238",lat:35.7116,lon:139.79599,halfX:370,halfZ:458,atlasSize:768}};var Cu={port:{width:600,height:434,title:"\u6A2A\u6D5C",area:"\u685C\u6728\u753A\u30FB\u99AC\u8ECA\u9053",en:"YOKOHAMA",anchor:"wheel",gate:"sakura",market:"bash",nodes:{sakura:[166,261,"\u685C\u6728\u753A\u99C5",43],bash:[353,304,"\u99AC\u8ECA\u9053\u99C5",318],wash:[205,267,"\u30EF\u30B7\u30F3\u30C8\u30F3\u30DB\u30C6\u30EB\u524D",255],apa:[446,245,"\u6A2A\u6D5C\u30D9\u30A4\u30BF\u30EF\u30FC\u524D",327],wheel:[275,170,"\u6C7D\u8ECA\u9053",43],market:[329,277,"\u5317\u4EF2\u901A",149],deck:[372,66,"\u89B3\u89A7\u8ECA\u306E\u305D\u3070",190],a:[172,207],b:[180,179],c:[216,184],d:[192,235],e:[257,284],f:[267,319],g:[366,318],h:[418,278],i:[490,184],j:[450,157],k:[343,153],l:[414,147],m:[366,352],n:[340,390],al:[147,208],wp:[475,116],br:[366,375],p:[276,170],q:[385,232],r:[342,237],s:[230,312]},paths:["sakura d wash e f g bash h apa i j l k p c b a sakura","wheel p","a al","wp j","l deck","g m br n","f s wash","bash market r q apa","e market","wash sakura"]},senso:{width:482,height:600,title:"\u6D45\u8349",area:"\u96F7\u9580\u30FB\u82B1\u5DDD\u6238",en:"ASAKUSA",anchor:"gate",gate:"east",market:"tx",nodes:{east:[357,332,"\u5730\u4E0B\u9244\u6D45\u8349\u99C5",65],tx:[37,135,"\u3064\u304F\u3070\u30A8\u30AF\u30B9\u30D7\u30EC\u30B9\u6D45\u8349\u99C5",164],tobu:[366,319,"\u6D45\u8349\u6771\u6B66\u30DB\u30C6\u30EB\u524D",47],central:[136,329,"\u6D45\u8349\u30BB\u30F3\u30C8\u30E9\u30EB\u524D",92],gate:[263,349,"\u96F7\u9580",4],hall:[282,152,"\u6D45\u8349\u5BFA",5],river:[368,387,"\u543E\u59BB\u6A4B",150],a:[275,213],b:[270,289],c:[141,281],d:[142,212],e:[169,132],f:[57,292],g:[338,362],h:[304,434],j:[312,472],k:[256,300],l:[278,340],m:[325,207],n:[389,222],o:[382,284],q:[235,338],r:[76,319],s:[154,208]},paths:["tx f r central q gate l g east tobu o n m a hall","hall e tx","f c k b a","gate b","k q","east g river h j","c central","d c","d s a","d e","b o"],water:[[[482,257],[399,375],[482,436]],[[482,451],[388,388],[289,527],[355,562],[482,420]],[[343,574],[278,542],[244,600],[324,600]]]}};Cu.port.water=[[[231,175],[251,132],[272,100],[350,28],[364,24],[338,77],[396,119],[422,114],[442,133],[411,139],[362,137],[334,149],[304,155],[266,166]],[[228,189],[269,178],[371,154],[419,155],[470,176],[499,194],[490,214],[428,177],[399,176],[383,184],[370,202],[305,200],[297,211],[270,211],[265,217]],[[507,208],[600,237],[600,309],[553,265],[502,244],[469,245]],[[193,201],[233,222],[249,249],[249,315],[235,304],[238,268],[213,236]],[[226,340],[241,340],[241,366],[223,434],[214,434],[223,385]],[[290,40],[300,0],[263,0],[214,66],[226,72]]];function Ru(i,t){let e=Cu[i],n=Ta[i],s=2*n.halfX/e.width,{xy:r,geo:o}=_s(n),a={...e.nodes},l=e.paths.map(d=>d.split(" ")),c=([d,g])=>[d*s-n.halfX,g*(2*n.halfZ/e.height)-n.halfZ],h=(d,g)=>Math.hypot(d[0]-g[0],d[1]-g[1])*s;for(let d of t.cafes){let[g,_]=r(d.lat,d.lon),m=[(g+n.halfX)/s,(_+n.halfZ)*e.height/(2*n.halfZ),d.name,30],p=Object.keys(e.nodes).sort((w,b)=>h(m,a[w])-h(m,a[b]))[0];a[d.id]=m,l.push([d.id,p])}let u=Object.fromEntries(Object.keys(a).map(d=>[d,{}]));for(let d of l)for(let g=1;g<d.length;g++){let _=d[g-1],m=d[g];u[_][m]=u[m][_]=h(a[_],a[m])}function f(d,g){let _={[d]:0},m={},p=new Set([d]);for(;p.size;){let b=[...p].sort((y,A)=>_[y]-_[A])[0];if(p.delete(b),b===g)break;for(let[y,A]of Object.entries(u[b]))_[b]+A<(_[y]??1/0)&&(_[y]=_[b]+A,m[y]=b,p.add(y))}if(!Number.isFinite(_[g]))throw Error("\u5730\u70B9\u9593\u304C\u672A\u63A5\u7D9A");let w=[g];for(;w[0]!==d;)w.unshift(m[w[0]]);return{meters:Math.round(_[g]),keys:w,points:w.map(b=>a[b].slice(0,2))}}return{...e,nodes:a,route:f,local:c,geo:d=>o(...c(a[d])).map(g=>g.toFixed(6)).join(",")}}var We=window.cityId,Aa=window.neighborhoodFacts[We],xn=Ta[We],Ge=Ru(We,Aa),Eg=new URLSearchParams((window.viewRoute??location).search),sl=i=>Aa[i].find(t=>t.id===Eg.get(i))||Aa[i][0],ke=sl("homes"),An=sl("hotels"),ri=sl("cafes"),Iu=new Map([[ke.node,"\u99C5\u524D"],[ri.id,"\u98DF\u4E8B"],[An.node,"\u5BBF"],[Ge.anchor,We==="port"?"\u6C7D\u8ECA\u9053":"\u96F7\u9580"],[We==="port"?"deck":"hall",We==="port"?"\u89B3\u89A7\u8ECA":"\u6D45\u8349\u5BFA"],[ke.node===Ge.market?Ge.gate:Ge.market,"\u5225\u8DEF\u7DDA"]]),rl=[...Iu].map(([i,t],e)=>{let n=Ge.nodes[i],s=i===ke.node?`${n[2]} \uFF5C ${ke.name}\u306E\u7269\u4EF6\u306F\u99C5\u5F92\u6B69${ke.mins}\u5206\u3002\u51FA\u53E3\u3068\u5468\u8FBA\u3092\u898B\u6BD4\u3079\u308B\u3002`:i===ri.id?ri.name+" \uFF5C "+ri.story:i===An.node?An.name+" \uFF5C \u591C\u306E\u5E30\u308A\u9053\u306E\u76EE\u5370\u3092\u63A2\u3059\u3002":n[2]+" \uFF5C \u9053\u5E45\u3068\u5468\u308A\u306E\u666F\u8272\u3092\u78BA\u304B\u3081\u308B\u3002";return[i,t,xn.city+"\u3000\uFF0F\u30000"+(e+1),We,...Ge.local(n),n[3],s]}),Ai=()=>document.querySelector("nav [aria-pressed=true]")?.dataset.key,Ea=document.querySelector("#source"),vs=document.createElement("button");vs.id="enter";vs.textContent="\u5EFA\u7269\u306B\u5165\u308B \u2192";vs.style.cssText="pointer-events:auto;background:#ffdea1;color:#173637;padding:7px 10px;font-size:12px;margin-right:5px;";Ea.before(vs);vs.onclick=()=>window.parent.postMessage({type:"neighborhood-enter",role:Ai()===ke.node?"homes":Ai()===An.node?"hotels":"cafes"},"*");var Ag={[ke.node]:[ke.url,"SUUMO \u30FB "+ke.name+" "+ke.layout],[An.node]:[An.plan,"\u3058\u3083\u3089\u3093 \u30FB \u5BBF\u6CCA\u30D7\u30E9\u30F3"],[ri.id]:[ri.url,"\u30DB\u30C3\u30C8\u30DA\u30C3\u30D1\u30FC \u30FB "+ri.name]};function Cg(){let i=Ag[Ai()];Ea.hidden=!i,vs.hidden=!i||window.parent===window||!ru(Ai()===ke.node?ke:Ai()===An.node?An:ri,Ai()===ke.node?"homes":Ai()===An.node?"hotels":"cafes"),i&&(Ea.href=i[0],Ea.textContent=i[1]+" \u2197")}new MutationObserver(Cg).observe(document.querySelector("nav"),{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]});xn.views=Object.fromEntries(rl.map(([i])=>[i,i===Ge.anchor?{range:5,tilt:We==="port"?-.16:-.145,hour:We==="port"?1:0}:{range:We==="port"?222:148,tilt:.91,hour:0}]));xn.water=i=>{i.save();for(let t of Ge.water){i.beginPath();for(let e of t)i.lineTo(...Ge.local(e));i.fill()}i.restore()};xn.fog=.0015;var[Pu,Lu]=Ge.local(Ge.nodes[Ge.anchor]);xn.tree=(i,t)=>Math.hypot(i-Pu,t-Lu)>32;function Rg(i){let t=We==="port",e=new pe;e.position.set(Pu,.04,Lu),e.rotation.y=t?.25:-.071;let n=new ze(1,.045,1),s=new oe({color:t?12493968:13155505}),r=t?80:40,o=new gi(n,s,r*12),a=new Me;for(let l=0;l<r;l++)for(let c=0;c<12;c++){let h=t?l-r/2:c-5.5,u=t?(c-5.5)*.54:l-r/2;a.position.set(h,0,u),a.scale.set(.987,1,t?.527:.984),a.updateMatrix(),o.setMatrixAt(l*12+c,a.matrix)}if(o.receiveShadow=!0,e.add(o),t){let l=new oe({color:5522994});for(let c of[-1]){for(let h=0;h<20;h++){let u=new Wt(n,l);u.scale.set(.1,23,.1),u.position.set(h*4-40,.51,c*3.1),e.add(u)}for(let h of[.5,1]){let u=new Wt(n,l);u.scale.set(80,1.55,.1),u.position.set(-.5,h,c*3.1),e.add(u)}}}i.add(e)}xn.credit="\u56FD\u571F\u4EA4\u901A\u7701 PLATEAU "+xn.city+" "+xn.year+" \u30FB\u56FD\u571F\u5730\u7406\u9662\uFF08\u52A0\u5DE5\uFF09";var il=document.querySelector("#nearby"),Ig=Aa.cafes.map(i=>[i,...Ge.local(Ge.nodes[i.id])]),Ca;il.onclick=()=>{Ca&&window.parent!==window&&window.parent.postMessage({type:"neighborhood-pick",id:Ca.id},"*")};xn.decorate=i=>{let t=We==="port"?xs.yokohama:xs.asakusa,[e,n]=_s(xn).xy(t.lat,t.lon),s=new pe;s.position.set(e,0,n),i.add(s),Rg(i);let r=(We==="port"?Au.yokohama:Eu)(s);for(let[o,a,,,l,c]of rl.slice(0,3)){let h=document.createElement("canvas");h.width=216,h.height=108;let u=h.getContext("2d");u.fillStyle=o===An.node?"#384d86":o===ke.node?"#07645a":"#a44319",u.strokeStyle="#fff",u.lineWidth=6,u.beginPath(),u.roundRect(4,5,208,78,38),u.fill(),u.stroke(),u.beginPath(),u.moveTo(88,79),u.lineTo(108,107),u.lineTo(128,79),u.fill(),u.fillStyle="white",u.font="bold 44px sans-serif",u.textAlign="center",u.fillText(a,108,60);let f=new $e(h);f.colorSpace=_e;let d=new Gs(new ns({map:f,depthTest:!1,depthWrite:!1,toneMapped:!1}));d.position.set(l,9,c),d.center.y=0,d.renderOrder=20,d.onBeforeRender=(g,_,m)=>{let p=Math.max(2,m.position.distanceTo(d.position)*.098);d.scale.set(p,p*.5,1)},i.add(d)}return(o,a)=>{r?.(o);let l=1/0;for(let[h,u,f]of Ig){let d=Math.hypot(u-a.x,f-a.z);d<l&&(l=d,Ca=h)}let c=Ca.name+" \xB7 \u76F4\u7DDA\u7D04"+Math.round(l)+" m"+(window.parent===window?"":"\u3000\u3053\u306E\u5E97\u3092\u8A66\u3059 \u2192");il.textContent!==c&&(il.textContent=c)}};Tu({areas:{[We]:xn},stops:rl,initial:Iu.has((window.viewRoute??location).hash.slice(1))?(window.viewRoute??location).hash.slice(1):ke.node});})();
