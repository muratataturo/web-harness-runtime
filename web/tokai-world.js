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
 */var Ec=0,ol=1,Ac=2;var al=1,_o=2,mn=3,Rn=0,Ae=1,he=2,Dn=0,li=1,Un=2,ll=3,cl=4,Cc=5,Yn=100,Rc=101,Ic=102,Pc=103,Lc=104,Dc=200,Uc=201,Nc=202,Fc=203,zr=204,kr=205,Bc=206,Oc=207,zc=208,kc=209,Vc=210,Hc=211,Gc=212,Wc=213,Xc=214,yo=0,vo=1,Mo=2,ci=3,So=4,bo=5,wo=6,To=7,Eo=0,qc=1,Yc=2,Nn=0,Zc=1,$c=2,Jc=3,Kc=4,jc=5,Qc=6,th=7;var hl=300,_i=301,yi=302,Ao=303,Co=304,Qs=306,Vr=1e3,Xn=1001,Hr=1002,ze=1003,eh=1004;var tr=1005;var sn=1006,Ro=1007;var jn=1008;var ln=1009,ul=1010,dl=1011,ss=1012,Io=1013,Qn=1014,cn=1015,rs=1016,Po=1017,Lo=1018,os=1020,fl=35902,pl=35899,ml=1021,gl=1022,Je=1023,qi=1026,as=1027,Do=1028,Uo=1029,xl=1030,No=1031;var Fo=1033,er=33776,nr=33777,ir=33778,sr=33779,Bo=35840,Oo=35841,zo=35842,ko=35843,Vo=36196,Ho=37492,Go=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Zo=37812,$o=37813,Jo=37814,Ko=37815,jo=37816,Qo=37817,ta=37818,ea=37819,na=37820,ia=37821,sa=36492,ra=36494,oa=36495,aa=36283,la=36284,ca=36285,ha=36286;var Cs=2300,Gr=2301,Or=2302,ja=2400,Qa=2401,tl=2402;var nh=3200,ih=3201;var ua=0,sh=1,Fn="",be="srgb",hi="srgb-linear",Rs="linear",ne="srgb";var ai=7680;var el=519,rh=512,oh=513,ah=514,_l=515,lh=516,ch=517,hh=518,uh=519,Wr=35044;var yl="300 es",nn=2e3,Is=2001;var In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,Xr=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function Ta(i,t,e){return(1-e)*i+e*t}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==m||h!==g){let p=1-a,u=c*d+l*m+h*g+f*x,y=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let E=Math.sqrt(b),A=Math.atan2(E,u*y);p=Math.sin(p*A)/E,a=Math.sin(a*A)/E}let v=a*y;if(c=c*p+d*v,l=l*p+m*v,h=h*p+g*v,f=f*p+x*v,p===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*d,t[e+1]=c*g+h*d+l*f-a*m,t[e+2]=l*g+h*m+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f+d*m*g;break;case"YZX":this._x=d*h*f+l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f-d*m*g;break;case"XZY":this._x=d*h*f-l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ea.copy(this).projectOnVector(t),this.sub(Ea)}reflect(t){return this.sub(Ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ea=new D,tc=new rn,Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],g=n[8],x=s[0],p=s[3],u=s[6],y=s[1],b=s[4],v=s[7],E=s[2],A=s[5],C=s[8];return r[0]=o*x+a*y+c*E,r[3]=o*p+a*b+c*A,r[6]=o*u+a*v+c*C,r[1]=l*x+h*y+f*E,r[4]=l*p+h*b+f*A,r[7]=l*u+h*v+f*C,r[2]=d*x+m*y+g*E,r[5]=d*p+m*b+g*A,r[8]=d*u+m*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=e*f+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Wt;function vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dh(){let i=Ps("canvas");return i.style.display="block",i}var ec={};function Yi(i){i in ec||(ec[i]=!0,console.warn(i))}function fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tu(){let i={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ne&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hi]:{primaries:t,whitePoint:n,transfer:Rs,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),i}var Kt=Tu();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,qr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Ps("canvas")),Ci.width=t.width,Ci.height=t.height;let s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eu=0,Zi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ca(s[o].image)):r.push(Ca(s[o]))}else r=Ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Au=0,Ra=new D,we=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=sn,o=jn,a=Je,c=ln,l=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=qn(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=hl;we.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],g=c[9],x=c[2],p=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(m+1)/2,E=(u+1)/2,A=(h+d)/4,C=(f+x)/4,P=(g+p)/4;return b>v&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=C/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yr=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new we(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Yr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zr=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(r,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),pr.subVectors(this.max,xs),Ri.subVectors(t.a,xs),Ii.subVectors(t.b,xs),Pi.subVectors(t.c,xs),zn.subVectors(Ii,Ri),kn.subVectors(Pi,Ii),ii.subVectors(Ri,Pi);let e=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-ii.z,ii.y,zn.z,0,-zn.x,kn.z,0,-kn.x,ii.z,0,-ii.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-ii.y,ii.x,0];return!Ia(e,Ri,Ii,Pi,pr)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,Ri,Ii,Pi,pr))?!1:(mr.crossVectors(zn,kn),e=[mr.x,mr.y,mr.z],Ia(e,Ri,Ii,Pi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new D,new D,new D,new D,new D,new D,new D,new D],Qe=new D,fr=new pn,Ri=new D,Ii=new D,Pi=new D,zn=new D,kn=new D,ii=new D,xs=new D,pr=new D,mr=new D,si=new D;function Ia(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);let a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=t.dot(si),l=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Cu=new pn,_s=new D,Pa=new D,Pn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Pa)),this.expandByPoint(_s.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bn=new D,La=new D,gr=new D,Vn=new D,Da=new D,xr=new D,Ua=new D,Ds=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){La.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(La);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=Vn.dot(this.direction),c=-Vn.dot(gr),l=Vn.lengthSq(),h=Math.abs(1-o*o),f,d,m,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(La).addScaledVector(gr,d),m}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){Da.subVectors(e,t),xr.subVectors(n,t),Ua.crossVectors(Da,xr);let o=this.direction.dot(Ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);let c=a*this.direction.dot(xr.crossVectors(Vn,xr));if(c<0)return null;let l=a*this.direction.dot(Da.cross(Vn));if(l<0||c+l>o)return null;let h=-a*Vn.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,m,g,x,p)}set(t,e,n,s,r,o,a,c,l,h,f,d,m,g,x,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=g,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Iu)}lookAt(t,e,n){let s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Hn.crossVectors(n,He),Hn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Hn.crossVectors(n,He)),Hn.normalize(),_r.crossVectors(He,Hn),s[0]=Hn.x,s[4]=_r.x,s[8]=He.x,s[1]=Hn.y,s[5]=_r.y,s[9]=He.y,s[2]=Hn.z,s[6]=_r.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],u=n[14],y=n[3],b=n[7],v=n[11],E=n[15],A=s[0],C=s[4],P=s[8],S=s[12],_=s[1],R=s[5],U=s[9],N=s[13],B=s[2],G=s[6],H=s[10],Q=s[14],W=s[3],st=s[7],lt=s[11],yt=s[15];return r[0]=o*A+a*_+c*B+l*W,r[4]=o*C+a*R+c*G+l*st,r[8]=o*P+a*U+c*H+l*lt,r[12]=o*S+a*N+c*Q+l*yt,r[1]=h*A+f*_+d*B+m*W,r[5]=h*C+f*R+d*G+m*st,r[9]=h*P+f*U+d*H+m*lt,r[13]=h*S+f*N+d*Q+m*yt,r[2]=g*A+x*_+p*B+u*W,r[6]=g*C+x*R+p*G+u*st,r[10]=g*P+x*U+p*H+u*lt,r[14]=g*S+x*N+p*Q+u*yt,r[3]=y*A+b*_+v*B+E*W,r[7]=y*C+b*R+v*G+E*st,r[11]=y*P+b*U+v*H+E*lt,r[15]=y*S+b*N+v*Q+E*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],m=t[14],g=t[3],x=t[7],p=t[11],u=t[15];return g*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*m-n*c*m)+x*(+e*c*m-e*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],m=t[11],g=t[12],x=t[13],p=t[14],u=t[15],y=f*p*l-x*d*l+x*c*m-a*p*m-f*c*u+a*d*u,b=g*d*l-h*p*l-g*c*m+o*p*m+h*c*u-o*d*u,v=h*x*l-g*f*l+g*a*m-o*x*m-h*a*u+o*f*u,E=g*f*c-h*x*c-g*a*d+o*x*d+h*a*p-o*f*p,A=e*y+n*b+s*v+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=y*C,t[1]=(x*d*r-f*p*r-x*s*m+n*p*m+f*s*u-n*d*u)*C,t[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*u+n*c*u)*C,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*m-n*c*m)*C,t[4]=b*C,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*u+e*d*u)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*u-e*c*u)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*m+e*c*m)*C,t[8]=v*C,t[9]=(g*f*r-h*x*r-g*n*m+e*x*m+h*n*u-e*f*u)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*u+e*a*u)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*C,t[12]=E*C,t[13]=(h*x*s-g*f*s+g*n*d-e*x*d-h*n*p+e*f*p)*C,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*p-e*a*p)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,m=r*h,g=r*f,x=o*h,p=o*f,u=a*f,y=c*l,b=c*h,v=c*f,E=n.x,A=n.y,C=n.z;return s[0]=(1-(x+u))*E,s[1]=(m+v)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(m-v)*A,s[5]=(1-(d+u))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(g+b)*C,s[9]=(p-y)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],tn.copy(this);let l=1/r,h=1/o,f=1/a;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=f,tn.elements[9]*=f,tn.elements[10]*=f,e.setFromRotationMatrix(tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=nn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===nn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Is)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=nn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===nn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Is)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new D,tn=new ie,Ru=new D(0,0,0),Iu=new D(1,1,1),Hn=new D,_r=new D,He=new D,sc=new ie,rc=new rn,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pu=0,oc=new D,Di=new rn,wn=new ie,yr=new D,ys=new D,Lu=new D,Du=new rn,ac=new D(1,0,0),lc=new D(0,1,0),cc=new D(0,0,1),hc={type:"added"},Uu={type:"removed"},Ui={type:"childadded",child:null},Na={type:"childremoved",child:null},ge=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ze,n=new rn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Wt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ys,yr,this.up):wn.lookAt(yr,ys,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(wn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uu),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ge.DEFAULT_UP=new D(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new D,Tn=new D,Fa=new D,En=new D,Ni=new D,Fi=new D,uc=new D,Ba=new D,Oa=new D,za=new D,ka=new pe,Va=new pe,Ha=new pe,An=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),Tn.subVectors(n,e),Fa.subVectors(t,e);let o=en.dot(en),a=en.dot(Tn),c=en.dot(Fa),l=Tn.dot(Tn),h=Tn.dot(Fa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,En.x),c.addScaledVector(o,En.y),c.addScaledVector(a,En.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ka.setScalar(0),Va.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(Ha,r.z),o}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),Tn.subVectors(t,e),en.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),en.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),Ba.subVectors(t,n);let c=Ni.dot(Ba),l=Fi.dot(Ba);if(c<=0&&l<=0)return e.copy(n);Oa.subVectors(t,s);let h=Ni.dot(Oa),f=Fi.dot(Oa);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ni,o);za.subVectors(t,r);let m=Ni.dot(za),g=Fi.dot(za);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Fi,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return uc.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(uc,a);let u=1/(p+x+d);return o=x*u,a=d*u,e.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=wu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ga(o,r,t+1/3),this.g=Ga(o,r,t),this.b=Ga(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Kt.workingToColorSpace(Ie.copy(this),t),Math.round(Zt(Ie.r*255,0,255))*65536+Math.round(Zt(Ie.g*255,0,255))*256+Math.round(Zt(Ie.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=be){Kt.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(vr);let n=Ta(Gn.h,vr.h,e),s=Ta(Gn.s,vr.s,e),r=Ta(Gn.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Bt;Bt.NAMES=ph;var Nu=0,on=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=li,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zr,this.blendDst=kr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zr&&(n.blendSrc=this.blendSrc),this.blendDst!==kr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_e=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new D,Mr=new Et,Fu=0,ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wr,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wr&&(t.usage=this.usage),t}};var Ns=class extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bu=0,Ye=new ie,Wa=new ge,Bi=new D,Ge=new pn,vs=new pn,Me=new D,te=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vl(t)?Fs:Ns)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Ge.min,vs.min),Ge.expandByPoint(Me),Me.addVectors(Ge.max,vs.max),Ge.expandByPoint(Me)):(Ge.expandByPoint(vs.min),Ge.expandByPoint(vs.max))}Ge.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Me.fromBufferAttribute(a,l),c&&(Bi.fromBufferAttribute(t,l),Me.add(Bi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,f=new D,d=new Et,m=new Et,g=new Et,x=new D,p=new D;function u(P,S,_){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,_),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(l),f.sub(l),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[P].add(x),a[S].add(x),a[_].add(x),c[P].add(p),c[S].add(p),c[_].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,S=y.length;P<S;++P){let _=y[P],R=_.start,U=_.count;for(let N=R,B=R+U;N<B;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new D,v=new D,E=new D,A=new D;function C(P){E.fromBufferAttribute(s,P),A.copy(E);let S=a[P];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(A,S);let R=v.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,R)}for(let P=0,S=y.length;P<S;++P){let _=y[P],R=_.start,U=_.count;for(let N=R,B=R+U;N<B;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,f=new D;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let u=0;u<h;u++)d[g++]=l[m++]}return new ue(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new ie,ri=new Ds,Sr=new Pn,fc=new D,br=new D,wr=new D,Tr=new D,Xa=new D,Er=new D,pc=new D,Ar=new D,Yt=class extends ge{constructor(t=new te,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Xa.fromBufferAttribute(f,t),o?Er.addScaledVector(Xa,h):Er.addScaledVector(Xa.sub(e),h))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(Sr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Sr,fc)===null||ri.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(r).invert(),ri.copy(t.ray).applyMatrix4(dc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],u=o[p.materialIndex],y=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,E=b;v<E;v+=3){let A=a.getX(v),C=a.getX(v+1),P=a.getX(v+2);s=Cr(this,u,t,n,l,h,f,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let y=a.getX(p),b=a.getX(p+1),v=a.getX(p+2);s=Cr(this,o,t,n,l,h,f,y,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],u=o[p.materialIndex],y=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,E=b;v<E;v+=3){let A=v,C=v+1,P=v+2;s=Cr(this,u,t,n,l,h,f,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let y=p,b=p+1,v=p+2;s=Cr(this,o,t,n,l,h,f,y,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ou(i,t,e,n,s,r,o,a){let c;if(t.side===Ae?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Rn,a),c===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ar);return l<e.near||l>e.far?null:{distance:l,point:Ar.clone(),object:i}}function Cr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,br),i.getVertexPosition(c,wr),i.getVertexPosition(l,Tr);let h=Ou(i,t,e,n,br,wr,Tr,pc);if(h){let f=new D;An.getBarycoord(pc,br,wr,Tr,f),s&&(h.uv=An.getInterpolatedAttribute(s,a,c,l,f,new Et)),r&&(h.uv1=An.getInterpolatedAttribute(r,a,c,l,f,new Et)),o&&(h.normal=An.getInterpolatedAttribute(o,a,c,l,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};An.getNormal(br,wr,Tr,d.normal),h.face=d,h.barycoord=f}return h}var Zn=class i extends te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(f,2));function g(x,p,u,y,b,v,E,A,C,P,S){let _=v/C,R=E/P,U=v/2,N=E/2,B=A/2,G=C+1,H=P+1,Q=0,W=0,st=new D;for(let lt=0;lt<H;lt++){let yt=lt*R-N;for(let bt=0;bt<G;bt++){let X=bt*_-U;st[x]=X*y,st[p]=yt*b,st[u]=B,l.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[u]=A>0?1:-1,h.push(st.x,st.y,st.z),f.push(bt/C),f.push(1-lt/P),Q+=1}}for(let lt=0;lt<P;lt++)for(let yt=0;yt<C;yt++){let bt=d+yt+G*lt,X=d+yt+G*(lt+1),it=d+(yt+1)+G*(lt+1),K=d+(yt+1)+G*lt;c.push(bt,X,K),c.push(X,it,K),W+=6}a.addGroup(m,W,S),m+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ml(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var mh={clone:vi,merge:Le},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bs=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=new D,mc=new Et,gc=new Et,Se=class extends Bs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oi=-90,zi=1,$r=class extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Se(Oi,zi,t,e);s.layers=this.layers,this.add(s);let r=new Se(Oi,zi,t,e);r.layers=this.layers,this.add(r);let o=new Se(Oi,zi,t,e);o.layers=this.layers,this.add(o);let a=new Se(Oi,zi,t,e);a.layers=this.layers,this.add(a);let c=new Se(Oi,zi,t,e);c.layers=this.layers,this.add(c);let l=new Se(Oi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends we{constructor(t=[],e=_i,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Dn});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=sn),new $r(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fe=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),u=this._getHandJoint(l,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wr,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ne=new D,Ji=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ki=class extends on{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ki,Ms=new D,Vi=new D,Hi=new D,Gi=new Et,Ss=new Et,gh=new ie,Rr=new D,bs=new D,Ir=new D,xc=new Et,qa=new Et,_c=new Et,Hs=class extends ge{constructor(t=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vs(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Ji(n,3,0,!1)),ki.setAttribute("uv",new Ji(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Hi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pr(Rr.set(-.5,-.5,0),Hi,o,Vi,s,r),Pr(bs.set(.5,-.5,0),Hi,o,Vi,s,r),Pr(Ir.set(.5,.5,0),Hi,o,Vi,s,r),xc.set(0,0),qa.set(1,0),_c.set(1,1);let a=t.ray.intersectTriangle(Rr,bs,Ir,!1,Ms);if(a===null&&(Pr(bs.set(-.5,.5,0),Hi,o,Vi,s,r),qa.set(0,1),a=t.ray.intersectTriangle(Rr,Ir,bs,!1,Ms),a===null))return;let c=t.ray.origin.distanceTo(Ms);c<t.near||c>t.far||e.push({distance:c,point:Ms.clone(),uv:An.getInterpolation(Ms,Rr,bs,Ir,xc,qa,_c,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pr(i,t,e,n,s,r){Gi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ss.x=r*Gi.x-s*Gi.y,Ss.y=s*Gi.x+r*Gi.y):Ss.copy(Gi),i.copy(t),i.x+=Ss.x,i.y+=Ss.y,i.applyMatrix4(gh)}var Kr=class extends we{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ze,h=ze,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class extends ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wi=new ie,yc=new ie,Lr=[],vc=new pn,Gu=new ie,ws=new Yt,Ts=new Pn,ui=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),vc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(vc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Ts.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),yc.multiplyMatrices(n,Wi),ws.matrixWorld=yc,ws.raycast(t,Lr);for(let o=0,a=Lr.length;o<a;o++){let c=Lr[o];c.instanceId=r,c.object=this,e.push(c)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,Do,cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ya=new D,Wu=new D,Xu=new Wt,dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ya.subVectors(n,e).cross(Wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xu.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new Pn,qu=new Et(.5,.5),Dr=new D,Qi=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],m=r[7],g=r[8],x=r[9],p=r[10],u=r[11],y=r[12],b=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,m-h,u-g,E-y).normalize(),s[1].setComponents(l+o,m+h,u+g,E+y).normalize(),s[2].setComponents(l+a,m+f,u+x,E+b).normalize(),s[3].setComponents(l-a,m-f,u-x,E-b).normalize(),n)s[4].setComponents(c,d,p,v).normalize(),s[5].setComponents(l-c,m-d,u-p,E-v).normalize();else if(s[4].setComponents(l-c,m-d,u-p,E-v).normalize(),e===nn)s[5].setComponents(l+c,m+d,u+p,E+v).normalize();else if(e===Is)s[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);let e=qu.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $n=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mc=new ie,nl=new Ds,Ur=new Pn,Nr=new D,di=class extends ge{constructor(t=new te,e=new $n){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;Mc.copy(s).invert(),nl.copy(t.ray).applyMatrix4(Mc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=l.getX(g);Nr.fromBufferAttribute(f,p),Sc(Nr,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Nr.fromBufferAttribute(f,g),Sc(Nr,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sc(i,t,e,n,s,r,o){let a=nl.distanceSqToPoint(i);if(a<e){let c=new D;nl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fi=class extends we{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends we{constructor(t,e,n=Qn,s,r,o,a=ze,c=ze,l,h=qi,f=1){if(h!==qi&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ws=class extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ts=class i extends te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],m=[],g=0,x=[],p=n/2,u=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(m,2));function y(){let v=new D,E=new D,A=0,C=(e-t)/n;for(let P=0;P<=r;P++){let S=[],_=P/r,R=_*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,B=N*c+a,G=Math.sin(B),H=Math.cos(B);E.x=R*G,E.y=-_*n+p,E.z=R*H,f.push(E.x,E.y,E.z),v.set(G,C,H).normalize(),d.push(v.x,v.y,v.z),m.push(N,1-_),S.push(g++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let _=x[S][P],R=x[S+1][P],U=x[S+1][P+1],N=x[S][P+1];(t>0||S!==0)&&(h.push(_,R,N),A+=3),(e>0||S!==r-1)&&(h.push(R,U,N),A+=3)}l.addGroup(u,A,0),u+=A}function b(v){let E=g,A=new Et,C=new D,P=0,S=v===!0?t:e,_=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*_,0),d.push(0,_,0),m.push(.5,.5),g++;let R=g;for(let U=0;U<=s;U++){let B=U/s*c+a,G=Math.cos(B),H=Math.sin(B);C.x=S*H,C.y=p*_,C.z=S*G,f.push(C.x,C.y,C.z),d.push(0,_,0),A.x=G*.5+.5,A.y=H*.5*_+.5,m.push(A.x,A.y),g++}for(let U=0;U<s;U++){let N=E+U,B=R+U;v===!0?h.push(B,B+1,N):h.push(B+1,B,N),P+=3}l.addGroup(u,P,v===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var es=class i extends te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new D,v=new D,E=new D;for(let A=0;A<e.length;A+=3)m(e[A+0],b),m(e[A+1],v),m(e[A+2],E),c(b,v,E,y)}function c(y,b,v,E){let A=E+1,C=[];for(let P=0;P<=A;P++){C[P]=[];let S=y.clone().lerp(v,P/A),_=b.clone().lerp(v,P/A),R=A-P;for(let U=0;U<=R;U++)U===0&&P===A?C[P][U]=S:C[P][U]=S.clone().lerp(_,U/R)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let _=Math.floor(S/2);S%2===0?(d(C[P][_+1]),d(C[P+1][_]),d(C[P][_])):(d(C[P][_+1]),d(C[P+1][_+1]),d(C[P+1][_]))}}function l(y){let b=new D;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new D;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=p(y)/2/Math.PI+.5,E=u(y)/Math.PI+.5;o.push(v,1-E)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],E=o[y+4],A=Math.max(b,v,E),C=Math.min(b,v,E);A>.9&&C<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){let y=new D,b=new D,v=new D,E=new D,A=new Et,C=new Et,P=new Et;for(let S=0,_=0;S<r.length;S+=9,_+=6){y.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),E.copy(y).add(b).add(v).divideScalar(3);let R=p(E);x(A,_+0,y,R),x(C,_+2,b,R),x(P,_+4,v,R)}}function x(y,b,v,E){E<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Xs=class i extends es{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $e=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Et:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new ie;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends $e{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jr=class extends qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fr=new D,Za=new Sl,$a=new Sl,Ja=new Sl,ns=class extends $e{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fr.subVectors(s[0],s[1]).add(s[0]),l=Fr);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Za.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,p),$a.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,p),Ja.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),$a.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ja.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Za.calc(c),$a.calc(c),Ja.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Yu(i,t){let e=1-i;return e*e*t}function Zu(i,t){return 2*(1-i)*i*t}function $u(i,t){return i*i*t}function Es(i,t,e,n){return Yu(i,t)+Zu(i,e)+$u(i,n)}function Ju(i,t){let e=1-i;return e*e*e*t}function Ku(i,t){let e=1-i;return 3*e*e*i*t}function ju(i,t){return 3*(1-i)*i*i*t}function Qu(i,t){return i*i*i*t}function As(i,t,e,n,s){return Ju(i,t)+Ku(i,e)+ju(i,n)+Qu(i,s)}var Qr=class extends $e{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(t,s.x,r.x,o.x,a.x),As(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends $e{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(t,s.x,r.x,o.x,a.x),As(t,s.y,r.y,o.y,a.y),As(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends $e{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends $e{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends $e{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ys=class extends $e{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y),Es(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends $e{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(bc(a,c.x,l.x,h.x,f.x),bc(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},td=Object.freeze({__proto__:null,ArcCurve:jr,CatmullRomCurve3:ns,CubicBezierCurve:Qr,CubicBezierCurve3:to,EllipseCurve:qs,LineCurve:eo,LineCurve3:no,QuadraticBezierCurve:io,QuadraticBezierCurve3:Ys,SplineCurve:so});var is=class i extends es{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pi=class i extends es{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Te=class i extends te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,m=[],g=[],x=[],p=[];for(let u=0;u<h;u++){let y=u*d-o;for(let b=0;b<l;b++){let v=b*f-r;g.push(v,-y,0),x.push(0,0,1),p.push(b/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<a;y++){let b=y+l*u,v=y+l*(u+1),E=y+1+l*(u+1),A=y+1+l*u;m.push(b,v,A),m.push(v,E,A)}this.setIndex(m),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var an=class i extends te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new D,d=new D,m=[],g=[],x=[],p=[];for(let u=0;u<=n;u++){let y=[],b=u/n,v=0;u===0&&o===0?v=.5/e:u===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let A=E/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(A+v,1-b),y.push(l++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let b=h[u][y+1],v=h[u][y],E=h[u+1][y],A=h[u+1][y+1];(u!==0||o>0)&&m.push(b,v,A),(u!==n-1||c<Math.PI)&&m.push(v,E,A)}this.setIndex(m),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mi=class i extends te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,f=new D,d=new D;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,y=(s+1)*m+g;o.push(x,p,y),o.push(p,u,y)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zs=class i extends te{constructor(t=new Ys(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new Et,h=new D,f=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(m,2));function x(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),y(),u()}function p(b){h=t.getPointAt(b/e,h);let v=o.normals[b],E=o.binormals[b];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,P=Math.sin(C),S=-Math.cos(C);c.x=S*v.x+P*E.x,c.y=S*v.y+P*E.y,c.z=S*v.z+P*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let E=(s+1)*(b-1)+(v-1),A=(s+1)*b+(v-1),C=(s+1)*b+v,P=(s+1)*(b-1)+v;g.push(E,A,P),g.push(A,C,P)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)l.x=b/e,l.y=v/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new td[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ln=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ee=class extends on{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ro=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oo=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ja,endingEnd:ja}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qa:r=t,a=2*e-n;break;case tl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qa:o=t,c=2*n-e;break;case tl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,u=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-m)*p+(1.5+m)*x+.5*g,v=m*p-m*x;for(let E=0;E!==a;++E)r[E]=u*o[h+E]+y*o[l+E]+b*o[c+E]+v*o[f+E];return r}},lo=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},co=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},We=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case Gr:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Or}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ed(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};We.prototype.ValueTypeName="";We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=Gr;var Jn=class extends We{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Cs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="color";var uo=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="number";var fo=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},$s=class extends We{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends We{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Cs;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xh=new mo,go=class{constructor(t){this.manager=t!==void 0?t:xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ks=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ka=new ie,wc=new D,Tc=new D,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(wc),Tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tc),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xi=class extends Bs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sl=class extends il{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xo=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bl="\\[\\]\\.:\\/",nd=new RegExp("["+bl+"]","g"),wl="[^"+bl+"]",id="[^"+bl.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",wl),rd=/(WCOD+)?/.source.replace("WCOD",id),od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),ld=new RegExp("^"+sd+rd+od+ad+"$"),cd=["material","materials","bones","map"],rl=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nd,"")}static parseTrackName(t){let e=ld.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=rl;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j0=new Float32Array(1);function Tl(i,t,e,n){let s=hd(n);switch(e){case ml:return i*t;case Do:return i*t/s.components*s.byteLength;case Uo:return i*t/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case No:return i*t*2/s.components*s.byteLength;case gl:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case ra:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case aa:case la:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hd(i){switch(i){case ln:case ul:return{byteLength:1,components:1};case ss:case dl:case rs:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Qn:case Io:case cn:return{byteLength:4,components:1};case fl:case pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function md(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xd=`#ifdef USE_ALPHAHASH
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
#endif`,_d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wd=`#ifdef USE_BATCHING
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
#endif`,Td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zd=`#define PI 3.141592653589793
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
} // validated`,kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,If=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zf=`#ifdef USE_NORMALMAP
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
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,bp=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,Tp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,zp=`#define PHONG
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
}`,kp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Wp=`uniform float size;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:gd,alphahash_pars_fragment:xd,alphamap_fragment:_d,alphamap_pars_fragment:yd,alphatest_fragment:vd,alphatest_pars_fragment:Md,aomap_fragment:Sd,aomap_pars_fragment:bd,batching_pars_vertex:wd,batching_vertex:Td,begin_vertex:Ed,beginnormal_vertex:Ad,bsdfs:Cd,iridescence_fragment:Rd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Ud,color_fragment:Nd,color_pars_fragment:Fd,color_pars_vertex:Bd,color_vertex:Od,common:zd,cube_uv_reflection_fragment:kd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Hd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:qd,colorspace_pars_fragment:Yd,envmap_fragment:Zd,envmap_common_pars_fragment:$d,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:jd,fog_vertex:Qd,fog_pars_vertex:tf,fog_fragment:ef,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:of,lights_lambert_pars_fragment:af,lights_pars_begin:lf,lights_toon_fragment:hf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:xf,lights_fragment_end:_f,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:Sf,map_fragment:bf,map_pars_fragment:wf,map_particle_fragment:Tf,map_particle_pars_fragment:Ef,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Rf,morphcolor_vertex:If,morphnormal_vertex:Pf,morphtarget_pars_vertex:Lf,morphtarget_vertex:Df,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Ff,normal_pars_vertex:Bf,normal_vertex:Of,normalmap_pars_fragment:zf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Gf,opaque_fragment:Wf,packing:Xf,premultiplied_alpha_fragment:qf,project_vertex:Yf,dithering_fragment:Zf,dithering_pars_fragment:$f,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:Qf,shadowmap_vertex:tp,shadowmask_pars_fragment:ep,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:op,specularmap_pars_fragment:ap,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:xp,backgroundCube_vert:_p,backgroundCube_frag:yp,cube_vert:vp,cube_frag:Mp,depth_vert:Sp,depth_frag:bp,distanceRGBA_vert:wp,distanceRGBA_frag:Tp,equirect_vert:Ep,equirect_frag:Ap,linedashed_vert:Cp,linedashed_frag:Rp,meshbasic_vert:Ip,meshbasic_frag:Pp,meshlambert_vert:Lp,meshlambert_frag:Dp,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Fp,meshnormal_frag:Bp,meshphong_vert:Op,meshphong_frag:zp,meshphysical_vert:kp,meshphysical_frag:Vp,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:Wp,points_frag:Xp,shadow_vert:qp,shadow_frag:Yp,sprite_vert:Zp,sprite_frag:$p},vt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},gn={basic:{uniforms:Le([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Le([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Le([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Le([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Le([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Le([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Le([vt.points,vt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Le([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Le([vt.common,vt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Le([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Le([vt.sprite,vt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Le([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Le([vt.lights,vt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};gn.physical={uniforms:Le([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var da={r:0,b:0,g:0},Mi=new Ze,Jp=new ie;function Kp(i,t,e,n,s,r,o){let a=new Bt(0),c=r===!0?0:1,l,h,f=null,d=0,m=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,E=g(b);E===null?u(a,c):E&&E.isColor&&(u(E,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===Qs)?(h===void 0&&(h=new Yt(new Zn(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:vi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(v.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(Mi)),h.material.toneMapped=Kt.getTransfer(E.colorSpace)!==ne,(f!==E||d!==E.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Yt(new Te(2,2),new Pe({name:"BackgroundMaterial",uniforms:vi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(E.colorSpace)!==ne,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,v){b.getRGB(da,Ml(i)),n.buffers.color.setClear(da.r,da.g,da.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,u(a,c)},render:x,addToRenderList:p,dispose:y}}function jp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,R,U,N,B){let G=!1,H=f(N,U,R);r!==H&&(r=H,l(r.object)),G=m(_,N,U,B),G&&g(_,N,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(_,R,U,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,R,U){let N=U.wireframe===!0,B=n[_.id];B===void 0&&(B={},n[_.id]=B);let G=B[R.id];G===void 0&&(G={},B[R.id]=G);let H=G[N];return H===void 0&&(H=d(c()),G[N]=H),H}function d(_){let R=[],U=[],N=[];for(let B=0;B<e;B++)R[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:N,object:_,attributes:{},index:null}}function m(_,R,U,N){let B=r.attributes,G=R.attributes,H=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let lt=B[W],yt=G[W];if(yt===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(yt=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(yt=_.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(_,R,U,N){let B={},G=R.attributes,H=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let lt=G[W];lt===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),B[W]=yt,H++}r.attributes=B,r.attributesNum=H,r.index=N}function x(){let _=r.newAttributes;for(let R=0,U=_.length;R<U;R++)_[R]=0}function p(_){u(_,0)}function u(_,R){let U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[_]=1,N[_]===0&&(i.enableVertexAttribArray(_),N[_]=1),B[_]!==R&&(i.vertexAttribDivisor(_,R),B[_]=R)}function y(){let _=r.newAttributes,R=r.enabledAttributes;for(let U=0,N=R.length;U<N;U++)R[U]!==_[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function b(_,R,U,N,B,G,H){H===!0?i.vertexAttribIPointer(_,R,U,B,G):i.vertexAttribPointer(_,R,U,N,B,G)}function v(_,R,U,N){x();let B=N.attributes,G=U.getAttributes(),H=R.defaultAttributeValues;for(let Q in G){let W=G[Q];if(W.location>=0){let st=B[Q];if(st===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){let lt=st.normalized,yt=st.itemSize,bt=t.get(st);if(bt===void 0)continue;let X=bt.buffer,it=bt.type,K=bt.bytesPerElement,k=it===i.INT||it===i.UNSIGNED_INT||st.gpuType===Io;if(st.isInterleavedBufferAttribute){let $=st.data,Y=$.stride,ot=st.offset;if($.isInstancedInterleavedBuffer){for(let nt=0;nt<W.locationSize;nt++)u(W.location+nt,$.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let nt=0;nt<W.locationSize;nt++)b(W.location+nt,yt/W.locationSize,it,lt,Y*K,(ot+yt/W.locationSize*nt)*K,k)}else{if(st.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)u(W.location+$,st.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let $=0;$<W.locationSize;$++)p(W.location+$);i.bindBuffer(i.ARRAY_BUFFER,X);for(let $=0;$<W.locationSize;$++)b(W.location+$,yt/W.locationSize,it,lt,yt*K,yt/W.locationSize*$*K,k)}}else if(H!==void 0){let lt=H[Q];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(W.location,lt);break;case 3:i.vertexAttrib3fv(W.location,lt);break;case 4:i.vertexAttrib4fv(W.location,lt);break;default:i.vertexAttrib1fv(W.location,lt)}}}}y()}function E(){P();for(let _ in n){let R=n[_];for(let U in R){let N=R[U];for(let B in N)h(N[B].object),delete N[B];delete R[U]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let U in R){let N=R[U];for(let B in N)h(N[B].object),delete N[B];delete R[U]}delete n[_.id]}function C(_){for(let R in n){let U=n[R];if(U[_.id]===void 0)continue;let N=U[_.id];for(let B in N)h(N[B].object),delete N[B];delete U[_.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Qp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];e.update(m,n,1)}function c(l,h,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Je&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function em(i){let t=this,e=null,n=0,s=!1,r=!1,o=new dn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,b=y*4,v=u.clippingState||null;c.value=v,v=h(g,d,b,m);for(let E=0;E!==b;++E)v[E]=e[E];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let u=m+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<u)&&(p=new Float32Array(u));for(let b=0,v=m;b!==x;++b,v+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function nm(i){let t=new WeakMap;function e(o,a){return a===Ao?o.mapping=_i:a===Co&&(o.mapping=yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ao||a===Co)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cs=4,_h=[.125,.215,.35,.446,.526,.582],wi=20,El=new xi,yh=new Bt,Al=null,Cl=0,Rl=0,Il=!1,bi=(1+Math.sqrt(5))/2,ls=1/bi,vh=[new D(-bi,ls,0),new D(bi,ls,0),new D(-ls,0,bi),new D(ls,0,bi),new D(0,bi,-ls),new D(0,bi,ls),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],im=new D,ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=im}=r;Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,Cl,Rl),this._renderer.xr.enabled=Il,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_i||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:rs,format:Je,colorSpace:hi,depthBuffer:!1},s=Mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(r)),this._blurMaterial=rm(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,El)}_sceneToCubeUV(t,e,n,s,r){let c=new Se(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(yh),f.toneMapping=Nn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new _e({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),p=new Yt(new Zn,x),u=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,u=!0):(x.color.copy(yh),u=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;fa(s,v*E,b>2?E:0,E,E),f.setRenderTarget(s),u&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_i||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;fa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,El)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vh[(s-r-1)%vh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Yt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*wi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):wi;p>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wi}`);let u=[],y=0;for(let C=0;C<wi;++C){let P=C/x,S=Math.exp(-P*P/2);u.push(S),C===0?y+=S:C<p&&(y+=2*S)}for(let C=0;C<u.length;C++)u[C]=u[C]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[s],E=3*v*(s>b-cs?s-b+cs:0),A=4*(this._cubeSize-v);fa(e,E,A,3*v,2*v),c.setRenderTarget(e),c.render(f,El)}};function sm(i){let t=[],e=[],n=[],s=i,r=i-cs+1+_h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-cs?c=_h[o-i+cs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,x=3,p=2,u=1,y=new Float32Array(x*g*m),b=new Float32Array(p*g*m),v=new Float32Array(u*g*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,P=A>2?0:-1,S=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(S,x*g*A),b.set(d,p*g*A);let _=[A,A,A,A,A,A];v.set(_,u*g*A)}let E=new te;E.setAttribute("position",new ue(y,x)),E.setAttribute("uv",new ue(b,p)),E.setAttribute("faceIndex",new ue(v,u)),t.push(E),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mh(i,t,e){let n=new Be(i,t,e);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rm(i,t,e){let n=new Float32Array(wi),s=new D(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Sh(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function bh(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function om(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ao||c===Co,h=c===_i||c===yi;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ma(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ma(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function am(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lm(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER)}function l(f){let d=[],m=f.index,g=f.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let b=0,v=y.length;b<v;b+=3){let E=y[b+0],A=y[b+1],C=y[b+2];d.push(E,A,A,C,C,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let E=b+0,A=b+1,C=b+2;d.push(E,A,A,C,C,E)}}else return;let p=new(vl(d)?Fs:Ns)(d,1);p.version=x;let u=r.get(f);u&&t.remove(u),r.set(f,p)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function cm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function l(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*o,g),e.update(m,n,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function f(d,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)l(d[u]/o,m[u],x[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let u=0;for(let y=0;y<g;y++)u+=m[y]*x[y];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function um(i,t,e){let n=new WeakMap,s=new pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*E*4*f),C=new Ls(A,v,E,f);C.type=cn,C.needsUpdate=!0;let P=b*4;for(let _=0;_<f;_++){let R=p[_],U=u[_],N=y[_],B=v*E*4*_;for(let G=0;G<R.count;G++){let H=G*P;m===!0&&(s.fromBufferAttribute(R,G),A[B+H+0]=s.x,A[B+H+1]=s.y,A[B+H+2]=s.z,A[B+H+3]=0),g===!0&&(s.fromBufferAttribute(U,G),A[B+H+4]=s.x,A[B+H+5]=s.y,A[B+H+6]=s.z,A[B+H+7]=0),x===!0&&(s.fromBufferAttribute(N,G),A[B+H+8]=s.x,A[B+H+9]=s.y,A[B+H+10]=s.z,A[B+H+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Et(v,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Hh=new we,wh=new Gs(1,1),Gh=new Ls,Wh=new Zr,Xh=new Os,Th=[],Eh=[],Ah=new Float32Array(16),Ch=new Float32Array(9),Rh=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),ve(e,n)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;Ch.set(n),i.uniformMatrix3fv(this.addr,!1,Ch),ve(e,n)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),ve(e,n)}}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wh.compareFunction=_l,r=wh):r=Hh,e.setTexture2D(t||r,s)}function Rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xh,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gh,s)}function Lm(i){switch(i){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return _m;case 35676:return ym;case 5124:case 35670:return vm;case 35667:case 35671:return Mm;case 35668:case 35672:return Sm;case 35669:case 35673:return bm;case 5125:return wm;case 36294:return Tm;case 36295:return Em;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Pm}}function Dm(i,t){i.uniform1fv(this.addr,t)}function Um(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Nm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Fm(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Bm(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Om(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zm(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function km(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Hm(i,t){i.uniform3iv(this.addr,t)}function Gm(i,t){i.uniform4iv(this.addr,t)}function Wm(i,t){i.uniform1uiv(this.addr,t)}function Xm(i,t){i.uniform2uiv(this.addr,t)}function qm(i,t){i.uniform3uiv(this.addr,t)}function Ym(i,t){i.uniform4uiv(this.addr,t)}function Zm(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hh,r[o])}function $m(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wh,r[o])}function Jm(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xh,r[o])}function Km(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gh,r[o])}function jm(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Bm;case 35675:return Om;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lm(e.type)}},Dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jm(e.type)}},Ul=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function Qm(i,t,e){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),o=Pl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ih(e,l===void 0?new Ll(a,i,t):new Dl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ul(a),Ih(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t0=37297,e0=0;function n0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lh=new Wt;function i0(i){Kt._getMatrix(Lh,Kt.workingColorSpace,i);let t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Rs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n0(i.getShaderSource(t),a)}else return r}function s0(i,t){let e=i0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r0(i,t){let e;switch(t){case Zc:e="Linear";break;case $c:e="Reinhard";break;case Jc:e="Cineon";break;case Kc:e="ACESFilmic";break;case Qc:e="AgX";break;case th:e="Neutral";break;case jc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new D;function o0(){Kt.getLuminanceCoefficients(pa);let i=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function l0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function rr(i){return i!==""}function Uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(h0,d0)}var u0=new Map;function d0(i,t){let e=qt[t];if(e===void 0){let n=u0.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nl(e)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(f0,p0)}function p0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function m0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===al?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_o?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function g0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _i:case yi:t="ENVMAP_TYPE_CUBE";break;case Qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yi&&(t="ENVMAP_MODE_REFRACTION"),t}function _0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eo:t="ENVMAP_BLENDING_MULTIPLY";break;case qc:t="ENVMAP_BLENDING_MIX";break;case Yc:t="ENVMAP_BLENDING_ADD";break}return t}function y0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function v0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=m0(e),l=g0(e),h=x0(e),f=_0(e),d=y0(e),m=a0(e),g=l0(r),x=s.createProgram(),p,u,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),u.length>0&&(u+=`
`)):(p=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),u=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?r0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,s0("linearToOutputTexel",e.outputColorSpace),o0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=Nl(o),o=Uh(o,e),o=Nh(o,e),a=Nl(a),a=Uh(a,e),a=Nh(a,e),o=Fh(o),a=Fh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=y+p+o,v=y+u+a,E=Ph(s,s.VERTEX_SHADER,b),A=Ph(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(A)||"",G=U.trim(),H=N.trim(),Q=B.trim(),W=!0,st=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,A);else{let lt=Dh(s,E,"vertex"),yt=Dh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+lt+`
`+yt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||Q==="")&&(st=!1);st&&(R.diagnostics={runnable:W,programLog:G,vertexShader:{log:H,prefix:p},fragmentShader:{log:Q,prefix:u}})}s.deleteShader(E),s.deleteShader(A),P=new hs(s,x),S=c0(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,t0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var M0=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bl(t),e.set(t,n)),n}},Bl=class{constructor(t){this.id=M0++,this.code=t,this.usedTimes=0}};function S0(i,t,e,n,s,r,o){let a=new Us,c=new Fl,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,_,R,U,N){let B=U.fog,G=N.geometry,H=S.isMeshStandardMaterial?U.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),W=Q&&Q.mapping===Qs?Q.image.height:null,st=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=lt!==void 0?lt.length:0,bt=0;G.morphAttributes.position!==void 0&&(bt=1),G.morphAttributes.normal!==void 0&&(bt=2),G.morphAttributes.color!==void 0&&(bt=3);let X,it,K,k;if(st){let Qt=gn[st];X=Qt.vertexShader,it=Qt.fragmentShader}else X=S.vertexShader,it=S.fragmentShader,c.update(S),K=c.getVertexShaderID(S),k=c.getFragmentShaderID(S);let $=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),ot=N.isInstancedMesh===!0,nt=N.isBatchedMesh===!0,gt=!!S.map,L=!!S.matcap,T=!!Q,at=!!S.aoMap,xt=!!S.lightMap,tt=!!S.bumpMap,ct=!!S.normalMap,Dt=!!S.displacementMap,mt=!!S.emissiveMap,Rt=!!S.metalnessMap,Jt=!!S.roughnessMap,ee=S.anisotropy>0,I=S.clearcoat>0,M=S.dispersion>0,V=S.iridescence>0,j=S.sheen>0,rt=S.transmission>0,q=ee&&!!S.anisotropyMap,Ct=I&&!!S.clearcoatMap,pt=I&&!!S.clearcoatNormalMap,Pt=I&&!!S.clearcoatRoughnessMap,Ut=V&&!!S.iridescenceMap,dt=V&&!!S.iridescenceThicknessMap,wt=j&&!!S.sheenColorMap,kt=j&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,Mt=!!S.specularColorMap,Xt=!!S.specularIntensityMap,F=rt&&!!S.transmissionMap,ft=rt&&!!S.thicknessMap,_t=!!S.gradientMap,At=!!S.alphaMap,ht=S.alphaTest>0,et=!!S.alphaHash,Lt=!!S.extensions,Ht=Nn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let ae={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:X,fragmentShader:it,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:nt,batchingColor:nt&&N._colorsTexture!==null,instancing:ot,instancingColor:ot&&N.instanceColor!==null,instancingMorph:ot&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:hi,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:L,envMap:T,envMapMode:T&&Q.mapping,envMapCubeUVHeight:W,aoMap:at,lightMap:xt,bumpMap:tt,normalMap:ct,displacementMap:d&&Dt,emissiveMap:mt,normalMapObjectSpace:ct&&S.normalMapType===sh,normalMapTangentSpace:ct&&S.normalMapType===ua,metalnessMap:Rt,roughnessMap:Jt,anisotropy:ee,anisotropyMap:q,clearcoat:I,clearcoatMap:Ct,clearcoatNormalMap:pt,clearcoatRoughnessMap:Pt,dispersion:M,iridescence:V,iridescenceMap:Ut,iridescenceThicknessMap:dt,sheen:j,sheenColorMap:wt,sheenRoughnessMap:kt,specularMap:Nt,specularColorMap:Mt,specularIntensityMap:Xt,transmission:rt,transmissionMap:F,thicknessMap:ft,gradientMap:_t,opaque:S.transparent===!1&&S.blending===li&&S.alphaToCoverage===!1,alphaMap:At,alphaTest:ht,alphaHash:et,combine:S.combine,mapUv:gt&&x(S.map.channel),aoMapUv:at&&x(S.aoMap.channel),lightMapUv:xt&&x(S.lightMap.channel),bumpMapUv:tt&&x(S.bumpMap.channel),normalMapUv:ct&&x(S.normalMap.channel),displacementMapUv:Dt&&x(S.displacementMap.channel),emissiveMapUv:mt&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:Jt&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:Ct&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(S.sheenRoughnessMap.channel),specularMapUv:Nt&&x(S.specularMap.channel),specularColorMapUv:Mt&&x(S.specularColorMap.channel),specularIntensityMapUv:Xt&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:ft&&x(S.thicknessMap.channel),alphaMapUv:At&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ct||ee),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(gt||At),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:bt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===he,flipSided:S.side===Ae,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function u(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)_.push(R),_.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(_,S),b(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let _=g[S.type],R;if(_){let U=gn[_];R=mh.clone(U.uniforms)}else R=S.uniforms;return R}function E(S,_){let R;for(let U=0,N=h.length;U<N;U++){let B=h[U];if(B.cacheKey===_){R=B,++R.usedTimes;break}}return R===void 0&&(R=new v0(i,_,S,r),h.push(R)),R}function A(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function b0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,m,g,x,p){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=p),t++,u}function a(f,d,m,g,x,p){let u=o(f,d,m,g,x,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(f,d,m,g,x,p){let u=o(f,d,m,g,x,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||w0),n.length>1&&n.sort(d||Oh),s.length>1&&s.sort(d||Oh)}function h(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function T0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zh,i.set(n,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function E0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function A0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C0=0;function R0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I0(i){let t=new E0,e=A0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ie,o=new ie;function a(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,x=0,p=0,u=0,y=0,b=0,v=0,E=0,A=0,C=0;l.sort(R0);for(let S=0,_=l.length;S<_;S++){let R=l[S],U=R.color,N=R.intensity,B=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*N,f+=U.g*N,d+=U.b*N;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],N);C++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=H,m++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(N),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;let Q=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,Q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=Q.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(U).multiplyScalar(N),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=H,p++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Q=R.shadow,W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=H,g++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(N),H.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[u]=H,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==u||P.numDirectionalShadows!==y||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=u,P.numDirectionalShadows=y,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=C,n.version=C0++)}function c(l,h){let f=0,d=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let b=l[u];if(b.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(b.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function kh(i){let t=new I0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function P0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kh(i),t.set(s,[a])):r>=o.length?(a=new kh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`;function U0(i,t,e){let n=new Qi,s=new Et,r=new Et,o=new pe,a=new ro({depthPacking:ih}),c=new oo,l={},h=e.maxTextureSize,f={[Rn]:Ae,[Ae]:Rn,[he]:he},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:L0,fragmentShader:D0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new te;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let u=this.type;this.render=function(A,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Dn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=u!==mn&&this.type===mn,B=u===mn&&this.type!==mn;for(let G=0,H=A.length;G<H;G++){let Q=A[G],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||N===!0||B===!0){let yt=this.type!==mn?{minFilter:ze,magFilter:ze}:{};W.map!==null&&W.map.dispose(),W.map=new Be(s.x,s.y,yt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let lt=W.getViewportCount();for(let yt=0;yt<lt;yt++){let bt=W.getViewport(yt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),U.viewport(o),W.updateMatrices(Q,yt),n=W.getFrustum(),v(C,P,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===mn&&y(W,P),W.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(S,_,R)};function y(A,C){let P=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Be(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,P,m,x,null)}function b(A,C,P,S){let _=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=P.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=_.uuid,N=C.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let G=B[N];G===void 0&&(G=_.clone(),B[N]=G,C.addEventListener("dispose",E)),_=G}if(_.visible=C.visible,_.wireframe=C.wireframe,S===mn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:f[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=i.properties.get(_);U.light=P}return _}function v(A,C,P,S,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===mn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let N=t.update(A),B=A.material;if(Array.isArray(B)){let G=N.groups;for(let H=0,Q=G.length;H<Q;H++){let W=G[H],st=B[W.materialIndex];if(st&&st.visible){let lt=b(A,st,S,_);A.onBeforeShadow(i,A,C,P,N,lt,W),i.renderBufferDirect(P,null,N,lt,A,W),A.onAfterShadow(i,A,C,P,N,lt,W)}}}else if(B.visible){let G=b(A,B,S,_);A.onBeforeShadow(i,A,C,P,N,G,null),i.renderBufferDirect(P,null,N,G,A,null),A.onAfterShadow(i,A,C,P,N,G,null)}}let U=A.children;for(let N=0,B=U.length;N<B;N++)v(U[N],C,P,S,_)}function E(A){A.target.removeEventListener("dispose",E);for(let P in l){let S=l[P],_=A.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var N0={[yo]:vo,[Mo]:wo,[So]:To,[ci]:bo,[vo]:yo,[wo]:Mo,[To]:So,[bo]:ci};function F0(i,t){function e(){let F=!1,ft=new pe,_t=null,At=new pe(0,0,0,0);return{setMask:function(ht){_t!==ht&&!F&&(i.colorMask(ht,ht,ht,ht),_t=ht)},setLocked:function(ht){F=ht},setClear:function(ht,et,Lt,Ht,ae){ae===!0&&(ht*=Ht,et*=Ht,Lt*=Ht),ft.set(ht,et,Lt,Ht),At.equals(ft)===!1&&(i.clearColor(ht,et,Lt,Ht),At.copy(ft))},reset:function(){F=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,_t=null,At=null,ht=null;return{setReversed:function(et){if(ft!==et){let Lt=t.get("EXT_clip_control");et?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ft=et;let Ht=ht;ht=null,this.setClear(Ht)}},getReversed:function(){return ft},setTest:function(et){et?$(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(et){_t!==et&&!F&&(i.depthMask(et),_t=et)},setFunc:function(et){if(ft&&(et=N0[et]),At!==et){switch(et){case yo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case ci:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=et}},setLocked:function(et){F=et},setClear:function(et){ht!==et&&(ft&&(et=1-et),i.clearDepth(et),ht=et)},reset:function(){F=!1,_t=null,At=null,ht=null,ft=!1}}}function s(){let F=!1,ft=null,_t=null,At=null,ht=null,et=null,Lt=null,Ht=null,ae=null;return{setTest:function(Qt){F||(Qt?$(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Qt){ft!==Qt&&!F&&(i.stencilMask(Qt),ft=Qt)},setFunc:function(Qt,Mn,un){(_t!==Qt||At!==Mn||ht!==un)&&(i.stencilFunc(Qt,Mn,un),_t=Qt,At=Mn,ht=un)},setOp:function(Qt,Mn,un){(et!==Qt||Lt!==Mn||Ht!==un)&&(i.stencilOp(Qt,Mn,un),et=Qt,Lt=Mn,Ht=un)},setLocked:function(Qt){F=Qt},setClear:function(Qt){ae!==Qt&&(i.clearStencil(Qt),ae=Qt)},reset:function(){F=!1,ft=null,_t=null,At=null,ht=null,et=null,Lt=null,Ht=null,ae=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,m=[],g=null,x=!1,p=null,u=null,y=null,b=null,v=null,E=null,A=null,C=new Bt(0,0,0),P=0,S=!1,_=null,R=null,U=null,N=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let st=null,lt={},yt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),X=new pe().fromArray(yt),it=new pe().fromArray(bt);function K(F,ft,_t,At){let ht=new Uint8Array(4),et=i.createTexture();i.bindTexture(F,et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<_t;Lt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(ft+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return et}let k={};k[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(ci),tt(!1),ct(ol),$(i.CULL_FACE),at(Dn);function $(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Y(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ot(F,ft){return f[F]!==ft?(i.bindFramebuffer(F,ft),f[F]=ft,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ft),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function nt(F,ft){let _t=m,At=!1;if(F){_t=d.get(ft),_t===void 0&&(_t=[],d.set(ft,_t));let ht=F.textures;if(_t.length!==ht.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Lt=ht.length;et<Lt;et++)_t[et]=i.COLOR_ATTACHMENT0+et;_t.length=ht.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function gt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let L={[Yn]:i.FUNC_ADD,[Rc]:i.FUNC_SUBTRACT,[Ic]:i.FUNC_REVERSE_SUBTRACT};L[Pc]=i.MIN,L[Lc]=i.MAX;let T={[Dc]:i.ZERO,[Uc]:i.ONE,[Nc]:i.SRC_COLOR,[zr]:i.SRC_ALPHA,[Vc]:i.SRC_ALPHA_SATURATE,[zc]:i.DST_COLOR,[Bc]:i.DST_ALPHA,[Fc]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Oc]:i.ONE_MINUS_DST_ALPHA,[Hc]:i.CONSTANT_COLOR,[Gc]:i.ONE_MINUS_CONSTANT_COLOR,[Wc]:i.CONSTANT_ALPHA,[Xc]:i.ONE_MINUS_CONSTANT_ALPHA};function at(F,ft,_t,At,ht,et,Lt,Ht,ae,Qt){if(F===Dn){x===!0&&(Y(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),F!==Cc){if(F!==p||Qt!==S){if((u!==Yn||v!==Yn)&&(i.blendEquation(i.FUNC_ADD),u=Yn,v=Yn),Qt)switch(F){case li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,b=null,E=null,A=null,C.set(0,0,0),P=0,p=F,S=Qt}return}ht=ht||ft,et=et||_t,Lt=Lt||At,(ft!==u||ht!==v)&&(i.blendEquationSeparate(L[ft],L[ht]),u=ft,v=ht),(_t!==y||At!==b||et!==E||Lt!==A)&&(i.blendFuncSeparate(T[_t],T[At],T[et],T[Lt]),y=_t,b=At,E=et,A=Lt),(Ht.equals(C)===!1||ae!==P)&&(i.blendColor(Ht.r,Ht.g,Ht.b,ae),C.copy(Ht),P=ae),p=F,S=!1}function xt(F,ft){F.side===he?Y(i.CULL_FACE):$(i.CULL_FACE);let _t=F.side===Ae;ft&&(_t=!_t),tt(_t),F.blending===li&&F.transparent===!1?at(Dn):at(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let At=F.stencilWrite;a.setTest(At),At&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),mt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function ct(F){F!==Ec?($(i.CULL_FACE),F!==R&&(F===ol?i.cullFace(i.BACK):F===Ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),R=F}function Dt(F){F!==U&&(H&&i.lineWidth(F),U=F)}function mt(F,ft,_t){F?($(i.POLYGON_OFFSET_FILL),(N!==ft||B!==_t)&&(i.polygonOffset(ft,_t),N=ft,B=_t)):Y(i.POLYGON_OFFSET_FILL)}function Rt(F){F?$(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Jt(F){F===void 0&&(F=i.TEXTURE0+G-1),st!==F&&(i.activeTexture(F),st=F)}function ee(F,ft,_t){_t===void 0&&(st===null?_t=i.TEXTURE0+G-1:_t=st);let At=lt[_t];At===void 0&&(At={type:void 0,texture:void 0},lt[_t]=At),(At.type!==F||At.texture!==ft)&&(st!==_t&&(i.activeTexture(_t),st=_t),i.bindTexture(F,ft||k[F]),At.type=F,At.texture=ft)}function I(){let F=lt[st];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(F){X.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function kt(F){it.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),it.copy(F))}function Nt(F,ft){let _t=l.get(ft);_t===void 0&&(_t=new WeakMap,l.set(ft,_t));let At=_t.get(F);At===void 0&&(At=i.getUniformBlockIndex(ft,F.name),_t.set(F,At))}function Mt(F,ft){let At=l.get(ft).get(F);c.get(ft)!==At&&(i.uniformBlockBinding(ft,At,F.__bindingPointIndex),c.set(ft,At))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,lt={},f={},d=new WeakMap,m=[],g=null,x=!1,p=null,u=null,y=null,b=null,v=null,E=null,A=null,C=new Bt(0,0,0),P=0,S=!1,_=null,R=null,U=null,N=null,B=null,X.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Y,bindFramebuffer:ot,drawBuffers:nt,useProgram:gt,setBlending:at,setMaterial:xt,setFlipSided:tt,setCullFace:ct,setLineWidth:Dt,setPolygonOffset:mt,setScissorTest:Rt,activeTexture:Jt,bindTexture:ee,unbindTexture:I,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Ut,texImage3D:dt,updateUBOMapping:Nt,uniformBlockBinding:Mt,texStorage2D:pt,texStorage3D:Pt,texSubImage2D:j,texSubImage3D:rt,compressedTexSubImage2D:q,compressedTexSubImage3D:Ct,scissor:wt,viewport:kt,reset:Xt}}function B0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):Ps("canvas")}function x(I,M,V){let j=1,rt=ee(I);if((rt.width>V||rt.height>V)&&(j=V/Math.max(rt.width,rt.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(j*rt.width),Ct=Math.floor(j*rt.height);f===void 0&&(f=g(q,Ct));let pt=M?g(q,Ct):f;return pt.width=q,pt.height=Ct,pt.getContext("2d").drawImage(I,0,0,q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+q+"x"+Ct+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function p(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,M,V,j,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=M;if(M===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),M===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let Ct=rt?Rs:Kt.getTransfer(j);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=Ct===ne?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(I,M){let V;return I?M===null||M===Qn||M===os?V=i.DEPTH24_STENCIL8:M===cn?V=i.DEPTH32F_STENCIL8:M===ss&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qn||M===os?V=i.DEPTH_COMPONENT24:M===cn?V=i.DEPTH_COMPONENT32F:M===ss&&(V=i.DEPTH_COMPONENT16),V}function E(I,M){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==ze&&I.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function A(I){let M=I.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&h.delete(M)}function C(I){let M=I.target;M.removeEventListener("dispose",C),_(M)}function P(I){let M=n.get(I);if(M.__webglInit===void 0)return;let V=I.source,j=d.get(V);if(j){let rt=j[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(I),Object.keys(j).length===0&&d.delete(V)}n.remove(I)}function S(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let V=I.source,j=d.get(V);delete j[M.__cacheKey],o.memory.textures--}function _(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let rt=0;rt<M.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=I.textures;for(let j=0,rt=V.length;j<rt;j++){let q=n.get(V[j]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(I)}let R=0;function U(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function B(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function G(I,M){let V=n.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(V,I,M);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function H(I,M){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){k(V,I,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function Q(I,M){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){k(V,I,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function W(I,M){let V=n.get(I);if(I.version>0&&V.__version!==I.version){$(V,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let st={[Vr]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},lt={[ze]:i.NEAREST,[eh]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},yt={[rh]:i.NEVER,[uh]:i.ALWAYS,[oh]:i.LESS,[_l]:i.LEQUAL,[ah]:i.EQUAL,[hh]:i.GEQUAL,[lh]:i.GREATER,[ch]:i.NOTEQUAL};function bt(I,M){if(M.type===cn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===Ro||M.magFilter===tr||M.magFilter===jn||M.minFilter===sn||M.minFilter===Ro||M.minFilter===tr||M.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,st[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,lt[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,lt[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ze||M.minFilter!==tr&&M.minFilter!==jn||M.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function X(I,M){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",A));let j=M.source,rt=d.get(j);rt===void 0&&(rt={},d.set(j,rt));let q=B(M);if(q!==I.__cacheKey){rt[q]===void 0&&(rt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[q].usedTimes++;let Ct=rt[I.__cacheKey];Ct!==void 0&&(rt[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(M)),I.__cacheKey=q,I.__webglTexture=rt[q].texture}return V}function it(I,M,V){return Math.floor(Math.floor(I/V)/M)}function K(I,M,V,j){let q=I.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,j,M.data);else{q.sort((dt,wt)=>dt.start-wt.start);let Ct=0;for(let dt=1;dt<q.length;dt++){let wt=q[Ct],kt=q[dt],Nt=wt.start+wt.count,Mt=it(kt.start,M.width,4),Xt=it(wt.start,M.width,4);kt.start<=Nt+1&&Mt===Xt&&it(kt.start+kt.count-1,M.width,4)===Mt?wt.count=Math.max(wt.count,kt.start+kt.count-wt.start):(++Ct,q[Ct]=kt)}q.length=Ct+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let dt=0,wt=q.length;dt<wt;dt++){let kt=q[dt],Nt=Math.floor(kt.start/4),Mt=Math.ceil(kt.count/4),Xt=Nt%M.width,F=Math.floor(Nt/M.width),ft=Mt,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Xt,F,ft,_t,V,j,M.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function k(I,M,V){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);let rt=X(I,M),q=M.source;e.bindTexture(j,I.__webglTexture,i.TEXTURE0+V);let Ct=n.get(q);if(q.version!==Ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);let pt=Kt.getPrimaries(Kt.workingColorSpace),Pt=M.colorSpace===Fn?null:Kt.getPrimaries(M.colorSpace),Ut=M.colorSpace===Fn||pt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let dt=x(M.image,!1,s.maxTextureSize);dt=Jt(M,dt);let wt=r.convert(M.format,M.colorSpace),kt=r.convert(M.type),Nt=b(M.internalFormat,wt,kt,M.colorSpace,M.isVideoTexture);bt(j,M);let Mt,Xt=M.mipmaps,F=M.isVideoTexture!==!0,ft=Ct.__version===void 0||rt===!0,_t=q.dataReady,At=E(M,dt);if(M.isDepthTexture)Nt=v(M.format===as,M.type),ft&&(F?e.texStorage2D(i.TEXTURE_2D,1,Nt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,wt,kt,null));else if(M.isDataTexture)if(Xt.length>0){F&&ft&&e.texStorage2D(i.TEXTURE_2D,At,Nt,Xt[0].width,Xt[0].height);for(let ht=0,et=Xt.length;ht<et;ht++)Mt=Xt[ht],F?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,wt,kt,Mt.data):e.texImage2D(i.TEXTURE_2D,ht,Nt,Mt.width,Mt.height,0,wt,kt,Mt.data);M.generateMipmaps=!1}else F?(ft&&e.texStorage2D(i.TEXTURE_2D,At,Nt,dt.width,dt.height),_t&&K(M,dt,wt,kt)):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,wt,kt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Nt,Xt[0].width,Xt[0].height,dt.depth);for(let ht=0,et=Xt.length;ht<et;ht++)if(Mt=Xt[ht],M.format!==Je)if(wt!==null)if(F){if(_t)if(M.layerUpdates.size>0){let Lt=Tl(Mt.width,Mt.height,M.format,M.type);for(let Ht of M.layerUpdates){let ae=Mt.data.subarray(Ht*Lt/Mt.data.BYTES_PER_ELEMENT,(Ht+1)*Lt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ht,Mt.width,Mt.height,1,wt,ae)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,dt.depth,wt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Nt,Mt.width,Mt.height,dt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,dt.depth,wt,kt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Nt,Mt.width,Mt.height,dt.depth,0,wt,kt,Mt.data)}else{F&&ft&&e.texStorage2D(i.TEXTURE_2D,At,Nt,Xt[0].width,Xt[0].height);for(let ht=0,et=Xt.length;ht<et;ht++)Mt=Xt[ht],M.format!==Je?wt!==null?F?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,wt,kt,Mt.data):e.texImage2D(i.TEXTURE_2D,ht,Nt,Mt.width,Mt.height,0,wt,kt,Mt.data)}else if(M.isDataArrayTexture)if(F){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Nt,dt.width,dt.height,dt.depth),_t)if(M.layerUpdates.size>0){let ht=Tl(dt.width,dt.height,M.format,M.type);for(let et of M.layerUpdates){let Lt=dt.data.subarray(et*ht/dt.data.BYTES_PER_ELEMENT,(et+1)*ht/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,dt.width,dt.height,1,wt,kt,Lt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,wt,kt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,dt.width,dt.height,dt.depth,0,wt,kt,dt.data);else if(M.isData3DTexture)F?(ft&&e.texStorage3D(i.TEXTURE_3D,At,Nt,dt.width,dt.height,dt.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,wt,kt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,dt.width,dt.height,dt.depth,0,wt,kt,dt.data);else if(M.isFramebufferTexture){if(ft)if(F)e.texStorage2D(i.TEXTURE_2D,At,Nt,dt.width,dt.height);else{let ht=dt.width,et=dt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Nt,ht,et,0,wt,kt,null),ht>>=1,et>>=1}}else if(Xt.length>0){if(F&&ft){let ht=ee(Xt[0]);e.texStorage2D(i.TEXTURE_2D,At,Nt,ht.width,ht.height)}for(let ht=0,et=Xt.length;ht<et;ht++)Mt=Xt[ht],F?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,wt,kt,Mt):e.texImage2D(i.TEXTURE_2D,ht,Nt,wt,kt,Mt);M.generateMipmaps=!1}else if(F){if(ft){let ht=ee(dt);e.texStorage2D(i.TEXTURE_2D,At,Nt,ht.width,ht.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,kt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,wt,kt,dt);p(M)&&u(j),Ct.__version=q.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function $(I,M,V){if(M.image.length!==6)return;let j=X(I,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let q=n.get(rt);if(rt.version!==q.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let Ct=Kt.getPrimaries(Kt.workingColorSpace),pt=M.colorSpace===Fn?null:Kt.getPrimaries(M.colorSpace),Pt=M.colorSpace===Fn||Ct===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Ut=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!Ut&&!dt?wt[et]=x(M.image[et],!0,s.maxCubemapSize):wt[et]=dt?M.image[et].image:M.image[et],wt[et]=Jt(M,wt[et]);let kt=wt[0],Nt=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),Xt=b(M.internalFormat,Nt,Mt,M.colorSpace),F=M.isVideoTexture!==!0,ft=q.__version===void 0||j===!0,_t=rt.dataReady,At=E(M,kt);bt(i.TEXTURE_CUBE_MAP,M);let ht;if(Ut){F&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Xt,kt.width,kt.height);for(let et=0;et<6;et++){ht=wt[et].mipmaps;for(let Lt=0;Lt<ht.length;Lt++){let Ht=ht[Lt];M.format!==Je?Nt!==null?F?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Ht.width,Ht.height,Nt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Ht.width,Ht.height,Nt,Mt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,Xt,Ht.width,Ht.height,0,Nt,Mt,Ht.data)}}}else{if(ht=M.mipmaps,F&&ft){ht.length>0&&At++;let et=ee(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Xt,et.width,et.height)}for(let et=0;et<6;et++)if(dt){F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Nt,Mt,wt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Xt,wt[et].width,wt[et].height,0,Nt,Mt,wt[et].data);for(let Lt=0;Lt<ht.length;Lt++){let ae=ht[Lt].image[et].image;F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,ae.width,ae.height,Nt,Mt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,Xt,ae.width,ae.height,0,Nt,Mt,ae.data)}}else{F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Nt,Mt,wt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Xt,Nt,Mt,wt[et]);for(let Lt=0;Lt<ht.length;Lt++){let Ht=ht[Lt];F?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,Nt,Mt,Ht.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,Xt,Nt,Mt,Ht.image[et])}}}p(M)&&u(i.TEXTURE_CUBE_MAP),q.__version=rt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Y(I,M,V,j,rt,q){let Ct=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),Pt=b(V.internalFormat,Ct,pt,V.colorSpace),Ut=n.get(M),dt=n.get(V);if(dt.__renderTarget=M,!Ut.__hasExternalTextures){let wt=Math.max(1,M.width>>q),kt=Math.max(1,M.height>>q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,q,Pt,wt,kt,M.depth,0,Ct,pt,null):e.texImage2D(rt,q,Pt,wt,kt,0,Ct,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,rt,dt.__webglTexture,0,Dt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,rt,dt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let j=M.depthTexture,rt=j&&j.isDepthTexture?j.type:null,q=v(M.stencilBuffer,rt),Ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Dt(M);mt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,q,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let j=M.textures;for(let rt=0;rt<j.length;rt++){let q=j[rt],Ct=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),Pt=b(q.internalFormat,Ct,pt,q.colorSpace),Ut=Dt(M);V&&mt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Pt,M.width,M.height):mt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let rt=j.__webglTexture,q=Dt(M);if(M.depthTexture.format===qi)mt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===as)mt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function gt(I){let M=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",rt)};j.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=j}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=I.texture.mipmaps;j&&j.length>0?nt(M.__webglFramebuffer[0],I):nt(M.__webglFramebuffer,I)}else if(V){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),ot(M.__webglDepthbuffer[j],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,q)}}else{let j=I.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ot(M.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(I,M,V){let j=n.get(I);M!==void 0&&Y(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&gt(I)}function T(I){let M=I.texture,V=n.get(I),j=n.get(M);I.addEventListener("dispose",C);let rt=I.textures,q=I.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let Pt=0;Pt<M.mipmaps.length;Pt++)V.__webglFramebuffer[pt][Pt]=i.createFramebuffer()}else V.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)V.__webglFramebuffer[pt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let pt=0,Pt=rt.length;pt<Pt;pt++){let Ut=n.get(rt[pt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&mt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let Pt=rt[pt];V.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let Ut=r.convert(Pt.format,Pt.colorSpace),dt=r.convert(Pt.type),wt=b(Pt.internalFormat,Ut,dt,Pt.colorSpace,I.isXRRenderTarget===!0),kt=Dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,wt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),bt(i.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Y(V.__webglFramebuffer[pt][Pt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt);else Y(V.__webglFramebuffer[pt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(M)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,Pt=rt.length;pt<Pt;pt++){let Ut=rt[pt],dt=n.get(Ut),wt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,dt.__webglTexture),bt(wt,Ut),Y(V.__webglFramebuffer,I,Ut,i.COLOR_ATTACHMENT0+pt,wt,0),p(Ut)&&u(wt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),bt(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Y(V.__webglFramebuffer[Pt],I,M,i.COLOR_ATTACHMENT0,pt,Pt);else Y(V.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,pt,0);p(M)&&u(pt),e.unbindTexture()}I.depthBuffer&&gt(I)}function at(I){let M=I.textures;for(let V=0,j=M.length;V<j;V++){let rt=M[V];if(p(rt)){let q=y(I),Ct=n.get(rt).__webglTexture;e.bindTexture(q,Ct),u(q),e.unbindTexture()}}}let xt=[],tt=[];function ct(I){if(I.samples>0){if(mt(I)===!1){let M=I.textures,V=I.width,j=I.height,rt=i.COLOR_BUFFER_BIT,q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),pt=M.length>1;if(pt)for(let Ut=0;Ut<M.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Pt=I.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Ut=0;Ut<M.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Ut]);let dt=n.get(M[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,rt,i.NEAREST),c===!0&&(xt.length=0,tt.length=0,xt.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xt.push(q),tt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ut=0;Ut<M.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Ut]);let dt=n.get(M[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Dt(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Jt(I,M){let V=I.colorSpace,j=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==hi&&V!==Fn&&(Kt.getTransfer(V)===ne?(j!==Je||rt!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=L,this.setupRenderTarget=T,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=mt}function O0(i,t){function e(n,s=Fn){let r,o=Kt.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ul)return i.BYTE;if(n===dl)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===ml)return i.ALPHA;if(n===gl)return i.RGB;if(n===Je)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===Uo)return i.RED_INTEGER;if(n===xl)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===Oo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Ho)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ea)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===na)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ia)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===ra||n===oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===aa||n===la||n===ca||n===ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:z0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends In{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Ol,u={},y=e.getContextAttributes(),b=null,v=null,E=[],A=[],C=new Et,P=null,S=new Se;S.viewport=new pe;let _=new Se;_.viewport=new pe;let R=[S,_],U=new xo,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=E[k];return $===void 0&&($=new $i,E[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=E[k];return $===void 0&&($=new $i,E[k]=$),$.getGripSpace()},this.getHand=function(k){let $=E[k];return $===void 0&&($=new $i,E[k]=$),$.getHandSpace()};function G(k){let $=A.indexOf(k.inputSource);if($===-1)return;let Y=E[$];Y!==void 0&&(Y.update(k.inputSource,k.frame,l||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let k=0;k<E.length;k++){let $=A[k];$!==null&&(A[k]=null,E[k].disconnect($))}N=null,B=null,p.reset();for(let k in u)delete u[k];t.setRenderTarget(b),m=null,d=null,f=null,s=null,v=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ot=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=y.stencil?as:qi,ot=y.stencil?os:Qn);let gt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Be(d.textureWidth,d.textureHeight,{format:Je,type:ln,depthTexture:new Gs(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Be(m.framebufferWidth,m.framebufferHeight,{format:Je,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(k){for(let $=0;$<k.removed.length;$++){let Y=k.removed[$],ot=A.indexOf(Y);ot>=0&&(A[ot]=null,E[ot].disconnect(Y))}for(let $=0;$<k.added.length;$++){let Y=k.added[$],ot=A.indexOf(Y);if(ot===-1){for(let gt=0;gt<E.length;gt++)if(gt>=A.length){A.push(Y),ot=gt;break}else if(A[gt]===null){A[gt]=Y,ot=gt;break}if(ot===-1)break}let nt=E[ot];nt&&nt.connect(Y)}}let W=new D,st=new D;function lt(k,$,Y){W.setFromMatrixPosition($.matrixWorld),st.setFromMatrixPosition(Y.matrixWorld);let ot=W.distanceTo(st),nt=$.projectionMatrix.elements,gt=Y.projectionMatrix.elements,L=nt[14]/(nt[10]-1),T=nt[14]/(nt[10]+1),at=(nt[9]+1)/nt[5],xt=(nt[9]-1)/nt[5],tt=(nt[8]-1)/nt[0],ct=(gt[8]+1)/gt[0],Dt=L*tt,mt=L*ct,Rt=ot/(-tt+ct),Jt=Rt*-tt;if($.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Jt),k.translateZ(Rt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),nt[10]===-1)k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let ee=L+Rt,I=T+Rt,M=Dt-Jt,V=mt+(ot-Jt),j=at*T/I*ee,rt=xt*T/I*ee;k.projectionMatrix.makePerspective(M,V,j,rt,ee,I),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function yt(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let $=k.near,Y=k.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),U.near=_.near=S.near=$,U.far=_.far=S.far=Y,(N!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=k.layers.mask|6,S.layers.mask=U.layers.mask&3,_.layers.mask=U.layers.mask&5;let ot=k.parent,nt=U.cameras;yt(U,ot);for(let gt=0;gt<nt.length;gt++)yt(nt[gt],ot);nt.length===2?lt(U,S,_):U.projectionMatrix.copy(S.projectionMatrix),bt(k,U,ot)};function bt(k,$,Y){Y===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Xr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(k){return u[k]};let X=null;function it(k,$){if(h=$.getViewerPose(l||o),g=$,h!==null){let Y=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let ot=!1;Y.length!==U.cameras.length&&(U.cameras.length=0,ot=!0);for(let T=0;T<Y.length;T++){let at=Y[T],xt=null;if(m!==null)xt=m.getViewport(at);else{let ct=f.getViewSubImage(d,at);xt=ct.viewport,T===0&&(t.setRenderTargetTextures(v,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(v))}let tt=R[T];tt===void 0&&(tt=new Se,tt.layers.enable(T),tt.viewport=new pe,R[T]=tt),tt.matrix.fromArray(at.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(at.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(xt.x,xt.y,xt.width,xt.height),T===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ot===!0&&U.cameras.push(tt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let T=f.getDepthInformation(Y[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let T=0;T<Y.length;T++){let at=Y[T].camera;if(at){let xt=u[at];xt||(xt=new Ws,u[at]=xt);let tt=f.getCameraImage(at);xt.sourceTexture=tt}}}}for(let Y=0;Y<E.length;Y++){let ot=A[Y],nt=E[Y];ot!==null&&nt!==void 0&&nt.update(ot,$,l||o)}X&&X(k,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let K=new Vh;K.setAnimationLoop(it),this.setAnimationLoop=function(k){X=k},this.dispose=function(){}}},Si=new Ze,V0=new ie;function H0(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Ml(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,y,b,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,y,b):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ae&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ae&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let y=t.get(u),b=y.envMap,v=y.envMapRotation;b&&(p.envMap.value=b,Si.copy(v),Si.x*=-1,Si.y*=-1,Si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),p.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(Si)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,y,b){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*y,p.scale.value=b*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,y){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ae&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){let y=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function l(y,b){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(y,E);let A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let b=f();y.__bindingPointIndex=b;let v=i.createBuffer(),E=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,C=v.length;A<C;A++){let P=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,_=P.length;S<_;S++){let R=P[S];if(m(R,A,S,E)===!0){let U=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],B=0;for(let G=0;G<N.length;G++){let H=N[G],Q=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+B,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,b,v,E){let A=y.value,C=b+"_"+v;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{let P=E[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){let b=y.uniforms,v=0,E=16;for(let C=0,P=b.length;C<P;C++){let S=Array.isArray(b[C])?b[C]:[b[C]];for(let _=0,R=S.length;_<R;_++){let U=S[_],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,G=N.length;B<G;B++){let H=N[B],Q=x(H),W=v%E,st=W%Q.boundary,lt=W+st;v+=st,lt!==0&&E-lt<Q.storage&&(v+=E-lt),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Q.storage}}}let A=v%E;return A>0&&(v+=E-A),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var ga=class{constructor(t={}){let{canvas:e=dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,u=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=be;let A=0,C=0,P=null,S=-1,_=null,R=new pe,U=new pe,N=null,B=new Bt(0),G=0,H=e.width,Q=e.height,W=1,st=null,lt=null,yt=new pe(0,0,H,Q),bt=new pe(0,0,H,Q),X=!1,it=new Qi,K=!1,k=!1,$=new ie,Y=new D,ot=new pe,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function L(){return P===null?W:1}let T=n;function at(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ht,!1),T===null){let O="webgl2";if(T=at(O,w),T===null)throw at(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let xt,tt,ct,Dt,mt,Rt,Jt,ee,I,M,V,j,rt,q,Ct,pt,Pt,Ut,dt,wt,kt,Nt,Mt,Xt;function F(){xt=new am(T),xt.init(),Nt=new O0(T,xt),tt=new tm(T,xt,t,Nt),ct=new F0(T,xt),tt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Dt=new hm(T),mt=new b0,Rt=new B0(T,xt,ct,mt,tt,Nt,Dt),Jt=new nm(v),ee=new om(v),I=new md(T),Mt=new jp(T,I),M=new lm(T,I,Dt,Mt),V=new dm(T,M,I,Dt),dt=new um(T,tt,Rt),pt=new em(mt),j=new S0(v,Jt,ee,xt,tt,Mt,pt),rt=new H0(v,mt),q=new T0,Ct=new P0(xt),Ut=new Kp(v,Jt,ee,ct,V,m,c),Pt=new U0(v,V,tt),Xt=new G0(T,Dt,tt,ct),wt=new Qp(T,xt,Dt),kt=new cm(T,xt,Dt),Dt.programs=j.programs,v.capabilities=tt,v.extensions=xt,v.properties=mt,v.renderLists=q,v.shadowMap=Pt,v.state=ct,v.info=Dt}F();let ft=new zl(v,T);this.xr=ft,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(H,Q,!1))},this.getSize=function(w){return w.set(H,Q)},this.setSize=function(w,O,Z=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,Q=O,e.width=Math.floor(w*W),e.height=Math.floor(O*W),Z===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(H*W,Q*W).floor()},this.setDrawingBufferSize=function(w,O,Z){H=w,Q=O,W=Z,e.width=Math.floor(w*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,O,Z,J){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,O,Z,J),ct.viewport(R.copy(yt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,O,Z,J){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,O,Z,J),ct.scissor(U.copy(bt).multiplyScalar(W).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(w){ct.setScissorTest(X=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let J=0;if(w){let z=!1;if(P!==null){let ut=P.texture.format;z=ut===Fo||ut===No||ut===Uo}if(z){let ut=P.texture.type,St=ut===ln||ut===Qn||ut===ss||ut===os||ut===Po||ut===Lo,It=Ut.getClearColor(),Tt=Ut.getClearAlpha(),zt=It.r,Vt=It.g,Ft=It.b;St?(g[0]=zt,g[1]=Vt,g[2]=Ft,g[3]=Tt,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=zt,x[1]=Vt,x[2]=Ft,x[3]=Tt,T.clearBufferiv(T.COLOR,0,x))}else J|=T.COLOR_BUFFER_BIT}O&&(J|=T.DEPTH_BUFFER_BIT),Z&&(J|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ut.dispose(),q.dispose(),Ct.dispose(),mt.dispose(),Jt.dispose(),ee.dispose(),V.dispose(),Mt.dispose(),Xt.dispose(),j.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",un),ft.removeEventListener("sessionend",Zl),ei.stop()};function _t(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Dt.autoReset,O=Pt.enabled,Z=Pt.autoUpdate,J=Pt.needsUpdate,z=Pt.type;F(),Dt.autoReset=w,Pt.enabled=O,Pt.autoUpdate=Z,Pt.needsUpdate=J,Pt.type=z}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let O=w.target;O.removeEventListener("dispose",et),Lt(O)}function Lt(w){Ht(w),mt.remove(w)}function Ht(w){let O=mt.get(w).programs;O!==void 0&&(O.forEach(function(Z){j.releaseProgram(Z)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,J,z,ut){O===null&&(O=nt);let St=z.isMesh&&z.matrixWorld.determinant()<0,It=_u(w,O,Z,J,z);ct.setMaterial(J,St);let Tt=Z.index,zt=1;if(J.wireframe===!0){if(Tt=M.getWireframeAttribute(Z),Tt===void 0)return;zt=2}let Vt=Z.drawRange,Ft=Z.attributes.position,$t=Vt.start*zt,se=(Vt.start+Vt.count)*zt;ut!==null&&($t=Math.max($t,ut.start*zt),se=Math.min(se,(ut.start+ut.count)*zt)),Tt!==null?($t=Math.max($t,0),se=Math.min(se,Tt.count)):Ft!=null&&($t=Math.max($t,0),se=Math.min(se,Ft.count));let me=se-$t;if(me<0||me===1/0)return;Mt.setup(z,J,It,Z,Tt);let le,oe=wt;if(Tt!==null&&(le=I.get(Tt),oe=kt,oe.setIndex(le)),z.isMesh)J.wireframe===!0?(ct.setLineWidth(J.wireframeLinewidth*L()),oe.setMode(T.LINES)):oe.setMode(T.TRIANGLES);else if(z.isLine){let Ot=J.linewidth;Ot===void 0&&(Ot=1),ct.setLineWidth(Ot*L()),z.isLineSegments?oe.setMode(T.LINES):z.isLineLoop?oe.setMode(T.LINE_LOOP):oe.setMode(T.LINE_STRIP)}else z.isPoints?oe.setMode(T.POINTS):z.isSprite&&oe.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ot=z._multiDrawStarts,de=z._multiDrawCounts,jt=z._multiDrawCount,ke=Tt?I.get(Tt).bytesPerElement:1,Ai=mt.get(J).currentProgram.getUniforms();for(let Ve=0;Ve<jt;Ve++)Ai.setValue(T,"_gl_DrawID",Ve),oe.render(Ot[Ve]/ke,de[Ve])}else if(z.isInstancedMesh)oe.renderInstances($t,me,z.count);else if(Z.isInstancedBufferGeometry){let Ot=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,de=Math.min(Z.instanceCount,Ot);oe.renderInstances($t,me,de)}else oe.render($t,me)};function ae(w,O,Z){w.transparent===!0&&w.side===he&&w.forceSinglePass===!1?(w.side=Ae,w.needsUpdate=!0,dr(w,O,Z),w.side=Rn,w.needsUpdate=!0,dr(w,O,Z),w.side=he):dr(w,O,Z)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),u=Ct.get(Z),u.init(O),b.push(u),Z.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),w!==Z&&w.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();let J=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let It=ut[St];ae(It,Z,z),J.add(It)}else ae(ut,Z,z),J.add(ut)}),u=b.pop(),J},this.compileAsync=function(w,O,Z=null){let J=this.compile(w,O,Z);return new Promise(z=>{function ut(){if(J.forEach(function(St){mt.get(St).currentProgram.isReady()&&J.delete(St)}),J.size===0){z(w);return}setTimeout(ut,10)}xt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Qt=null;function Mn(w){Qt&&Qt(w)}function un(){ei.stop()}function Zl(){ei.start()}let ei=new Vh;ei.setAnimationLoop(Mn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(w){Qt=w,ft.setAnimationLoop(w),w===null?ei.stop():ei.start()},ft.addEventListener("sessionstart",un),ft.addEventListener("sessionend",Zl),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,P),u=Ct.get(w,b.length),u.init(O),b.push(u),$.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),it.setFromProjectionMatrix($,nn,O.reversedDepth),k=this.localClippingEnabled,K=pt.init(this.clippingPlanes,k),p=q.get(w,y.length),p.init(),y.push(p),ft.enabled===!0&&ft.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&Sa(ut,O,-1/0,v.sortObjects)}Sa(w,O,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(st,lt),gt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,gt&&Ut.addToRenderList(p,w),this.info.render.frame++,K===!0&&pt.beginShadows();let Z=u.state.shadowsArray;Pt.render(Z,w,O),K===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,z=p.transmissive;if(u.setupLights(),O.isArrayCamera){let ut=O.cameras;if(z.length>0)for(let St=0,It=ut.length;St<It;St++){let Tt=ut[St];Jl(J,z,w,Tt)}gt&&Ut.render(w);for(let St=0,It=ut.length;St<It;St++){let Tt=ut[St];$l(p,w,Tt,Tt.viewport)}}else z.length>0&&Jl(J,z,w,O),gt&&Ut.render(w),$l(p,w,O);P!==null&&C===0&&(Rt.updateMultisampleRenderTarget(P),Rt.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(v,w,O),Mt.resetDefaultState(),S=-1,_=null,b.pop(),b.length>0?(u=b[b.length-1],K===!0&&pt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Sa(w,O,Z,J){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||it.intersectsSprite(w)){J&&ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4($);let St=V.update(w),It=w.material;It.visible&&p.push(w,St,It,Z,ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||it.intersectsObject(w))){let St=V.update(w),It=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ot.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ot.copy(St.boundingSphere.center)),ot.applyMatrix4(w.matrixWorld).applyMatrix4($)),Array.isArray(It)){let Tt=St.groups;for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let Ft=Tt[zt],$t=It[Ft.materialIndex];$t&&$t.visible&&p.push(w,St,$t,Z,ot.z,Ft)}}else It.visible&&p.push(w,St,It,Z,ot.z,null)}}let ut=w.children;for(let St=0,It=ut.length;St<It;St++)Sa(ut[St],O,Z,J)}function $l(w,O,Z,J){let z=w.opaque,ut=w.transmissive,St=w.transparent;u.setupLightsView(Z),K===!0&&pt.setGlobalState(v.clippingPlanes,Z),J&&ct.viewport(R.copy(J)),z.length>0&&ur(z,O,Z),ut.length>0&&ur(ut,O,Z),St.length>0&&ur(St,O,Z),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Jl(w,O,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new Be(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?rs:ln,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let ut=u.state.transmissionRenderTarget[J.id],St=J.viewport||R;ut.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);let It=v.getRenderTarget(),Tt=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(ut),v.getClearColor(B),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),gt&&Ut.render(Z);let Vt=v.toneMapping;v.toneMapping=Nn;let Ft=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),K===!0&&pt.setGlobalState(v.clippingPlanes,J),ur(w,Z,J),Rt.updateMultisampleRenderTarget(ut),Rt.updateRenderTargetMipmap(ut),xt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let se=0,me=O.length;se<me;se++){let le=O[se],oe=le.object,Ot=le.geometry,de=le.material,jt=le.group;if(de.side===he&&oe.layers.test(J.layers)){let ke=de.side;de.side=Ae,de.needsUpdate=!0,Kl(oe,Z,J,Ot,de,jt),de.side=ke,de.needsUpdate=!0,$t=!0}}$t===!0&&(Rt.updateMultisampleRenderTarget(ut),Rt.updateRenderTargetMipmap(ut))}v.setRenderTarget(It,Tt,zt),v.setClearColor(B,G),Ft!==void 0&&(J.viewport=Ft),v.toneMapping=Vt}function ur(w,O,Z){let J=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ut=w.length;z<ut;z++){let St=w[z],It=St.object,Tt=St.geometry,zt=St.group,Vt=St.material;Vt.allowOverride===!0&&J!==null&&(Vt=J),It.layers.test(Z.layers)&&Kl(It,O,Z,Tt,Vt,zt)}}function Kl(w,O,Z,J,z,ut){w.onBeforeRender(v,O,Z,J,z,ut),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,O,Z,J,w,ut),z.transparent===!0&&z.side===he&&z.forceSinglePass===!1?(z.side=Ae,z.needsUpdate=!0,v.renderBufferDirect(Z,O,J,z,w,ut),z.side=Rn,z.needsUpdate=!0,v.renderBufferDirect(Z,O,J,z,w,ut),z.side=he):v.renderBufferDirect(Z,O,J,z,w,ut),w.onAfterRender(v,O,Z,J,z,ut)}function dr(w,O,Z){O.isScene!==!0&&(O=nt);let J=mt.get(w),z=u.state.lights,ut=u.state.shadowsArray,St=z.state.version,It=j.getParameters(w,z.state,ut,O,Z),Tt=j.getProgramCacheKey(It),zt=J.programs;J.environment=w.isMeshStandardMaterial?O.environment:null,J.fog=O.fog,J.envMap=(w.isMeshStandardMaterial?ee:Jt).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",et),zt=new Map,J.programs=zt);let Vt=zt.get(Tt);if(Vt!==void 0){if(J.currentProgram===Vt&&J.lightsStateVersion===St)return Ql(w,It),Vt}else It.uniforms=j.getUniforms(w),w.onBeforeCompile(It,v),Vt=j.acquireProgram(It,Tt),zt.set(Tt,Vt),J.uniforms=It.uniforms;let Ft=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=pt.uniform),Ql(w,It),J.needsLights=vu(w),J.lightsStateVersion=St,J.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=Vt,J.uniformsList=null,Vt}function jl(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=hs.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Ql(w,O){let Z=mt.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function _u(w,O,Z,J,z){O.isScene!==!0&&(O=nt),Rt.resetTextureUnits();let ut=O.fog,St=J.isMeshStandardMaterial?O.environment:null,It=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hi,Tt=(J.isMeshStandardMaterial?ee:Jt).get(J.envMap||St),zt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Vt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ft=!!Z.morphAttributes.position,$t=!!Z.morphAttributes.normal,se=!!Z.morphAttributes.color,me=Nn;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(me=v.toneMapping);let le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oe=le!==void 0?le.length:0,Ot=mt.get(J),de=u.state.lights;if(K===!0&&(k===!0||w!==_)){let Ue=w===_&&J.id===S;pt.setState(J,w,Ue)}let jt=!1;J.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==de.state.version||Ot.outputColorSpace!==It||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Tt||J.fog===!0&&Ot.fog!==ut||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==pt.numPlanes||Ot.numIntersection!==pt.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Ft||Ot.morphNormals!==$t||Ot.morphColors!==se||Ot.toneMapping!==me||Ot.morphTargetsCount!==oe)&&(jt=!0):(jt=!0,Ot.__version=J.version);let ke=Ot.currentProgram;jt===!0&&(ke=dr(J,O,z));let Ai=!1,Ve=!1,gs=!1,fe=ke.getUniforms(),Xe=Ot.uniforms;if(ct.useProgram(ke.program)&&(Ai=!0,Ve=!0,gs=!0),J.id!==S&&(S=J.id,Ve=!0),Ai||_!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(T,"projectionMatrix",w.projectionMatrix),fe.setValue(T,"viewMatrix",w.matrixWorldInverse);let Oe=fe.map.cameraPosition;Oe!==void 0&&Oe.setValue(T,Y.setFromMatrixPosition(w.matrixWorld)),tt.logarithmicDepthBuffer&&fe.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&fe.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Ve=!0,gs=!0)}if(z.isSkinnedMesh){fe.setOptional(T,z,"bindMatrix"),fe.setOptional(T,z,"bindMatrixInverse");let Ue=z.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),fe.setValue(T,"boneTexture",Ue.boneTexture,Rt))}z.isBatchedMesh&&(fe.setOptional(T,z,"batchingTexture"),fe.setValue(T,"batchingTexture",z._matricesTexture,Rt),fe.setOptional(T,z,"batchingIdTexture"),fe.setValue(T,"batchingIdTexture",z._indirectTexture,Rt),fe.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&fe.setValue(T,"batchingColorTexture",z._colorsTexture,Rt));let qe=Z.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&dt.update(z,Z,ke),(Ve||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,fe.setValue(T,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xe.envMap.value=Tt,Xe.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&O.environment!==null&&(Xe.envMapIntensity.value=O.environmentIntensity),Ve&&(fe.setValue(T,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&yu(Xe,gs),ut&&J.fog===!0&&rt.refreshFogUniforms(Xe,ut),rt.refreshMaterialUniforms(Xe,J,W,Q,u.state.transmissionRenderTarget[w.id]),hs.upload(T,jl(Ot),Xe,Rt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(hs.upload(T,jl(Ot),Xe,Rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&fe.setValue(T,"center",z.center),fe.setValue(T,"modelViewMatrix",z.modelViewMatrix),fe.setValue(T,"normalMatrix",z.normalMatrix),fe.setValue(T,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Ue=J.uniformsGroups;for(let Oe=0,ba=Ue.length;Oe<ba;Oe++){let ni=Ue[Oe];Xt.update(ni,ke),Xt.bind(ni,ke)}}return ke}function yu(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function vu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,O,Z){let J=mt.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),mt.get(w.texture).__webglTexture=O,mt.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=mt.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0};let Mu=T.createFramebuffer();this.setRenderTarget=function(w,O=0,Z=0){P=w,A=O,C=Z;let J=!0,z=null,ut=!1,St=!1;if(w){let Tt=mt.get(w);if(Tt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(T.FRAMEBUFFER,null),J=!1;else if(Tt.__webglFramebuffer===void 0)Rt.setupRenderTarget(w);else if(Tt.__hasExternalTextures)Rt.rebindTextures(w,mt.get(w.texture).__webglTexture,mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ft=w.depthTexture;if(Tt.__boundDepthTexture!==Ft){if(Ft!==null&&mt.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(St=!0);let Vt=mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?z=Vt[O][Z]:z=Vt[O],ut=!0):w.samples>0&&Rt.useMultisampledRTT(w)===!1?z=mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[Z]:z=Vt,R.copy(w.viewport),U.copy(w.scissor),N=w.scissorTest}else R.copy(yt).multiplyScalar(W).floor(),U.copy(bt).multiplyScalar(W).floor(),N=X;if(Z!==0&&(z=Mu),ct.bindFramebuffer(T.FRAMEBUFFER,z)&&J&&ct.drawBuffers(w,z),ct.viewport(R),ct.scissor(U),ct.setScissorTest(N),ut){let Tt=mt.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,Z)}else if(St){let Tt=O;for(let zt=0;zt<w.textures.length;zt++){let Vt=mt.get(w.textures[zt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,Z,Tt)}}else if(w!==null&&Z!==0){let Tt=mt.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Tt.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,O,Z,J,z,ut,St,It=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Tt=Tt[St]),Tt){ct.bindFramebuffer(T.FRAMEBUFFER,Tt);try{let zt=w.textures[It],Vt=zt.format,Ft=zt.type;if(!tt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-J&&Z>=0&&Z<=w.height-z&&(w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+It),T.readPixels(O,Z,J,z,Nt.convert(Vt),Nt.convert(Ft),ut))}finally{let zt=P!==null?mt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,J,z,ut,St,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Tt=Tt[St]),Tt)if(O>=0&&O<=w.width-J&&Z>=0&&Z<=w.height-z){ct.bindFramebuffer(T.FRAMEBUFFER,Tt);let zt=w.textures[It],Vt=zt.format,Ft=zt.type;if(!tt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,$t),T.bufferData(T.PIXEL_PACK_BUFFER,ut.byteLength,T.STREAM_READ),w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+It),T.readPixels(O,Z,J,z,Nt.convert(Vt),Nt.convert(Ft),0);let se=P!==null?mt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,se);let me=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await fh(T,me,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,$t),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ut),T.deleteBuffer($t),T.deleteSync(me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let J=Math.pow(2,-Z),z=Math.floor(w.image.width*J),ut=Math.floor(w.image.height*J),St=O!==null?O.x:0,It=O!==null?O.y:0;Rt.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,Z,0,0,St,It,z,ut),ct.unbindTexture()};let Su=T.createFramebuffer(),bu=T.createFramebuffer();this.copyTextureToTexture=function(w,O,Z=null,J=null,z=0,ut=null){ut===null&&(z!==0?(Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=z,z=0):ut=0);let St,It,Tt,zt,Vt,Ft,$t,se,me,le=w.isCompressedTexture?w.mipmaps[ut]:w.image;if(Z!==null)St=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,zt=Z.min.x,Vt=Z.min.y,Ft=Z.isBox3?Z.min.z:0;else{let qe=Math.pow(2,-z);St=Math.floor(le.width*qe),It=Math.floor(le.height*qe),w.isDataArrayTexture?Tt=le.depth:w.isData3DTexture?Tt=Math.floor(le.depth*qe):Tt=1,zt=0,Vt=0,Ft=0}J!==null?($t=J.x,se=J.y,me=J.z):($t=0,se=0,me=0);let oe=Nt.convert(O.format),Ot=Nt.convert(O.type),de;O.isData3DTexture?(Rt.setTexture3D(O,0),de=T.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Rt.setTexture2DArray(O,0),de=T.TEXTURE_2D_ARRAY):(Rt.setTexture2D(O,0),de=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,O.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,O.unpackAlignment);let jt=T.getParameter(T.UNPACK_ROW_LENGTH),ke=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ai=T.getParameter(T.UNPACK_SKIP_PIXELS),Ve=T.getParameter(T.UNPACK_SKIP_ROWS),gs=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,le.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,le.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Vt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ft);let fe=w.isDataArrayTexture||w.isData3DTexture,Xe=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let qe=mt.get(w),Ue=mt.get(O),Oe=mt.get(qe.__renderTarget),ba=mt.get(Ue.__renderTarget);ct.bindFramebuffer(T.READ_FRAMEBUFFER,Oe.__webglFramebuffer),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let ni=0;ni<Tt;ni++)fe&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.get(w).__webglTexture,z,Ft+ni),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.get(O).__webglTexture,ut,me+ni)),T.blitFramebuffer(zt,Vt,St,It,$t,se,St,It,T.DEPTH_BUFFER_BIT,T.NEAREST);ct.bindFramebuffer(T.READ_FRAMEBUFFER,null),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||mt.has(w)){let qe=mt.get(w),Ue=mt.get(O);ct.bindFramebuffer(T.READ_FRAMEBUFFER,Su),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,bu);for(let Oe=0;Oe<Tt;Oe++)fe?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,qe.__webglTexture,z,Ft+Oe):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,qe.__webglTexture,z),Xe?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ue.__webglTexture,ut,me+Oe):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ue.__webglTexture,ut),z!==0?T.blitFramebuffer(zt,Vt,St,It,$t,se,St,It,T.COLOR_BUFFER_BIT,T.NEAREST):Xe?T.copyTexSubImage3D(de,ut,$t,se,me+Oe,zt,Vt,St,It):T.copyTexSubImage2D(de,ut,$t,se,zt,Vt,St,It);ct.bindFramebuffer(T.READ_FRAMEBUFFER,null),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Xe?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(de,ut,$t,se,me,St,It,Tt,oe,Ot,le.data):O.isCompressedArrayTexture?T.compressedTexSubImage3D(de,ut,$t,se,me,St,It,Tt,oe,le.data):T.texSubImage3D(de,ut,$t,se,me,St,It,Tt,oe,Ot,le):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ut,$t,se,St,It,oe,Ot,le.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ut,$t,se,le.width,le.height,oe,le.data):T.texSubImage2D(T.TEXTURE_2D,ut,$t,se,St,It,oe,Ot,le);T.pixelStorei(T.UNPACK_ROW_LENGTH,jt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ke),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ai),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ve),T.pixelStorei(T.UNPACK_SKIP_IMAGES,gs),ut===0&&O.generateMipmaps&&T.generateMipmap(de),ct.unbindTexture()},this.initRenderTarget=function(w){mt.get(w).__webglFramebuffer===void 0&&Rt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Rt.setTextureCube(w,0):w.isData3DTexture?Rt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Rt.setTexture2DArray(w,0):Rt.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var qh="data:image/webp;base64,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";var Yh="data:image/webp;base64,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";var _a,q0,Zh=[];function $h(i){let t=new Image,e=new we(t);return t.src=i,Zh.push(t.decode().then(()=>{e.needsUpdate=!0})),e}function ya(){return q0??=$h(qh)}function ds(){return _a||(_a=$h(Yh),_a.anisotropy=4),_a}var or=`
 uniform sampler2D sheet;
 vec3 textile(vec2 cell,vec2 st){
 vec2 uv=cell+.009+.482*abs(2.*fract(st*.5)-1.);
 return pow(texture2D(sheet,uv).rgb,vec3(2.2));
 }
`;function Jh(){let i=new Ee;return i.onBeforeCompile=t=>{t.uniforms.sheet={value:ds()},t.vertexShader=`varying vec2 plank;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 sizes=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec2 side=abs(normal.y)>.5?sizes.xz:abs(normal.x)>.5?sizes.zy:sizes.xy;
 plank=uv*side;
 if(side.x<side.y)plank=plank.yx;
 plank+=instanceMatrix[3].xz;
 `),t.fragmentShader=or+`varying vec2 plank;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 wood= textile(vec2(0.),plank/vec2(2.,1.6));
 diffuseColor.rgb*=.54+2.9*wood.rrr;
 `)},i}function Kh(){let i=new Ln({roughness:.21,metalness:.17});return i.onBeforeCompile=t=>{t.uniforms.panorama={value:ya()},t.fragmentShader=`uniform sampler2D panorama;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 dir=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 vec2 skyUV=vec2(.5+atan(dir.x,-dir.z)*.158,.127+abs(dir.y)*.756);
 vec3 sky=pow(texture2D(panorama,skyUV).rgb,vec3(2.2));
 sky=mix(sky.bgr*.61,sky,smoothstep(-.071,.028,dir.y));
 outgoingLight=mix(outgoingLight,sky*diffuseColor.rgb,.74);
 #include <opaque_fragment>`)},i}function jh(){return ya(),ds(),Promise.all(Zh)}function tu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new te,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Qh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][d]);let g=Qh(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Qh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ue(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var On=[{key:"lake",name:"\u5F01\u5929\u5CF6",title:"\u5915\u6620\u3048\u306E\u6C34\u93E1",x:0,z:-8,spawn:[0,21],yaw:0,step:"beach",hint:"\u6728\u306E\u685F\u6A4B\u306E\u5148\u3067\u3001\u9CE5\u5C45\u3068\u6C34\u9762\u304C\u91CD\u306A\u308B\u4F4D\u7F6E\u3092\u63A2\u305D\u3046\u3002"},{key:"osu",name:"\u5927\u9808",title:"\u706F\u308A\u306E\u5C0F\u8DEF",x:-63,z:49,spawn:[-63,76],yaw:0,step:"brico",hint:"\u63D0\u706F\u306E\u4E0B\u3092\u304F\u3050\u308A\u3001\u753A\u5BB6\u306E\u8ED2\u5148\u306B\u6B8B\u308B\u73C8\u7432\u306E\u9999\u308A\u3092\u305F\u3069\u308D\u3046\u3002"},{key:"east",name:"\u6771\u5C71",title:"\u785D\u5B50\u306E\u68EE",x:64,z:52,spawn:[64,81],yaw:0,step:"east",hint:"\u767D\u3044\u6E29\u5BA4\u3092\u76EE\u5370\u306B\u3001\u82B1\u306E\u9593\u3092\u629C\u3051\u3066\u68EE\u306E\u52D5\u7269\u3092\u898B\u3064\u3051\u3088\u3046\u3002"},{key:"art",name:"\u767D\u5DDD\u516C\u5712",title:"\u5149\u3092\u96C6\u3081\u308B\u5EAD",x:-13,z:94,spawn:[-13,124],yaw:0,step:"science",hint:"\u5927\u304D\u306A\u7403\u4F53\u304C\u5149\u3092\u6620\u3059\u516C\u5712\u3078\u3002\u5674\u6C34\u306E\u305D\u3070\u3067\u7A7A\u3092\u898B\u4E0A\u3052\u3088\u3046\u3002"},{key:"hill",name:"\u98A8\u898B\u306E\u4E18",title:"\u96F2\u3092\u8FFD\u3046\u9AD8\u53F0",x:46,z:106,spawn:[46,106],yaw:.42,step:null,hint:"\u65C5\u306E\u4E16\u754C\u3060\u3051\u306E\u5C55\u671B\u53F0\u3002\u5742\u306E\u4E0A\u3067\u8DF3\u3073\u3001\u9577\u62BC\u3057\u3067\u6ED1\u7A7A\u3057\u3088\u3046\u3002"}];var xn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ti=i=>xn(i)**2*(3-2*xn(i)),Ti=(i,t,e,n)=>Math.hypot(i-e,t-n),Vl=[[[0,6],[0,29],[0,42],[5,51],[3,69],[-13,84],[-13,123]],[[-63,34],[-63,77],[-46,89],[-32,111],[-13,117],[14,111],[34,114],[47,110],[60,96],[64,80],[64,40]],[[-63,70],[-36,60],[-19,46],[0,42],[19,39],[38,46],[64,68]],[[-63,40],[-37,30],[-25,18],[0,11],[19,16],[37,23],[51,39],[64,53]],[[4,66],[29,75],[44,84],[64,81]]];function ar(i,t){let e=1e5;for(let n of Vl)for(let s=1;s<n.length;s++){let[r,o]=n[s-1],[a,c]=n[s],l=a-r,h=c-o,f=xn(((i-r)*l+(t-o)*h)/(l*l+h*h));e=Math.min(e,(i-r-l*f)**2+(t-o-h*f)**2)}return Math.sqrt(e)}function De(i,t){let e=t+Math.sin(i*.074)*3+Math.sin(i*.161)*1.1+Math.abs(i)*.14,n=Math.min(e,147-t+Math.sin(i*.15)*5,109-Math.abs(i)+Math.sin(t*.09)*8),s=(o,a,c)=>Math.exp(-((i-o)**2+(t-a)**2)/(c*c)),r=1.23+ti((t-6)/27)*4.9+(Math.sin(i*.14+t*.045)+Math.sin(t*.15-i*.058))*ti((t-7)/18)*.76+18*s(48,110,18)+9*s(-90,22,23)+8*s(88,8,26)+6*s(7,131,21);for(let[o,a,c,l]of[[-63,54,26,6],[64,52,20,6],[-13,92,22,6],[15,37,9,6]])r+=(l-r)*ti((c+9-Ti(i,t,o,a))/9);return Math.min(r,n*.54-.85)}function Ei(i,t){return Math.abs(i+63)<4.5&&t>=29&&t<79?6.074:Math.abs(i)<2.28&&t>=-12&&t<=8?Math.max(1.36,De(i,t)):De(i,t)}function _n(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function eu(i,t){let e=document.createElement("canvas");return e.width=e.height=i,t(e.getContext("2d"),i),new fi(e)}function fs(){return eu(128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.09,.8],[.2,.44],[.44,.16],[.73,.056],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)})}function nu(i){let t=_n(382),e=eu(512,s=>{function r(o,a,c,l,h){let f=o+Math.cos(c)*l,d=a+Math.sin(c)*l;if(s.strokeStyle="rgb(85,66,64)",s.lineWidth=h+.9,s.beginPath(),s.moveTo(o,a),s.lineTo(f,d),s.stroke(),h)for(let m=-1;m<=1;m++)r(f,d,c+m*.63+.28*(t()-.5),l*(.54+.24*t()),h-1);for(let m=0;m<6;m++){s.save(),s.translate(f+t()*48-24,d+t()*47-23),s.rotate(t()*6.28);let g=Math.floor(98+t()*142+19*(1-d/512));s.fillStyle=`rgb(${g},${g},${g*.92})`;let x=7+t()*12;s.beginPath();for(let p=0;p<14;p++){let u=p%2?x:x*.37;s.lineTo(Math.cos(p*.449)*u,Math.sin(p*.449)*u*.7)}s.closePath(),s.fill(),s.restore()}}for(let o=0;o<7;o++)r(256,256,o*.898,102,2)}),n=new Ee({map:e,alphaTest:.31,side:he});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(gl_FragCoord.w>.32)discard;`),s.uniforms.seconds=i,s.vertexShader=`uniform float seconds;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y+=.039*sin(seconds*1.65+instanceMatrix[3].x+position.x*2.2);`)},n}function iu({add:i,box:t,block:e,beam:n,rand:s,pick:r}){for(let l=0;l<55;l++)for(let h=0;h<7;h++){let f=-63+(h-3)*1.354+l%2*.4,d=29+l*.92;t(f,6.006,d,1.335,.135,.9,r([12228737,13347221,12294277,12163205,13085592]))}for(let l of[-1,1])for(let h=0;h<6;h++){let f=36+h*6.96,d=-63+l*4.17;t(d,6.52,f,.84,1.01,3.16,7947572),t(d,7.08,f,1.15,.128,3.43,15641965),t(d,6.58,f,.93,.53,2.92,h%2?3425365:10369828);for(let m=0;m<7;m++)i("tube",d-l*.22,7.22,f-1.28+m*.415,.133,.19,.133,r([3958401,16773861,10183227]));for(let m of[-1,1]){let g=f+m*1.59;t(d,7.53,g,.088,2.87,.092,7947572),t(d,8.93,g,1.77,.097,.096,7947572)}for(let m=0;m<6;m++)t(d,8.97,f+(m-2.5)*.57,1.93,.078,.57,m%2?14897453:16768422,[0,0,l*.144]);e(d,f,.89,3.2,1.3)}for(let l=0;l<8;l++)for(let h of[-1,1]){let f=64+h*(4.1+l*.31),d=45+l*2.7;t(f,6.21,d,1.04,.45,2.68,10315072);for(let m=0;m<16;m++){let g=f+s()-.5,x=d+s()*2.44-1.22,p=6.59+s()*.26;i("rock",g,6.57,x,.21,.33,.22,4097620),i("flat",g,p+.19,x,.141,.126,.134,r([16760119,16749632,16216677,16579300]))}}for(let l=0;l<3;l++){let h=-18+l*5;t(h,5.92,106,3.9,.25,2.8,11709604)}for(let l=0;l<5;l++){let h=-19+l*3,f=83;n([h,6,f],[h,12,f],.238,4343123)}for(let l=0;l<7;l++)for(let h of[-1,1]){let f=-13+h*5.87,d=93+l*3.55;t(f,6.3,d,1.5,.57,2.94,7947572);for(let m=0;m<9;m++)i("leaf",f+s()-.5,6.62+s()*.46,d+s()*2.5-1.3,.53,.66,.58,r([8566599,5276998,8496982]))}}function su(i){let t=new te,e=new Float32Array(3*384),n=new ue(e,3);t.setAttribute("position",n);let s=new di(t,new $n({color:13369343,size:.13,transparent:!0,opacity:.74,blending:Un,depthWrite:!1}));return s.position.set(-13,6.38,88),s.frustumCulled=!1,i.add(s),r=>{for(let o=0;o<384;o++){let a=o*Math.PI/8,c=(Math.floor(o/16)/24+r*.61)%1,l=c*2.94;n.setXYZ(o,l*Math.cos(a),c*(1-c)*(o%2?12:7),l*Math.sin(a))}n.needsUpdate=!0}}var Ce=16763500,yn=2105914,lr=16774361,va=16766652,Hl=12923688,ps=1669511,Ma=16773333,Y0=12495290,cr=16775920,ru=673388;function Ke(i,t=0,e=0,n=0){let s=new Fe;return i.add(s),s.position.set(t,e,n),s}function Gl(i,t=16){let e=[],n=[],s=[];i.forEach(([o,a,c,l=0,h=0],f)=>{for(let d=0;d<=t;d++){let m=d*Math.PI*2/t+Math.PI,g=e.length/3;e.push(l+a*Math.sin(m),o,h+c*Math.cos(m)),n.push(d/t,f/(i.length-1)),d&&f&&s.push(g-t-2,g-t-1,g,g-t-2,g,g-1)}});let r=new te;return r.setAttribute("position",new Gt(e,3)),r.setAttribute("uv",new Gt(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function ou(i){let t=Ke(i),e=Ke(t),n=Ke(e,0,1.02),s=Ke(n,0,.766,-.015),r=new an(1,16,12),o=new Map,a=[],c=[],l=[],h=[],f=[],d=[],m=new Ln({vertexColors:!0,roughness:.58,side:he});m.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);
 outgoingLight+=vec3(1.,.64,.27)*rim*.38*max(0.,normal.y+.31);
 #include <opaque_fragment>`)};function g(_,R,U,N=0,B=0,G=0,H=1,Q=1,W=1,st=0){let lt=new Bt(U);R.scale(H,Q,W).rotateZ(st).translate(N,B,G);let yt=new Float32Array(R.attributes.position.count*3);for(let bt=0;bt<yt.length;bt+=3)lt.toArray(yt,bt);R.setAttribute("color",new ue(yt,3)),o.has(_)||o.set(_,[]),o.get(_).push(R)}let x=(_,...R)=>g(_,r.clone(),...R),p=(_,R,U)=>g(_,Gl(U),R);function u(_,R,U,N,B,G){g(_,new mi(B,.006,6,32),G,R,U,N)}function y(_,R,U,...N){let B=new ns(N.map(G=>new D(...G)));g(_,new Zs(B,14,U,6,!1),R)}p(n,yn,[[-.14,.12,.08],[-.045,.175,.136],[.054,.163,.121],[.205,.124,.098],[.31,.142,.114,0,-.006],[.425,.181,.147,0,-.022],[.49,.174,.132],[.54,.183,.096],[.585,.08,.082]]),p(n,va,[[.54,.075,.074],[.64,.061,.06],[.72,.072,.073]]),p(n,ps,[[-.19,.262,.192],[-.156,.251,.174],[.032,.17,.137],[.102,.15,.123]]);for(let[_,R,U,N,B]of[[-.192,.263,.193,.016,Ce],[.03,.177,.141,.088,Hl],[.062,.169,.137,.015,Ce],[.118,.155,.126,.017,Ce],[.543,.115,.113,.085,yn],[.619,.107,.104,.012,Ce]])p(n,B,[[_,R,U],[_+N,R*.96,U*.98]]);p(n,lr,[[.388,.236,.146],[.456,.264,.152],[.527,.236,.133],[.575,.123,.113],[.58,.111,.113]]);for(let _=0;_<2;_++){let R=_?1:-1,U=Ke(e,R*.089,1.01),N=Ke(U,0,-.459),B=Ke(n,R*.205,.49),G=Ke(B,0,-.298);U.knee=N,B.elbow=G,c.push(U),a.push(B),p(U,yn,[[-.49,.055,.054],[-.433,.063,.065],[-.32,.076,.086],[-.174,.094,.099],[-.077,.095,.105],[.05,.081,.08]]),p(N,3680832,[[-.466,.05,.062],[-.36,.046,.056],[-.26,.062,.073,0,.012],[-.155,.072,.083,0,.015],[-.06,.065,.067],[.025,.062,.065]]),p(N,yn,[[-.54,.061,.121,0,-.044],[-.504,.069,.136,0,-.06],[-.46,.066,.111,0,-.033],[-.425,.053,.062]]),p(N,Ce,[[-.516,.069,.136,0,-.059],[-.506,.071,.137,0,-.06]]);for(let[H,Q]of[[-.421,.055],[-.157,.077],[-.116,.077],[-.092,.075]])p(N,Ce,[[H,Q,Q+.008,0,.011],[H+.012,Q,Q+.008,0,.011]]);x(N,Ce,0,-.217,.096,.011,.082,.008),y(n,Ce,.007,[R*.223,.412,.056],[R*.14,.402,.126],[R*.044,.423,.147]),p(B,ps,[[-.298,.049,.048],[-.15,.064,.065],[-.071,.085,.091],[.014,.077,.083],[.052,.033,.044]]),p(B,lr,[[-.093,.099,.102],[-.023,.099,.102],[.04,.077,.079],[.066,.03,.03]]),p(B,Ce,[[-.098,.099,.103],[-.083,.101,.104]]),p(G,lr,[[-.293,.058,.062],[-.257,.077,.078],[-.145,.079,.076],[-.073,.072,.071],[.042,.052,.052]]),p(G,yn,[[-.316,.046,.044],[-.24,.068,.066],[-.19,.084,.082]]),p(G,Ce,[[-.223,.077,.077],[-.21,.082,.081]]),x(G,yn,0,-.336,0,.038,.06,.042);for(let H=0;H<4;H++)x(G,yn,-R*.01,-.38,.029-H*.019,.013,.042,.011,-R*.18);x(G,va,-R*.028,-.345,-.031,.015,.034,.017,-R*.26)}for(let _ of[-1,1])u(n,0,.388,_*.161,.06,Ce),x(n,Ce,0,.388,_*.155,.035,.082,.015),x(n,6684658,0,.398,_*.174,.021,.036,.013);p(s,va,[[-.146,.01,.02,0,-.087],[-.121,.066,.056,0,-.064],[-.091,.105,.091,0,-.036],[-.045,.127,.126,0,-.011],[.021,.133,.136],[.105,.112,.107],[.134,.04,.06]]),x(s,Y0,0,.04,.035,.158,.167,.158),x(s,Ma,0,.072,.026,.157,.14,.151),x(s,va,0,-.061,-.132,.009,.012,.013),x(s,12214876,0,-.091,-.127,.021,.003,.005);for(let _ of[-1,1]){let R=Ke(s,_*.054,-.022,-.123);h.push(R),R.rotation.y=-_*.36,x(R,cr,0,0,-.001,.033,.022,.009),x(R,yn,0,0,-.008,.018,.023,.006),x(R,ps,0,-.005,-.011,.016,.017,.004),x(R,yn,0,.002,-.014,.01,.015,.003),x(R,cr,-.006,.008,-.017,.005,.006,.002),y(R,yn,.004,[-_*.027,.011,-.008],[0,.021,-.013],[_*.031,.019,-.009],[_*.04,.026,-.004]),x(s,9790818,_*.055,.024,-.124,.034,.004,.005,_*.08),x(s,Ce,_*.134,-.071,-.018,.013,.024,.014),x(s,ps,_*.134,-.117,-.018,.009,.031,.011);for(let N=0;N<5;N++){let B=_*(.018+N*.027);p(s,N%2?Ma:cr,[[-.006-N*.008,.001,.001,B+_*.024,-.149+N*.007],[.048,.031,.013,B,-.14+N*.006],[.119,.041,.024,B*.85,-.1],[.17,.03,.024,B*.6,-.034]])}let U=Ke(s);d.push(U),p(U,Ma,[[-.406,.001,.001,_*.19,-.075],[-.276,.032,.02,_*.14,-.106],[-.088,.038,.046,_*.134,-.07],[.036,.039,.051,_*.124,-.048],[.155,.021,.046,_*.093,-.026]]);for(let N=0;N<6;N++){let B=(N+.15)*.254,G=_*Math.sin(B),H=Math.cos(B);p(s,[Ma,16375504,cr][N%3],[[-.23-.054*Math.cos(N*3),.002,.001,G*.195,H*.197],[-.131,.044,.031,G*.14,H*.154+.014],[-.022,.057,.045,G*.136,H*.15+.011],[.087,.055,.057,G*.119,H*.134+.012],[.163,.044,.045,G*.075,H*.083+.019],[.193,.01,.029,0,.023]])}}let b=Ke(s,.09,.017,.161);for(let _=0;_<7;_++){let R=_*.8976;x(b,_%2?16741442:Hl,.036*Math.cos(R),.036*Math.sin(R),0,.038,.024,.019,R)}x(b,Ce,0,0,.023,.023,.024,.02);for(let _=0;_<3;_++)x(b,Ce,.052+_*.019,.112-_*.023,0,.009,.103,.011,-.36-_*.19);let v=new Ee({side:he});v.onBeforeCompile=_=>{_.uniforms.sheet={value:ds()},_.vertexShader=`varying vec2 thread;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
thread=uv;`),_.fragmentShader=or+`varying vec2 thread;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float seam=min(min(thread.x,1.-thread.x),min(thread.y,1.-thread.y));
 diffuseColor.rgb=seam<.024?vec3(1.,.65,.216):textile(vec2(.5,0.),thread*vec2(.76,1.3))*1.48;`)};for(let _=0;_<2;_++){let R=_?1:-1;for(let N=0;N<4;N++){let B=new Te(1,1,8,28),G=new Yt(B,N===0?v:new Ee({side:he,color:[ru,lr,Hl,Ce][N]}));G.castShadow=!0;let H=B.attributes.position,Q=B.attributes.uv;n.add(G),l.push((W,st,lt)=>{let yt=.3+st*.57+lt*.27;for(let bt=0;bt<H.count;bt++){let X=Q.getX(bt)-.5,it=1-Q.getY(bt),K=4*W-5*it+N*.68+R,k=[.83,.71,.93,.84][N],$=Math.sin(K)*.068,Y=it*k*(1-Math.abs(X)*.24*it),ot=(yt+$)*(.52+it*.69),nt=[.18+it*.19,.1+it*.095,.041,.014][N],gt=[.085,.17,.22,.205][N]+[.189,.235,.31,.235][N]*it;H.setXYZ(bt,R*(gt+X*nt)+it*($+.098*Math.sin(W*2-3*it)),[.076,.096,.101,.092][N]-Y*Math.cos(ot),[.166,.064,.154,.11][N]+Y*Math.sin(ot)+.036*Math.sin(X*7+K)*it-.079*X)}H.needsUpdate=!0,B.computeVertexNormals()})}let U=Ke(n,0,.444,.245);f.push(U);for(let N=0;N<10;N++){let B=N/9,G=2.67-1.86*Math.pow(B,1.52),H=.43-1.44*B,Q=(bt,X)=>[R*(bt*G+.017),bt*H+Math.sin(bt*3.142)*(.29+.142*X),bt*.56+X*.088],W=[],st=[],lt=[];for(let bt=0;bt<=16;bt++){for(let it of[-1,1])W.push(...Q(bt/16,it)),st.push(bt/16,(it+1)/2);let X=bt*2;bt&&lt.push(X-2,X-1,X,X-1,X+1,X)}let yt=new te;yt.setAttribute("position",new Gt(W,3)),yt.setAttribute("uv",new Gt(st,2)),yt.setIndex(lt),yt.computeVertexNormals(),g(U,yt,[lr,ps,ru,ps,cr][N%5]),y(U,Ce,.009,Q(.03,.92),Q(.33,.92),Q(.72,.92),Q(1,.92))}}for(let[_,R]of o){let U=new Yt(tu(R),m);U.castShadow=!0,_.add(U)}let E=new Yt(new Te(1.5,1.16),new _e({map:fs(),color:2563382,transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI*.5,i.add(E);let A=0,C=0,P=0;function S(_,R,U,N,B,G,H){let Q=1-Math.exp(-R*12);A+=R*(4+U*1.45),C+=(Math.min(1,U/3)-C)*Q,P+=((G?1:0)-P)*Q,t.rotation.y+=Math.atan2(Math.sin(N-t.rotation.y),Math.cos(N-t.rotation.y))*Q;let W=Math.sin(A)*C;n.rotation.x=-.032-.13*C-.51*P,n.rotation.y=W*.143,s.rotation.x=.07*C+.4*P+.014*Math.sin(_*3),s.rotation.y=.13*(1-C)*Math.sin(_*1.3),e.position.y=(.052*Math.abs(Math.cos(A*1))*C+.009*Math.sin(_*3))*(B?0:1);for(let st=0;st<2;st++){let lt=st?1:-1,yt=c[st],bt=a[st];yt.rotation.x=B?-.31+.28*lt:W*.75*lt,yt.knee.rotation.x=B?-.56:-Math.max(0,Math.cos(A)*lt)*C*.94,bt.rotation.x=B?.14:-W*lt*.67,bt.elbow.rotation.x=.19+C*.42,bt.rotation.z=lt*(.15+(B?1.21:.08*C)),h[st].scale.y=_%4>.125?1:.08;let X=f[st];X.visible=P>.015,X.scale.setScalar(P),X.rotation.z=lt*(.066+.091*Math.sin(_*3)),X.rotation.x=.74,d[st].rotation.x=.43*C+.084*Math.sin(_*3+st)}for(let st of l)st(_,C,P);E.position.copy(t.position),E.position.y=H+.075,E.material.opacity=.78/(1+t.position.y-H)}return{root:t,motion:S}}function au(i){let t=_n(828),e=new an(1,10,8),n=new Map;function s(c,l,h,f,d,m,g,x){n.has(x)||n.set(x,new Ee({color:x}));let p=new Yt(e,n.get(x));return p.scale.set(d,m,g),p.position.set(l,h,f),p.castShadow=!0,c.add(p),p}function r(c,l,h,f){let d=new Fe;return c.add(d),d.position.set(l,h,f),d}let o=[],a=[];for(let c=0;c<7;c++){let l=c%2?1:-1,h=64+l*(c<2?2.57:5.9+t()*4.3),f=c<2?57+c*2:49+t()*11,d=r(i,h,6,f),m=r(d,0,1.17,.36);d.scale.setScalar(.81+t()*.45);let g=c%2?12020026:14257485;s(d,0,.99,0,.34,.413,.745,g),s(d,0,.88,-.08,.326,.36,.64,16768941),s(d,0,1.16,-.638,.134,.18,.185,16773333),s(m,0,.23,.075,.197,.5,.23,g).rotation.x=.36,s(m,0,.64,.3,.231,.23,.306,g),s(m,0,.57,.497,.147,.14,.18,16770234),s(m,0,.631,.66,.111,.072,.067,3746610);for(let x of[-1,1]){for(let p=0;p<8;p++)s(d,.303*x,1.06+t()*.115,t()*.62-.37,.04,.036,.047,16773829);s(m,x*.194,.878,.198,.102,.236,.057,g).rotation.z=-x*.67,s(m,x*.216,.889,.231,.057,.16,.043,16762532).rotation.z=-x*.67,s(m,x*.18,.685,.47,.047,.06,.039,2694948),s(m,x*.177,.71,.504,.016,.02,.012,16775406);for(let p of[-1,1])s(d,.17*x,.48,p*.439,.074,.57,.093,g),s(d,.17*x,.072,p*.439,.077,.094,.124,5518636)}o.push({body:d,neck:m,s:l})}for(let c=0;c<9;c++){let l=c%2?1:-1,h=r(i,-63+l*(2.08+t()*.88),6.07,35+c*4.48),f=[1532537,12078134,4795716,3559771,12546632][c%5],d=[];h.scale.setScalar(.83+t()*.32);let m=[3348787,2826022,7749680][c%3],g=c%2?16696678:14444128,x=(u,y)=>{let b=new Yt(Gl(u,12),new Ee({color:y,side:he}));b.castShadow=!0,h.add(b)},p=c%3?.38:.65;x([[p,.232,.212],[.88,.18,.14],[1.14,.142,.119],[1.36,.207,.133],[1.44,.18,.125],[1.49,.085,.07]],f),x([[p-.019,.233,.214],[p+.03,.232,.212]],g),x([[1.012,.174,.141],[1.19,.162,.13]],g),x([[1.097,.176,.143],[1.12,.174,.143]],16771756),s(h,0,1.49,0,.069,.111,.073,16434593),s(h,0,1.643,.008,.133,.158,.135,16763298),s(h,0,1.7,-.028,.151,.149,.164,m),c%2&&s(h,0,1.805,-.104,.089,.084,.091,m);for(let u of[-1,1]){s(h,u*.118,1.631,-.012,.036,.123,.093,m),s(h,u*.081,1.727,.083,.052,.093,.048,m).rotation.z=.48*u,s(h,u*.052,1.638,.129,.018,.022,.009,3285815),s(h,u*.053,1.677,.125,.027,.004,.009,m),s(h,u*.233,1.121,.014,.093,.325,.127,f).rotation.z=u*.117,s(h,u*.244,.936,.078,.043,.086,.053,16434593);let y=r(h,u*.092,.837,0);s(y,0,-.346,0,.077,.458,.096,2630459),s(y,0,-.768,.041,.076,.067,.14,3679537),d.push(y)}a.push({body:h,legs:d,sign:l})}return(c,l)=>{for(let[h,{body:f,neck:d,s:m}]of o.entries()){let g=f.position;if(f.visible=g.distanceTo(l)<65,!f.visible)continue;let x=g.distanceTo(l)<7,p=Math.sin(.67*c+h*2.7);f.rotation.y=-m*(.79+p*.15),d.rotation.y=x?Math.max(-1,Math.min(1,Math.atan2(l.x-g.x,l.z-g.z)-f.rotation.y)):.27*Math.sin(c+h),d.rotation.x=x?-.11+.071*Math.sin(c*2.1+h):Math.max(0,p)*1.9}for(let[h,{body:f,legs:d,sign:m}]of a.entries())f.visible=f.position.distanceTo(l)<59,f.visible&&(f.rotation.y=m*1.28+.32*Math.sin(c*.48+h),f.position.y=6.07+.018*Math.sin(c*2+h),d[0].rotation.x=.055*Math.cos(c+h),d[1].rotation.x=-d[0].rotation.x)}}function lu(i){let t=_n(192),e=520,n=new ue(new Float32Array(e*3),3),s=new ue(new Float32Array(e*3),3),r=new te;r.setAttribute("position",n),r.setAttribute("color",s);let o=new di(r,new $n({vertexColors:!0,size:2.14,transparent:!0,map:fs(),depthWrite:!1,blending:Un}));o.frustumCulled=!1,i.add(o);let a=Array.from({length:e},()=>new D(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(8+t()*7)),c=[16762429,16729179,4718334,16622847].map(l=>new Bt(l));return(l,h)=>{if(o.visible=h,!!h){for(let f=0;f<e;f++){let d=f%4,m=(l*.26+d*.25)%1,g=1-(1-m)**4,x=a[f],p=c[d],u=Math.max(0,1-m**1.4)*1.9;n.setXYZ(f,[-36,27,-17,9][d]+g*x.x,23+d*3+g*x.y-m*m*13,-56+x.z*g),s.setXYZ(f,p.r*u,p.g*u,p.b*u)}n.needsUpdate=s.needsUpdate=!0}}}function cu(i,t){let e=new Et,n=new Et,s=new Be(1,1,{samples:t?0:4,colorSpace:be}),r=new Be(1,1,{depthBuffer:!1}),o=new xi(-1,1,1,-1,0,2),a=new Yt(new Te(2,2)),c={frame:{value:s.texture},glow:{value:r.texture},inv:{value:n}},l=d=>new Pe({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
 uniform sampler2D frame,glow;
 uniform vec2 inv;
 void main(){
 ${d}
 }`}),h=l(`
 vec3 c=vec3(0.);
 for(int j=0;j<4;j++){
 vec2 o=vec2(float(j/2),float(j-2*(j/2)))-.5;
 vec3 v=texture2D(frame,coord+o*inv*3.).rgb;
 c+=v*smoothstep(.43,.96,dot(v,vec3(.36,.52,.12)));
 }
 gl_FragColor=vec4(c*.25,1.);
 `),f=l(`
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
 `);return(d,m)=>{i.getDrawingBufferSize(e),n.set(1/e.x,1/e.y),s.setSize(e.x,e.y),r.setSize(Math.max(1,e.x>>2),Math.max(1,e.y>>2)),i.setRenderTarget(s),i.render(d,m),a.material=h,i.setRenderTarget(r),i.render(a,o),i.setRenderTarget(null),a.material=f,i.render(a,o)}}var uu=`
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
`,hu=`varying vec3 v;
void main(){v=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}
`,Z0=`
varying vec3 v;
uniform sampler2D panorama;
uniform vec3 sun;
uniform float dusk,t,night;
${uu}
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
 float morning=1.-dusk;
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
`,$0=`
varying vec3 v;
uniform sampler2D mirror;
uniform mat4 ref;
uniform float t,dusk,night;
uniform vec3 sun;
${uu}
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
`;function du(i,t,e){let n=cu(t,e),s=new D,r={value:0},o={value:1},a={value:0},c={night:a,sun:{value:s},t:r,dusk:o},l=new Yt(new an(700,36,20),new Pe({vertexShader:hu,fragmentShader:Z0,side:Ae,uniforms:{...c,panorama:{value:ya()}},depthWrite:!1}));l.layers.enable(1),l.renderOrder=-100;let h=new Be(e?384:768,e?224:448),f=new Se,d=new ie,m=new Yt(new Te(1300,1300),new Pe({vertexShader:hu,fragmentShader:$0,uniforms:{...c,ref:{value:d},mirror:{value:h.texture}}}));m.rotation.x=-Math.PI/2;let g=new js,x=new Ks(16775150,12170189);g.castShadow=!0,Object.assign(g.shadow.camera,{left:-29,right:29,top:29,bottom:-29,near:1,far:155}),g.shadow.mapSize.setScalar(e?1024:2048),g.shadow.normalBias=.026,g.shadow.bias=-28e-5,g.shadow.radius=2.7,i.add(l,m,g,g.target,x),i.fog=new zs(16767661,.0068);function p(y){a.value=Math.max(0,y-1),y=Math.min(y,1),o.value=y,s.set(0,.58-.507*y,-1).normalize(),g.color.set(16774358).lerp(new Bt(16760180),y),g.intensity=2.24+y*.52-a.value*1.84,x.color.set(15398655).lerp(new Bt(16772078),y),x.intensity=1.86-.34*y-a.value*.64,x.color.lerp(new Bt(7574496),a.value),i.fog.color.set(13166331).lerp(new Bt(16765868),y).lerp(new Bt(4208743),a.value)}function u(y,b,v,E){if(r.value=v,g.target.position.copy(b),g.position.copy(b).add(new D(-32,55-o.value*26,-39)),l.position.copy(y.position),E){f.copy(y),f.layers.set(1),f.position.y*=-1;let A=y.getWorldDirection(new D);A.y*=-1,f.lookAt(A.add(f.position)),f.updateMatrixWorld(),d.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),t.setRenderTarget(h),t.shadowMap.autoUpdate=!1,t.render(i,f),t.setRenderTarget(null),t.shadowMap.autoUpdate=!0}n(i,y)}return{paint:u,hour:p,t:r}}var hn=2568514,je=7553334,Wl=13843740,hr=16770476,ms=16757566,Xl=4346474;function fu({scene:i,add:t,box:e,beam:n,block:s,rand:r,pick:o}){let a=2*Math.PI;function c(g,x,p,u,y){function b(E,A,C,P,S,_,R=0){e(g+E*u,x+A*u,p,C*u,P*u,S*u,_,[0,0,R],y)}for(let E of[-1,1]){let A=E*3;t("tube",g+A*u,x+3.7*u,p,.375*u,8.9*u,.375*u,Wl,[0,0,E*.046],y);for(let[C,P,S,_]of[[.25,.57,.8,hn],[.84,.425,.25,ms],[7.87,.55,.4,je]])t("tube",g+(A-E*.046*(C-3.7))*u,x+C*u,p,P*u,S*u,P*u,_,null,y);for(let C=0;C<7;C++){let P=C/7;for(let[S,_,R]of[[0,Wl,.44],[.32,hn,.24]])b(E*(P+.071)*5.34,8.2+S+P*P*.53,.87,R,1.07+S,_,E*.212*P)}}let v=E=>[g+(E-9)*u*.33,x+(5.98-.72*Math.sin(E*Math.PI/18))*u,p+u*.26];for(let E=0;E<18;E++)if(n(v(E),v(E+1),u*.082,15381336,y),E%3===0&&E>0){let[A,C,P]=v(E);for(let S=0;S<3;S++)e(A+.044*u*(S%2),C-u*(.14+S*.176),P,u*.147,.248*u,.04*u,16776170,[0,0,.24*(S%2?1:-1)],y)}b(0,6.47,8.92,.56,.55,Wl),b(0,7.28,.72,1.44,.38,hn),e(g,x+7.25*u,p+.21*u,.46*u,1.02*u,.075*u,ms,null,y)}c(0,0,-27,1.55,"mirror");function l(g,x,p,u=1){let y=(b,v,E,A)=>e(g,x+b*u,p,v*u,E*u,v*u,A);y(.15,.72,.3,Xl),y(.89,.25,1.34,je),y(1.54,.74,.16,hn),e(g,x+1.94*u,p,.51*u,.69*u,.51*u,16768395,null,"lamp");for(let b of[-1,1])for(let v of[-1,1])e(g+b*.265*u,x+1.94*u,p+v*.265*u,.052*u,.73*u,.052*u,je);for(let b=0;b<3;b++)y(1.77+b*.164,.538,.014,je);y(1.42,.6,.075,ms),y(.34,.42,.17,hn),y(2.31,.91,.13,hn),t("cone",g,x+2.54*u,p,.57*u,.42*u,.57*u,Xl),t("orb",g,x+2.79*u,p,.085*u,.107*u,.085*u,ms),s(g,p,.74,.74,2.86*u,x)}for(let g=0;g<40;g++){let x=-11.75+.5*g;if(e(0,1.26,x,4.6,.2,.48,o([12024400,12946007,11234887,12484952])),g%6===0){for(let p of[-2.14,2.14])if(t("tube",p,.9,x,.126,2.34,.126,je),t("tube",p,2.03,x,.14,.13,.14,ms),g)for(let u=0;u<6;u++){let y=b=>[p,1.9-.23*Math.sin(b*Math.PI/6),x-b*.5];n(y(u),y(u+1),.036,hr)}}}for(let g of[-10,6,14,30,40])for(let x of[-1,1]){let p=(g<=6?1.94:2.85)*x;l(p,g<=6?1.36:De(p,g),g,g<=6?.68:1)}for(let g=0;g<6;g++){let x=(g%2?1:-1)*(16+r()*36),p=-28-r()*27,u=.45+r()*.66;e(x,.49,p,5*u,.62*u,1.37*u,je,null,"mirror"),t("tube",x,2.95*u,p,.06,5.8*u,.06,je,null,"mirror");let y=new te;y.setAttribute("position",new Gt([0,1,0,2.6,1,0,0,5.75,0,-.2,1.28,0,-1.63,1.28,0,-.2,4.42,0],3));let b=new Yt(y,new _e({color:g%2?16774611:16552541,side:he}));b.position.set(x,0,p),b.scale.setScalar(u),b.layers.enable(1),i.add(b)}function h(g,x,p,u,y,b,v){let E=document.createElement("canvas");E.width=256,E.height=512;let A=E.getContext("2d");A.fillStyle="#153039",A.fillRect(0,0,256,512),A.strokeStyle="#edc37a",A.lineWidth=6,A.strokeRect(9,9,238,494),A.font="bold 124px serif",A.textAlign="center",A.fillStyle="#fff2c6";let C=Array.from(g);C.forEach((_,R)=>A.fillText(_,128,256+(R-(C.length-1)/2)*139+38));let P=new fi(E);P.colorSpace=be;let S=new Yt(new Te(b,v),new _e({map:P,side:he}));S.position.set(x,p,u),S.rotation.y=y,i.add(S)}function f(g,x,p,u){s(g,x,8,6.69,8),e(g,6+3.42,x,8,6.84,6.69,15777668);for(let C of[-1,1]){e(g+C*2.3,6+7.7,x,5.7,.29,6.69+.48,hn,[0,0,-C*.4]);for(let P=0;P<19;P++)e(g+C*2.3,6+7.86,x-3.48+P*.385,5.7,.105,.128,Xl,[0,0,-C*.4])}let E=(C,P,S,_,R,U,N,B)=>e(g-p*C,6+P,x+S,_,R,U,N,B);E(4.19,3.7,0,2.86,.25,7.3,hn,[0,0,p*.23]);for(let C=0;C<6;C++)E(4.03,1.58,-2.75+C*1.1,.13,2.89,1.05,16433516),E(4.02,5.4,-2.75+C*1.1,.1,1.87,1,hn);for(let C=0;C<24;C++)E(4.16,1.62,-3.22+C*.28,.117,3,.085,je),E(4.11,5.44,-3.22+C*.28,.1,1.97,.068,je);for(let C of[.25,1.45,3.05,4.43,5.53,6.52])E(4.18,C,0,.19,.12,6.69,je);for(let C of[-1,1])E(4.38,1.71,C*3.12,.24,3.42,.25,je),t("orb",g-p*5.18,8.63,x+C*2.63,.33,.53,.33,16741433,null,"lamp"),E(5.18,3.18,C*2.63,.28,.2,.28,hn);let A=o([2578279,11877426,12280633,3555442]);for(let C=-2;C<=2;C++)E(4.45,2.69,C*.87,.068,1.04,.84,A);u%2===0&&h(["\u55AB\u8336","\u7518\u5473","\u8336\u5C4B","\u5927\u9808"][u/2%4],g-p*5.3,11.1,x-.6,p*.32,1.1,2.25)}for(let g of[-1,1])for(let x=0;x<7;x++)f(-63+g*9,33+x*6.96,g,x);for(let g=0;g<8;g++){let x=34+g*5.45;for(let p=0;p<12;p++){let u=y=>[-68+y*.84,12.72-Math.sin(y*Math.PI/12)*1.45,x];if(n(u(p),u(p+1),.025,je),p%2===1){let[y,b]=u(p);t("orb",y,b-.41,x,.295,.442,.295,g%2?16740661:16762214,null,"lamp");for(let v=-2;v<=2;v++)t("tube",y,b-.41+v*.148,x,.298*Math.sqrt(1-v*v/9),.016,.298*Math.sqrt(1-v*v/9),10961445);e(y,b-.88,x,.24,.1,.24,hn)}}}c(-63,6,30,1.22);for(let g of[-1,1]){let x=-13+g*13;s(x,81,11,15,25),e(x,18,81,11,24,15,12702431);for(let p=0;p<8;p++)e(x,7.8+p*2.96,81.2,11.18,1.71,15.16,4547709),e(x,8.66+p*2.96,81,11.51,.23,16,15130572);for(let p=0;p<9;p++)e(x-5+p*1.25,18,88.85,.225,24,.63,16772573)}t("orb",-13,21,81,10.6,10.6,10.6,14083308,null,"glass");for(let g=-10;g<=10;g++){let x=g*.132,p=new mi(Math.cos(x)*10.599,.032,4,64),u=new Yt(p,new _e({color:8491939}));u.rotation.x=Math.PI/2,u.position.set(-13,21+Math.sin(x)*10.6,81),i.add(u)}s(-13,81,16,14,26);for(let g=0;g<9;g++)e(-13,6+g*.12,86-g*.72,16,1,.74,14138288);for(let g=0;g<18;g++){let x=-13+Math.sin(g*a/18)*3.52,p=88+Math.cos(g*a/18)*3.52;e(x,6.25,p,1.32,.52,.55,16639156,[0,g*a/18,0])}t("tube",-13,6.31,88,3.45,.19,3.45,4965327),s(-13,88,6.9,6.9,.52);for(let g=0;g<38;g++){let x=r()*170-85,p=125+r()*11,u=6+r()*24;if(Math.abs(x+13)<12||Math.abs(x-43)<23||De(x,p)<4)continue;let y=4+r()*6;s(x,p,y,y,u),e(x,5+u/2,p,y,u,y,o([9017256,11383737,11123912]));for(let b=1;b<u/3;b++)e(x,5+b*3,p,y+.1,.86,y+.1,7308955)}for(let g=-1;g<=1;g++){let x=64+g*11,p=g?5.1:6.16,u=g?6:11;s(x,37,p*2,11,u+2),e(x,7,37,p*2,2,11,hr);for(let y=0;y<17;y++){let b=(v,E)=>[x+p*Math.sin(v*Math.PI/16-Math.PI/2),8+u*Math.cos(v*Math.PI/16-Math.PI/2),E];if(y<16)for(let v of[31.42,42.58])n(b(y,v),b(y+1,v),.1,hr);n(b(y,31.5),b(y,42.5),.085,hr)}t("orb",x,8,37,p,u,5.5,7725026,null,"glass");for(let y=1;y<6;y++)e(x,8+y*u/6,42.56,2*p*Math.sqrt(1-(y/6)**2),.068,.11,ms);for(let y=-4;y<=4;y++)e(x+y*p*.218,8+u*Math.sqrt(1-(y*.218)**2)*.5,42.42,.125,u*Math.sqrt(1-(y*.218)**2),.15,hr)}for(let g=0;g<10;g++){let x=46+Math.sin(g*.62)*4,p=106+Math.cos(g*.62)*4;t("rock",x,De(x,p)+.31,p,.45,.74,.53,13417360)}for(let g of[-2.2,2.2])for(let x=85;x<=115;x+=10)l(g*2-13,6,x,.96);let d=[],m=new _e({color:16774101,side:he});for(let g=0;g<18;g++){let x=new Fe;for(let p of[-1,1]){let u=new te;u.setAttribute("position",new Gt([0,0,.14,p*.33,.06,-.19,p*.99,.12,.18,0,0,.14,0,0,-.17,p*.33,.06,-.19],3)),x.add(new Yt(u,m))}i.add(x),d.push(x)}return g=>d.forEach((x,p)=>{let u=.124*g+p*.39;x.position.set(Math.sin(u)*(23+p*.76),8+Math.sin(u*2+p)*1.2+p*.28,Math.cos(u)*12-23),x.rotation.y=u+Math.PI/2,x.rotation.z=.1*Math.cos(u),x.children[0].rotation.z=Math.sin(g*4+p)*.44,x.children[1].rotation.z=-x.children[0].rotation.z})}var J0=Math.PI*2,vn=i=>new Bt(i);function pu(i,t,e){let n=_n(281),s=X=>X[Math.floor(n()*X.length)],r=[],o=new Map,a=new ge,c=new D(0,1,0),l={spray:new Te,box:new Zn,tube:new ts(1,1,1,12),cone:new ts(.06,1,1,12),rock:new Xs(1,1),leaf:new is(1,1),orb:new an(1,24,16),flat:new is(1,0)},h=new Ee({flatShading:!0}),f=new _e,d=new Ln({roughness:.39}),m=8406584;function g(X,it,K,k,$,Y,ot,nt,gt,L="land"){let T=L==="land"||L==="tree"?Math.floor(it/48)+":"+Math.floor(k/48):"",at=L+X+T;o.has(at)||o.set(at,{kind:L,key:X,items:[]}),a.position.set(it,K,k),a.scale.set($,Y,ot),a.rotation.set(0,0,0),gt?.isQuaternion?a.quaternion.copy(gt):gt&&a.rotation.set(...gt),a.updateMatrix(),o.get(at).items.push([a.matrix.clone(),vn(nt)])}let x=(...X)=>g("box",...X);function p(X,it,K,k,$){let Y=new D(...it).sub(new D(...X));g("tube",(X[0]+it[0])/2,(X[1]+it[1])/2,(X[2]+it[2])/2,K,Y.length(),K,k,new rn().setFromUnitVectors(c,Y.normalize()),$)}function u(X,it,K,k,$=6,Y=De(X,it)){r.push({x:X,z:it,w:K*.5,d:k*.5,y:Y,top:Y+$})}let y=new Te(238,188,360,300);y.rotateX(-Math.PI/2),y.translate(0,0,65);let b=y.attributes.position,v=[],E=[];for(let X=0;X<b.count;X++){let it=b.getX(X),K=b.getZ(X),k=De(it,K),$=ar(it,K),Y=xn(.5+Math.sin(it*.27+Math.cos(K*.37))*Math.cos(K*.25)*.3+Math.cos(it*.64-K*.22)*.16),ot=1-ti(($-1.6+n()*.48)/1.25),nt=vn(5740630).lerp(vn(13293662),Y);nt.lerp(vn(16768941),1-ti((k-.45)/1.05)),nt.lerp(vn(13346699),ti((k-14)/7)*.39),nt.lerp(vn(16240534),ot).multiplyScalar(.895+n()*.15),E.push(ot),v.push(...nt.toArray()),b.setY(X,k+(n()-.5)*.09)}y.setAttribute("color",new Gt(v,3)),y.setAttribute("pathWeight",new Gt(E,1)),y.computeVertexNormals();let A=new Ee({vertexColors:!0});A.onBeforeCompile=X=>{X.uniforms.sheet={value:ds()},X.vertexShader=`attribute float pathWeight; varying float path;varying vec3 terrain;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrain=position;path=pathWeight;`),X.fragmentShader=or+`varying float path;varying vec3 terrain;
`+X.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 tex=terrain.xz;
 vec3 paving=textile(vec2(.5),tex/3.2);
 vec3 grass=textile(vec2(0.,.5),tex/4.8);
 float boundary=smoothstep(.15,.88,path+grass.g*.25);
 vec3 base=mix(grass*vec3(.84,1.16,1.13),paving*vec3(1.26,1.24,1.28),boundary);
 diffuseColor.rgb=mix(diffuseColor.rgb,base*(.72+.64*diffuseColor.rgb),.86*smoothstep(.62,1.35,terrain.y));`)};let C=new Yt(y,A);C.receiveShadow=!0,i.add(C);for(let X=0;X<3;X++){let K=[],k=[],$=[],Y=[123,192,278][X];for(let gt=0;gt<=410;gt++){let L=J0*gt/410,T=Y+Math.sin(16*L)*8,at=Math.sin(L)*T,xt=63-Math.cos(L)*T,tt=ti((Math.abs(Math.sin(L))-.045)/.6),ct=(12+14*X+(Math.sin(18*L+X)*5+Math.sin(7*L)*11+n()*4)*(.45+X*.29))*(.08+.83*tt);for(let Dt=0;Dt<4;Dt++){let mt=1-Dt*.065;K.push(at*mt,ct*(1-Dt/3)-1,63+(xt-63)*mt);let Rt=vn([4554109,5534613,6712468][X]).multiplyScalar(.76+n()*.3+Dt*.12);if($.push(...Rt.toArray()),gt&&Dt){let Jt=gt*4+Dt;k.push(Jt-5,Jt-4,Jt,Jt-5,Jt,Jt-1)}}}let ot=new te;ot.setAttribute("position",new Gt(K,3)),ot.setAttribute("color",new Gt($,3)),ot.setIndex(k);let nt=new Yt(ot,new _e({vertexColors:!0,side:he}));nt.layers.enable(1),i.add(nt)}let P={scene:i,add:g,box:x,beam:p,block:u,rand:n,pick:s},S=fu(P),_=su(i),R=X=>{S(X),_(X)};function U(X,it,K,k){let $=De(X,it);if($<1)return;u(X,it,.068*K,.068*K,K*.65);let Y=(n()-.5)*K*.17;if(p([X,$-.22,it],[X+Y,$+K*.62,it],.025*K,6110008),k===4){for(let nt=0;nt<5;nt++)g("cone",X,$+K*(.45+.135*nt),it,K*(.24-.027*nt),K*.46,K*(.24-.027*nt),[2120786,3241044,4359251,5608279,7579735][nt],[0,n(),0],"tree");return}let ot=[[11089445,14699040,16741152,16755510],[11886620,15503646,16760613,16771441],[1861963,5481803,9554247,13492065],[11945559,14840694,16752788,16762270]][k];for(let nt=0;nt<7;nt++){let gt=nt*2.4+n()*.42,L=(nt?.18+n()*.18:.02)*K,T=X+Y+Math.cos(gt)*L,at=it+Math.sin(gt)*L,xt=$+K*(nt?.57+n()*.24:.925);p([X+Y*.66,$+K*.37,it],[T,xt,at],.011*K,6832697);for(let Dt=0;Dt<3;Dt++){let mt=Dt*2.1+nt;p([T,xt,at],[T+Math.cos(mt)*.17*K,xt+.077*K,at+Math.sin(mt)*.17*K],K*.005,7485738)}let tt=K*(.22+n()*.085),ct=Math.min(3,Math.floor(1.35+n()+.5*(nt===0)));g("leaf",T,xt,at,tt,tt,tt,ot[ct],null,"tree");for(let Dt=0;Dt<53;Dt++)n()}}for(let X of[[-8.3,16,8.4,0],[9.2,12,8,1],[9.6,22,9,0],[-12,10,7,1],[14,6,7,4],[-8,25,8,2],[-18,18,12,4],[9,32,7,3]])U(...X);function N(X,it){return Math.abs(X)<20&&it<36||Math.abs(X+63)<16&&Math.abs(it-55)<26||Ti(X,it,64,50)<18||Ti(X,it,-13,91)<20||Math.abs(X+13)<7&&it>92||Ti(X,it,46,106)<14||Math.abs(X-46-(it-106)*.446)<5&&it>70&&it<=106||r.some(K=>Math.abs(X-K.x)<K.w+1&&Math.abs(it-K.z)<K.d+1)}for(let X=0;X<515;X++){let it=n()*212-106,K=n()*154-12;ar(it,K)<3.7||N(it,K)||U(it,K,4+n()*7.8,s([0,1,2,2,4,4,4,3]))}for(let X=0;X<1650;X++){let it=n()*210-105,K=n()*150-14,k=De(it,K);if(k<-1||Math.abs(it)<3&&K<8)continue;let $=ar(it,K),Y=$<2?.03+n()*.095:k<1.2?.85+n()*.9:n()*.37;g("rock",it,k-.06,K,Y,Y*($<2?.4:.77),Y*.8,s([8810084,10523774,15059361,10656386]),[n()*.2,n()*4,0])}let B=new Map;function G(X,it,K,k,$,Y,ot,nt,gt,L,T){let at=Math.floor(X/32)+":"+Math.floor(K/32);B.has(at)||B.set(at,{p:[],c:[]});let xt=B.get(at);xt.p.push(X,it,K,k,$,Y,ot,nt,gt),xt.c.push(L.r*T,L.g*T,L.b*T,L.r*T,L.g*T,L.b*T,L.r,L.g,L.b)}let H=[16773822,16356675,16381183,16484997,11772671].map(vn);for(let X=0;X<(e?24e3:44500);X++){let it=X<7800,K=it?n()*31-15:n()*196-98,k=it?n()*33+5:n()*148-6;if(De(K,k)<1.25||ar(K,k)<2.25||Math.abs(K+63)<5&&Math.abs(k-55)<25)continue;let $=n()<.092,Y=s(H),ot=vn(5608781).lerp(vn(14805352),n());for(let nt=0;nt<6;nt++){let gt=K+n()-.5,L=k+n()-.5,T=De(gt,L)-.046,at=.095+n()*.214;if(G(gt-.013,T,L,gt+.013,T,L+.017,gt+.105-n()*.17,T+at,L+.02,ot,.5),$&&nt<3){let xt=.038+n()*.039;for(let tt=0;tt<5;tt++){let ct=Math.cos(1.257*tt)*xt,Dt=Math.sin(1.257*tt)*xt;G(gt,T+at-.04,L,gt+ct-Dt*.63,T+at+.035,L+Dt+ct*.63,gt+ct+Dt*.63,T+at+.045,L+Dt-ct*.63,Y,.9)}}}}let Q=new Ee({side:he,vertexColors:!0});Q.onBeforeCompile=X=>{X.uniforms.seconds=t,X.vertexShader=`uniform float seconds;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=.055*sin(position.z*.86+seconds*1.83+position.x*.47)*sin(position.y*3.);`)};for(let{p:X,c:it}of B.values()){let K=new te;K.setAttribute("position",new Gt(X,3)),K.setAttribute("color",new Gt(it,3)),K.setAttribute("normal",new Gt(X.map(($,Y)=>Y%3===1?1:0),3));let k=new Yt(K,Q);k.receiveShadow=!0,i.add(k)}iu(P);let W=fs(),st=nu(t),lt=_n(816);for(let{key:X,items:it,kind:K}of[...o.values()]){if(K==="lamp"&&X==="orb"||K==="lamp"&&X==="box"){let k=new Ki({map:W,blending:Un,color:16740640,depthWrite:!1,transparent:!0,opacity:.62});for(let[$]of it){let Y=new Hs(k);Y.position.setFromMatrixPosition($),Y.scale.setScalar(3.24),i.add(Y)}}if(!(K!=="tree"||X==="flat"))for(let[k,$]of it){let Y=new D().setFromMatrixPosition(k),ot=new D().setFromMatrixScale(k).x,nt=X==="cone";for(let gt=0;gt<(e?12:17);gt++){let L=gt*2.4,T=lt()-.46,at=(gt<3?.19:.69+lt()*.35)*ot,xt=$.clone().multiplyScalar((.97+T*.94+lt()*.53)*(nt?.93:1.16));g("spray",Y.x+Math.sin(L)*at,Y.y+T*ot*(nt?.66:1.08),Y.z+Math.cos(L)*at,ot*(nt?1.36:1.48),ot*(nt?1.83:1.19),1,xt,[-.14-lt()*1.39,L,lt()*2,"YXZ"],"tree")}}}let yt=Kh(),bt=Jh();for(let{key:X,items:it,kind:K}of o.values()){if(K==="tree"&&X!=="spray")continue;let k=new ui(l[X],K==="glass"?yt:X==="spray"?st:K==="lamp"?f:X==="orb"?d:X==="box"?bt:h,it.length);it.forEach(([$,Y],ot)=>{k.setMatrixAt(ot,$),k.setColorAt(ot,Y)}),k.receiveShadow=K!=="lamp",k.castShadow=K!=="lamp",K==="mirror"&&k.layers.enable(1),i.add(k)}return{solids:r,animate:R}}function mu(i){let t=matchMedia("(max-width:820px)").matches,e=new ga({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=_o;let n=Math.min(devicePixelRatio,t?1.32:1.52);e.setPixelRatio(n);let s=new ks,r=new Se(55,1,.085,1020),o=du(s,e,t),{solids:a,animate:c}=pu(s,o.t,t),l=au(s),h=lu(s),f=ou(s),d=f.root.position,m=new Fe,g=new Yt(new pi(.37),new _e({color:16774319})),x=new Yt(new pi(.47),new _e({color:16763236,wireframe:!0}));m.add(g,x),m.scale.set(1,1.61,1),s.add(m);let p=_n(992),u=new ui(new pi(1),new _e({color:16767867}),180),y=new ge,b=Array.from({length:u.count},()=>[p()*32,p()*12,p()*32]);u.frustumCulled=!1,s.add(u);let v=0,E=.167,A=0,C=5.36,P=On[0],S=0,_=0,R=!0,U=1,N=1,B=0,G=0,H=!1,Q=0,W=0,st=()=>{let{clientWidth:Y,clientHeight:ot}=i;!Y||!ot||(r.aspect=Y/ot,r.updateProjectionMatrix(),e.setPixelRatio(Math.min(H?.92:n,Math.sqrt(34e5/(Y*ot)))),e.setSize(Y,ot,!1))};function lt(Y){P=Y;let[ot,nt]=Y.spawn;d.set(ot,Ei(ot,nt),nt),Q=W=_=S=0,v=A=Y.yaw,f.root.rotation.y=v,U=N,E=Y.key==="hill"?.4:Y.key==="art"?-.061:Y.key==="lake"?.025:.045,C=5.36,R=!0,G=0}function yt(Y){N=Y}let bt=new D,X=new D,it=new D,K=new D;function k(Y,ot,nt,gt){for(let L of a)if(nt<L.top&&nt+1.8>L.y&&Math.abs(Y-L.x)<L.w+gt&&Math.abs(ot-L.z)<L.d+gt)return!0;return!1}function $(Y,ot,nt){B+=Y;let gt=B;U+=(N-U)*(1-Math.exp(-Y*3)),o.hour(U);let L=Math.sin(v),T=Math.cos(v),at=Math.max(1,Math.hypot(ot.x,ot.y)),xt=(ot.run?8.6:4.55)/at,tt=(T*ot.x-L*ot.y)*xt,ct=(-L*ot.x-T*ot.y)*xt,Dt=!R&&ot.jump&&_<0,mt=1-Math.exp(-Y*(R?14:4));Q+=(tt-Q)*mt,W+=(ct-W)*mt,S=Math.hypot(Q,W),S>.16&&(A=Math.atan2(-Q,-W)),ot.press&&R&&(_=8.55,R=!1);let Rt=Ei(d.x,d.z),Jt=(q,Ct)=>{let pt=Ei(q,Ct);pt<.4||pt>Math.max(d.y+.45,Rt+.45)||k(q,Ct,d.y,.32)||(d.x=q,d.z=Ct)},ee=Math.max(1,Math.ceil(S*Y/.15));for(let q=0;q<ee;q++)Jt(d.x+Y*Q/ee,d.z),Jt(d.x,d.z+Y*W/ee);let I=Ei(d.x,d.z);_=Dt?Math.max(-1.55,_-Y*7):_-18.5*Y,d.y+=Y*_,d.y<=I||R&&d.y-I<.31?(R=!0,_=0,d.y=I):R=!1,f.motion(gt,Y,S,A,!R,Dt,I);let M=C+S*.12+(Dt?1.25:0);K.copy(d),K.y+=1.75,K.x+=T*(r.aspect<.82?.28:1.02),K.z-=L*(r.aspect<.82?.28:1.02),it.set(Math.sin(v)*Math.cos(E),Math.sin(E),Math.cos(v)*Math.cos(E));let V=M;k(K.x,K.z,d.y,.18)&&(K.x=d.x,K.z=d.z);for(let q=.48;q<=M;q+=.24)if(X.copy(K).addScaledVector(it,q),X.y<Ei(X.x,X.z)+.25||k(X.x,X.z,X.y,.11)){V=q-.22;break}bt.copy(K).addScaledVector(it,V),!G||Math.abs(V-M)>.1?r.position.copy(bt):r.position.lerp(bt,1-Math.exp(-Y*18)),r.lookAt(K),r.fov+=(56+S*.981+(Dt?5:0)-r.fov)*(1-Math.exp(-Y*5)),r.updateProjectionMatrix();let j=Ti(d.x,d.z,P.x,P.z);m.visible=j>3.3&&!nt,m.position.set(P.x,Ei(P.x,P.z)+2.55+.16*Math.cos(gt*2.8),P.z),m.rotation.y=gt;for(let q=0;q<b.length;q++){let[Ct,pt,Pt]=b[q];y.position.set((Ct+gt*1.5-d.x%32+128)%32+d.x-16,(pt-gt*.42%12+12)%12+d.y-.6,(Pt+Math.sin(gt+q)*.41-d.z%32+128)%32+d.z-16),y.rotation.set(gt+q,gt*4+q,gt*.3),y.scale.set(.012,.035,.012),y.updateMatrix(),u.setMatrixAt(q,y.matrix)}u.instanceMatrix.needsUpdate=!0,c(gt),l(gt,d),h(gt,U>1.68);let rt=G===0||d.z<54&&(!H||G%3===0)||G%12===0;return o.paint(r,d,gt,rt),G++,G===30&&Y>.04&&!H&&(H=!0,st()),{x:d.x,y:d.y,z:d.z,yaw:v,dist:j,grounded:R,glide:Dt,speed:S}}return{resize:st,tick:$,warp:lt,hour:yt,aim:Y=>{P=Y,v=Math.atan2(d.x-Y.x,d.z-Y.z)},orbit(Y,ot){v-=Y*.0053,E=xn(E+ot*.004,-.19,1.13)},zoom(Y){C=xn(C+Y*.005,3.2,9)},get target(){return P},get position(){return d},get stats(){return e.info.render}}}function gu(){let i,t,e,n=0,s=0,r=0;function o(h,f=.34,d=.056,m="sine"){if(!i||i.state!=="running")return;let g=i.currentTime,x=i.createOscillator(),p=i.createGain();x.frequency.value=h,x.type=m,p.gain.setValueAtTime(0,g),p.gain.linearRampToValueAtTime(d,g+.018),p.gain.exponentialRampToValueAtTime(1e-4,g+f),x.connect(p).connect(t),x.start(),x.stop(g+f+.01)}function a(){o(587,.92),o(880,1.32,.034),o(1174,.82,.018)}function c(h){if(!h)return i?.suspend();if(!i){i=new AudioContext,t=i.createGain(),t.gain.value=.44,t.connect(i.destination);let f=i.createBuffer(1,i.sampleRate*4,i.sampleRate),d=f.getChannelData(0);for(let x=0;x<d.length;x++)d[x]=Math.random()-.5;e=i.createBiquadFilter(),e.type="lowpass",e.frequency.value=490;let m=i.createBufferSource();m.buffer=f,m.loop=!0;let g=i.createGain();g.gain.value=.45,m.connect(e).connect(g).connect(t),m.start()}i.resume().then(a)}function l(h){if(!i||i.state!=="running")return;let f=i.currentTime;if(f>r){let d=[0,7,14,16,19,14,7,9,-3,4,9,14,16,9,4,2,-5,2,7,11,14,7,11,14,-7,0,7,9,14,16,19,21],m=d[s%d.length],g=196*2**(m/12);s%8===0&&o(g/2,3.95,.039),s%4!==3&&o(g,1.55,s%4===0?.037:.022),s%4===2&&o(g*2,1.26,.014),r=f+.44,s++}e.frequency.setTargetAtTime((h.z<15?880:360)+h.speed*31+Math.sin(f*1.43)*130,f,.27),h.grounded&&h.speed>.65&&f-n>1.38/(h.speed+1.14)&&(o(h.z<8?121:81,.119,.056,"triangle"),n=f)}return{toggle:c,step:l,chime:a}}function K0(){let i=document.createElement("dialog");i.id="journey-walk",i.setAttribute("aria-label","\u6771\u6D77\u306E\u65C5\u3092\u6B69\u304F"),i.innerHTML=`<canvas class="view" tabindex="0" aria-label="\u65C5\u884C\u5148\u3092\u5DE1\u308B3D\u306E\u4E16\u754C"></canvas>
 <div class="vignette"></div>
 <div class="way"><div class="chapter"></div><strong></strong><div class="task"></div></div>
 <div class="tools">
 <button data-op="time" title="\u6642\u523B\u3092\u5909\u66F4">\u5915\u666F</button>
 <button data-op="sound" aria-pressed="false">\u97F3 OFF</button>
 <button data-op="photo">\u64AE\u5F71</button>
 <button data-op="help" aria-label="\u64CD\u4F5C\u65B9\u6CD5">?</button>
 <button data-op="exit">\u65C5\u7A0B\u306B\u623B\u308B</button></div>
 <button class="compass" data-op="list" aria-label="\u65C5\u306E\u5730\u56F3\u3068\u884C\u304D\u5148"><canvas width="294" height="294"></canvas></button>
 <div class="trail"></div><div class="navigation"><i>\u2191</i><span></span></div>
 <div class="tips">WASD / \u77E2\u5370\u3000\u79FB\u52D5\u3000\u3000 Shift\u3000\u8D70\u308B\u3000\u3000 Space\u3000\u8DF3\u3076\u30FB\u9577\u62BC\u3057\u3067\u6ED1\u7A7A\u3000\u3000 \u30C9\u30E9\u30C3\u30B0\u3000\u8996\u70B9</div>
 <div class="stick"><i></i></div>
 <div class="action"><button data-key="run">\u8D70\u308B</button><button data-key="jump">\u8DF3\u3076</button></div>
 <div class="cardinal"><button data-op="grab">\u65C5\u306E\u5370\u3092\u96C6\u3081\u308B\u3000E</button></div>
 <section class="sheet" hidden><button class="close" data-op="resume" aria-label="\u9589\u3058\u308B">\xD7</button><div></div></section>
 <div class="boot">\u6771\u6D77\u306E\u98A8\u666F\u3092\u63CF\u3044\u3066\u3044\u307E\u3059\u2026</div>`;let t={time:"M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10l3 3m0-16l-3 3M7 17l-3 3",sound:"M8 17V6l12-3v12M8 10l12-3M8 17a3 2.5 0 1 1-6 1a3 2.5 0 1 1 6-1m12-2a3 2.5 0 1 1-6 1a3 2.5 0 1 1 6-1",photo:"M2 7h5l2-3h6l2 3h5v13H2zM8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0",exit:"M21 12H4m8-8-8 8 8 8"};for(let L of i.querySelectorAll(".tools button")){let T=t[L.dataset.op];T&&(L.innerHTML=`<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="${T}" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${L.textContent}</span>`)}document.body.append(i);let e=L=>i.querySelector(L),n=e(".view"),s=e(".compass canvas").getContext("2d"),r=gu(),o=new Set,a,c,l,h,f=!1,d=!1,m,g=new Set,x=!1,p=0,u="",y,b=!1,v=!1,E=!1,A=0,C=0,P=[["\u5915\u666F",1],["\u663C\u5149",0],["\u897F\u65E5",.67],["\u661F\u591C",2]],S=()=>{g.clear(),A=C=0,E=v=b=!1,e(".stick i").style.transform=""};function _(){S(),d=!0,cancelAnimationFrame(h),r.toggle(!1)}function R(){f=!1,_(),i.close()}function U(L){_(),e(".sheet>div").innerHTML=L,e(".sheet").hidden=!1,e(".close").focus()}function N(){!a||!f||(S(),e(".sheet").hidden=!0,d=!1,m=performance.now(),a.resize(),x&&r.toggle(!0),n.focus({preventScroll:!0}),cancelAnimationFrame(h),h=requestAnimationFrame(nt))}let B=L=>String(L??"").replace(/[<>&"']/g,T=>"&#"+T.charCodeAt(0)+";");function G(L){return L.day?"DAY "+String(L.day).padStart(2,"0")+(L.date?"\u3000"+L.date.slice(5).replace("-","/"):"")+(L.step?.start?"\u3000"+L.step.start:""):L.key==="hill"?"\u5275\u4F5C\u30A8\u30EA\u30A2":"\u65C5\u7A0B\u5916\u306E\u5BC4\u308A\u9053"}function H(L,T=!1){l=L,T?a.aim(L):a.warp(L),u="",e(".chapter").textContent=G(L)+(L.key==="hill"?"":"\u3000/\u3000\u5275\u4F5C\u306E\u5CF6"),e(".way strong").textContent=L.name+"\u3000"+L.title,e(".trail").innerHTML=c.map((at,xt)=>`<button aria-pressed="${L.key===at.key}" data-route="${xt}">${o.has(at.key)?"\u2713":at.day+"\u65E5\u76EE"}\u3000${at.name}</button>`).join("")+'<button data-op="list">\u5168\u57DF\u56F3</button>',e(".cardinal").hidden=!0,N()}let Q;function W(){let L=document.createElement("canvas");L.width=480,L.height=352;let T=L.getContext("2d"),at=T.createImageData(480,352),xt=[[33,86,108],[46,119,139],[78,158,163],[246,219,168],[182,192,129],[138,171,113],[104,152,109],[83,136,100],[114,143,108],[152,159,121],[190,173,138]];for(let tt=0;tt<352;tt++)for(let ct=0;ct<480;ct++){let Dt=ct/2-120,mt=tt/2-16,Rt=De(Dt,mt),Jt=Rt<.4?Rt<-6?0:Rt<-2?1:2:Rt<1?3:Math.min(10,4+Math.floor(Rt/2.76)),ee=Rt>1?1+.38*(De(Dt-1,mt+1)-Rt):1,I=xt[Jt],M=4*(480*tt+ct);at.data[M]=ee*I[0],at.data[M+1]=ee*I[1],at.data[M+2]=ee*I[2],at.data[M+3]=255}return T.putImageData(at,0,0),L}function st(L,T,at,xt,tt){let ct=L.canvas.width;L.save(),L.scale(ct/300,ct/300),L.fillStyle="#21566c",L.fillRect(0,0,300,300),L.translate(150,150);let Dt=tt?1.26:1.82;L.scale(Dt,Dt),L.translate(-(tt?0:T),-(tt?60:at)),L.drawImage(Q??=W(),-120,-16,240,176),L.lineCap="round",L.lineJoin="round";for(let mt of[...Vl,[[0,6],[0,-10]]]){L.beginPath();for(let[Rt,Jt]of mt)L.lineTo(Rt,Jt);L.lineWidth=3.61,L.strokeStyle="#775a4088",L.stroke(),L.lineWidth=2,L.strokeStyle="#ffebbc",L.stroke()}L.beginPath(),L.moveTo(T,at),L.lineTo(l.x,l.z),L.setLineDash([3,3]),L.lineWidth=1.65,L.strokeStyle="#ffd070",L.stroke(),L.setLineDash([]);for(let mt of On)L.fillStyle=mt.key===l.key?"#ffbd3a":"#fff4cd",L.beginPath(),L.arc(mt.x,mt.z,4.23,0,Math.PI*2),L.fill(),L.strokeStyle="#53372b",L.lineWidth=1.25,L.stroke(),tt&&(L.textAlign="center",L.font="bold 10px sans-serif",L.fillStyle="#163838",L.strokeStyle="#fff4cd",L.lineWidth=2.25,L.strokeText(mt.name,mt.x,mt.z-7),L.fillText(mt.name,mt.x,mt.z-7));L.translate(T,at),L.rotate(-xt),L.fillStyle="#fff",L.strokeStyle="#273a40",L.lineWidth=1.5,L.beginPath(),L.moveTo(0,-8),L.lineTo(5.2,5.5),L.lineTo(0,3.1),L.lineTo(-5.2,5.5),L.closePath(),L.fill(),L.stroke(),L.restore()}function lt(){U(`<small>\u65C5\u306E\u5370\u3000${o.size} / 5</small><h2>\u6B21\u306F\u3001\u3069\u3053\u3078\u3002</h2><canvas width="480" height="480"></canvas>
 ${On.map((L,T)=>{let at=c.find(xt=>xt.key===L.key);return`<div class="place"><span>${o.has(L.key)?"\u2713 ":""}${L.name}<small>${at?at.day+"\u65E5\u76EE":L.key==="hill"?"\u5275\u4F5C":"\u65C5\u7A0B\u5916"}</small></span><button data-aim="${T}">\u9053\u3057\u308B\u3079</button><button data-warp="${T}">\u79FB\u52D5</button></div>`}).join("")}
 <p>\u5B9F\u666F\u3092\u3082\u3068\u306B\u3057\u305F\u5275\u4F5C\u306E\u5CF6\u3067\u3059\u3002\u4F4D\u7F6E\u30FB\u5927\u304D\u3055\u306F\u6F14\u51FA\u7528\u3067\u3001\u5B9F\u969B\u306E\u7D4C\u8DEF\u3084\u6240\u8981\u6642\u9593\u306F\u65C5\u884C\u30D7\u30E9\u30F3\u3092\u3054\u89A7\u304F\u3060\u3055\u3044\u3002</p>`),st(e(".sheet canvas").getContext("2d"),a.position.x,a.position.z,0,!0)}function yt(){if(!y||d)return;o.add(y.key);let L=c.find(tt=>!o.has(tt.key)),T=y.step,at=y.photo?.startsWith("answer-assets/")||y.photo?.startsWith("data:image/")?'<img class="memory" alt="\u65C5\u5148\u306E\u53C2\u8003\u5199\u771F" src="'+B(y.photo)+'">':"",xt=e('[data-route="'+c.findIndex(tt=>tt.key===y.key)+'"]');xt&&(xt.textContent="\u2713\u3000"+y.name),U(`<small>\u25C6\u3000\u65C5\u306E\u5370\u3000${o.size} / 5</small><h2>${y.name}\u306E\u8A18\u61B6</h2>${at}
 <p>${G(y)}</p><strong>${B(T?.title??y.title)}</strong><p>${B(T?.detail??y.hint)}</p>
 ${T?'<button data-op="day">\u3053\u306E\u65E5\u306E\u65C5\u7A0B\u3092\u898B\u308B</button>':""}
 ${L?'<button data-op="next">\u6B21\u306E\u65C5\u3078\u3000'+L.name+" \u2192</button>":'<p>\u7ACB\u3061\u5BC4\u308A\u5148\u306E\u5370\u304C\u305D\u308D\u3044\u307E\u3057\u305F\u3002\u30B2\u30FC\u30E0\u9650\u5B9A\u306E\u661F\u591C\u3092\u697D\u3057\u3081\u307E\u3059\u3002</p><button data-op="festival">\u661F\u591C\u306E\u5F01\u5929\u5CF6\u3078 \u2192</button>'}
 <button data-op="resume">\u81EA\u7531\u306B\u6B69\u304F</button>`)}function bt(){a.tick(0,{x:0,y:0},!0),n.toBlob(L=>{if(!L)return;let T=URL.createObjectURL(L),at=document.createElement("a");at.href=T,at.download="\u6771\u6D77\u306E\u65C5-"+l.name+".png",at.click(),setTimeout(()=>URL.revokeObjectURL(T),2e3)})}function X(){let[L,T]=P[p];e('[data-op="time"] span').textContent=L,a.hour(T)}function it(L){if(L==="exit"||!a)return R();if(L==="resume")return N();if(L==="list")return lt();if(L==="help")return U(`<small>\u98A8\u666F\u3092\u6B69\u304F\u3000/\u3000\u64CD\u4F5C</small><h2>\u5149\u308B\u5370\u3092\u63A2\u305D\u3046</h2>
 <p>WASD\u30FB\u77E2\u5370\u30AD\u30FC\u304B\u5DE6\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u79FB\u52D5\u3002\u30C9\u30E9\u30C3\u30B0\u3067\u5468\u56F2\u3092\u898B\u6E21\u3057\u3001\u30DB\u30A4\u30FC\u30EB\u3067\u30BA\u30FC\u30E0\u3002Shift\u3067\u8D70\u308A\u3001\u30B9\u30DA\u30FC\u30B9\u9577\u62BC\u3057\u3067\u30B8\u30E3\u30F3\u30D7\u304B\u3089\u6ED1\u7A7A\u3002\u9AD8\u53F0\u304B\u3089\u98DB\u3076\u306E\u304C\u304A\u3059\u3059\u3081\u3067\u3059\u3002</p>
 <p>\u3072\u3057\u5F62\u306E\u5149\u306B\u8FD1\u3065\u304D\u300C\u65C5\u306E\u5370\u300D\u3092\u62BC\u3059\u3068\u3001\u305D\u306E\u5834\u6240\u3067\u306E\u904E\u3054\u3057\u65B9\u3092\u8AAD\u3081\u307E\u3059\u3002\u5168\u57DF\u56F3\u304B\u3089\u306F\u9053\u3057\u308B\u3079\u3068\u77AC\u9593\u79FB\u52D5\u3092\u9078\u3079\u307E\u3059\u3002\u5370\u306F\u30DA\u30FC\u30B8\u3092\u9589\u3058\u308B\u307E\u3067\u6B8B\u308A\u307E\u3059\u3002</p>
 <p>\u64AE\u5F71\u306F\u64CD\u4F5C\u8868\u793A\u3092\u9664\u3044\u305FPNG\u3092\u4FDD\u5B58\u3057\u307E\u3059\u3002Esc\u3067\u9589\u3058\u308B\u304B\u3001\u65C5\u7A0B\u306B\u623B\u308A\u307E\u3059\u3002</p><button data-op="resume">\u65C5\u3092\u7D9A\u3051\u308B</button>`);if(L==="day"){let T=y.day;R(),gt?.(T,y.key);return}if(L==="festival"){p=3,X(),H(c.find(T=>T.key==="lake")??On[0]);return}if(L==="next")return H(c.find(T=>!o.has(T.key)));if(L==="grab")return yt();if(L==="photo")return bt();if(L==="sound"){x=!x,r.toggle(x);let T=e('[data-op="sound"]');T.querySelector("span").textContent=x?"\u97F3 ON":"\u97F3 OFF",T.setAttribute("aria-pressed",String(x))}L==="time"&&(p=(p+1)%(c.every(T=>o.has(T.key))?P.length:3),X())}i.onclick=L=>{let T=L.target.closest("button");if(!T||!f)return;let at=T.dataset;if(at.op)return it(at.op);if(at.route)return H(c[Number(at.route)]);if(at.warp||at.aim){let xt=On[Number(at.warp??at.aim)];H(c.find(tt=>tt.key===xt.key)??xt,!!at.aim)}},i.oncancel=L=>{L.preventDefault(),d&&a?N():R()},window.addEventListener("keydown",L=>{!f||d||L.ctrlKey||L.metaKey||L.altKey||L.code==="Space"&&L.target.tagName==="BUTTON"&&L.target.matches(":focus-visible")||(L.code==="KeyE"&&!L.repeat&&yt(),L.code==="KeyM"&&!L.repeat&&lt(),(L.code==="Space"||L.code.startsWith("Arrow"))&&L.preventDefault(),g.add(L.code),L.code==="Space"&&!L.repeat&&(E=!0))}),window.addEventListener("keyup",L=>g.delete(L.code)),window.addEventListener("blur",S),document.addEventListener("visibilitychange",()=>{f&&(document.hidden?(S(),r.toggle(!1)):x&&!d&&r.toggle(!0))}),window.addEventListener("resize",()=>{f&&a?.resize()});function K(L,T,at,xt){let tt=null;L.onpointerdown=ct=>{tt===null&&(tt=ct.pointerId,L.setPointerCapture(tt),T(ct))},L.onpointermove=ct=>{ct.pointerId===tt&&at(ct)},L.onlostpointercapture=ct=>{ct.pointerId===tt&&(tt=null,xt())}}let k,$;K(n,L=>{k=L.clientX,$=L.clientY,n.focus()},L=>{a.orbit(L.clientX-k,L.clientY-$),k=L.clientX,$=L.clientY},()=>{}),n.onwheel=L=>{L.preventDefault(),a?.zoom(L.deltaY)};let Y=e(".stick");function ot(L){let T=Y.getBoundingClientRect(),at=L.clientX-(T.left+T.width*.5),xt=L.clientY-(T.top+T.height*.5),tt=Math.max(32,Math.hypot(at,xt));A=at/tt,C=-xt/tt,e(".stick i").style.transform=`translate(${A*32}px,${-C*32}px)`}K(Y,ot,ot,()=>{A=C=0,e(".stick i").style.transform=""}),K(e('[data-key="jump"]'),()=>{E=v=!0},()=>{},()=>v=!1),K(e('[data-key="run"]'),()=>b=!0,()=>{},()=>b=!1);function nt(L){if(d||!f)return;let T=xn((L-m)/1e3,.001,.075);m=L;let at=(Rt,Jt)=>Number(g.has(Rt)||g.has(Jt)),xt={x:A+at("KeyD","ArrowRight")-at("KeyA","ArrowLeft"),y:C+at("KeyW","ArrowUp")-at("KeyS","ArrowDown"),run:b||at("ShiftLeft","ShiftRight"),jump:v||g.has("Space"),press:E};E=!1;let tt=a.tick(T,xt,o.has(l.key));r.step(tt),st(s,tt.x,tt.z,tt.yaw,!1),y=On.find(Rt=>Math.hypot(tt.x-Rt.x,tt.z-Rt.z)<3.58),y&&(y=c.find(Rt=>Rt.key===y.key)??y);let ct=y?.key??"none";u!==ct&&(u=ct,e(".cardinal").hidden=!y,y&&(e(".cardinal button").textContent=y.name+"\u306E\u65C5\u306E\u5370\u3000E"));let Dt=Math.atan2(l.x-tt.x,tt.z-l.z)+tt.yaw;e(".task").textContent!==l.hint&&(e(".task").textContent=l.hint),e(".navigation i").style.transform="rotate("+Dt+"rad)";let mt="\u3000"+(tt.dist<3.6?"\u5230\u7740":Math.ceil(tt.dist)+" m")+"\u3000\xB7\u3000"+(tt.glide?"\u6ED1\u7A7A\u4E2D":o.has(l.key)?"\u53D6\u5F97\u6E08\u307F":"\u65C5\u306E\u5370 "+o.size+"/5");e(".navigation span").textContent!==mt&&(e(".navigation span").textContent=mt),n.dataset.state=JSON.stringify([tt.x,tt.y,tt.z,tt.yaw,tt.glide,tt.grounded,l.key]),e(".boot").hidden=!0,h=requestAnimationFrame(nt)}let gt;return async function(T,at,xt){if(!(f||!T.length)&&(f=!0,d=!0,gt=xt,c=T.map(tt=>({...On.find(ct=>ct.key===tt.key),...tt})),p=c[at].key==="lake"?0:1,i.showModal(),e(".sheet").hidden=!0,e(".boot").hidden=!1,await new Promise(tt=>requestAnimationFrame(()=>requestAnimationFrame(tt))),!!f))try{if(await jh(),!f)return;a??=mu(n),X(),H(c[at])}catch(tt){console.error(tt),e(".boot").hidden=!0,U('<h2>3D\u8868\u793A\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093</h2><p>WebGL 2\u306B\u5BFE\u5FDC\u3057\u305F\u30D6\u30E9\u30A6\u30B6\u3067\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2\u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5199\u771F\u3068\u5730\u56F3\u306F\u65C5\u884C\u30D7\u30E9\u30F3\u3067\u3054\u89A7\u3044\u305F\u3060\u3051\u307E\u3059\u3002</p><button data-op="exit">\u65C5\u7A0B\u306B\u623B\u308B</button>')}}}var xu;function ql(...i){return xu??=K0(),xu(...i)}window.tokaiWalk=ql;var Yl=document.querySelector("#walk-generated");Yl&&(Yl.onclick=()=>{let i=JSON.parse(Yl.dataset.route);ql(i,0,(t,e)=>{let n=i.find(s=>s.key===e)?.index;document.getElementById("step-"+n)?.scrollIntoView()})});})();
