/*! Big Show for HomeDarts, MIT License, https://github.com/Dennis-Otto/homedarts-big-show */
/*! with three.js r188, https://threejs.org

The MIT License

Copyright © 2010-2026 three.js authors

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
var e0=Object.defineProperty;var n0=(i,t)=>{for(var e in t)e0(i,e,{get:t[e],enumerable:!0})};var Ef=0,ph=1,Cf=2;var as=1,Rf=2,Zs=3,zi=0,cn=1,Ae=2,gi=0,Js=1,hn=2,mh=3,gh=4,Pf=5;var ls=100,If=101,Lf=102,Df=103,Nf=104,Uf=200,Ff=201,Of=202,kf=203,vh=204,xh=205,Bf=206,zf=207,Gf=208,Vf=209,Hf=210,Wf=211,Xf=212,qf=213,Yf=214,ha=0,ua=1,fa=2,ks=3,da=4,pa=5,ma=6,ga=7,_h=0,$f=1,Zf=2,Kn=0,yh=1,bh=2,Mh=3,Sh=4,wh=5,Ah=6,Th=7;var Eh=300,vi=301,Gi=302,cs=303,Jr=304,va=1e3,Mn=1001,xa=1002,Pe=1003,Wa=1004;var Ch=1005;var De=1006,Jf=1007;var Gn=1008;var xn=1009,Rh=1010,Ph=1011,Ks=1012,Xa=1013,An=1014,Ke=1015,Tn=1016,qa=1017,Ya=1018,hs=1020,Ih=35902,Lh=35899,Dh=1021,Nh=1022,un=1023,Zn=1026,jn=1027,$a=1028,Za=1029,Vi=1030,Ja=1031;var Ka=1033,Kr=33776,jr=33777,Qr=33778,to=33779,ja=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,eo=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,vl=37817,xl=37818,_l=37819,yl=37820,bl=37821,Ml=36492,Sl=36494,wl=36495,Al=36283,Tl=36284,no=36285,El=36286;var Mr=2300,_a=2301,la=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Kf=3200;var Cl=0,jf=1,xi="",Je="srgb",Pi="srgb-linear",Sr="linear",_e="srgb";var ca=7680;var Qf=519,td=512,ed=513,nd=514,Uh=515,id=516,sd=517,Fh=518,Oh=519,rd=35044;var io="300 es",In=2e3,Bs=2001;function i0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var s0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(s0.Float16Array=Float16Array);function r0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=wr("canvas");return i.style.display="block",i}var Xu={},zs=null;function kh(...i){let t="THREE."+i.shift();zs?zs("log",t,...i):console.log(t,...i)}function ad(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=ad(i);let t="THREE."+i.shift();if(zs)zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=ad(i);let t="THREE."+i.shift();if(zs)zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in Xu||(Xu[t]=!0,Yt(...i))}function ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cd={[ha]:ha,[fa]:ma,[da]:da,[ks]:pa,[ua]:ua,[ma]:fa,[ga]:ga,[pa]:ks},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,xr=Math.PI/180,ts=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Bh(i,t){return(i%t+t)%t}function o0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function a0(i,t,e){return i!==t?(e-i)/(t-i):0}function _r(i,t,e){return(1-e)*i+e*t}function l0(i,t,e,n){return _r(i,t,1-Math.exp(-e*n))}function c0(i,t=1){return t-Math.abs(Bh(i,t*2)-t)}function h0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function u0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function f0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function d0(i,t){return i+Math.random()*(t-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(qu=i);let t=qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function g0(i){return i*xr}function v0(i){return i*ts}function x0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function so(i){return Math.pow(2,Math.floor(Math.log2(i)))}function y0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*p,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*u,a*h,a*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ro={DEG2RAD:xr,RAD2DEG:ts,generateUUID:us,clamp:ee,euclideanModulo:Bh,mapLinear:o0,inverseLerp:a0,lerp:_r,damp:l0,pingpong:c0,smoothstep:h0,smootherstep:u0,randInt:f0,randFloat:d0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:v0,isPowerOfTwo:x0,ceilPowerOfTwo:_0,floorPowerOfTwo:so,setQuaternionFromProperEuler:y0,normalize:ud,denormalize:hd},it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[o+0],u=r[o+1],d=r[o+2],v=r[o+3];if(p!==v||l!==f||c!==u||h!==d){let g=l*f+c*u+h*d+p*v;g<0&&(f=-f,u=-u,d=-d,v=-v,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,l=l*m+f*a,c=c*m+u*a,h=h*m+d*a,p=p*m+v*a}else{l=l*m+f*a,c=c*m+u*a,h=h*m+d*a,p=p*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*u-c*f,t[e+1]=l*d+h*f+c*p-a*u,t[e+2]=c*d+h*u+a*f-l*p,t[e+3]=h*d-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),f=l(n/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"YXZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"ZXY":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"ZYX":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"YZX":this._x=f*h*p+c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p-f*u*d;break;case"XZY":this._x=f*h*p-c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p+f*u*d;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new U,Yu=new mn,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],u=n[5],d=n[8],v=s[0],g=s[3],m=s[6],_=s[1],b=s[4],y=s[7],S=s[2],M=s[5],x=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*g+a*b+l*M,r[6]=o*m+a*y+l*x,r[1]=c*v+h*_+p*S,r[4]=c*g+h*b+p*M,r[7]=c*m+h*y+p*x,r[2]=f*v+u*_+d*S,r[5]=f*g+u*b+d*M,r[8]=f*m+u*y+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*p+n*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=p*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new Kt,$u=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:$u,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:$u,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var he=b0();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=wr("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M0=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var S0=0,Nc=new U,on=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=De,o=Gn,a=un,l=xn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=us(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Eh;on.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(u+1)/2,S=(m+1)/2,M=(h+f)/4,x=(p+v)/4,w=(d+g)/4;return b>y&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=x/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(p-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,p,f,u,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,f,u,d,v,g)}set(t,e,n,s,r,o,a,l,c,h,p,f,u,d,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=f,m[3]=u,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,d=a*h,v=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,d=c*h,v=c*p;e[0]=f+v*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,d=c*h,v=c*p;e[0]=f-v*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,d=a*h,v=a*p;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+v,e[1]=l*p,e[5]=v*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=v-f*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+d,e[10]=f-v*p}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+v,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w0,t,A0)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ti.crossVectors(n,yn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ti.crossVectors(n,yn)),Ti.normalize(),No.crossVectors(yn,Ti),s[0]=Ti.x,s[4]=No.x,s[8]=yn.x,s[1]=Ti.y,s[5]=No.y,s[9]=yn.y,s[2]=Ti.z,s[6]=No.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],u=n[13],d=n[2],v=n[6],g=n[10],m=n[14],_=n[3],b=n[7],y=n[11],S=n[15],M=s[0],x=s[4],w=s[8],A=s[12],C=s[1],R=s[5],L=s[9],I=s[13],F=s[2],B=s[6],D=s[10],G=s[14],W=s[3],V=s[7],$=s[11],st=s[15];return r[0]=o*M+a*C+l*F+c*W,r[4]=o*x+a*R+l*B+c*V,r[8]=o*w+a*L+l*D+c*$,r[12]=o*A+a*I+l*G+c*st,r[1]=h*M+p*C+f*F+u*W,r[5]=h*x+p*R+f*B+u*V,r[9]=h*w+p*L+f*D+u*$,r[13]=h*A+p*I+f*G+u*st,r[2]=d*M+v*C+g*F+m*W,r[6]=d*x+v*R+g*B+m*V,r[10]=d*w+v*L+g*D+m*$,r[14]=d*A+v*I+g*G+m*st,r[3]=_*M+b*C+y*F+S*W,r[7]=_*x+b*R+y*B+S*V,r[11]=_*w+b*L+y*D+S*$,r[15]=_*A+b*I+y*G+S*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],d=t[3],v=t[7],g=t[11],m=t[15],_=l*u-c*f,b=a*u-c*p,y=a*f-l*p,S=o*u-c*h,M=o*f-l*h,x=o*p-a*h;return e*(v*_-g*b+m*y)-n*(d*_-g*S+m*M)+s*(d*b-v*S+m*x)-r*(d*y-v*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],d=t[12],v=t[13],g=t[14],m=t[15],_=e*a-n*o,b=e*l-s*o,y=e*c-r*o,S=n*l-s*a,M=n*c-r*a,x=s*c-r*l,w=h*v-p*d,A=h*g-f*d,C=h*m-u*d,R=p*g-f*v,L=p*m-u*v,I=f*m-u*g,F=_*I-b*L+y*R+S*C-M*A+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(a*I-l*L+c*R)*B,t[1]=(s*L-n*I-r*R)*B,t[2]=(v*x-g*M+m*S)*B,t[3]=(f*M-p*x-u*S)*B,t[4]=(l*C-o*I-c*A)*B,t[5]=(e*I-s*C+r*A)*B,t[6]=(g*y-d*x-m*b)*B,t[7]=(h*x-f*y+u*b)*B,t[8]=(o*L-a*C+c*w)*B,t[9]=(n*C-e*L-r*w)*B,t[10]=(d*M-v*y+m*_)*B,t[11]=(p*y-h*M-u*_)*B,t[12]=(a*A-o*R-l*w)*B,t[13]=(e*R-n*A+s*w)*B,t[14]=(v*b-d*S-g*_)*B,t[15]=(h*S-p*b+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,d=r*p,v=o*h,g=o*p,m=a*p,_=l*c,b=l*h,y=l*p,S=n.x,M=n.y,x=n.z;return s[0]=(1-(v+m))*S,s[1]=(u+y)*S,s[2]=(d-b)*S,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(f+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(d+b)*x,s[9]=(g-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fn.copy(this);let c=1/o,h=1/a,p=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=p,Fn.elements[9]*=p,Fn.elements[10]*=p,e.setFromRotationMatrix(Fn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===In)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Bs)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===In)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Bs)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new U,Fn=new de,w0=new U(0,0,0),A0=new U(1,1,1),Ti=new U,No=new U,yn=new U,Ju=new de,Ku=new mn,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T0=0,ju=new U,As=new mn,oi=new de,Uo=new U,ur=new U,E0=new U,C0=new mn,Qu=new U(1,0,0),tf=new U(0,1,0),ef=new U(0,0,1),nf={type:"added"},R0={type:"removed"},Ts={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,Ve=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new fi,n=new mn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ur,Uo,this.up):oi.lookAt(Uo,ur,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(oi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R0),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,E0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=t}};Ve.DEFAULT_UP=new U(0,1,0);var et=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Bh(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kc(o,r,t+1/3),this.g=kc(o,r,t),this.b=kc(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return he.workingToColorSpace(en.copy(this),t),Math.round(ee(en.r*255,0,255))*65536+Math.round(ee(en.g*255,0,255))*256+Math.round(ee(en.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Je){he.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Zi),On.s===0&&(On.h=Zi.h),Zi.s===0&&(Zi.h=On.h);let n=_r(On.h,Zi.h,e),s=_r(On.s,Zi.s,e),r=_r(On.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new wt;wt.NAMES=fd;var es=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new U,ai=new U,Bc=new U,li=new U,Es=new U,Cs=new U,sf=new U,zc=new U,Gc=new U,Vc=new U,Hc=new ye,Wc=new ye,Xc=new ye,Er=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ai.subVectors(n,e),Bc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(ai),l=kn.dot(Bc),c=ai.dot(ai),h=ai.dot(Bc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ai.subVectors(t,e),kn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),kn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Cs.subVectors(r,n),zc.subVectors(t,n);let l=Es.dot(zc),c=Cs.dot(zc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=Es.dot(Gc),p=Cs.dot(Gc);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Es,o);Vc.subVectors(t,r);let u=Es.dot(Vc),d=Cs.dot(Vc);if(d>=0&&u<=d)return e.copy(r);let v=u*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Cs,a);let g=h*d-u*p;if(g<=0&&p-h>=0&&u-d>=0)return sf.subVectors(r,s),a=(p-h)/(p-h+(u-d)),e.copy(s).addScaledVector(sf,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Es,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fr),Oo.subVectors(this.max,fr),Rs.subVectors(t.a,fr),Ps.subVectors(t.b,fr),Is.subVectors(t.c,fr),!qc(I0,Rs,Ps,Is,Oo)))return!1;Ei.subVectors(Ps,Rs),Ci.subVectors(Is,Ps),Ji.subVectors(Rs,Is);let e=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-Ji.z,Ji.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,Ji.z,0,-Ji.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-Ji.y,Ji.x,0];return qc(e,Rs,Ps,Is,Oo)?(ko.crossVectors(Ei,Ci),e=[ko.x,ko.y,ko.z],qc(e,Rs,Ps,Is,Oo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new U,new U,new U,new U,new U,new U,new U,new U],Bn=new U,Fo=new Dn,Rs=new U,Ps=new U,Is=new U,Ei=new U,Ci=new U,Ji=new U,fr=new U,Oo=new U,ko=new U,Ki=new U,I0=[1,0,0,0,1,0,0,0,1];function qc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ze=new U,Bo=new it,L0=0,pn=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ud(t,this.array)}};var Cr=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},D0=new Dn,dr=new U,Yc=new U,Ii=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):D0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Yc)),this.expandByPoint(dr.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N0=0,Pn=new de,$c=new Ve,Ls=new U,bn=new Dn,pr=new Dn,qn=new U,zo=new U,Go=new U,Oe=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i0(t)?Rr:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(zo.addVectors(this.boundingBox.min,bn.min),Go.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(zo),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(zo.addVectors(bn.min,pr.min),Go.addVectors(bn.max,pr.max),bn.expandByPoint(zo),bn.expandByPoint(Go)):(bn.expandByPoint(pr.min),bn.expandByPoint(pr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qn.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),qn.add(Ls)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;let h=new U,p=new U,f=new U,u=new it,d=new it,v=new it,g=new U,m=new U;function _(A,C,R){c[A]=c[C]=c[R]=1,h.fromBufferAttribute(n,A),p.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,C),v.fromBufferAttribute(r,R),p.sub(h),f.sub(h),d.sub(u),v.sub(u);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(g.copy(p).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(p,-v.x).multiplyScalar(L),a[A].add(g),a[C].add(g),a[R].add(g),l[A].add(m),l[C].add(m),l[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,C=b.length;A<C;++A){let R=b[A],L=R.start,I=R.count;for(let F=L,B=Math.min(t.count,L+I);F<B;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new U,S=new U,M=new U,x=new U;function w(A){M.fromBufferAttribute(s,A),x.copy(M);let C=a[A];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),S.crossVectors(x,C);let L=S.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,C=n.count;A<C;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,p=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let m=0;m<h;m++)f[d++]=c[u++]}return new pn(f,h,p)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new U,U0=new U,F0=new Kt,nn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(U0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||F0.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},O0=0,Li=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Js,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=xh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new U,Jc=new U,Vo=new U,Ho=new U,Sa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Ho.dot(this.direction),l=-Ho.dot(Vo),c=Ho.lengthSq(),h=Math.abs(1-o*o),p,f,u,d;if(h>0)if(p=o*l-a,f=o*a-l,d=r*h,p>=0)if(f>=-d)if(f<=d){let v=1/h;p*=v,f*=v,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jc).addScaledVector(Vo,f),u}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,v=e.y-o.y,g=e.z-o.z,m=n.x-o.x,_=n.y-o.y,b=n.z-o.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),x,w,A,C,R,L,I,F,B,D,G,W;if(y>=S&&y>=M?(A=l,L=p,B=d,W=m,l>=0?(x=c,w=h,C=f,R=u,I=v,F=g,D=_,G=b):(x=h,w=c,C=u,R=f,I=g,F=v,D=b,G=_)):S>=M?(A=c,L=f,B=v,W=_,c>=0?(x=h,w=l,C=u,R=p,I=g,F=d,D=b,G=m):(x=l,w=h,C=p,R=u,I=d,F=g,D=m,G=b)):(A=h,L=u,B=g,W=b,h>=0?(x=l,w=c,C=p,R=f,I=d,F=v,D=m,G=_):(x=c,w=l,C=f,R=p,I=v,F=d,D=_,G=m)),A===0)return null;let V=x/A,$=w/A,st=1/A,bt=C-V*L,Bt=R-$*L,J=I-V*B,ct=F-$*B,At=D-V*W,Pt=G-$*W,dt=At*ct-Pt*J,Lt=bt*Pt-Bt*At,ge=J*Bt-ct*bt;if(s){if(dt<0||Lt<0||ge<0)return null}else if((dt<0||Lt<0||ge<0)&&(dt>0||Lt>0||ge>0))return null;let Vt=dt+Lt+ge;if(Vt===0)return null;let ie=st*(dt*L+Lt*B+ge*W);return(Vt>0?ie<0:ie>0)?null:this.at(ie/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rf=new de,ji=new Sa,Wo=new Ii,of=new U,Xo=new U,qo=new U,Yo=new U,af=new U,lf=new U,cf=new U,$o=new it,Zo=new it,Jo=new it,Kc=new ye,Ko=new ye,hf=new U,jo=new U,Wt=class extends Ve{constructor(t=new Oe,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(Kc.fromBufferAttribute(o[c],e),a?Ko.addScaledVector(Kc,p):Ko.addScaledVector(Kc.sub(n),p))}n.add(Ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Wo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Wo,of)===null||ji.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),ji.copy(t.ray).applyMatrix4(rf),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=o[g.materialIndex],_=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=_,S=b;y<S;y+=3){let M=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=Qo(this,m,t,n,c,h,p,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=d,m=v;g<m;g+=3){let _=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=Qo(this,o,t,n,c,h,p,_,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=o[g.materialIndex],_=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=_,S=b;y<S;y+=3){let M=y,x=y+1,w=y+2;s=Qo(this,m,t,n,c,h,p,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=d,m=v;g<m;g+=3){let _=g,b=g+1,y=g+2;s=Qo(this,o,t,n,c,h,p,_,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function k0(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function Qo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Xo),i.getVertexAttribute("position",l,qo),i.getVertexAttribute("position",c,Yo);let h=k0(i,t,e,n,Xo,qo,Yo,hf);if(h){let p=new U;Er.getBarycoord(hf,Xo,qo,Yo,p),s&&(i.getVertexAttribute("uv",a,$o),i.getVertexAttribute("uv",l,Zo),i.getVertexAttribute("uv",c,Jo),h.uv=new it().addScaledVector($o,p.x).addScaledVector(Zo,p.y).addScaledVector(Jo,p.z)),r&&(i.getVertexAttribute("uv1",a,$o),i.getVertexAttribute("uv1",l,Zo),i.getVertexAttribute("uv1",c,Jo),h.uv1=new it().addScaledVector($o,p.x).addScaledVector(Zo,p.y).addScaledVector(Jo,p.z)),o&&(i.getVertexAttribute("normal",a,af),i.getVertexAttribute("normal",l,lf),i.getVertexAttribute("normal",c,cf),h.normal=new U().addScaledVector(af,p.x).addScaledVector(lf,p.y).addScaledVector(cf,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Er.getNormal(Xo,qo,Yo,f.normal),h.face=f,h.barycoord=p}return h}var di=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pe,h=Pe,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new de,uf=new de,ta=[],ff=new Dn,B0=new de,mr=new Wt,gr=new Ii,Di=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),ff.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),gr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),uf.multiplyMatrices(n,Ds),mr.matrixWorld=uf,mr.raycast(t,ta);for(let o=0,a=ta.length;o<a;o++){let l=ta[o];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,$a,Ke));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new Ii,z0=new it(.5,.5),ea=new U,Ni=class{constructor(t=new nn,e=new nn,n=new nn,s=new nn,r=new nn,o=new nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],d=r[8],v=r[9],g=r[10],m=r[11],_=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,m-d,S-_).normalize(),s[1].setComponents(c+o,u+h,m+d,S+_).normalize(),s[2].setComponents(c+a,u+p,m+v,S+b).normalize(),s[3].setComponents(c-a,u-p,m-v,S-b).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,u-f,m-g,S-y).normalize();else if(s[4].setComponents(c-l,u-f,m-g,S-y).normalize(),e===In)s[5].setComponents(c+l,u+f,m+g,S+y).normalize();else if(e===Bs)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=z0.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new de,wa=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Pr=class extends on{constructor(t=[],e=vi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends on{constructor(t,e,n=An,s,r,o,a=Pe,l=Pe,c,h=Zn,p=1){if(h!==Zn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends zn{constructor(t,e=An,n=vi,s,r,o=Pe,a=Pe,l,c=Zn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(p,2));function d(v,g,m,_,b,y,S,M,x,w,A){let C=y/x,R=S/w,L=y/2,I=S/2,F=M/2,B=x+1,D=w+1,G=0,W=0,V=new U;for(let $=0;$<D;$++){let st=$*R-I;for(let bt=0;bt<B;bt++){let Bt=bt*C-L;V[v]=Bt*_,V[g]=st*b,V[m]=F,c.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[m]=M>0?1:-1,h.push(V.x,V.y,V.z),p.push(bt/x),p.push(1-$/w),G+=1}}for(let $=0;$<w;$++)for(let st=0;st<x;st++){let bt=f+st+B*$,Bt=f+st+B*($+1),J=f+(st+1)+B*($+1),ct=f+(st+1)+B*$;l.push(bt,Bt,ct),l.push(Bt,J,ct),W+=6}a.addGroup(u,W,A),u+=W,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Dr=class i extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,p=Math.PI/2*t,f=e,u=2*p+f,d=n*2+r,v=s+1,g=new U,m=new U;for(let _=0;_<=d;_++){let b=0,y=0,S=0,M=0;if(_<=n){let A=_/n,C=A*Math.PI/2;y=-h-t*Math.cos(C),S=t*Math.sin(C),M=-t*Math.cos(C),b=A*p}else if(_<=n+r){let A=(_-n)/r;y=-h+A*e,S=t,M=0,b=p+A*f}else{let A=(_-n-r)/n,C=A*Math.PI/2;y=h+t*Math.sin(C),S=t*Math.cos(C),M=t*Math.sin(C),b=p+f+A*p}let x=Math.max(0,Math.min(1,b/u)),w=0;_===0?w=-.5/s:_===d&&(w=.5/s);for(let A=0;A<=s;A++){let C=A/s,R=C*Math.PI*2,L=Math.sin(R),I=Math.cos(R);m.x=-S*I,m.y=y,m.z=S*L,a.push(m.x,m.y,m.z),g.set(-S*I,M,S*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+w,x)}if(_>0){let A=(_-1)*v;for(let C=0;C<s;C++){let R=A+C,L=A+C+1,I=_*v+C,F=_*v+C+1;o.push(R,L,I),o.push(L,F,I)}}}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var ln=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],d=0,v=[],g=n/2,m=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(u,2));function _(){let y=new U,S=new U,M=0,x=(e-t)/n;for(let w=0;w<=r;w++){let A=[],C=w/r,R=C*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,F=I*l+a,B=Math.sin(F),D=Math.cos(F);S.x=R*B,S.y=-C*n+g,S.z=R*D,p.push(S.x,S.y,S.z),y.set(B,x,D).normalize(),f.push(y.x,y.y,y.z),u.push(I,1-C),A.push(d++)}v.push(A)}for(let w=0;w<s;w++)for(let A=0;A<r;A++){let C=v[A][w],R=v[A+1][w],L=v[A+1][w+1],I=v[A][w+1];(t>0||A!==0)&&(h.push(C,R,I),M+=3),(e>0||A!==r-1)&&(h.push(R,L,I),M+=3)}c.addGroup(m,M,0),m+=M}function b(y){let S=d,M=new it,x=new U,w=0,A=y===!0?t:e,C=y===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,g*C,0),f.push(0,C,0),u.push(.5,.5),d++;let R=d;for(let L=0;L<=s;L++){let F=L/s*l+a,B=Math.cos(F),D=Math.sin(F);x.x=A*D,x.y=g*C,x.z=A*B,p.push(x.x,x.y,x.z),f.push(0,C,0),M.x=B*.5+.5,M.y=D*.5*C+.5,u.push(M.x,M.y),d++}for(let L=0;L<s;L++){let I=S+L,F=R+L;y===!0?h.push(F,F+1,I):h.push(F+1,F,I),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new de;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends Ws{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+p)+(l-a)/p;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var pf=new U,mf=new U,jc=new Gh,Qc=new Gh,th=new Gh,Ta=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(p),u),v=Math.pow(p.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),jc.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,d,v,g),Qc.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,d,v,g),th.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,d,v,g)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Qc.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),th.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(jc.calc(l),Qc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function G0(i,t){let e=1-i;return e*e*t}function V0(i,t){return 2*(1-i)*i*t}function H0(i,t){return i*i*t}function yr(i,t,e,n){return G0(i,t)+V0(i,e)+H0(i,n)}function W0(i,t){let e=1-i;return e*e*e*t}function X0(i,t){let e=1-i;return 3*e*e*i*t}function q0(i,t){return 3*(1-i)*i*i*t}function Y0(i,t){return i*i*i*t}function br(i,t,e,n,s){return W0(i,t)+X0(i,e)+q0(i,n)+Y0(i,s)}var Ur=class extends Sn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Sn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fr=class extends Sn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Sn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends Sn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yr(t,s.x,r.x,o.x),yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Sn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yr(t,s.x,r.x,o.x),yr(t,s.y,r.y,o.y),yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,l.x,c.x,h.x,p.x),gf(a,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ta,CubicBezierCurve:Ur,CubicBezierCurve3:Ea,EllipseCurve:Ws,LineCurve:Fr,LineCurve3:Ca,QuadraticBezierCurve:Or,QuadraticBezierCurve3:Ra,SplineCurve:kr}),Pa=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ns=class extends Pa{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fr(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Or(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ur(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ws(t,e,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pi=class extends ns{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ns().fromJSON(s))}return this}};function $0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Q0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,p=l;for(let f=e;f<s;f+=e){let u=i[f],d=i[f+1];u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>p&&(p=d)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Br(r,o,e,a,l,c,0),o}function dd(i,t,e,n,s){let r;if(s===hm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vf(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(Gr(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||Le(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?J0(i,n,s,r):Z0(i)){t.push(l.i,i.i,c.i),Gr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=K0(is(i),t),Br(i,t,e,n,s,r,2)):o===2&&j0(i,t,e,n,s,r):Br(is(i),t,e,n,s,r,1);break}}}function Z0(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=p&&d.y<=u&&vr(s,a,r,l,o,c,d.x,d.y)&&Le(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function J0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,f=o.y,u=Math.min(a,l,c),d=Math.min(h,p,f),v=Math.max(a,l,c),g=Math.max(h,p,f),m=ah(u,d,t,e,n),_=ah(v,g,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=_;){if(b.x>=u&&b.x<=v&&b.y>=d&&b.y<=g&&b!==s&&b!==o&&vr(a,h,l,p,c,f,b.x,b.y)&&Le(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=u&&y.x<=v&&y.y>=d&&y.y<=g&&y!==s&&y!==o&&vr(a,h,l,p,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=v&&b.y>=d&&b.y<=g&&b!==s&&b!==o&&vr(a,h,l,p,c,f,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=v&&y.y>=d&&y.y<=g&&y!==s&&y!==o&&vr(a,h,l,p,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function K0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xs(n,s)&&md(n,e,e.next,s)&&zr(n,s)&&zr(s,n)&&(t.push(n.i,e.i,s.i),Gr(e),Gr(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function j0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&am(o,a)){let l=gd(o,a);o=is(o,o.next),l=is(l,l.next),Br(o,t,e,n,s,r,0),Br(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Q0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=dd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(om(c))}s.sort(tm);for(let r=0;r<s.length;r++)e=em(s[r],e);return e}function tm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function em(i,t){let e=nm(i,t);if(!e)return t;let n=gd(e,i);return is(n,n.next),is(e,e.next)}function nm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);zr(e,i)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&im(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function im(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function sm(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pd(i,t,e,n,s,r,o,a)}function am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lm(i,t)&&(zr(i,t)&&zr(t,i)&&cm(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Xs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function md(i,t,e,n){let s=ia(Le(i,t,e)),r=ia(Le(i,t,n)),o=ia(Le(e,n,i)),a=ia(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function lm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function cm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gd(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vf(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ch=class{static triangulate(t,e,n=2){return $0(t,e,n)}},Ln=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xf(t),_f(n,t);let o=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_f(n,e[l]);let a=ch.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vr=class i extends Oe{constructor(t=new pi([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:um,b,y=!1,S,M,x,w;if(m){b=m.getSpacedPoints(h),y=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,nt),M=new U,x=new U,w=new U}f||(g=0,u=0,d=0,v=0);let A=a.extractPoints(c),C=A.shape,R=A.holes;!Ln.isClockWise(C)&&(C=C.reverse());for(let nt=0,gt=R.length;nt<gt;nt++){let ft=R[nt];Ln.isClockWise(ft)&&(R[nt]=ft.reverse())}function I(nt){let ft=10000000000000001e-36,It=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let jt=Mt%nt.length,zt=nt[jt],re=zt.x-It.x,le=zt.y-It.y,pe=re*re+le*le,k=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),ke=ft*k*k;if(pe<=ke){nt.splice(jt,1),Mt--;continue}It=zt}}I(C),R.forEach(I);let F=R.length,B=C;for(let nt=0;nt<F;nt++){let gt=R[nt];C=C.concat(gt)}function D(nt,gt,ft){return gt||qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(gt,ft)}let G=C.length;function W(nt,gt,ft){let It,Mt,jt,zt=nt.x-gt.x,re=nt.y-gt.y,le=ft.x-nt.x,pe=ft.y-nt.y,k=zt*zt+re*re,ke=zt*pe-re*le;if(Math.abs(ke)>Number.EPSILON){let oe=Math.sqrt(k),be=Math.sqrt(le*le+pe*pe),pt=gt.x-re/oe,Ue=gt.y+zt/oe,Xt=ft.x-pe/be,Jt=ft.y+le/be,P=((Xt-pt)*pe-(Jt-Ue)*le)/(zt*pe-re*le);It=pt+zt*P-nt.x,Mt=Ue+re*P-nt.y;let T=It*It+Mt*Mt;if(T<=2)return new it(It,Mt);jt=Math.sqrt(T/2)}else{let oe=!1;zt>Number.EPSILON?le>Number.EPSILON&&(oe=!0):zt<-Number.EPSILON?le<-Number.EPSILON&&(oe=!0):Math.sign(re)===Math.sign(pe)&&(oe=!0),oe?(It=-re,Mt=zt,jt=Math.sqrt(k)):(It=zt,Mt=re,jt=Math.sqrt(k/2))}return new it(It/jt,Mt/jt)}let V=[];for(let nt=0,gt=B.length,ft=gt-1,It=nt+1;nt<gt;nt++,ft++,It++)ft===gt&&(ft=0),It===gt&&(It=0),V[nt]=W(B[nt],B[ft],B[It]);let $=[],st,bt=V.concat();for(let nt=0,gt=F;nt<gt;nt++){let ft=R[nt];st=[];for(let It=0,Mt=ft.length,jt=Mt-1,zt=It+1;It<Mt;It++,jt++,zt++)jt===Mt&&(jt=0),zt===Mt&&(zt=0),st[It]=W(ft[It],ft[jt],ft[zt]);$.push(st),bt=bt.concat(st)}let Bt;if(g===0)Bt=Ln.triangulateShape(B,R);else{let nt=[],gt=[];for(let ft=0;ft<g;ft++){let It=ft/g,Mt=u*Math.cos(It*Math.PI/2),jt=d*Math.sin(It*Math.PI/2)+v;for(let zt=0,re=B.length;zt<re;zt++){let le=D(B[zt],V[zt],jt);Lt(le.x,le.y,-Mt),It===0&&nt.push(le)}for(let zt=0,re=F;zt<re;zt++){let le=R[zt];st=$[zt];let pe=[];for(let k=0,ke=le.length;k<ke;k++){let oe=D(le[k],st[k],jt);Lt(oe.x,oe.y,-Mt),It===0&&pe.push(oe)}It===0&&gt.push(pe)}}Bt=Ln.triangulateShape(nt,gt)}let J=Bt.length,ct=d+v;for(let nt=0;nt<G;nt++){let gt=f?D(C[nt],bt[nt],ct):C[nt];y?(x.copy(S.normals[0]).multiplyScalar(gt.x),M.copy(S.binormals[0]).multiplyScalar(gt.y),w.copy(b[0]).add(x).add(M),Lt(w.x,w.y,w.z)):Lt(gt.x,gt.y,0)}for(let nt=1;nt<=h;nt++)for(let gt=0;gt<G;gt++){let ft=f?D(C[gt],bt[gt],ct):C[gt];y?(x.copy(S.normals[nt]).multiplyScalar(ft.x),M.copy(S.binormals[nt]).multiplyScalar(ft.y),w.copy(b[nt]).add(x).add(M),Lt(w.x,w.y,w.z)):Lt(ft.x,ft.y,p/h*nt)}for(let nt=g-1;nt>=0;nt--){let gt=nt/g,ft=u*Math.cos(gt*Math.PI/2),It=d*Math.sin(gt*Math.PI/2)+v;for(let Mt=0,jt=B.length;Mt<jt;Mt++){let zt=D(B[Mt],V[Mt],It);Lt(zt.x,zt.y,p+ft)}for(let Mt=0,jt=R.length;Mt<jt;Mt++){let zt=R[Mt];st=$[Mt];for(let re=0,le=zt.length;re<le;re++){let pe=D(zt[re],st[re],It);y?Lt(pe.x,pe.y+b[h-1].y,b[h-1].x+ft):Lt(pe.x,pe.y,p+ft)}}}At(),Pt();function At(){let nt=s.length/3;if(f){let gt=0,ft=G*gt;for(let It=0;It<J;It++){let Mt=Bt[It];ge(Mt[2]+ft,Mt[1]+ft,Mt[0]+ft)}gt=h+g*2,ft=G*gt;for(let It=0;It<J;It++){let Mt=Bt[It];ge(Mt[0]+ft,Mt[1]+ft,Mt[2]+ft)}}else{for(let gt=0;gt<J;gt++){let ft=Bt[gt];ge(ft[2],ft[1],ft[0])}for(let gt=0;gt<J;gt++){let ft=Bt[gt];ge(ft[0]+G*h,ft[1]+G*h,ft[2]+G*h)}}n.addGroup(nt,s.length/3-nt,0)}function Pt(){let nt=s.length/3,gt=0;dt(B,gt),gt+=B.length;for(let ft=0,It=R.length;ft<It;ft++){let Mt=R[ft];dt(Mt,gt),gt+=Mt.length}n.addGroup(nt,s.length/3-nt,1)}function dt(nt,gt){let ft=nt.length;for(;--ft>=0;){let It=ft,Mt=ft-1;Mt<0&&(Mt=nt.length-1);for(let jt=0,zt=h+g*2;jt<zt;jt++){let re=G*jt,le=G*(jt+1),pe=gt+It+re,k=gt+Mt+re,ke=gt+Mt+le,oe=gt+It+le;Vt(pe,k,ke,oe)}}}function Lt(nt,gt,ft){l.push(nt),l.push(gt),l.push(ft)}function ge(nt,gt,ft){ie(nt),ie(gt),ie(ft);let It=s.length/3,Mt=_.generateTopUV(n,s,It-3,It-2,It-1);ue(Mt[0]),ue(Mt[1]),ue(Mt[2])}function Vt(nt,gt,ft,It){ie(nt),ie(gt),ie(It),ie(gt),ie(ft),ie(It);let Mt=s.length/3,jt=_.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);ue(jt[0]),ue(jt[1]),ue(jt[3]),ue(jt[1]),ue(jt[2]),ue(jt[3])}function ie(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function ue(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oh[s.type]().fromJSON(s)),new i(n,t.options)}},um={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],f=t[s*3],u=t[s*3+1],d=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-p),new it(f,1-d),new it(v,1-m)]:[new it(a,1-l),new it(h,1-p),new it(u,1-d),new it(g,1-m)]}};function fm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mi=class i extends Oe{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,p=new U,f=new it,u=new U,d=new U,v=new U,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,d.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(d)}for(let _=0;_<=e;_++){let b=n+_*h*s,y=Math.sin(b),S=Math.cos(b);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*y,p.y=t[M].y,p.z=t[M].x*S,o.push(p.x,p.y,p.z),f.x=_/e,f.y=M/(t.length-1),a.push(f.x,f.y);let x=l[3*M+0]*y,w=l[3*M+1],A=l[3*M+0]*S;c.push(x,w,A)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,S=y,M=y+t.length,x=y+t.length+1,w=y+1;r.push(S,M,w),r.push(x,w,M)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ye=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],d=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let b=0;b<c;b++){let y=b*p-r;d.push(y,-_,0),v.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let b=_+c*m,y=_+c*(m+1),S=_+1+c*(m+1),M=_+1+c*m;u.push(b,y,M),u.push(y,S,M)}this.setIndex(u),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hr=class i extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],p=t,f=(e-t)/s,u=new U,d=new it;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;u.x=p*Math.cos(m),u.y=p*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}p+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,y=_+n+1,S=_+n+2,M=_+1;a.push(b,y,M),a.push(y,S,M)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wr=class i extends Oe{constructor(t=new pi([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(h){let p=s.length/3,f=h.extractPoints(e),u=f.shape,d=f.holes;Ln.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=d.length;g<m;g++){let _=d[g];Ln.isClockWise(_)===!0&&(d[g]=_.reverse())}let v=Ln.triangulateShape(u,d);for(let g=0,m=d.length;g<m;g++){let _=d[g];u=u.concat(_)}for(let g=0,m=u.length;g<m;g++){let _=u[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],b=_[0]+p,y=_[1]+p,S=_[2]+p;n.push(b,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function dm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fi=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new U,f=new U,u=[],d=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,y=o+b*a,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let A=w/e,C=s+A*r;p.x=-M*Math.cos(C),p.y=S,p.z=M*Math.sin(C),d.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),g.push(A+x,1-b),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let b=h[m][_+1],y=h[m][_],S=h[m+1][_],M=h[m+1][_+1];(m!==0||o>0)&&u.push(b,y,M),(m!==n-1||l<Math.PI)&&u.push(y,S,M)}this.setIndex(u),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new U,u=new U,d=new U;for(let v=0;v<=n;v++){let g=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(u,f).normalize(),h.push(d.x,d.y,d.z),p.push(m/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(m,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yf(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var vd={clone:fs,merge:sn},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qs=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ia=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),v=d*d,g=v*d,m=-f*g+2*f*v-f*d,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*d+1,b=(-1-u)*g+(1.5+u)*v+.5*d,y=u*g-u*v;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+b*o[l+S]+y*o[p+S];return r}},Na=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},Ua=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(s-e),v=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let v=o[c+d],g=o[l+d],m=u*f+d*2,_=p[m],b=p[m+1],y=t*f+d*2,S=h[y],M=h[y+1],x=xm(n,e,_,S,s);r[d]=xd(x,v,b,M,g)}return r}};function xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=vm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sa(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sa(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sa(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&r0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,u=p+n;for(let d=0;d!==n;++d){let v=e[p+d];if(v!==e[f+d]||v!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=_a;var ki=class extends wn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Mr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="color";var ka=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="number";var Ba=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends wn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Mr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Ga=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Ga,Va=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var eh=new de,Sf=new U,wf=new U,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new U,oa=new mn,Yn=new U,$r=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,oa,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ra,oa,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ri=new U,Af=new it,Tf=new it,qe=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Tf),e.subVectors(Tf,Af)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hh=class extends Yr{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ts*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Zr=class extends qr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var rs=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends Yr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var os=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Us=-90,Fs=1,$s=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new qe(Us,Fs,t,e);r.layers=this.layers,this.add(r);let o=new qe(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new qe(Us,Fs,t,e);a.layers=this.layers,this.add(a);let l=new qe(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new qe(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ha=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",_m=new RegExp("["+Hh+"]","g"),Wh="[^"+Hh+"]",ym="[^"+Hh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Mm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Am=new RegExp("^"+bm+Mm+Sm+wm+"$"),Tm=["material","materials","bones","map"],aa=["__proto__","constructor","prototype"],fh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(aa.includes(n)||aa.includes(e.objectIndex)||aa.includes(s)||aa.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=fh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lb=new Float32Array(1);var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Xh(i,t,e,n){let s=Em(n);switch(e){case Dh:return i*t;case $a:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case el:return Math.max(i,16)*Math.max(t,8)/4;case ja:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case eo:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case no:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case xn:case Rh:return{byteLength:1,components:1};case Ks:case Ph:case Tn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case An:case Xa:case Ke:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,p),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let p=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let u=0;for(let d=1;d<f.length;d++){let v=f[u],g=f[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){let g=f[d];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ANISOTROPY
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform float backgroundBlurriness;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`uniform float scale;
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
}`,V1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:km,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Gm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:$m,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:jm,common:Qm,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:bg,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:vg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:_g,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Tg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:kg,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:$g,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:e1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:o1,dithering_fragment:a1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:f1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:x1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:b1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:A1,uv_pars_vertex:T1,uv_vertex:E1,worldpos_vertex:C1,background_vert:R1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:N1,depth_vert:U1,depth_frag:F1,distance_vert:O1,distance_frag:k1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:G1,linedashed_frag:V1,meshbasic_vert:H1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:q1,meshmatcap_vert:Y1,meshmatcap_frag:$1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:K1,meshphong_frag:j1,meshphysical_vert:Q1,meshphysical_frag:tv,meshtoon_vert:ev,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:ov,sprite_vert:av,sprite_frag:lv},lo=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:gi});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=De),new $s(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Wt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new lo(i,{minFilter:Gn,generateMipmaps:t,type:Tn,colorSpace:Pi,depthBuffer:e})}function tr(i,t,e){return new me({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:cn,blending:gi,depthTest:!1,depthWrite:!1})}function yd(i){return tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bd(i){return tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cv=256,Md=256,hv=512,$h=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(so(6/r),16),cv),a=Math.min(2*o,Md),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ll(o,!1,!1),n.texture.minFilter=De);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=uv());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(so(s),Md),hv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function uv(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ti={basic:{uniforms:sn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:sn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:sn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:sn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:sn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new wt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:sn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:sn([Ct.points,Ct.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:sn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:sn([Ct.common,Ct.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:sn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:sn([Ct.sprite,Ct.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:sn([Ct.common,Ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:sn([Ct.lights,Ct.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Rl={r:0,b:0,g:0},fv=new de,Vd=new Kt;Vd.set(-1,0,0,0,1,0,0,0,1);function dv(i,t,e,n,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,p=0,f=null,u=new WeakMap,d=null;function v(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===vi||x===Gi||x===cs||x===Jr)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=t.get(M)}return M}function g(S){let M=S.background,x=u.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;d===null&&(d=new $h(i)),x.renderTarget=d.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let M=!1,x=v(S);x===null?b(o,a):x&&x.isColor&&(b(x,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Wt(new vn(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:fs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=he.getTransfer(x.colorSpace)!==_e,(h!==x||p!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Wt(new Ye(2,2),new me({name:"BackgroundMaterial",uniforms:fs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,M){S.getRGB(Rl,Vh(i)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,b(o,a)},render:m,addToRenderList:_,dispose:y}}function pv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,L,I,F,B){let D=!1,G=p(R,F,I,L);r!==G&&(r=G,c(r.object)),D=u(R,F,I,B),D&&d(R,F,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(R,L,I,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function p(R,L,I,F){let B=F.wireframe===!0,D=n[L.id];D===void 0&&(D={},n[L.id]=D);let G=R.isInstancedMesh===!0?R.id:0,W=D[G];W===void 0&&(W={},D[G]=W);let V=W[I.id];V===void 0&&(V={},W[I.id]=V);let $=V[B];return $===void 0&&($=f(l()),V[B]=$),$}function f(R){let L=[],I=[],F=[];for(let B=0;B<e;B++)L[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:F,object:R,attributes:{},index:null}}function u(R,L,I,F){let B=r.attributes,D=L.attributes,G=0,W=I.getAttributes();for(let V in W)if(W[V].location>=0){let st=B[V],bt=D[V];if(bt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(bt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(bt=R.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function d(R,L,I,F){let B={},D=L.attributes,G=0,W=I.getAttributes();for(let V in W)if(W[V].location>=0){let st=D[V];st===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),B[V]=bt,G++}r.attributes=B,r.attributesNum=G,r.index=F}function v(){let R=r.newAttributes;for(let L=0,I=R.length;L<I;L++)R[L]=0}function g(R){m(R,0)}function m(R,L){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),B[R]!==L&&(i.vertexAttribDivisor(R,L),B[R]=L)}function _(){let R=r.newAttributes,L=r.enabledAttributes;for(let I=0,F=L.length;I<F;I++)L[I]!==R[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function b(R,L,I,F,B,D,G){G===!0?i.vertexAttribIPointer(R,L,I,B,D):i.vertexAttribPointer(R,L,I,F,B,D)}function y(R,L,I,F){v();let B=F.attributes,D=I.getAttributes(),G=L.defaultAttributeValues;for(let W in D){let V=D[W];if(V.location>=0){let $=B[W];if($===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let st=$.normalized,bt=$.itemSize,Bt=t.get($);if(Bt===void 0)continue;let J=Bt.buffer,ct=Bt.type,At=Bt.bytesPerElement,Pt=ct===i.INT||ct===i.UNSIGNED_INT||$.gpuType===Xa;if($.isInterleavedBufferAttribute){let dt=$.data,Lt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ge=$.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt,dt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)g(V.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Vt=0;Vt<V.locationSize;Vt++)b(V.location+Vt,bt/V.locationSize,ct,st,Lt*At,(ge+bt/V.locationSize*Vt)*At,Pt)}else{if($.isInstancedBufferAttribute){for(let dt=0;dt<V.locationSize;dt++)m(V.location+dt,$.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<V.locationSize;dt++)g(V.location+dt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let dt=0;dt<V.locationSize;dt++)b(V.location+dt,bt/V.locationSize,ct,st,bt*At,bt/V.locationSize*dt*At,Pt)}}else if(G!==void 0){let st=G[W];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(V.location,st);break;case 3:i.vertexAttrib3fv(V.location,st);break;case 4:i.vertexAttrib4fv(V.location,st);break;default:i.vertexAttrib1fv(V.location,st)}}}}_()}function S(){A();for(let R in n){let L=n[R];for(let I in L){let F=L[I];for(let B in F){let D=F[B];for(let G in D)h(D[G].object),delete D[G];delete F[B]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let I in L){let F=L[I];for(let B in F){let D=F[B];for(let G in D)h(D[G].object),delete D[G];delete F[B]}}delete n[R.id]}function x(R){for(let L in n){let I=n[L];for(let F in I){let B=I[F];if(B[R.id]===void 0)continue;let D=B[R.id];for(let G in D)h(D[G].object),delete D[G];delete B[R.id]}}}function w(R){for(let L in n){let I=n[L],F=R.isInstancedMesh===!0?R.id:0,B=I[F];if(B!==void 0){for(let D in B){let G=B[D];for(let W in G)h(G[W].object),delete G[W];delete B[D]}delete I[F],Object.keys(I).length===0&&delete n[L]}}}function A(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function mv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==Ke&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function vv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new nn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||n!==0||s;return s=f,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let d=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,y=m.clippingState||null;l.value=y,y=h(d,f,b,u);for(let S=0;S!==b;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,u,d){let v=p!==null?p.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let m=u+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=u;b!==v;++b,y+=4)o.copy(p[b]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Sd=256,xv=3,_v=20,Hd=256,Wd=16,yv=3,bv=new U,Mv=new wt,Qs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=bv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Mv));let g=new $s(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sd,so(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Gi?this._setSize(t.image.length===0?Sd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-xv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sv(),this._integrationMaterial=wv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Hd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Av());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Sv(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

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
	`)}function wv(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function Av(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_v}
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
	`)}function Tv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===cs||u===Jr)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new lo(d.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===cs||u===Jr,v=u===vi||u===Gi;if(d||v){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Qs(i)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Qs(i)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,u){return u===cs?f.mapping=vi:u===Jr&&(f.mapping=Gi),f}function l(f){let u=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Ev(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function p(d){let v=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,b=g.count>=65535?Rr:Cr,y=new b(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,A=0;w<_;w+=3){let C=x[w+0],R=x[w+1],L=x[w+2];S[A++]=C,S[A++]=R,S[A++]=R,S[A++]=L,S[A++]=L,S[A++]=C}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let A=x+0,C=x+1,R=x+2;S[w++]=A,S[w++]=C,S[w++]=C,S[w++]=R,S[w++]=R,S[w++]=A}}y.version=m;let M=r.get(d);M&&t.remove(M),r.set(d,y)}function f(d){let v=r.get(d);if(v){let g=d.index;g!==null&&v.version<g.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Rv(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,p*o,u),e.update(f,n,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,u);let v=0;for(let g=0;g<u;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Iv(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==p){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;u===!0&&(b=1),d===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*p),x=new Ar(M,y,S,p);x.type=Ke,x.needsUpdate=!0;let w=b*4;for(let C=0;C<p;C++){let R=g[C],L=m[C],I=_[C],F=y*S*4*C;for(let B=0;B<R.count;B++){let D=B*w;u===!0&&(s.fromBufferAttribute(R,B),M[F+D+0]=s.x,M[F+D+1]=s.y,M[F+D+2]=s.z,M[F+D+3]=0),d===!0&&(s.fromBufferAttribute(L,B),M[F+D+4]=s.x,M[F+D+5]=s.y,M[F+D+6]=s.z,M[F+D+7]=0),v===!0&&(s.fromBufferAttribute(I,B),M[F+D+8]=s.x,M[F+D+9]=s.y,M[F+D+10]=s.z,M[F+D+11]=I.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new it(y,S)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Dv={[yh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Nv(i,t,e,n,s,r){let o=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Oe;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let p=new qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(h,p),u=new rs(-1,1,1,-1,0,1),d=null,v=null,g=!1,m,_=null,b=[],y=!1,S=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<b.length;w++){let A=b[w];A.setSize&&A.setSize(M,x)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let x=o.width,w=o.height;b.length>0&&a===null&&(a=new an(x,w,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new an(x,w,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(C=>C.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new zn(x,w),r===!0&&(c.format=jn,c.type=hs)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(x,w),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Kn&&b.length===0)return!1;if(_=x,x!==null){let w=x.width,A=x.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Kn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let A=o,C=a;for(let R=0;R<b.length;R++){let L=b[R];L.enabled!==!1&&(L.render(M,C,A,w),L.needsSwap!==!1&&(A=C,C=C===a?l:a))}if(d!==M.outputColorSpace||v!==M.toneMapping){d=M.outputColorSpace,v=M.toneMapping,p.defines={},he.getTransfer(d)===_e&&(p.defines.SRGB_TRANSFER="");let R=Dv[v];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(_),M.render(f,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Xd=new on,qd=new zn(1,1),Yd=new Ir(1),$d=new Ar,Zd=new Ma,Jd=new Pr,wd=[],Ad=[],Td=new Float32Array(16),Ed=new Float32Array(9),Cd=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=Ad[t];e===void 0&&(e=new Int32Array(t),Ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),We(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),We(e,n)}}function Gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),We(e,n)}}function Vv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function qv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=Oh,i.needsUpdate=!0),i}function Jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(qd):r=Xd,e.setTexture2D(t||r,s)}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(Yd):r=Jd,e.setTextureCube(t||r,s)}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$d,s)}function tx(i){switch(i){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return kv;case 35674:return Bv;case 35675:return zv;case 35676:return Gv;case 5124:case 35670:return Vv;case 35667:case 35671:return Hv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return $v;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function ex(i,t){i.uniform1fv(this.addr,t)}function nx(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function ix(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function sx(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function rx(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ox(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ax(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lx(i,t){i.uniform1iv(this.addr,t)}function cx(i,t){i.uniform2iv(this.addr,t)}function hx(i,t){i.uniform3iv(this.addr,t)}function ux(i,t){i.uniform4iv(this.addr,t)}function fx(i,t){i.uniform1uiv(this.addr,t)}function dx(i,t){i.uniform2uiv(this.addr,t)}function px(i,t){i.uniform3uiv(this.addr,t)}function mx(i,t){i.uniform4uiv(this.addr,t)}function gx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ul(qd):o=Xd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function xx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ul(Yd):o=Jd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function _x(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$d,r[o])}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tx(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yx(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(e,c===void 0?new Zh(a,i,t):new Jh(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Kh(a),Rd(e,p)),e=p}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);bx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mx=37297,Sx=0;function wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Id=new Kt;function Ax(i){he._getMatrix(Id,he.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(t),a)}else return r}function Tx(i,t){let e=Ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ex={[yh]:"Linear",[bh]:"Reinhard",[Mh]:"Cineon",[Sh]:"ACESFilmic",[Ah]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function Cx(i,t){let e=Ex[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new U;function Rx(){he.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ao(i){return i!==""}function Dd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(Dx,Nx)}function Nx(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(Ux,Fx)}function Fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ox={[as]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function kx(i){return Ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bx={[Gi]:"ENVMAP_MODE_REFRACTION"};function zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gx={[_h]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function Vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gx[i.combine]||"ENVMAP_BLENDING_NONE"}function Hx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zx(e),p=Vx(e),f=Px(e),u=Ix(r),d=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ao).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ao).join(`
`),g.length>0&&(g+=`
`)):(v=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),g=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=jh(o),o=Dd(o,e),o=Nd(o,e),a=jh(a),a=Dd(a,e),a=Nd(a,e),o=Ud(o),a=Ud(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+o,b=m+g+a,y=Pd(s,s.VERTEX_SHADER,_),S=Pd(s,s.FRAGMENT_SHADER,b);s.attachShader(d,y),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(S)||"",F=R.trim(),B=L.trim(),D=I.trim(),G=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,S);else{let V=Ld(s,y,"vertex"),$=Ld(s,S,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+V+`
`+$)}else F!==""?Yt("WebGLProgram: Program Info Log:",F):(B===""||D==="")&&(W=!1);W&&(C.diagnostics={runnable:G,programLog:F,vertexShader:{log:B,prefix:v},fragmentShader:{log:D,prefix:g}})}s.deleteShader(y),s.deleteShader(S),x=new js(s,d),w=Lx(s,d)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,Mx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=S,this}var Wx=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}};function Xx(i){return i===Vi||i===eo||i===no}function qx(i,t,e,n,s,r){let o=new Tr,a=new Qh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,w,A,C,R,L){let I=C.fog,F=R.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||B,D),W=f[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,st=$!==void 0?$.length:0,bt=0;F.morphAttributes.position!==void 0&&(bt=1),F.morphAttributes.normal!==void 0&&(bt=2),F.morphAttributes.color!==void 0&&(bt=3);let Bt,J,ct,At;if(W){let Et=ti[W];Bt=Et.vertexShader,J=Et.fragmentShader}else{Bt=x.vertexShader,J=x.fragmentShader;let Et=a.getVertexShaderStage(x),te=a.getFragmentShaderStage(x);a.update(x,Et,te),ct=Et.id,At=te.id}let Pt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Lt=R.isInstancedMesh===!0,ge=R.isBatchedMesh===!0,Vt=!!x.map,ie=!!x.matcap,ue=!!G,nt=ue&&G.isPMREMTexture===!0,gt=!!x.aoMap,ft=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,jt=!!x.displacementMap,zt=!!x.emissiveMap,re=!!x.metalnessMap,le=!!x.roughnessMap,pe=x.anisotropy>0,k=x.clearcoat>0,ke=x.diffuseRoughness>0,oe=x.dispersion>0,be=x.retroreflectivity>0,pt=x.iridescence>0,Ue=x.sheen>0,Xt=x.transmission>0,Jt=pe&&!!x.anisotropyMap,P=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,X=k&&!!x.clearcoatRoughnessMap,rt=ke&&!!x.diffuseRoughnessMap,tt=pt&&!!x.iridescenceMap,mt=pt&&!!x.iridescenceThicknessMap,xt=Ue&&!!x.sheenColorMap,j=Ue&&!!x.sheenRoughnessMap,Q=!!x.specularMap,vt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,N=Xt&&!!x.transmissionMap,K=Xt&&!!x.thicknessMap,ot=!!x.gradientMap,ht=!!x.alphaMap,St=x.alphaTest>0,Tt=!!x.alphaHash,$t=!!x.extensions,at=Kn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Qt=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ot={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:J,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:ge,batchingColor:ge&&R._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&R.instanceColor!==null,instancingMorph:Lt&&R.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:ie,envMap:ue,envMapMode:ue&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?Qt.length-1:null,envMapSize:nt?Qt[0].width:null,aoMap:gt,lightMap:ft,bumpMap:It,normalMap:Mt,displacementMap:jt,emissiveMap:zt,normalMapObjectSpace:Mt&&x.normalMapType===jf,normalMapTangentSpace:Mt&&x.normalMapType===Cl,packedNormalMap:Mt&&x.normalMapType===Cl&&Xx(x.normalMap.format),metalnessMap:re,roughnessMap:le,anisotropy:pe,anisotropyMap:Jt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ke,diffuseRoughnessMap:rt,dispersion:oe,retroreflection:be,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:mt,sheen:Ue,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:vt,specularIntensityMap:Dt,transmission:Xt,transmissionMap:N,thicknessMap:K,gradientMap:ot,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:Tt,combine:x.combine,mapUv:Vt&&u(x.map.channel),aoMapUv:gt&&u(x.aoMap.channel),lightMapUv:ft&&u(x.lightMap.channel),bumpMapUv:It&&u(x.bumpMap.channel),normalMapUv:Mt&&u(x.normalMap.channel),displacementMapUv:jt&&u(x.displacementMap.channel),emissiveMapUv:zt&&u(x.emissiveMap.channel),metalnessMapUv:re&&u(x.metalnessMap.channel),roughnessMapUv:le&&u(x.roughnessMap.channel),anisotropyMapUv:Jt&&u(x.anisotropyMap.channel),clearcoatMapUv:P&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(x.sheenRoughnessMap.channel),specularMapUv:Q&&u(x.specularMap.channel),specularColorMapUv:vt&&u(x.specularColorMap.channel),specularIntensityMapUv:Dt&&u(x.specularIntensityMap.channel),transmissionMapUv:N&&u(x.transmissionMap.channel),thicknessMapUv:K&&u(x.thicknessMap.channel),alphaMapUv:ht&&u(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Mt||pe),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Vt||ht),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:dt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)w.push(A),w.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],A;if(w){let C=ti[w];A=vd.clone(C.uniforms)}else A=x.uniforms;return A}function b(x,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new Hx(i,w,x,s),c.push(A),h.set(w,A)),A}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function Yx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,v,g,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=d,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,u,d,v,g,m,_){_.reversedDepth===!0&&(g=-g);let b=a(f,u,d,v,g,m);d.transmission>0?n.push(b):d.transparent===!0?s.push(b):e.push(b)}function c(f,u,d,v,g,m){let _=a(f,u,d,v,g,m);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||$x),n.length>1&&n.sort(u||Od),s.length>1&&s.sort(u||Od)}function p(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new wt};break;case"SpotLight":e={position:new U,direction:new U,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jx=0;function Qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t_(i){let t=new Jx,e=Kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new de,o=new de;function a(c){let h=0,p=0,f=0,u=0,d=0,v=0,g=0,m=0,_=0,b=0,y=0,S=0,M=0,x=0,w=0,A=0;c.sort(Qx);for(let R=0,L=c.length;R<L;R++){let I=c[R],F=I.color,B=I.intensity,D=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vi?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*B,p+=F.g*B,f+=F.b*B;else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,$=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[d]=$,n.sunShadowMap[d]=G;let st=V.getViewportCount();for(let bt=0;bt<st;bt++)n.sunShadowMatrix[v+bt]=V.getMatrix(bt),n.sunShadowCascade[v+bt]=V._cascadeData[bt];v+=st,d++}n.sun[u]=W,u++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,$=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=I.shadow.matrix,S++}n.directional[g]=W,g++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(B),W.distance=D,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let V=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=V.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=G,x++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(F).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=W,b++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let V=I.shadow,$=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=W,m++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[y]=W,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let C=n.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==d||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,C.sunLength=u,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=d,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=w,n.version=jx++)}function l(c,h){let p=0,f=0,u=0,d=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),p++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Bd(i){let t=new t_(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function e_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(i),t.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,s_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],r_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zd=new de,oo=new U,Yh=new U;function o_(i,t,e){let n=new Ni,s=new it,r=new it,o=new ye,a=new Ia,l=new La,c={},h=e.maxTextureSize,p={[zi]:cn,[cn]:zi,[Ae]:Ae},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new Oe;d.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Wt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let m=this.type;this.render=function(M,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Rf&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let A=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=M.length;F<B;F++){let D=M[F],G=D.shadow;if(G===void 0){Yt("WebGLShadowMap:",D,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let W=G.getFrameExtents();s.multiply(W),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,G.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Zs){if(D.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new an(s.x,s.y,{format:Vi,type:Tn,minFilter:De,magFilter:De,generateMipmaps:!1}),G.map.texture.name=D.name+".shadowMap",G.map.depthTexture=new zn(s.x,s.y,Ke),G.map.depthTexture.name=D.name+".shadowMapDepth",G.map.depthTexture.format=Zn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe}else D.isPointLight?(G.map=new lo(s.x),G.map.depthTexture=new Ir(s.x,An)):(G.map=new an(s.x,s.y),G.map.depthTexture=new zn(s.x,s.y,An)),G.map.depthTexture.name=D.name+".shadowMap",G.map.depthTexture.format=Zn,this.type===as?(G.map.depthTexture.compareFunction=V?Fh:Uh,G.map.depthTexture.minFilter=De,G.map.depthTexture.magFilter=De):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();D.isPointLight!==!0&&G.updateMatrices(D,w);let st=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let bt=0;bt<$;bt++){let Bt=G.getCamera(bt);if(D.isPointLight){let J=G.camera,ct=G.matrix,At=D.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),oo.setFromMatrixPosition(D.matrixWorld),J.position.copy(oo),Yh.copy(J.position),Yh.add(s_[bt]),J.up.copy(r_[bt]),J.lookAt(Yh),J.updateMatrixWorld(),ct.makeTranslation(-oo.x,-oo.y,-oo.z),zd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(zd,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(bt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(o)}n=G.getFrustum(bt),y(x,w,Bt,D,st,this.type)}G.isPointLightShadow!==!0&&this.type===Zs&&_(G,w),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,C,R)};function _(M,x){let w=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new an(s.x,s.y,{format:Vi,type:Tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,w,u,v,null)}function b(M,x,w,A){let C=null,R=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)C=R;else if(C=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=C.uuid,I=x.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let B=F[I];B===void 0&&(B=C.clone(),F[I]=B,x.addEventListener("dispose",S)),C=B}if(C.visible=x.visible,C.wireframe=x.wireframe,A===Zs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:p[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=w}return C}function y(M,x,w,A,C,R){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Zs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let F=t.update(M),B=M.material;if(Array.isArray(B)){let D=F.groups;for(let G=0,W=D.length;G<W;G++){let V=D[G],$=B[V.materialIndex];if($&&$.visible){let st=b(M,$,A,R);M.onBeforeShadow(i,M,x,w,F,st,V),i.renderBufferDirect(w,null,F,st,M,V),M.onAfterShadow(i,M,x,w,F,st,V)}}}else if(B.visible){let D=b(M,B,A,R);M.onBeforeShadow(i,M,x,w,F,D,null),i.renderBufferDirect(w,null,F,D,M,null),M.onAfterShadow(i,M,x,w,F,D,null)}}let I=M.children;for(let F=0,B=I.length;F<B;F++)y(I[F],x,w,A,C,R)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let A=c[w],C=M.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function a_(i,t){function e(){let N=!1,K=new ye,ot=null,ht=new ye(0,0,0,0);return{setMask:function(St){ot!==St&&!N&&(i.colorMask(St,St,St,St),ot=St)},setLocked:function(St){N=St},setClear:function(St,Tt,$t,at,Qt){Qt===!0&&(St*=at,Tt*=at,$t*=at),K.set(St,Tt,$t,at),ht.equals(K)===!1&&(i.clearColor(St,Tt,$t,at),ht.copy(K))},reset:function(){N=!1,ot=null,ht.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,ot=null,ht=null,St=null;return{setReversed:function(Tt){if(K!==Tt){let $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=Tt;let at=St;St=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(Tt){Tt?dt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Tt){ot!==Tt&&!N&&(i.depthMask(Tt),ot=Tt)},setFunc:function(Tt){if(K&&(Tt=cd[Tt]),ht!==Tt){switch(Tt){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,K&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){N=!1,ot=null,ht=null,St=null,K=!1}}}function s(){let N=!1,K=null,ot=null,ht=null,St=null,Tt=null,$t=null,at=null,Qt=null;return{setTest:function(Ot){N||(Ot?dt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!N&&(i.stencilMask(Ot),K=Ot)},setFunc:function(Ot,Et,te){(ot!==Ot||ht!==Et||St!==te)&&(i.stencilFunc(Ot,Et,te),ot=Ot,ht=Et,St=te)},setOp:function(Ot,Et,te){(Tt!==Ot||$t!==Et||at!==te)&&(i.stencilOp(Ot,Et,te),Tt=Ot,$t=Et,at=te)},setLocked:function(Ot){N=Ot},setClear:function(Ot){Qt!==Ot&&(i.clearStencil(Ot),Qt=Ot)},reset:function(){N=!1,K=null,ot=null,ht=null,St=null,Tt=null,$t=null,at=null,Qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,d=[],v=null,g=!1,m=null,_=null,b=null,y=null,S=null,M=null,x=null,w=new wt(0,0,0),A=0,C=!1,R=null,L=null,I=null,F=null,B=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=W>=2);let $=null,st={},bt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),J=new ye().fromArray(bt),ct=new ye().fromArray(Bt);function At(N,K,ot,ht){let St=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ot;$t++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(K+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Tt}let Pt={};Pt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(ks),Mt(!1),jt(ph),dt(i.CULL_FACE),ft(gi);function dt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Lt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ge(N,K){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[N]===K?!1:(i.bindFramebuffer(N,K),f[N]=K,!0)}function Vt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function ie(N,K){let ot=d,ht=!1;if(N){ot=u.get(K),ot===void 0&&(ot=[],u.set(K,ot));let St=N.textures;if(ot.length!==St.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,$t=St.length;Tt<$t;Tt++)ot[Tt]=i.COLOR_ATTACHMENT0+Tt;ot.length=St.length,ht=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ht=!0);ht&&i.drawBuffers(ot)}function ue(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let nt={[ls]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};nt[Df]=i.MIN,nt[Nf]=i.MAX;let gt={[Uf]:i.ZERO,[Ff]:i.ONE,[Of]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Gf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[xh]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(N,K,ot,ht,St,Tt,$t,at,Qt,Ot){if(N===gi){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),N!==Pf){if(N!==m||Ot!==C){if((_!==ls||S!==ls)&&(i.blendEquation(i.FUNC_ADD),_=ls,S=ls),Ot)switch(N){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",N);break}else switch(N){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",N);break}b=null,y=null,M=null,x=null,w.set(0,0,0),A=0,m=N,C=Ot}return}St=St||K,Tt=Tt||ot,$t=$t||ht,(K!==_||St!==S)&&(i.blendEquationSeparate(nt[K],nt[St]),_=K,S=St),(ot!==b||ht!==y||Tt!==M||$t!==x)&&(i.blendFuncSeparate(gt[ot],gt[ht],gt[Tt],gt[$t]),b=ot,y=ht,M=Tt,x=$t),(at.equals(w)===!1||Qt!==A)&&(i.blendColor(at.r,at.g,at.b,Qt),w.copy(at),A=Qt),m=N,C=!1}function It(N,K){N.side===Ae?Lt(i.CULL_FACE):dt(i.CULL_FACE);let ot=N.side===cn;K&&(ot=!ot),Mt(ot),N.blending===Js&&N.transparent===!1?ft(gi):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;a.setTest(ht),ht&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function jt(N){N!==Ef?(dt(i.CULL_FACE),N!==L&&(N===ph?i.cullFace(i.BACK):N===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),L=N}function zt(N){N!==I&&(G&&i.lineWidth(N),I=N)}function re(N,K,ot){N?(dt(i.POLYGON_OFFSET_FILL),(F!==K||B!==ot)&&(F=K,B=ot,o.getReversed()&&(K=-K,ot=-ot),i.polygonOffset(K,ot))):Lt(i.POLYGON_OFFSET_FILL)}function le(N){N?dt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function pe(N){N===void 0&&(N=i.TEXTURE0+D-1),$!==N&&(i.activeTexture(N),$=N)}function k(N,K,ot){ot===void 0&&($===null?ot=i.TEXTURE0+D-1:ot=$);let ht=st[ot];ht===void 0&&(ht={type:void 0,texture:void 0},st[ot]=ht),(ht.type!==N||ht.texture!==K)&&($!==ot&&(i.activeTexture(ot),$=ot),i.bindTexture(N,K||Pt[N]),ht.type=N,ht.texture=K)}function ke(){let N=st[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function pt(){try{i.texSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function rt(){try{i.texImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function tt(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function mt(N,K){p[N]!==K&&(i.pixelStorei(N,K),p[N]=K)}function xt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function j(N){ct.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ct.copy(N))}function Q(N,K){let ot=c.get(K);ot===void 0&&(ot=new WeakMap,c.set(K,ot));let ht=ot.get(N);ht===void 0&&(ht=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,ht,ht),ot.set(N,ht))}function vt(N,K,ot){let St=c.get(K).get(N);l[St]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ot),l[St]=ot)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},$=null,st={},f={},l={},u=new WeakMap,d=[],v=null,g=!1,m=null,_=null,b=null,y=null,S=null,M=null,x=null,w=new wt(0,0,0),A=0,C=!1,R=null,L=null,I=null,F=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Lt,bindFramebuffer:ge,getBoundFramebuffer:Vt,drawBuffers:ie,useProgram:ue,setBlending:ft,setMaterial:It,setFlipSided:Mt,setCullFace:jt,setLineWidth:zt,setPolygonOffset:re,setScissorTest:le,activeTexture:pe,bindTexture:k,unbindTexture:ke,compressedTexImage2D:oe,compressedTexImage3D:be,texImage2D:X,texImage3D:rt,pixelStorei:mt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:vt,texStorage2D:P,texStorage3D:T,texSubImage2D:pt,texSubImage3D:Ue,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Jt,scissor:xt,viewport:j,reset:Dt}}function l_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,p=new Set,f,u=new WeakMap,d=new Set,v=new FinalizationRegistry(P=>d.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):wr("canvas")}function _(P,T,X){let rt=1,tt=Jt(P);if((tt.width>X||tt.height>X)&&(rt=X/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let mt=Math.floor(rt*tt.width),xt=Math.floor(rt*tt.height);f===void 0&&(f=m(mt,xt));let j=T?m(mt,xt):f;return j.width=mt,j.height=xt,j.getContext("2d").drawImage(P,0,0,mt,xt),Yt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+mt+"x"+xt+")."),j}else return"data"in P&&Yt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function b(P){return P.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,X,rt,tt,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),X===i.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),T===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),X===i.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),X===i.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let Q=mt?Sr:he.getTransfer(tt);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=Q===_e?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),X===i.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(P,T){let X;return P?T===null||T===An||T===hs?X=i.DEPTH24_STENCIL8:T===Ke?X=i.DEPTH32F_STENCIL8:T===Ks&&(X=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===An||T===hs?X=i.DEPTH_COMPONENT24:T===Ke?X=i.DEPTH_COMPONENT32F:T===Ks&&(X=i.DEPTH_COMPONENT16),X}function w(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pe&&P.minFilter!==De?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=new WeakRef(P);n.get(P).__ref=T,d.add(T),v.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(d.delete(T),v.unregister(T))}function R(P){I(P.target)}function L(P){F(P.target)}function I(P){P.removeEventListener("dispose",R),C(P),D(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function F(P){P.removeEventListener("dispose",L),C(P),W(P)}function B(){for(let P of d){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):I(T))}d.clear(),p.clear()}function D(P){let T=n.get(P);if(T.__webglInit===void 0)return;let X=P.source,rt=u.get(X);if(rt){let tt=rt[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(P),Object.keys(rt).length===0&&u.delete(X)}n.remove(P)}function G(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let X=P.source,rt=u.get(X);delete rt[T.__cacheKey],o.memory.textures--}function W(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&I(X),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let mt=0;mt<T.__webglFramebuffer[tt].length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[tt][mt]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=P.textures;for(let tt=0,mt=rt.length;tt<mt;tt++){let xt=n.get(rt[tt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(rt[tt])}n.remove(P)}let V=0;function $(){V=0}function st(){return V}function bt(P){V=P}function Bt(){let P=V;return P>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function J(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ct(P,T){let X=n.get(P);if(P.isVideoTexture&&Ue(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let rt=P.image;if(rt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,P,T);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function At(P,T){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){ft(X,P,T);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function Pt(P,T){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){ft(X,P,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function dt(P,T){let X=n.get(P);if(P.version>0&&X.__version!==P.version){It(X,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Lt={[va]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},ge={[Pe]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Jf]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Vt={[td]:i.NEVER,[Oh]:i.ALWAYS,[ed]:i.LESS,[Uh]:i.LEQUAL,[nd]:i.EQUAL,[Fh]:i.GEQUAL,[id]:i.GREATER,[sd]:i.NOTEQUAL};function ie(P,T){let X=T.magFilter,rt=T.minFilter;if(T.type===Ke&&T.format!==Zn&&T.format!==jn&&t.has("OES_texture_float_linear")===!1&&((X!==Pe||rt!==Pe&&rt!==Wa)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Pe,rt=rt!==Pe&&rt!==De&&T.mipmaps.length>0?Wa:Pe),i.texParameteri(P,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ge[X]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ge[rt]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==Ch&&T.minFilter!==Gn||T.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(P,T){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),A(T));let rt=T.source,tt=u.get(rt);tt===void 0&&(tt={},u.set(rt,tt));let mt=J(T);if(mt!==P.__cacheKey){tt[mt]===void 0&&(tt[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),tt[mt].usedTimes++;let xt=tt[P.__cacheKey];xt!==void 0&&(tt[P.__cacheKey].usedTimes--,xt.usedTimes===0&&G(T)),P.__cacheKey=mt,P.__webglTexture=tt[mt].texture}return X}function nt(P,T,X){return Math.floor(Math.floor(P/X)/T)}function gt(P,T,X,rt){let mt=P.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,rt,T.data);else{mt.sort((Dt,N)=>Dt.start-N.start);let xt=0;for(let Dt=1;Dt<mt.length;Dt++){let N=mt[xt],K=mt[Dt],ot=N.start+N.count,ht=nt(K.start,T.width,4),St=nt(N.start,T.width,4);K.start<=ot+1&&ht===St&&nt(K.start+K.count-1,T.width,4)===ht?N.count=Math.max(N.count,K.start+K.count-N.start):(++xt,mt[xt]=K)}mt.length=xt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,N=mt.length;Dt<N;Dt++){let K=mt[Dt],ot=Math.floor(K.start/4),ht=Math.ceil(K.count/4),St=ot%T.width,Tt=Math.floor(ot/T.width),$t=ht,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,St,Tt,$t,at,X,rt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ft(P,T,X){let rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=i.TEXTURE_3D);let tt=ue(P,T),mt=T.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+X);let xt=n.get(mt);if(mt.version!==xt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=he.getPrimaries(he.workingColorSpace),Qt=T.colorSpace===xi?null:he.getPrimaries(T.colorSpace),Ot=T.colorSpace===xi||at===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=_(T.image,!1,s.maxTextureSize);Q=Xt(T,Q);let vt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),N=M(T.internalFormat,vt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);ie(rt,T);let K,ot=T.mipmaps,ht=T.isVideoTexture!==!0,St=xt.__version===void 0||tt===!0,Tt=mt.dataReady,$t=w(T,Q);if(T.isDepthTexture)N=x(T.format===jn,T.type),St&&(ht?e.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,vt,Dt,null));else if(T.isDataTexture)if(ot.length>0){ht&&St&&e.texStorage2D(i.TEXTURE_2D,$t,N,ot[0].width,ot[0].height);for(let at=0,Qt=ot.length;at<Qt;at++)K=ot[at],ht?Tt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,vt,Dt,K.data):e.texImage2D(i.TEXTURE_2D,at,N,K.width,K.height,0,vt,Dt,K.data);T.generateMipmaps=!1}else ht?(St&&e.texStorage2D(i.TEXTURE_2D,$t,N,Q.width,Q.height),Tt&&gt(T,Q,vt,Dt)):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,vt,Dt,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,ot[0].width,ot[0].height,Q.depth);for(let at=0,Qt=ot.length;at<Qt;at++)if(K=ot[at],T.format!==un)if(vt!==null)if(ht){if(Tt)if(T.layerUpdates.size>0){let Ot=Xh(K.width,K.height,T.format,T.type);for(let Et of T.layerUpdates){let te=K.data.subarray(Et*Ot/K.data.BYTES_PER_ELEMENT,(Et+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Et,K.width,K.height,1,vt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,vt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,N,K.width,K.height,Q.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,vt,Dt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,N,K.width,K.height,Q.depth,0,vt,Dt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&St&&e.texStorage2D(i.TEXTURE_2D,$t,N,ot[0].width,ot[0].height);for(let at=0,Qt=ot.length;at<Qt;at++)K=ot[at],T.format!==un?vt!==null?ht?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,N,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Tt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,vt,Dt,K.data):e.texImage2D(i.TEXTURE_2D,at,N,K.width,K.height,0,vt,Dt,K.data)}else if(T.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,Q.width,Q.height,Q.depth),Tt)if(T.layerUpdates.size>0){let at=Xh(Q.width,Q.height,T.format,T.type);for(let Qt of T.layerUpdates){let Ot=Q.data.subarray(Qt*at/Q.data.BYTES_PER_ELEMENT,(Qt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,Q.width,Q.height,1,vt,Dt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,Dt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,vt,Dt,Q.data);else if(T.isData3DTexture)ht?(St&&e.texStorage3D(i.TEXTURE_3D,$t,N,Q.width,Q.height,Q.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,Dt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,vt,Dt,Q.data);else if(T.isFramebufferTexture){if(St)if(ht)e.texStorage2D(i.TEXTURE_2D,$t,N,Q.width,Q.height);else{let at=Q.width,Qt=Q.height;for(let Ot=0;Ot<$t;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,N,at,Qt,0,vt,Dt,null),at>>=1,Qt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),p.add(T),at.onpaint=te=>{let Be=te.changedElements;for(let Nn of p)Be.includes(Nn.image)&&(Nn.needsUpdate=!0)},at.requestPaint();return}let Qt;try{Qt=at.getElementImageDefaultSize(Q)}catch(te){if(te.name!=="InvalidStateError")throw te;at.requestPaint();return}let Ot=Math.ceil(Qt.width),Et=Math.ceil(Qt.height);if(Ot===0||Et===0)return;(St||P.__width!==Ot||P.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ot,P.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ot,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&St){let at=Jt(ot[0]);e.texStorage2D(i.TEXTURE_2D,$t,N,at.width,at.height)}for(let at=0,Qt=ot.length;at<Qt;at++)K=ot[at],ht?Tt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,vt,Dt,K):e.texImage2D(i.TEXTURE_2D,at,N,vt,Dt,K);T.generateMipmaps=!1}else if(ht){if(St){let at=Jt(Q);e.texStorage2D(i.TEXTURE_2D,$t,N,at.width,at.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Dt,Q)}else e.texImage2D(i.TEXTURE_2D,0,N,vt,Dt,Q);b(T)&&T.mipmapsAutoUpdate===!0&&y(rt),xt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function It(P,T,X){if(T.image.length!==6)return;let rt=ue(P,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let mt=n.get(tt);if(tt.version!==mt.__version||rt===!0){e.activeTexture(i.TEXTURE0+X);let xt=he.getPrimaries(he.workingColorSpace),j=T.colorSpace===xi?null:he.getPrimaries(T.colorSpace),Q=T.colorSpace===xi||xt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Et=0;Et<6;Et++)!vt&&!Dt?N[Et]=_(T.image[Et],!0,s.maxCubemapSize):N[Et]=Dt?T.image[Et].image:T.image[Et],N[Et]=Xt(T,N[Et]);let K=N[0],ot=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),St=M(T.internalFormat,ot,ht,T.normalized,T.colorSpace),Tt=T.isVideoTexture!==!0,$t=mt.__version===void 0||rt===!0,at=tt.dataReady,Qt=w(T,K);ie(i.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(St=x(T.format===jn,T.type),$t)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,K.width,K.height,0,ot,ht,null)}else if(vt){Tt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,St,K.width,K.height);for(let Et=0;Et<6;Et++){Ot=N[Et].mipmaps;for(let te=0;te<Ot.length;te++){let Be=Ot[te];T.format!==un?ot!==null?Tt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,0,0,Be.width,Be.height,ot,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,St,Be.width,Be.height,0,Be.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,0,0,Be.width,Be.height,ot,ht,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,St,Be.width,Be.height,0,ot,ht,Be.data)}}}else{if(Ot=T.mipmaps,Tt&&$t){Ot.length>0&&Qt++;let Et=Jt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,St,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){Tt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,N[Et].width,N[Et].height,ot,ht,N[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,N[Et].width,N[Et].height,0,ot,ht,N[Et].data);for(let te=0;te<Ot.length;te++){let Nn=Ot[te].image[Et].image;Tt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,0,0,Nn.width,Nn.height,ot,ht,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,St,Nn.width,Nn.height,0,ot,ht,Nn.data)}}else{Tt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ot,ht,N[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,ot,ht,N[Et]);for(let te=0;te<Ot.length;te++){let Be=Ot[te];Tt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,0,0,ot,ht,Be.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,St,ot,ht,Be.image[Et])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Mt(P,T,X,rt,tt,mt){let xt=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=M(X.internalFormat,xt,j,X.normalized,X.colorSpace),vt=n.get(T),Dt=n.get(X);if(Dt.__renderTarget=T,!vt.__hasExternalTextures){let N=Math.max(1,T.width>>mt),K=Math.max(1,T.height>>mt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,mt,Q,N,K,T.depth,0,xt,j,null):e.texImage2D(tt,mt,Q,N,K,0,xt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,tt,Dt.__webglTexture,0,be(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,tt,Dt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let rt=T.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,mt=x(T.stencilBuffer,tt),xt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(T),mt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,P)}else{let rt=T.textures;for(let tt=0;tt<rt.length;tt++){let mt=rt[tt],xt=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),Q=M(mt.internalFormat,xt,j,mt.normalized,mt.colorSpace);pt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(T),Q,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(P,T,X){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(T.depthTexture);tt.__renderTarget=T;let mt=rt?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),rt?dt(T.depthTexture,0):ct(T.depthTexture,0);let xt=tt.__webglTexture,j=be(T),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,vt=T.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zn)pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,xt,0);else if(T.depthTexture.format===jn)pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(P){let T=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=rt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let rt=0;rt<6;rt++)zt(T.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],P,0):zt(T.__webglFramebuffer,P,0);else if(X){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=i.createRenderbuffer(),jt(T.__webglDepthbuffer[rt],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),jt(T.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(P,T,X){let rt=n.get(P);T!==void 0&&Mt(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&re(P)}function pe(P){let T=P.texture,X=n.get(P),rt=n.get(T);P.addEventListener("dispose",L),A(P);let tt=P.textures,mt=P.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=T.version,o.memory.textures++),mt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(xt)for(let j=0,Q=tt.length;j<Q;j++){let vt=n.get(tt[j]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let vt=r.convert(Q.format,Q.colorSpace),Dt=r.convert(Q.type),N=M(Q.internalFormat,vt,Dt,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),K=be(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Mt(X.__webglFramebuffer[j][Q],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Mt(X.__webglFramebuffer[j],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let j=0,Q=tt.length;j<Q;j++){let vt=tt[j],Dt=n.get(vt),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Dt.__webglTexture),ie(N,vt),Mt(X.__webglFramebuffer,P,vt,i.COLOR_ATTACHMENT0+j,N,0),b(vt)&&y(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),ie(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Mt(X.__webglFramebuffer[Q],P,T,i.COLOR_ATTACHMENT0,j,Q);else Mt(X.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,j,0);b(T)?y(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&re(P)}function k(P){let T=P.textures;for(let X=0,rt=T.length;X<rt;X++){let tt=T[X];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let mt=S(P),xt=n.get(tt).__webglTexture;e.bindTexture(mt,xt),y(mt),e.unbindTexture()}}}let ke=[];function oe(P){if(P.samples>0){if(pt(P)===!1){let T=P.textures,X=P.width,rt=P.height,tt=i.COLOR_BUFFER_BIT,mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(P),j=T.length>1;if(j)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let Dt=n.get(T[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,X,rt,0,0,X,rt,tt,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let Dt=n.get(T[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function be(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Xt(P,T){let X=P.colorSpace,rt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Pi&&X!==xi&&(he.getTransfer(X)===_e?(rt!==un||tt!==xn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",X)),T}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=bt,this.setTexture2D=ct,this.setTexture2DArray=At,this.setTexture3D=Pt,this.setTextureCube=dt,this.rebindTextures=le,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pt,this.dispose=B}function c_(i,t){function e(n,s=xi){let r,o=he.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===un)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===to)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===eo||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Tl||n===no||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,d=null,v=typeof XRWebGLBinding<"u",g=new eu,m={},_=e.getContextAttributes(),b=null,y=null,S=[],M=[],x=new it,w=null,A=null,C=new qe;C.viewport=new ye;let R=new qe;R.viewport=new ye;let L=[C,R],I=new Ha,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=S[J];return ct===void 0&&(ct=new Vs,S[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=S[J];return ct===void 0&&(ct=new Vs,S[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=S[J];return ct===void 0&&(ct=new Vs,S[J]=ct),ct.getHandSpace()};function D(J){let ct=M.indexOf(J.inputSource);if(ct===-1)return;let At=S[ct];At!==void 0&&(At.update(J.inputSource,J.frame,c||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let J=0;J<S.length;J++){let ct=M[J];ct!==null&&(M[J]=null,S[J].disconnect(ct))}F=null,B=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(b),u=null,f=null,p=null,s=null,y=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Pt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?jn:Zn,Pt=_.stencil?hs:An);let Lt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new an(f.textureWidth,f.textureHeight,{format:un,type:xn,depthTexture:new zn(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new an(u.framebufferWidth,u.framebufferHeight,{format:un,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(J){for(let ct=0;ct<J.removed.length;ct++){let At=J.removed[ct],Pt=M.indexOf(At);Pt>=0&&(M[Pt]=null,S[Pt].disconnect(At))}for(let ct=0;ct<J.added.length;ct++){let At=J.added[ct],Pt=M.indexOf(At);if(Pt===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=M.length){M.push(At),Pt=Lt;break}else if(M[Lt]===null){M[Lt]=At,Pt=Lt;break}if(Pt===-1)break}let dt=S[Pt];dt&&dt.connect(At)}}function V(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,At=J.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(At=g.depthFar)),I.near=R.near=C.near=ct,I.far=R.far=C.far=At,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=J.layers.mask|6,C.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Pt=J.parent,dt=I.cameras;V(I,Pt);for(let Lt=0;Lt<dt.length;Lt++)V(dt[Lt],Pt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),$(J,I,Pt)};function $(J,ct,At){At===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ts*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let st=null;function bt(J,ct){if(h=ct.getViewerPose(c||o),d=ct,h!==null){let At=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Pt=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let Vt=0;Vt<At.length;Vt++){let ie=At[Vt],ue=null;if(u!==null)ue=u.getViewport(ie);else{let gt=p.getViewSubImage(f,ie);ue=gt.viewport,Vt===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let nt=L[Vt];nt===void 0&&(nt=new qe,nt.layers.enable(Vt),nt.viewport=new ye,L[Vt]=nt),nt.matrix.fromArray(ie.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ie.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ue.x,ue.y,ue.width,ue.height),Vt===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push(nt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Vt=p.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Vt=0;Vt<At.length;Vt++){let ie=At[Vt].camera;if(ie){let ue=m[ie];ue||(ue=new Lr,m[ie]=ue);let nt=p.getCameraImage(ie);ue.sourceTexture=nt}}}}for(let At=0;At<S.length;At++){let Pt=M[At],dt=S[At];Pt!==null&&dt!==void 0&&dt.update(Pt,ct,c||o)}st&&st(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),d=null}let Bt=new Gd;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}},f_=new de,Kd=new Kt;Kd.set(-1,0,0,0,1,0,0,0,1);function d_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Vh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={};function o(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,b){let y=s[_.id];y===void 0&&(d(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let b=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let w=y[M];if(Array.isArray(w))for(let A=0,C=w.length;A<C;A++)h(w[A],M,A,S);else h(w,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,y,S){if(f(_,b,y,S)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let A=0;A<x.length;A++){let C=x[A],R=v(C,!0);p(C,_.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function p(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,S){let M=_.value,x=b+"_"+y;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],A=!1;for(let C=0;C<M.length;C++)u(M[C],w,C)===!0&&(A=!0);return A}return u(M,S,x)}function u(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let S=b[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function d(_){let b=_.uniforms,y=0,S=16;for(let x=0,w=b.length;x<w;x++){let A=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,R=A.length;C<R;C++){let L=A[C],I=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(b[x])||Array.isArray(L.value),B=y;for(let G=0,W=I.length;G<W;G++){let V=I[G],$=v(V,F),st=y%S,bt=st%$.boundary,Bt=st+bt;y+=bt,Bt!==0&&S-Bt<$.storage&&(y+=S-Bt),G===0&&(B=y),y+=$.storage}let D=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new D((y-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function g_(){return Qn===null&&(Qn=new di(m_,16,16,Vi,Tn),Qn.name="DFG_LUT",Qn.minFilter=De,Qn.magFilter=De,Qn.wrapS=Mn,Qn.wrapT=Mn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Dl=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=xn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=u,g=new Set([Ka,Ja,Za]),m=new Set([xn,An,Ks,hs,qa,Ya]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],w=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,L=null,I=null,F=null,B=null;this._outputColorSpace=Je;let D=0,G=0,W=null,V=-1,$=null,st=new ye,bt=new ye,Bt=null,J=new wt(0),ct=0,At=e.width,Pt=e.height,dt=1,Lt=null,ge=null,Vt=new ye(0,0,At,Pt),ie=new ye(0,0,At,Pt),ue=!1,nt=new Ni,gt=new wa,ft=!1,It=!1,Mt=new de,jt=new U,zt=new ye,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function pe(){return W===null?dt:1}let k=n;function ke(E,O){return e.getContext(E,O)}let oe,be,pt,Ue,Xt,Jt,P,T,X,rt,tt,mt,xt,j,Q,vt,Dt,N,K,ot,ht,St,Tt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Et,!1),k===null){let O="webgl2";if(k=ke(O,E),k===null)throw ke(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),qt("WebGLRenderer: "+E.message),E}function $t(){oe=new Ev(k),oe.init(),ht=new c_(k,oe),be=new gv(k,oe,t,ht),pt=new a_(k,oe),be.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),F=k.createFramebuffer(),B=k.createFramebuffer(),Ue=new Pv(k),Xt=new Yx,Jt=new l_(k,oe,pt,Xt,be,ht,Ue),P=new Tv(C),T=new Rm(k),St=new pv(k,T),X=new Cv(k,T,Ue,St),rt=new Lv(k,X,T,St,Ue),N=new Iv(k,be,Jt),Q=new vv(Xt),tt=new qx(C,P,oe,be,St,Q),mt=new d_(C,Xt),xt=new Zx,j=new e_(oe),Dt=new dv(C,P,pt,rt,d,l),vt=new o_(C,rt,be),Tt=new p_(k,Ue,be,pt),K=new mv(k,oe,Ue),ot=new Rv(k,oe,Ue),Ue.programs=tt.programs,C.capabilities=be,C.extensions=oe,C.properties=Xt,C.renderLists=xt,C.shadowMap=vt,C.state=pt,C.info=Ue}v!==xn&&(A=new Nv(v,e.width,e.height,a,s,r));let at=new nu(C,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E===void 0||E===dt||(dt=E,this.setSize(At,Pt,!1))},this.getSize=function(E){return E.set(At,Pt)},this.setSize=function(E,O,Z=!0){if(at.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=E,Pt=O,e.width=Math.floor(E*dt),e.height=Math.floor(O*dt),Z===!0&&(e.style.width=E+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(At*dt,Pt*dt).floor()},this.setDrawingBufferSize=function(E,O,Z){At=E,Pt=O,dt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(O*Z),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===xn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,O,Z,q){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,O,Z,q),pt.viewport(st.copy(Vt).multiplyScalar(pe()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,O,Z,q){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,O,Z,q),pt.scissor(bt.copy(ie).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){pt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){Lt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let q=0;if(E){let Y=!1;if(W!==null){let _t=W.texture.format;Y=g.has(_t)}if(Y){let _t=W.texture.type,Nt=m.has(_t),yt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),Ht=yt.r,Zt=yt.g,ce=yt.b;Nt?(_[0]=Ht,_[1]=Zt,_[2]=ce,_[3]=Rt,k.clearBufferuiv(k.COLOR,0,_)):(b[0]=Ht,b[1]=Zt,b[2]=ce,b[3]=Rt,k.clearBufferiv(k.COLOR,0,b))}else q|=k.COLOR_BUFFER_BIT}O&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),A!==null&&A.dispose(),Dt.dispose(),xt.dispose(),j.dispose(),Jt.dispose(),Xt.dispose(),P.dispose(),rt.dispose(),X.dispose(),St.dispose(),Tt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Uu),at.removeEventListener("sessionend",Fu),qi.stop()};function Qt(E){E.preventDefault(),kh("WebGLRenderer: Context Lost."),R=!0}function Ot(){kh("WebGLRenderer: Context Restored."),R=!1;let E=Ue.autoReset,O=vt.enabled,Z=vt.autoUpdate,q=vt.needsUpdate,Y=vt.type;$t(),Ue.autoReset=E,vt.enabled=O,vt.autoUpdate=Z,vt.needsUpdate=q,vt.type=Y}function Et(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){let O=E.target;O.removeEventListener("dispose",te),Be(O)}function Be(E){Nn(E),Xt.remove(E)}function Nn(E){let O=Xt.get(E).programs;O!==void 0&&(O.forEach(function(Z){tt.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,q,Y,_t){O===null&&(O=re);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=jp(E,O,Z,q,Y);pt.setMaterial(q,Nt);let Rt=Z.index,Ht=1;if(q.wireframe===!0){if(Rt=X.getWireframeAttribute(Z),Rt===void 0)return;Ht=2}let Zt=Z.drawRange,ce=Z.attributes.position,Ft=Zt.start*Ht,ae=(Zt.start+Zt.count)*Ht;_t!==null&&(Ft=Math.max(Ft,_t.start*Ht),ae=Math.min(ae,(_t.start+_t.count)*Ht)),Rt!==null?(Ft=Math.max(Ft,0),ae=Math.min(ae,Rt.count)):ce!=null&&(Ft=Math.max(Ft,0),ae=Math.min(ae,ce.count));let Fe=ae-Ft;if(Fe<0||Fe===1/0)return;St.setup(Y,q,yt,Z,Rt);let we,Me=K;if(Rt!==null&&(we=T.get(Rt),Me=ot,Me.setIndex(we)),Y.isMesh)q.wireframe===!0?(pt.setLineWidth(q.wireframeLinewidth*pe()),Me.setMode(k.LINES)):Me.setMode(k.TRIANGLES);else if(Y.isLine){let je=q.linewidth;je===void 0&&(je=1),pt.setLineWidth(je*pe()),Y.isLineSegments?Me.setMode(k.LINES):Y.isLineLoop?Me.setMode(k.LINE_LOOP):Me.setMode(k.LINE_STRIP)}else Y.isPoints?Me.setMode(k.POINTS):Y.isSprite&&Me.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let je=Y._multiDrawStarts,Ut=Y._multiDrawCounts,rn=Y._multiDrawCount,ve=Rt?T.get(Rt).bytesPerElement:1,Yi=Xt.get(q).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Yi.setValue(k,"_gl_DrawID",Qe),Me.render(je[Qe]/ve,Ut[Qe])}else if(Y.isInstancedMesh)Me.renderInstances(Ft,Fe,Y.count);else if(Z.isInstancedBufferGeometry){let je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ut=Math.min(Z.instanceCount,je);Me.renderInstances(Ft,Fe,Ut)}else Me.render(Ft,Fe)};function Nu(E,O,Z,q){L!==null&&E.isNodeMaterial&&L.setObject(q,E),ft===!0&&Q.setState(E,Z,!1),E.transparent===!0&&E.side===Ae&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,hr(E,O,q),E.side=zi,E.needsUpdate=!0,hr(E,O,q),E.side=Ae):hr(E,O,q)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),L!==null&&L.renderStart(E,O,Z),M=j.get(Z),M.init(O),w.push(M),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),It=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,It),ft===!0&&Q.setGlobalState(this.clippingPlanes,O),L!==null&&vt.render(M.state.shadowsArray,Z,O);let q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Nt=0;Nt<_t.length;Nt++){let yt=_t[Nt];Nu(yt,Z,O,Y),q.add(yt)}else Nu(_t,Z,O,Y),q.add(_t)}),M=w.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(E,O,Z=null){let q=this.compile(E,O,Z);return new Promise(Y=>{function _t(){if(q.forEach(function(Nt){let Rt=Xt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&q.delete(Nt)}),q.size===0){Y(E);return}setTimeout(_t,10)}oe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Rc=null;function Jp(E){Rc&&Rc(E)}function Uu(){qi.stop()}function Fu(){qi.start()}let qi=new Gd;qi.setAnimationLoop(Jp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){Rc=E,at.setAnimationLoop(E),E===null?qi.stop():qi.start()},at.addEventListener("sessionstart",Uu),at.addEventListener("sessionend",Fu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(E,O);let Z=at.enabled===!0&&at.isPresenting===!0,q=A!==null&&(W===null||Z)&&A.begin(C,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,W),M=j.get(E,w.length),M.init(O),M.state.textureUnits=Jt.getTextureUnits(),w.push(M),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?gt.setFromArrayCamera(O):nt.setFromProjectionMatrix(Mt,In,O.reversedDepth),It=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,It),S=xt.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&Pc(Nt,O,-1/0,C.sortObjects)}Pc(E,O,0,C.sortObjects),S.finish(),L!==null&&L.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(Lt,ge),le=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,le&&Dt.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let Y=M.state.shadowsArray;if(vt.render(Y,E,O),ft===!0&&Q.endShadows(),(q&&A.hasRenderPass())===!1){let Nt=S.opaque,yt=S.transmissive;if(M.setupLights(),O.isArrayCamera){let Rt=O.cameras;if(yt.length>0)for(let Ht=0,Zt=Rt.length;Ht<Zt;Ht++){let ce=Rt[Ht];ku(Nt,yt,E,ce)}le&&Dt.render(E);for(let Ht=0,Zt=Rt.length;Ht<Zt;Ht++){let ce=Rt[Ht];Ou(S,E,ce,ce.viewport)}}else yt.length>0&&ku(Nt,yt,E,O),le&&Dt.render(E),Ou(S,E,O)}W!==null&&G===0&&(Jt.updateMultisampleRenderTarget(W),Jt.updateRenderTargetMipmap(W)),q&&A.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),St.resetDefaultState(),V=-1,$=null,w.pop(),w.length>0?(M=w[w.length-1],Jt.setTextureUnits(M.state.textureUnits),ft===!0&&Q.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,L!==null&&L.renderEnd()};function Pc(E,O,Z,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Nt=O.isArrayCamera?gt:nt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){q&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let yt=rt.update(E),Rt=E.material;Rt.visible&&S.push(E,yt,Rt,Z,zt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=O.isArrayCamera?gt:nt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let yt=rt.update(E),Rt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),zt.copy(yt.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Rt)){let Ht=yt.groups;for(let Zt=0,ce=Ht.length;Zt<ce;Zt++){let Ft=Ht[Zt],ae=Rt[Ft.materialIndex];ae&&ae.visible&&S.push(E,yt,ae,Z,zt.z,Ft,O)}}else Rt.visible&&S.push(E,yt,Rt,Z,zt.z,null,O)}}}let _t=E.children;for(let Nt=0,yt=_t.length;Nt<yt;Nt++)Pc(_t[Nt],O,Z,q)}function Ou(E,O,Z,q){let{opaque:Y,transmissive:_t,transparent:Nt}=E;M.setupLightsView(Z),ft===!0&&Q.setGlobalState(C.clippingPlanes,Z),q&&pt.viewport(st.copy(q)),Y.length>0&&Lo(Y,O,Z),_t.length>0&&Lo(_t,O,Z),Nt.length>0&&Lo(Nt,O,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function ku(E,O,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Ft=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new an(1,1,{generateMipmaps:!0,type:Ft?Tn:xn,minFilter:Gn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let _t=M.state.transmissionRenderTarget[q.id],Nt=q.viewport||st;_t.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(J),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),le&&Dt.render(Z);let Zt=C.toneMapping;C.toneMapping=Kn;let ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),ft===!0&&Q.setGlobalState(C.clippingPlanes,q),Lo(E,Z,q),Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ae=0,Fe=O.length;ae<Fe;ae++){let we=O[ae],{object:Me,geometry:je,material:Ut,group:rn}=we;if(Ut.side===Ae&&Me.layers.test(q.layers)){let ve=Ut.side;Ut.side=cn,Ut.needsUpdate=!0,Bu(Me,Z,q,je,Ut,rn),Ut.side=ve,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t))}C.setRenderTarget(yt,Rt,Ht),C.setClearColor(J,ct),ce!==void 0&&(q.viewport=ce),C.toneMapping=Zt}function Lo(E,O,Z){let q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,_t=E.length;Y<_t;Y++){let Nt=E[Y],{object:yt,geometry:Rt,group:Ht}=Nt,Zt=Nt.material;Zt.allowOverride===!0&&q!==null&&(Zt=q),yt.layers.test(Z.layers)&&Bu(yt,O,Z,Rt,Zt,Ht)}}function Bu(E,O,Z,q,Y,_t){L!==null&&Y.isNodeMaterial&&L.setObject(E,Y),E.onBeforeRender(C,O,Z,q,Y,_t),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(C,O,Z,q,E,_t),Y.transparent===!0&&Y.side===Ae&&Y.forceSinglePass===!1?(Y.side=cn,Y.needsUpdate=!0,C.renderBufferDirect(Z,O,q,Y,E,_t),Y.side=zi,Y.needsUpdate=!0,C.renderBufferDirect(Z,O,q,Y,E,_t),Y.side=Ae):C.renderBufferDirect(Z,O,q,Y,E,_t),E.onAfterRender(C,O,Z,q,Y,_t)}function zu(E){let O=0;for(let Z of E)Z.texture!==null&&O++;return O}function hr(E,O,Z){O.isScene!==!0&&(O=re);let q=Xt.get(E),Y=M.state.lights,_t=M.state.shadowsArray,Nt=Y.state.version,yt=tt.getParameters(E,Y.state,_t,O,Z,M.state.lightProbeGridArray),Rt=tt.getProgramCacheKey(yt),Ht=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,Zt),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",te),Ht=new Map,q.programs=Ht,q.programVariants=new Map);let ce=Ht.get(Rt);if(ce!==void 0){if(q.currentProgram===ce&&q.lightsStateVersion===Nt)return Vu(E,yt),ce}else yt.uniforms=tt.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,Z,yt),E.onBeforeCompile(yt,C),ce=tt.acquireProgram(yt,Rt),Ht.set(Rt,ce),q.uniforms=yt.uniforms;let Ft=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=Q.uniform),Vu(E,yt),q.needsLights=t0(E),q.lightsStateVersion=Nt,q.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=zu(M.state.lightProbeGridArray),q.currentProgram=ce,q.uniformsList=null,ce}function Kp(E,O,Z,q,Y){let _t=Xt.get(E),Nt=_t.currentProgram.id+","+q+","+Y,yt=_t.programVariants.get(Nt);return yt===void 0?(yt=hr(E,O,Z),_t.programVariants.set(Nt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=q,_t.toneMapping=Y),yt}function Gu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Vu(E,O){let Z=Xt.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function jp(E,O,Z,q,Y){O.isScene!==!0&&(O=re),Jt.resetTextureUnits();let _t=O.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,yt=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:he.workingColorSpace,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ht=P.get(q.envMap||Nt,Rt),Zt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ce=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!Z.morphAttributes.position,ae=!!Z.morphAttributes.normal,Fe=!!Z.morphAttributes.color,we=Kn;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(we=C.toneMapping);let Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,je=Me!==void 0?Me.length:0,Ut=Xt.get(q),rn=M.state.lights;if(ft===!0&&(It===!0||E!==$)){let Ce=E===$&&q.id===V;Q.setState(q,E,Ce)}let ve=!1,Yi=!1;q.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==rn.state.version||Y.isBatchedMesh&&Ut.batching===!1||!Y.isBatchedMesh&&Ut.batching===!0||Y.isBatchedMesh&&Ut.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ut.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ut.instancing===!1||!Y.isInstancedMesh&&Ut.instancing===!0||Y.isSkinnedMesh&&Ut.skinning===!1||!Y.isSkinnedMesh&&Ut.skinning===!0||Y.isInstancedMesh&&Ut.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ut.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ut.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ut.instancingMorph===!1&&Y.morphTexture!==null||Ut.envMap!==Ht||q.fog===!0&&Ut.fog!==_t||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==Zt||Ut.vertexTangents!==ce||Ut.morphTargets!==Ft||Ut.morphNormals!==ae||Ut.morphColors!==Fe||Ut.morphTargetsCount!==je||Ut.numLightProbeGrids!==zu(M.state.lightProbeGridArray)?ve=!0:(Ut.outputColorSpace!==yt||Ut.toneMapping!==we)&&(Yi=!0):(ve=!0,Ut.__version=q.version);let Qe=Ut.currentProgram;(ve===!0||Yi===!0)&&(Qe=Yi===!0?Kp(q,O,Y,yt,we):hr(q,O,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Qe,Ut));let Do=!1,Ai=!1,$i=!1,fe=Qe.getUniforms(),Xe=Ut.uniforms;if(pt.useProgram(Qe.program)&&(Do=!0,Ai=!0,$i=!0),q.id!==V&&(V=q.id,Ai=!0),Do||$!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),fe.setValue(k,"projectionMatrix",E.projectionMatrix),fe.setValue(k,"viewMatrix",E.matrixWorldInverse);let Ge=fe.map.cameraPosition;Ge!==void 0&&Ge.setValue(k,jt.setFromMatrixPosition(E.matrixWorld)),be.logarithmicDepthBuffer&&fe.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&fe.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Ai=!0,$i=!0)}if(Ut.needsLights&&(rn.state.sunShadowMap.length>0&&fe.setValue(k,"sunShadowMap",rn.state.sunShadowMap,Jt),rn.state.directionalShadowMap.length>0&&fe.setValue(k,"directionalShadowMap",rn.state.directionalShadowMap,Jt),rn.state.spotShadowMap.length>0&&fe.setValue(k,"spotShadowMap",rn.state.spotShadowMap,Jt),rn.state.pointShadowMap.length>0&&fe.setValue(k,"pointShadowMap",rn.state.pointShadowMap,Jt)),Y.isSkinnedMesh){fe.setOptional(k,Y,"bindMatrix"),fe.setOptional(k,Y,"bindMatrixInverse");let Ce=Y.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),fe.setValue(k,"boneTexture",Ce.boneTexture,Jt))}Y.isBatchedMesh&&(fe.setOptional(k,Y,"batchingTexture"),fe.setValue(k,"batchingTexture",Y._matricesTexture,Jt),fe.setOptional(k,Y,"batchingIdTexture"),fe.setValue(k,"batchingIdTexture",Y._indirectTexture,Jt),fe.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&fe.setValue(k,"batchingColorTexture",Y._colorsTexture,Jt));let Un=Z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&N.update(Y,Z,Qe),(Ai||Ut.receiveShadow!==Y.receiveShadow)&&(Ut.receiveShadow=Y.receiveShadow,fe.setValue(k,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Xe.envMapIntensity.value=O.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=g_()),Ai){if(fe.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&Qp(Xe,$i),_t&&q.fog===!0&&mt.refreshFogUniforms(Xe,_t),mt.refreshMaterialUniforms(Xe,q,dt,Pt,M.state.transmissionRenderTarget[E.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ce=y,Ge=0;for(let Xn of M.state.lightProbeGridArray)Xn.texture!==null&&(Ce.textures[Ge]=Xn.texture,Ce.min[Ge]=Xn.boundingBox.min,Ce.max[Ge]=Xn.boundingBox.max,Ce.resolution[Ge]=Xn.resolution,Ce.intensity[Ge]=Xn.intensity,Ge++);for(let Xn in Ce)Ce[Xn].length=Ge;Xe.probesSH.value=Ce.textures,Xe.probesMin.value=Ce.min,Xe.probesMax.value=Ce.max,Xe.probesResolution.value=Ce.resolution,Xe.probesIntensity.value=Ce.intensity}js.upload(k,Gu(Ut),Xe,Jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(js.upload(k,Gu(Ut),Xe,Jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&fe.setValue(k,"center",Y.center),fe.setValue(k,"modelViewMatrix",Y.modelViewMatrix),fe.setValue(k,"normalMatrix",Y.normalMatrix),fe.setValue(k,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ce=q.uniformsGroups;for(let Ge=0,Xn=Ce.length;Ge<Xn;Ge++){let Wu=Ce[Ge];Tt.update(Wu,Qe),Tt.bind(Wu,Qe)}}return Qe}function Qp(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function t0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,O,Z){let q=Xt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=O,Xt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Z=Xt.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){W=E,D=O,G=Z;let q=null,Y=!1,_t=!1;if(E){let yt=Xt.get(E);if(yt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),st.copy(E.viewport),bt.copy(E.scissor),Bt=E.scissorTest,pt.viewport(st),pt.scissor(bt),pt.setScissorTest(Bt),V=-1;return}else if(yt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Jt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Zt=E.depthTexture;if(yt.__boundDepthTexture!==Zt){if(Zt!==null&&Xt.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let Ht=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?q=Ht[O][Z]:q=Ht[O],Y=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?q=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[Z]:q=Ht,st.copy(E.viewport),bt.copy(E.scissor),Bt=E.scissorTest}else st.copy(Vt).multiplyScalar(dt).round(),bt.copy(ie).multiplyScalar(dt).round(),Bt=ue;if(Z!==0&&(q=I),pt.bindFramebuffer(k.FRAMEBUFFER,q)&&pt.drawBuffers(E,q),pt.viewport(st),pt.scissor(bt),pt.setScissorTest(Bt),Y){let yt=Xt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,Z)}else if(_t){let yt=O;for(let Rt=0;Rt<E.textures.length;Rt++){let Ht=Xt.get(E.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Ht.__webglTexture,Z,yt)}}else if(E!==null&&Z!==0){let yt=Xt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,Z)}V=-1};function Hu(E){let O=Xt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=be.textureFormatReadable(E.format),O.__typeReadable=be.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Z,q,Y,_t,Nt,yt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ht=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let Zt=E.textures[yt],ce=Zt.format,Ft=Zt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let ae=Hu(Zt);if(ae.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&Z>=0&&Z<=E.height-Y&&k.readPixels(O,Z,q,Y,ht.convert(ce),ht.convert(Ft),_t)}finally{pt.bindFramebuffer(k.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,q,Y,_t,Nt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(O>=0&&O<=E.width-q&&Z>=0&&Z<=E.height-Y){let Ht=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let Zt=E.textures[yt],ce=Zt.format,Ft=Zt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let ae=Hu(Zt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(O,Z,q,Y,ht.convert(ce),ht.convert(Ft),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(k.READ_FRAMEBUFFER,Ht);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ld(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Fe),k.deleteSync(we),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(E.image.width*q),_t=Math.floor(E.image.height*q),Nt=O!==null?O.x:0,yt=O!==null?O.y:0;Jt.setTexture2D(E,0),pt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Nt,yt,Y,_t),pt.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,q=null,Y=0,_t=0){let Nt,yt,Rt,Ht,Zt,ce,Ft,ae,Fe,we=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(Z!==null)Nt=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Zt=Z.min.y,ce=Z.isBox3?Z.min.z:0;else{let fe=Math.pow(2,-Y);Nt=Math.floor(E.width*fe),yt=Math.floor(E.height*fe),E.isDataArrayTexture?Rt=we.depth:E.isData3DTexture?Rt=Math.floor(we.depth*fe):Rt=1,Ht=0,Zt=0,ce=0}q!==null?(Ft=q.x,ae=q.y,Fe=q.z):(Ft=0,ae=0,Fe=0);let Me=ht.convert(O.format),je=ht.convert(O.type),Ut;O.isData3DTexture?(Jt.setTexture3D(O,0),Ut=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Ut=k.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Ut=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let rn=pt.getParameter(k.UNPACK_ROW_LENGTH),ve=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),Yi=pt.getParameter(k.UNPACK_SKIP_PIXELS),Qe=pt.getParameter(k.UNPACK_SKIP_ROWS),Do=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ht),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Zt),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,ce);let Ai=E.isDataArrayTexture||E.isData3DTexture,$i=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let fe=Xt.get(E),Xe=Xt.get(O),Un=Xt.get(fe.__renderTarget),Ce=Xt.get(Xe.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Un.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ge=0;Ge<Rt;Ge++)Ai&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,Y,ce+Ge),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,_t,Fe+Ge)),k.blitFramebuffer(Ht,Zt,Ht+Nt,Zt+yt,Ft,ae,Ft+Nt,ae+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Xt.has(E)){let fe=Xt.get(E),Xe=Xt.get(O);pt.bindFramebuffer(k.READ_FRAMEBUFFER,F),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Un=0;Un<Rt;Un++)Ai?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.__webglTexture,Y,ce+Un):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,Y),$i?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xe.__webglTexture,_t,Fe+Un):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xe.__webglTexture,_t),Y!==0?k.blitFramebuffer(Ht,Zt,Ht+Nt,Zt+yt,Ft,ae,Ft+Nt,ae+yt,k.COLOR_BUFFER_BIT,k.NEAREST):$i?k.copyTexSubImage3D(Ut,_t,Ft,ae,Fe+Un,Ht,Zt,Nt,yt):k.copyTexSubImage2D(Ut,_t,Ft,ae,Ht,Zt,Nt,yt);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else $i?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ut,_t,Ft,ae,Fe,Nt,yt,Rt,Me,je,we.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ut,_t,Ft,ae,Fe,we.width,we.height,Rt,Me,we.data):k.texSubImage3D(Ut,_t,Ft,ae,Fe,Nt,yt,Rt,Me,je,we):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Ft,ae,Nt,yt,Me,je,we.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Ft,ae,we.width,we.height,Me,we.data):k.texSubImage2D(k.TEXTURE_2D,_t,Ft,ae,Nt,yt,Me,je,we);pt.pixelStorei(k.UNPACK_ROW_LENGTH,rn),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Yi),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Do),_t===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ut),pt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){D=0,G=0,W=null,pt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var v_=`
  in vec3 position; out vec2 v;
  void main() { v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,iu="precision highp float; in vec2 v; out vec4 color; uniform sampler2D map; uniform vec2 texel;",x_=`${iu} uniform float first;
  vec3 at(float x, float y) { return texture(map, v + texel * vec2(x, y)).rgb; }
  float bright(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
  void main() {
    vec3 a = at(-2., 2.), b = at(0., 2.), c = at(2., 2.), d = at(-2., 0.), e = at(0., 0.), f = at(2., 0.), g = at(-2., -2.), h = at(0., -2.), i = at(2., -2.);
    vec3 j = at(-1., 1.), k = at(1., 1.), l = at(-1., -1.), m = at(1., -1.);
    if (first > .5) {
      vec3 p = (j + k + l + m) * .25, q = (a + b + d + e) * .25, r = (b + c + e + f) * .25, s = (d + e + g + h) * .25, t = (e + f + h + i) * .25;
      float wp = .5 / (1. + bright(p)), wq = .125 / (1. + bright(q)), wr = .125 / (1. + bright(r)), ws = .125 / (1. + bright(s)), wt = .125 / (1. + bright(t));
      color = vec4(min((p * wp + q * wq + r * wr + s * ws + t * wt) / (wp + wq + wr + ws + wt), vec3(60.)), 1.);
    } else color = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.);
  }`,jd=`${iu} uniform float share;
  void main() {
    vec3 s = texture(map, v).rgb * 4.;
    s += (texture(map, v + vec2(texel.x, 0.)).rgb + texture(map, v - vec2(texel.x, 0.)).rgb + texture(map, v + vec2(0., texel.y)).rgb + texture(map, v - vec2(0., texel.y)).rgb) * 2.;
    s += texture(map, v + texel).rgb + texture(map, v - texel).rgb + texture(map, v + vec2(texel.x, -texel.y)).rgb + texture(map, v + vec2(-texel.x, texel.y)).rgb;
    color = vec4(s / 16. * share, 1.);
  }`,__=`${iu} uniform float wide, least;
  void main() {
    vec3 s = vec3(0.); float w = 0.;
    for (int n = -8; n <= 8; n += 1) { float k = exp(-abs(float(n)) * .26); vec3 c = texture(map, v + vec2(float(n) * wide * texel.x, 0.)).rgb; s += max(c - least, 0.) * k; w += k; }
    color = vec4(s / w, 1.);
  }`,y_=`
  precision highp float; in vec2 v; out vec4 color;
  uniform sampler2D map, glow, streak, depth, soft; uniform vec2 size; uniform float aspect; uniform vec4 shock, shock2; uniform vec3 lift, tint; uniform vec4 focus;
  uniform float exposure, bloom, streaks, grain, time, split, edge, black, white, heat, colorful, warp, contrast;
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  // The curve of a film: the middle stays, bright light rolls off softly and loses its color late.
  float bend(float x) { x *= .92; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  vec3 curve(vec3 x) {
    vec3 each = vec3(bend(x.r), bend(x.g), bend(x.b)); float most = max(x.r, max(x.g, x.b)); if (most < 1e-4) return each;
    // A color of its own keeps its hue; only what is far brighter than white burns out.
    vec3 whole = x / most * bend(most); return mix(each, whole, .72 * (1. - smoothstep(.8, 4.5, most)));
  }
  vec2 wave(vec2 uv, vec4 s) {
    if (s.w == 0.) return vec2(0.);
    vec2 d = (uv - s.xy) * vec2(aspect, 1.); float r = length(d), k = (r - s.z) / .11;
    return -normalize(d + 1e-5) * s.w * exp(-k * k) * vec2(1. / aspect, 1.);
  }
  vec3 world(vec2 uv) {
    vec3 c = texture(map, uv).rgb;
    if (focus.w > 0.) {
      float z = texture(depth, uv).r, near = focus.x, far = focus.y;
      float at = near * far / (far - z * (far - near)), off = clamp((abs(at - focus.z) - focus.z * .07) * focus.w, 0., 1.);
      vec3 s = texture(soft, uv).rgb; c = mix(c, s, off * off * (3. - 2. * off));
    }
    return c;
  }
  void main() {
    vec2 uv = v, from = v - .5;
    uv += wave(v, shock) + wave(v, shock2);
    if (heat > 0.) uv += heat * vec2(sin(v.y * 90. + time * 9.), cos(v.x * 70. - time * 11.)) * .0012 * smoothstep(.7, .0, v.y);
    float far = dot(from, from) * 4.;
    vec2 apart = from * split * far + (wave(v, shock) + wave(v, shock2)) * .09;
    vec3 c = vec3(world(uv - apart).r, world(uv).g, world(uv + apart).b);
    vec3 g = texture(glow, uv).rgb;
    c = mix(c, g, bloom * .5) + g * bloom * .55;
    c += texture(streak, uv).rgb * streaks * vec3(.75, .9, 1.25);
    c *= exposure;
    c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, colorful) * tint + lift;
    c *= mix(1., smoothstep(1.9, .25, far), edge);
    c = curve(max(c, 0.) * (1. + white * 6.));
    c = mix(c, c * c * (3. - 2. * c), contrast);
    c = mix(c, vec3(1.), white * .35) * (1. - black);
    c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
    float n = hash(floor(v * size) + fract(time * 7.13) * 911.) - .5, dark = 1. - dot(c, vec3(.33));
    c += n * grain * (.35 + .65 * dark) + (hash(v * size + 3.7) - .5) / 255.;
    color = vec4(c, 1.);
  }`,ir=(i=0,t={})=>new an(4,4,{type:Tn,minFilter:De,magFilter:De,wrapS:Mn,wrapT:Mn,depthBuffer:!1,generateMipmaps:!1,samples:i,...t}),co=(i,t,e={})=>new qs({glslVersion:io,vertexShader:v_,fragmentShader:i,uniforms:Object.fromEntries(Object.entries(t).map(([n,s])=>[n,{value:s}])),depthTest:!1,depthWrite:!1,blending:gi,...e}),nr=6,Fl=class{constructor(t,{samples:e=4}={}){this.renderer=t,this.main=ir(e,{depthBuffer:!0}),this.main.depthTexture=new zn(4,4,An),this.down=Array.from({length:nr},()=>ir()),this.up=Array.from({length:nr-1},()=>ir()),this.wide=[ir(),ir()],this.scene=new es,this.quad=new Wt(new Ye(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.camera=new rs(-1,1,1,-1,0,1),this.downs=co(x_,{map:null,texel:new it,first:0}),this.ups=co(jd,{map:null,texel:new it,share:1},{blending:hn,transparent:!0}),this.copy=co(jd,{map:null,texel:new it,share:1}),this.streaks=co(__,{map:null,texel:new it,wide:1,least:1}),this.look=co(y_,{map:null,glow:null,streak:null,depth:null,soft:null,size:new it,aspect:1,shock:[0,0,0,0],shock2:[0,0,0,0],lift:new U,tint:new U(1,1,1),focus:[.1,100,10,0],exposure:1,bloom:.12,streaks:.1,grain:.04,time:0,split:.004,edge:.55,black:0,white:0,heat:0,colorful:1.12,contrast:.35,warp:0}),this.width=this.height=0}get set(){return this.look.uniforms}smooth(t){t!==this.main.samples&&(this.main.samples=t,this.main.dispose())}size(t,e){if(t===this.width&&e===this.height)return;Object.assign(this,{width:t,height:e}),this.main.setSize(t,e);let[n,s]=[t,e];for(let r=0;r<nr;r+=1)if([n,s]=[Math.max(2,Math.round(n/2)),Math.max(2,Math.round(s/2))],this.down[r].setSize(n,s),r<nr-1&&this.up[r].setSize(n,s),r===2)for(let o of this.wide)o.setSize(n,Math.max(2,Math.round(s/1)));this.set.size.value.set(t,e)}pass(t,e,n=!0){this.quad.material=t,this.renderer.autoClear=n,this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.camera),this.renderer.autoClear=!0}draw(t,e){let{renderer:n,main:s,down:r,up:o,downs:a,ups:l,copy:c,streaks:h,wide:p,look:f,set:u}=this;n.setRenderTarget(s),n.render(t,e);let d=(g,m)=>g.uniforms.texel.value.set(1/m.width,1/m.height),v=s;r.forEach((g,m)=>{a.uniforms.map.value=v.texture,a.uniforms.first.value=m===0?1:0,d(a,v),this.pass(a,g),v=g});for(let g=nr-2;g>=0;g-=1){c.uniforms.map.value=r[g].texture,c.uniforms.share.value=[.42,.34,.3,.3,.34][g],d(c,r[g]),this.pass(c,o[g]);let m=g===nr-2?r[g+1]:o[g+1];l.uniforms.map.value=m.texture,l.uniforms.share.value=[.62,.72,.78,.8,.8][g],d(l,m),this.pass(l,o[g],!1)}if(u.streaks.value>0){let[g,m]=p;Object.assign(h.uniforms.map,{value:r[2].texture}),Object.assign(h.uniforms.wide,{value:1.6}),Object.assign(h.uniforms.least,{value:1.6}),d(h,r[2]),this.pass(h,g),Object.assign(h.uniforms.map,{value:g.texture}),Object.assign(h.uniforms.wide,{value:7}),Object.assign(h.uniforms.least,{value:0}),this.pass(h,m)}u.map.value=s.texture,u.depth.value=s.depthTexture,u.glow.value=o[0].texture,u.soft.value=o[1].texture,u.streak.value=p[1].texture,u.focus.value[0]=e.near,u.focus.value[1]=e.far,this.pass(f,null)}async warm(t){this.size(64,36),await t();for(let e of[this.main,this.down[0],this.up[0]])this.renderer.setRenderTarget(e),this.renderer.clear(),await t();for(let e of[this.downs,this.ups,this.copy,this.streaks,this.look])this.quad.material=e,this.renderer.setRenderTarget(e===this.look?null:this.down[0]),await this.renderer.compileAsync(this.scene,this.camera),await t();this.renderer.setRenderTarget(null)}destroy(){for(let t of[this.main,...this.down,...this.up,...this.wide])t.dispose();for(let t of[this.downs,this.ups,this.copy,this.streaks,this.look])t.dispose();this.quad.geometry.dispose()}},Qd=()=>ir(0,{depthBuffer:!0,generateMipmaps:!0,minFilter:Gn});var H=-1.78,Hl=i=>{let t=i;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Hi=`
  float nHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(nHash(i), nHash(i + vec2(1., 0.)), f.x), mix(nHash(i + vec2(0., 1.)), nHash(i + vec2(1., 1.)), f.x), f.y); }
  float cloud(vec2 p) { return noise(p) * .5 + noise(p * 2.03 + 11.) * .27 + noise(p * 4.1 + 5.) * .15 + noise(p * 8.3) * .08; }`,Ol=class{constructor(){this.mirror=Qd(),this.camera=new qe,this.uniforms={map:{value:this.mirror.texture},matrix:{value:new de},color:{value:new wt("#ffb52e")},second:{value:new wt("#3b5bff")},rings:{value:.5},gloss:{value:1},time:{value:0},wave:{value:[0,0,-9,0]},on:{value:1}};let t=new me({uniforms:this.uniforms,vertexShader:`
        uniform mat4 matrix; varying vec4 vMirror; varying vec3 vAt;
        void main() { vec4 world = modelMatrix * vec4(position, 1.); vAt = world.xyz; vMirror = matrix * world; gl_Position = projectionMatrix * viewMatrix * world; }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 color, second; uniform float rings, gloss, time, on; uniform vec4 wave; varying vec4 vMirror; varying vec3 vAt;
        ${Hi}
        void main() {
          vec3 see = normalize(cameraPosition - vAt); float flat1 = clamp(see.y, 0., 1.);
          vec2 uv = vMirror.xy / vMirror.w, rough = vec2(noise(vAt.xz * 9.), noise(vAt.xz * 9. + 31.)) - .5;
          uv += rough * .006;
          float scuff = cloud(vAt.xz * 1.7), lod = 1.2 + scuff * 1.8;
          vec3 m = (textureLod(map, uv, lod).rgb * .5 + textureLod(map, uv + vec2(0., .012), lod + 1.).rgb * .3 + textureLod(map, uv - vec2(0., .02), lod + 2.).rgb * .2) * on;
          float fresnel = .11 + .89 * pow(1. - flat1, 4.);
          vec3 c = m * fresnel * gloss * (.75 + .5 * scuff);
          // Rings of light in the floor, as those of a board, around the middle of the stage.
          float r = length(vAt.xz - vec2(0., -1.)), w = fwidth(r);
          float lines = 0.;
          for (int n = 0; n < 3; n += 1) { float at = 5.2 + float(n) * 2.6; lines += (1. - smoothstep(.02, .02 + w * 1.5, abs(r - at))) * (1. - float(n) * .2); lines += exp(-abs(r - at) * 7.) * .06; }
          c += mix(color, second, smoothstep(5., 11., r)) * lines * rings * 1.4;
          float ring = exp(-pow((length(vAt.xz - wave.xy) - wave.z) * 1.6, 2.)) * wave.w; c += color * ring * 1.6;
          c += vec3(.0035, .004, .0055) * (.5 + scuff);
          float fade = smoothstep(26., 12., r); gl_FragColor = vec4(c * fade, 1.);
        }`});this.mesh=new Wt(new Ye(60,60).rotateX(-Math.PI/2),t),this.mesh.position.y=H}size(t,e){this.mirror.setSize(Math.max(64,Math.round(t)),Math.max(64,Math.round(e)))}reflect(t,e,n,s){let{mirror:r,uniforms:o}=this;if(!o.on.value)return;let a=this.camera,l=new nn(new U(0,1,0),-H);a.position.setFromMatrixPosition(n.matrixWorld);let c=new U(0,0,-1).applyQuaternion(n.getWorldQuaternion(new mn)).add(a.position);a.position.y=2*H-a.position.y,c.y=2*H-c.y;let h=new U(0,1,0).applyQuaternion(n.getWorldQuaternion(new mn));a.up.set(h.x,-h.y,h.z),a.lookAt(c),a.near=n.near,a.far=n.far,a.projectionMatrix.copy(n.projectionMatrix),a.updateMatrixWorld(),o.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),l.applyMatrix4(a.matrixWorldInverse);let p=new ye(l.normal.x,l.normal.y,l.normal.z,l.constant),{elements:f}=a.projectionMatrix,u=new ye((Math.sign(p.x)+f[8])/f[0],(Math.sign(p.y)+f[9])/f[5],-1,(1+f[10])/f[14]);p.multiplyScalar(2/p.dot(u)),[f[2],f[6],f[10],f[14]]=[p.x,p.y,p.z+1,p.w],this.mesh.visible=!1;let d=s.map(v=>v.visible);for(let v of s)v.visible=!1;t.setRenderTarget(r),t.render(e,a),t.setRenderTarget(null),this.mesh.visible=!0,s.forEach((v,g)=>v.visible=d[g])}},kl=class{constructor(){this.uniforms={color:{value:new wt("#ffb52e")},second:{value:new wt("#5b2bff")},power:{value:.5},time:{value:0},burst:{value:0},calm:{value:1},letters:{value:null},show:{value:0},glitch:{value:0},dots:{value:1}};let t=1.36,e=new ln(15,15,8.4,64,1,!0,Math.PI-t/2,t);this.mesh=new Wt(e,new me({side:Ae,uniforms:this.uniforms,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color, second; uniform float power, time, burst, calm, show, glitch, dots; uniform sampler2D letters; ${Hi}
          void main() {
            vec2 cells = vec2(300., 124.), p = vec2(1. - v.x, v.y);
            p.x += glitch * (step(.86, noise(vec2(floor(p.y * 26.), floor(time * 14.)))) * .06);
            vec2 q = (floor(p * cells) + .5) / cells, m = (q - .5) * vec2(2.42, 1.);
            // Slow curtains of light, and rays from the middle when something happens.
            float veil = pow(cloud(vec2(m.x * 2.2 + sin(m.y * 2. + time * .12) * .6, m.y * .7 - time * .05)), 2.2) * 2.2;
            float bars = pow(.5 + .5 * sin(m.x * 34. + time * .5 + sin(m.x * 5. - time * .3) * 3.), 8.) * smoothstep(-.5, .5, -m.y);
            float a = atan(m.y + .1, m.x), r = length(m + vec2(0., .1));
            float rays = pow(.5 + .5 * sin(a * 18. + time * .7), 5.) * smoothstep(0., .5, r), rings = pow(.5 + .5 * sin(r * 26. - time * 13.), 6.);
            vec3 c = mix(second, color, smoothstep(-.6, .7, m.y * .6 + sin(m.x * 2. + time * .2) * .5)) * (veil * .5 + bars * .22) * calm;
            c += mix(color, vec3(1.), .2) * (rays * .8 + rings * .5) * burst;
            float row = floor(q.y * 3.), run = (mod(row, 2.) * 2. - 1.) * time * .035; vec4 l = texture2D(letters, vec2(fract(q.x + run), q.y)); c = mix(c * (1. - .5 * min(show, 1.)), mix(color, vec3(1.), .25) * 1.7, l.a * show);
            vec2 f = fract(p * cells) - .5; float near = smoothstep(.9, .25, max(fwidth(p.x * cells.x), fwidth(p.y * cells.y))), dot1 = smoothstep(.5, .28, length(f)) * 1.7;
            c *= mix(1., dot1, near * dots) * smoothstep(.0, .08, p.y) * power;
            gl_FragColor = vec4(c + .002, 1.);
          }`})),this.mesh.position.set(0,H+4.7,4.2);let n=new Ie({color:"#090a0d",metalness:.7,roughness:.5});this.frame=new Wt(new ln(15.15,15.15,8.9,64,1,!0,Math.PI-t/2-.02,t+.04),n),n.side=Ae,this.frame.position.copy(this.mesh.position),this.group=new et().add(this.frame,this.mesh),this.canvas=Object.assign(document.createElement("canvas"),{width:1200,height:496}),this.texture=new Ui(this.canvas),this.texture.colorSpace=Je,this.texture.minFilter=De,this.texture.generateMipmaps=!1,this.uniforms.letters.value=this.texture}};function ei(i,t,e,{rows:n=3,outline:s=!0}={}){let{canvas:r,texture:o}=i,a=r.getContext("2d");a.clearRect(0,0,r.width,r.height);let l=r.height/n;a.font=`900 ${l*1.12}px "Big Show", "Arial Black", sans-serif`,a.textBaseline="alphabetic";let c=`${t.toLocaleUpperCase()}  `,h=a.measureText(c).width;for(let p=0;p<n;p+=1){let f=l*(p+.89);for(let u=-h*(p%2?.5:.15);u<r.width;u+=h){let d=(Math.round(u/h)+p)%2===0;a.lineWidth=l*.022,a.strokeStyle=a.fillStyle=e,d||!s?a.fillText(c,u,f):a.strokeText(c,u,f)}}o.needsUpdate=!0}var Bl=class{constructor(){let t=new Ve,e=[];for(let r of[-1,1])for(let o=0;o<9;o+=1)e.push([r*(6.6+o*1.05),-8.2+o*.95+o%2*.35,4.2+o%3*.9,r,o]);let n=new ln(.045,.045,1,10,1).translate(0,.5,0);this.uniforms={color:{value:new wt("#ffb52e")},second:{value:new wt("#5b2bff")},power:{value:1},time:{value:0},chase:{value:.3},kick:{value:0}},this.mesh=new Di(n,new me({uniforms:this.uniforms,vertexShader:"attribute float index; varying float vI; varying vec2 v; varying vec3 n; void main() { vI = index; v = uv; n = normalMatrix * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`
          varying float vI; varying vec2 v; varying vec3 n; uniform vec3 color, second; uniform float power, time, chase, kick;
          void main() {
            float run = pow(.5 + .5 * sin(time * 1.7 - abs(vI - 8.5) * .55 + v.y * 2.2), 3.), lit = mix(.55, run * 1.6, chase) + kick * smoothstep(kick * 1.4, kick * 1.4 - .5, v.y);
            vec3 c = mix(color, second, clamp(abs(vI - 8.5) / 9. + (v.y - .5) * .4, 0., 1.));
            gl_FragColor = vec4(mix(c, vec3(1.), .25) * lit * power * 3.2 * smoothstep(0., .02, v.y) * smoothstep(1., .98, v.y), 1.);
          }`}),e.length);let s=new Float32Array(e.length);e.forEach(([r,o,a,l,c],h)=>{t.position.set(r,H+.05,o),t.scale.set(1,a,1),t.rotation.y=0,t.updateMatrix(),this.mesh.setMatrixAt(h,t.matrix),s[h]=l<0?8-c:9+c}),n.setAttribute("index",new gn(s,1)),this.mesh.frustumCulled=!1}},ho=(i,t,e,n)=>i.push([new U(...t),new U(...e),n]);function b_(i,t){let e=new Di(new ln(1,1,1,6,1),t,i.length),n=new U(0,1,0),s=new de;return i.forEach(([r,o,a],l)=>{let c=o.clone().sub(r),h=c.length();s.compose(r.clone().add(o).multiplyScalar(.5),new mn().setFromUnitVectors(n,c.normalize()),new U(a,h,a)),e.setMatrixAt(l,s)}),e.frustumCulled=!1,e}var tp=i=>new me({uniforms:i,transparent:!0,depthWrite:!1,blending:hn,side:Ae,vertexShader:`
            uniform float reach, wide; centroid varying vec3 vN, vS; centroid varying float along; centroid varying vec3 vP;
            void main() {
              along = -position.z; vec3 p = vec3(position.xy * (.1 / max(wide * reach, .01) * (1. - along) + along) * wide * reach, -along * reach);
              if (along < .001) p.xy = normalize(position.xy + 1e-6) * 0.;
              vec4 at = modelViewMatrix * vec4(p, 1.); vP = (modelMatrix * vec4(p, 1.)).xyz;
              vN = normalize(normalMatrix * vec3(normalize(position.xy + vec2(1e-5, 2e-5)), wide)); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at;
            }`,fragmentShader:`
            uniform vec3 color; uniform float power, time, haze, seed, reach, soft1; centroid varying vec3 vN, vS, vP; centroid varying float along; ${Hi}
            void main() {
              float at = clamp(along, 0., 1.), face = abs(dot(vN / max(length(vN), 1e-3), normalize(vS))), soft = pow(max(face, 1e-3), soft1) * smoothstep(0., .35, face);
              float smoke = .45 + .9 * cloud(vec2(vP.x * .55 + vP.z * .3 + seed, vP.y * .5 - time * .22) + time * .05);
              float a = soft * (1.7 / (1. + at * reach * .42)) * smoothstep(1., .55, at) * smoke * haze; if (!(a >= 0. && a < 60.)) a = 0.;
              gl_FragColor = vec4(clamp(mix(color, vec3(1.), .22 * exp(-at * 7.)) * a * power, vec3(0.), vec3(40.)), 1.);
            }`}),zl=class{constructor(t=14){this.group=new et;let e=[],n=(c,h,p,f,u)=>{let d=(v,g,m)=>{let _=v/f*Math.PI*2;return[(c+m)*Math.cos(_),h+g,p+(c+m)*Math.sin(_)]};for(let v=0;v<f;v+=1){for(let[g,m]of[[0,0],[0,u],[u,u/2]])ho(e,d(v,g,m),d(v+1,g,m),.028);ho(e,d(v,0,0),d(v+.5,u,u/2),.014),ho(e,d(v+.5,u,u/2),d(v+1,0,0),.014),ho(e,d(v,0,u),d(v+.5,u,u/2),.014),ho(e,d(v+.5,u,u/2),d(v+1,0,u),.014)}};n(5.4,5.1,-2.4,36,.36),n(9.6,6.6,-1.5,48,.42),this.metal=new Ie({color:"#70757f",metalness:.9,roughness:.42}),this.group.add(b_(e,this.metal)),this.heads=[];let s=new Ie({color:"#0b0c10",metalness:.5,roughness:.45}),r=new ln(.15,.12,.4,18).rotateX(-Math.PI/2),o=new vn(.42,.1,.12),a=new ln(.13,.13,.02,24).rotateX(-Math.PI/2),l=new Nr(1,1,40,1,!0).translate(0,-.5,0).rotateX(Math.PI/2);this.shared={time:{value:0},haze:{value:1}};for(let c=0;c<t;c+=1){let h=c>=t-6,p=c<t-6,f=new U;if(p){let _=c/(t-7),b=Math.PI*(1.06+.88*_);f.set(5.55*Math.cos(b),4.95,-2.4+5.55*Math.sin(b)*.96)}else{let _=c-(t-6);f.set([-8.4,-6.9,-5.6,5.6,6.9,8.4][_],H+.2,[-5.4,-6.7,-7.6,-7.6,-6.7,-5.4][_])}let u=new et;u.position.copy(f);let d={color:{value:new wt("#fff")},power:{value:1},reach:{value:16},wide:{value:.06},seed:{value:c*7.7},soft1:{value:2.4},...this.shared},v=new Wt(l,tp(d));v.frustumCulled=!1,v.renderOrder=5;let g=new Wt(a,new me({uniforms:d,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .5) * power * 9., 1.); }"}));g.position.z=-.21;let m=new et().add(new Wt(r,s),g,v);u.add(new Wt(o,s),m),this.group.add(u),this.heads.push({head:u,tilt:m,beam:v,uniforms:d,low:h,place:f,share:p?c/(t-7):(c-(t-6))/5})}this.spot={color:{value:new wt("#fff1d6")},power:{value:0},reach:{value:9},wide:{value:.055},seed:{value:3},soft1:{value:4.5},...this.shared},this.follow=new Wt(l,tp(this.spot)),this.follow.frustumCulled=!1,this.follow.renderOrder=6,this.group.add(this.follow),this.at=new U}aim(t,e,n,s){t.tilt.lookAt(this.at.set(2*t.place.x-e,2*t.place.y-n,2*t.place.z-s))}},su=8,uo=[128,192];function M_(){let i=document.createElement("canvas");i.width=uo[0]*su,i.height=uo[1];let t=i.getContext("2d"),e=Hl(5),n=[],s=(f,u)=>{t.lineWidth=u,t.lineCap=t.lineJoin="round",t.beginPath(),f.forEach(([d,v],g)=>g?t.lineTo(d,v):t.moveTo(d,v)),t.stroke()};for(let f=0;f<su;f+=1){t.save(),t.translate(uo[0]*(f+.5),0),t.fillStyle=t.strokeStyle="#fff";let u=25+e()*6;t.beginPath(),t.ellipse(0,74,13.5,17,0,0,7),t.fill(),f%3===1&&(t.beginPath(),t.ellipse(0,70,18,19,0,Math.PI,0),t.fill(),t.fillRect(-17,68,6,26),t.fillRect(11,68,6,26)),t.fillRect(-6,84,12,16),t.beginPath(),t.moveTo(-u,192),t.lineTo(-u,116),t.quadraticCurveTo(-u,98,-8,95),t.lineTo(8,95),t.quadraticCurveTo(u,98,u,116),t.lineTo(u,192),t.fill();let d=11;if(f===4)for(let v of[-1,1])s([[v*(u-5),108],[v*(u+12),76],[v*(u+4),34]],d);if(f===5&&(s([[u-5,108],[u+14,72],[u+6,30]],d),t.beginPath(),t.arc(u+6,26,8,0,7),t.fill()),f===6)for(let v of[-1,1])s([[v*(u-5),108],[v*(u+16),70],[v*9,38]],d);if(f===7){for(let v of[-1,1])s([[v*(u-5),108],[v*(u+8),72],[v*26,40]],d);t.fillRect(-42,6,84,38),n.push(f)}t.restore()}let r=t.getImageData(0,0,i.width,i.height),o=document.createElement("canvas");Object.assign(o,{width:i.width,height:i.height});let a=o.getContext("2d");a.filter="blur(3px)",a.drawImage(i,0,5);let l=a.getImageData(0,0,i.width,i.height).data;a.clearRect(0,0,o.width,o.height),a.filter="none",a.fillStyle="#fff";for(let f of n)a.fillRect(uo[0]*(f+.5)-40,8,80,34);a.globalCompositeOperation="destination-out",a.font='900 41px "Big Show", "Arial Black", sans-serif',a.textAlign="center";for(let f of n)a.fillText("180",uo[0]*(f+.5),39);let c=a.getImageData(0,0,i.width,i.height).data,{data:h}=r;for(let f=0;f<h.length;f+=4){let u=h[f+3];h[f+1]=Math.max(0,255-l[f+3]*1.05),h[f]=u,h[f+2]=c[f+3]}t.putImageData(r,0,0);let p=new Ui(i);return p.minFilter=De,p.generateMipmaps=!1,p}var Gl=class{constructor(t=2400){let e=Hl(11),n=new os,s=new Ye(.72,1.08).translate(0,.54,0);n.index=s.index;for(let p of["position","uv"])n.setAttribute(p,s.attributes[p]);let r=new Float32Array(t*4),o=new Float32Array(t*4),a=0,l=Math.round(t*.42);for(;a<l;){let p=Math.floor(Math.pow(e(),.8)*22),f=7.4+p*.62,u=(e()*2-1)*(7+p*.62);r.set([u,H-1.05+p*.03,f+e()*.2,0],a*4),a+=1}for(;a<t;){let p=Math.floor(e()*13),f=e()<.5?-1:1,u=.5+e()*1.75,d=14.5+p*.72;r.set([f*d*Math.sin(u),H-.6+p*.44,3-d*Math.cos(u)*1.05,1],a*4),a+=1}for(let p=0;p<t;p+=1)o.set([e(),e(),e(),e()],p*4);let c=Array.from({length:t},(p,f)=>f).sort((p,f)=>r[p*4+2]-r[f*4+2]),h=new Float32Array(t*4);c.forEach((p,f)=>h.set(r.subarray(p*4,p*4+4),f*4)),n.setAttribute("place",new gn(h,4)),n.setAttribute("kind",new gn(o,4)),n.instanceCount=t,this.uniforms={map:{value:M_()},time:{value:0},wild:{value:0},phones:{value:.12},color:{value:new wt("#ffb52e")},second:{value:new wt("#5b2bff")},power:{value:.6},flash:{value:0},over:{value:0},stage:{value:new U(0,.6,-1)}},this.mesh=new Wt(n,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:Ae,vertexShader:`
          attribute vec4 place, kind; uniform float time, wild, over; varying vec2 v; varying vec4 vKind; varying float vFar, vFace; varying vec2 vQ; uniform vec3 stage;
          void main() {
            vKind = kind; float up = step(1. - wild * 1.05, kind.y), pose = floor(kind.x * 4.) + up * 4.; if (pose > 6.5 && (kind.w < .7 || place.w < .5)) pose = 4. + floor(kind.w * 2.99);
            float beat = time * (1.7 + kind.z * .9) + kind.w * 6.28, jump = abs(sin(beat * 1.6)) * wild * (.12 + .26 * kind.z) + sin(beat * .35) * .012;
            v = vec2((pose + uv.x) / ${su}., uv.y); vQ = uv;
            float lean = sin(beat * .5) * (.03 + .1 * wild); float size = .88 + kind.w * .24;
            vec3 base = place.xyz + vec3(0., jump, 0.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
            vec3 p = base + right * (position.x * size + lean * position.y) + vec3(0., position.y * size, 0.);
            vec4 at = viewMatrix * vec4(p, 1.); vFar = -at.z; vec3 to = normalize(stage - place.xyz), see = normalize(cameraPosition - place.xyz); vFace = dot(to, see) * .5 + .5;
            gl_Position = projectionMatrix * at; if (over > .5 && place.w < .5) gl_Position.z = -.98 * gl_Position.w;
          }`,fragmentShader:`
          uniform sampler2D map; uniform vec3 color, second; uniform float power, phones, time, flash; varying vec2 v, vQ; varying vec4 vKind; varying float vFar, vFace;
          void main() {
            vec4 t = texture2D(map, v); float a = smoothstep(.35, .65, t.r);
            vec3 light = mix(color, second, vKind.z * .8), cloth = .35 + .9 * vec3(vKind.x, vKind.y, vKind.w);
            float rim = mix(pow(t.g, 3.) * .5, t.g * .3, vFace); vec3 c = mix(light, light * cloth, vFace) * (.004 + rim + vFace * vFace * .17) * power * (.25 + .75 * vQ.y * vQ.y); c += vec3(.9, .92, 1.) * t.b * vFace * vFace * .5 * power;
            // Who looks at us from the other side of the stage holds a light now and then.
            float glow = step(1. - phones, vKind.w) * step(.2, vFace), spot = length((vQ - vec2(.62, .45)) * vec2(.72, 1.08) / .72);
            float blink = .75 + .25 * sin(time * (1. + vKind.x) + vKind.y * 40.); float shot = step(.985, fract(sin(floor(time * 9. + vKind.x * 40.) * 91.7 + vKind.y * 517.) * 437.5)) * flash;
            float light1 = (smoothstep(.055, .03, spot)) * (glow * blink * 3.5 + shot * 26.); c += vec3(.86, .93, 1.) * light1; a = max(a, step(.01, light1));
            // Below the belt they melt into the dark of the hall, and nobody stands in front of the lens.
            a *= smoothstep(.02, .42, vQ.y) * smoothstep(1.6, 5.2, vFar);
            if (a < .02) discard; gl_FragColor = vec4(c, a);
          }`})),this.mesh.frustumCulled=!1}},Vl=class{constructor(){this.uniforms={color:{value:new wt("#ffb52e")},second:{value:new wt("#5b2bff")},power:{value:.4},time:{value:0}};let t=new Oe,[e,n,s,r]=[[],[],[],[]];[[-9,34,12,1.6],[-5.5,30,6,-.4],[-3.4,26,3.4,-1.1]].forEach(([o,a,l,c],h)=>{e.push(-a/2,c-l/2,o,a/2,c-l/2,o,a/2,c+l/2,o,-a/2,c+l/2,o),n.push(0,0,1,0,1,1,0,1),r.push(h,h,h,h),s.push(h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3)}),t.setAttribute("position",new se(e,3)),t.setAttribute("uv",new se(n,2)),t.setAttribute("depth",new se(r,1)),t.setIndex(s),this.mesh=new Wt(t,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"attribute float depth; varying vec2 v; varying float vD; void main() { v = uv; vD = depth; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; varying float vD; uniform vec3 color, second; uniform float power, time; ${Hi}
          void main() {
            float s = cloud(vec2(v.x * (6. - vD) + time * (.03 + .02 * vD) + vD * 9., v.y * 2.6 - time * .02)), edge = smoothstep(0., .22, v.x) * smoothstep(1., .78, v.x) * smoothstep(0., .4, v.y) * smoothstep(1., .45, v.y);
            gl_FragColor = vec4(mix(second, color, clamp(v.y * .9 + (s - .5), 0., 1.)) * s * s * edge * power * .16, 1.);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}};var sr=(i,t)=>i.room??{width:t.clientWidth,height:t.clientHeight};function Wl(i,t,e=2,n=null){let s=i/t,r=n==="table"||n==="card"&&e>3?.72:1.12;if(s>=r){let u=t<330,d=u?3.1:t<520?3.4:3.72,v=d*s,g=u?2.86:3.5,m=n==="card"?1.15:n==="table"?t<316?1.05:.56+e*.12:0,_=Math.min(.46,Math.max(n==="table"&&t<316?.35:.3,.94-m*.86/s)),b=Math.min(1,v*_/g),y=u?.08:.17,S=-v/2+y+g*b/2,M=S+g*b/2+(u?.08:.2),x=v/2-y*1.3,[w,A]=[d/2-y,-d/2+(u?.08:.36)];return{high:d,tall:!1,blocks:n==="table"&&(w-A)/d*t<316?2:1,board:{x:S,y:u?0:.08,scale:b},panel:{x:(M+x)/2,y:(w+A)/2,w:x-M,h:w-A,z:-.3,turn:-.045}}}let o=3.62,a=o/s,l=(e>4?.36:e>2?.42:.48)*(n==="table"?.8:1),c=e>4?3.1:e>2?2.8:2.45,h=Math.min(s>.62?Math.max(l,1-(c+.16)/a):l,3.35/a),p=Math.min(1,a*h/3.3),f=a/2-a*h;return{high:a,tall:!0,blocks:n==="table"&&(f+a/2-.18)/a*t<316?2:1,board:{x:0,y:a/2-a*h/2,scale:p},panel:{x:0,y:(f-a/2+.08)/2+.04,w:o-.24,h:f+a/2-.18,z:-.2,turn:0}}}var ni=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],xe={bull:6.35/170,outer:15.9/170,treble:[99/170,107/170],double:[162/170,1],edge:225/170};function rr(i){if(!i||i==="BULL")return[0,0];if(i==="25")return[0,.065];if(i==="MISS")return[.86,-.86];let t=ni.indexOf(Number(i.slice(1)))*Math.PI/10,e={D:.976,T:.606,S:.79}[i[0]];return[e*Math.sin(t),e*Math.cos(t)]}var or=(i,t)=>i.x===null||i.x===void 0?rr(i.bed).map((e,n)=>e+((t*37+n*17)%9-4)*.004):[i.x,i.y],S_="#7b808c",Xl=({game:i})=>i.mode==="bull_off"&&i.dart?i.dart-1:-1,ql=({game:i},t,e)=>i.mode==="bull_off"&&t.dead?S_:e;function ep(i,t,e){let n=Math.hypot(t,e),s=i.filter(r=>r!=="MISS"&&r!=="25").map(r=>{if(r==="BULL")return Math.max(0,n-xe.bull);let o=ni.indexOf(Number(r.slice(1)))*Math.PI/10,a=Math.abs((Math.atan2(t,e)-o+Math.PI*3)%(Math.PI*2)-Math.PI),l=a>Math.PI/20?n*Math.sin(Math.min(Math.PI/2,a-Math.PI/20)):0,[c,h]={D:xe.double,T:xe.treble,S:[xe.outer,xe.double[0]]}[r[0]];return Math.hypot(l,Math.max(0,c-n,n-h))});return s.length?Math.min(...s)*170:null}var Yl=({board:i,room:t})=>["stopped","problem","offline","calibrating"].includes(i?.status)&&!i.byHand&&!t?.keypad;function ds(i){let{game:t,match:e}=i;if(Yl(i))return null;let n=e?.stakes?.decides??e?.stakes??null;if(!n)return null;let s=(e.stakesBeds??e.stakes.beds??[]).filter(r=>r!=="MISS");return{decides:n,beds:s.length?s:t.aim??[]}}var $l=i=>Yl(i)?[]:ds(i)?.beds??i.game.aim??[];var Zl=Math.PI/10,fo=120,w_=`
  varying vec2 vFace; uniform sampler2D uBeds; uniform float uDark, uTime;
  float fHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float fNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fHash(i), fHash(i + vec2(1., 0.)), f.x), mix(fHash(i + vec2(0., 1.)), fHash(i + vec2(1., 1.)), f.x), f.y); }
  const float WIRE = .0046;
  // How far the nearest wire is, and in which direction it lies.
  vec3 wire(vec2 p) {
    float r = length(p); vec2 out1 = p / max(r, 1e-4); float d = 9.; vec2 way = out1;
    float list[6]; list[0] = ${xe.bull}; list[1] = ${xe.outer}; list[2] = ${xe.treble[0]}; list[3] = ${xe.treble[1]}; list[4] = ${xe.double[0]}; list[5] = 1.;
    for (int n = 0; n < 6; n += 1) { float e = r - list[n]; if (abs(e) < abs(d)) { d = e; way = out1; } }
    if (r > ${xe.outer} && r < 1.02) { float a = atan(p.x, p.y) / ${Zl} , e = fract(a) - .5; float side = sin(e * ${Zl}) * r; if (abs(side) < abs(d)) { d = side; way = vec2(out1.y, -out1.x); } }
    return vec3(d, way);
  }`,A_=`
  float fR = length(vFace), fA = atan(vFace.x, vFace.y) / ${Zl};
  int fBed = int(mod(floor(fA + .5) + 20., 20.)); bool fOdd = (fBed & 1) == 1;
  float fPix = max(fwidth(vFace.x), fwidth(vFace.y));
  vec3 fFace = fOdd ? vec3(.78, .66, .46) : vec3(.0065, .0065, .0075); int fRing = 0; float fPart = 0.;
  if (fR > ${xe.double[0]}) { fFace = fOdd ? vec3(.0, .235, .085) : vec3(.56, .012, .03); fRing = 3; }
  else if (fR > ${xe.treble[1]}) fRing = 2;
  else if (fR > ${xe.treble[0]}) { fFace = fOdd ? vec3(.0, .235, .085) : vec3(.56, .012, .03); fRing = 1; }
  if (fR < ${xe.outer}) { fFace = vec3(.0, .235, .085); fRing = 4; fBed = 0; }
  if (fR < ${xe.bull}) { fFace = vec3(.56, .012, .03); fRing = 4; fBed = 1; }
  bool fOut = fR > 1.; if (fOut) { fFace = vec3(.0035, .0037, .0045); }
  // Sisal: the ends of the fibres, light and dark, close together.
  float fNear = 1. - smoothstep(.0012, .006, fPix), fFar = 1. - smoothstep(.006, .03, fPix);
  float fine = fNoise(vFace * 520.) * .6 + fNoise(vFace * 260. + 7.) * .4, broad = fNoise(vFace * 46.) * .5 + fNoise(vFace * 15. + 3.) * .5;
  if (!fOut) fFace *= mix(1., .55 + fine * .9, fNear) * (.84 + broad * .32);
  vec3 fWire = wire(vFace); float fIs = (1. - smoothstep(WIRE - fPix, WIRE + fPix, abs(fWire.x))) * min(1., WIRE * 2.6 / fPix);
  float fShade = 1. - smoothstep(.001, .013, abs(wire(vFace + vec2(-.003, .0085)).x)); fFace *= 1. - .55 * fShade * (fOut ? 0. : 1.);
  vec4 fHot = texelFetch(uBeds, ivec2(fBed, fRing), 0);
  if (fOut) fHot = vec4(0.);
  float fEdge = exp(-max(abs(fWire.x) - WIRE, 0.) * 26.), fLit = .5 + 1.5 * fEdge;
  fFace *= mix(uDark, 1., fHot.a);
  diffuseColor.rgb = mix(fFace, vec3(.72, .74, .78) * mix(max(uDark, .3), 1., .5), fIs);`,Jl=class{constructor(t){let e=this.group=new et;this.beds=new di(new Float32Array(400),20,5,un,Ke),this.beds.minFilter=this.beds.magFilter=Pe;let n=this.shared={uBeds:{value:this.beds},uDark:{value:1},uTime:{value:0}},s=new Ie({roughness:.86,metalness:0});s.onBeforeCompile=_=>{Object.assign(_.uniforms,n),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFace = position.xy;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
${w_}`).replace("#include <map_fragment>",A_).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(fOut ? .5 : .9, .24, fIs);").replace("#include <metalnessmap_fragment>","float metalnessFactor = fIs;").replace("#include <normal_fragment_maps>",`vec2 fTilt = fWire.yz * clamp(fWire.x / WIRE, -1., 1.) * fIs * .8 + (vec2(fNoise(vFace * 300.), fNoise(vFace * 300. + 40.)) - .5) * .8 * fNear * (1. - fIs) * (fOut ? .25 : 1.);
           normal = normalize(normal + (viewMatrix * modelMatrixOut * vec4(fTilt, 0., 0.)).xyz);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fHot.rgb * fLit * (1. - fIs * .7) * (.75 + .25 * fine);"),_.fragmentShader=_.fragmentShader.replace("varying vec2 vFace;","varying vec2 vFace; uniform mat4 modelMatrixOut;"),_.uniforms.modelMatrixOut={value:o.matrixWorld}};let r=new ln(xe.edge,xe.edge,.001,128,1).rotateX(Math.PI/2),o=new Wt(r,s);o.receiveShadow=!0,e.add(o);let a=new Ie({color:"#0a0b0e",roughness:.55,metalness:.1}),l=new Wt(new mi([[1.3,.001],[1.335,.004],[1.35,-.02],[1.35,-.2],[1.3,-.23]].map(([_,b])=>new it(_,b)),128).rotateX(Math.PI/2),a);l.receiveShadow=!0,e.add(l);let c=new Ie({color:"#eef1f6",metalness:.55,roughness:.3,emissive:"#ffffff",emissiveIntensity:.16});this.metal=c,ni.forEach((_,b)=>{let y=String(_),{signs:S,width:M}=t.line(y,.02),x=new et;for(let{sign:C,x:R}of S){let L=new Wt(t.body(C,{deep:.1,edge:.018,steps:2}),c);L.position.set(R-M/2,-.5,0),L.castShadow=!0,x.add(L)}let w=b*Zl,A=Math.cos(w)<-.2;x.scale.setScalar(.155),x.position.set(1.165*Math.sin(w),1.165*Math.cos(w),.018),x.rotation.z=A?Math.PI-w:-w,e.add(x)});let h=new Wt(new mi([[0,-.34],[1.7,-.34],[1.74,-.31],[1.74,-.26],[1.7,-.235],[1.42,-.235],[1.34,-.2]].reverse().map(([_,b])=>new it(_,b)),96).rotateX(Math.PI/2),new Ie({color:"#15171d",metalness:.85,roughness:.38,side:Ae}));e.add(h),this.light=new me({uniforms:{color:{value:new wt("#ffb52e")},power:{value:5}},vertexShader:"varying vec3 n; void main() { n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 n; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .35) * power * (.35 + .65 * max(normalize(n).z, 0.)), 1.); }"});let p=new Wt(new ss(1.415,.017,10,160),this.light);p.position.z=-.17,e.add(p),this.crown=new me({uniforms:{color:{value:new wt("#ffb52e")},power:{value:1},time:{value:0},hit:{value:[0,9,0,0]},fill:{value:.25}},vertexShader:`
        attribute float index; varying float lit; varying float along; uniform float time, fill; uniform vec4 hit;
        void main() {
          float a = index / ${fo}. * 6.2831853; along = position.y;
          float idle = .5 + .5 * sin(a * 3. + time * 1.3) * sin(a * 5. - time * .8);
          float d = abs(mod(a - hit.x + 3.14159265, 6.2831853) - 3.14159265), wave = exp(-pow((d - hit.y * 5.) * 2.2, 2.)) * exp(-hit.y * 1.4) * hit.z;
          lit = clamp(fill * (.35 + .65 * idle) + wave * 1.3 + hit.w, 0., 1.4);
          vec3 p = position; p.y = 1.475 + position.y * (.035 + .2 * lit);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.);
        }`,fragmentShader:"varying float lit, along; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), clamp(lit - .7, 0., .6)) * power * (.1 + lit * 3.4) , 1.); }"});let f=new vn(.02,1,.012).translate(0,.5,0),u=new Di(f,this.crown,fo),d=new Ve,v=new Float32Array(fo);for(let _=0;_<fo;_+=1)v[_]=_,d.rotation.z=-_/fo*Math.PI*2,d.position.z=-.225,d.updateMatrix(),u.setMatrixAt(_,d.matrix);f.setAttribute("index",new gn(v,1)),u.frustumCulled=!1,e.add(u),this.front=o,this.whole={of:e,round:1.62},this.mark=new Wt(new Ye(1.5,1.5),new me({uniforms:{color:{value:new wt("#ffb52e")},power:{value:1},time:{value:0}},transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color; uniform float power, time;
          void main() {
            float r = length(v), w = fwidth(r), a = atan(v.y, v.x), c = 0.;
            float t = fract(time / 1.1), near = mix(.62, .15, 1. - pow(1. - t, 3.));
            c += (1. - smoothstep(.006, .006 + w * 1.5, abs(r - near))) * smoothstep(0., .25, t) * (1. - smoothstep(.75, 1., t)) * 2.;
            float cuts = step(.12, abs(fract(a / 1.5707963 + time * .06) - .5)); c += (1. - smoothstep(.009, .009 + w * 1.5, abs(r - .15))) * cuts * 3.;
            c += exp(-r * 9.) * .5 * (.6 + .4 * sin(time * 5.7));
            gl_FragColor = vec4(mix(color, vec3(1.), .4) * c * power, 1.);
          }`})),this.mark.visible=!1,this.mark.renderOrder=3,e.add(this.mark);let g=(_,b,y,S)=>{let M=new Wt(new Hr(_,b,64),new Hs({transparent:!0,depthWrite:!1,...S}));return M.position.z=y,M},m=g(.112,.142,.002,{});this.first=new et,this.first.color=m.material.color,this.first.add(g(.098,.156,.001,{color:"#000000"}),m),m.renderOrder=1,this.first.position.z=.012,this.first.visible=!1,e.add(this.first)}glow(t){let{data:e}=this.beds.image;e.fill(0);for(let[n,s]of Object.entries(t)){let r=n==="BULL"?81:n==="25"?80:n==="MISS"?-1:ni.indexOf(Number(n.slice(1)))+20*{S:2,D:3,T:1}[n[0]];r<0||(e.set(s,r*4),n[0]==="S"&&e.set(s,(r-40)*4))}this.beds.needsUpdate=!0}},ru=(i,t=28)=>new mi(i.map(([e,n])=>new it(e,n)),t).rotateX(Math.PI/2),po=null;function T_(){if(po)return po;let i=new pi;i.moveTo(.004,.63),i.bezierCurveTo(.03,.63,.05,.645,.085,.69),i.bezierCurveTo(.125,.74,.137,.78,.135,.83),i.bezierCurveTo(.133,.88,.12,.905,.095,.905),i.bezierCurveTo(.06,.905,.03,.885,.004,.865);let t=new Wr(i,10).rotateX(Math.PI/2);return po={point:ru([[0,0],[.0045,.02],[.0068,.05],[.0068,.2]]),barrel:ru([[.0068,.19],[.0125,.196],[.0185,.22],[.0205,.25],[.0215,.33],[.0205,.41],[.0165,.455],[.0125,.468],[.0085,.47]]),shaft:ru([[.0085,.468],[.0115,.476],[.0095,.5],[.0085,.64],[.011,.65],[.0085,.7],[.004,.86],[0,.87]]),flight:t,steel:new Ie({color:"#dfe4ea",metalness:1,roughness:.18}),tungsten:new Ie({color:"#9aa0ab",metalness:1,roughness:.3})},po.tungsten.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAlong = position.z;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <color_fragment>","float cut = smoothstep(.235, .25, vAlong) * (1. - smoothstep(.41, .425, vAlong)), ring = .5 + .5 * cos(vAlong * 640.); diffuseColor.rgb *= 1. - .62 * cut * ring;").replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + .2 * cut;")},po}var Kl=class{constructor(t){let{point:e,barrel:n,shaft:s,flight:r,steel:o,tungsten:a}=T_(),l=this.group=new et,c=this.body=new et;l.add(c),this.color=new wt(t),this.paint=new Ie({color:t,roughness:.42,metalness:.1,emissive:t,emissiveIntensity:.2,side:Ae}),this.paint.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWing;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWing = position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWing;`).replace("#include <color_fragment>","float far = vWing.x, at = vWing.z - far * .55; float stripe = smoothstep(.748, .752, at) * (1. - smoothstep(.772, .776, at)); diffuseColor.rgb = mix(diffuseColor.rgb * (.55 + 3.2 * far), vec3(.9), stripe * .85);")};let h=new Ie({color:"#101116",roughness:.4});c.add(new Wt(e,o),new Wt(n,a),new Wt(s,h));for(let f=0;f<4;f+=1){let u=new Wt(r,this.paint);u.rotation.z=f*Math.PI/2+Math.PI/4,c.add(u)}for(let f of c.children)f.castShadow=!0,f.receiveShadow=!0;this.trail=new Wt(new Ye(1,1).translate(0,.5,0),new me({uniforms:{color:{value:this.color},power:{value:0}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; void main() { float a = pow(clamp(1. - v.y, 0., 1.), 2.2) * pow(clamp(1. - abs(v.x * 2. - 1.), 0., 1.), 1.6); gl_FragColor = vec4(mix(color, vec3(1.), .35 * a) * a * power, 1.); }",blending:hn,depthWrite:!1,transparent:!0,side:Ae})),this.trail.rotation.x=Math.PI/2,this.trail.position.z=.7,this.trail.scale.set(.2,3.2,1);let p=this.trail.clone();p.rotation.set(Math.PI/2,Math.PI/2,0),this.trails=[this.trail,p],c.add(...this.trails)}tint(t){this.color.set(t),this.paint.color.set(t),this.paint.emissive.set(t)}fly({x:t,y:e,z:n=0,part:s=1,after:r=9,from:o=[t*.25+.4,e*.25-1.1,9],lean:a=.15,side:l=0,deep:c=.055}){let h=Math.min(1,s),p=Math.sin(h*Math.PI)*.05*(o[2]-n);this.group.position.set(o[0]+(t-o[0])*h,o[1]+(e-o[1])*h+p,o[2]+(n-c-o[2])*h);let f=h<1?0:Math.exp(-r*6.5)*Math.sin(r*62)*.13,u=-Math.atan2(e-o[1]+Math.cos(h*Math.PI)*.05*Math.PI*(o[2]-n),o[2]-n),d=h<1?0:Math.min(1,r*9);this.group.rotation.set(u*(1-d)-a*d+f,l*d+Math.atan2(o[0]-t,o[2]-n)*(1-d),0,"YXZ"),this.body.rotation.z=h*7;let v=h<1?1.6*Math.min(1,h*3):Math.max(0,1.6-r*9);for(let g of this.trails)g.visible=v>0,g.material.uniforms.power.value=v}};var ou={value:5e-4};function ec(i,t,e,n=1){let s=new os,r=new Ye(t,e,1,n);s.index=r.index;for(let o of["position","uv"])s.setAttribute(o,r.attributes[o]);return s.instanceCount=i,s}var mo=(i,t,e)=>{let n=Hl(e);return new gn(Float32Array.from({length:i*t},n),t)},go=class{constructor(t=1600){let e=ec(t,.075,.115);e.setAttribute("a",mo(t,4,3)),e.setAttribute("b",mo(t,4,4)),this.count=t,this.uniforms={time:{value:-1},power:{value:1},mode:{value:0},colors:{value:[new wt("#ffb52e"),new wt("#ffffff"),new wt("#4b2bff"),new wt("#ff3d81")]},light:{value:1},spread:{value:1}},this.mesh=new Wt(e,new me({uniforms:this.uniforms,side:Ae,vertexShader:`
          attribute vec4 a, b; uniform float time, mode, spread; uniform vec3 colors[4]; varying vec3 vC; varying float vFlash, vOn;
          mat3 turn(vec3 axis, float t) { float s = sin(t), c = cos(t); vec3 u = normalize(axis); return mat3(c) + s * mat3(0., u.z, -u.y, -u.z, 0., u.x, u.y, -u.x, 0.) + (1. - c) * outerProduct(u, u); }
          void main() {
            float t = time - a.w * mix(.35, 5., mode); vOn = step(0., t); t = max(t, 0.);
            float side = a.x < .5 ? -1. : 1.; vec3 p;
            if (mode < .5) {
              vec3 from = vec3(side * (6.2 + b.x), ${H} + .1, -1.5 + b.y * 3.);
              vec3 v = vec3(-side * (3.5 + a.y * 9.) * spread, 10. + a.z * 9., (b.z - .45) * 9.); float k = 1.5;
              p = from + v * (1. - exp(-k * t)) / k; float fall = .55 + b.w * .55; p.y -= fall * (t - (1. - exp(-k * t)) / k);
            } else p = vec3((a.x * 2. - 1.) * 9. * spread, 7.5 - t * (.7 + b.w * .6), -5. + a.y * 11.);
            float sway = t * (1.4 + b.x * 1.6) + b.y * 6.28; p.x += sin(sway) * .22; p.z += cos(sway * .8) * .22;
            float low = ${H} + .012 + b.z * .01; float down = step(p.y, low); p.y = max(p.y, low);
            mat3 r = turn(vec3(b.x - .5, .35, b.y - .5), t * (3. + b.z * 7.) * (1. - down * .0) + b.w * 6.28);
            if (down > .5) r = turn(vec3(1., 0., 0.), 1.5707963) ;
            vec3 n = r * vec3(0., 0., 1.); vec4 at = viewMatrix * vec4(p + r * (position * (.75 + b.w * .6)), 1.);
            vec3 h = normalize(normalize(vec3(.3, .8, .5)) + normalize(cameraPosition - p)); vFlash = pow(abs(dot(n, h)), 26.) * 7. + .32 + .5 * abs(n.z);
            vC = colors[int(floor(a.z * 3.999))]; gl_Position = vOn > .5 ? projectionMatrix * at : vec4(9., 9., 9., 1.);
          }`,fragmentShader:"uniform float light, power; varying vec3 vC; varying float vFlash; void main() { gl_FragColor = vec4(vC * vFlash * light * power, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0}},vo=class{constructor(t=900,e=8){let n=ec(t,1,1);n.setAttribute("a",mo(t,4,e)),n.setAttribute("b",mo(t,4,e+1)),this.uniforms={time:{value:-1},from:{value:new U},way:{value:new U(0,1,0)},fast:{value:6},wide:{value:1},fall:{value:5.5},life:{value:1.1},fountain:{value:0},long:{value:3},places:{value:[0,0,0,0,0,0].map(()=>new U)},jets:{value:1},power:{value:1},heat:{value:new wt("#ffb347")},size:{value:1},pixel:ou},this.mesh=new Wt(n,new me({uniforms:{...this.uniforms},transparent:!0,depthWrite:!1,blending:hn,side:Ae,vertexShader:`
          attribute vec4 a, b; uniform float time, fast, wide, fall, life, fountain, jets, size, pixel; uniform vec3 from, way, places[6]; uniform float long1; varying float vAge, vAcross, vAlong, vHot, vThin;
          void main() {
            float life1 = life * (.45 + a.w * .75), t = time - b.w * mix(.03, 1., 0.); vec3 start = from;
            if (fountain > .5) { float cycle = life1; float run = time - b.w * life1; if (run < 0.) t = -1.; else t = mod(run, cycle); if (time > long1 && time - t > long1) t = -1.; start = places[int(floor(a.x * jets * .9999))]; }
            vec3 any = vec3(a.x * 2. - 1., a.y * 2. - 1., a.z * 2. - 1.); if (fountain > .5) any = vec3(b.x * 2. - 1., (a.y - .5), b.y * 2. - 1.);
            any = normalize(any + 1e-4) * pow(b.z, .4); vec3 v = (normalize(way + any * wide)) * fast * (.35 + .8 * a.y);
            float k = .9; vec3 p = start + v * (1. - exp(-k * t)) / k; p.y -= .5 * fall * t * t; vec3 now = v * exp(-k * t); now.y -= fall * t;
            float bounce = ${H} + .01; if (p.y < bounce) { p.y = bounce + (bounce - p.y) * .25; now.y *= -.3; }
            vAge = t / life1; vHot = a.z;
            vec4 at = viewMatrix * vec4(p, 1.); vec3 way1 = (viewMatrix * vec4(now, 0.)).xyz; vec2 d = way1.xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0., 1.);
            float along = .012 + length(now) * (.012 + .022 * b.x) * size, across = .0042 * size * (1.3 - vAge * .8) * (.6 + .8 * b.y); float least = pixel * -at.z * .75; vThin = min(1., across / least); across = max(across, least); at.xy += d * position.y * along + vec2(-d.y, d.x) * position.x * across * 2.;
            vAcross = position.x * 2.; vAlong = position.y + .5; gl_Position = (t < 0. || vAge > 1.) ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,fragmentShader:`
          uniform vec3 heat; uniform float power; varying float vAge, vAcross, vAlong, vHot, vThin;
          void main() { float a = (1. - vAcross * vAcross) * smoothstep(0., .5, vAlong) * smoothstep(1., .92, vAlong) * (1. - vAge * vAge); vec3 c = mix(vec3(1., .93, .8), heat, smoothstep(0., .45, vAge)); c = mix(c, heat * vec3(1., .35, .18), smoothstep(.5, 1., vAge)); gl_FragColor = vec4(c * a * vThin * power * (5. + 26. * vHot * vHot * (1. - vAge)), 1.); }`})),this.mesh.material.uniforms.long1=this.uniforms.long,this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}burst(t,e,n,{fast:s=6,wide:r=1,fall:o=5.5,life:a=1.1,way:l=[0,.2,1],heat:c="#ffb347",power:h=1,size:p=1}={}){let f=this.uniforms;return f.fountain.value=0,f.from.value.set(t,e,n),f.way.value.set(...l),Object.assign(f.fast,{value:s}),Object.assign(f.wide,{value:r}),Object.assign(f.fall,{value:o}),Object.assign(f.life,{value:a}),Object.assign(f.power,{value:h}),Object.assign(f.size,{value:p}),f.heat.value.set(c),this}fountain(t,{fast:e=9,long:n=3,heat:s="#ffd9a0",power:r=1,wide:o=.16,fall:a=5,life:l=1.25}={}){let c=this.uniforms;c.fountain.value=1,t.forEach((h,p)=>c.places.value[p].set(...h)),c.jets.value=t.length,c.way.value.set(0,1,0);for(let[h,p]of Object.entries({fast:e,long:n,power:r,wide:o,fall:a,life:l,size:.9}))c[h].value=p;return c.heat.value.set(s),this}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0}},jl=class{constructor(t=6){let e=ec(t,1,1);e.setAttribute("place",new gn(new Float32Array(t*4),4)),this.count=t,this.uniforms={time:{value:-1},power:{value:1},tall:{value:4.2},cold:{value:0},color:{value:new wt("#ff7a18")}},this.mesh=new Wt(e,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,side:Ae,vertexShader:`
          attribute vec4 place; uniform float time, tall; varying vec2 v; varying float vT, vSeed;
          void main() {
            v = uv; vT = time - place.w; vSeed = place.x * 3.7 + place.z; vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
            vec3 p = place.xyz + right * position.x * tall * .62 + vec3(0., (position.y + .5) * tall * 1.15, 0.); gl_Position = vT < 0. || vT > 1.5 ? vec4(9., 9., 9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.);
          }`,fragmentShader:`
          uniform float power, cold; uniform vec3 color; varying vec2 v; varying float vT, vSeed; ${Hi}
          void main() {
            float rise = 1. - exp(-vT * 7.), out1 = smoothstep(.45, 1.35, vT); vec2 p = vec2((v.x - .5) * 2., v.y);
            float curl = cloud(vec2(p.x * 2.2 + vSeed, p.y * 2.6 - vT * 5.5)), fine = cloud(vec2(p.x * 6. - vSeed, p.y * 6. - vT * 9.));
            p.x += (curl - .5) * .75 * p.y; float wide = .11 + .42 * smoothstep(0., .9, p.y) * rise;
            float body = 1. - abs(p.x) / wide; body += (fine - .55) * 1.5 * (.25 + p.y); float top = rise * 1.02 + (curl - .5) * .5;
            float d = smoothstep(.0, .75, body) * smoothstep(top, top - .35, p.y) * smoothstep(0., .03, p.y); d *= 1. - smoothstep(.0, 1., out1 * 1.5 + (fine - .5) * .8 - (1. - p.y) * .2);
            vec3 c = mix(vec3(1., .09, .01), color, smoothstep(.1, .5, d)); c = mix(c, vec3(1., .78, .4), smoothstep(.45, 1., d)); c = mix(c, vec3(.75, .88, 1.) * .4, cold);
            gl_FragColor = vec4(c * d * d * power * mix(9., 2.2, cold), 1.);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}set(t){let{place:e}=this.mesh.geometry.attributes;for(let n=0;n<this.count;n+=1)e.setXYZW(n,t[n]?.[0]??0,H,t[n]?.[1]??0,t[n]?.[2]??99);return e.needsUpdate=!0,this}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0}},Ql=class{constructor(){this.uniforms={color:{value:new wt("#ffb52e")},power:{value:0},time:{value:0},open:{value:1},count:{value:14}},this.mesh=new Wt(new Ye(1,1),new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color; uniform float power, time, open, count; ${Hi}
          void main() {
            float r = length(v), a = atan(v.y, v.x), s = 0.;
            s += pow(.5 + .5 * sin(a * count + time * .5), 3.) * (.8 + .2 * noise(vec2(a * 3., time * .4))); s += pow(.5 + .5 * sin(a * (count - 5.) - time * .33 + 1.), 5.) * .6;
            float fall = smoothstep(1., .1, r / max(open, .01)); gl_FragColor = vec4(mix(color, vec3(1.), .5 * exp(-r * 5.)) * (s * fall * fall + exp(-r * 6. / max(open, .01)) * 1.4) * power, 1.);
          }`})),this.mesh.renderOrder=2,this.mesh.visible=!1}set(t,e,n,s,r,o=1){this.mesh.visible=r>.003,this.mesh.position.set(t,e,n),this.mesh.scale.setScalar(s),this.uniforms.power.value=r,this.uniforms.open.value=o}},tc=class{constructor(t=46){let e=ec(t,1,1);e.setAttribute("a",mo(t,4,21)),this.uniforms={time:{value:-1},from:{value:new U},wide:{value:3},reach:{value:3.4},color:{value:new wt("#ffb52e")},second:{value:new wt("#4b2bff")},power:{value:1}},this.mesh=new Wt(e,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:Ae,vertexShader:`
          attribute vec4 a; uniform float time, wide, reach; uniform vec3 from; varying vec2 v; varying float vAge, vSeed;
          void main() {
            v = uv; float t = max(time, 0.) - a.w * .08; vAge = t / (1.5 + a.z); vSeed = a.x * 40.; float k = 1. - exp(-t * 3.2), side = a.x * 2. - 1.;
            vec3 p = from + vec3(side * wide + side * k * reach, .12 + k * (.15 + a.z * .5) + t * .1, (a.y - .35) * k * reach); float size = .5 + k * (1.3 + a.w) + t * .25;
            vec4 at = viewMatrix * vec4(p, 1.); at.xy += position.xy * size * vec2(1.3, 1.); gl_Position = t < 0. || vAge > 1. ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,fragmentShader:`
          uniform vec3 color, second; uniform float power; varying vec2 v; varying float vAge, vSeed; ${Hi}
          void main() { vec2 p = v - .5; float n = cloud(p * 3. + vSeed), a = smoothstep(.5, .05, length(p) + (n - .5) * .45) * pow(1. - vAge, 1.6) * smoothstep(0., .06, vAge); gl_FragColor = vec4(mix(second, color, clamp(v.y + n - .5, 0., 1.)) * (.18 + n * .5) * power, a * .42); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0&&t<2.6}};var au=.035,np=[1/30,1/10],E_=1/50,C_=.03,ip=.4,lu=[.02,.02,.014],{abs:sp,max:_i,min:nc,tan:R_,PI:hu}=Math,rp=(i,t,e)=>nc(e,_i(t,i));function uu({shake:i},t){let e=nc(1,t/1.55);return[i*lu[0],i*lu[1]*e,i*lu[2]*e]}var op=new de,P_=Array.from({length:24},(i,t)=>[Math.cos(t*hu/12),Math.sin(t*hu/12),0]),cu=new WeakMap;function I_(i){if(!cu.has(i)){i.computeBoundingBox();let{min:t,max:e}=i.boundingBox;cu.set(i,Array.from({length:8},(n,s)=>[s&1?t.x:e.x,s&2?t.y:e.y,s&4?t.z:e.z]))}return cu.get(i)}function ap(i,t,e){if(!i.visible)return;if(t)return e(P_,i.matrixWorld.elements,t);let{geometry:n,material:s}=i;n&&!s.isShaderMaterial&&e(I_(n),i.matrixWorld.elements,1);for(let r of i.children)ap(r,0,e)}var ic=class{constructor(t,e){Object.assign(this,{view:t,floor:e,wide:1,plan:[],show:[]}),this.axes=[new U,new U,new U],this.up=new U}rehearse(t,e){let{view:n}=this;if(this.wide=e,this.show=(t.show??[]).map(d=>({from:0,to:1/0,...d.of?d:{of:d}})),this.plan=[],!this.show.length)return;let s=d=>{this.ready(),t.at(d,0);let v=n.from.distanceTo(n.to),g=this.needs(d);return{time:d,shot:n.shot??0,far:v,needs:g,wants:g?this.wants(g).map(m=>m/v):null}},r=t.long>6?np[1]:np[0],o=[...Array(Math.ceil(t.long/r)+1).keys()].map(d=>d*r);for(let{from:d}of this.show)d>0&&d<t.long&&o.push(d);let a=[];for(let d of o.sort((v,g)=>v-g)){let v=s(d);a.length&&this.between(a.at(-1),v,s,a),a.push(v)}let l=(d,v)=>{let{time:g,shot:m}=a[d],_=b=>a[b]&&Math.abs(a[b].time-g)<=ip;for(let b=d;_(b);b-=1)a[b].shot===m&&v(a[b],b);for(let b=d+1;_(b);b+=1)a[b].shot===m&&v(a[b],b)},c=a.map((d,v)=>((a[v+1]??a[v]).time-(a[v-1]??a[v]).time)/2+1e-4),h=(d,v)=>{let[g,m]=[0,0];return l(d,({time:_},b)=>{let y=(ip+.001-sp(_-a[d].time))*c[b];g+=y*v[b],m+=y}),g/m},p=a.map((d,v)=>{let g=0;return l(v,({wants:m})=>g=_i(g,m?.[0]??0)),g}),f=a.map((d,v)=>h(v,p)),u=[0,1].map(d=>{let v=a.map((g,m)=>{let[_,b]=[-1/0,1/0];return l(m,({far:y,needs:S},M)=>{if(!S)return;let x=this.room(S,d,f[M]*y).map(w=>w/(y*(1+f[M])));[_,b]=[_i(_,x[0]),nc(b,x[1])]}),_>b?(_+b)/2:rp(0,_,b)});return a.map((g,m)=>h(m,v))});this.plan=a.map(({time:d,shot:v},g)=>({time:d,shot:v,back:f[g],x:u[0][g],y:u[1][g]}))}between(t,e,n,s){if(e.time-t.time<E_*1.5||t.shot===e.shot&&(t.wants&&e.wants?t.wants.every((a,l)=>sp(a-e.wants[l])<C_):t.wants===e.wants))return;let o=n((t.time+e.time)/2);this.between(t,o,n,s),s.push(o),this.between(o,e,n,s)}wants(t){return[t.back,...[0,1].map(e=>this.room(t,e,t.back).reduce((n,s)=>(n+s)/2))]}ready(){Object.assign(this.view,{shot:0,low:0,shake:0})}hold(t){let{view:e,plan:n}=this;if(!this.show.length)return;let{shot:s=0}=e,r=n.findIndex(u=>u.time>t),o=[n[r<0?n.length-1:r-1],n[r]].map(u=>u?.shot===s?u:null),[a,l]=[o[0]??o[1],o[1]??o[0]];if(a){let u=a===l?0:(t-a.time)/(l.time-a.time),d=m=>a[m]+(l[m]-a[m])*u,v=e.from.distanceTo(e.to),g=d("back");this.look(),this.move(d("x")*v*(1+g),d("y")*v*(1+g),g*v)}let c=this.needs(t);if(!c)return;let{back:h}=c,[p,f]=[0,1].map(u=>{let[d,v]=this.room(c,u,h);return rp(0,d,v)});this.move(p,f,h)}look(){let{view:t,axes:e,up:n}=this;op.lookAt(t.from,t.to,n.set(Math.sin(t.roll),Math.cos(t.roll),0)),op.extractBasis(...e)}move(t,e,n){let[s,r,o]=this.axes;for(let a of[this.view.from,this.view.to])a.addScaledVector(s,t).addScaledVector(r,e).addScaledVector(o,n)}needs(t){let{view:e,wide:n,axes:s}=this;this.look();let[r,o,a]=s,l=R_(e.fov*hu/360),[c,h,p]=uu(e,n),f=l*n*(1-au)-h*(1+(l*n)**2)-p*l,u=l*(1-au)-c*(1+l**2)-p*l*n,d=nc(u,u-2*l*(e.low??0)+l*au),v=[-1/0,-1/0,-1/0,-1/0],{x:g,y:m,z:_}=e.from,b=(y,S,M)=>{for(let[x,w,A]of y){let C=(S[0]*x+S[4]*w)*M+S[8]*A+S[12]-g,R=_i((S[1]*x+S[5]*w)*M+S[9]*A+S[13],this.floor)-m,L=(S[2]*x+S[6]*w)*M+S[10]*A+S[14]-_,I=C*r.x+R*r.y+L*r.z,F=C*o.x+R*o.y+L*o.z,B=-(C*a.x+R*a.y+L*a.z);v[0]=_i(v[0],I-f*B),v[1]=_i(v[1],-I-f*B),v[2]=_i(v[2],F-u*B),v[3]=_i(v[3],-F-d*B)}};for(let{of:y,from:S,to:M,round:x}of this.show)t<S||t>M||!L_(y)||(y.updateWorldMatrix(!0,!0),ap(y,x,b));return v[0]===-1/0?null:{over:v,slopes:[f,f,u,d],back:_i(0,(v[0]+v[1])/(2*f),(v[2]+v[3])/(u+d))}}room({over:t,slopes:e},n,s){let[r,o]=[n*2,n*2+1];return[t[r]-e[r]*s,e[o]*s-t[o]]}},L_=i=>{for(let t=i;t;t=t.parent)if(!t.visible)return!1;return!0};var xo=i=>i.reduce((t,[e,n],s)=>{let[r,o]=i[(s+1)%i.length];return t+e*o-r*n},0)/2,D_=([i,t],e)=>e.reduce((n,[s,r],o)=>{let[a,l]=e[(o+1)%e.length];return r>t!=l>t&&i<(a-s)*(t-r)/(l-r)+s?!n:n},!1);function N_(i){let t=new DataView(i),e=h=>t.getUint16(h),n=h=>t.getInt16(h),s={};for(let h=0,p=12;h<e(4);h+=1,p+=16){let f=String.fromCharCode(...new Uint8Array(i,p,4));s[f]=t.getUint32(p+8)}let r=new Map,o=s.cmap+t.getUint32(s.cmap+8),a=e(o+6)/2;for(let h=0;h<a;h+=1){let p=e(o+14+h*2),f=e(o+16+(a+h)*2),u=n(o+16+(a*2+h)*2);for(let d=f;d<=p&&d<65535;d+=1)r.set(d,d+u&65535)}let l=new Map;for(let h=0,p=s.kern+18;h<e(s.kern+10);h+=1,p+=6)l.set(e(p)*65536+e(p+2),n(p+4));return{glyph:h=>r.get(h.codePointAt(0)),width:h=>e(s.hmtx+h*4)/1e3,kern:(h,p)=>(l.get(h*65536+p)??0)/1e3,loops:h=>{let p=t.getUint32(s.loca+h*4);if(p===t.getUint32(s.loca+h*4+4))return[];let f=s.glyf+p,u=n(f);f+=10;let d=Array.from({length:u},(S,M)=>e(f+M*2));f+=u*2,f+=2+e(f);let v=d.at(-1)+1,g=[];for(;g.length<v;){let S=t.getUint8(f++);if(g.push(S),S&8)for(let M=t.getUint8(f++);M>0;M-=1)g.push(S)}let m=(S,M)=>{let x=0;return g.map(w=>(w&S?x+=(w&M?1:-1)*t.getUint8(f++):w&M||(x+=n(f),f+=2),x))},_=m(2,16),b=m(4,32),y=0;return d.map(S=>{let M=[];for(let x=y;x<=S;x+=1)M.push([_[x]/1e3,b[x]/1e3]);return y=S+1,M})}}}var U_=160,yi=null;function F_(i){yi??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});let t=`900 ${U_}px "Arial Black", "Segoe UI Black", "Roboto Black", "Noto Sans CJK JP", system-ui, sans-serif`;yi.font=t;let e=yi.measureText(i).width;yi.canvas.width=Math.ceil(e)+48,yi.canvas.height=256,yi.font=t,yi.fillText(i,24,184);let{width:n,height:s,data:r}=yi.getImageData(0,0,yi.canvas.width,256),o=(d,v)=>r[(v*n+d)*4+3]/255-.5,a=new Map,l=([d,v])=>`${d.toFixed(2)},${v.toFixed(2)}`,c=(d,v)=>Math.abs(d-v)<1e-9?.5:d/(d-v);for(let d=0;d<s-1;d+=1)for(let v=0;v<n-1;v+=1){let[g,m,_,b]=[o(v,d),o(v+1,d),o(v+1,d+1),o(v,d+1)],y=(g>0)+(m>0)*2+(_>0)*4+(b>0)*8;if(y===0||y===15)continue;let S=[v+c(g,m),d],M=[v+1,d+c(m,_)],x=[v+c(b,_),d+1],w=[v,d+c(g,b)],A=[[],[w,S],[S,M],[w,M],[M,x],[w,S,M,x],[S,x],[w,x],[x,w],[x,S],[S,M,x,w],[x,M],[M,w],[M,S],[S,w]][y];for(let C=0;C<A.length;C+=2)a.set(l(A[C]),A[C+1])}let h=[];for(;a.size;){let[d]=a.keys(),v=[];for(;a.has(d);){let g=a.get(d);a.delete(d),v.push(g),d=l(g)}v.length>8&&h.push(O_([...v,v[0]]).slice(0,-1))}let p=.7/116,f=h.filter(d=>d.length>2).map(d=>d.map(([v,g])=>[(v-24)*p,(184-g)*p])),u=[...f].sort((d,v)=>Math.abs(xo(v))-Math.abs(xo(d)))[0];return{loops:u&&xo(u)>0?f.map(d=>[...d].reverse()):f,width:e*p}}function O_(i,t=.4){if(i.length<3)return i;let e=i.reduce((s,r,o)=>Math.hypot(r[0]-i[0][0],r[1]-i[0][1])>s[0]?[Math.hypot(r[0]-i[0][0],r[1]-i[0][1]),o]:s,[0,0])[1],n=(s,r)=>{let[o,a]=i[s],[l,c]=i[r],h=Math.hypot(l-o,c-a)||1,[p,f]=[t,0];for(let u=s+1;u<r;u+=1){let d=Math.abs((l-o)*(a-i[u][1])-(o-i[u][0])*(c-a))/h;d>p&&([p,f]=[d,u])}return f?[...n(s,f).slice(0,-1),...n(f,r)]:[i[s],i[r]]};return[...n(0,e).slice(0,-1),...n(e,i.length-1)]}function k_(i,{deep:t=.2,edge:e=.022,steps:n=4,flat:s=!1}={}){let[r,o]=[[],[]],a=[[],[]],l=(d,v,g,m,_,b)=>(r.push(d,v,g),o.push(m,_,b),r.length/3-1),c=t/2,h=[];for(let d of i){let v=d.length,m=d.map(([y,S],M)=>{let[x,w]=d[(M+1)%v],A=Math.hypot(x-y,w-S)||1;return[(x-y)/A,(w-S)/A]}).map(([y,S])=>[-S,y]),_=d.map((y,S)=>{let[M,x]=[m[(S+v-1)%v],m[S]],[w,A]=[M[0]+x[0],M[1]+x[1]],C=Math.hypot(w,A)||1,R=M[0]*x[0]+M[1]*x[1],L=Math.min(2.2,1/Math.max(.3,Math.sqrt((1+R)/2))),I=[w/C,A/C];return{move:[I[0]*L,I[1]*L],soft:R>.72,middle:I,a:M,b:x}}),b=[[0,-c,0,1,0]];for(let y=0;y<=n;y+=1){let S=y/n*(Math.PI/2);b.push([e*(1-Math.cos(S)),c-e+e*Math.sin(S),1,Math.cos(S),Math.sin(S)])}if(h.push(d.map(([y,S],M)=>[y-_[M].move[0]*e,S-_[M].move[1]*e])),!s)for(let y=0;y<v;y+=1){let S=(y+1)%v,[M,x]=[_[y],_[S]],w=M.soft?M.middle:M.b,A=x.soft?x.middle:x.a,C=null;for(let[R,L,I,F,B]of b){let D=l(d[y][0]-M.move[0]*R,d[y][1]-M.move[1]*R,L,w[0]*F,w[1]*F,B),G=l(d[S][0]-x.move[0]*R,d[S][1]-x.move[1]*R,L,A[0]*F,A[1]*F,B);C&&a[I===1&&L>c-e+1e-6?0:1].push(C[0],D,C[1],D,G,C[1]),C=[D,G]}}}let p=h.filter(d=>xo(d)<0),f=h.filter(d=>xo(d)>=0);for(let d of p){let v=f.filter(S=>D_(S[0],d)),g=[[...d].reverse(),...v.map(S=>[...S].reverse())],m=Ln.triangulateShape(g[0].map(([S,M])=>new it(S,M)),g.slice(1).map(S=>S.map(([M,x])=>new it(M,x)))),_=g.flat(),b=_.map(([S,M])=>l(S,M,c,0,0,1));for(let[S,M,x]of m)a[0].push(b[S],b[M],b[x]);if(s)continue;let y=_.map(([S,M])=>l(S,M,-c,0,0,-1));for(let[S,M,x]of m)a[1].push(y[S],y[x],y[M])}let u=new Oe;return u.setAttribute("position",new pn(new Float32Array(r),3)),u.setAttribute("normal",new pn(new Float32Array(o),3)),u.setIndex([...a[0],...a[1]]),u.addGroup(0,a[0].length,0),a[1].length&&u.addGroup(a[0].length,a[1].length,1),u.computeBoundingSphere(),u}var sc=class{constructor(t){this.font=N_(t),this.made=new Map,this.others=new Map}outline(t){let e=this.font.glyph(t);return e!==void 0?{loops:this.font.loops(e),width:this.font.width(e),glyph:e}:(this.others.has(t)||this.others.set(t,F_(t)),this.others.get(t))}body(t,e={}){let n=`${t}|${JSON.stringify(e)}`;if(!this.made.has(n)){let{loops:s}=this.outline(t),r=s.map(o=>o.map(([a,l])=>[a/.7,l/.7]));this.made.set(n,r.length?k_(r,e):null)}return this.made.get(n)}line(t,e=0){let n=[],s=0,r;for(let o of t){let{width:a,glyph:l}=this.outline(o);r!==void 0&&l!==void 0&&(s+=this.font.kern(r,l)/.7),n.push({sign:o,x:s,width:a/.7}),s+=a/.7+e,r=l}return{signs:n,width:Math.max(0,s-e)}}destroy(){for(let t of this.made.values())t?.dispose();this.made.clear()}};function*B_(i){let[t,e]=[128,64],n=new Float32Array(t*e*4),s=(c,h,p,f)=>{let u=d=>1/(1+Math.exp(-d/f));return u(c-h)*u(p-c)},r=[[.02,.1,.25,.75,9,8.6,8.2],[.88,.97,.3,.7,9,8.6,8.2],[.16,.19,-.5,.9,7,7.6,9.5],[.8,.83,-.5,.9,9.5,7.8,5.4],[.27,.33,.1,.5,2.6,3,4.6],[.66,.72,.05,.45,4.6,3.2,2],[.42,.45,-.2,.8,3,3,3.4],[.55,.58,-.2,.8,3,3,3.4]];for(let c=0;c<e;c+=1)for(let h=0;h<t;h+=1){let[p,f]=[(h+.5)/t,1-(c+.5)/e*2],u=f>0?.012+2.1*s(f,.42,.86,.035)+.22*Math.pow(f,.8):.012+.34*Math.exp(-Math.abs(f+.3)*5),d=f>0?[u,u*1.02,u*1.1]:[u*1.15,u*.82,u*.5];for(let[v,g,m,_,...b]of r){let y=s(p,v,g,.004)*s(f,m,_,.02);b.forEach((S,M)=>d[M]+=S*y)}n.set([...d,1],((e-1-c)*t+h)*4)}let o=new di(n,t,e,un,Ke);o.mapping=cs,o.magFilter=o.minFilter=De,o.colorSpace=Pi,o.needsUpdate=!0,yield;let a=new Qs(i);a.compileEquirectangularShader(),yield;let l=a.fromEquirectangular(o);return o.dispose(),a.dispose(),l}var lp=1.25,rc=class{constructor(t,e,{quality:n=3}={}){Object.assign(this,{canvas:t,font:e}),this.quality=n,this.width=this.height=0}*steps(){let{canvas:t,quality:e,font:n}=this,s=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!s)throw new Error("this browser has no WebGL 2");yield;let r=this.renderer=new Dl({canvas:t,context:s,antialias:!1,alpha:!1,stencil:!1,depth:!1});r.outputColorSpace=Pi,r.shadowMap.enabled=e>0,r.shadowMap.type=as,r.setClearColor("#000",1),yield,this.film=new Fl(r,{samples:e>1?4:0}),this.letters=new sc(n);let o=this.scene=new es;yield,this.world=yield*B_(r),yield,o.environment=this.world.texture,o.environmentIntensity=.5,this.camera=new qe(24,1,.2,80),this.key=new Zr("#fff3dd",40,0,.36,.55,0),this.key.position.set(1.6,6.6,7.4),this.key.castShadow=e>0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-4e-4,this.key.shadow.radius=2.4,this.key.shadow.camera.near=2,this.key.shadow.camera.far=20,this.left=new Ys("#ffffff",.6),this.left.position.set(-6,3,-2),this.right=new Ys("#ffffff",.6),this.right.position.set(6,2.4,-2.4),o.add(this.key,this.key.target,this.left,this.right),yield,this.floor=new Ol,this.wall=new kl,this.tubes=new Bl,this.rig=new zl,yield,this.crowd=new Gl(e>2?3e3:e>1?1600:800),this.haze=new Vl,yield,this.board=new Jl(this.letters),yield,o.add(this.floor.mesh,this.wall.group,this.tubes.mesh,this.rig.group,this.crowd.mesh,this.haze.mesh,this.board.group),this.darts=[0,1,2].map(()=>{let a=new Kl("#ffb52e");return a.group.visible=!1,this.board.group.add(a.group),a}),this.panel=new fu(e),o.add(this.panel.group),this.props=new et,o.add(this.props),yield,this.view={from:new U(0,0,9),to:new U(0,0,0),roll:0,fov:24,shake:0}}size(t,e,n,s=!1){this.camera.aspect=this.film.set.aspect.value=t/e,this.camera.updateProjectionMatrix();let[r,o]=[Math.max(2,Math.round(t*n)),Math.max(2,Math.round(e*n))],a=(l,c)=>l<=c*lp&&c<=l*lp;(s?a(r,this.width)&&a(o,this.height):r===this.width&&o===this.height)||(Object.assign(this,{width:r,height:o}),this.renderer.setPixelRatio(1),this.renderer.setSize(r,o,!1),this.film.size(r,o),this.floor.size(r/2,o/2))}async warm(t){let{renderer:e,scene:n,camera:s}=this,r=[];n.traverse(l=>l.material&&r.push(l));let o=r.map(l=>l.visible);for(let l of r)l.visible=!0;for(let l of r)l.visible=!1;let a=new Set;for(let l of r){let c=[l.material].flat().map(h=>h.uuid).join();a.has(c)||(a.add(c),l.visible=!0,await e.compileAsync(n,s),l.visible=!1,await t())}await this.film.warm(t),r.forEach((l,c)=>l.visible=o[c])}beauty({edges:t=4,haze:e=!0,mirror:n=!0}={}){this.film.smooth(t),this.haze.mesh.visible=e,this.floor.uniforms.on.value=n?1:0,this.renderer.shadowMap.needsUpdate=!0}aim(t){let{camera:e,view:n}=this;if(e.fov=n.fov,ou.value=2*Math.tan(n.fov*Math.PI/360)/this.height,e.position.copy(n.from),e.up.set(Math.sin(n.roll),Math.cos(n.roll),0),e.lookAt(n.to),n.shake>0){let s=(l,c)=>Math.sin(t*l)*Math.sin(t*c+1.3),[r,o,a]=uu(n,e.aspect);e.rotation.x+=s(61,23)*r,e.rotation.y+=s(53,29)*o,e.rotation.z+=s(47,19)*a}e.updateProjectionMatrix(),e.updateMatrixWorld()}draw(t){let{camera:e,film:n,floor:s,renderer:r,scene:o}=this;this.aim(t);for(let h of[this.wall,this.tubes,this.crowd,this.haze,s])h.uniforms.time.value=t;this.rig.shared.time.value=t,this.board.crown.uniforms.time.value=t,n.set.time.value=t%97;let[a,l]=[this.board.group,this.panel.group],c=[a.visible,l.visible];this.bare&&(a.visible=l.visible=!1),r.shadowMap.autoUpdate=!this.bare&&!this.still,s.reflect(r,o,e,[this.crowd.mesh,this.haze.mesh]),n.draw(o,e),[a.visible,l.visible]=c}destroy(){this.scene.traverse(t=>{t.geometry?.dispose?.();for(let e of[t.material].flat())e?.dispose?.()}),this.letters.destroy(),this.film.destroy(),this.floor.mirror.dispose(),this.world.dispose(),this.panel.destroy(),this.renderer.dispose(),this.renderer.forceContextLoss()}},fu=class i{constructor(t){this.group=new et,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=8,this.pen=this.canvas.getContext("2d"),this.texture=null,this.quality=t,this.uniforms={map:{value:null},power:{value:1},color:{value:new wt("#ffb52e")},off:{value:0},time:{value:0},shape:{value:[1,1]}},this.glass=new Wt(new Ye(1,1),new me({uniforms:this.uniforms,vertexShader:"varying vec2 v; varying vec3 vN, vS; void main() { v = uv; vec4 at = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at; }",fragmentShader:`
          varying vec2 v; varying vec3 vN, vS; uniform sampler2D map; uniform vec3 color; uniform float power, off, time; uniform vec2 shape;
          float h(float n) { return fract(sin(n) * 43758.5453); }
          void main() {
            vec2 p = v;
            float row = floor(p.y * 24.), dead = step(h(row * 3.1 + floor(time * 18.)) + .001, off * .9), slip = (h(row + floor(time * 22.)) - .5) * .12 * off;
            p.x += slip;
            vec4 t = texture2D(map, p); vec3 c = t.rgb * t.a * mix(1.1, 1.9, smoothstep(.55, 1., max(t.r, max(t.g, t.b)) * t.a));
            c *= (1. - dead) * (1. - smoothstep(.75, 1., off));
            vec2 q = (v - .5) * shape; float edge = max(abs(q.x) - shape.x * .5, abs(q.y) - shape.y * .5);
            vec3 back = mix(vec3(.004, .0045, .0065), color * .012, v.y * .6 + .2) ;
            float fresnel = pow(1. - abs(dot(vN, vS)), 3.);
            float sheen = smoothstep(.35, .0, abs(v.x * .8 + v.y * .5 - .72)) * .012;
            gl_FragColor = vec4(back * mix(1., .4, off) + c * power + fresnel * .05 + sheen * color, 1.);
          }`}));let e=new Ie({color:"#1a1c22",metalness:.9,roughness:.32});this.rim=new me({uniforms:{color:this.uniforms.color,power:{value:1}},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .3) * 3.6 * power, 1.); }"}),this.edges=[],this.box=n=>{let s=new Wt(i.cube(),n);return this.group.add(s),this.edges.push(s),s},this.back=this.box(e),this.lines=[this.box(this.rim),this.box(this.rim)],this.legs=[this.box(e),this.box(e)],this.group.add(this.glass)}static cube(){return i.shape??=new vn(1,1,1),i.shape}size(t,e,n){this.width=t,this.height=e,this.glass.scale.set(t,e,1),this.uniforms.shape.value=[t,e],this.back.scale.set(t+.09,e+.09,.1),this.back.position.z=-.056;for(let[o,a]of this.lines.entries())a.scale.set(t+.09,.014,.012),a.position.set(0,(o?1:-1)*(e/2+.026),.004);let[s,r]=[Math.max(8,Math.round(n*t)),Math.max(8,Math.round(n*e))];this.canvas.width===s&&this.canvas.height===r&&this.texture||(this.canvas.width=s,this.canvas.height=r,this.texture?.dispose(),this.texture=new Ui(this.canvas),this.texture.colorSpace=Je,this.texture.minFilter=Gn,this.texture.anisotropy=8,this.uniforms.map.value=this.texture)}shown(){this.texture.needsUpdate=!0}stand(t,e,n,s){this.group.position.set(t,e,n),this.group.rotation.y=s;let r=e-this.height/2-H;for(let[o,a]of this.legs.entries())a.scale.set(.09,Math.max(.01,r),.05),a.position.set((o?1:-1)*this.width*.34,-this.height/2-r/2,-.09),a.visible=r>.05}destroy(){this.texture?.dispose()}},oc=class{constructor(t){this.letters=t,this.group=new et,this.uniforms={color:{value:new wt("#ffb52e")},power:{value:1}},this.face=new Ie({color:"#cfd3da",metalness:1,roughness:.2}),this.face.onBeforeCompile=e=>{Object.assign(e.uniforms,{uGlow:this.uniforms.color,uPower:this.uniforms.power}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; varying vec3 vOwnN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOwn = position; vOwnN = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; varying vec3 vOwnN; uniform vec3 uGlow; uniform float uPower;`).replace("#include <emissivemap_fragment>","float front = smoothstep(.94, .995, normalize(vOwnN).z); totalEmissiveRadiance += (mix(uGlow * 1.05, vec3(1.02, 1.0, .96), smoothstep(-.05, .72, vOwn.y)) * 1.12 * front + uGlow * .12) * uPower;")},this.side=new Ie({color:"#30333c",metalness:1,roughness:.28}),this.slots=[],this.text=null}mesh(t){let e=this.letters.body(t,{deep:.17,edge:.03,steps:4});if(!e)return null;let n=new Wt(e,[this.face,this.side]);return n.castShadow=!1,n}set(t,e=!1){if(t===this.text)return;let{signs:n,width:s}=this.letters.line(t,.035);this.width=s;let r=this.slots;this.slots=n.map(({sign:o,x:a,width:l},c)=>{let h=r[r.length-(n.length-c)],p=h&&h.sign===o,f=p?h:{sign:o,group:new et,at:0,before:null};if(!p){let u=this.mesh(o);u&&(u.position.set(-l/2,-.5,0),f.group.add(u)),this.group.add(f.group),e?(f.at=-.001,f.wait=(n.length-1-c)*.03,f.before=h?.group??null,f.group.visible=!1):h&&this.group.remove(h.group)}return f.x=a+l/2,p&&(r[r.indexOf(h)]=null),f});for(let o of r)o&&(o.before&&this.group.remove(o.before),this.slots.some(a=>a.before===o.group)||this.group.remove(o.group));this.text=t,this.place()}place(){for(let t of this.slots)t.group.position.x=t.x-this.width/2}move(t){let e=!1;for(let n of this.slots){if(n.at===0)continue;e=!0,n.at=Math.min(0,n.at)-t;let s=(-n.at-n.wait)/.26;if(s<0)continue;let r=Math.min(1,s/.45),o=Math.min(1,Math.max(0,(s-.3)/.7));n.before&&(n.before.rotation.x=-r*r*1.7,n.before.visible=r<1);let a=1-Math.pow(1-o,3)*Math.cos(o*5.2);n.group.visible=s>.3,n.group.rotation.x=(1-a)*1.7,s>=1&&(n.at=0,n.group.rotation.x=0,n.before&&this.group.remove(n.before),n.before=null)}return e}};var En="\uE000";var ps=i=>String(i).replace(/ \(bot\)/gi,En),du=i=>/\d/.test(i),z_=/[.]?\ue000?$/u;function pu(i,t,e=[]){if(!i.includes(En)||!i.includes(" & "))return i;for(let n=i.length;n>0;n-=1){let s=new RegExp(`^(.{0,${n-1}}(?:\\p{L}|\\d(?!\\d))).*?(?=${En}?$)`,"u"),r=i.split(" & ").map(l=>l.replace(s,(c,h)=>c===h?h:`${h}.`)),o=r.map(l=>l.replace(z_,"").toLowerCase());if(!e.some(l=>l!==i&&l.split(" & ").every((c,h)=>h<r.length&&c.toLowerCase().startsWith(o[h])))&&t(r.join(" & ")))return r.join(" & ")}return i.replace(En,"")}var _o=new Map;function cp(i,t,e){let n=JSON.stringify([i,e.toFixed(2),t("W").toFixed(3)]);return _o.has(n)||(_o.size>200&&_o.clear(),_o.set(n,G_(i,s=>[...s].reduce((r,o)=>r+t(o),0)<=e))),_o.get(n)}function G_(i,t){let e=i.map(o=>t(o)?o:pu(o,t,i)),n=(o,a=1/0,l=t)=>{if(l(o))return{text:o};if(o.endsWith(En)){let d=n(o.slice(0,-En.length),a,v=>l(v+En));return d&&{...d,text:d.text+En}}let c=[...o],h=e.filter(d=>d!==o&&d!==o+En).map(d=>d.toLowerCase()),p=d=>!(du(c[d-1])&&du(c[d]??"")),f=(d,v)=>c.slice(d,v).join(""),u=null;for(let d=Math.min(a,c.length-1);d>0;d-=1){if(!/[\p{L}\p{N}]/u.test(c[d-1])||!p(d)||!l(`${f(0,d)}.`))continue;let v=h.filter(g=>g.startsWith(f(0,d).toLowerCase()));if(!v.length)return{text:`${f(0,d)}.`};for(let g=d;g<c.length;g+=1){if(c[g]===" "||!p(g))continue;let m=c[g-1]===" ";for(let _=c.length;_>g;_-=1){let[b,y]=[_===c.length,f(g,_)];if(!p(_)||!m&&!(b&&(_-g>1||du(y))))continue;let S=d+_-g+(m?3:0)+(b?2:0),M=`${f(0,d)}.${m?" ":""}${y}${b?"":"."}`;if(S<=(u?.worth??0)||!l(M))continue;let x=y.toLowerCase();v.some(w=>b?w.endsWith(x):w.includes(x,d))||(u={text:M,head:d,worth:S})}}}return u},s=e.map(o=>n(o)),r=Math.min(...s.map(o=>o?.head??1/0));return s.map((o,a)=>(o?.head>r?n(e[a],r):o)?.text??null)}var hp='"Big Show", "Arial Black", "Segoe UI Black", system-ui, sans-serif',$e="#f5f7fc",ii="rgba(222,228,245,.62)",yo="rgba(222,228,245,.16)",_n=(i,t,e)=>{let n=o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)),[s,r]=[n(i),n(t)];return`#${s.map((o,a)=>Math.round(o+(r[a]-o)*e).toString(16).padStart(2,"0")).join("")}`},Te=(i,t)=>`${i}${Math.round(Math.max(0,Math.min(1,t))*255).toString(16).padStart(2,"0")}`,ms=class{constructor(t){this.c=t,this.widths=new Map}measure(t,e,n=0){let s=`${e}|${t}`,r=this.widths.get(s);return r===void 0&&(this.c.font=`${e} 100px ${hp}`,this.c.letterSpacing="0px",r=this.c.measureText(t).width/100,this.widths.size>600&&this.widths.clear(),this.widths.set(s,r)),r+n*[...t].length}text(t,e,n,s,{weight:r=900,color:o=$e,align:a="left",max:l=1/0,spacing:c=0,narrow:h=.8,small:p=.62,glow:f=0}={}){let u=String(t).toLocaleUpperCase();if(!u)return 0;let{c:d}=this,v=s/.7,g=this.measure(u,r,c)*v,m=1;g*h>l&&ps(u)!==u&&(u=ps(u),g=this.measure(u,r,c)*v),g*h*p>l&&(u=pu(u,y=>this.measure(y,r,c)*v*h*p<=l),g=this.measure(u,r,c)*v);let _=u.endsWith(En)?En:"";if(g>l&&(m=Math.max(h,l/g),g*m>l)){let y=Math.max(p,l/(g*m));v*=y,g*=y;let S=new RegExp("\\p{L}","u").test(u)?5+_.length:1/0;for(;g*m>l*1.005&&[...u].length>S;){let M=[...u.slice(0,u.length-_.length)];u=`${M.slice(0,M.at(-1)==="\u2026"?-2:-1).join("").trimEnd()}\u2026${_}`,g=this.measure(u,r,c)*v}g*m>l*1.005&&(v*=l/(g*m),g=l/m)}let b=g*m;return d.save(),d.translate(e-(a==="center"?b/2:a==="right"?b:0),n+v*.35),d.scale(m,1),d.font=`${r} ${v}px ${hp}`,d.letterSpacing=`${c*v}px`,d.textAlign="left",d.textBaseline="alphabetic",f&&(d.shadowColor=typeof o=="string"?o:$e,d.shadowBlur=f),d.fillStyle=o,d.fillText(u,0,0),d.restore(),b}wide(t,e,{weight:n=900,max:s=1/0,spacing:r=0}={}){return Math.min(s,this.measure(String(t).toLocaleUpperCase(),n,r)*e/.7)}fill(t,e,n,s,r){this.c.fillStyle=r,this.c.fillRect(t,e,n,s)}round(t,e,n,s,r,o,{line:a=0}={}){let{c:l}=this;l.beginPath(),l.roundRect(t,e,Math.max(0,n),Math.max(0,s),Math.max(0,Math.min(r,n/2,s/2))),a?(l.lineWidth=a,l.strokeStyle=o,l.stroke()):(l.fillStyle=o,l.fill())}plate(t,e,n,s,r,o=.26){let{c:a}=this,l=s*o;a.beginPath(),a.moveTo(t+l,e),a.lineTo(t+n,e),a.lineTo(t+n-l,e+s),a.lineTo(t,e+s),a.closePath(),a.fillStyle=r,a.fill()}across(t,e,n,...s){let r=this.c.createLinearGradient(t,e,t+n,e);return s.forEach((o,a)=>r.addColorStop(s.length>1?a/(s.length-1):0,o)),r}down(t,e,n,...s){let r=this.c.createLinearGradient(t,e,t,e+n);return s.forEach((o,a)=>r.addColorStop(s.length>1?a/(s.length-1):0,o)),r}line(t,e,n,{cap:s="butt",join:r="miter"}={}){let{c:o}=this;o.beginPath(),t.forEach(([a,l],c)=>c?o.lineTo(a,l):o.moveTo(a,l)),Object.assign(o,{lineWidth:e,strokeStyle:n,lineCap:s,lineJoin:r}),o.stroke()}ring(t,e,n,s,r,o=0,a=Math.PI*2){let{c:l}=this;l.beginPath(),l.arc(t,e,Math.max(0,n),o,a),Object.assign(l,{lineWidth:s,strokeStyle:r,lineCap:"butt"}),l.stroke()}disc(t,e,n,s){let{c:r}=this;r.beginPath(),r.arc(t,e,Math.max(0,n),0,Math.PI*2),r.fillStyle=s,r.fill()}heart(t,e,n,s,{line:r=0}={}){let{c:o}=this;o.beginPath(),o.moveTo(t,e+n),o.bezierCurveTo(t-n*1.5,e+n*.02,t-n*1.05,e-n*1.02,t-n*.5,e-n*.92),o.bezierCurveTo(t-n*.2,e-n*.88,t,e-n*.68,t,e-n*.5),o.bezierCurveTo(t,e-n*.68,t+n*.2,e-n*.88,t+n*.5,e-n*.92),o.bezierCurveTo(t+n*1.05,e-n*1.02,t+n*1.5,e+n*.02,t,e+n),r?Object.assign(o,{lineWidth:r,strokeStyle:s}).stroke():Object.assign(o,{fillStyle:s}).fill()}};var bi="#07080c",vu={bust:"#ff4a4a",paused:"#ff4a4a",aim:$e};function ac(i,t,e,n,{solid:s=!1,blocks:r=1}={}){i.c.clearRect(0,0,t,e);let o=Math.min(t*.045,e*.07),a={x:o,y:o,w:t-o*2,h:e-o*2};return n.tense?H_(i,a,n,s):n.kind==="killer"?K_(i,a,n):n.rows?$_(i,a,n,r):n.throws?ty(i,a,n):n.card?Q_(i,a,n):V_(i,a,n,s)}function si(i,t,{name:e},n,s,r,{max:o,narrow:a=.8,small:l=.62,...c}){if(i.wide(i.wide(e,r)*a>o?ps(e):e,r)*a*l<=o)return i.text(e,n,s,r,{max:o,narrow:a,small:l,...c});let p=(t.throws??t.sides).map(f=>ps(f.name));for(let f of[1.18,1,.8,.6,.45]){let u=cp(p,d=>i.wide(d,1),o/(r*a*l*f))[p.indexOf(ps(e))];if(u)return i.text(u,n,s,r,{max:o,narrow:a,small:l*Math.min(1,f),...c})}return i.text(e,n,s,r,{max:o,narrow:a,small:l,...c})}function V_(i,{x:t,y:e,w:n,h:s},r,o){let{sides:a,up:l,alone:c}=r,h=n/s<1.05,p=c?[]:a.length===2?a.filter(m=>m!==l):a,f=p.length?h?p.length>4?2:1:p.length<=4?p.length:Math.ceil(p.length/2):0,u=f?Math.ceil(p.length/f):0,d=Math.min(n,s)*.024,v=u?h?Math.min(.5,(a.length===2?.17:.105)*u):[0,a.length===2?.2:.25,.4][u]:0,g={x:t,y:e+s*(1-v),w:n,h:s*v};return p.forEach((m,_)=>{let[b,y]=[(n-d*(f-1))/f,(g.h-d*(u-1))/u];q_(i,t+_%f*(b+d),g.y+Math.floor(_/f)*(y+d),b,y,m,r)}),X_(i,{x:t,y:e,w:n,h:s-g.h-(u?d*1.6:0)},r,{solid:o,slim:h})}function H_(i,{x:t,y:e,w:n,h:s},r,o){let{color:a}=r.up,l=s*.13;si(i,r,r.up,t,e+l/2,l*.62,{color:a,max:n*.52}),i.text(r.say[r.tense],t+n,e+l/2,l*.42,{align:"right",weight:600,color:$e,max:n*.44,spacing:.1}),i.fill(t,e+l*1.12,n,Math.max(2,s*.006),Te(a,.8));let c=r.number,h=r.chips.length?r.chips:r.target?[r.target]:[],p=e+l*1.5,f={h:e+s-p,w:n*(h.length?.6:1)},u=null;if(c!==null){let d=Math.min(f.h*.8,f.w/Math.max(1.4,i.wide(c,1)));u={x:t+d*.02,y:p+f.h/2,size:d,text:c,color:a},o||mp(i,u)}if(h.length){let d=c===null?t:Math.max(t+n*.5,u.x+i.wide(c,u.size)+n*.05),v=t+n-d,g=Math.min(f.h*.34,v/Math.max(1.7,i.wide(h[0],1)*1.35));i.plate(d,p+f.h/2-g*.95,v,g*1.9,a,.16),i.text(h[0],d+v/2,p+f.h/2,g,{align:"center",color:bi,max:v*.8})}return u}function dp(i,t,e,n,s,r,o,{max:a=n}={}){let l=s*.56,c=Math.min(a-s*.9,i.wide(r.name,l)),h=c+s*.95;return i.plate(t,e,h,s,i.across(t,e,h,r.color,_n(r.color,"#ffffff",.32))),si(i,o,r,t+s*.48,e+s*.5,l,{color:bi,max:c*1.01}),h}function W_(i,t,e,n,s,r){let o=t+n,a=s*.56;for(let[l,c]of r){let h=i.wide(c,a)+i.wide(l,a,{weight:600})+a*.3;if(o-h<t+a*.6)break;i.text(c,o,e+s/2,a,{align:"right"}),i.text(l,o-i.wide(c,a)-a*.3,e+s/2,a,{weight:600,color:ii,align:"right"}),o-=h+a*1.1}}function up(i,t,e,n,s,r){let o=s*.14;if(r)i.plate(t,e,n,s,"rgba(222,228,245,.15)",.14);else{let a=Math.max(1.5,s*.035);i.c.beginPath(),i.c.moveTo(t+o,e+a/2),i.c.lineTo(t+n-a/2,e+a/2),i.c.lineTo(t+n-o,e+s-a/2),i.c.lineTo(t+a/2,e+s-a/2),i.c.closePath(),i.c.lineWidth=a,i.c.strokeStyle=yo,i.c.stroke()}i.text(r,t+n/2,e+s/2,s*.54,{align:"center",max:n*.8,small:.45})}var gu=(i,t,e,[n],s)=>Math.min(e*(s?.47:.8),t/(i.wide(n,1)+.86));function mu(i,t,e,n,s,{beds:r,leaves:o},a,l){let c=l?vu.paused:a,[h,...p]=r,f=[p.join("  "),o].filter(Boolean).join("  "),u=gu(i,n,s,r,f),d=Math.min(u*.62,s*.3),v=u+(f?d*1.6:0),g=e+(s-v)/2,{c:m}=i;if(l)for(let _ of[0,.32])i.fill(t+u*_,g,u*.2,u,c);else m.beginPath(),m.moveTo(t,g+u*.14),m.lineTo(t+u*.56,g+u*.5),m.lineTo(t,g+u*.86),m.closePath(),m.fillStyle=c,m.fill();i.text(h,t+u*.82,g+u/2,u,{color:_n(c,"#ffffff",l?.1:.35),max:n-u*.82,small:.4}),i.text(f,t+u*.82,g+v-d/2,d,{color:"rgba(245,247,252,.85)",max:n-u*.82,narrow:.7,small:.5})}function pp(i,t,e,n,s,{at:r,of:o},a){let l=Math.min(n/o/3,s*.6),c=(n-l*(o-1))/o;for(let h=0;h<o;h+=1)i.fill(t+h*(c+l),e,c,s,h<r-1?Te(a,.75):h===r-1?$e:yo)}function X_(i,{x:t,y:e,w:n,h:s},r,{solid:o,slim:a}){let{up:l,noteKind:c}=r,{color:h}=l,p=Math.min(s*(a?.17:.18),n*.13),f=t+dp(i,t,e,n,p,l,r,{max:n*(r.stats.length||r.legs?.56:1)})+p*.22,u=[...r.sets?[l.sets]:[],...r.legs?[l.legs]:[]];u.forEach((R,L)=>{bo(i,f,e,p,R,h,L===0&&u.length>1),f+=p*1.12}),W_(i,f,e,t+n-f,p,r.stats);let d=e+s;if(r.steps){let{at:R,of:L,label:I,more:F}=r.steps,B=Math.max(3,s*.028);d-=B,pp(i,t,d,n,B,r.steps,h);let D=p*.5;(I||F)&&s>150?(d-=D*1.75,i.text(`${F||I} ${R}/${L}`,t,d+D*.85,D,{weight:600,color:ii})):d-=D*.35}if(r.note&&!(r.paused&&r.slots.length)){let R=Math.min(p*.62,s*.12),L=vu[c]??(c==="won"?h:ii);d-=R*1.5,i.text(i.wide(r.note,R)>n*1.25?r.short:r.note,t,d+R*.85,R,{color:L,max:n,narrow:.7,small:.5})}let v={y:e+p+s*.06,h:0};v.h=d-v.y-(r.steps||r.note?0:s*.02);let{slots:g,number:m,advice:_}=r,b=a||n/v.h<1.35,y=Math.min(n,s)*.022,S={x:t,y:v.y,w:n,h:v.h},M=(R,L,I,F)=>{let B=(I-y*(g.length-1))/g.length;g.forEach((D,G)=>up(i,R+G*(B+y),L,B,F,D))};if(g.length&&b){let R=Math.min(v.h*.3,n*.17);M(t,v.y+v.h-R,n,R),S={...S,h:v.h-R-y*1.4}}else if(g.length){let R=m===null?n*.5:Math.min(n*.36,v.h*.85),L=m===null?0:Math.min(n-R-y*2.4,v.h*.98*i.wide(m,1)),I=Math.min(n-L-y*2.4,v.h*1.45),F=t+n-I;if(_){let B=Math.min(v.h*.28,I*.2);M(F,v.y,I,B),mu(i,F,v.y+B+y*2,I,v.h-B-y*2,_,h,r.paused)}else{let B=(v.h-y*(g.length-1))/g.length;g.forEach((D,G)=>up(i,F,v.y+G*(B+y),I,B,D))}S={...S,w:n-I-y*2.4}}if(m===null)return null;let x=0;r.label&&(x=Math.min(p*.62,S.h*.2),i.text(r.label,t,S.y+x*.5,x,{weight:600,color:ii,max:S.w}),x*=1.5);let w=Math.min((S.h-x)*.94,S.w/Math.max(1,i.wide(m,1))),A=S.y+x+(S.h-x)/2;if(_&&b){let R=t+i.wide(m,w)+y*3,L=S.h-x,I=Math.max((L-w)*.8,L*.22),F=_.beds.length>1||_.leaves;gu(i,t+n-R,L,_.beds,F)>gu(i,n,I,_.beds,F)*.7?mu(i,R,S.y+x,t+n-R,L,_,h,r.paused):(w=Math.min(w,L-I),A=S.y+x+(L-I)/2,mu(i,t,S.y+S.h-I,n,I,_,h,r.paused))}let C={x:t+w*.01,y:A,size:w,text:m,color:h};return o||mp(i,C),C}function mp(i,{x:t,y:e,size:n,text:s,color:r}){let o=Math.max(1,n*.028);i.text(s,t+o*1.4,e+o*1.4,n,{color:_n(r,"#000000",.62)}),i.text(s,t,e,n,{color:r,glow:n*.06}),i.text(s,t,e,n,{color:_n(r,"#ffffff",.75)}),i.text(s,t,e+n*.012,n,{color:i.down(0,-n,n,"#ffffff","#fffaf0",_n(r,"#ffffff",.45),r)})}function q_(i,t,e,n,s,r,o){let{color:a,up:l}=r,{c}=i;c.save(),r.out&&(c.globalAlpha=.35),i.fill(t,e,n,s,l?i.across(t,e,n,Te(a,.62),Te(a,.2)):"rgba(222,228,245,.065)");let h=Math.max(3,Math.min(n*.02,s*.08));i.fill(t,e,h,s,a);let[p,f]=[t+h+Math.min(n*.05,s*.22),t+n-Math.min(n*.045,s*.2)],u=l&&o.sides.length>2?(n>s*4||s>n*.42)&&o.gain?o.gain:"\u25B6":r.score??"\u2013",d=s<=n*.42&&n<s*4.4,v=d?[]:[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]];if(s>n*.42){let g=Math.min(s*.22,n*.15),m=g*1.55;si(i,o,r,p,e+s*.26,g,{color:$e,max:f-p-v.length*m*1.1}),v.forEach((_,b)=>bo(i,f-(v.length-b)*m*1.08+m*.08,e+s*.26-m/2,m,_,a,b===0&&v.length>1)),i.text(u,p,e+s*.69,Math.min(s*.4,n*.3),{max:f-p})}else{let g=Math.min(s*.6,n*.2),m=Math.min(s*.4,n*.09);i.text(u,f,e+s/2,g,{align:"right"});let _=f-(d?i.wide(u,g):Math.max(i.wide(u,g),i.wide("888",g)))-m*.5,b=Math.min(s*.64,m*1.7);for(let[M,x]of[...v.entries()].reverse())_-=b,bo(i,_,e+s/2-b/2,b,x,a,M===0&&v.length>1),_-=b*.12;let y=r.average===null?"":o.say.format(r.average),S=m*1.4+i.wide(y,m,{weight:600})+i.wide("\xD8",m,{weight:600});y&&n>s*6.5&&_-S-p-m*.4>i.wide(r.name,m)*.6&&(i.text(y,_-m*.4,e+s/2,m,{align:"right",weight:600,color:"rgba(245,247,252,.8)"}),i.text("\xD8",_-m*.7-i.wide(y,m,{weight:600}),e+s/2,m,{align:"right",weight:600,color:ii}),_-=S),si(i,o,r,p,e+s/2,m,{max:_-p-m*.4,small:.7})}r.won&&i.round(t+1,e+1,n-2,s-2,0,a,{line:Math.max(2,s*.04)}),c.restore()}function bo(i,t,e,n,s,r,o){i.round(t,e,n,n,n*.12,o?Te(r,.9):"rgba(222,228,245,.14)"),i.text(s,t+n/2,e+n/2,n*.52,{align:"center",color:o?bi:$e})}function Y_(i,t,e,n,s,r,o){let a=n*.34,l=o?"rgba(222,228,245,.3)":r,c=n*.72;s>=3&&i.ring(t,e,n*.92,a*.9,l);let h=s>=3?.6:1;s>=1&&i.line([[t-c*h,e+c*h],[t+c*h,e-c*h]],a,l),s>=2&&i.line([[t-c*h,e-c*h],[t+c*h,e+c*h]],a,l)}function $_(i,{x:t,y:e,w:n,h:s},r,o){let{rows:a,sides:l}=r,c=Math.ceil(a.length/o),h=l.length===2,p=o>1?s*(h?.17:.25):Math.min(s*.24,s/(c+2.4)*2.5),f=(s-p)/c,u=o>1?n*.03:0,d=(n-u*(o-1))/o,v=Math.min(d*(h?.2:.16)*(o>1?1.7:1),f*3.4),g=f*(r.shape==="table"?.6:.5),m=({name:S,short:M})=>i.wide(S,g)*.6>v*.78?M:S,_=(d-v)/l.length,b=S=>h?S*(_+v):v+S*_,y=o>1?n/l.length:_;return l.forEach((S,M)=>{let x=o>1?t+M*y:t+b(M);for(let w=0;w<o;w+=1){let[A,C]=[t+w*(d+u)+b(M),o>1?e+p:e];S.up&&i.fill(A,C,_,e+s-C,i.down(A,C,e+s-C,Te(S.color,.34),Te(S.color,.05))),o>1&&i.fill(A,C,_,Math.max(2,s*.012),S.color)}o>1&&h?J_(i,{x,y:e,w:y,h:p*.86},S,r):Z_(i,{x,y:e,w:y,h:p},S,r)}),a.forEach((S,M)=>{let x=t+Math.floor(M/c)*(d+u),w=e+p+M%c*f,A=M===r.aimRow,C=h?x+_:x;A&&i.fill(x,w+f*.06,d,f*.88,Te(r.up.color,.22)),i.fill(x,w,d,Math.max(1,s*.002),yo),A&&i.plate(C+v*.06,w+f*.1,v*.88,f*.8,r.up.color,.14),i.text(m(S),C+v/2,w+f/2,g,{align:"center",color:A?bi:S.dead?"rgba(222,228,245,.3)":S.open?ii:$e,max:v*.78,narrow:.6}),l.forEach((R,L)=>Y_(i,x+b(L)+_/2,w+f/2,Math.min(f*.41,_*.3),R.marks[M],R.color,S.dead)),S.dead&&i.fill(x,w+f/2-f*.02,d,f*.04,"rgba(222,228,245,.22)")}),null}function Z_(i,{x:t,y:e,w:n,h:s},r,o){let a=Math.min(s*.24,n*.17);r.up&&i.fill(t,e,n,s*.42,r.color),si(i,o,r,t+n/2,e+s*.21,a,{align:"center",color:r.up?bi:r.color,max:n*.88}),r.score!==null&&i.text(r.score,t+n/2,e+s*.7,Math.min(s*.4,n*.32),{align:"center",max:n*.8});let l=[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]],c=Math.min(s*.3,n*.16);n>c*6&&l.forEach((h,p)=>bo(i,t+n-(l.length-p)*c*1.12-c*.1,e+s*.7-c/2,c,h,r.color,p===0&&l.length>1))}function J_(i,{x:t,y:e,w:n,h:s},r,o){let[a,l]=[e+s/2,n*.05];r.up&&i.fill(t,e,n,s,r.color);let c=r.score===null?0:i.text(r.score,t+n-l,a,s*.62,{align:"right",color:r.up?bi:$e,max:n*.4}),h=[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]],p=s*.62,f=t+n-l-c-l;for(let u of h.reverse()){if(f-p<t+n*.5)break;f-=p,bo(i,f,a-p/2,p,u,r.color,!1),f-=l}si(i,o,r,t+l,a,s*.46,{color:r.up?bi:r.color,max:f-t-l})}function fp(i,t,e,n,s){i.ring(t,e,n,n*.17,s);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]])i.line([[t+r*n*.55,e+o*n*.55],[t+r*n*1.4,e+o*n*1.4]],n*.17,s);i.disc(t,e,n*.16,s)}function K_(i,{x:t,y:e,w:n,h:s},r){let{sides:o}=r,a=Math.min(s*.115,n*.075),l=s-a*1.25,c={size:0,columns:1};for(let b=1;b<=o.length;b+=1){let y=Math.ceil(o.length/b),S=Math.min(n/b/1.25,l/y);S>c.size&&(c={size:S,columns:b,rows:y})}let{columns:h,rows:p}=c,f=Math.min(n,l)*.022,[u,d]=[(n-f*(h-1))/h,(l-f*(p-1))/p];o.forEach((b,y)=>{let[S,M]=[t+y%h*(u+f),e+Math.floor(y/h)*(d+f)],{c:x}=i;x.save(),b.out&&(x.globalAlpha=.3),i.fill(S,M,u,d,b.up?i.down(S,M,d,Te(b.color,.62),Te(b.color,.2)):"rgba(222,228,245,.06)"),i.fill(S,M,u,Math.max(3,d*.035),b.color);let w=Math.min(d,u/1.15),[A,C]=[S+u*.07,S+u*.93];si(i,r,b,A,M+d*.17,w*.145,{max:u*.86,color:$e});let R=b.lives??0;i.text(R,A,M+d*.505,w*.45,{color:b.killer||b.up?"#ffffff":_n(b.color,"#ffffff",.35)});let L=Math.min(w*.085,u*.07);for(let D=0;D<Math.max(3,R);D+=1){let[G,W]=[A+L*1.2+D*L*2.9,M+d*.86];D<R?i.heart(G,W,L*1.15,"#ff3b52"):i.heart(G,W,L*1.05,"rgba(222,228,245,.25)",{line:Math.max(1.5,L*.16)})}let[I,F]=[`D${b.number??"?"}`,w*.27],B=i.wide(I,F*.7)+F*.55;i.plate(C-B,M+d*.51-w*.225,B,F,b.up?_n(b.color,"#ffffff",.75):b.color,.2),i.text(I,C-B/2,M+d*.51-w*.09,F*.7,{align:"center",color:bi}),b.killer&&fp(i,C-B/2,M+d*.51+w*.17,w*.08,"#ff3b52"),b.out&&i.line([[S+u*.04,M+d*.9],[S+u*.96,M+d*.12]],w*.035,"#ff3b52"),(b.up||b.won)&&i.round(S+1.5,M+1.5,u-3,d-3,0,b.up?$e:b.color,{line:Math.max(2,w*.018)}),x.restore()});let v=r.up.killer&&r.noteKind==="aim",g=a*.62,m=t+(v?g*1.9:0);v&&fp(i,t+g*.75,e+s-a/2,g*.52,"#ff3b52");let _=i.wide(r.note,g)>(t+n-m)*1.5;return i.text(_?r.short:r.note,m,e+s-a/2,g,{color:vu[r.noteKind]??ii,max:t+n-m,narrow:.75,small:.7}),null}var j_=(i,t,e,n)=>t.find(s=>i.wide(s,e)*.56<=n)??t.at(-1);function Q_(i,{x:t,y:e,w:n,h:s},r){let{sides:o,card:a,steps:l}=r,c=Math.min(s*.3,n*.4,Math.max(s*.2,s-o.length*s*.16)),h=c*.46,p=dp(i,t,e,n,h,r.up,r,{max:n*.6}),f=n-p-h*.6,u=j_(i,[`${l.more||l.label} ${a.at}`,`${a.at}/${a.of}`],h*.62,f);i.text(u,t+n,e+h/2,h*.62,{align:"right",max:f}),pp(i,t,e+h+c*.12,n,Math.max(3,c*.05),l,r.up.color);let d=e+h+c*.25,v={y:d,h:e+s-d},g=Math.min(v.h*.14,n*.11),m=Math.min((v.h-g)/o.length,n*.55),_=Math.min(m,n*.2)*.32,b=Math.max(...o.map(D=>i.wide(D.name,m*.32))),y=n<m*4.2||b*.55>n*.34-_*1.6&&m>n*.15,S=y?0:Math.min(n*.34,b+_*1.6),M=y?m*.6:m,x=M*(y?.62:.5),w=Math.min(n*.34,Math.max(...o.map(D=>i.wide(D.score,x)))+m*.4),A=Math.max(a.of,a.at),C=Math.max(13,M*.8),R=Math.max(1,Math.min(A,Math.floor((n-S-w)/C))),L=Math.max(0,Math.min(A-R,a.at-Math.ceil(R*.7))),I=(n-S-w)/R;for(let D=0;D<R;D+=1){let G=L+D+1,W=G===a.at;W&&i.fill(t+S+D*I,v.y,I,g+m*o.length,Te(r.up.color,.2)),i.text(G,t+S+(D+.5)*I,v.y+g*.5,Math.min(g*.52,I*.4),{align:"center",weight:W?900:600,color:W?$e:ii,max:I*.9})}let B=(a.lowest?Math.min:Math.max)(...o.map(D=>D.value??0));return o.forEach((D,G)=>{let W=v.y+g+m*G,V=y?W+m*.66:W+m/2;i.fill(t,W+m*.04,n,m*.92,D.up?i.across(t,0,n,Te(D.color,.5),Te(D.color,.1)):G%2?"rgba(222,228,245,.035)":"rgba(222,228,245,.065)"),i.fill(t,W+m*.04,Math.max(3,Math.min(m,n*.2)*.09),m*.92,D.color),D.out&&(i.c.globalAlpha=.4),y?si(i,r,D,t+_,W+m*.22,m*.2,{max:n-_*2,small:.72}):si(i,r,D,t+_,V,m*.32,{max:S-_*1.4,small:.72});for(let $=0;$<R;$+=1){let st=L+$,bt=D.up&&st+1===a.at&&a.now!==null&&a.now!==void 0,Bt=bt?a.now:D.card?.[st];if(Bt===void 0)continue;let J=a.lowest?Bt<=2:Bt>=4,[ct,At]=[t+S+($+.5)*I,Math.min(M*.66,I*.84)];J&&i.round(ct-At/2,V-At/2,At,At,a.lowest&&Bt===1?At/2:At*.12,bt?$e:Te(D.color,.92)),i.text(Bt,ct,V,At*.54,{align:"center",color:J?bi:bt?$e:"rgba(245,247,252,.8)",max:At*.84})}i.text(D.score,t+n-m*.2,V,x,{align:"right",color:D.value===B?$e:"rgba(245,247,252,.72)",max:w-m*.3}),i.c.globalAlpha=1}),null}function ty(i,{x:t,y:e,w:n,h:s},r){let o=r.throws.length,a=Math.min(s/o,s*.36),l=e+(s-a*o)/2,c=Math.max(40,...r.throws.map(h=>h.distance??0));return r.throws.forEach((h,p)=>{let[f,u]=[l+p*a,l+(p+.5)*a];i.fill(t,f+a*.05,n,a*.9,h.up?i.across(t,0,n,Te(h.color,.55),Te(h.color,.12)):"rgba(222,228,245,.05)"),i.fill(t,f+a*.05,Math.max(4,a*.07),a*.9,h.color);let d=Math.min(a*.3,n*.07),v=h.up&&!r.paused?h.bed?r.extra:r.one:"",g=h.bed?i.wide(h.text,d*1.1,{max:n*.4})+d*(h.leads?1.9:.6):h.up&&!v?n*.48:0;if(si(i,r,h,t+a*.24,u-(h.bed||v?a*.13:0),d,{max:n-a*.5-g}),v&&i.text(v,t+a*.24,u+a*.24,d*.86,{max:n-a*.5}),h.bed){let m=h.distance===null?.5:Math.max(.03,1-h.distance/c);v||(i.fill(t+a*.24,u+a*.2,n-a*.5,a*.07,yo),i.fill(t+a*.24,u+a*.2,(n-a*.5)*m,a*.07,h.leads?$e:h.color)),i.text(h.text,t+n-a*.24,u-a*.13,d*1.1,{align:"right",color:h.leads?$e:ii,max:n*.4}),h.leads&&i.text("\u2605",t+n-a*.34-i.wide(h.text,d*1.1,{max:n*.4}),u-a*.13,d*.8,{align:"right",color:h.color})}else h.up&&!v&&i.text(r.paused?r.note:"\u25B6 BULL",t+n-a*.24,u,d,{align:"right",color:h.color,max:n*.45})}),null}var gp={en:{round:"Round",hole:"Hole",inning:"Inning",goal:"Goal",togo:"To go",targets:"Targets",finish:"Finish",visit:"Visit",rate:"Success",darts:"Darts",best:"Best",versus:"vs",tonight:"Tonight",live:"Live",replay:"Replay",next:"Next",match:"For the match",leg:"For the leg",set:"For the set",missed:"missed by",record:"Board record",average:"Average",checkout:"Checkout",winner:"Winner",again:"Again",darts_in:"in {count} darts",out:"Out",life:"Life lost",killer:"Killer",halved:"Halved",back:"Back to zero",closed:"Closed",throws:"throws first",tie:"All square",draw:"Draw",party:"Big Show",highest:"Highest finish",thanks:"Good night",max:"One hundred and eighty",second:"again",third:"unstoppable",leaves:"leaves",paused:"Board paused",become:"Hit your {bed} to be a killer",own:"Hit your {bed}",mark:["No marks","mark","marks"],stroke:["No strokes","stroke","strokes"],run:["No runs","run","runs"]},de:{round:"Runde",hole:"Loch",inning:"Inning",goal:"Ziel",togo:"Noch",targets:"Ziele",finish:"Finish",visit:"Aufnahme",rate:"Quote",darts:"Darts",best:"Bestwert",versus:"gegen",tonight:"Heute Abend",live:"Live",replay:"Replay",next:"Als N\xE4chstes",match:"Zum Match",leg:"Zum Leg",set:"Zum Satz",missed:"daneben um",record:"Board-Rekord",average:"Average",checkout:"Checkout",winner:"Sieger",again:"Noch mal",darts_in:"in {count} Darts",out:"Raus",life:"Leben verloren",killer:"Killer",halved:"Halbiert",back:"Zur\xFCck auf null",closed:"Zu",throws:"wirft zuerst",tie:"Unentschieden",draw:"Unentschieden",party:"Big Show",highest:"H\xF6chstes Finish",thanks:"Gute Nacht",max:"Hundertachtzig",second:"schon wieder",third:"nicht zu stoppen",leaves:"Rest",paused:"Board pausiert",become:"Triff dein {bed}, dann bist du Killer",own:"Triff dein {bed}",mark:["Keine Marks","Mark","Marks"],stroke:["Kein Schlag","Schlag","Schl\xE4ge"],run:["Keine Runs","Run","Runs"]},es:{round:"Ronda",hole:"Hoyo",inning:"Entrada",goal:"Meta",togo:"Faltan",targets:"Objetivos",finish:"Cierre",visit:"Turno",rate:"\xC9xito",darts:"Dardos",best:"R\xE9cord",versus:"vs",tonight:"Esta noche",live:"En vivo",replay:"Repetici\xF3n",next:"Ahora",match:"Por el partido",leg:"Por la pierna",set:"Por el set",missed:"por",record:"R\xE9cord de la diana",average:"Media",checkout:"Cierre",winner:"Ganador",again:"Otra vez",darts_in:"en {count} dardos",out:"Fuera",life:"Vida perdida",killer:"Killer",halved:"A la mitad",back:"Vuelta a cero",closed:"Cerrado",throws:"empieza",tie:"Empate",draw:"Empate",party:"Big Show",highest:"Mayor cierre",thanks:"Buenas noches",max:"Ciento ochenta",second:"otra vez",third:"imparable",leaves:"deja",paused:"Diana en pausa",become:"Acierta tu {bed} y ser\xE1s killer",own:"Acierta tu {bed}",mark:["Sin marcas","marca","marcas"],stroke:["Sin golpes","golpe","golpes"],run:["Sin carreras","carrera","carreras"]},fr:{round:"Tour",hole:"Trou",inning:"Manche",goal:"But",togo:"Reste",targets:"Cibles",finish:"Finish",visit:"Vol\xE9e",rate:"R\xE9ussite",darts:"Fl\xE9chettes",best:"Record",versus:"contre",tonight:"Ce soir",live:"En direct",replay:"Ralenti",next:"\xC0 suivre",match:"Pour le match",leg:"Pour le leg",set:"Pour le set",missed:"manqu\xE9 de",record:"Record de la cible",average:"Moyenne",checkout:"Checkout",winner:"Vainqueur",again:"Encore",darts_in:"en {count} fl\xE9chettes",out:"\xC9limin\xE9",life:"Vie perdue",killer:"Killer",halved:"Divis\xE9 par deux",back:"Retour \xE0 z\xE9ro",closed:"Ferm\xE9",throws:"commence",tie:"\xC9galit\xE9",draw:"Match nul",party:"Big Show",highest:"Meilleur finish",thanks:"Bonne nuit",max:"Cent quatre-vingts",second:"encore",third:"inarr\xEAtable",leaves:"laisse",paused:"Cible en pause",become:"Touchez votre {bed} pour devenir killer",own:"Touchez votre {bed}",mark:["Aucune marque","marque","marques"],stroke:["Aucun coup","coup","coups"],run:["Aucun point","point","points"]},nl:{round:"Ronde",hole:"Hole",inning:"Inning",goal:"Doel",togo:"Nog",targets:"Doelen",finish:"Finish",visit:"Beurt",rate:"Succes",darts:"Darts",best:"Beste",versus:"tegen",tonight:"Vanavond",live:"Live",replay:"Herhaling",next:"Hierna",match:"Voor de match",leg:"Voor de leg",set:"Voor de set",missed:"ernaast",record:"Bordrecord",average:"Gemiddelde",checkout:"Checkout",winner:"Winnaar",again:"Nog eens",darts_in:"in {count} darts",out:"Uit",life:"Leven kwijt",killer:"Killer",halved:"Gehalveerd",back:"Terug naar nul",closed:"Dicht",throws:"begint",tie:"Gelijk",draw:"Gelijkspel",party:"Big Show",highest:"Hoogste finish",thanks:"Welterusten",max:"Honderdtachtig",second:"alweer",third:"niet te stoppen",leaves:"rest",paused:"Bord pauzeert",become:"Raak je {bed} en je bent killer",own:"Raak je {bed}",mark:["Geen marks","mark","marks"],stroke:["Geen slagen","slag","slagen"],run:["Geen runs","run","runs"]}},lc=i=>({...gp.en,...gp[String(i).slice(0,2)]});var ey=(i,t)=>t[((i.players?.[0]??i).seat-1)%t.length]??t[0],Ze=i=>i!=null;function cc(i,t,e){let{game:n,match:s,visit:r}=i,o={...lc(t.language),format:d=>t.number(d,1)},a=n.sides.map(d=>({key:d.key,name:d.name,color:ey(d,e.seats),up:d.up,won:d.won,out:d.out,score:Ze(d.score)?t.number(d.score):null,value:d.score,legs:d.legs,sets:d.sets,marks:d.marks,lives:d.lives,number:d.number,killer:d.killer,card:d.scorecard,left:d.left,done:d.done,average:d.players?.[0]?.average??null,mpr:d.players?.[0]?.mpr??null})),l=a.find(d=>d.up)??a.find(d=>d.won)??a[0],c={kind:n.kind,mode:n.mode,name:n.name,sides:a,up:l,alone:a.length===1,most:n.maxPlayers,legs:s!==null&&s.legsToWin>1,sets:s!==null&&s.setsToWin>1,over:n.over,note:n.note,short:n.shortNote,noteKind:n.noteKind??"info",stakes:ds(i),result:s?.result??null,bust:r.bust,chips:[],advice:null,number:l?.score??null,label:"",stats:[],steps:null,target:null,next:n.next?.name??null,say:o},h=(d,v)=>Ze(v)&&v!=="\u2013"&&c.stats.push([d,String(v)]);Ze(r.scored)&&r.scored>0&&(c.gain=`+${t.number(r.scored)}`);let p=l?.average;if(Ze(p)&&h("\xD8",t.number(p,1)),Ze(l?.mpr)&&h("MPR",t.number(l.mpr,2)),n.route?.length&&!r.bust&&(c.chips=n.route.map(d=>t.bed(d))),Ze(n.target)&&(c.target=t.target(n.target)),n.mode==="x01")c.rows=null,n.rounds?c.steps={at:Math.min(n.round,n.rounds),of:n.rounds,label:o.round}:c.alone&&h(o.round,n.round),c.alone&&s&&h(t.t("score_legs"),l.legs);else if(n.mode==="cricket"){let d={any_bull:"B",any_double:"D",any_treble:"T",three_in_a_bed:"3\xD7"};c.rows=n.rows.map(v=>({name:v.name,short:d[v.target]??v.name,dead:v.dead,open:v.target===null})),c.aimRow=n.aimRow,c.lowest=n.lowestWins}else n.mode==="bull_off"?(c.one=n.dart===void 0?"":n.note,c.extra=n.dart&&n.noteKind==="info"?n.note:"",c.throws=n.throws.map(d=>({name:d.player.name,color:e.seats[(d.player.seat-1)%e.seats.length],bed:d.bed,text:Ze(d.distance)?`${t.number(d.distance,1)} mm`:d.bed?t.bed(d.bed):"",distance:d.distance,leads:d.leads,up:d.player.up}))):n.mode==="party"?(Ze(n.rounds)&&(c.steps={at:Math.min(n.round,n.rounds),of:n.rounds,label:o[n.kind==="golf"?"hole":n.kind==="baseball"?"inning":"round"],more:n.playoff?t.t("playoff"):""}),(n.kind==="golf"||n.kind==="baseball")&&(c.card={of:n.rounds,at:n.round,now:r.scored,lowest:n.lowestWins}),n.kind==="gotcha"&&(h(o.goal,n.goal),Ze(l?.left)&&h(o.togo,l.left)),n.kind==="round_the_world"&&(c.steps={at:l?.done??0,of:n.targets,label:o.targets}),n.kind==="killer"&&(c.owners=Object.fromEntries(a.filter(d=>d.number&&!d.out).map(d=>[`D${d.number}`,d.color])),l?.killer&&(c.short=c.note.split(" \u2013 ").pop()))):n.mode==="training"?(n.plan&&(c.plan=n.plan),Ze(n.steps)&&(c.steps={at:Math.min(n.done+(n.over?0:1),n.steps),of:n.steps,label:""}),Ze(n.goal)?(c.number=t.number(n.remaining),c.label=`${o.finish} ${n.goal}`,h(o.visit,`${n.attempt.visit}/${n.attempt.visits}`)):Ze(n.points)&&(c.number=t.number(n.points)),Ze(n.hitRate)&&h(t.t("drill_hits"),t.percent(n.hitRate)),Ze(n.rate)&&h(o.rate,t.percent(n.rate)),Ze(n.average)&&h("\xD8",t.number(n.average,1)),Ze(n.thrown)&&h(o.darts,n.thrown),Ze(n.best)&&h(o.best,t.number(n.best)),n.success&&(c.good=!0)):c.target=Ze(n.target)?c.target:null;let f=i.darts.map(d=>t.bed(d.bed));c.slots=n.over&&!f.length?[]:[0,1,2].map(d=>f[d]??""),r.done&&!r.bust&&!c.result&&n.next&&!c.alone&&(c.note=c.short=`${o.next} \u25B6 ${n.next.name}`);let u=r.done||n.over?[]:c.chips.length?c.chips.slice(0,3-f.length):c.target?[c.target]:[];if(u.length&&(c.advice={beds:u,leaves:c.chips.length&&n.leaves?`${o.leaves} ${t.number(n.leaves)}`:""},c.kind==="killer"?Object.assign(c,{note:o.become.replace("{bed}",u[0]),short:o.own.replace("{bed}",u[0])}):c.noteKind==="aim"&&(c.note=c.short="")),c.shape=c.card?"card":c.rows?.length>8?"table":null,Yl(i)&&!c.result&&!n.over){let[d,...v]=o.paused.split(" ");Object.assign(c,{paused:!0,aimRow:-1,note:o.paused,short:o.paused,noteKind:"paused",advice:{beds:[d],leaves:v.join(" ")}})}return c}function vp({game:i,match:t}){if(t?.stakes)return 1;if(i.mode==="x01"){let e=Math.min(...i.sides.map(n=>n.remaining));return i.leaves===0?.9:e<=60?.85:e<=110?.72:e<=170?.55:Math.max(0,.45-(e-170)/700)}return i.mode==="cricket"?Math.max(...i.sides.map(e=>e.marks.reduce((n,s)=>n+s,0)/(e.marks.length*3))):i.kind==="killer"?i.phase==="choose"?0:1-(i.sides.reduce((n,s)=>n+s.lives,0)-1)/(i.sides.length*3):i.kind==="gotcha"?Math.max(...i.sides.map(e=>1-e.left/i.goal)):i.kind==="round_the_world"?Math.max(...i.sides.map(e=>e.done/i.targets)):typeof i.rounds=="number"?Math.min(1,i.round/i.rounds):typeof i.steps=="number"?i.done/i.steps*.7:.3}var xp=[["layer1",.7,.4],["layer2",0,.58],["layer3",.5,.78]];var ar={};n0(ar,{bust:()=>Np,finish:()=>Lp,half:()=>Fp,leg:()=>Ip,max:()=>yp,out:()=>Up,ton:()=>Dp,trick:()=>Cp,walkon:()=>Mc,winner:()=>wp,word:()=>Pp});var hc=class{constructor(t){let e=(n,s,r,o={})=>new Ie({color:n,metalness:1,roughness:s,envMap:t.texture,envMapIntensity:r,...o});this.gold=e("#ffb03a",.13,1.25,{emissive:"#ff8a10",emissiveIntensity:.05}),this.goldSide=e("#8f4c0a",.26,.8),this.silver=e("#dfe5f0",.16,1.4,{emissive:"#8fa8ff",emissiveIntensity:.03}),this.silverSide=e("#666f82",.28,1),this.red=e("#ff3a2e",.24,1.3,{emissive:"#ff1a08",emissiveIntensity:.35}),this.redSide=e("#7a120c",.35,.9),this.black=e("#24262e",.3,1);for(let n of[this.gold,this.silver,this.red])n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOwn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOwn = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; float mHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float mNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mHash(i), mHash(i + vec2(1., 0.)), f.x), mix(mHash(i + vec2(0., 1.)), mHash(i + vec2(1., 1.)), f.x), f.y); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + .035 * mNoise(vOwn.xy * vec2(3., 120.)) + .03 * mNoise(vOwn.xy * 190.);").replace("#include <normal_fragment_maps>","normal = normalize(normal + (viewMatrix * vec4((vOwn.x - .45) * .16, (vOwn.y - .5) * .62, 0., 0.)).xyz * step(.5, abs(normal.z)) + vec3(mNoise(vOwn.xy * 4.) - .5, mNoise(vOwn.xy * 4. + 9.) - .5, 0.) * .03);")}}own(t){this.mine??=[this.silver.clone(),this.silverSide.clone()];let[e,n]=this.mine;return e.onBeforeCompile=this.silver.onBeforeCompile,e.color.set(t).lerp(new wt("#ffffff"),.12),e.emissive.set(t),e.emissiveIntensity=.12,n.color.set(t).multiplyScalar(.4),this.mine}shine(t){for(let e of Object.values(this).flat())e.envMapRotation?.set?.(0,t,0)}destroy(){for(let t of Object.values(this).flat())t.dispose?.()}},uc=class{constructor(t,e,{front:n,side:s,deep:r=.34,edge:o=.035,space:a=.03,steps:l=5}={}){this.group=new et;let{signs:c,width:h}=t.line(e,a);this.width=h,this.letters=[];for(let{sign:p,x:f,width:u}of c){let d=t.body(p,{deep:r,edge:o,steps:l}),v=new et;if(v.position.set(f+u/2-h/2,0,0),v.home=v.position.clone(),v.wide=u,d){let g=new Wt(d,[n,s??n]);g.position.set(-u/2,0,0),g.castShadow=!0,g.receiveShadow=!0,v.add(g)}this.letters.push(v),this.group.add(v)}}fit(t,e){return Math.min(e,t/Math.max(.5,this.width))}fill(t,e,n=0){return this.size=this.fit(t,e),this.rise=this.size+(Math.min(e,this.size*1.55)-this.size)*n,this.group.scale.set(this.size,this.rise,this.size),this}};var Ne=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Vn=(i,t,e)=>Ne((i-t)/(e-t)),Gt=(i,t=0,e=1)=>{let n=Vn(i,t,e);return n*n*(3-2*n)},kt=(i,t=0,e=1,n=3)=>1-Math.pow(1-Vn(i,t,e),n),Ee=(i,t=0,e=1,n=3)=>Math.pow(Vn(i,t,e),n),z=(i,t,e)=>i+(t-i)*e,ut=(i,t,e=6)=>i<t?0:Math.exp(-(i-t)*e),gs=(i,t,e,n=.12)=>{let s=Vn(i,t,e);if(s<.7)return Math.pow(s/.7,2);let r=(s-.7)/.3;return 1-Math.sin(r*Math.PI)*n},fn=({wide:i},t,e=27)=>2*t*Math.tan(e*Math.PI/360)*i*.93,Mi=({tall:i},t)=>t.map(([e,n,s])=>[z(e,Math.sign(e)*Math.min(1.75,.55+Math.abs(e)*.22),i),z(n,.7,i),s]),Si=({tall:i},t)=>t.map(([e,n,s])=>[z(e,e*.32,i),n,z(s,s*.6-.8,i)]),Cn=.125,_p=.18,fc=class{constructor(t){this.stage=t,this.metals=new hc(t.world),this.paper=new go(t.quality>2?1800:900),this.rain=new go(t.quality>2?1300:600),this.rain.uniforms.mode.value=1,this.sparks=new vo(t.quality>2?1e3:500,8),this.more=new vo(t.quality>2?900:500,31),this.fire=new jl(8),this.rays=new Ql,this.smoke=new tc,this.things=[this.paper,this.rain,this.sparks,this.more,this.fire,this.rays,this.smoke];for(let e of this.things)t.scene.add(e.mesh);this.from=new U,this.to=new U}word(t,e="gold",n={}){return new uc(this.stage.letters,t,{front:this.metals[e],side:this.metals[`${e}Side`],...n})}colors(...t){for(let e of[this.paper,this.rain])e.uniforms.colors.value.forEach((n,s)=>n.set(t[s%t.length]));this.smoke.uniforms.color.value.set(t[0])}clear(){for(let t of this.things)t.mesh.visible=!1}destroy(){for(let{mesh:t}of this.things)t.removeFromParent(),t.geometry.dispose(),t.material.dispose();this.metals.destroy()}};var ny=i=>{let t=i.filter(e=>e.x!==null&&e.x!==void 0);return t.length?[t.reduce((e,n)=>e+n.x,0)/t.length,t.reduce((e,n)=>e+n.y,0)/t.length]:[0,.606]};function yp(i,{darts:t,name:e,color:n,count:s=1,version:r=0,record:o=null}){let{stage:a,set:l,desk:c}=i,{view:h,board:p}=a,f=r%3,{tall:u}=i,d=z(13.6,13,u),v=l.word("180","gold",{deep:.42,edge:.045,space:.02}).fill(Math.min(6.4,fn(i,d-2.1)),2.3,u),{size:g,rise:m}=v;a.props.add(v.group);let _=z(1.22,Math.min(1.3,fn(i,d+.6)/3.24),u),b=z(1.02,1.95,u);p.group.position.set(0,b,-.6),p.group.scale.setScalar(_);let[y,S]=ny(t),M=[y*_,b+S*_,-.6];i.pose(t,n,2),c.colors("#ffa51f",i.theme.second,!0),l.colors("#ffb52e","#fff4d6",n,"#ffd98a"),p.glow({T20:[3.2,1.5,.3,1]}),ei(a.wall,o??"180","#ffb63d");let x=[.98,1.52,1.78][f],w=[[x,x+.012,x+.024],[.56,1.04,x],[x,x,x]][f];return l.fire.set(Mi(i,[[-4.6,-1.6,x],[4.6,-1.6,x+.03],[-3.1,-3.2,x+.13],[3.1,-3.2,x+.16],...s>1?[[-6,.4,x+.55],[6,.4,x+.6]]:[],...s>2?[[-4.6,-1.6,x+1.5],[4.6,-1.6,x+1.5]]:[]])),{show:[...v.letters.map((A,C)=>({of:A,from:w[C]})),{...p.whole,from:x}],long:6.4+(s-1)*.8,sounds:[[.1,"dart1"],[x-.86,"rise"],...f===1?w.slice(0,2).map(A=>[A,"boom"]):[],[x,`max${["",2,3][f]}`]],at(A){i.fly(2,t[2]??{bed:"T20",x:.03,y:.6},{part:Ne(A/.13),after:Math.max(0,A-.13),near:!0});let C=f===0?Ee(A,.3,x,2.2):f===1?A<.32?0:1:Ee(A,x-.3,x,2),R=A-x,L=R>0?R:0,I=[M[0]+(.62-A*.35)*z(1,.35,u),M[1]-z(.42,.8,u)+A*.1,1.15-A*.12],F=z(.62,.72,u),B=[Math.sin(L*.24+.12)*z(3.1,1.1,u)*(R>0?kt(R,0,1.4,2):0),.35+L*.17,d-1.4+1.4*kt(R,0,.7)-L*.18],D=R>1.75&&R<3.5;if(h.from.set(z(I[0],B[0],C),z(I[1],B[1],C),z(I[2],B[2],C)),h.to.set(z(M[0]-.05,0,C),z(M[1]-.02,F+L*.02,C),z(M[2],0,C)),h.low=Cn*u*C,h.fov=z(34,27,C)+5*ut(A,x,5),h.roll=z(-.12,0,C)+Math.sin(L*.4)*.012,f===1&&A>.32&&R<0){let V=A<w[0]+.24?0:A<w[1]+.24?1:2,$=A-(V?w[V-1]+.24:.32),st=(V-1)*g*.78;h.shot=V+1,h.from.set(st+((V-1)*1.6+$*.5)*z(1,.3,u),-1.2,z(7.4,6.4,u)),h.to.set(st*.7,z(-.5,.1,u),1.6),h.fov=34,h.roll=(V-1)*-.06}else if(f===2&&C<1){let V=z(-.95,.95,Gt(A,.1,x)),$=[M[0]+Math.sin(V)*1.35,M[1]-.12+A*.08,M[2]+.28+Math.cos(V)*1.25];h.from.set(z($[0],B[0],C),z($[1],B[1],C),z($[2],B[2],C)),h.to.set(z(M[0],0,C),z(M[1],F,C),z(M[2]+.3,0,C)),h.fov=z(36,27,C),h.roll=V*.12*(1-C)}if(D){let V=R-1.75;h.shot=4,h.from.set((1.5-V*.5)*z(1,.5,u),z(-1.3+V*.06,1.7+V*.1,u),z(16.4,d,u)-V*.3),h.to.set(.1,z(.75,.55,u),0),h.fov=27}else if(R>=3.5){let V=R-3.5,$=(.62-V*.2)*z(1,.5,u);h.shot=5,h.from.set(Math.sin($)*10.5,-.7+V*.12,2.1+Math.cos($)*9.2),h.to.set(0,z(-.15,.75,u),z(1.6,.6,u)),h.fov=z(24,30,u),h.roll=-.03+V*.01}h.shake=.5*ut(A,.13,9)+2.6*ut(A,x,4.2)+(f===1?1.4*(ut(A,w[0],6)+ut(A,w[1],6)):0),v.letters.forEach((V,$)=>{let st=w[$]-.35+(f===1?.06:$*.03),bt=Ee(A,st,w[$],2.4),Bt=ut(A,w[$],7)*Math.sin(Math.max(0,A-w[$])*34+$);V.position.y=z(9,0,bt)/m+Bt*.012,V.rotation.set((1-bt)*-.9+Bt*.018,(1-bt)*($-1)*.5,0),V.visible=A>st-.05}),v.group.position.set(0,H,2.1),l.metals.shine(1.1+L*.42+C),c.cue(A<x-.1?"leg":"party",{pace:A<x?7:16,more:A<x-.1?{key:7,keyWide:.4,close:.6,dark:.75,spot:0,exposure:1,env:.5,split:.004}:{exposure:1,env:.4,key:6,keyWide:.5,split:.0022,words:.6,wild:1},mode:R<1.75?"up":R<3.5?"people":"cross"}),c.kick=ut(A,x,5);let{set:G}=a.film;a.tubes.uniforms.kick.value=2.4*ut(A,x,1.7),G.shock.value=[.5,.36,.05+kt(R,0,.62,2)*1.3,R>0&&R<.62?.055*(1-R/.62):0],G.shock2.value=A>.13&&A<.5?[.5,.52,(A-.13)*2.2,.03*(1-(A-.13)/.37)]:[0,0,0,0],a.floor.uniforms.wave.value=[0,1.6,Math.max(0,R)*9,R>0?2.6*Math.exp(-R*2):0],p.crown.uniforms.hit.value=[0,A<x?A-.13:(A-x)%.95,1.6,.12*Gt(A,x,x+.2)],c.white=.32*ut(A,x,9),l.rays.uniforms.color.value.set("#7aa2ff"),l.rays.set(0,.9,-1.4,17,.2*Gt(A,x,x+.25)*(1-.45*Vn(A,2,4)),kt(R,0,.8));let W=f===1&&A<x?A>=w[1]?1:A>=w[0]?0:-1:-1;W>=0?l.sparks.burst((W-1)*g*.8,H+.05,2.3,{fast:8,wide:1.4,fall:7,life:.8,way:[0,.7,.4],size:1.1}).at(A-w[W]):A<x?l.sparks.burst(M[0],M[1],M[2]+.06,{fast:3.6,wide:1.1,fall:f===2?.5:3,life:.7,size:.7}).at((A-.13)*(f===2?.2:1)):l.sparks.burst(0,H+.1,2.3,{fast:11,wide:1.5,fall:7,life:1.5,way:[0,.8,.35],size:1.5}).at(R),l.smoke.uniforms.from.value.set(0,H,2.2),l.smoke.at(R),l.fire.at(A),l.paper.at(R-.02),l.more.fountain(Si(i,[[-5.6,H,.4],[5.6,H,.4],[-7,H,-2.4],[7,H,-2.4]]),{long:2.4+s,fast:9.5}).at(R-.28),(s>1||f===2||o)&&l.rain.at(R-.9),R>.7&&i.titles.third("max",e,n,[s>1?`${s} \xD7 180`:i.say.max],o)},end(){v.group.removeFromParent()}}}var dc=class{constructor(t,e){this.world=t,this.letters=e,this.paints=new Map,this.shapes=new Map}paint(t,{rough:e=.32,metal:n=0,light:s=.9,glow:r=0,double:o=!1,clear:a=0}={}){if(a){let l=this.paint2(t,e,n,s,r);return Object.assign(l,{transparent:!0,opacity:a,depthWrite:!1}),l}if(o){let l=this.paint2(this.golden?"#ffb03a":t,e,this.golden?1:n,s,r);return l.side=Ae,l}return this.golden?this.paint2("#ffb03a",.16,1,1.25,0):this.paint2(t,e,n,s,r)}paint2(t,e,n,s,r){let o=[t,e,n,s,r].join();return this.paints.has(o)||this.paints.set(o,new Ie({color:t,roughness:e,metalness:n,envMap:this.world.texture,envMapIntensity:s,emissive:t,emissiveIntensity:r})),this.paints.get(o)}keep(t,e){return this.shapes.has(t)||this.shapes.set(t,e()),this.shapes.get(t)}mesh(t,e,[n,s,r]=[0,0,0],o=[0,0,0],a=1){let l=new Wt(t,e);return l.position.set(n,s,r),l.rotation.set(...o),Array.isArray(a)?l.scale.set(...a):l.scale.setScalar(a),l.castShadow=l.receiveShadow=!0,l}ball(t,e,n,s){return this.mesh(this.keep("ball",()=>new Fi(1,32,20)),e,n,void 0,Array.isArray(s)?s.map(r=>r*t):t*(s??1))}rod(t,e,n,s,r,o=t){return this.mesh(this.keep(`rod${(o/t).toFixed(2)}`,()=>new ln(o/t,1,1,24)),n,s,r,[t,e,t])}pill(t,e,n,s,r){return this.mesh(this.keep(`pill${(e/t).toFixed(1)}`,()=>new Dr(1,e/t,8,20)),n,s,r,t)}ring(t,e,n,s,r,o=Math.PI*2){return this.mesh(this.keep(`ring${(e/t).toFixed(2)}|${o}`,()=>new ss(1,e/t,14,48,o)),n,s,r,t)}box(t,e,n,s,r,o){return this.mesh(this.keep("box",()=>new vn(1,1,1)),s,r,o,[t,e,n])}slab(t,e,n,s,r,o,a){let l=this.keep(`slab${t}`,()=>{let c=new pi,h=[];s(c,()=>{let f=new ns;return h.push(f),f}),c.holes.push(...h);let p=new Vr(c,{depth:Math.max(.001,e-n*2),bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:18,steps:1});return p.translate(0,0,-(e-n*2)/2),p});return this.mesh(l,r,o,a)}brick(t,e,n,s,r,o,a,l=Math.min(n,s)*.35){return this.slab(`${t}|${e}|${n}|${s}`,n,l,c=>Mo(c,t-l*2,e-l*2,s-l),r,o,a)}turned(t,e,n,s,r){return this.mesh(this.keep(`turned${t}`,()=>new mi(e.map(([o,a])=>new it(o,a)),36)),n,s,r)}eyes(t,e,{lid:n=null}={}){let s=new et,r=this.paint2("#ffffff",.18,0,.7,.12),o=this.paint2("#08080a",.12,0,1,0);s.pupils=[],s.lids=[];for(let a of[-1,1]){let l=new et;l.position.x=a*e*.5,l.add(this.ball(t,r,[0,0,0],[1,1.12,.62]));let c=new et;if(c.add(this.ball(t*.46,o,[0,0,t*.5],[1,1.1,.5]),this.ball(t*.13,r,[t*.15,t*.2,t*.7],[1,1,.5])),l.add(c),n){let h=new Wt(this.keep("lid",()=>new Fi(1,28,12,0,Math.PI*2,0,Math.PI/2)),n);h.scale.set(t*1.08,t*1.2,t*.72),h.rotation.x=-1.2,l.add(h),s.lids.push(h)}s.pupils.push(c),s.add(l)}return s.look=(a,l)=>{for(let c of s.pupils)c.position.set(a*t*.42,l*t*.5,0)},s.shut=(a,l=0)=>s.lids.forEach((c,h)=>c.rotation.set(-1.35+a*1.5,0,(h?-1:1)*l)),s}sign(t,e,n,{deep:s=.06,edge:r=.012}={}){let o=new et,{signs:a,width:l}=this.letters.line(t,.02);for(let{sign:c,x:h}of a){let p=this.letters.body(c,{deep:s,edge:r,steps:2});p&&o.add(this.mesh(p,n,[h-l/2,-.5,0]))}return o.scale.setScalar(e),o}destroy(){for(let t of[...this.paints.values(),...this.shapes.values()])t.dispose()}};function Mo(i,t,e,n){let[s,r]=[t/2,e/2];i.moveTo(-s+n,-r),i.lineTo(s-n,-r),i.quadraticCurveTo(s,-r,s,-r+n),i.lineTo(s,r-n),i.quadraticCurveTo(s,r,s-n,r),i.lineTo(-s+n,r),i.quadraticCurveTo(-s,r,-s,r-n),i.lineTo(-s,-r+n),i.quadraticCurveTo(-s,-r,-s+n,-r)}function Hn(i,{from:t,speed:e,floor:n,fall:s=9,bounce:r=.42,times:o=4}){let[a,l,c]=[t[1],e[1],Math.max(0,i)],[h,p]=[0,1];for(let f=0;;f+=1){let u=(l+Math.sqrt(Math.max(0,l*l+2*s*(a-n))))/s;if(c<=u||f>=o){let d=f>=o,v=d?n:a+l*c-.5*s*c*c;h+=d?0:c*p;let g=f===0?1:c/.12;return{x:t[0]+e[0]*h,y:v,z:t[2]+e[2]*h,press:f>0?Math.max(0,1-g)*Math.pow(r,f-1):0,rest:d,turn:h,bounced:f}}c-=u,h+=u*p,p*=.72,l=(s*u-l)*r,a=n}}var dn=Math.PI*2,bp=(i,t,e=0)=>Math.sin(i*t+e);function iy(i,t,e="#ff3b3b"){let n=new et,s=i.paint(e,{rough:.3}),r=i.paint("#17181d",{rough:.25}),o=i.paint("#ffb52e",{metal:1,rough:.14,light:1.4});if(t==="top"&&n.add(i.rod(.5,.06,r,[0,0,0]),i.rod(.3,.5,r,[0,.27,0]),i.rod(.31,.1,s,[0,.08,0])),t==="cap"&&n.add(i.ball(.32,s,[0,0,0],[1,.75,1]),i.brick(.42,.5,.05,.18,s,[0,0,.36],[Math.PI/2-.12,0,0])),t==="party"&&n.add(i.turned("cone",[[.28,0],[0,.72]],s),i.ball(.09,i.paint("#ffffff"),[0,.72,0])),t==="chef"&&n.add(i.rod(.27,.26,i.paint("#ffffff"),[0,.1,0]),i.ball(.36,i.paint("#ffffff"),[0,.36,0],[1,.62,1])),t==="crown"){n.add(i.turned("band",[[.3,0],[.33,0],[.36,.24],[.33,.24],[.3,0]],i.paint("#ffb52e",{metal:1,rough:.14,light:1.4,double:!0})));for(let a=0;a<6;a+=1){let l=a/6*dn;n.add(i.turned("spike",[[.1,0],[0,.24]],o,[Math.sin(l)*.33,.2,Math.cos(l)*.33]),i.ball(.05,s,[Math.sin(l)*.35,.12,Math.cos(l)*.35]))}}return n}function Se(i,{hair:t="#ff3b3b",glasses:e=!1,cheeks:n=!0,face:s="happy",hat:r=null}={}){let o=new et,a=new et;o.add(a);let l=i.paint("#f4f1ea",{rough:.24,light:.75}),c=i.paint("#17181d",{rough:.3}),h=i.paint("#c9ced8",{metal:1,rough:.18,light:1.2}),p=i.paint(t,{rough:.3});a.add(i.turned("tip",[[0,0],[.035,.1],[.05,.34],[.08,.36],[.08,.4],[0,.4]],h),i.turned("body",[[0,.36],[.12,.38],[.24,.5],[.33,.7],[.36,.92],[.32,1.12],[.2,1.26],[.1,1.31],[0,1.32]],l),i.rod(.075,.14,c,[0,1.36,0]));let f=_=>{_.moveTo(0,0),_.bezierCurveTo(.3,.06,.4,.28,.3,.56),_.bezierCurveTo(.2,.62,.06,.52,0,.4),_.lineTo(0,0)},u=new et;u.position.y=1.38;for(let _ of[.35,Math.PI-.35,Math.PI/2+.2,-Math.PI/2-.2])u.add(i.slab("leaf",.05,.02,f,p,[0,0,0],[0,_,0]));a.add(u);let d=i.eyes(.115,.27,{lid:l});d.position.set(0,.98,.31),a.add(d);let v=i.ring(.1,.022,c,[0,.8,.335],[.1,0,Math.PI],Math.PI),g=i.ball(.07,c,[0,.76,.33],[1,1.25,.4]);if(g.visible=!1,a.add(v,g),s==="proud"&&v.scale.set(.13,.08,.1),r){let _=iy(i,r,t);_.position.y=r==="cap"?1.22:1.3,u.visible=r==="cap",a.add(_),o.hat=_}if(n)for(let _ of[-1,1])a.add(i.ball(.055,i.paint("#ff9d9d",{rough:.5}),[_*.225,.82,.27],[1,.7,.4]));if(e)for(let _ of[-1,1])a.add(i.ring(.14,.022,c,[_*.135,.98,.4]));let m=[-1,1].map(_=>{let b=new et;return b.position.set(_*.31,.88,0),b.add(i.pill(.045,.24,l,[0,-.16,0]),i.ball(.075,l,[0,-.35,0])),b.side=_,a.add(b),b});return o.body=a,o.crest=u,o.eyes=d,o.arm=(_,b,y=0)=>m[_].rotation.set(-y,0,m[_].side*(.25+b*2.5)),o.both=(_,b)=>[0,1].forEach(y=>o.arm(y,_,b)),o.mouth=_=>{g.visible=_>.3,v.visible=!g.visible,g.scale.set(.07,.09*Math.max(.6,_),.03)},o.press=_=>a.scale.set(1+_*.45,1-_*.5,1+_*.45),o.both(0),o}var vs=(i,t,e,n="#22242c")=>{let s=new et;s.add(i.ring(t*.78,t*.24,i.paint(n,{rough:.55})),i.rod(t*.42,t*.3,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,0,0],[Math.PI/2,0,0]));for(let r=0;r<3;r+=1)s.add(i.box(t*1.3,t*.1,t*.1,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,0,0],[0,0,r*Math.PI/3]));return s.position.set(...e),s};function pc(i,t=1){let e=new et,n=i.paint("#f4f6fb",{rough:.7,light:.6});for(let[s,r,o]of[[-.75,0,.42],[-.25,.2,.6],[.35,.12,.52],[.85,-.04,.36],[0,-.12,.5]])e.add(i.ball(o,n,[s,r,0]));return e.scale.setScalar(t),e}function So(i,t,{w:e=1.6,h:n=.9,color:s="#ffffff",ink:r="#14151b",post:o=0,size:a=.56}={}){let l=new et;o&&l.add(i.rod(.06,o,i.paint("#9aa1ad",{metal:1,rough:.3}),[0,o/2,-.06])),l.add(i.brick(e,n,.12,.14,i.paint(s,{rough:.35}),[0,o+n/2,0]));let c=i.sign(t,n*a,i.paint(r,{rough:.5}),{deep:.06,edge:.01});return c.position.set(0,o+n/2,.09),l.add(c),l}function mc(i,t,e,{w:n=1.7,h:s=3}={}){let r=new et,o=i.paint("#f2ead9",{rough:.5});r.add(i.box(.18,s+.2,.3,o,[-n/2-.09,s/2,0]),i.box(.18,s+.2,.3,o,[n/2+.09,s/2,0]),i.box(n+.36,.2,.3,o,[0,s+.1,0])),r.add(i.box(n,s,.05,i.paint("#060608",{rough:.9}),[0,s/2,-.12]));let a=new et;a.position.set(-n/2,0,.04),a.add(i.brick(n-.04,s-.04,.12,.06,i.paint(t,{rough:.3}),[n/2,s/2,0])),a.add(i.ball(.09,i.paint("#ffc94d",{metal:1,rough:.2}),[n-.22,s*.46,.12]));let l=i.sign(e,.5,i.paint("#ffffff",{rough:.4}));return l.position.set(n/2,s*.76,.1),a.add(l),r.add(a),r.leaf=a,r}function wo(i,t,e){let n=new et,s=i.paint(t,{rough:.12,light:1.1});if(n.skin=i.turned("balloon",[[0,-1.02],[.1,-.98],[.5,-.72],[.9,-.2],[.98,.25],[.8,.72],[.45,.96],[0,1.04]],s),n.add(n.skin,i.turned("knot",[[0,-1.2],[.14,-1.18],[.05,-1.04],[.06,-.98],[0,-.98]],s)),e){let r=i.sign(e,.7,i.paint("#ffffff",{rough:.4}));r.position.set(0,.2,.96),n.add(r)}return n}function gc(i){let t=i.paint("#dfe4ea",{metal:1,rough:.12,light:1.5}),e=i.paint("#17181d",{rough:.35}),n=i.paint("#e8332a",{rough:.22}),s=new et;s.add(i.brick(2.5,1.55,1.3,.5,n,[0,.95,0]),i.brick(2.62,.3,1.42,.14,t,[0,.28,0]),i.brick(1.9,.2,.86,.1,t,[0,1.68,0]),i.box(1.7,.03,.2,e,[0,1.785,.2]),i.box(1.7,.03,.2,e,[0,1.785,-.2]),i.box(.08,.7,.12,e,[1.26,1.05,0]),i.rod(.1,.12,e,[-.9,.08,.45]),i.rod(.1,.12,e,[.9,.08,.45]));let r=i.brick(.34,.16,.3,.07,t,[1.42,.8,0]),o=i.eyes(.25,.62,{lid:n});return o.position.set(0,1.14,.68),s.add(r,o,i.ring(.22,.035,e,[0,.8,.67],[0,0,Math.PI],Math.PI)),{one:s,lever:r,eyes:o}}function Ao(i,t){let e=new et,n=i.paint("#d99a52",{rough:.5}),s=i.paint("#17181d",{rough:.3}),r=i.paint("#8a5526",{rough:.5}),o=new et,a=i.eyes(.17,.46,{lid:n});a.position.set(0,.2,.52);let l=[-1,1].map(f=>{let u=i.pill(.17,.42,r,[f*.62,.02,0],[0,0,f*.35]);return o.add(u),u}),c=Se(i,t);c.scale.setScalar(.62),c.position.set(-.55,-.28,.86),c.rotation.z=-Math.PI/2,o.add(i.ball(.66,n,[0,.08,0],[1,.95,.9]),i.ball(.36,i.paint("#f3dcb8",{rough:.5}),[0,-.18,.5],[1,.78,.9]),i.ball(.12,s,[0,-.02,.84],[1.2,.85,.8]),a,c),o.position.set(0,1.5,.75);let h=new et;h.position.set(0,1.15,-.95),h.add(i.pill(.09,.6,n,[0,.35,0]));let p=[[-.36,.55],[.36,.55],[-.36,-.6],[.36,-.6]].map(([f,u])=>{let d=i.pill(.15,.4,n,[f,.36,u]);return e.add(d),d});return e.add(i.pill(.52,1,n,[0,.95,-.1],[Math.PI/2,0,0]),i.ring(.42,.07,i.paint("#ff3b3b"),[0,1.22,.5],[1.1,0,0]),o,h),{one:e,head:o,eyes:a,ears:l,hero:c,tail:h,legs:p}}function vc(i){let t=new et,e=i.paint("#6b3b1f",{rough:.45}),n=i.paint("#f4ead2",{rough:.25}),s=i.paint("#ff9db0",{rough:.3}),r=i.paint("#17181d",{rough:.4}),o=new et,a=i.eyes(.17,.52,{lid:e});a.position.set(0,.24,.6),o.add(i.ball(.72,e,[0,0,0],[1,1.05,.9]),i.ball(.46,s,[0,-.42,.42],[1.1,.72,.7]),i.ball(.09,r,[-.18,-.38,.72],[1,1.2,.6]),i.ball(.09,r,[.18,-.38,.72],[1,1.2,.6]),i.ring(.17,.035,i.paint("#ffc933",{metal:1,rough:.15}),[0,-.62,.7]),a);for(let c of[-1,1])o.add(i.turned("horn2",[[0,.95],[.07,.7],[.14,.3],[.16,0],[0,0]],n,[c*.56,.5,0],[.1,0,c*-.95])),o.add(i.ball(.2,e,[c*.82,.2,0],[1.5,.7,.6]));o.position.set(0,1.55,1.25);let l=[[-.5,.75],[.5,.75],[-.5,-.85],[.5,-.85]].map(([c,h])=>{let p=new et;return p.position.set(c,.85,h),p.add(i.pill(.2,.55,e,[0,-.35,0]),i.rod(.21,.18,r,[0,-.76,0])),t.add(p),p});return t.add(i.ball(1,e,[0,1.45,-.1],[.92,.85,1.35]),o),{one:t,head:o,eyes:a,legs:l}}function To(i){let t=new et,e=i.paint("#e2b070",{rough:.25}),n=i.paint("#a8552b",{rough:.2}),s=[-1,1].map(o=>{let a=new et;return a.position.set(1.25,.85,o*.2),a.add(i.pill(.06,.6,e,[0,.3,0])),t.add(a),a}),r=s.map(o=>{let a=i.eyes(.17,.001,{lid:e});return a.children[1].visible=!1,a.position.set(0,.7,.05),a.rotation.y=.6,o.add(a),a});t.add(i.pill(.34,2,e,[0,.3,0],[0,0,Math.PI/2]),i.ball(.42,e,[1.15,.6,0],[.9,1.1,.8]),i.ball(.95,n,[-.25,1.15,0],[1,1,.62]));for(let o=0;o<3;o+=1)t.add(i.ring(.72-o*.24,.07,i.paint("#6e3216",{rough:.3}),[-.25,1.15,.42+o*.07]));return{one:t,stalks:s,eyes:r}}function Eo(i){let t=i.paint("#ffd21f",{rough:.16,light:1}),e=new et,n=i.eyes(.13,.36,{lid:t});return n.position.set(.08,1.12,.36),e.add(i.ball(.72,t,[-.1,.35,0],[1.2,.8,.95]),i.ball(.46,t,[.05,1,.1]),i.brick(.42,.14,.4,.07,i.paint("#ff7a1a",{rough:.25}),[.06,.92,.58]),n,i.ball(.26,t,[-.95,.62,0],[1,.7,.8])),{one:e,eyes:n}}function xc(i){let t=i.paint("#ff2412",{rough:.12,light:1.1}),e=new et,n=i.eyes(.15,.36,{lid:t});n.position.set(0,1.45,.42);let s=new et,r=i.paint("#101116",{rough:.05,light:1.8});return s.add(i.brick(.42,.26,.08,.1,r,[-.24,0,0]),i.brick(.42,.26,.08,.1,r,[.24,0,0]),i.box(.2,.05,.05,r,[0,.05,0])),s.position.set(0,1.45,.62),e.add(i.turned("chili",[[0,0],[.12,.16],[.3,.6],[.46,1.2],[.5,1.6],[.36,1.95],[0,2.02]],t),i.turned("stem",[[.3,0],[.12,.1],[.07,.4],[0,.42]],i.paint("#2fa34a"),[0,1.95,0],[0,0,.2]),n,s,i.ring(.14,.026,r,[0,1.12,.46],[0,0,Math.PI],Math.PI)),e.shades=s,e.eyes=n,e}function _c(i,t){let e=i.paint("#17181d",{rough:.35}),n=new et,s=i.paint(t,{rough:.22}),r=new et,o=i.sign("20",.92,i.paint("#17181d",{rough:.4}));o.position.set(0,.24,.26);let a=i.eyes(.13,.36,{lid:s});a.position.set(0,-.42,.24),r.add(i.rod(.98,.42,s,[0,0,0],[Math.PI/2,0,0]),o,a,i.ring(.13,.024,e,[0,-.6,.24],[0,0,Math.PI],Math.PI)),r.position.y=1.55;let l=[-1,1].map(h=>{let p=new et;return p.position.set(h*.4,-.86,0),p.add(i.pill(.07,.42,e,[0,-.24,0]),i.ball(.17,e,[0,-.52,.07],[1,.62,1.5])),r.add(p),p}),c=[-1,1].map(h=>{let p=new et;return p.position.set(h*.94,0,0),p.add(i.pill(.06,.4,e,[h*.26,0,0],[0,0,Math.PI/2]),i.ball(.13,i.paint("#ffffff"),[h*.56,0,0])),r.add(p),p});return n.add(r),{one:n,body:r,legs:l,arms:c,eyes:a}}function Co(i,{rocket:t=!1}={}){let e=new et,n=i.paint("#5fae3f",{rough:.35}),s=i.paint("#2e7d4f",{rough:.2}),r=new et,o=i.eyes(.15,.36,{lid:n});o.position.set(.2,.22,0),o.rotation.y=Math.PI/2-.5,r.add(i.ball(.34,n,[0,0,0],[1.1,.95,1]),o),r.position.set(1.35,.72,0);let a=[[-.7,.55],[.7,.55],[-.7,-.55],[.7,-.55]].map(([l,c])=>i.ball(.24,n,[l,.2,c],[1,.85,1]));return e.add(i.ball(1,s,[0,.42,0],[1.15,.85,.95]),i.ring(1.04,.1,n,[0,.42,0],[Math.PI/2,0,0]),r,...a),t&&e.add(i.pill(.28,1.4,i.paint("#e9edf4",{rough:.2}),[-.2,1.5,0],[0,0,Math.PI/2]),i.turned("nose",[[.28,0],[.2,.3],[0,.6]],i.paint("#ff3b3b"),[.72,1.5,0],[0,0,-Math.PI/2])),{one:e,move(l,c=0){a.forEach((h,p)=>h.position.x=(p%2?.7:-.7)+bp(l,6,p*1.6)*.12),r.position.y=.72+bp(l,3)*.04,r.rotation.y=c*.9,o.shut(.45-c*.45)}}}var Rn=(i,t,e=0)=>Math.sin(i*t+e),yc={breakfast:i=>{let{one:t,eyes:e,lever:n}=gc(i);return{one:t,size:.62,room:1.75,idle:s=>(e.look(0,.2),n.position.y=.8+.3*Math.max(0,Rn(s,5)))}},lonely_one:i=>{let{one:t,stalks:e,eyes:n}=To(i);return{one:t,size:.66,room:2,turn:-.9,idle:s=>(e.forEach((r,o)=>r.rotation.z=Rn(s,4,o*2)*.16),n.forEach(r=>r.look(.3,.2)))}},serial_bust:i=>{let{one:t,eyes:e}=Eo(i),n=new et().add(t);return t.position.y=.3,{one:n,size:.95,room:1.7,idle:s=>(e.look(0,0),t.rotation.z=Rn(s,6)*.1)}},cheer_up:i=>{let{one:t,tail:e,hero:n,eyes:s}=Ao(i,{});return n.visible=!1,{one:t,size:.78,room:1.6,idle:r=>(s.look(0,.1),e.rotation.set(-.5,0,Rn(r,24)*.7))}},both_bulls:i=>{let{one:t,eyes:e}=vc(i);return{one:t,size:.62,room:1.6,idle:()=>e.shut(.3,.2)}},overtake:i=>{let{one:t,move:e}=Co(i);return{one:t,size:.72,room:1.9,turn:-.7,idle:n=>e(n*.5)}},all_red:i=>{let t=xc(i);return{one:t,size:.8,room:1.2,idle:e=>t.shades.rotation.z=Rn(e,3)*.05}},three_twenties:i=>{let{one:t,legs:e,arms:n,eyes:s}=_c(i,"#ff7ab8");return{one:t,size:.66,room:1.7,idle:r=>(e.forEach((o,a)=>o.rotation.z=Math.max(0,Rn(r,6,a*Math.PI))*.4),n.forEach((o,a)=>o.rotation.z=(a?1:-1)*(.3+.2*Rn(r,6))),s.shut(0))}},best_so_far:i=>{let t=wo(i,"#ff3b52"),e=i.eyes(.17,.46);return e.position.set(0,.25,.93),t.add(e),t.position.y=1.6,{one:new et().add(t),size:.78,room:1.5,idle:n=>t.position.y=1.6+Rn(n,2.4)*.12}}};Object.assign(yc,{comeback:yc.overtake,crash:yc.best_so_far,sandwich:null});var Mp=(i,t,e=1)=>{let n=Se(i,t);return{one:n,size:e,room:1.15,hero:n,idle:(s,r)=>(n.both(.85+Rn(s,11,r)*.18),n.eyes.look(Rn(s,1.3,r)*.4,.1))}};function Sp(i,{guests:t=[],color:e,own:n,at:[s,r]}){let{toys:o,stage:a,theme:l}=i;o.golden=!1;let c=new Set,h=[];for(let b of t){let y=yc[b];!y||c.has(y)||(c.add(y),h.push(y(o)))}for(let b of l.seats){if(h.length>=4)break;b!==e&&h.push(Mp(o,{hair:b}))}let p=Mp(o,{...n,hair:e,hat:"crown"},1.32),f=i.wide>1.5?6:i.wide>.9?4:2,u=h.slice(0,f),d=Math.ceil(u.length/2),v=u.reduce((b,y)=>b+y.room,0),g=Math.min(1,fn(i,11.4-r,26)/(v+p.room*(f>2?1:1.35)));f<3&&(p.size*=1.3);let m=[...u.slice(0,d),p,...u.slice(d)],_=-m.reduce((b,y)=>b+y.room,0)/2;return m.forEach((b,y)=>{b.x=_+b.room/2,_+=b.room,b.side=b===p?0:y<d?-1:1,b.z=r-Math.abs(b.x)*.12*g+(b===p?.35*g:0),b.start=b===p?.9:.12*Math.abs(y-d)+.1,b.one.scale.setScalar(b.size),b.one.visible=!1,a.props.add(b.one)}),{show:m.map(({one:b,start:y})=>({of:b,from:y+1.15})),at(b){return m.forEach((y,S)=>{let{one:M,side:x,start:w}=y,A=x?kt(b,w,w+1.15,1.5):Ee(b,w+.55,w+1,1.6);M.visible=b>w+(x?0:.55);let C=A<1,R=C?Math.abs(Rn(b,13,S))*.28:Math.abs(Rn(b,5,S))*.04,L=Gt(b,2.3,2.55)-Gt(b,3,3.3)+Gt(b,3.95,4.2)-Gt(b,4.7,5);M.position.set(y.x*g+x*(1-A)*Math.max(8,i.wide*6.6),s+R*g*(1-L)+(x?0:(1-A)*7),y.z),M.scale.setScalar(y.size*g),M.rotation.set(y.hero?0:L*.42,C?-x*1.1:(y.turn??0)+Rn(b,1.6,S)*.08,0),y.idle(b,S),y.hero&&(M.body.rotation.x=L*.8,L>.1&&M.both(.3,.5),M.eyes.shut(L*.8))}),Ne(b/1.2)},end(){for(let{one:b}of m)b.removeFromParent()}}}function wp(i,{darts:t,names:e,color:n,line:s="",record:r=null,guests:o=[],own:a={}}){let{stage:l,set:c,desk:h}=i,{view:p,board:f}=l,{tall:u}=i,d=13.2,v=e.length>1?e.slice(0,2):sy(e[0]),g=v.map(D=>c.word(D.toLocaleUpperCase(),"gold",{deep:.36,edge:.04})),m=g.reduce((D,G)=>G.width>D.width?G:D),{size:_,rise:b}=m.fill(Math.min(8.6,fn(i,d-2.6)),v.length>1?1.45:2.25,u);g.forEach((D,G)=>{D.group.scale.set(_,b,_),D.group.position.set(0,H+(g.length-1-G)*b*1.1,1.6-G*.12),l.props.add(D.group)});let y=g.flatMap(D=>D.letters),S=H+b*(1+(g.length-1)*1.1),M=z(1.05,Math.min(1.28,fn(i,d+2.6)/3.24),u);f.group.position.set(0,Math.max(z(1.35,1.9,u),S+.95*M),-2.6),f.group.scale.setScalar(M),i.pose(t,n,3);let x=t.length-1;h.colors("#ffa51f",i.theme.second,!0),c.colors("#ffb52e","#fff4d6",n,"#ffd98a"),ei(l.wall,v.join(" "),"#ffb63d"),f.glow({});let w=.14,A=.95,C=Math.min(.2,1.5/y.length),R=A+C*y.length+.25;c.fire.set(Mi(i,[[-5.4,-1,R],[5.4,-1,R+.04],[-3.8,-3.4,R+.16],[3.8,-3.4,R+.2],[-5.4,-1,R+2.4],[5.4,-1,R+2.44],[-3.8,-3.4,R+2.6],[3.8,-3.4,R+2.64]]));let L=f.group.position,I=t[x]?.x===null||!t[x]?[0,0]:[t[x].x,t[x].y],F=R+4.35,B=Sp(i,{guests:o,color:n,own:a,at:u>.5?[S,1.75]:[H,3.5]});return{show:[...y.map((D,G)=>({of:D,from:A+G*C-.04})),{...f.whole,round:1.4,from:A-.05,to:R+.3},{...f.whole,from:R+.3,to:u>.5?1/0:F},...B.show.map(({of:D,from:G})=>({of:D,from:G+F}))],sounds:[[w,"dart2"],[w,"boom"],...y.map((D,G)=>[A+G*C,"boom",{volume:.4+.3*G/y.length}]),[R-.04,"win"]],long:R+11.8,done:R,letters:y.length,at(D){let G=D<A-.05,[W,V]=[L.x+I[0]*M,L.y+I[1]*M];t[x]&&i.fly(x,t[x],{part:Ne(D/w),after:Math.max(0,D-w),near:!0});let $=D-R,st=Math.max(0,$);if(G)p.shot=1,p.from.set(W+(.5-D*.2)*z(1,.4,u),V-z(.35,.6,u),L.z+1.35+.5*kt(D,w,A)),p.to.set(W,V,L.z),p.fov=34,p.roll=-.1+D*.05;else{let Pt=Gt(D,A,R+.35),dt=(z(-.75,0,Pt)+Math.sin(st*.2)*.3)*z(1,.4,u),Lt=z(6.4,d,kt(D,R-.5,R+1.6,2.4))-st*.1;p.from.set(Math.sin(dt)*Lt,z(-1.2,.25,Pt)+st*.13,1.6+Math.cos(dt)*Lt),p.to.set(z(-1.5*z(1,.2,u),0,Pt),z(z(-.8,.2,u),z(.12,.45,u),Pt),z(1.6,0,Pt)),p.low=Cn*u*Pt,p.fov=z(34,27,Pt)+4*ut(D,R,4),p.roll=z(-.07,0,Pt)+Math.sin(st*.3)*.01}let bt=.6*ut(D,w,8)+1.8*ut(D,R,3.4);y.forEach((Pt,dt)=>{let Lt=A+dt*C,ge=Ee(D,Lt-.26,Lt,2.2),Vt=ut(D,Lt,7)*Math.sin(Math.max(0,D-Lt)*36);Pt.visible=D>Lt-.26,Pt.position.y=(1-ge)*(6/b)+Vt*.02+.028*ut(D,R,5)*Math.sin(D*40+dt),Pt.rotation.set(-(1-ge)*.8+Vt*.03,(1-ge)*.7,0),bt+=.55*ut(D,Lt,9)}),p.shake=bt,c.metals.shine(.6+D*.34);let Bt=D>R-.05,J=Gt(D,F,F+1.4),ct=Gt(D,R+9.6,R+11.6);J>0&&(p.from.set(z(p.from.x,.9-(D-F)*.12,J),z(p.from.y,z(-.75,.1,u),J),z(p.from.z,11.4,J)),p.to.set(0,z(p.to.y,z(v.length>1?.1:-.45,.3,u),J),z(p.to.z,2.4,J)),p.low=z(Cn,.06,J)*u,p.fov=z(p.fov,26,J)),B.at(D-F),h.cue(G?"match":Bt?"party":"leg",{pace:Bt?ct>0?1.4:14:9,more:G?{spot:0,keyWide:.3,dark:.8,exposure:1}:Bt?{env:z(.42,.3,ct),words:z(.5,0,ct),beams:z(.85,.12,ct),wall:z(.55,.1,ct),tubes:z(1.5,.15,ct),people:z(1.3,.12,ct),wild:z(1,.1,ct),fog:z(.4,.2,ct),rings:z(1.6,.5,ct)}:{key:5,keyWide:.4,close:0,env:.5,dark:.35,people:.3,wild:.4,beams:.3,tubes:.3},mode:$<2?"up":$<4.4?"people":"cross"}),h.white=.22*ut(D,w,10)+.3*ut(D,R,8),l.tubes.uniforms.kick.value=2.2*ut(D,R,1.6);let{set:At}=l.film;if(At.shock.value=[.5,.4,.05+kt($,0,.7,2)*1.3,$>0&&$<.7?.05*(1-$/.7):0],At.shock2.value=D>w&&D<.55?[.5,.5,(D-w)*2,.035*(1-(D-w)/.41)]:[0,0,0,0],l.floor.uniforms.wave.value=[0,1.6,st*9,$>0?2.6*Math.exp(-$*2):0],f.crown.uniforms.hit.value=[0,D<R?Math.max(0,D-w):$%.95,1.5,.1*Gt(D,R,R+.3)*(1-ct)],c.rays.uniforms.color.value.set("#7aa2ff"),c.rays.set(0,L.y-.5,-3.4,19,.2*Gt(D,R,R+.3)*(1-ct),kt($,0,.9)),G)c.sparks.burst(W,V,L.z+.06,{fast:4,wide:1.1,fall:3,life:.8,size:.7}).at(D-w);else{let Pt=Math.min(y.length-1,Math.max(0,Math.floor((D-A)/C))),dt=y[Pt],Lt=g.find(ge=>ge.letters.includes(dt));D<R?c.sparks.burst(dt.position.x*_,Lt.group.position.y+.05,2,{fast:6,wide:1.2,fall:7,life:.7,way:[0,.7,.6]}).at(D-(A+Pt*C)):c.sparks.burst(0,H+.1,2.2,{fast:12,wide:1.6,fall:7,life:1.5,way:[0,.8,.3],size:1.4}).at($)}c.smoke.uniforms.from.value.set(0,H,1.9),c.smoke.at($),c.fire.at(D),c.paper.at($-.03),c.rain.at($-1.1),c.more.fountain(Si(i,[[-6.4,H,.6],[6.4,H,.6],[-7.6,H,-2.2],[7.6,H,-2.2],[-4.6,H,-4],[4.6,H,-4]]),{long:5.2,fast:10}).at($-.2),$>4.2?i.titles.off():$>1.2&&i.titles.third("winner",i.say.winner,"#ffb52e",[s],r)},end(){for(let D of g)D.group.removeFromParent();B.end()}}}function sy(i){let t=String(i).trim(),e=t.split(/[\s-]+/);if([...t].length<11||e.length<2)return[t];let n=[t,""],s=1/0;for(let r=1;r<e.length;r+=1){let[o,a]=[e.slice(0,r).join(" "),e.slice(r).join(" ")];Math.max(o.length,a.length)<s&&(s=Math.max(o.length,a.length),n=[o,a])}return n}var lt=(i,t,e=0)=>Math.sin(i*t+e),bc=(i,t,e=-5,n=2.4)=>[t*Math.sin(i*Math.PI),z(e,n,i)],xu=(i,t=1.2,e=1.75,n=1)=>{let s=i*dn;return{x:Math.sin(s)*t,y:n-Math.cos(s)*e,turn:Math.atan2(Math.sin(s)*e,Math.cos(s)*t)}},ri=(i,t,e)=>{let n=i/t%1;return{y:e*4*n*(1-n),press:Math.max(0,1-Math.min(n,1-n)*9)*.5}};function ry({toys:i,board:t,on:e,all:n,own:s,up:r,times:o=1}){let{one:a,lever:l,eyes:c}=gc(i),[h,p]=r?[o>1?.15:-.05,o>1?1.4:2.1]:[-2.5,2.2];a.position.set(h,H,p),a.rotation.y=r?.12:.32,t.position.x=r?0:1.5;let f=["2","6"].map(y=>{let S=new et,M=w=>A=>{A.moveTo(-.62*w,-.72*w),A.lineTo(.62*w,-.72*w),A.quadraticCurveTo(.7*w,-.72*w,.7*w,-.6*w),A.lineTo(.68*w,.24*w),A.bezierCurveTo(1.02*w,.42*w,.86*w,.92*w,.42*w,.86*w),A.quadraticCurveTo(0,.98*w,-.42*w,.86*w),A.bezierCurveTo(-.86*w,.92*w,-1.02*w,.42*w,-.68*w,.24*w),A.lineTo(-.7*w,-.6*w),A.quadraticCurveTo(-.7*w,-.72*w,-.62*w,-.72*w)},x=i.sign(y,.92,i.paint("#2b1206",{rough:.8,light:.3}),{deep:.04,edge:.01});return x.position.set(0,.04,.125),S.add(i.slab("crust",.24,.05,M(.94),i.paint("#a8611c",{rough:.62,light:.5})),i.slab("crumb",.25,.03,M(.86),i.paint("#e9b364",{rough:.78,light:.45})),x),n.add(S),S}),u=new et,d=i.paint("#ff8a00",{rough:.1,light:1.1}),v=i.eyes(.115,.25,{lid:d});v.position.set(0,.07,.3),u.add(i.slab("egg",.12,.055,oy,i.paint("#e9e4d8",{rough:.16,light:.8})),i.ball(.4,d,[0,0,.08],[1,1,.62]),v),e(t,u),n.add(a);let g=[],m=(y,S,M,x,w=[S,M])=>{y.at=[...r?w:[S,M],x],r&&y.scale.multiplyScalar(.72),g.push(y),n.add(y)};if(o>1){let y=new et,S=i.paint("#f3f5fa",{rough:.12}),M=i.eyes(.13,.34,{lid:S});M.position.set(0,.5,.52),y.add(i.turned("cup2",[[0,0],[.38,0],[.52,.2],[.56,.95],[.5,.95],[.46,.85],[0,.82]],S),i.ring(.24,.07,S,[.62,.5,0]),i.rod(.47,.02,i.paint("#4a2412",{rough:.1}),[0,.86,0]),i.rod(.85,.07,S,[0,0,0]),M),m(y,-.5,3.4,.5,[o>2?-.72:-.85,3.3])}if(o>2){let y=new et;for(let x=0;x<5;x+=1)y.add(i.rod(.72-x%2*.05,.17,i.paint("#e2a04a",{rough:.5}),[x%2*.05,.12+x*.17,0]));y.add(i.brick(.34,.34,.14,.05,i.paint("#ffe27a",{rough:.2}),[0,1,0],[Math.PI/2,0,.4]),i.rod(.95,.06,i.paint("#f3f5fa"),[0,0,0])),m(y,1.15,3.5,.72,[.72,3.2]);let S=new et;S.add(i.turned("juice",[[0,.12],[.56,.12],[.7,1.35],[0,1.4]],i.paint("#ff8a1f",{rough:.1})),i.rod(.05,2.1,i.paint("#ff3b3b"),[.25,1.5,-.2],[0,0,.3])),S.scale.setScalar(.8),m(S,2.75,2.9,.92,[1.1,1.7]);let M=Se(i,{...s,hat:"chef"});M.scale.setScalar(1.15),m(M,4.1,2.4,.3,[-1.15,1.2]),M.both(.9)}let _=r?.92:.86,b=.62;return{sounds:[[.05,"ding"],[b,"splat"],[1.95,"thud"]],seen:[[u,b],...g.map(y=>[y,y.at[2]+.3])],at(y){let S=ut(y,.06,5);for(let A of g){let[C,R,L]=A.at;A.position.set(C,z(7,H,gs(y,L,L+.4,.05)),R)}a.scale.set(_*(1+S*.12),_*(1-S*.2*Math.cos(y*26)),_*(1+S*.12)),l.position.y=z(.62,1.3,kt(y,.03,.1)),f.forEach((A,C)=>{let R=C?1:-1,L=Hn((y-.06)*.92,{from:[h+R*.4,H+1.3,p-R*.2],speed:r?[R*.18,5.6,.95]:[R*1.35+.35,4.4,-.3],floor:H+.16,fall:r?5.2:4.8,bounce:.3,times:3}),I=L.bounced>0?Gt(y,1.75,2.05):0;A.position.set(L.x,Math.max(L.y+.55*(1-I),H+.14),L.z),A.rotation.set(z(lt(y,2.2,C)*.22,-Math.PI/2,I),lt(y,1.9,C*2)*.35*(1-I),R*-.16*(1-I)+R*.4*I)});let M=Ee(y,.18,b,1.4),x=Gt(y,.95,2.6)*.34,w=ut(y,b,7);return u.position.set(z(6,0,M),z(-1.5,0,M)+Math.sin(M*Math.PI)*1.6-x,z(5,.06,M)),u.rotation.set(0,(1-M)*5,(1-M)*3),u.scale.set(1+w*.32,1+w*.32+x*.3,y<b?1.6:1-w*.45),v.look(lt(y,3)*.5,y>1?-.5:.2),v.shut(y<b?0:.35+.5*ut(y,b,4)),c.look(y<1.4?.1:.7,y<1.4?.9:.35),c.shut(ut(y,.06,8)*.9+.95*(ut(y,1.55,9)+ut(y,1.85,9))),{shake:.5*ut(y,.06,9)+.9*ut(y,b,8),shock:b}}}}var oy=i=>{let e=s=>{let r=s/11*dn,o=1+.11*Math.sin(r*2+.6)+.07*Math.cos(r*3)+.06*Math.sin(r*5+1);return[o*Math.cos(r),o*Math.sin(r)]},n=(s,r)=>[(s[0]+r[0])/2,(s[1]+r[1])/2];i.moveTo(...n(e(0),e(1)));for(let s=1;s<=11;s+=1)i.quadraticCurveTo(...e(s),...n(e(s),e(s+1)))};function ay({toys:i,all:t,color:e,title2:n,own:s,up:r}){let o=new et,a=i.paint("#e8332a",{rough:.25}),l=i.paint("#ffc933",{rough:.3}),c=i.paint("#1b1c22",{rough:.4});o.add(i.pill(.42,1.9,a,[0,0,0],[0,0,Math.PI/2]),i.brick(.9,3.6,.1,.3,l,[.35,-.28,0],[Math.PI/2,0,0]),i.brick(.9,3.6,.1,.3,l,[.45,.72,0],[Math.PI/2,0,0]),i.brick(.5,1.3,.08,.18,l,[-1.35,.1,0],[Math.PI/2,0,0]),i.brick(.55,.75,.08,.2,a,[-1.35,.5,0]),i.rod(.05,.3,c,[1.5,0,0],[0,0,Math.PI/2]));for(let v of[-1.2,1.2])o.add(i.rod(.035,1,c,[.4,.22,v]));for(let v of[-.45,.45])o.add(vs(i,.2,[.55,-.72,v]));let h=new et;h.add(i.brick(.12,1.5,.06,.05,c,[0,0,0])),h.position.set(1.62,0,0),h.rotation.y=Math.PI/2;let p=Se(i,{...s,glasses:!0});if(p.scale.setScalar(.86),p.position.set(-.3,.12,0),p.rotation.y=Math.PI/2,o.add(h,p),r)return ly({toys:i,all:t,title2:n,plane:o,blades:h,pilot:p});let f=So(i,n,{w:Math.max(2.6,n.length*.62),h:.9,color:"#fff6dc",size:.6}),u=i.rod(.015,1.2,c,[0,0,0],[0,0,Math.PI/2]),d=Math.max(2.6,n.length*.62);return t.add(o,f,u),{sounds:[[0,"motor"],[.6,"whoosh"]],camera:{from:[.4,-.4,13],to:[0,.4,0],fov:29},at(v){let g=I=>{let F=-.9+I*2.6;return[Math.sin(F)*5.6,.7+Math.sin(F*1.7+.5)*1.1,1.2+Math.cos(F)*2.6]},m=v/2.6,[_,b,y]=g(m),[S,M,x]=g(m+.02);o.position.set(_,b,y),o.rotation.set(0,-Math.atan2(x-y,S-_),Math.atan2(M-b,Math.hypot(S-_,x-y)),"YZX"),o.rotation.x=-.35+(v>1.3?Ee(v,1.3,1.95,1)*dn:0)+lt(v,7)*.05,o.rotation.order="YZX",h.rotation.x=v*60;let[w,A,C]=g(m-.2-d*.022),[R,,L]=g(m-.16-d*.022);return f.position.set(w,A-.5+lt(v,5)*.06,C),f.rotation.set(0,-Math.atan2(L-C,R-w),lt(v,5.5)*.06),u.position.set((_+w+d*.3)/2-.4,(b+A)/2-.02,(y+C)/2),u.visible=!1,p.both(.75+lt(v,12)*.2,.2),p.mouth(1),p.eyes.look(.4,.2),{shake:.12}}}}function ly({toys:i,all:t,title2:e,plane:n,blades:s,pilot:r}){let o=[...e].map(l=>l===" "?null:So(i,l,{w:.36,h:.56,color:"#fff6dc",size:.4}));t.add(n,...o.filter(Boolean));let a=Math.min(.044,.52/o.length);return{sounds:[[0,"motor"],[.6,"whoosh"]],at(l){let c=-.16+1.36*kt(l,0,2.9,1.5),{x:h,y:p,turn:f}=xu(c);return n.scale.setScalar(.56),n.position.set(h,p,1.1),n.rotation.set(-.35+lt(l,7)*.05,0,f,"YZX"),s.rotation.x=l*60,o.forEach((u,d)=>{if(!u)return;let v=xu(c-.13-(o.length-1-d)*a);u.visible=c-.13-(o.length-1-d)*a>-.2,u.position.set(v.x,v.y+lt(l,6,d)*.03,1),u.rotation.set(0,0,v.turn)}),r.both(.75+lt(l,12)*.2,.2),r.mouth(1),r.eyes.look(.4,.2),{shake:.12}}}}function cy({toys:i,all:t,v:e,up:n}){let s=new et,r=i.paint("#ff3b3b",{rough:.25}),o=[vs(i,.62,[-1.5,.62,0]),vs(i,.62,[1.5,.62,0])];s.add(...o,i.rod(.07,3,r,[0,.62,0],[0,0,Math.PI/2]),i.rod(.07,1.8,r,[-.6,1.02,0],[0,0,-1.1]),i.rod(.07,1.8,r,[.75,1.02,0],[0,0,-1.1]),i.rod(.06,1.1,r,[1.42,1.1,0],[0,0,.14]),i.rod(.06,.7,r,[-.05,1.3,0],[0,0,.14]));let a=[Se(i,{hair:"#ff3b3b"}),Se(i,{hair:"#3b82ff"})];a.forEach((c,h)=>{c.position.set(h?.55:-.95,.86,0),c.scale.setScalar(1.05),c.rotation.y=.75,s.add(c)}),t.add(s);let l=e<.5?1:-1;return{sounds:[[0,"bell"],[1.35,"bell"]],at(c){let h=z(-6.4,6.6,Vn(c,-.35,2.7));if(s.position.set(h*l,H+Math.abs(lt(c,13))*.05,2.4-Math.cos(h*.3)*.8),s.scale.set(l,1,1),n){let p=kt(c,-.2,2.2,1.6),[[f,u],[d,v]]=[bc(p,.8),bc(p+.02,.8)];s.position.set(f*l,s.position.y,u),s.rotation.y=-Math.atan2(v-u,d-f)*l}s.rotation.z=ut(c,1.1,2.5)*-.32*l*(c>1.1?1:0);for(let p of o)p.rotation.z=-h*1.6;return a.forEach((p,f)=>{p.body.rotation.z=lt(c,13,f*Math.PI)*.12,p.both(f?.35:.95+lt(c,10)*.2,f?.9:0),p.eyes.look(.2,.1),p.mouth(c>.9?1:0)}),{}}}}function hy({toys:i,board:t,on:e,d:n,up:s}){let r=new et,o=i.paint("#ff1f1f",{rough:.1,light:1.2,glow:1.4}),a=i.paint("#c6ccd6",{metal:1,rough:.25});r.add(i.rod(.34,.16,a,[0,0,0]),i.pill(.27,.3,o,[0,.3,0])),r.position.set(0,1.76,.05);let l=new et,c=i.eyes(.24,.58);c.position.set(0,.22,.1);let h=i.ball(.2,i.paint("#17181d"),[0,-.38,.06],[1,1.2,.3]);l.add(c,h);let p=s?1.05:0,f=[-1,1].map(d=>i.turned("horn",[[.1,0],[.13,.3],[.2,.55],[.46,.85],[.5,.9],[.4,.86],[.1,.5],[0,.4]],i.paint("#ffc933",{metal:1,rough:.2}),s?[d*1.6*Math.cos(p),-1.6*Math.sin(p),.1]:[d*1.72,.2,.1],[0,0,d*(-Math.PI*.5-p)]));e(t,r,l,...f),s&&(t.position.y=1);let u=[t.position.x,t.position.y];return{sounds:[[0,"siren"]],camera:{from:[0,-.2,11],to:[0,.55,0],fov:28},light:{cool:0,key:4,beams:1,tubes:1.2},colors:["#ff2418","#3a0508"],at(d){let v=Math.sin(d*46)*(.5+.5*Math.sin(d*8.4)**2);return t.rotation.z=v*.045,t.position.set(u[0]+v*.03,u[1]+Math.abs(lt(d,8.4))*.16,-.8),f.forEach((g,m)=>g.scale.setScalar(1+.18*Math.max(0,lt(d,24,m)))),h.scale.set(.2,.24*(.7+.5*Math.abs(lt(d,17))),.06),c.look(Math.sin(d*9)*.8,.1),r.children[1].rotation.y=d*8,n.stage.tubes.uniforms.power.value*=.8+.4*lt(d,8.4),{shake:.35}},end(){t.rotation.z=0}}}function uy({toys:i,all:t,up:e}){let n=["#ffc933","#ff7ab8","#59c1ff"].map(r=>{let{one:o,body:a,legs:l,arms:c,eyes:h}=_c(i,r);return t.add(o),{one:o,body:a,legs:l,arms:c,eyes:h}}),s=new et;return s.add(i.ball(.62,i.paint("#e8edf5",{metal:1,rough:.05,light:2.4}),[0,0,0]),i.rod(.03,3,i.paint("#9aa1ad"),[0,2,0])),s.position.set(0,2.1,1.4),e&&s.scale.setScalar(.55),t.add(s),{sounds:[[0,"charleston"]],camera:{from:[0,-.5,12.6],to:[0,.2,0],fov:28},seen:[[s],[s.children[0],.5]],at(r){let o=r*5.2;return n.forEach(({one:a,body:l,legs:c,arms:h,eyes:p},f)=>{let u=lt(o,1,f===2?-.35:0);if(a.position.set((f-1)*2.55+u*.2,H+Math.abs(lt(o,1))*.22,2.3),e){let d=f===1;a.scale.setScalar(.62),a.position.set((f-1)*.66+u*.08,H+(d?1.5:0)+Math.abs(lt(o,1))*(d?.26:.12),d?2:2.2)}l.rotation.z=u*.2,c.forEach((d,v)=>d.rotation.set(0,0,(v?-1:1)*-.1+Math.max(0,lt(o,1,v*Math.PI))*(v?.9:-.9))),h.forEach((d,v)=>d.rotation.z=lt(o,1,f+v)*.55*(v?1:-1)),p.shut(lt(o,.5)>.2?.9:.1)}),s.rotation.y=r*1.6,s.position.y=e?z(5,2.35,kt(r,0,.5)):z(4,1.95,kt(r,0,.5)),{}}}}function fy({toys:i,all:t,value:e,up:n}){let s=new et,r=i.paint("#ff8fc4",{rough:.3}),o=[vs(i,.42,[-.95,.42,.5]),vs(i,.42,[.95,.42,.5])],a=i.sign(String(e??3),.72,i.paint("#ffffff",{rough:.4}));a.position.set(0,1.25,.86),s.add(...o,i.slab("pram",1.5,.1,c=>{c.moveTo(-1.55,.7),c.lineTo(1.55,.7),c.bezierCurveTo(1.5,-.45,.8,-.7,0,-.7),c.bezierCurveTo(-.8,-.7,-1.5,-.45,-1.55,.7)},r,[0,1.35,0]),i.rod(.05,1.5,i.paint("#e8ebf0",{metal:1,rough:.2}),[1.95,2.2,0],[0,0,-.75]),i.rod(.07,1.2,i.paint("#e8ebf0",{metal:1,rough:.2}),[2.45,2.75,0],[Math.PI/2,0,0]),a);let l=["#ff3b3b","#ffc933","#3b82ff"].map((c,h)=>{let p=Se(i,{hair:c});return p.scale.setScalar(1.05),p.position.set((h-1)*.86,1.2,.1),s.add(p),p});return t.add(s),{sounds:[[.12,"pop"],[.3,"pop"],[1.05,"pop"],[1.2,"tada"]],at(c){let h=kt(c,0,.7);n?s.position.set(-.3*h,H,z(-1,2,h)):s.position.set(z(-1.1,.2,h),H,2.4),s.scale.setScalar(n?.86:1),s.rotation.set(0,n?z(-1.4,-.75,h):-.25,lt(c,8)*.035*(1-Vn(c,.5,1.4)));for(let p of o)p.rotation.z=-h*3;return l.forEach((p,f)=>{let u=[.08,.26,1.02][f],d=Ne((c-u)/.3);p.position.y=.5+1*gs(d,0,1,.2),p.press(d>0&&d<1?-.2:0),p.both(c>1.25?.9+lt(c,12,f)*.15:.1,0),p.mouth(f===2&&c>.9&&c<1.6?1:0),p.eyes.look(f<2&&c>.55&&c<1.15?f?.8:.9:0,.1),p.eyes.shut(f===2&&c>1.5?.6:0)}),{shake:.4*ut(c,1.1,8)}}}}function dy({toys:i,board:t,all:e,darts:n,up:s}){let r=new et,o=i.paint("#23252e",{rough:.4}),a=i.paint("#f4f1ea",{rough:.4}),l=new et,c=i.eyes(.12,.42);c.position.set(.06,.12,0),c.rotation.y=.2,l.add(i.ball(.4,o,[0,0,0],[1.05,1,.95]),i.ball(.3,i.paint("#ff3b3b",{rough:.35}),[.08,.3,0],[1.1,.7,.7]),i.turned("beak",[[0,.85],[.05,.5],[.13,.05],[.14,0],[0,0]],i.paint("#ffc933",{rough:.25}),[-.3,0,0],[0,0,Math.PI/2]));let h=i.eyes(.13,.01);h.position.set(-.12,.12,.32),h.children[0].visible=!1,l.add(h),c.visible=!1,l.position.set(0,.95,0),r.add(i.ball(.62,o,[.12,0,0],[.9,1.3,.85]),i.ball(.46,a,[-.14,-.05,.06],[.8,1.15,.85]),i.brick(.4,1.2,.14,.12,o,[.5,-.85,0],[0,0,.35]),l),e.add(r),s||(t.position.x=-.9);let p=n.at(-1),[f,u]=p&&p.x!==null?[p.x,p.y]:[0,.6],d=s&&f>0?-1:1,v=s?.9:1;return r.scale.set(d*v,v,v),{sounds:[[.14,"knock"],[1.25,"knock"]],camera:{from:[1.2,-.1,11.6],to:[0,.4,0],fov:28},seen:[[r,.12]],at(g){let{x:m}=t.scale,_=[t.position.x+f*m+1.25*d*v,t.position.y+u*m-.9*v,.4],b=kt(g,0,.14);r.position.set(z(6*d,_[0],b),z(2,_[1],b),_[2]);let y=g>.12&&g<.72||g>1.2&&g<1.8,S=y?Math.max(0,Math.sin((g-.12)/.2*dn)):0;return l.rotation.z=y?.45-S*.75:-.1,l.position.x=y?.18-S*.42:.1,l.rotation.y=g>.8&&g<1.15?Gt(g,.8,.9)*.9:0,h.look(-.4,.2),r.rotation.z=lt(g,3)*.03,{shake:S*.35}}}}function py({toys:i,all:t,up:e}){let n=["#ff3b3b","#ffc933","#3b82ff"].map(a=>Se(i,{hair:a})),s=i.paint("#ff5c9d",{rough:.2}),r=Array.from({length:6},()=>{let a=i.slab("heart",.22,.09,Ep,s);return t.add(a),a});t.add(...n);let o=e?1.3:1.35;return{seen:n.map(a=>[a,.24]),sounds:[[.22,"squeak"],[.35,"aww"]],camera:{from:[0,-.6,9.6],to:[0,.1,0],fov:28},at(a){let l=kt(a,0,.3,2),c=.6*ut(a,.26,4)*Math.cos((a-.26)*16)+.12*(.5+.5*lt(a,6));return n.forEach((h,p)=>{let f=p-1;h.scale.setScalar(o),h.position.set(z(f*5,f*.72,l),H,2.6-Math.abs(f)*.15),h.rotation.set(0,f*-.35,f*.13*l+lt(a,3,0)*.05),h.press(c*.6),h.arm(0,p===0?.35:.3,1.2*l),h.arm(1,p===2?.35:.3,1.2*l),h.eyes.shut(a>.34?.92:0)}),r.forEach((h,p)=>{let f=a-.35-p*.24;h.visible=f>0&&f<1.3,h.position.set(lt(p*2.4,1)*1.2+lt(f,3,p)*.2,H+2.4+f*(e?1.2:1.5),2.4-p%2*.5),h.scale.setScalar(.55*kt(f,0,.25)*(1-Gt(f,.85,1.3))),h.rotation.set(0,lt(f,3)*.6,lt(f,4)*.2)}),{}}}}var Ep=i=>{i.moveTo(0,-.75),i.bezierCurveTo(-1.15,0,-.85,.75,-.4,.72),i.bezierCurveTo(-.15,.7,0,.55,0,.4),i.bezierCurveTo(0,.55,.15,.7,.4,.72),i.bezierCurveTo(.85,.75,1.15,0,0,-.75)};function Ap({toys:i,all:t,color:e,darts:n,slow:s=!1,own:r,up:o}){let a=new et,l=i.paint(s?"#ffc933":e,{rough:.16,light:1.1}),c=[[-1.05,.62],[1.1,.62],[-1.05,-.62],[1.1,-.62]].map(([u,d])=>vs(i,.4,[u,.4,d]));a.add(...c,i.brick(3.5,.72,1.4,.3,l,[0,.72,0],void 0,.16),i.brick(.12,.6,1.2,.05,i.paint("#bfe3ff",{rough:.05,light:1.6}),[.72,1.3,0],[0,0,.35]),i.ball(.17,i.paint("#fff7d6",{glow:1.6}),[1.72,.8,.45],[.5,1,1]),i.ball(.17,i.paint("#fff7d6",{glow:1.6}),[1.72,.8,-.45],[.5,1,1]));let h=Se(i,{...r,glasses:!0});h.position.set(-.15,.62,0),h.rotation.y=.7,a.add(h),t.add(a);let p=s?[]:n.map((u,d)=>{let v=So(i,String(u.number||"?"),{post:o?2.5-d*.75:1.1,w:1.2,h:1,color:["#2fb344","#ffc933","#ff3b3b"][d]});return o?v.position.set((d%2?1:-1)*1.1,H,d*1.05-.4):v.position.set((d-1)*2.7,H,.7),t.add(v),v}),f=null;return s&&(f=Co(i),t.add(f.one)),{sounds:[[0,"motor"],[.75,"honk"]],camera:{from:[.8,-.7,12],to:[0,.1,0],fov:28},at(u){let d=z(-9,2.1,kt(u,-.12,1.7,2));if(a.position.set(d,H+Math.abs(lt(u,31))*.025,2.5),a.rotation.z=.05+lt(u,9)*.015,o){let v=kt(u,-.15,1.9,1.5),g=M=>[s?.75*Math.cos(M*2.6):.62*Math.cos(M*9.4),z(-6,2.4,M)],[[m,_],[b,y]]=[g(v),g(v+.02)],S=Gt(u,1.3,1.8);a.scale.setScalar(.82),a.position.set(z(m,0,S),a.position.y,_),a.rotation.y=z(-Math.atan2(y-_,b-m),-.75,S)}for(let v of c)v.rotation.z=-d*2.4;return h.crest.rotation.x=0,h.body.rotation.z=.12,h.arm(0,.3,1.2),h.arm(1,.85+lt(u,11)*.2,0),h.mouth(1),h.eyes.look(.5,0),p.forEach((v,g)=>{let m=u-[.5,.88,1.3][g];v.rotation.set(0,-.1,m>0?-.7*ut(m,0,2.4)*Math.cos(m*12):0)}),f&&(o?(f.one.position.set(-.72,H,z(-.4,.3,u/2.6)),f.one.rotation.y=-1.15,f.one.scale.setScalar(.85)):f.one.position.set(z(.4,1.3,u/2.6),H,1.1),f.move(u,u>.9&&u<1.6?1:0)),{shake:.25*ut(u,.95,4)}}}}function my({toys:i,board:t,all:e,d:n,up:s}){let{one:r,head:o,eyes:a,legs:l}=vc(i),c=r.clone();e.add(r,c);let h=1.2;return{sounds:[[0,"gallop"],[.62,"moo"],[1.75,"squeak"]],camera:{from:[.6,-.7,12],to:[0,.25,0],fov:30},at(p){let f=Ee(p,0,h,1.5),u=1-Gt(p,h-.1,h+.1),d=z(-1.2,s?3.2:4.6,f)+.3*Gt(p,h,h+.2),v=p*15;r.position.set(z(0,s?-.1:-1.5,f),H+Math.abs(lt(v,1))*.22*u,d),r.rotation.set(lt(v,1)*.07*u-.16*ut(p,h,5),z(-.1,s?0:.18,1-u),0);let g=kt(p,0,.35);r.scale.setScalar((.55+.75*g)*(s?.8:1)),o.rotation.x=.35*u+lt(v,1,1)*.12*u+(1-u)*(.1+lt(p,7)*.05),l.forEach((y,S)=>y.rotation.x=lt(v,1,S%2?0:Math.PI)*.8*u),a.shut(.35,.5);let m=p-h,{y:_,press:b}=ri(Math.max(0,m),.24,.35);return c.visible=m>0,c.position.set(z(s?.9:-.6,s?1.1:1.5,Ne(m/1.1)),H+_,z(-1,s?3.4:4.4,Ne(m/1.1))),c.scale.set(.42*(1+b*.2),.42*(1-b*.2),.42),c.rotation.y=.3,t.position.z=-.8-.5*ut(p,.02,4),t.rotation.x=-.25*ut(p,.02,3)*Math.cos(p*14),n.set.smoke.uniforms.from.value.set(r.position.x,H,d-1.4),n.set.smoke.at(p*1.6%1.4),{shake:.9*f*(1-Gt(p,h,h+.4))+.2*u}},end(){t.rotation.x=0}}}function gy({toys:i,all:t,d:e,up:n}){let s=[0,1,2].map(r=>{let o=xc(i);return n?o.position.set((r-1)*.98,H,2.3-Math.abs(r-1)*.9):o.position.set((r-1)*2.05,H,2.3-Math.abs(r-1)*.3),t.add(o),o});return e.set.fire.set(Mi(e,[[-3.6,.6,.12],[-1.2,.2,.2],[1.2,.2,.28],[3.6,.6,.36],[-2.4,0,1.2],[2.4,0,1.3],[0,-.4,1.4]])),{sounds:[[0,"fire"],[.3,"sting"]],light:{cool:0,wall:.8},colors:["#ff4a18","#7a0a05"],at(r){return s.forEach((o,a)=>{let{y:l,press:c}=ri(r+a*.12,.42,n?.6:.35);o.position.y=H+l,o.scale.set(1+c*.2,1-c*.25,1+c*.2),o.rotation.set(0,lt(r,5,a)*.25,lt(r,7.5,a)*.1),o.shades.position.y=z(3.6,1.45,gs(r,.35+a*.12,.65+a*.12,.05))}),e.set.fire.mesh.material.uniforms.tall.value=3.2,e.set.fire.at(r),{}}}}function vy({toys:i,all:t,up:e}){let n=new et,s=i.paint("#23262f",{rough:.35}),r=[0,1,2].map(a=>{let l=new et,c=i.paint("#24e05a",{rough:.2,glow:.9}),h=i.eyes(.12,.34,{lid:c});return h.position.set(0,.08,.2),l.add(i.ball(.52,c,[0,0,0],[1,1,.4]),h,i.ring(.17,.03,s,[0,-.1,.2],[0,0,Math.PI],Math.PI)),l.position.set(0,(1-a)*1.2,.36),n.add(l),{face:l,eyes:h}});n.add(i.brick(1.5,3.9,.7,.4,s,[0,0,0]),i.rod(.12,2,i.paint("#9aa1ad",{metal:1,rough:.3}),[0,-2.8,-.1])),n.position.set(e?-.5:-1.9,e?1:.55,2.2),n.scale.setScalar(e?.96:.86),t.add(n);let o=Se(i,{hair:"#24e05a"});return t.add(o),{sounds:[[.05,"ding"],[.35,"ding"],[.65,"ding"],[.9,"motor"]],colors:["#24e05a","#0a5a3a"],light:{cool:0},at(a){n.rotation.z=lt(a,5.2)*.07,r.forEach(({face:f,eyes:u},d)=>{let v=kt(a,.05+d*.3,.2+d*.3);f.scale.setScalar(.6+.4*v+.1*ut(a,.1+d*.3,7)),u.shut(v>.5?0:.95),u.look(.7,-.2)});let l=a-.85,{y:c}=ri(Math.max(0,l),.3,.5),h=(e?.75:1.1)+(l>0?l*l*3.2:0),p=e?1.15:2.3;return o.scale.setScalar(e?1.05:1.3),o.position.set(Math.sin(h)*p+(e?-.05:-1.3),H+(l>0?c:0),2.1+Math.cos(h)*(e?1.1:1.3)),o.rotation.set(0,l>0?h+Math.PI/2:.1,l>0?-.2:lt(a,24)*.04),o.both(l>0?.5+lt(a,22)*.5:.1,l>0?lt(a,22):0),o.eyes.look(l>0?.3:-.9,l>0?0:.5),o.mouth(l>0?1:0),{}}}}function xy({toys:i,all:t,own:e,up:n,times:s=1}){let r=i.paint("#d98a35",{rough:.35}),o=[[i.rod(1.5,.5,r,[0,0,0]),.3],[i.rod(1.6,.2,i.paint("#5a2f18",{rough:.6}),[0,0,0]),.66],[i.brick(2.7,2.7,.1,.08,i.paint("#ffc933",{rough:.25}),[0,0,0],[Math.PI/2,0,.5]),.83],[i.rod(1.55,.14,i.paint("#ff3f2e",{rough:.15}),[0,0,0]),.98],[Tp(i),1.13]],a=Se(i,e);a.scale.setScalar(.74);let l=new et;l.add(i.ball(1.55,r,[0,0,0],[1,.62,1]),i.rod(1.52,.12,r,[0,.02,0]));let c=i.paint("#fff2cf",{rough:.5});for(let u=0;u<16;u+=1){let[d,v]=[u*2.4,.3+u%4*.28];l.add(i.ball(.06,c,[Math.cos(d)*v,.94*Math.sqrt(Math.max(0,1-(v/1.56)**2))+.02,Math.sin(d)*v],[1,.6,1.5]))}let h=Math.min(4,s)-1,p=h*.62;for(let u=0;u<h;u+=1)o.push([i.rod(1.6,.2,i.paint("#5a2f18",{rough:.6}),[0,0,0]),1.32+u*.62]),o.push([i.brick(2.7,2.7,.1,.08,i.paint("#ffc933",{rough:.25}),[0,0,0],[Math.PI/2,0,.3+u]),1.5+u*.62]),o.push([Tp(i),1.68+u*.62]);let f=new et;return f.scale.setScalar(n?.84-h*.05:1-h*.12),f.add(...o.map(([u])=>u),a,l),f.position.set(0,H,2.2),t.add(f),{seen:[[f],...o.map(([u],d)=>[u,.05+d*(.45/o.length)]),[a,.42],[l,.68]],sounds:[[.1,"thud"],[.3,"thud"],[.72,"boing"]],camera:{from:[-.8,.5,11.4],to:[0,.1,0],fov:28},at(u){o.forEach(([m,_],b)=>{let y=Ee(u,-.2+b*(.45/o.length),.05+b*(.45/o.length),2);m.position.y=z(10,_,y),m.scale.y=Math.abs(m.scale.y)});let d=Ee(u,.18,.42,2),v=Ee(u,.45,.68,2),g=ut(u,.68,4)*Math.cos((u-.68)*15);return a.position.set(0,z(10,1.05+p,d),1.25),a.body.rotation.x=-.1,a.press(u>.68?.35+g*.4:0),a.both(u>.68?.62+lt(u,13)*.25:.9,0),a.mouth(u<1.3?1:0),a.eyes.look(lt(u,5)*.7,u>.6?.5:0),l.position.y=z(10,2.3+p,v)-g*.2,l.rotation.set(.04,0,lt(u,3)*.05),f.rotation.y=Math.sin(u*.8)*.25,{shake:.8*ut(u,.68,7),shock:.68}}}}var Tp=i=>i.slab("salad",.12,.05,t=>{for(let e=0;e<=48;e+=1){let n=e/48*dn,s=1.72+.14*Math.sin(n*11);e?t.lineTo(s*Math.cos(n),s*Math.sin(n)):t.moveTo(s*Math.cos(n),s*Math.sin(n))}},i.paint("#58c33a",{rough:.4}),[0,0,0],[Math.PI/2,0,0]);function _y({toys:i,all:t,own:e,up:n}){let s=i.paint("#ffc933",{rough:.18}),r=i.paint("#3b82ff",{rough:.3});if(n)return yy({toys:i,all:t,own:e,yellow:s,blue:r});let o=c=>[z(-2.9,2.7,c),H+z(3.5,.35,Gt(c))+(c>.86?(c-.86)*1.2:0)],a=26;for(let c=0;c<a;c+=1){let[h,p]=[o(c/a),o((c+1)/a)],[f,u]=[p[0]-h[0],p[1]-h[1]],d=Math.hypot(f,u)*1.12;for(let[v,g,m]of[[0,.1,1.15],[.6,.36,.1],[-.6,.36,.1]])t.add(i.box(d,g,m,s,[(h[0]+p[0])/2,(h[1]+p[1])/2+(g>.2?.08:-.05),2.1+v],[0,0,Math.atan2(u,f)]))}for(let c of[1.6,2.6])t.add(i.rod(.07,3.7,r,[-3.15,H+1.85,c]),i.rod(.07,3.7,r,[-2.75,H+1.7,c]));for(let c=0;c<7;c+=1)t.add(i.rod(.05,1,r,[-3.15,H+.4+c*.5,2.1],[Math.PI/2,0,0]));let l=Se(i,e);return l.scale.setScalar(1.15),t.add(l),{sounds:[[0,"down"],[1.25,"boing"]],camera:{from:[.8,-.2,12.2],to:[0,.3,0],fov:28},at(c){let h=Ne(Math.pow(c/1.15,1.5)*.98+.02),[p,f]=o(h),[u,d]=o(Math.min(1,h+.02));if(c<1.15)l.position.set(p,f+.1,2.15),l.rotation.set(0,.5,Math.atan2(d-f,u-p)+.5);else{let v=Hn(c-1.15,{from:[p,f+.2,2.15],speed:[3.1,4.6,.6],floor:H,fall:11,bounce:.35,times:3});l.position.set(v.x,v.y,v.z),l.rotation.set(0,.4,v.bounced?0:-(c-1.15)*7.4),l.press(v.press)}return l.both(.95+lt(c,14)*.12,0),l.mouth(1),{shake:.4*ut(c,2,8)}}}}function yy({toys:i,all:t,own:e,yellow:n,blue:s}){let o=(p,f=.98)=>{let u=(p*1.75+.27)*dn;return[Math.sin(u)*f,H+z(3.5,.3,Gt(p)),1.7+Math.cos(u)*f]};for(let p=0;p<44;p+=1){let[f,u]=[o(p/44),o((p+1)/44)],[d,v,g]=[0,1,2].map(b=>u[b]-f[b]),m=Math.hypot(d,g),_=new et;_.position.set((f[0]+u[0])/2,(f[1]+u[1])/2,(f[2]+u[2])/2),_.rotation.set(0,-Math.atan2(g,d),Math.atan2(v,m),"YZX"),_.add(i.box(m*1.5,.09,.8,n,[0,0,0]),i.box(m*1.75,.3,.08,n,[0,.12,.42]),i.box(m*.8,.3,.08,n,[0,.12,-.42])),t.add(_)}let l=o(0);t.add(i.rod(.3,4.1,s,[0,H+2.05,1.7]),i.ball(.42,i.paint("#ff3b3b",{rough:.2}),[0,H+4.2,1.7]),i.rod(.07,3.5,s,[l[0],H+1.75,l[2]]));let c=Se(i,e);c.scale.setScalar(.92),t.add(c);let h=o(1)[2];return{sounds:[[0,"down"],[1.25,"boing"]],at(p){let f=Ne(Math.pow(p/1.15,1.35)*.98+.02),[u,d,v]=o(f);if(p<1.15){let[g,m,_]=o(Math.min(1.02,f+.02));c.position.set(u,d+.08,v),c.rotation.set(0,Math.atan2(g-u,_-v),0),c.body.rotation.x=-.35-Math.atan2(m-d,Math.hypot(g-u,_-v))*.3}else{let g=Hn(p-1.15,{from:[u,d+.2,v],speed:[-u/1.25,5.4,(3.4-h)/1.25],floor:H,fall:11,bounce:.35,times:3});c.position.set(g.x,g.y,g.z),c.rotation.set(g.bounced?0:(p-1.15)*6.4,0,0),c.body.rotation.x=0,c.press(g.press)}return c.both(.95+lt(p,14)*.12,0),c.mouth(1),{shake:.4*ut(p,2.1,8)}}}}function by({toys:i,all:t,color:e,own:n,up:s}){let[r,o,a]=s?[.96,1.02,0]:[1.7,.8,-.3],[l,c]=[r+.02,s?.8:1];for(let f=0;f<3;f+=1){let u=i.paint(["#3b6bff","#a14bff","#ffb02e"][f],{rough:.25}),d=i.sign(String(f+1),.62,i.paint("#ffffff"));d.position.set((f-1)*l+a,H+o*(f+1)-.42,2.68),t.add(i.brick(r,o*(f+1),1.5,.1,u,[(f-1)*l+a,H+o/2*(f+1),1.9]),d)}let h=new et;h.add(i.rod(.05,2,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,1,0]),i.slab("flag",.06,.02,f=>{f.moveTo(0,0),f.lineTo(1.1,.35),f.lineTo(0,.7),f.lineTo(0,0)},i.paint(e,{rough:.3}),[.04,1.25,0])),h.position.set(s?l+.1:2.05,H+o*3,s?1.35:1.7);let p=Se(i,n);return p.scale.setScalar(c),t.add(h,p),{sounds:[[.3,"ding"],[.65,"ding2"],[1,"ding3"],[1.05,"tada"]],camera:{from:[-1,.2,12.4],to:[0,.45,0],fov:29},at(f){let u=Math.min(2,Math.floor(f/.35)),d=Ne((f-u*.35)/.3),v=u-1,g=s&&!u?-l:z((v-1)*l+a,(u-1)*l+a,d),m=z(o*(v+1),o*(u+1),Gt(d))+Math.sin(d*Math.PI)*.75,_=f>1.05,b=_?ri(f-1.05,.4,.4):{y:0,press:0};return p.position.set(_?l+a:g,H+(_?o*3+b.y:m),s&&!u?z(3.4,2.1,d):2.1),p.press(_?b.press:d>.95?.3:0),p.both(_?1:.4,0),p.mouth(_?1:0),h.rotation.z=lt(f,7)*.05,h.scale.setScalar(c),h.scale.y=c*kt(f,.95,1.25),{}}}}function My({toys:i,all:t,value:e,d:n,up:s}){let r=(f,u)=>{let d=new et,v=i.paint("#d8ecff",{rough:.04,light:1.9,clear:.3}),g=i.paint(f,{rough:.1,glow:.12}),m=i.eyes(.17,.42,{lid:g});return m.position.set(0,.95,.62),d.add(i.turned("juice",[[0,.12],[.56,.12],[.7,1.35],[0,1.4]],g),i.turned("glass",[[0,0],[.62,0],[.66,.06],[.86,1.8],[.8,1.82],[.6,.12],[0,.1]],v),i.rod(.05,2.1,i.paint("#ff3b3b"),[.25,1.5,-.2],[0,0,u*.3]),m,i.ring(.15,.028,i.paint("#17181d"),[0,.68,.64],[0,0,Math.PI],Math.PI)),d.eyes=m,t.add(d),d},o=[r("#ff8a1f",1),r("#ff4f86",-1)],a=i.sign(String(e??66),1.35,i.paint("#ffc94d",{metal:1,rough:.16,light:1.3}),{deep:.24,edge:.04});t.add(a);let l=s?.88:1.12,{min:c,max:h}=new Dn().setFromObject(a),p=s?Math.min(1.7,2.75/(h.x-c.x)):1.35;return{seen:o.map(f=>[f,.27]),sounds:[[.26,"clink"],[1.1,"clink"]],at(f){let u=v=>ut(f,v,5);o.forEach((v,g)=>{let m=g?1:-1,_=z(3.4,.875*l,Ee(f,0,.26,2))+(s?.06:.5)*(f>.26?Math.sin(Math.min(1,(f-.26)/.84)*Math.PI):0);v.position.set(m*_,H+.5+Math.abs(lt(f,4))*.12,2.3),v.rotation.z=m*(-.16+.3*(u(.26)+u(1.1))*Math.cos(f*20)),v.scale.setScalar(l),v.eyes.look(-m*.8,.15),v.eyes.shut(u(.26)>.3||u(1.1)>.3?.95:0)}),a.position.set(0,z(-1,s?2:1.75,kt(f,.24,.55,2)),1.8),a.scale.setScalar(p*kt(f,.24,.5)),a.rotation.y=lt(f,2)*.35;let d=f<1.1?.26:1.1;return n.set.sparks.burst(0,H+2.4,2.6,{fast:4.5,wide:1.5,fall:7,life:.8,way:[0,1,.3],heat:"#ffd98a",size:.8}).at(f-d),{shake:.4*(u(.26)+u(1.1))}}}}function Sy({toys:i,all:t,value:e,d:n,up:s}){let r=new et,o=i.paint("#ffb52e",{metal:1,rough:.16,light:1.4}),a=i.paint("#d98a14",{metal:1,rough:.3,light:1}),l=i.eyes(.17,.5,{lid:o});l.position.set(0,-.42,.22);let c=i.sign(String(e??100),.86,a,{deep:.12,edge:.03});c.position.set(0,.3,.24),r.add(i.rod(1.6,.36,o,[0,0,0],[Math.PI/2,0,0]),i.ring(1.42,.07,a,[0,0,.18]),c,l,i.ring(.18,.03,a,[0,-.7,.22],[0,0,Math.PI],Math.PI)),t.add(r);let h=s?.84:1;return{sounds:[[0,"coin"],[.95,"coin2"]],at(p){let{y:f,press:u}=ri(Math.min(p,2.35)+.47,.94,(s?3:2.2)*(p<.47?1:.7));return r.position.set(0,H+1.6*h+(p<2.35?f:0),2.2),r.rotation.set(0,p<1.4?p*9:1.4*9+(Math.ceil(1.4*9/dn)*dn-1.4*9)*kt(p,1.4,1.9),0),r.scale.set(h*(1+u*.1),h*(1-u*.14),h),l.shut(p>2.4&&p<2.55?.95:0),n.set.sparks.burst(0,H+.05,2.3,{fast:5,wide:1.7,fall:7,life:.7,way:[0,.7,.2],heat:"#ffd98a"}).at((p-.47)%.94),{shake:u*.5}}}}function wy({toys:i,all:t,value:e,board:n,up:s}){let r=new et,o=i.paint("#ff2f2f",{rough:.12,light:1.1}),a=i.paint("#cfd5df",{metal:1,rough:.16,light:1.3}),l=new et,c=i.sign(String(e??"!"),.72,i.paint("#ffffff"));c.position.set(.1,0,.94),l.add(i.ball(1,o,[0,0,0],[1.12,.98,.9]),i.ball(.45,o,[-.05,.72,.5],[1.4,.8,.9]),i.brick(.55,1.25,1.2,.2,i.paint("#ffffff",{rough:.35}),[-1.1,0,0]),c);let h=Array.from({length:9},()=>i.ring(.42,.07,a,[0,0,0],[0,Math.PI/2,0]));r.add(l,...h),t.add(r),s?(r.position.set(0,H-.5,1.7),r.rotation.z=Math.PI/2,r.scale.setScalar(.92),c.position.set(0,.05,.94),c.rotation.z=-Math.PI/2,n.position.y=1.6):(r.position.set(-6.2,.2,2),n.position.x=2.2);let p=n.position.y;return{sounds:[[.1,"boing"],[.24,"boom"],[.3,"bell"]],at(f){let u=f<.24?Ee(f,0,.24,2):1-(s?.16:.34)*Gt(f,.3,1.2)+.2*ut(f,.24,3)*Math.sin((f-.24)*22),d=s?z(-1.4,3.3,u):z(1.6,6.9,u);l.position.set(d,lt(f,4)*.05,0),l.rotation.z=lt(f,9)*.05,h.forEach((g,m)=>g.position.set((m+.5)/9*(d-1.35),lt(m+f*5,1)*.06,0)),n.position.z=-.8-1.1*ut(f,.24,3);let v=.55*ut(f,.24,2.6)*Math.cos((f-.24)*9);return n.rotation.set(s?-v*.8:0,s?0:v,0),s&&(n.position.y=p+.5*ut(f,.24,3)),{shake:1.5*ut(f,.24,6),shock:.24}},end(){n.rotation.set(0,0,0)}}}function Ay({toys:i,all:t,value:e,own:n,up:s}){let r=new et,o=["#3b82ff","#ffffff","#ffc933","#ffffff"];for(let f=0;f<8;f+=1)r.add(i.mesh(i.keep("dome",()=>new Fi(1.75,10,14,0,dn/8,0,1.35)),i.paint(o[f%4],{rough:.45,double:!0}),[0,2,0],[0,f*dn/8,0]));let a=i.paint("#e8ebf0",{rough:.6});for(let f=0;f<6;f+=1){let u=f/6*dn,[d,v]=[1.66*Math.sin(u),1.66*Math.cos(u)],g=Math.hypot(d,1.5,v),m=i.rod(.014,g,a,[d/2,1.62,v/2]);m.rotation.set(Math.atan2(v,1.5),0,-Math.atan2(d,Math.hypot(1.5,v))),r.add(m)}let l=Se(i,{...n,glasses:!0});r.add(l),l.position.y=-.4;let c=new et;for(let[f,u,d]of[[1.7,"#ff3b3b",.05],[1.25,"#ffffff",.08],[.75,"#ff3b3b",.11]])c.add(i.rod(f,.1,i.paint(u,{rough:.4}),[0,d,0]));let h=So(i,String(e??""),{post:.9,w:1.3,h:.95,color:"#ffc933"});if(h.position.set(2.7,H,1.8),c.position.set(0,H,2.2),h.visible=e!=null,s){for(let f of[r,c])f.scale.setScalar(.82);h.position.set(.98,H,.4)}t.add(r,c,h);let p=1.05;return{sounds:[[0,"up"],[p,"ding"],[p+.1,"tada"]],camera:{from:[.6,.2,12.6],to:[0,.3,0],fov:29},at(f){let u=Ne(f/p),d=f>p;r.position.set(lt(f,4)*.5*(1-u),z(s?1.7:.8,H+.55,u),2.2),r.rotation.z=lt(f,4,1)*.16*(1-u*.8);let v=Gt(f,p,p+.9);return r.children.forEach(g=>{g!==l&&(g.visible=v<1,g.scale.y=g.geometry===i.shapes.get("dome")?1-v*.8:g.scale.y,g.position.x=g.geometry===i.shapes.get("dome")?v*(s?.2:1.8):g.position.x,s&&g.geometry===i.shapes.get("dome")&&(g.position.z=-1.6*v)),g!==l&&g.geometry!==i.shapes.get("dome")&&(g.visible=!d)}),l.press(.7*ut(f,p,6)),l.both(d?1:.95,0),l.mouth(d?1:0),l.eyes.look(0,d?.1:-.8),{shake:.4*ut(f,p,7)}}}}function Ty({toys:i,all:t,value:e,own:n,up:s}){let r=new et,o=wo(i,"#ff3b3b",String(e??""));o.scale.setScalar(1.5),o.position.y=2.5;let a=new et;a.add(i.brick(1.05,.75,1,.12,i.paint("#a8703a",{rough:.7}),[0,0,0]));for(let h of[-.45,.45])for(let p of[-.4,.4])a.add(i.rod(.02,.8,i.paint("#5a3a1c"),[h,.7,p]));let l=Se(i,n);l.scale.setScalar(.8),l.position.set(0,-.25,.1),a.add(l),r.add(o,a);let c=[pc(i,.9),pc(i,.7),pc(i,.8)];return t.add(r,...c),{seen:[[r,.5],...c.map(h=>[h])],sounds:[[0,"up"],[.5,"tada"]],camera:{from:[0,-.4,12.4],to:[0,.6,0],fov:30},at(h){return r.position.set(lt(h,1.6)*.35,z(-3.4,-1.15,kt(h,0,.8,2))+h*(s?.34:.16),2),r.scale.setScalar(s?.95:.86),r.rotation.z=lt(h,1.8,1)*.07,l.both(.9+lt(h,11)*.2,0),l.mouth(1),l.eyes.look(0,-.3),c.forEach((p,f)=>p.position.set((s?[-1.5,1.45,-1.2]:[-3.6,3.5,-3])[f]+lt(h,1,f)*.2,(s?[3.2,1.6,.2]:[1.9,.6,-.5])[f]-h*.8,[1,1.6,3][f])),{}}}}function Ey({toys:i,all:t,own:e,up:n,times:s=1}){let{one:r,head:o,eyes:a,ears:l,hero:c,tail:h,legs:p}=Ao(i,e),f=Array.from({length:Math.min(4,(s-1)*2)},(d,v)=>{let g=Ao(i,e);return g.hero.visible=!1,g.one.scale.setScalar(.62),g.side=v%2?1:-1,g.far=2.3+(v>>1)*1.35,t.add(g.one),g}),u=[0,1,2].map(()=>{let d=i.slab("heart",.22,.09,Ep,i.paint("#ff5c9d",{rough:.2}));return t.add(d),d});return t.add(r),{seen:f.map((d,v)=>[d.one,.8+v*.12]),sounds:[[.75,"bark"],[1.05,"bark"],[1.3,"aww"]],camera:{from:[.3,-.7,10.6],to:[0,.05,0],fov:28},at(d){let v=kt(d,0,.75,1.7),g=d<.75;if(r.scale.setScalar(1.25),r.position.set(z(-7,0,v),H+(g?Math.abs(lt(d,20))*.25:0),2.4),r.rotation.y=g?z(1.3,.2,Gt(d,.45,.75)):.2,n){let[[m,_],[b,y]]=[bc(v,-.7,-7,1.6),bc(v+.02,-.7,-7,1.6)];r.position.set(m,r.position.y,_),r.rotation.y=z(Math.atan2(b-m,y-_),.12,Gt(d,.5,.75))}return p.forEach((m,_)=>m.rotation.x=g?lt(d,20,_%2?0:Math.PI)*.7:0),h.rotation.set(-.5,0,lt(d,26)*.7),o.rotation.set(0,0,d>1?.24*Gt(d,1,1.2):0),l.forEach((m,_)=>m.rotation.x=g?-.6:lt(d,5,_)*.08),f.forEach((m,_)=>{let b=kt(d,.3+_*.12,1+_*.12),{y}=ri(d+_*.1,.34,.35);m.one.visible=b>0,m.one.position.set(m.side*z(9.5,m.far,b),H+y,2.2+_%2*.4),m.one.rotation.y=-m.side*z(1.3,.25,b),n&&(m.one.position.set(m.side*(_<2?1.05:z(4,.68,b)),H+y,_<2?z(-6,.1,b):4),m.one.rotation.y=-m.side*(_<2?.1:z(1.5,.3,b)),m.one.scale.setScalar(_<2?.75:.5)),m.tail.rotation.set(-.5,0,lt(d,24,_)*.7)}),a.look(0,.25),c.both(.9+lt(d,13)*.3,0),c.mouth(1),u.forEach((m,_)=>{let b=d-.95-_*.28;m.visible=b>0&&b<1.4,m.position.set((n?.45:.9)+lt(b,4,_)*.25+_*.3,H+2.9+b*1.2,2.4),m.scale.setScalar(.42*kt(b,0,.2)*(1-Gt(b,1,1.4)))}),{}}}}function Cy({toys:i,board:t,on:e,all:n,up:s}){let r=i.eyes(.26,.64,{lid:i.paint("#15161b",{rough:.6})});r.position.set(0,.4,.12),e(t,r);let o=i.paint("#e9b98a",{rough:.6}),a=i.paint("#f6dcc0",{rough:.7}),c=(s?[[-1,3.1,.5],[1.05,3,-.4],[1.05,-.75,.6]]:[[-3.1,1.7,.5],[2.9,1.2,-.4],[2.4,-.7,.9]]).map(([u,d,v],g)=>{let m=new et;return m.add(i.brick(1.5,.5,.08,.24,o,[0,0,0]),i.brick(.5,.42,.1,.04,a,[0,0,.02])),m.position.set(u,d,.5),m.rotation.z=v,m.at=.12+g*.16,n.add(m),m}),h=["?","?","?"].map(u=>{let d=i.sign(u,.7,i.paint("#ffffff",{rough:.3}),{deep:.16,edge:.03});return n.add(d),d}),[p,f]=[s?.8:1.05,t.position.y];return{seen:[[t,0,.1],[t,1.6]],sounds:[[.1,"wall"],[.26,"wall"],[.42,"wall"],[.6,"down"],[1.7,"squeak"]],at(u){let d=Gt(u,.1,.5)-.62*Gt(u,1.25,1.55);t.position.y=f-d*(f+(s?1.45:2.1)),t.rotation.z=lt(u,30)*.04*ut(u,.1,2),c.forEach(g=>g.scale.setScalar(Math.max(.001,gs(u,g.at,g.at+.2,.2))*p));let v=u<1.5?.2:Math.sign(lt(u-1.5,6))*.95;return r.look(v,u<1.2?.7:.1),r.shut(u>.12&&u<1.2?.7:0),h.forEach((g,m)=>{let _=u-.75-m*.14;g.visible=_>0,g.position.set((m-1)*(s?.9:1.1),.4+m*(s?.5:.14)+_*.35,1.4),g.scale.setScalar(.8*kt(_,0,.25)),g.rotation.z=(m-1)*-.25+lt(u,4,m)*.1}),{shake:.7*(ut(u,.12,10)+ut(u,.28,10)+ut(u,.44,10))}},end(){t.rotation.z=0}}}function Ry({toys:i,all:t,d:e,up:n,times:s=1}){let{one:r,stalks:o,eyes:a}=To(i),l=new et,c=i.paint("#e8ebf0",{metal:1,rough:.2});l.add(i.rod(.07,2.4,c,[0,1.2,-1.2]),i.rod(.07,2.4,c,[0,1.2,1.2]));let h=i.brick(.06,.42,2.4,.02,i.paint("#ff3b3b",{rough:.4}),[0,1.2,0]);l.add(h),l.position.set(1.7,H,2);let p=new et,f=i.paint("#ffb52e",{metal:1,rough:.14,light:1.4});p.add(i.turned("cup",[[0,0],[.42,0],[.42,.12],[.1,.24],[.1,.5],[.5,.8],[.6,1.4],[.52,1.4],[.4,.85],[0,.6]],f),i.ring(.3,.06,f,[.62,1.05,0]),i.ring(.3,.06,f,[-.62,1.05,0])),t.add(r,l,p);let u=Array.from({length:Math.min(4,s-1)},(d,v)=>{let{one:g}=To(i);return g.scale.setScalar(.42),t.add(g),g});return n&&(l.rotation.y=Math.PI/2),{seen:[[p,1.1]],sounds:[[.4,"squeak"],[.85,"tada"]],camera:{from:[1.2,-.7,11],to:[.2,0,0],fov:28},at(d){let v=-1.5+d*.95+lt(d,5)*.05;r.position.set(v,H,2),r.rotation.y=-.35,r.scale.set(1.15+lt(d,5)*.05,1.15,1.15),o.forEach((m,_)=>m.rotation.set(0,0,lt(d,4,_*2)*.16-.1)),a.forEach(m=>{m.look(.3,d>1?.5:0),m.shut(d<.8?.45:0)}),u.forEach((m,_)=>{m.position.set(v-2.2-_+(_===1?kt(d,.6,2,2)*4.8:0),H+(_===1&&d>.6&&d<1.9?.2:0),2.7),m.rotation.y=-.35});let g=d-.85;if(h.visible=g<.5,h.position.x=Math.max(0,g)*3,h.rotation.y=Math.max(0,g)*2,p.position.set(-1.6,z(7,H,gs(d,.8,1.2,.05)),3),p.scale.setScalar(.9),n){let m=-.3+d*.95+lt(d,5)*.05;r.position.set(.1,H,m),r.rotation.y=-1.15,l.position.set(0,H,1.55),p.position.set(-.95,p.position.y,3.1),p.scale.setScalar(.72),u.forEach((_,b)=>{let y=b===1?kt(d,.6,1.8,2)*4.2:0;_.position.set(b%2?.98:-.75,H+(y&&d<1.8?.2:0),m-1.1-(b>>1)*.9+y),_.rotation.y=-1.3})}return d>.85&&e.set.paper.at((d-.85)*1.1),{shake:.4*ut(d,1.1,8)}}}}function Py({toys:i,all:t,up:e}){let n=mc(i,"#ff3b3b","20"),s=mc(i,"#2fa34a","5");n.position.set(-1.6,H,1.4),s.position.set(1.6,H,1.4);let r=new et,o=i.paint("#c08a4e",{rough:.7}),a=i.sign("20",.34,i.paint("#4a2c10",{rough:.7}));a.position.set(0,.45,.47),r.add(i.brick(1.05,.9,.9,.05,o,[0,.45,0]),i.box(.2,.92,.92,i.paint("#e8c48a",{rough:.5}),[0,.45,0]),a);let l=Se(i,{hair:"#3b82ff"}),c=Se(i,{hair:"#ff3b3b"});return t.add(n,s,r,l,c),e?Iy({toys:i,all:t,left:n,right:s,box:r,five:l,twenty:c}):{sounds:[[0,"ring"],[.5,"squeak"],[1.2,"ohh"]],camera:{from:[0,-.3,12.2],to:[0,.25,0],fov:28},at(h){s.leaf.rotation.y=-1.9*kt(h,.1,.4),n.leaf.rotation.y=-1.25*kt(h,.75,1.1);let p=Hn(h,{from:[1.5,1.5,2.6],speed:[.05,1,0],floor:H,fall:12,bounce:.25,times:2});r.position.set(p.x,p.y,p.z),r.rotation.y=.2;let f=ri(h,.42,.4);l.position.set(1.75,H+(h>.5?f.y:0),1.75),l.scale.setScalar(1.12*kt(h,.2,.5)),l.both(h>.5?1:.3,0),l.mouth(h>.5?1:0),l.eyes.look(0,-.4),c.position.set(z(-1.9,-1.3,kt(h,.9,1.2)),H,1.7),c.rotation.y=.7*Gt(h,1,1.3),c.scale.setScalar(1.12);let u=Gt(h,1.45,1.6)-Gt(h,2.1,2.3);return c.both(.42*u,.3*u),c.eyes.look(h>1.45?0:.9,h>1.45?.2:-.3),c.mouth(h>1&&h<1.5?1:0),{shake:.3*ut(h,.62,8)}}}}function Iy({toys:i,all:t,left:e,right:n,box:s,five:r,twenty:o}){let a=i.paint("#e9dcc6",{rough:.6}),l=H+2.5;t.add(i.box(3.1,.16,1.7,a,[0,l-.08,1.3]),i.box(.14,2.4,.14,a,[-1.45,H+1.2,2]),i.box(.14,2.4,.14,a,[1.45,H+1.2,2])),e.position.set(.5,H,.9),n.position.set(-.5,l,.9);for(let c of[e,n])c.scale.setScalar(.74);return s.scale.setScalar(.7),{sounds:[[0,"ring"],[.5,"squeak"],[1.2,"ohh"]],at(c){n.leaf.rotation.y=-1.9*kt(c,.1,.4),e.leaf.rotation.y=-1.25*kt(c,.75,1.1);let h=Hn(c,{from:[.85,l+2,1.7],speed:[.05,1,0],floor:l,fall:12,bounce:.25,times:2});s.position.set(h.x,h.y,h.z),s.rotation.y=.2,r.position.set(z(-.5,.05,kt(c,.2,.5)),l+(c>.5?ri(c,.42,.4).y:0),1.6),r.scale.setScalar(.85*kt(c,.2,.5)),r.both(c>.5?1:.3,0),r.mouth(c>.5?1:0),r.eyes.look(.5,-.4);let p=kt(c,.9,1.25);o.position.set(z(.4,-.45,p),H,z(1.1,2.2,p)),o.scale.setScalar(.95);let f=Gt(c,1.45,1.6)-Gt(c,2.1,2.3);return o.both(.42*f,.3*f),o.eyes.look(c>1.45?0:.3,c>1.45?.2:.95),o.body.rotation.x=-.25*(Gt(c,1.1,1.25)-Gt(c,1.4,1.5)),o.mouth(c>1&&c<1.5?1:0),{shake:.3*ut(c,.62,8)}}}}function Ly({toys:i,all:t,up:e}){let n=wo(i,"#ff3b52"),s=i.paint("#ff3b52",{rough:.12,light:1.1}),r=i.eyes(.17,.46,{lid:s});r.position.set(0,.25,.93);let o=i.ball(.12,i.paint("#17181d"),[0,-.18,.93],[1,1.2,.4]);return n.add(r,o),t.add(n),{sounds:[[.12,"pfff"],[2,"splat"]],camera:{from:[0,-.3,12.2],to:[0,.3,0],fov:29},at(a){let l=Ne((a-.1)/1.75),c=l*15,h=(e?.85:2.9)*Math.sin(l*Math.PI)**.6,p=1-l,[f,u]=[Math.sin(c)*h,(e?1.1:.5)+Math.sin(c*1.6+1)*(e?1.7:1.3)*p+l*(e?-1.2:-.6)],d=a>1.85,v=Ee(a,1.85,2.02,2);n.position.set(d?.2:f,d?z(-.1,H+.12,v):u,2.4+Math.cos(c)*.6*p),n.rotation.set(0,0,a<.1||d?d?.3:0:-c+Math.PI/2);let g=(e?1.2:1.45)*(.24+.76*p);return n.scale.set(g*(d?1.5:1),g*(d?.5:1+.12*Math.sin(a*50)),g),r.look(d?0:Math.sin(c),0),r.shut(d?.55:0),o.scale.set(.12,d?.03:.15,.05),{}}}}function Dy({toys:i,all:t,up:e,times:n=1}){let s=new et,r=i.paint("#f3f5fa",{rough:.1,light:.9}),o=i.paint("#ffc933",{metal:1,rough:.18}),a=i.paint("#3fb3ff",{rough:.06,light:1.4,glow:.1}),l=i.eyes(.17,.5,{lid:r});l.position.set(0,.95,1.02),s.add(i.slab("tub",1.9,.16,b=>Mo(b,4,1.3,.55),r,[0,.95,0]),i.brick(4.3,2.1,.2,.3,r,[0,1.62,0],[Math.PI/2,0,0]),i.slab("sea",.2,.05,b=>Mo(b,3.7,1.6,.3),a,[0,1.72,0],[Math.PI/2,0,0]),l,i.ring(.15,.03,i.paint("#17181d"),[0,.66,1],[0,0,Math.PI],Math.PI));for(let b of[-1.5,1.5])for(let y of[-.6,.6])s.add(i.ball(.22,o,[b,.2,y]));let c=new et;c.add(i.rod(.1,1.2,o,[0,.5,0]),i.rod(.1,.7,o,[.3,1.05,0],[0,0,Math.PI/2]),i.rod(.1,.3,o,[.62,.92,0])),c.position.set(-1.9,1.6,0);let h=i.rod(.09,1.1,a,[-1.28,1.9,0]);s.add(c,h);let{one:p,eyes:f}=Eo(i);s.add(p),s.position.set(0,H,1.8);let u=Array.from({length:Math.min(8,(n-1)*3)},(b,y)=>{let{one:S}=Eo(i);return S.scale.setScalar(.5),S.place=[(y%2?1:-1)*(2.7+(y>>1)*.75),2.6+y%3*.5],t.add(S),S}),d=Array.from({length:14},(b,y)=>{let S=i.ball(.13+y%3*.05,a);return t.add(S),S});t.add(s);let[v,g,m]=e?[.7,1.15,.7]:[1,0,1],_=e?.36:.5;if(s.scale.setScalar(v),s.position.y=H+g,e){let b=["#3fb3ff","#f3f5fa"].map(y=>i.paint(y,{rough:.2}));for(let y=0;y<8;y+=1)t.add(i.brick(.54,.54,1.5,.05,b[(y+(y>>2))%2],[(y%4-1.5)*.56,H+.28+(y>>2)*.56,1.6]));p.scale.setScalar(1.35),u.forEach((y,S)=>y.place=[(S%4-1.5)*.62+(S>3?.3:0),S>3?4.1:3.3])}return{sounds:[[0,"water"],[.5,"quack"],[1.4,"quack"]],camera:{from:[.8,.1,11.6],to:[0,.05,0],fov:29},at(b){let y=lt(b,4);return s.rotation.z=y*.025,p.position.set(y*.7,1.82+lt(b,5.4,1)*.12,.05),p.rotation.set(0,.3+y*.4,lt(b,4,1)*.16),f.look(.2,.1),u.forEach((S,M)=>{let{y:x,press:w}=ri(b+M*.13,.36,.3);S.position.set(S.place[0],H+.12+x,S.place[1]),S.rotation.y=-S.place[0]*.2+lt(b,6,M)*.2,S.scale.set(_*(1+w*.2),_*(1-w*.3),_)}),l.look(.1,.9),l.shut(.25),h.scale.x=.09*(1+lt(b,40)*.15),d.forEach((S,M)=>{let x=M%2?1:-1,w=(b*1.1+M*.137)%1,A=Hn(w*1.1,{from:[x*2*m,H+g+1.7*v,2+M*7%5*.2-.4],speed:[x*(e?.05+M%4*.06:.6+M%4*.35),1.6+M%3*.7,.8],floor:H+.08,fall:8,bounce:.2,times:1});S.position.set(A.x,A.y,A.z)}),{}}}}function Ny({toys:i,all:t,value:e,own:n,up:s}){let r=mc(i,"#7a4a24",String(e??169)),[o,a]=s?[-.85,1.05]:[-1.6,1.25];r.position.set(s?.42:.7,H,s?.9:1.2),s&&r.scale.setScalar(1.12);let l=Se(i,n),c=new et,h=i.paint("#ffc933",{metal:1,rough:.16,light:1.3});c.add(i.ring(.34,.09,h,[0,0,0]),i.rod(.075,1.3,h,[.95,0,0],[0,0,Math.PI/2]),i.box(.12,.34,.12,h,[1.45,-.18,0]),i.box(.12,.26,.12,h,[1.2,-.14,0]));let p=i.eyes(.2,.5,{lid:i.paint("#7a4a24",{rough:.3})});return p.position.set(.85,1.75,.12),r.leaf.add(p),t.add(r,l,c),{sounds:[[.15,"rattle"],[.75,"rattle"],[1.45,"ohh"]],camera:{from:[-.4,-.3,11.6],to:[0,.2,0],fov:28},at(f){let u=f>.12&&f<.6||f>.75&&f<1.25,d=Gt(f,1.35,1.5);l.scale.setScalar(a),l.position.set(o,H,s?2:2.3),l.rotation.y=z(.95,.05,d),l.arm(1,z(.5,.45,d),z(1.3,.2,d)),l.arm(0,.45*d,.2*d),l.eyes.look(d>.5?0:.7,.1),l.mouth(d>.5?1:0);let v=Ee(f,1.35,1.6);return c.position.set(o+z(.45,s?.1:-.9,d),H+z(s?1.15:1.35,.35,v),s?z(2.2,3.1,d):2.6),s&&c.scale.setScalar(.72),c.rotation.set(u?lt(f,34)*.7:0,.12,d*-.5),r.rotation.z=u?lt(f,34)*.012:0,p.look(-.8,-.1),p.shut(f<.4?.9:u?.4:.15),{shake:u?.12:0}}}}function Uy({toys:i,all:t,up:e}){let n=new et,s=i.paint("#e9dcc6",{rough:.6});n.add(i.box(.5,3.4,.6,s,[-2.2,1.7,0]),i.box(.5,3.4,.6,s,[2.2,1.7,0]),i.box(4.9,.5,.6,s,[0,3.45,0]),i.box(4,3.2,.05,i.paint("#0b0c11",{rough:.9}),[0,1.6,-.2]));for(let h=0;h<7;h+=1)n.add(i.brick(.72,.95,.12,.3,i.paint(h%2?"#ffffff":"#ff3b3b",{rough:.4}),[(h-3)*.7,3.1,.62],[-.65,0,0]));let r=new et,o=i.paint("#aab3c2",{metal:.7,rough:.35});for(let h=0;h<12;h+=1)r.add(i.box(3.9,.24,.1,o,[0,h*.262+.13,0],[.18,0,0]));let a=i.eyes(.26,.9,{lid:o});a.position.set(0,1.75,.12),r.add(a,i.ring(.24,.045,i.paint("#17181d"),[0,1.2,.12],[0,0,0],Math.PI)),n.add(r),n.position.set(0,H,1.3),e&&(n.scale.set(.63,.95,.63),a.scale.y=.63/.95);let l=["Z","Z","Z"].map(h=>{let p=i.sign(h,.6,i.paint("#ffffff"),{deep:.12,edge:.02});return t.add(p),p});t.add(n);let c=.42;return{sounds:[[0,"shutter"],[c,"boom"],[1.1,"snore"]],camera:{from:[.6,-.4,12],to:[0,.35,0],fov:28},at(h){return r.position.y=(1-Ee(h,0,c,1.8))*3.1+.12*ut(h,c,6)*Math.abs(Math.sin((h-c)*26)),a.look(0,0),a.shut(h<.75?.35:z(.35,1,Gt(h,.75,1))),l.forEach((p,f)=>{let u=h-1.05-f*.3;p.visible=u>0,e?p.position.set(u*.62-.25,H+2+u*1.5,2):p.position.set(1.2+u*.6+f*.1,H+2.6+u*.6,2),p.scale.setScalar(e?.26+u*.3:.35+u*.35),p.rotation.z=lt(u,3)*.2-.1}),{shake:1.3*ut(h,c,7),shock:c}}}}function Fy({toys:i,all:t,d:e,own:n,up:s}){let r=i.paint("#c8102e",{rough:.55}),o=[-1,1].map(p=>{let f=new et;for(let u=0;u<9;u+=1)f.add(i.rod(.36,6.4,r,[p*(.3+u*.62),.9,0],void 0,.36));return f.position.z=3,t.add(f),f}),a=Se(i,n),l=new et,c=i.paint("#17181d",{rough:.25});l.add(i.rod(.5,.06,c,[0,0,0]),i.rod(.3,.5,c,[0,.27,0]),i.rod(.31,.1,i.paint("#ff3b3b"),[0,.08,0])),l.position.set(0,1.42,0),a.crest.visible=!1,a.body.add(l),a.scale.setScalar(s?1.45:1.55),t.add(a);let h=s?.09:.32;return{seen:o.map(p=>[p]),sounds:[[0,"drum"],[.62,"tada"]],camera:{from:[0,-.4,12],to:[0,.15,0],fov:28},high:{from:[0,0,12.6],to:[0,.35,0],fov:28},at(p){let f=Gt(p,s?0:.12,.75);o.forEach((d,v)=>{let g=v?1:-1;d.position.x=g*f*(s?1.05:3.3),d.children.forEach((m,_)=>{m.position.x=g*(.3+_*z(.62,h,f))+lt(p,6,_)*.03,m.rotation.z=g*f*.05*_*.2})});let u=Gt(p,1,1.25)-Gt(p,1.7,1.95);return a.position.set(0,H+ri(Math.max(0,.5-p),.5,.2).y,1.9),a.body.rotation.x=u*.7,l.position.set(u*(s?.36:.65),1.42+u*.2,u*.3),l.rotation.z=-u*.9,a.arm(1,.35+u*.4,u*.7),a.arm(0,p<.95?.95+lt(p,13)*.15:.1,0),a.mouth(0),a.eyes.shut(u*.9),p>.6&&e.set.paper.at(p-.6),{}}}}function Oy({toys:i,board:t,all:e,own:n,up:s}){let r=new et,o=i.paint("#17181d",{rough:.25}),a=i.paint("#8a4a1f",{rough:.3}),l=i.eyes(.62,.001);l.children[1].visible=!1,l.position.z=-.15,r.add(i.ring(1.15,.13,i.paint("#d6dbe4",{metal:1,rough:.12,light:1.4}),[0,0,0]),i.pill(.17,1.3,a,[1.25,-1.25,0],[0,0,Math.PI/4]),l);let c=Se(i,n);c.position.set(2.7,H,2.4),c.scale.setScalar(1.2);let h=new et,p=i.paint("#ffd21f",{rough:.3});h.add(i.brick(2.6,.34,.05,.03,p,[1.3,0,0]),i.brick(.8,.8,.4,.2,o,[-.1,0,0]));for(let f=0;f<9;f+=1)h.add(i.box(.025,f%2?.1:.18,.02,o,[.5+f*.24,.07,.04]));return h.position.set(-3.4,H+.6,2.6),e.add(r,c,h),s?(c.position.set(.55,H,2.6),h.position.set(-.95,H+.42,2.4),h.rotation.z=Math.PI/2,r.scale.setScalar(.86)):t.position.x=-.4,{seen:[[r,.3]],sounds:[[.05,"whoosh"],[.55,"squeak"],[1.1,"ohh"]],at(f){let u=kt(f,0,.4);return r.position.set(z(4,s?-.15:-.3,u)+lt(f,2.4)*(s?.2:.45),z(-1,s?1.75:.95,u)+lt(f,3.1)*.25,1.9),r.rotation.z=lt(f,2)*.08,l.look(lt(f,2.4,1)*.9,lt(f,3.1,1)*.6),h.scale.x=.2+.8*kt(f,.35,.75),c.both(.86+lt(f,16)*.05,.25),c.mouth(1),c.rotation.set(0,-.5,lt(f,8)*.06),c.eyes.look(-.6,.4),{}}}}function ky({toys:i,all:t,own:e,up:n}){let s=new et,r=i.paint("#7a4424",{rough:.45}),o=i.paint("#4b2712",{rough:.45}),a=i.paint("#fff4da",{rough:.4}),l=i.paint("#17181d",{rough:.3}),c=[.5,.78].map(u=>{let d=new et;return d.add(i.brick(.09,u,.05,.03,l,[0,u/2,0])),d.position.set(0,0,.62),s.add(d),d});s.add(i.brick(2.5,2.7,1,.1,r,[0,.2,0]),i.box(2.2,.2,1.3,o,[-.85,1.95,0],[0,0,.7]),i.box(2.2,.2,1.3,o,[.85,1.95,0],[0,0,-.7]),i.rod(.92,.1,a,[0,0,.52],[Math.PI/2,0,0]),i.box(.9,.9,.1,l,[0,1.3,.48]));let h=[-1,1].map(u=>{let d=new et;return d.position.set(u*.46,1.3,.56),d.add(i.box(.46,.92,.06,o,[-u*.23,0,0])),s.add(d),d}),p=Se(i,e);p.scale.setScalar(.72),s.add(p);let f=new et;return f.add(i.rod(.04,1.5,l,[0,-.75,0]),i.rod(.32,.12,i.paint("#ffb52e",{metal:1,rough:.15}),[0,-1.5,0],[Math.PI/2,0,0])),f.position.set(0,-1.1,.2),s.add(f),s.position.set(0,n?1.15:.05,1.6),s.scale.setScalar(.84),n&&(f.scale.y=1.5,f.children[1].scale.y/=1.5),t.add(s),{sounds:[[0,"tick"],[.3,"cuckoo"],[.95,"cuckoo"],[1.6,"cuckoo"]],camera:{from:[.8,0,11.4],to:[0,.35,0],fov:28},at(u){let d=(u-.25)%.65,v=u<.25||u>2.2?0:Gt(d,0,.1)-Gt(d,.42,.55);return h.forEach((g,m)=>g.rotation.y=(m?1:-1)*2*Math.min(1,kt(u,.2,.3))*-1*(m?-1:1)),p.position.set(0,.62,.1+v*.95),p.both(v,.4),p.mouth(v>.5?1:0),c[0].rotation.z=-u*2,c[1].rotation.z=-u*24,f.rotation.z=lt(u,4.8)*.45,s.rotation.z=lt(u,4.8,1.5)*.02,{}}}}function By({toys:i,all:t,value:e,own:n,up:s}){let r=i.paint("#3f4c78",{rough:.6,light:.5}),o=i.paint("#f4f8ff",{rough:.5}),a=[],l=(...f)=>{a.push(...f),t.add(...f)};(s?[[-1.4,1.9,.4],[.3,2.9,-.4],[1.7,2.2,.3]]:[[-2.6,2.6,.6],[.4,3.6,-.6],[3.2,2.9,.2]]).forEach(([f,u,d],v)=>{l(i.turned(`peak${v}${s}`,[[u*.72,0],[u*.46,u*.36],[u*.3,u*.62],[u*.12,u*.9],[0,u]],r,[f,H,d]),i.turned(`snow${v}${s}`,[[u*.315,u*.6],[u*.22,u*.7],[u*.14,u*.9],[0,u*1.02]],o,[f,H,d]))});let h=Se(i,n);h.position.set(s?-.8:-3.1,H+(s?.85:1.35),2.3),h.scale.setScalar(s?.95:1.1),t.add(h),l(i.ball(1.2,r,[s?-.9:-3.1,H+(s?-.2:.25),2.1],[1.2,.95,1]));let p=[0,1,2].map(f=>{let u=i.sign(String(e??45),1,i.paint(["#ffb52e","#ff8a5c","#c76bff"][f],{rough:.25}),{deep:.2,edge:.03});return t.add(u),u});return{seen:a.map(f=>[f]),sounds:[[.05,"yodel"],[.7,"yodel",{volume:.5}],[1.35,"yodel",{volume:.22}]],camera:{from:[0,0,12.6],to:[0,.3,0],fov:29},at(f){let u=f<.55;return h.rotation.y=.8,h.both(u?.72:.2,u?.9:.4),h.mouth(u?1:0),h.eyes.look(.6,u?.4:.1),h.body.rotation.z=u?-.12:.05,p.forEach((d,v)=>{let g=f-.08-v*.65;d.visible=g>0;let m=kt(g,0,.6,2);s?d.position.set(z(-.4,[.5,-.35,.4][v],m),z(-.2,.15+v*1.35-v*v*.12,m),z(2.6,1.6-v*.6,m)):d.position.set(z(-2.2,-.4+v*2.1,m),z(.3,1.2+v*.55,m),z(2.4,1.2-v,m)),d.scale.setScalar(((s?1.3:1.5)-v*(s?.3:.42))*(.3+.7*m)),d.rotation.set(0,-.2,lt(f,3,v)*.06)}),{}}}}function zy({toys:i,all:t,d:e,own:n,up:s}){let r=Co(i,{rocket:!0});t.add(r.one);let o=Se(i,{...n,glasses:!0});return o.position.set(-.1,1.72,0),o.rotation.y=.8,r.one.add(o),{sounds:[[0,"tick"],[.68,"whoosh"],[.7,"boom",{volume:.5}]],camera:{from:[.6,-.4,12.4],to:[0,.2,0],fov:28},at(a){let l=Math.max(0,a-.7),c=1.12*kt(l,0,1.9,1.6),h=xu(c,...s?[1.15,1.75,H+1.95]:[2.9,1.5,H+1.6]),[p,f]=[Math.cos(h.turn),Math.sin(h.turn)],u=s?.72:.85,d=s?-.55:-2.4+Math.min(.7,a)*.7,[v,g]=[h.x+d*(1-Ne(c*9)),l>0?h.y:H];r.one.scale.setScalar(u),r.one.position.set(v,g,2),r.one.rotation.set(0,-.25,h.turn),r.move(a*(1+l*6),l>0?.3:0),o.both(l>0?1:.2,0),o.mouth(l>0?1:0),o.body.rotation.z=l>0?.35:0;let m={fast:7,wide:.5,fall:3,life:.5,way:[-p,-f,0]};return e.set.sparks.burst(v-p*1.4*u,g-f*1.4*u+u,2,m).at(l>0&&c<1.1?l%.5+.02:-1),e.set.smoke.uniforms.from.value.set(d,H,1.7),e.set.smoke.at(l),{shake:l>0&&l<1.4?.3:0}}}}function Gy({toys:i,all:t,d:e,own:n,up:s}){let r=new et,o=i.paint("#ff3b52",{rough:.25}),a=i.paint("#ffc933",{metal:1,rough:.2,light:1.2});r.add(i.brick(2.5,1.8,2.2,.1,o,[0,.9,0]),i.box(.4,1.82,2.24,a,[0,.9,0]),i.box(2.54,1.82,.36,a,[0,.9,0]));let l=new et;l.add(i.brick(2.8,.45,2.5,.08,o,[0,0,0]),i.box(.42,.47,2.54,a,[0,0,0]),i.ring(.36,.1,a,[-.34,.5,0],[0,.5,0]),i.ring(.36,.1,a,[.34,.5,0],[0,-.5,0]));let c=Se(i,n);c.scale.setScalar(1.35),t.add(r,l,c),r.position.set(0,H,2);let h=s?.92:1;for(let f of[r,l])f.scale.setScalar(h);let p=s?[.25,6.6,-2.2]:[2.3,7,-.6];return{sounds:[[.05,"rattle"],[.34,"pop"],[.4,"tada"]],at(f){r.rotation.z=f<.34?lt(f,50)*.05:0;let u=Hn(Math.max(0,f-.34),{from:[0,H+1.95*h,2],speed:p,floor:H+.25,fall:10,bounce:.3,times:3});l.position.set(u.x,u.y,u.z),l.rotation.z=f<.34?lt(f,50)*.05:-Math.min(dn,(f-.34)*4.4);let d=gs(f,.34,.75,.14);return c.visible=f>.32,c.position.set(0,H+.2+d*1.35,2),c.both(1,0),c.mouth(1),c.rotation.y=lt(f,4)*.3,f>.34&&e.set.paper.at((f-.34)*1.2),{shake:.7*ut(f,.34,7)}}}}var _u={breakfast:ry,three_doubles:ay,two_doubles:cy,three_triples:hy,three_twenties:uy,three_of_a_kind:fy,same_bed:dy,tight_group:py,straight:Ap,overtake:i=>Ap({...i,slow:!0}),both_bulls:my,all_red:gy,all_green:vy,sandwich:xy,slide:_y,upstairs:by,repdigit:My,ton:Sy,counter:wy,landing:Ay,best_so_far:Ty,cheer_up:Ey,three_misses:Cy,lonely_one:Ry,wrong_door:Py,crash:Ly,serial_bust:Dy,bogey:Ny,closed_shop:Uy,premiere:Fy,wire:Oy,steady:ky,echo:By,comeback:zy,surprise:Gy};var Vy={cool:.5,key:3.6,keyWide:.55,env:.5,rim:1.1,beams:.5,burst:.2,wall:.6,tubes:.9,people:.9,wild:.6,edge:.65,exposure:1.05},Hy={from:[-.6,-.2,12.4],to:[0,.12,0],fov:28},Wy={from:[-.3,0,12.6],to:[0,.35,0],fov:28};function Cp(i,{trick:t,darts:e,color:n,title:s="",by:r="",golden:o=!1,value:a=null,dice:l=0,times:c=1,mood:h="cheer",own:p={hair:n}}){let{stage:f,set:u,desk:d,toys:v}=i,{view:g,board:m}=f;v.golden=o;let _=i.tall>.5;m.group.position.set(0,_?1.35:1,-.8),m.group.rotation.set(0,0,0),m.group.scale.setScalar(_?1.06:1.16),m.glow({}),i.pose(e,n,3);let b=new et,y=[],S=(W,...V)=>{W.add(...V),y.push(...V)},x=(_u[t]??_u.surprise)({d:i,toys:v,all:b,on:S,board:m.group,darts:e,color:n,value:a,times:c,own:p,up:_,v:l,title2:s.replace(/[!¡]/g,"").toLocaleUpperCase()});f.props.add(b),d.colors(...o?["#ffa51f","#6b3a00"]:x.colors??[n,i.theme.second],!0),u.colors(o?"#ffb52e":n,"#ffffff","#ffd23f",o?"#ff9d14":i.theme.second);let{from:w,to:A,fov:C}=(_?x.high:x.camera)??(_?Wy:Hy),{seen:R=[]}=x,L=new Set(R.map(([W])=>W)),I=[...[m.group,...y,...b.children].filter(W=>!L.has(W)).map(W=>({of:W})),...R.filter(W=>W.length>1).map(([W,V,$=1/0])=>({of:W,from:V,to:$}))].map(W=>W.of===m.group?{...W,...m.whole}:W),F=_?_p+.07*(i.titles.linesOf(s).length-1):.12,B=l>=.5?-1:1,D={...Vy,...x.light};d.cue("party",{pace:30,more:D,mode:"fan"}),d.jump();let G=[...x.sounds??[]];return G.some(([,W])=>["tada","aww","ohh","laugh","charleston"].includes(W))||G.push([1.15,h==="cheer"?"tada":"laugh",{volume:.75}]),o&&G.push([0,"leg"]),{show:I,long:o?3.4:2.7,sounds:G,at(W){d.cue("party",{pace:10,more:D,mode:"fan"});let V=W*.12;g.from.set((w[0]+V)*B,w[1]+V*.3,w[2]-V),g.low=F,g.to.set(A[0]*B,A[1]-(_?0:.38),A[2]),g.fov=C,g.roll=0;let{shake:$=0,shock:st=null}=x.at(W)??{};g.shake=$,f.film.set.shock.value=st!==null&&W>st&&W<st+.4?[.5,.6,(W-st)*2,.03*(1-(W-st)/.4)]:[0,0,0,0],u.metals.shine(W*.5),o&&(u.rain.at(W),u.rays.uniforms.color.value.set("#ffb52e"),u.rays.set(0,.6,-2,17,.3,1),d.white=.12*ut(W,.02,9)),W>.3&&i.titles.loud("trick",s,o?"#ffc94d":n,r)},end(){b.removeFromParent();for(let W of y)W.removeFromParent();m.group.rotation.set(0,0,0),x.end?.(),v.golden=!1}}}function xs(i,{darts:t,color:e,colors:n,y:s=1.35,z:r=-2.4,size:o=1.08,far:a=12}){let{board:l}=i.stage,c={y:z(s,1.72,i.tall),z:r,size:z(o,Math.min(1.32,fn(i,a-r)/3.24),i.tall)};return l.group.position.set(0,c.y,r),l.group.scale.setScalar(c.size),l.glow({}),i.pose(t,e,3),i.desk.colors(...n,!0),c}var Rp=({y:i,z:t,size:e},n)=>n&&n.x!==null&&n.x!==void 0?[n.x*e,i+n.y*e,t]:[0,i,t],Wi=(i,t,e,{board:n=e,to:s=1/0}={})=>[...t.flatMap(r=>r.letters.map((o,a)=>({of:o,from:typeof e=="function"?e(a):e,to:s}))),{...i.stage.board.whole,from:typeof n=="function"?n(0):n}],Xy=(i,t,e)=>t==="own"?i.set.metals.own(e):[i.set.metals[t],i.set.metals[`${t}Side`]];function _s(i,t,e,n,{room:s=8,high:r=2,z:o=1.8,far:a=12}={}){let[l,c]=Xy(i,e,n),h=i.set.word(String(t).toLocaleUpperCase(),"gold",{front:l,side:c});return h.fill(Math.min(s,fn(i,a-o)),r,i.tall),h.group.position.set(0,H,o),i.stage.props.add(h.group),h}var ys=(i,t,e,n=.4,s=.045)=>{let r=t-e;i.stage.film.set.shock.value=r>0&&r<.6?[.5,n,.05+kt(r,0,.6,2)*1.2,s*(1-r/.6)]:[0,0,0,0],i.stage.floor.uniforms.wave.value=[0,1.6,Math.max(0,r)*9,r>0?2.2*Math.exp(-r*2):0]};function Pp(i,{darts:t=[],text:e,metal:n="silver",color:s,name:r="",more:o=[],sound:a="sting",big:l=!1,record:c=null}){let{set:h,stage:p,desk:f}=i;xs(i,{darts:t,color:s,colors:[s,i.theme.second]});let u=_s(i,e,n,s,{room:8.4,high:l?2.2:1.8,far:11.8});h.colors(s,"#ffffff",i.theme.second,"#ffd98a");let d=.34;return{show:Wi(i,[u],v=>d+v*.03-.2,{board:d}),long:l?4.6:3.2,sounds:[[.05,"whoosh"],[d,a]],at(v){let{view:g}=p;u.letters.forEach((_,b)=>{let y=d+b*.03,S=Ee(v,y-.3,y,2);_.visible=v>y-.3,_.position.y=(1-S)*(8/u.rise)+.014*ut(v,y,7)*Math.sin((v-y)*40),_.rotation.x=(1-S)*-.8});let m=Math.max(0,v-d);g.from.set(Math.sin(m*.25)*z(1.4,.6,i.tall),.1+m*.12,12.6-kt(v,0,1)*.8),g.to.set(0,.25,0),g.low=Cn*i.tall,g.fov=27+4*ut(v,d,5),g.roll=0,g.shake=1.6*ut(v,d,5),h.metals.shine(.8+v*.6),f.cue("party",{pace:14,more:l?{}:{burst:.3,beams:.5,people:.8,wild:.5,cool:.6},mode:"up"}),ys(i,v,d),h.smoke.uniforms.from.value.set(0,H,1.9),h.smoke.at(v-d),l&&h.paper.at(v-d),v>.6&&i.titles.third("word",r||o[0]||"",s,r?o:o.slice(1),c)},end:()=>u.group.removeFromParent()}}function Ip(i,{darts:t,name:e,color:n,more:s=[],text:r,big:o,record:a=null}){let{set:l,stage:c,desk:h}=i,{board:p}=c,f=xs(i,{darts:t,color:n,colors:[n,i.theme.second]}),u=_s(i,e,"own",n,{room:8.2,high:o?2.1:1.7});l.colors(n,"#ffffff",n,"#ffd98a"),ei(c.wall,a??r,a?"#ffb63d":"#ffffff");let d=t.at(-1),v=Rp(f,d),g=.62,m=.98;return l.fire.set(o?Mi(i,[[-5,-1.4,m],[5,-1.4,m+.05],[-3.5,-3.2,m+.2],[3.5,-3.2,m+.25]]):[]),{show:Wi(i,[u],m+.15),long:o?5:3.9,sounds:[[0,"dart1"],[.1,"whoosh",{volume:.7}],[m-.02,"leg"]],at(_){let{view:b}=c;d&&i.fly(t.length-1,d,{part:Ne(_/.11),after:Math.max(0,_-.11),near:!0});let y=Gt(_,.42,m+.1),S=Math.max(0,_-m),M=z(1,.3,i.tall);b.from.set(z(v[0]+.5*M,(-2.6+S*.9)*M,y),z(v[1]-.3,z(-.9,-.3,i.tall)+S*.25,y),z(v[2]+1.7,12-S*.25,y)),b.low=Cn*i.tall*y,b.to.set(z(v[0],0,y),z(v[1],.3,y),z(v[2],0,y)),b.fov=z(34,26,y)+3*ut(_,m,5),b.roll=z(-.1,0,y),b.shake=.4*ut(_,.11,9)+1.4*ut(_,m,5),u.letters.forEach((x,w)=>{let A=g+w*Math.min(.05,.4/u.letters.length),C=kt(_,A,A+.42,3);x.visible=_>A,x.position.y=(1-C)*-1.1,x.rotation.set(0,(1-C)*2.6,0)}),l.metals.shine(.5+_*.8),h.cue(_<.45?"leg":"party",{pace:_<.45?8:9,more:{cool:.35,words:.5,burst:o?.7:.3,wild:o?1:.7,env:.5},mode:"up"}),p.crown.uniforms.hit.value=[0,_%.95,1.4,0],c.tubes.uniforms.kick.value=2*ut(_,m,1.8),ys(i,_,m),_<g?l.sparks.burst(v[0],v[1],v[2]+.06,{fast:3.4,wide:1.1,fall:3,life:.6,size:.7}).at(_-.11):l.sparks.burst(0,H+.05,1.9,{fast:8,wide:1.8,fall:7,life:1.1,way:[0,.7,.3],heat:n}).at(_-m),l.fire.at(_),l.paper.uniforms.spread.value=1,l.paper.at(o?_-m:-1),l.more.fountain(Si(i,[[-5.6,H,.2],[5.6,H,.2]]),{long:1.4,fast:8}).at(_-m),a&&l.rain.at(_-m),_>m+.15&&i.titles.third("leg",r,n,s,a)},end:()=>u.group.removeFromParent()}}function Lp(i,{darts:t,name:e,color:n,text:s,more:r=[],record:o=null,metal:a="gold"}){let{set:l,stage:c,desk:h}=i,{board:p}=c,f=xs(i,{darts:t,color:n,colors:["#ffa51f",i.theme.second],y:1.2,z:-1.6,size:1.15}),u=_s(i,s,a,n,{room:7,high:2.3,z:1.9});l.colors("#ffb52e","#fff4d6",n,"#ffd98a"),ei(c.wall,o??s,o?"#ffb63d":"#ffffff");let d=t.filter(b=>b.x!==null&&b.x!==void 0),v=.52,g=d.length*v+.05,m=g+.5;l.fire.set(Mi(i,[[-4.8,-1.4,m],[4.8,-1.4,m+.04],[-3.3,-3.2,m+.18],[3.3,-3.2,m+.22]]));let _=b=>Rp(f,d[b]);return{show:Wi(i,[u],g+.1,{board:m}),long:m+4.4,sounds:[...d.map((b,y)=>[y*v+.08,`dart${1+y}`]),[Math.max(0,m-.86),"rise"],[m,"leg"],[m,"boom"]],at(b){let{view:y}=c,S=Math.min(d.length-1,Math.floor(b/v)),M=Math.max(0,b-m);if(b<g&&S>=0){let w=b-S*v;d.forEach((L,I)=>{let F=t.indexOf(L);I<S?i.fly(F,L,{part:1,after:9}):I>S?c.darts[F].group.visible=!1:i.fly(F,L,{part:Ne(w/.1),after:Math.max(0,w-.1),near:!0})});let[A,C,R]=_(S);y.shot=S+1,y.from.set(A+(S%2?-.7:.7)*z(1,.4,i.tall)+w*.2,C-z(.4,.7,i.tall),R+1.9-w*.3),y.to.set(A,C,R),y.fov=34,y.roll=S%2?.1:-.1,y.shake=.5*ut(w,.1,9),l.sparks.burst(A,C,R+.06,{fast:3.2,wide:1.1,fall:3,life:.5,size:.7}).at(w-.1),i.titles.third(`way ${S}`,i.ui.bed(d[S].bed),n)}else{b<m&&i.titles.off();let w=kt(b,g,m+.3,2),A=z(1,.35,i.tall);y.from.set(z(1.6,-1.2+M*.5,w)*A,z(-1.1,.1+M*.1,w),z(7.5,12.4,w)-M*.15),y.low=Cn*i.tall,y.to.set(0,z(-.4,.2,w),z(1.6,0,w)),y.fov=27+4*ut(b,m,5),y.roll=0,y.shake=.5*Gt(b,g,m)*(b<m?1:0)+2*ut(b,m,5),l.sparks.burst(0,H+.1,2.1,{fast:10,wide:1.6,fall:7,life:1.4,way:[0,.8,.3],size:1.4}).at(b-m)}let x=Ee(b,g,m,1.6);u.group.visible=b>g,u.group.position.y=H-(1-x)*u.rise*1.05+.04*ut(b,m,7)*Math.sin(b*40),l.metals.shine(.9+b*.4),h.cue(b<m?"leg":"party",{pace:b<m?10:15,more:b<m?{key:6,keyWide:.5,close:0,dark:.9}:{words:.55},mode:M<2?"up":"cross"}),h.white=.2*ut(b,m,9),p.crown.uniforms.hit.value=[0,b<g?b%v:M%.95,1.5,0],c.tubes.uniforms.kick.value=2.2*ut(b,m,1.8),ys(i,b,m),l.rays.uniforms.color.value.set("#7aa2ff"),l.rays.set(0,.6,-2.6,17,.2*Gt(b,m,m+.2),1),l.smoke.uniforms.from.value.set(0,H,2),l.smoke.at(b-m),l.fire.at(b),l.paper.at(b-m),l.more.fountain(Si(i,[[-5.6,H,.2],[5.6,H,.2]]),{long:2.4}).at(b-m-.2),o&&l.rain.at(b-m-.6),b>m+.5&&i.titles.third("finish",e,n,r,o)},end:()=>u.group.removeFromParent()}}function Dp(i,{darts:t,name:e,color:n,text:s,hot:r,record:o=null}){let{set:a,stage:l,desk:c}=i;xs(i,{darts:t,color:n,colors:[n,i.theme.second],y:1.1,z:-1.8,size:1.12,far:11.6});let h=_s(i,s,"silver",n,{room:6.6,high:2.1,z:1.7,far:11.6}),p=.3;o&&ei(l.wall,o,"#ffb63d");let f=h.width*h.size/2;return r&&a.fire.set([-.8,-.4,0,.4,.8].map((u,d)=>[u*f,1.1,p+.05+Math.abs(d-2)*.05]).concat([[-f-.9,1.4,p+.35],[f+.9,1.4,p+.4]])),{show:Wi(i,[h],p,{board:0}),long:o?3.4:r?2.9:2.3,sounds:[[0,"whoosh"],[p,r?"fire":"sting"],[p,"boom",{volume:r?.8:.45}]],at(u){let{view:d}=l,v=kt(u,0,p,1.6),g=.3*ut(u,p,5)*Math.cos((u-p)*16);h.group.position.x=-(1-v)*15,h.letters.forEach((_,b)=>_.rotation.set(0,0,u<p?.12:-g*(1+b*.2))),d.from.set((1.4-u*.5)*z(1,.5,i.tall),-.5+u*.15,11.6),d.to.set(0,.15,0),d.low=Cn*i.tall,d.fov=27+3*ut(u,p,5),d.roll=0,d.shake=1.5*ut(u,p,5),a.metals.shine(.4+u);let m=r?{cool:.25,people:1.1}:{burst:.2,beams:.5,people:.7,wild:.45,cool:.6};c.cue("party",{pace:14,more:o?{...m,words:.5}:m,mode:"fan"}),a.sparks.burst(f*.6,H+.04,1.9,{fast:9,wide:.7,fall:6,life:.8,way:[1,.45,.4],size:1.1}).at(u-p+.08),ys(i,u,p),a.fire.mesh.material.uniforms.tall.value=3.4,a.fire.at(r?u:-1),o&&a.rain.at(u-p),u>.45&&i.titles.third("ton",e,n,[],o)},end:()=>{h.group.removeFromParent(),a.fire.mesh.material.uniforms.tall.value=4.2}}}function Np(i,{darts:t,name:e,color:n,text:s}){let{set:r,stage:o,desk:a}=i;xs(i,{darts:t,color:n,colors:["#ff3b2e","#5a0d16"],y:1.15,z:-1.8,size:1.12,far:11.4});let l=_s(i,s,"red",n,{room:7.4,high:1.9,z:1.7,far:11.4}),c=.2,h=.95;return{show:Wi(i,[l],p=>c+p*.02,{board:0}),long:2.1,sounds:[[0,"bust1"],[h,"bust2",{volume:.7}]],at(p){let{view:f}=o;l.letters.forEach((u,d)=>{let v=Ee(p,c-.2,c+d*.02,2),g=h+d*.1,m=Ne((p-g)/.34),_=m>=1?.09*ut(p,g+.34,6)*Math.abs(Math.sin((p-g)*20)):0;u.position.y=(1-v)*(5/l.rise),u.rotation.set(Math.PI/2*(m*m-_)*(m>0?1:0),0,.05*(d%2?1:-1)*m),u.position.z=m*.3}),f.from.set((-1.8+p*.5)*z(1,.5,i.tall),.5,11.4),f.to.set(0,z(0,.3,i.tall),0),f.low=Cn*i.tall,f.fov=27,f.roll=-.03+.02*p,f.shake=1.1*ut(p,c,6)+.7*ut(p,h+.5,5),a.cue("night",{pace:p<.1?40:6,more:{key:2.4,keyWide:.6,env:.75,rim:1.6,ring:.6,crown:.5,rings:.6,people:.25,dark:.35,edge:.95}}),o.tubes.uniforms.kick.value=1.4*ut(p,.02,9),ys(i,p,c,.4,.03),p>.5&&i.titles.third("bust",e,n)},end:()=>l.group.removeFromParent()}}function Up(i,{name:t,color:e,by:n,killer:s,out:r}){let{set:o,stage:a,desk:l}=i,{size:c,y:h}=xs(i,{darts:[],color:e,colors:["#ff3b2e",i.theme.second],y:1.5,z:-3.4,far:11.2}),p=_s(i,t,"silver",e,{room:7.8,high:1.8,z:1.2,far:11.2}),f=.62,u=a.darts[0];u.tint(s),u.group.visible=!0;let d=p.width*p.size/2,v=fn(i,9.6)/2,g=p.letters.map((m,_)=>{let b={from:[0,0,0],floor:0,fall:11,bounce:.4,times:4},y=5+_%2*1.6+i.tall*2.4,{turn:S}=Hn(99,{...b,speed:[0,y,0]}),[M,x]=[m.home.x*p.size,Math.max(m.wide*p.size,p.rise)*.6],w=Math.min(v-x,M+z(2.2+_%3,.25*(_%3-1),i.tall)*S);return{...b,speed:[(Math.max(w,-v+x)-M)/S,y,z(1.4-_*.6,.8-_%4*1.1,i.tall)]}});return{show:Wi(i,[p],0),long:3.7,sounds:[[0,"whoosh"],[f,"boom"],[f,"bust2"]],at(m){let{view:_}=a,b=m/f,y=z(-d-7,d+7,b*.62);u.group.position.set(y/c,(H+p.rise*.45-h)/c,(1.2+3.4)/c),u.group.rotation.set(0,-Math.PI/2,0),u.group.scale.setScalar(2.8/c),u.body.rotation.z=m*16;for(let S of u.trails)S.visible=!0,S.material.uniforms.power.value=1.4;p.letters.forEach((S,M)=>{let x=(S.home.x*p.size+d)/(2*d),w=f*(.52+.3*x),A=Hn(m-w,g[M]);S.position.set(S.home.x+A.x/p.size,A.y/p.rise,A.z/p.size);let C=Ne((m-w)*1.4,0,1.9);S.rotation.set(C*(M%2?2:-1.6),C*1.2,A.rest?-Math.PI/2:-C*2.2)}),_.from.set((2.6-m*.7)*z(1,.4,i.tall),-.6+m*.2,11.2),_.to.set(0,z(-.1,.25,i.tall),0),_.low=Cn*i.tall,_.fov=27+4*ut(m,f,4),_.roll=0,_.shake=1.9*ut(m,f,5),o.metals.shine(.5+m*.5),l.cue("party",{pace:14,more:{cool:.3,wall:.3,tubes:.7,people:.8},mode:"fan"}),o.sparks.burst(0,-.9,1.4,{fast:9,wide:1.2,fall:6,life:.9,way:[1,.5,.4],size:1.2}).at(m-f*.6),ys(i,m,f*.7),m>.9&&i.titles.third("out",n,s,[`\u25B6 ${t}`],r)},end:()=>{p.group.removeFromParent(),u.group.scale.setScalar(1)}}}function Fp(i,{darts:t,name:e,color:n,from:s,to:r,more:o=[]}){let{set:a,stage:l,desk:c}=i;xs(i,{darts:t,color:n,colors:["#ff5a3c",i.theme.second],y:1.2,z:-2,far:11.6}),l.renderer.localClippingEnabled=!0;let h=new U(.24,1,0).normalize(),f=[new nn(h.clone(),0),new nn(h.clone().negate(),0)].map(m=>{let _=a.metals.silver.clone(),b=a.metals.silverSide.clone();_.onBeforeCompile=a.metals.silver.onBeforeCompile,_.clippingPlanes=b.clippingPlanes=[m];let[y]=[a.word(s,"gold",{front:_,side:b})];return y.fill(Math.min(6.6,fn(i,9.9)),2,i.tall),y.group.position.set(0,H,1.7),l.props.add(y.group),{w:y,plane:m,front:_,side:b}}),u=H+f[0].w.rise*.5,d=_s(i,r,"red",n,{room:5,high:2,z:1.7,far:11.6}),v=.42,g=f[0].w.width*f[0].w.size;return{show:[...Wi(i,[f[1].w],0,{board:0,to:1.05}),...Wi(i,[d],1.5)],long:2.9,sounds:[[v-.1,"whoosh"],[v,"bust1"],[1.5,"boom",{volume:.6}]],at(m){let{view:_}=l,b=Math.max(0,m-v-.12),y=[b*b*9,b*b*-2.16-Math.max(0,b-.35)**2*8,0];f[0].w.group.position.set(y[0],H+y[1],1.7),f[0].w.group.rotation.z=-b*b*.9,f[0].plane.normal.copy(h).applyAxisAngle(new U(0,0,1),f[0].w.group.rotation.z),f[0].plane.constant=-f[0].plane.normal.dot(new U(y[0],u+y[1],0)),f[1].plane.constant=h.y*u;let S=Ee(m,1.05,1.4,2);f[1].w.group.position.y=H-S*2.4,f[0].w.group.visible=b<1.1;let M=Ee(m,1.2,1.5,2);d.group.visible=m>1.2,d.group.position.y=H+(1-M)*6,_.from.set((-1.4+m*.4)*z(1,.5,i.tall),0,11.6),_.to.set(0,z(.1,.25,i.tall),0),_.low=Cn*i.tall,_.fov=27,_.roll=0,_.shake=.8*ut(m,v,6)+1.4*ut(m,1.5,6),a.metals.shine(.5+m*.7),c.cue("party",{pace:12,more:{cool:.3,burst:0,wall:.3,beams:.4,people:.6,wild:.3},mode:"fan"}),a.sparks.burst(g*(Ne((m-v+.1)/.14)-.5),u,2,{fast:6,wide:1.2,fall:7,life:.7,way:[.6,.5,.6]}).at(m-v+.1),ys(i,m,1.5,.4,.03),m>.6&&i.titles.third("half",e,n,o)},end:()=>{for(let{w:m,front:_,side:b}of f)m.group.removeFromParent(),_.dispose(),b.dispose();d.group.removeFromParent()}}}function Mc(i,{sides:t,title:e}){let{stage:n,set:s,desk:r,home:o}=i,{view:a}=n,{tall:l}=i,c=t.slice(0,8),h=60/112,p=2*h,f=(c.length>4?1:c.length>2?2:3)*h,u=p+f*c.length,d=u+1.5,{places:v}=i;n.panel.group.visible=!0,n.board.group.position.set(v.board.x,v.board.y,0),ei(n.wall,e,"#ffffff");let g=c.map(m=>{let[_,b]=s.metals.own(m.color).map(S=>{let M=S.clone();return M.onBeforeCompile=S.onBeforeCompile,M}),y=s.word(m.name.toLocaleUpperCase(),"gold",{front:_,side:b,deep:.3});return y.fill(Math.min(7.6,fn(i,10.4,26)),1.75,l),y.group.position.set(0,H,2.4),y.metals=[_,b],n.props.add(y.group),y});return{show:[...g.flatMap((m,_)=>m.letters.map((b,y)=>({of:b,from:p+_*f+.08+y*.02,to:p+(_+1)*f-(_<g.length-1?.14:0)}))),{...n.board.whole,to:u},{...n.board.whole,round:1.38,from:u}],long:d,sounds:[[0,"walk"],...c.slice(1).map((m,_)=>[p+(_+1)*f,"boom",{volume:.35}]),[u+.15,"whoosh",{volume:.7}]],at(m){let _=Math.min(c.length-1,Math.max(0,Math.floor((m-p)/f))),b=m-p-_*f,y=m>p,S=Gt(m,u,d);g.forEach((R,L)=>{R.group.visible=y&&L===_&&m<u+.3,L===_&&R.letters.forEach((I,F)=>{let B=kt(b,F*.02,.22+F*.02);I.position.y=(1-B)*-1.15-(L<c.length-1?Gt(b,f-.14,f):Gt(m,u,u+.3))*1.9,I.rotation.y=(1-B)*1.4})});let M=c[_];r.colors(y?M.color:i.theme.second,i.theme.second),S>0?r.cue("play",{pace:3,mode:"fan"}):r.cue(y?"party":"night",{pace:y?9:5,more:y?{wall:.35,words:.4,tubes:.6,burst:.2,beams:.9,people:.7,wild:.6,key:2.5,panel:.05,ring:.2,crown:.4,dark:.3}:{beams:.5,panel:.02,people:.14,phones:.5},mode:y?"board":"people"});let x=(_%2?1:-1)*z(.5,.34,Math.min(1,b/f))*z(1,.5,l),w=y?[Math.sin(x)*11,z(-1.1,-.7,b)+.7*l,2.4+Math.cos(x)*10.4]:[z(2.4,.6,m/p),z(-1.3,-1,m/p),z(17,21,l)],A=y?[0,z(-.65,.5,l),2.2]:[0,z(1.6,.4,m/p)+.6*l,0];a.shot=y?_+1:0;let C=S*S*(3-2*S);a.from.set(z(w[0],o.from.x,C),z(w[1],o.from.y,C),z(w[2],o.from.z,C)),a.to.set(z(A[0],o.to.x,C),z(A[1],o.to.y,C),z(A[2],o.to.z,C)),a.fov=z(26,24,C),a.roll=y?x*.06*(1-C):0,a.shake=y?.9*ut(b,.02,6)*(1-C):0,s.metals.shine(m*.7);for(let R of g)for(let L of R.metals)L.envMapRotation.set(0,m*.9,0);y&&S===0?s.more.fountain(Si(i,[[-4.6,H,1.2],[4.6,H,1.2]]),{long:f*.6,fast:7,heat:M.color}).at(b):s.more.at(-1),i.number.group.visible=S>.3},end(){for(let m of g){m.group.removeFromParent();for(let _ of m.metals)_.dispose()}i.number.group.visible=!0}}}var wi={key:5.6,keyWide:.4,spot:0,close:0,env:.42,rim:.7,dark:1,ring:1,crown:.9,fill:.28,panel:1,number:1,wall:.7,calm:1,burst:0,words:0,cool:0,tubes:.55,chase:.45,beams:.6,speed:1,haze:1,fog:.5,people:.5,wild:.03,phones:.1,flash:0,rings:.5,gloss:1,exposure:1,bloom:.13,streaks:.08,edge:.6,grain:.012,split:0,colorful:1.1,contrast:.35,black:0,white:0,tint:[1,1,1]},Op={play:wi,leg:{...wi,key:6,keyWide:.24,spot:.35,close:.6,wall:.1,tubes:.12,beams:.12,people:.16,phones:.16,rings:.2,panel:.8,crown:.4,dark:.5,edge:.85,fog:.3},match:{...wi,key:9,keyWide:.085,spot:.4,close:1,env:.12,rim:.25,dark:.32,ring:.16,crown:.12,fill:.05,panel:.62,number:.75,wall:.012,tubes:0,beams:0,haze:1.4,fog:.26,people:.05,wild:0,phones:.3,rings:.05,gloss:.9,bloom:.2,streaks:.16,edge:1,grain:.05,colorful:1},party:{...wi,cool:1,wall:.55,burst:.7,calm:.3,tubes:1.5,chase:1,beams:.8,speed:2.4,fog:.4,people:1.3,wild:1,phones:.2,flash:1,rings:1.6,crown:1.6,fill:.7,bloom:.12,streaks:.14,edge:.75,contrast:.5},night:{...wi,key:.6,env:.1,rim:.4,dark:.22,ring:.1,crown:.1,fill:.05,panel:.3,wall:.03,tubes:.04,beams:.05,people:.08,phones:.35,rings:.05,edge:.9},black:{...wi,key:0,env:.03,rim:.05,dark:.1,ring:0,crown:0,fill:0,panel:.05,number:.2,wall:0,tubes:0,beams:0,fog:.05,people:.02,phones:.15,rings:0}},Sc=class{constructor(t){this.stage=t,this.now={...wi},this.goal=wi,this.pace=3,this.main=new wt("#ffa51f"),this.second=new wt("#4b2bff"),this.mainGoal=this.main.clone(),this.secondGoal=this.second.clone(),this.leaning=new wt,this.wanted=new wt,this.leans=0,this.leant=0,this.mode="fan",this.time=0,this.target=[0,0],this.white=0,this.beat=0}cue(t,{pace:e=3,more:n=null,mode:s=null}={}){this.goal=n?{...Op[t],...n}:Op[t],this.pace=e,s&&(this.mode=s)}colors(t,e,n=!1){this.mainGoal.set(t),this.secondGoal.set(e),n&&(this.main.copy(this.mainGoal),this.second.copy(this.secondGoal))}lean(t,e){this.leaning.set(t??this.secondGoal),this.leans=t?e*.8:0}jump(){Object.assign(this.now,this.goal),this.main.copy(this.mainGoal),this.second.copy(this.secondGoal)}move(t){let{now:e,goal:n,stage:s}=this,r=1-Math.exp(-t*this.pace);for(let o of Object.keys(wi))o==="tint"?e.tint=e.tint.map((a,l)=>a+(n.tint[l]-a)*r):e[o]+=(n[o]-e[o])*r;this.main.lerp(this.mainGoal,1-Math.exp(-t*4)),this.leant+=(this.leans-this.leant)*(1-Math.exp(-t*.5)),this.wanted.copy(this.secondGoal).lerp(this.leaning,this.stage.panel.group.visible?this.leant:0),this.second.lerp(this.wanted,1-Math.exp(-t*2.5)),this.time+=t*e.speed,this.apply()}apply(){let{now:t,stage:e,main:n,second:s,beat:r}=this,{board:o,wall:a,tubes:l,floor:c,crowd:h,haze:p,rig:f,panel:u,key:d,left:v,right:g,film:m,scene:_}=e;d.intensity=t.key*(1+r*.35),d.angle=t.keyWide;let{group:b}=o,[y,S]=this.target.map(A=>A*b.scale.x);d.target.position.set(b.position.x+y*t.close,b.position.y+S*t.close,0);let{follow:M,spot:x}=f;M.visible=t.spot>.01,M.position.set(b.position.x+y+2.6,b.position.y+S+5,3.4),M.lookAt(2*M.position.x-b.position.x-y,2*M.position.y-b.position.y-S,2*M.position.z),x.power.value=t.spot*(1+r*.5),x.reach.value=7.2,_.environmentIntensity=t.env,v.intensity=t.rim*1.6,g.intensity=t.rim*1.6,v.color.copy(s).lerp(yu,.25),g.color.copy(n).lerp(yu,.25),o.shared.uDark.value=t.dark,o.light.uniforms.color.value.copy(n),o.light.uniforms.power.value=t.ring*3.4*(1+r*1.2),o.crown.uniforms.color.value.copy(n),o.crown.uniforms.power.value=t.crown*2.2,o.crown.uniforms.fill.value=t.fill+r*.5,u.uniforms.color.value.copy(n),u.uniforms.power.value=t.panel,u.rim.uniforms.power.value=t.panel;for(let A of[a,l,c,h,p])A.uniforms.color.value.copy(n),A.uniforms.second.value.copy(s);for(let A of[a,p])A.uniforms.color.value.lerp(kp,t.cool);a.uniforms.power.value=t.wall,a.uniforms.burst.value=t.burst,a.uniforms.calm.value=t.calm,a.uniforms.show.value=t.words,l.uniforms.power.value=t.tubes,l.uniforms.chase.value=t.chase,c.uniforms.rings.value=t.rings,c.uniforms.gloss.value=t.gloss,h.uniforms.power.value=t.people,h.uniforms.wild.value=t.wild,h.uniforms.phones.value=t.phones,h.uniforms.flash.value=t.flash,p.uniforms.power.value=t.fog,f.shared.haze.value=t.haze,e.number&&(e.number.uniforms.power.value=t.number),f.heads.forEach((A,C)=>{let{uniforms:R,low:L,share:I}=A;R.color.value.copy(C%2?n:s).lerp(kp,C%2?t.cool*.75:0).lerp(yu,.12),R.power.value=t.beams*(L?.8:1);let[F,B,D]=qy[this.mode](A,C,I*2-1,this.time);f.aim(A,F,B,D)});let{set:w}=m;for(let A of["exposure","bloom","streaks","edge","grain","split","colorful","contrast","black","white"])w[A].value=t[A];w.white.value+=this.white,w.tint.value.set(...t.tint)}},yu=new wt("#ffffff"),kp=new wt("#3f7bff"),qy={fan:({low:i,place:t},e,n,s)=>i?[n*9+Math.sin(s*.31+e)*2.4,9,-7+Math.cos(s*.23+e)]:[n*9+Math.sin(s*.27+e*.8)*2.4,H,Math.min(-2.6,t.z-.4+Math.cos(s*.21+e)*1.4)],cross:({low:i},t,e,n)=>i?[-e*5+Math.sin(n*.9+t)*2,10,-3]:[-e*7+Math.sin(n*.8+t*.7)*3,H,2+Math.cos(n*.6+t)*2],up:({low:i,place:t},e,n,s)=>i?[t.x+n*3+Math.sin(s+e)*.8,12,t.z]:[n*16,7+Math.sin(s*1.1+e*1.3)*3,14],people:({low:i},t,e,n)=>i?[e*12+Math.sin(n*.7+t*2)*4,8,8]:[e*13+Math.sin(n*.9+t*1.7)*5,H-.4,11+Math.cos(n*.8+t)*4],board:({low:i},t,e,n)=>i?[e*2,5,-1]:[Math.sin(n+t)*.6,.1,-.4]};var Bp=24,Yy=ro.degToRad,$y=new wt("#ffffff");function Zy({game:i},{sides:t}){let e=t.filter(a=>typeof a.value=="number"&&!a.out);if(e.length<2)return[null,0];let n=i.mode==="x01"||i.lowestWins===!0,[s,r]=[...e].sort((a,l)=>n?a.value-l.value:l.value-a.value),o=i.mode==="x01"?i.start??501:Math.max(20,Math.abs(s.value),Math.abs(r.value));return[s.color,Math.min(1,Math.abs(s.value-r.value)/o*2.2)]}var bu={shown:null,linesOf:i=>[i],third(){},loud(){},show(){},off(){}},Jy=["max","winner","trick"],wc=class{static moments=ar;constructor(t,e){this.stage=t,this.desk=new Sc(t),this.frame=new ic(t.view,H),this.set=new fc(t),this.later=[],this.played=new Map,this.waves=null,this.ui=null,this.toys=new dc(t.world,t.letters),this.moment=null,this.theme=e,this.pen=new ms(t.panel.pen),this.number=t.number=new oc(t.letters),t.panel.group.add(this.number.group),this.time=0,this.flat=!1,this.flights=[],this.kick=0,this.model=null,this.titles=bu,this.tense=null,this.zoom=0,this.rest=0,this.mark=t.board.mark,this.home={from:new U,to:new U},this.eye={from:new U,to:new U}}wear(t){this.theme!==t&&(this.theme=t,this.model=null,this.thrown=null,this.stage.darts.forEach(e=>e.group.visible=!1),this.flights=[])}quiet(){this.ui=null,this.titles=bu,this.later=[],this.played.clear(),this.crowd=this.heart=this.layers=null,this.moment?.own&&this.close()}get resting(){return!this.moment&&!this.tense&&this.rest>2.5}get still(){return!this.moment&&!this.flights.length&&this.rest>.2}colorOf(t){return this.theme.seats[(t.seat-1)%this.theme.seats.length]}play(t,e){this.played.get(t)?.stop(),this.played.set(t,this.ui?.play(t,e))}sound(t,e=0,n){this.later.push({at:this.time+e,run:()=>this.play(t,n)})}plate(t,e,n,s,r=null,o=2.6){let{titles:a}=this;a.third(t,e,n,s,r,this.clear()),this.later.push({at:this.time+o,run:()=>a.shown===t&&a.off()})}wave(t,e=1){this.waves={color:t,power:e,at:this.time},this.stage.board.crown.uniforms.hit.value=[0,0,e,0]}hush(){for(let t of[this.crowd,...this.layers??[]])t?.volume?.(0,.05);this.heart?.stop(),this.heart=null,this.sound("ohh",1.05),this.later.push({at:this.time+2.6,run:()=>this.listen()})}fell({bed:t,dart:e},{darts:n},s){let r=n[e-1];this.desk.cue("play",{pace:.9}),s.decides==="match"?this.hush():this.sound("ohh",.2);let o=r?.x===null||!r?null:ep(s.beds,r.x,r.y);o!==null&&o>0&&o<30&&this.plate(`miss ${this.time}`,`${this.ui.number(o,1)} mm`,this.model.up.color,[`${this.say.missed} ${this.ui.bed(s.beds.find(a=>a!=="MISS")??t)}`],null,2.4)}async warm(t){let{stage:e}=this,{width:n,height:s}=this;e.size(320,180,1);for(let r of Jy){await t(),this.held??={places:null,size:[320,180]},this.open(ar[r],{darts:[{bed:"T20",x:0,y:.6},{bed:"T20",x:.01,y:.6},{bed:"T20",x:-.01,y:.6}],name:"A",names:["A1"],color:"#ffb02e",trick:"breakfast",count:3},{width:320,height:180,ratio:1});for(let o of[.2,1.4,3])await t(),this.move(o-this.moment.time),await e.renderer.compileAsync(e.scene,e.camera),e.draw(o);this.close()}n&&this.room(n,s,this.ratio)}clear(){let{board:t,high:e,tall:n}=this.places;return n?`${(.5-(t.y-this.home.to.y-1.17*t.scale)/e)*100}%`:""}room(t,e,n){Object.assign(this,{width:t,height:e,ratio:n}),this.stage.size(t,e,n),this.settle()}settle(){let{stage:t,width:e,height:n,ratio:s}=this,r=this.places=Wl(e,n,this.model?.sides.length,this.model?.shape),o=Math.max(0,H+.1-(r.panel.y-r.panel.h/2));r.board.y+=o,r.panel.y+=o;let{board:a,panel:l,high:c}=r;this.far=c/2/Math.tan(Yy(Bp/2)),t.view.fov=Bp,t.board.group.position.set(a.x,a.y,0),t.board.group.scale.setScalar(a.scale),t.key.position.set(a.x+1.5*a.scale,a.y+6.2,7.4),t.panel.size(l.w,l.h,n*s*1.08/c),t.panel.stand(l.x,l.y,l.z,l.turn),this.home.from.set(0,o+(r.tall?.1:.16),this.far),this.home.to.set(0,o,0),t.renderer.shadowMap.needsUpdate=!0,this.write()}write(t=!1){let{stage:e,model:n,pen:s,number:r}=this;if(!n)return;let{canvas:o}=e.panel,a=ac(s,o.width,o.height,n,{solid:!0,blocks:this.places.blocks});if(e.panel.shown(),r.group.visible=a!==null,!a)return;let l=a.size/o.height*e.panel.height;r.set(a.text,t),r.group.scale.setScalar(l),r.group.position.set((a.x/o.width-.5)*e.panel.width+r.width*l/2,(.5-a.y/o.height)*e.panel.height,.1+l*.07),r.uniforms.color.value.set(a.color)}walkon(t){let{match:e,game:n}=t;if(!e?.fresh||t.darts.length||n.mode==="bull_off"||this.known===n.id)return;this.known=n.id;let{width:s,height:r,ratio:o}=this;this.open(Mc,{sides:this.model.sides,title:n.name},{width:s,height:r,ratio:o}),this.moment.own=!0}listen(){let{ui:t,theme:e,tense:n}=this;if(!t)return;let s=e.crowd?n==="match"?.05:n?.4:1:0;if(e.music&&(this.layers=xp.map(([r,o,a])=>{let l=(this.heat<a?o:1)*(n==="match"?0:n?.45:1),c=t.play(r,{loop:!0,volume:l});return c.volume?.(l,l?2:1.2),c})),e.crowd&&(this.crowd=t.play("crowd",{loop:!0,volume:s}),this.crowd.volume?.(s,n?1.6:2.5)),n){let r={leg:.5,set:.7,match:1}[n];this.heart=t.play("heart",{loop:!0,volume:r})}else this.heart?.stop(),this.heart=null}between(t,e){let n=t.match?.lastLeg;if(!n||n.leg===e)return;let{say:s,ui:r}=this,[o]=n.winners;if(!o)return;let a=[`${r.t("score_legs")} ${n.leg}`,n.checkout?`${s.checkout} ${n.checkout}`:"",n.darts?s.darts_in.replace("{count}",n.darts):""];this.later.push({at:this.time+.5,run:()=>this.plate(`leg ${n.leg}`,n.winners.map(l=>l.name).join(" & "),this.colorOf(o),a,null,4.5)})}chat(){let{model:t,say:e,ui:n}=this;if(!t||!n||this.height<300)return;let s=t.sides.flatMap(r=>r.average===null?[]:[[r.name,r.color,[`${e.average} ${n.number(r.average,1)}`]]]);t.next&&!t.paused&&s.push([t.next,this.theme.second,[e.next]]),s.push(["Big Show",this.theme.seats[0],[t.name]]),this.chats=((this.chats??-1)+1)%s.length,this.plate(`chat ${this.time}`,...s[this.chats],null,5)}show(t,e,n){this.moment?.own&&e.cause!=="first"&&e.cause!=="size"&&this.close();let s=this.model,r=this.lastLeg;this.lastLeg=t.match?.lastLeg?.leg??null,this.heat=vp(t);let o=this.model=cc(t,n,this.theme),{stage:a,desk:l}=this;(s?.sides.length!==o.sides.length||s.shape!==o.shape)&&this.settle(),this.say=o.say;let{animate:c}=e,h=o.stakes?.decides??null;o.tense=h,l.colors(o.up.color,this.theme.second),l.lean(...Zy(t,o)),this.darts(t,e,o),this.aim(t,o),this.write(c),h!==this.tense&&(this.tense=h,l.cue(h===null?"play":h==="match"?"match":"leg",{pace:h===null?1.6:2.4})),this.rest=0,c||l.jump(),this.listen(),c&&this.between(t,r)}darts(t,{animate:e},n){let{darts:s,visit:r}=t,{stage:o}=this,{first:a}=o.board;this.first=Xl(t),s[this.first]&&a.position.set(...or(s[this.first],this.first),a.position.z),a.color.set(n.up.color).lerp($y,.12).multiplyScalar(1.5);let l=this.thrown??[],c=s.map((h,p)=>`${r.id}.${p}.${h.bed}`);o.darts.forEach((h,p)=>{let f=s[p];if(!f){h.group.visible&&!(e&&l[p]&&!this.leave(p))&&(h.group.visible=!1);return}if(h.tint(ql(t,f,n.up.color)),c[p]===l[p])return;let[u,d]=or(f,p);h.group.visible=f.bed!==null;let v=Math.sin((r.id+p*7.3)*12.9898)*43758.5453%1,g={x:u,y:d,side:.36+(p-1)*.12+v*.1,lean:.36+Math.abs(v)*.1};e?this.flights.push({one:h,pose:g,at:this.time,long:.17,bed:f.bed,landed:!1}):h.fly(g)}),this.thrown=c}leave(t){let e=this.stage.darts[t];return this.flights.some(n=>n.one===e&&n.out)||this.flights.push({one:e,out:!0,at:this.time+t*.05,from:e.group.position.clone(),turn:e.group.rotation.x}),!0}open(t,e,{width:n,height:s,ratio:r=this.ratio}){this.close();let{stage:o}=this;this.held={places:this.places,size:[this.width,this.height]},this.resize({width:n,height:s,ratio:r}),o.panel.group.visible=!1,o.board.mark.visible=o.board.first.visible=!1,this.desk.beat=0,this.say=lc(this.ui?.language??"en"),this.moment={...t(this,e),time:0},this.moment.due=[...this.moment.sounds??[]].sort((a,l)=>a[0]-l[0]),this.heart?.stop(),this.heart=null;for(let a of this.layers??[])a.volume?.(0,.12);this.crowd?.volume?.(.35,.3);for(let[a,l]of this.moment.due)a>.25&&this.ui?.play(l,{volume:0})?.stop();return this.rehearse(),this.moment}rehearse(){let{moment:t,desk:e,titles:n,wide:s}=this,{goal:r,pace:o,mode:a,white:l}=e;this.titles=bu,this.frame.rehearse(t,s),this.titles=n,Object.assign(e,{goal:r,pace:o,mode:a,white:l}),this.set.clear(),t.time&&(this.frame.ready(),t.at(t.time,0),this.frame.hold(t.time))}resize({width:t,height:e,ratio:n}){this.now={width:t,height:e},this.stage.size(t,e,n,!0),this.wide=t/e,this.tall=1-ro.smoothstep(this.wide,.66,1.2),this.people(this.tall),this.moment&&this.rehearse()}people(t){let{uniforms:e,mesh:n}=this.stage.crowd;e.over.value=t>.5?1:0,n.position.set(0,.75*t,-2.6*t)}close(){if(!this.moment)return;let{stage:t,held:e}=this;this.moment.end?.(),this.moment=null,this.set.clear(),t.panel.group.visible=!0,t.film.set.shock.value=[0,0,0,0],t.film.set.shock2.value=[0,0,0,0],t.tubes.uniforms.kick.value=0,this.titles.off(),this.people(0),this.desk.white=0,this.desk.mode="fan",[this.width,this.height]=e.size,this.width&&(t.size(this.width,this.height,this.ratio),this.settle()),this.model&&this.desk.colors(this.model.up.color,this.theme.second),this.desk.cue(this.tense===null?"play":this.tense==="match"?"match":"leg",{pace:1.4})}pose(t,e,n=3){this.flights=[],this.stage.darts.forEach((s,r)=>{let o=t[r];s.group.visible=!!o&&o.bed!==null&&r<n,o&&(s.tint(e),s.fly(this.poseOf(o,r)))})}poseOf(t,e){let[n,s]=or(t,e);return{x:n,y:s,side:.3+(e-1)*.12,lean:.32+e*.035}}fly(t,e,{part:n,after:s,near:r=!1}){let o=this.stage.darts[t],a=this.poseOf(e,t);o.group.visible=!0,o.fly({...a,part:n,after:s,...r?{from:[a.x+.9,a.y-.9,4.2]}:{}})}aim(t,e){let n=ds(t),s={},r=this.stage.board.light.uniforms.color.value.clone(),o=$l(t),a=n?n.decides==="match"?7:4:e.owners?2.6:1.1;for(let l of o??[])r.set(e.owners?.[l]??e.up.color),s[l]=[r.r*a,r.g*a,r.b*a,1];this.stage.board.glow(s),this.target=o?.length?rr(o[0]):[0,0],this.desk.target=this.target,this.stage.board.mark.position.set(this.target[0],this.target[1],.03)}move(t){let{stage:e,desk:n}=this;this.time+=t,this.rest+=t,this.rest>18&&Math.floor((this.rest-18)/16)!==Math.floor((this.rest-t-18)/16)&&this.chat();let{crown:s}=e.board,{hit:r}=s.uniforms;if(r.value[1]+=t,this.later.length){let c=this.later.filter(h=>h.at<=this.time);this.later=this.later.filter(h=>h.at>this.time);for(let h of c)h.run()}let o=e.floor.uniforms.wave;if(this.waves){let c=this.time-this.waves.at;o.value=[this.places?.board.x??0,0,c*8,this.waves.power*Math.exp(-c*2.2)],c>2.5&&(this.waves=null,o.value=[0,0,-9,0])}if(this.moment){let{moment:c}=this;for(c.time+=t;c.due.length&&c.due[0][0]<=c.time+.008;){let[,h,p]=c.due.shift();this.play(h,p)}this.frame.ready(),c.at(c.time,t),this.frame.hold(c.time),n.move(t),c.own&&c.time>=c.long&&(this.close(),this.desk.jump(),this.listen());return}if(this.flights=this.flights.filter(c=>{let{one:h,pose:p,at:f,long:u}=c,d=this.time-f;if(c.out){let g=Math.max(0,d)/.34;return h.group.position.set(c.from.x,c.from.y-g*g*1.6,c.from.z+g*2.2),h.group.rotation.x=c.turn-g*1.4,g<1?!0:(h.group.visible=!1,!1)}let v=d/u;if(h.fly({...p,part:v,after:Math.max(0,d-u)}),v>=1&&!c.landed){c.landed=!0;let g=ni.indexOf(Number(c.bed?.slice(1)));r.value=[g<0?0:g*Math.PI/10,0,c.bed==="MISS"?.3:{T:1.3,D:1.1}[c.bed[0]]??.7,0],this.kick=1}return d<u+1.2}),this.number.move(t),this.kick*=Math.exp(-t*9),this.tense){let c=this.time%1.1/1.1,h=p=>Math.exp(-Math.max(0,c-p)*14)*(c>=p?1:0);n.beat=(h(0)+h(.24)*.7)*(this.tense==="match"?1:.5)}else n.beat*=Math.exp(-t*6);let{mark:a,first:l}=e.board;l.visible=this.first>=0&&!this.flights.some(({one:c,landed:h,out:p})=>c===e.darts[this.first]&&!h&&!p),a.visible=!!this.tense,a.material.uniforms.time.value=this.time,a.material.uniforms.power.value=this.tense==="match"?1:.6,a.material.uniforms.color.value.copy(n.main),n.move(t),this.look(t)}look(t){let{stage:e,home:n,eye:s,time:r,places:o}=this,a=r,l=ro.smoothstep(this.rest,25,45),c=this.tense?this.tense==="match"?1:.45:0;this.zoom+=(c-this.zoom)*(1-Math.exp(-t*(c>this.zoom?.55:1.8)));let h=(.05+l*.4)*this.theme.camera;s.from.copy(n.from),s.to.copy(n.to),s.from.x+=Math.sin(a*.23)*h*1.6,s.from.y+=Math.sin(a*.31+1)*h*.6+l*.5,s.from.z+=l*1.6-this.kick*.03;let p=this.zoom*this.zoom*(3-2*this.zoom),{board:f}=o,u=[f.x+this.target?.[0]*f.scale,f.y+this.target?.[1]*f.scale],d=o.tall?.2:.26;s.from.x+=(u[0]-s.from.x)*d*.4*p,s.from.y+=(u[1]-s.from.y)*d*p,s.from.z*=1-d*.2*p,s.to.x+=(u[0]*.55-s.to.x)*d*.4*p,s.to.y+=(u[1]*.5-s.to.y)*d*p,e.view.from.copy(s.from),e.view.to.copy(s.to),e.view.roll=Math.sin(a*.17)*h*.02,e.view.shake=this.kick*.12*this.theme.camera}draw(){this.stage.bare=this.flat&&!this.moment,this.stage.still=this.still,this.stage.draw(this.time)}};function Ky(i){let t=String(i).trim().split(/ +/),e=t.slice(1).map((s,r)=>[t.slice(0,r+1).join(" "),t.slice(r+1).join(" ")]),n=s=>Math.max(...s.map(r=>[...r].length));return e.reduce((s,r)=>n(r)<n(s)?r:s,[t.join(" ")])}var Mu=null;function jy(i){return Mu??=document.createElement("canvas").getContext("2d"),Mu.font='900 100px "Big Show", "Arial Black", system-ui, sans-serif',Mu.measureText(i.toLocaleUpperCase()).width/100}var Xi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e.append(n),n},lr=class{constructor(t){this.root=Xi("div","titles",t),this.shown=null}size(t,e){this.tall=t<e,this.root.classList.toggle("tall",this.tall),this.root.classList.toggle("low",t>e*2)}show(t,e){this.shown!==t&&(this.shown=t,this.root.textContent="",e&&e(this.root))}third(t,e,n,s=[],r=null,o=null){this.show(t,a=>{let l=Xi("div","third",a);l.style.setProperty("--c",n),o!==null&&(l.className=o?"third aside tall":"third aside"),l.style.setProperty("--at",o||"auto"),Xi("b","",l).textContent=e;for(let c of s.filter(Boolean))Xi("i","",l).textContent=c;r&&(Xi("small","",l).textContent=r)})}linesOf(t){return this.tall&&[...t].length>11?Ky(t):[t]}loud(t,e,n,s){this.show(t,r=>{let o=Xi("div","loud",r);o.style.setProperty("--c",n);let a=this.linesOf(e);o.style.setProperty("--n",(Math.max(...a.map(jy))+1).toFixed(2));for(let l of a)Xi("span","",o).textContent=l;s&&(Xi("small","",o).textContent=s)})}off(){this.show(null)}};var Ac={w:13.4,h:6},Qy=3.52,bs={size:.9,x:.1/.9,y:.1/.9};function tb(i,t,e){i.transform(.49,.2,.01,-.53,0,0);for(let n of t)i.drawImage(n,-e*bs.x,-e*(1-bs.y),e,e)}var Au=()=>Promise.all([900,600].map(i=>document.fonts.load(`${i} 20px "Big Show"`,"0A\xDF"))).catch(()=>{}),Su=new Map;function eb(i){if(!Su.has(i)){let t=new Image;t.src=i,Su.set(i,{image:t,ready:t.decode().then(()=>!0,()=>!1)})}return Su.get(i)}var Ro=i=>i.complete&&i.naturalWidth>0,Ms=class{constructor(t,e,n,{glass:s=!1}={}){this.theme=n,this.kind=s?"hall glass":"hall",this.root=document.createElement("div"),this.root.className=this.kind,this.root.innerHTML='<div class="plate"></div><div class="tone"></div><div class="ray" style="left:12%"></div><div class="ray" style="left:46%"></div><div class="ray" style="left:76%"></div><canvas></canvas>',t.append(this.root),[this.plate,this.tone]=this.root.children,this.canvas=this.root.querySelector("canvas"),this.pen=new ms(this.canvas.getContext("2d")),this.screen=document.createElement("canvas"),this.screenPen=new ms(this.screen.getContext("2d")),this.plate.style.backgroundImage=`url("${e.file("hall.webp")}")`,this.images=Object.fromEntries(["board","dart-body","dart-flight"].map(r=>[r,eb(e.file(`${r}.webp`))])),this.gone=!1;for(let{ready:r}of Object.values(this.images))r.then(()=>this.model&&!this.gone&&this.draw());Au().then(()=>{this.screenPen.widths.clear(),this.pen.widths.clear(),this.model&&!this.gone&&this.write()}),this.flights=[],this.time=0,this.ring=null}room(t,e){let n=Math.min(2,window.devicePixelRatio||1,2200/t);Object.assign(this,{width:t,height:e,ratio:n}),this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n),this.model&&this.settle()}settle(){if(!this.width||!this.height)return;let t=this.places=Wl(this.width,this.height,this.model.sides.length,this.model.shape),e=this.unit=this.height/t.high,n=Math.max(1,this.width/(Ac.w*e),this.height/(Ac.h*e));Object.assign(this.plate.style,{width:`${Ac.w*e*n}px`,height:`${Ac.h*e*n}px`}),this.root.style.setProperty("--x",`${50+t.board.x/(t.high*(this.width/this.height))*100}%`);let{panel:s}=t;this.screen.width=Math.max(8,Math.round(s.w*e*this.ratio)),this.screen.height=Math.max(8,Math.round(s.h*e*this.ratio)),this.write()}show(t,e,n,s=null){let r=this.model,o=this.model=cc(t,n,this.theme);o.tense=o.stakes?.decides??null,this.root.className=`${this.kind} ${o.tense??""}`,this.root.style.setProperty("--c",o.up.color),this.beds=$l(t);let{darts:a,visit:l}=t,c=this.thrown??[];return this.thrown=a.map((h,p)=>`${l.id}.${p}.${h.bed}`),this.darts=a.map((h,p)=>({there:h.bed!==null,at:or(h,p),color:ql(t,h,o.up.color),first:p===Xl(t),since:e.animate&&this.thrown[p]!==c[p]?this.time:-9})).filter(h=>h.there),s?this.room(s.width,s.height):!this.places||r?.sides.length!==o.sides.length||r.shape!==o.shape?this.settle():this.write(),this.aim(),this.moves=e.animate&&this.darts.some(h=>h.since===this.time),this.moves}go(t){this.moves&&(this.moves=this.move(t))}aim(){if(this.ring?.remove(),this.ring=null,!this.model.tense||!this.beds.length)return;let{board:t}=this.places,[e,n]=rr(this.beds[0]);this.ring=document.createElement("div"),this.ring.className="ring";let s=.3*t.scale*this.unit;Object.assign(this.ring.style,{width:`${s}px`,height:`${s}px`,left:`${this.width/2+(t.x+e*t.scale)*this.unit}px`,top:`${this.height/2-(t.y+n*t.scale)*this.unit}px`}),this.root.append(this.ring)}write(){ac(this.screenPen,this.screen.width,this.screen.height,this.model,{blocks:this.places.blocks}),this.draw()}move(t){return this.time+=t/1e3,this.draw(),this.darts.some(e=>this.time-e.since<.7)}draw(){if(!this.places)return;let{pen:t,places:e,unit:n,ratio:s,width:r,height:o,model:a}=this,{c:l}=t,{board:c,panel:h}=e;l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,this.canvas.width,this.canvas.height),l.setTransform(s,0,0,s,r/2*s,o/2*s);let p=a.up.color;this.face(l,c.x*n,-c.y*n,c.scale*n,p,a.tense);let[f,u,d,v]=[(h.x-h.w/2)*n,-(h.y+h.h/2)*n,h.w*n,h.h*n],g=Math.max(1.5,n*.013);t.fill(f,u,d,v,t.down(f,u,v,"rgba(9,10,17,.93)","rgba(4,4,8,.95)")),t.fill(f,u,d,v,t.across(f,u,d,Te(p,.09),Te(p,0))),l.save(),l.shadowColor=p,l.shadowBlur=n*.16*s;for(let _ of[u-g,u+v])t.fill(f-g,_,d+g*2,g,_n(p,"#ffffff",.55));l.restore(),l.drawImage(this.screen,f,u,d,v);let m=o/2-(u+v+g);m>6&&(l.save(),l.beginPath(),l.rect(f,u+v+g,d,m),l.clip(),l.globalAlpha=.16,l.translate(0,2*(u+v)+g*3),l.scale(1,-1),l.drawImage(this.screen,f,u,d,v),l.restore())}face(t,e,n,s,r,o){let{pen:a}=this;t.save(),t.translate(e,n);let l=t.createRadialGradient(0,0,s*1.2,0,0,s*2.3);l.addColorStop(0,Te(r,o?.12:.4)),l.addColorStop(1,Te(r,0)),t.fillStyle=l,t.fillRect(-s*2.4,-s*2.4,s*4.8,s*4.8);let{image:c}=this.images.board,h=Qy*s;Ro(c)?t.drawImage(c,-h/2,-h/2,h,h):this.plain(t,s);let p=_n(r,"#ffffff",.4);if(o){let[u,d]=rr(this.beds[0]),v=t.createRadialGradient(u*s,-d*s,s*.2,u*s,-d*s,s*1.15);v.addColorStop(0,"rgba(2,2,6,0)"),v.addColorStop(1,"rgba(2,2,6,.82)"),a.disc(0,0,s*1.76,v)}t.save(),t.shadowColor=r,t.shadowBlur=s*.14*this.ratio,a.ring(0,0,s*1.415,s*.026,o?Te(p,.6):p),t.restore(),t.beginPath();for(let u=0;u<120;u+=1){let d=u/120*Math.PI*2,v=1.52+.035*(1+Math.sin(d*3+1)*Math.sin(d*5));t.moveTo(Math.sin(d)*s*1.485,-Math.cos(d)*s*1.485),t.lineTo(Math.sin(d)*s*v,-Math.cos(d)*s*v)}Object.assign(t,{lineWidth:s*.02,strokeStyle:Te(r,o?.25:.95),lineCap:"butt"}),t.stroke();for(let u of this.beds)this.bed(t,s,u,this.model.owners?.[u]??r,o);let f=this.darts.findIndex(({first:u})=>u);if(f>=0&&this.time-this.darts[f].since>.13){let[u,d]=this.darts[f].at;a.ring(u*s,-d*s,s*.127,s*.058,"rgba(0,0,0,.62)"),a.ring(u*s,-d*s,s*.127,s*.03,_n(r,"#ffffff",.12))}this.darts.forEach((u,d)=>d!==f&&this.dart(t,s,u,d)),f>=0&&this.dart(t,s,this.darts[f],f),t.restore()}bed(t,e,n,s,r){let o=()=>{if(t.beginPath(),n==="BULL")t.arc(0,0,xe.bull*e,0,7);else if(n==="25")t.arc(0,0,xe.outer*e,0,7),t.arc(0,0,xe.bull*e,7,0,!0);else{let a=ni.indexOf(Number(n.slice(1)))*Math.PI/10-Math.PI/2,[l,c]={D:xe.double,T:xe.treble,S:[xe.treble[1],xe.double[0]]}[n[0]];t.arc(0,0,c*e,a-Math.PI/20,a+Math.PI/20),t.arc(0,0,l*e,a+Math.PI/20,a-Math.PI/20,!0)}t.closePath()};t.save(),o(),t.globalCompositeOperation="lighter",t.fillStyle=Te(s,r?.95:.34),t.shadowColor=s,t.shadowBlur=e*(r?.2:.08)*this.ratio,t.fill(),t.lineWidth=Math.max(1,e*.014),t.strokeStyle=_n(s,"#ffffff",.6),t.stroke(),t.restore()}dart(t,e,{at:[n,s],color:r,since:o},a){let l=this.time-o,c=Math.min(1,l/.13),[h,p]=[this.images["dart-body"].image,this.images["dart-flight"].image],f=bs.size*e*(1+(1-c)*2.4),u=l>.13&&l<.7?Math.exp(-(l-.13)*8)*Math.sin((l-.13)*60)*.09:0;if(t.save(),t.translate(n*e+(1-c)*e*.9,-s*e+(1-c)*e*1.5),c>=1&&l<.45){let d=(l-.13)/.32;this.pen.ring(0,0,e*(.05+d*.3),e*.03*(1-d),Te(_n(r,"#ffffff",.5),1-d))}if(c>=1&&Ro(h)&&Ro(p)&&(t.save(),t.beginPath(),t.arc(-n*e,s*e,e*1.4,0,7),t.clip(),t.globalAlpha=.42,t.rotate((a-1)*.16),tb(t,[wu(h,"#000000"),wu(p,"#000000")],f),t.restore()),t.rotate((a-1)*.16+u),!Ro(h)||!Ro(p)){this.pen.disc(0,0,e*.035,r),t.restore();return}t.drawImage(h,-f*bs.x,-f*(1-bs.y),f,f),t.drawImage(wu(p,r),-f*bs.x,-f*(1-bs.y),f,f),t.restore()}plain(t,e){this.pen.disc(0,0,e*1.34,"#0c0d12"),ni.forEach((n,s)=>{let r=s*Math.PI/10-Math.PI/2,o=(a,l,c)=>{t.beginPath(),t.arc(0,0,l*e,r-Math.PI/20,r+Math.PI/20),t.arc(0,0,a*e,r+Math.PI/20,r-Math.PI/20,!0),t.fillStyle=c,t.fill()};o(.09,1,s%2?"#e6d6ae":"#15161b");for(let a of[xe.treble,xe.double])o(...a,s%2?"#0d8f4b":"#d3222f");this.pen.text(n,1.165*e*Math.sin(s*Math.PI/10),-1.165*e*Math.cos(s*Math.PI/10),e*.13,{align:"center"})}),this.pen.disc(0,0,xe.outer*e,"#0d8f4b"),this.pen.disc(0,0,xe.bull*e,"#d3222f")}destroy(){this.gone=!0,this.root.remove()}},Po=new Map;function wu(i,t){let e=`${i.src}|${t}`;if(!Po.has(e)){let n=document.createElement("canvas");n.width=i.naturalWidth,n.height=i.naturalHeight;let s=n.getContext("2d");s.drawImage(i,0,0),s.globalCompositeOperation="multiply",s.fillStyle=t,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="destination-in",s.drawImage(i,0,0),Po.size>24&&Po.clear(),Po.set(e,n)}return Po.get(e)}function Tu(i,t,e){let n=new Ms(i,t,e),s="",r=(o,a)=>n.move(a);return{update(o,a,l){let{width:c,height:h}=sr(t,i),p=`${c}x${h}`,f=n.show(o,a,l,p===s?null:{width:c,height:h});s=p,f&&t.frame(r)},destroy:()=>n.destroy()}}function zp(i,t,e,n,s){let{say:r}=i,o=i.colorOf(t.player),a=(l,c,...h)=>i.plate(`${t.id}`,l,c,h);switch(t.type){case"dart":{i.sound(t.bed==="MISS"?"wall":`dart${1+t.id%3}`,.17);let l=n.before&&ds(n.before);l&&!e.match?.result&&i.fell(t,e,l);break}case"number_closed":i.wave(o,1.3),i.sound("ping",.25),a(s.target(t.target),o,r.closed);break;case"number_shown":case"number_claimed":i.wave(o,1),i.sound("ping",.25),a(t.player.name,o,t.number?String(t.number):s.target(t.target));break;case"target_done":t.hits>0&&(i.wave(o,1.2),i.sound("ping",.25));break;case"killer_made":i.wave("#ff3b52",1.8),i.sound("sting",.2),a(t.player.name,o,r.killer);break;case"life_lost":i.wave("#ff3b52",1.5),i.sound("bust1",.2),a(t.player.name,o,r.life,"\u2665".repeat(t.lives));break;case"checkout_attempt":i.wave(t.success?o:"#ff3b52",1.4),i.sound(t.success?"sting":"bust2",.2);break;case"bull_off_won":i.wave(o,1.8),i.sound("sting",.2),a(t.player.name,o,r.throws);break;default:}}var cr=[],Cu=null,Io={slow:!1,sharp:1},Ru=class{constructor(t){this.canvas=Object.assign(document.createElement("canvas"),{className:"world"}),this.canvas.dataset.keep="",this.stage=new rc(this.canvas,Cu),this.theme=t,this.home=null,this.lent=!1,this.lost=!1,this.pace=new Iu(this),this.ready=!1,this.canvas.addEventListener("webglcontextlost",()=>ob(this)),cr.push(this)}*steps(){yield*this.stage.steps(),this.director=new wc(this.stage,this.theme),yield}end(){this.lost=this.over=!0,this.canvas.remove(),this.ready&&this.stage.destroy()}ratio(t,e){let n=Math.min(2,window.devicePixelRatio||1);return Math.min(n,Math.sqrt(2560*1440/Math.max(1,t*e)))*Io.sharp}},Wn=[{},{edges:2}];Wn.push({...Wn[1],haze:!1});Wn.push({...Wn[2],mirror:!1});Wn.push({...Wn[3],half:!0});Wn.push({...Wn[4],flat:!0,edges:0});Wn.push({...Wn[5],sharp:.7});var[nb,Tc]=[5,6],Gp="homedarts-big-show quality",Vp={get(){try{let i=localStorage.getItem(Gp)??"";return{step:Math.max(0,Math.min(Tc,Number.parseInt(i)||0)),thrift:i.endsWith("+")}}catch{return{step:0,thrift:!1}}},set({step:i,thrift:t}){try{localStorage.setItem(Gp,`${i}${t?"+":""}`)}catch{}}},ib=9,Pu=3e5,Hp=16*Pu,Wp=60,Iu=class{constructor(t){this.hall=t,this.beat=16.7,this.list=[],this.still=[],this.work=0,this.step=0,this.thrift=!1,this.slow=0,this.calm=Wp,this.waits=0,this.rests=!1,this.next=!1,this.fine=0,this.patience=Pu,this.tried=!1}due(t,e=!1){if(this.waits+=t,this.rests=e,(this.half||e)&&!this.next&&this.waits<28)return 0;let{waits:n}=this;return this.waits=0,this.next=!1,n}hurry(){this.next=!0}jolt(){this.calm=Wp,this.list=[],this.work=0}frame(t,e=0){if(t<=0)return!0;if(this.calm>0)return this.calm-=1,!0;let{rests:n}=this,s=n?this.still:this.list;if(s.push(t),n||(this.work+=e,this.fine+=t),s.length<(t>45?20:45))return!0;let r=[...s].sort((a,l)=>a-l)[s.length>>1],o=this.work/this.list.length;return s.length=0,n||(this.work=0),r<Math.max(this.half||n?42:21,this.beat*1.26)?(this.slow=0,n?this.more():!0):(this.fine=0,this.slow+=1,this.slow<2?!0:(this.slow=0,this.less(r,o)))}less(t,e=0){if(this.patience=this.tried?Math.min(Hp,this.patience*2):Pu,this.tried=!1,e>ib&&!this.half)this.thrift=!0;else if(this.step<Tc)this.step=Math.min(Tc,Math.max(this.step+1,t>62?Tc:t>45?nb:0));else return Io.slow=!0,setTimeout(()=>Io.slow=!1,Hp),!1;return this.apply(),!0}more(){return!this.step&&!this.thrift||this.fine<this.patience||(this.fine=0,this.tried=!0,this.thrift?this.thrift=!1:this.step-=1,this.apply()),!0}begin(){Object.assign(this,Vp.get()),this.apply()}apply(){Vp.set(this),this.jolt();let{half:t=!1,flat:e=!1,sharp:n=1,...s}=Wn[this.step],{stage:r,director:o}=this.hall;r.beauty(s),this.half=t||this.thrift,o.flat=e,Io.sharp=n,o.width&&(o.ratio=this.hall.ratio(o.width,o.height));let{width:a,height:l}=o.moment?o.now:o;if(!a)return;let c=this.hall.ratio(a,l);o.moment?o.resize({width:a,height:l,ratio:c}):o.room(a,l,c)}},sb=()=>new Promise(i=>{let t=[],e=null,n=s=>{e!==null&&t.push(s-e),e=s,t.length<12?requestAnimationFrame(n):i(t.sort((r,o)=>r-o)[3])};requestAnimationFrame(n),setTimeout(i,2e3,16.7)}),Ec=null,Eu=0;async function rb(i,t,e){if(Ec=[i,t,e],!Cu){let o=await fetch(i.file("big-show-900.ttf"));if(!o.ok)throw new Error("the font of the show didn't load");Cu=await o.arrayBuffer()}if(await Au(),await e(),cr.length)return;let n=new Ru(t);await e();for(let o of n.steps())await e();let{stage:s,director:r}=n;if(await s.warm(e),await r.warm(e),n.pace.beat=await sb(),n.over)return s.destroy();n.pace.begin(),n.ready=!n.lost}function ob(i){i.lost||(i.lost=!0,cr.splice(cr.indexOf(i),1),Eu+=1,Eu<=4&&setTimeout(()=>Ec&&rb(...Ec).catch(()=>{}),3e3*Eu))}function C3(){Ec=null;for(let i of cr.splice(0))i.end()}var Du=()=>cr.find(i=>i.ready&&!i.lost),R3=()=>!Io.slow&&Du()!==void 0,Yp=i=>Math.min(.1,i/1e3),P3=i=>({mount(t,e,n){let{theme:s}=i,r=Du();if(!r||r.home)return Tu(t,n,s);let{director:o}=r,a=new lr(t),l=r.home={root:t,ui:n,theme:s,titles:a,under:null,last:null};r.lent||Cc(r);let c={width:0,height:0},h=null;n.after?.(1800,()=>{if(r.lent||h)return;Lu(l),l.under.root.style.visibility="hidden";let u=new lr(t);u.root.style.opacity="0.004",u.size(c.width,c.height),u.third("warm","Big Show",s.seats[0],["180"],"0"),n.after(260,()=>u.loud("warm2","Big Show",s.seats[1],"180")),n.after(520,()=>u.root.remove())});let p=()=>{let{width:u,height:d}=sr(n,t);u===c.width&&d===c.height||(c={width:u,height:d},a.size(u,d),!r.lent&&u&&d&&o.room(u,d,r.ratio(u,d)))},f=(u,d)=>{if(r.lent)return!0;let v=r.pace.due(d,o.resting);if(d>0&&v===0)return!0;let g=performance.now();return Zp(r,l,v),o.move(Yp(v)),o.draw(),n.motion==="reduced"?!1:!r.lost&&r.pace.frame(v,performance.now()-g)?!0:(Xp(r,l),a.off(),h=Tu(t,n,s),h.update(l.last[0],{cause:"first",events:[],before:null,animate:!1},n),!1)};return{update(u,d,v){if(h){h.update(u,d,v);return}if(l.last=[u,d],p(),l.glass?.show(u,d,v,$p(l,l.glass)),r.lent){Lu(l),n.frame(f);return}if(r.pace.hurry(),o.show(u,d,v),d.animate)for(let g of d.events)zp(o,g,u,d,v);(d.cause==="first"||d.before?.game.id!==u.game.id)&&v.motion!=="reduced"&&!u.room.preview&&o.walkon(u),n.frame(f)},destroy(){h?.destroy(),Xp(r,l)}}}});function Lu(i){i.under||(i.under=new Ms(i.root,i.ui,i.theme),i.root.prepend(i.under.root)),i.under.root.style.visibility="";let{clientWidth:t,clientHeight:e}=i.root;i.under.show(i.last[0],{animate:!1},i.ui,t===i.under.width&&e===i.under.height?null:{width:t,height:e})}function $p({root:i,ui:t},{width:e,height:n}){let s=sr(t,i);return s.width===e&&s.height===n?null:s}function Zp({director:i},t,e){!i.flat&&t.glass&&(t.glass.root.style.visibility="hidden"),!(!i.flat||!t.last)&&(t.glass||(t.glass=new Ms(t.root,t.ui,t.theme,{glass:!0}),t.titles.root.before(t.glass.root),t.glass.show(t.last[0],{animate:!1},t.ui,$p(t,t.glass))),t.glass.root.style.visibility=i.moment?"hidden":"",e>0&&t.glass.go(e))}function Cc(i){let{director:t,canvas:e,home:n}=i;if(e.remove(),!n){t.quiet();return}if(t.wear(n.theme),t.titles=n.titles,t.ui=n.ui,(n.glass?.root??n.titles.root).before(e),n.under&&(n.under.root.style.visibility="hidden"),!n.last)return;Zp(i,n,0);let{clientWidth:s,clientHeight:r}=n.root;s&&r&&t.room(s,r,i.ratio(s,r)),t.show(n.last[0],{cause:"other",events:[],animate:!1},n.ui),t.draw()}function Xp(i,t){i.home===t&&(i.home=null,t.under?.destroy(),t.glass?.destroy(),i.lent||Cc(i))}var qp=i=>i.getRootNode().host?.getRootNode();function I3(i,t,e,{over:n="screen",ms:s,best:r},o){return{over:n,ms:s,best:r,mount(a,l,c){let h=Du();if(h?.lent&&h.card===qp(a)&&h.release(),!h||h.lent)return c.render(o.html),o.sound&&c.play(o.sound),{done:new Promise(M=>c.after(o.ms??3e3,M))};let{director:p,canvas:f,home:u}=h;u?.last&&Lu(u),u?.glass&&(u.glass.root.style.visibility="hidden"),h.lent=!0,h.card=qp(a),p.moment&&p.close();let d=new lr(a);p.wear(t),p.titles=d,p.ui=c,d.root.before(f);let v=()=>{let{width:M,height:x}=sr(c,a);return d.size(M,x),{width:M,height:x,ratio:h.ratio(M,x)}},g;try{g=p.open(ar[i],e(l,c),v())}catch(M){throw h.lent=!1,p.moment=null,Cc(h),M}let m,_=new Promise(M=>m=M),b=!1,y=(M,x)=>{if(b)return!1;let w=h.pace.due(x);if(x>0&&w===0)return!0;let A=performance.now();return p.move(Yp(w)),p.draw(),h.pace.frame(w,performance.now()-A),g.time<g.long&&!h.lost?!0:(m(),!1)};h.pace.jolt(),y(0,0),c.frame(y);let S=h.release=()=>{b||(b=!0,p.close(),h.pace.jolt(),h.lent=!1,Cc(h))};return{done:_,update(M,x){x.cause==="size"&&p.resize(v())},destroy:S}}}}export{Iu as Pace,sb as beatOf,C3 as close,R3 as isOpen,rb as open,P3 as scene,I3 as show,Io as state};
