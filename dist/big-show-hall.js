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
var wp=Object.defineProperty;var Tp=(i,t)=>{for(var e in t)wp(i,e,{get:t[e],enumerable:!0})};var nf=0,Qc=1,sf=2;var ts=1,rf=2,zs=3,Di=0,cn=1,we=2,ui=0,Gs=1,hn=2,th=3,eh=4,of=5;var es=100,af=101,lf=102,cf=103,hf=104,uf=200,ff=201,df=202,pf=203,nh=204,ih=205,mf=206,gf=207,vf=208,xf=209,_f=210,yf=211,Mf=212,bf=213,Sf=214,jo=0,Qo=1,ta=2,Is=3,ea=4,na=5,ia=6,sa=7,sh=0,wf=1,Tf=2,Yn=0,rh=1,oh=2,ah=3,lh=4,ch=5,hh=6,uh=7;var fh=300,fi=301,Ni=302,ns=303,Br=304,ra=1e3,_n=1001,oa=1002,Ce=1003,Da=1004;var dh=1005;var Ne=1006,Af=1007;var Bn=1008;var gn=1009,ph=1010,mh=1011,Vs=1012,Na=1013,bn=1014,Ke=1015,Sn=1016,Ua=1017,Fa=1018,is=1020,gh=35902,vh=35899,xh=1021,_h=1022,un=1023,Wn=1026,$n=1027,Oa=1028,Ba=1029,Ui=1030,ka=1031;var za=1033,kr=33776,zr=33777,Gr=33778,Vr=33779,Ga=35840,Va=35841,Ha=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37488,Za=37489,Hr=37490,Ja=37491,Ka=37808,ja=37809,Qa=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,Wr=36285,gl=36286;var ur=2300,aa=2301,Jo=2302,Gc=2303,Vc=2400,Hc=2401,Wc=2402;var Ef=3200;var vl=0,Rf=1,di="",Je="srgb",Si="srgb-linear",fr="linear",_e="srgb";var Ko=7680;var Cf=519,If=512,Pf=513,Lf=514,yh=515,Df=516,Nf=517,Mh=518,bh=519,Uf=35044;var Xr="300 es",Rn=2e3,Ps=2001;function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ep.Float16Array=Float16Array);function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=dr("canvas");return i.style.display="block",i}var Mu={},Ls=null;function Sh(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function Of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Of(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Of(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hn(...i){let t=i.join(" ");t in Mu||(Mu[t]=!0,Xt(...i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kf={[jo]:jo,[ta]:ia,[ea]:ea,[Is]:na,[Qo]:Qo,[ia]:ta,[sa]:sa,[na]:Is},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,ar=Math.PI/180,Yi=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function wh(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ip(i,t,e){return i!==t?(e-i)/(t-i):0}function lr(i,t,e){return(1-e)*i+e*t}function Pp(i,t,e,n){return lr(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(wh(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Up(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fp(i,t){return i+Math.random()*(t-i)}function Op(i){return i*(.5-Math.random())}function Bp(i){i!==void 0&&(bu=i);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(i){return i*ar}function zp(i){return i*Yi}function Gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xl={DEG2RAD:ar,RAD2DEG:Yi,generateUUID:ss,clamp:ne,euclideanModulo:wh,mapLinear:Cp,inverseLerp:Ip,lerp:lr,damp:Pp,pingpong:Lp,smoothstep:Dp,smootherstep:Np,randInt:Up,randFloat:Fp,randFloatSpread:Op,seededRandom:Bp,degToRad:kp,radToDeg:zp,isPowerOfTwo:Gp,ceilPowerOfTwo:Vp,floorPowerOfTwo:qr,setQuaternionFromProperEuler:Hp,normalize:Gf,denormalize:zf},at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*v;m<0&&(u=-u,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y,l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*p-c*u,t[e+1]=l*d+h*u+c*f-a*p,t[e+2]=c*d+h*p+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new F,Su=new dn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],M=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+l*b,r[3]=o*m+a*y+l*S,r[6]=o*g+a*M+l*x,r[1]=c*v+h*_+f*b,r[4]=c*m+h*y+f*S,r[7]=c*g+h*M+f*x,r[2]=u*v+p*_+d*b,r[5]=u*m+p*y+d*S,r[8]=u*g+p*M+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=e*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new Jt,wu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:t,whitePoint:n,transfer:fr,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var he=Wp();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=dr("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var qp=0,_c=new F,on=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_n,s=_n,r=Ne,o=Bn,a=un,l=gn,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ss(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=fh;on.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(p+1)/2,b=(g+1)/2,S=(h+u)/4,x=(f+v)/4,w=(d+m)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,d,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,d=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+d*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,d=c*h,v=c*f;e[0]=u+v*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,d=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,d=a*h,v=a*f;e[0]=l*h,e[4]=d*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=d*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+d,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,$p)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),_i.crossVectors(n,vn),_i.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),_i.crossVectors(n,vn)),_i.normalize(),bo.crossVectors(vn,_i),s[0]=_i.x,s[4]=bo.x,s[8]=vn.x,s[1]=_i.y,s[5]=bo.y,s[9]=vn.y,s[2]=_i.z,s[6]=bo.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],M=n[11],b=n[15],S=s[0],x=s[4],w=s[8],R=s[12],E=s[1],C=s[5],N=s[9],P=s[13],U=s[2],z=s[6],k=s[10],L=s[14],q=s[3],W=s[7],j=s[11],it=s[15];return r[0]=o*S+a*E+l*U+c*q,r[4]=o*x+a*C+l*z+c*W,r[8]=o*w+a*N+l*k+c*j,r[12]=o*R+a*P+l*L+c*it,r[1]=h*S+f*E+u*U+p*q,r[5]=h*x+f*C+u*z+p*W,r[9]=h*w+f*N+u*k+p*j,r[13]=h*R+f*P+u*L+p*it,r[2]=d*S+v*E+m*U+g*q,r[6]=d*x+v*C+m*z+g*W,r[10]=d*w+v*N+m*k+g*j,r[14]=d*R+v*P+m*L+g*it,r[3]=_*S+y*E+M*U+b*q,r[7]=_*x+y*C+M*z+b*W,r[11]=_*w+y*N+M*k+b*j,r[15]=_*R+y*P+M*L+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],v=t[7],m=t[11],g=t[15],_=l*p-c*u,y=a*p-c*f,M=a*u-l*f,b=o*p-c*h,S=o*u-l*h,x=o*f-a*h;return e*(v*_-m*y+g*M)-n*(d*_-m*b+g*S)+s*(d*y-v*b+g*x)-r*(d*M-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],v=t[13],m=t[14],g=t[15],_=e*a-n*o,y=e*l-s*o,M=e*c-r*o,b=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=h*v-f*d,R=h*m-u*d,E=h*g-p*d,C=f*m-u*v,N=f*g-p*v,P=u*g-p*m,U=_*P-y*N+M*C+b*E-S*R+x*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(a*P-l*N+c*C)*z,t[1]=(s*N-n*P-r*C)*z,t[2]=(v*x-m*S+g*b)*z,t[3]=(u*S-f*x-p*b)*z,t[4]=(l*E-o*P-c*R)*z,t[5]=(e*P-s*E+r*R)*z,t[6]=(m*M-d*x-g*y)*z,t[7]=(h*x-u*M+p*y)*z,t[8]=(o*N-a*E+c*w)*z,t[9]=(n*E-e*N-r*w)*z,t[10]=(d*S-v*M+g*_)*z,t[11]=(f*M-h*S-p*_)*z,t[12]=(a*R-o*C-l*w)*z,t[13]=(e*C-n*R+s*w)*z,t[14]=(v*y-d*b-m*_)*z,t[15]=(h*b-f*y+u*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,v=o*h,m=o*f,g=a*f,_=l*c,y=l*h,M=l*f,b=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*b,s[1]=(p+M)*b,s[2]=(d-y)*b,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(u+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(d+y)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Dn.copy(this);let c=1/o,h=1/a,f=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,e.setFromRotationMatrix(Dn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Rn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===Rn)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ps)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===Rn)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ps)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new F,Dn=new ve,Yp=new F(0,0,0),$p=new F(1,1,1),_i=new F,bo=new F,vn=new F,Au=new ve,Eu=new dn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,Ru=new F,vs=new dn,ei=new ve,So=new F,tr=new F,Jp=new F,Kp=new dn,Cu=new F(1,0,0),Iu=new F(0,1,0),Pu=new F(0,0,1),Lu={type:"added"},jp={type:"removed"},xs={type:"childadded",child:null},yc={type:"childremoved",child:null},Mc=!0,bc=!0,Ve=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ai,n=new dn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Jt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(tr,So,this.up):ei.lookAt(So,tr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ei),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),xs.child=t,this.dispatchEvent(xs),xs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=t}};Ve.DEFAULT_UP=new F(0,1,0);var nt=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=wh(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sc(o,r,t+1/3),this.g=Sc(o,r,t),this.b=Sc(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return he.workingToColorSpace(en.copy(this),t),Math.round(ne(en.r*255,0,255))*65536+Math.round(ne(en.g*255,0,255))*256+Math.round(ne(en.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Je){he.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Vi),Nn.s===0&&(Nn.h=Vi.h),Vi.s===0&&(Vi.h=Nn.h);let n=lr(Nn.h,Vi.h,e),s=lr(Nn.s,Vi.s,e),r=lr(Nn.l,Vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Et;Et.NAMES=Vf;var $i=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new F,ni=new F,wc=new F,ii=new F,_s=new F,ys=new F,Du=new F,Tc=new F,Ac=new F,Ec=new F,Rc=new ye,Cc=new ye,Ic=new ye,gr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ni.subVectors(n,e),wc.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ni),l=Un.dot(wc),c=ni.dot(ni),h=ni.dot(wc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rc.setScalar(0),Cc.setScalar(0),Ic.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Ic,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ni.subVectors(t,e),Un.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Un.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),ys.subVectors(r,n),Tc.subVectors(t,n);let l=_s.dot(Tc),c=ys.dot(Tc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=_s.dot(Ac),f=ys.dot(Ac);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(_s,o);Ec.subVectors(t,r);let p=_s.dot(Ec),d=ys.dot(Ec);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(ys,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return Du.subVectors(r,s),a=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(Du,a);let g=1/(m+v+u);return o=v*g,a=u*g,e.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(er),To.subVectors(this.max,er),Ms.subVectors(t.a,er),bs.subVectors(t.b,er),Ss.subVectors(t.c,er),!Pc(t0,Ms,bs,Ss,To)))return!1;yi.subVectors(bs,Ms),Mi.subVectors(Ss,bs),Hi.subVectors(Ms,Ss);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Hi.z,Hi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Hi.z,0,-Hi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Hi.y,Hi.x,0];return Pc(e,Ms,bs,Ss,To)?(Ao.crossVectors(yi,Mi),e=[Ao.x,Ao.y,Ao.z],Pc(e,Ms,bs,Ss,To)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,wo=new qn,Ms=new F,bs=new F,Ss=new F,yi=new F,Mi=new F,Hi=new F,er=new F,To=new F,Ao=new F,Wi=new F,t0=[1,0,0,0,1,0,0,0,1];function Pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ke=new F,Eo=new at,e0=0,fn=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var vr=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},n0=new qn,nr=new F,Lc=new F,wi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Lc)),this.expandByPoint(nr.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i0=0,En=new ve,Dc=new Ve,ws=new F,xn=new qn,ir=new qn,Gn=new F,Ro=new F,Co=new F,ze=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?xr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,xn.min),Co.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Ro.addVectors(xn.min,ir.min),Co.addVectors(xn.max,ir.max),xn.expandByPoint(Ro),xn.expandByPoint(Co)):(xn.expandByPoint(ir.min),xn.expandByPoint(ir.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Gn.add(ws)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;let h=new F,f=new F,u=new F,p=new at,d=new at,v=new at,m=new F,g=new F;function _(R,E,C){c[R]=c[E]=c[C]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,E),v.fromBufferAttribute(r,C),f.sub(h),u.sub(h),d.sub(p),v.sub(p);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(N),a[R].add(m),a[E].add(m),a[C].add(m),l[R].add(g),l[E].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,E=y.length;R<E;++R){let C=y[R],N=C.start,P=C.count;for(let U=N,z=Math.min(t.count,N+P);U<z;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new F,b=new F,S=new F,x=new F;function w(R){S.fromBufferAttribute(s,R),x.copy(S);let E=a[R];M.copy(E),M.sub(S.multiplyScalar(S.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),b.crossVectors(x,E);let N=b.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new fn(u,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new F,s0=new F,r0=new Jt,nn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nc.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o0=0,Ti=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Gs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new F,Uc=new F,Io=new F,Po=new F,ua=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Po.dot(this.direction),l=-Po.dot(Io),c=Po.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uc).addScaledVector(Io,u),p}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,d=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(h),x,w,R,E,C,N,P,U,z,k,L,q;if(M>=b&&M>=S?(R=l,N=f,z=d,q=g,l>=0?(x=c,w=h,E=u,C=p,P=v,U=m,k=_,L=y):(x=h,w=c,E=p,C=u,P=m,U=v,k=y,L=_)):b>=S?(R=c,N=u,z=v,q=_,c>=0?(x=h,w=l,E=p,C=f,P=m,U=d,k=y,L=g):(x=l,w=h,E=f,C=p,P=d,U=m,k=g,L=y)):(R=h,N=p,z=m,q=y,h>=0?(x=l,w=c,E=f,C=u,P=d,U=v,k=g,L=_):(x=c,w=l,E=u,C=f,P=v,U=d,k=_,L=g)),R===0)return null;let W=x/R,j=w/R,it=1/R,St=E-W*N,zt=C-j*N,$=P-W*z,ut=U-j*z,ft=k-W*q,kt=L-j*q,ct=ft*ut-kt*$,Nt=St*kt-zt*ft,ae=$*zt-ut*St;if(s){if(ct<0||Nt<0||ae<0)return null}else if((ct<0||Nt<0||ae<0)&&(ct>0||Nt>0||ae>0))return null;let Ot=ct+Nt+ae;if(Ot===0)return null;let Qt=it*(ct*N+Nt*z+ae*q);return(Ot>0?Qt<0:Qt>0)?null:this.at(Qt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fa=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nu=new ve,Xi=new ua,Lo=new wi,Uu=new F,Do=new F,No=new F,Uo=new F,Fu=new F,Ou=new F,Bu=new F,Fo=new at,Oo=new at,Bo=new at,Fc=new ye,ko=new ye,ku=new F,zo=new F,Vt=class extends Ve{constructor(t=new ze,e=new fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Fc.fromBufferAttribute(o[c],e),a?ko.addScaledVector(Fc,f):ko.addScaledVector(Fc.sub(n),f))}n.add(ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Lo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Lo,Uu)===null||Xi.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,b=y;M<b;M+=3){let S=a.getX(M),x=a.getX(M+1),w=a.getX(M+2);s=Go(this,g,t,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Go(this,o,t,n,c,h,f,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,b=y;M<b;M+=3){let S=M,x=M+1,w=M+2;s=Go(this,g,t,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=m,y=m+1,M=m+2;s=Go(this,o,t,n,c,h,f,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function a0(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Do),i.getVertexAttribute("position",l,No),i.getVertexAttribute("position",c,Uo);let h=a0(i,t,e,n,Do,No,Uo,ku);if(h){let f=new F;gr.getBarycoord(ku,Do,No,Uo,f),s&&(i.getVertexAttribute("uv",a,Fo),i.getVertexAttribute("uv",l,Oo),i.getVertexAttribute("uv",c,Bo),h.uv=new at().addScaledVector(Fo,f.x).addScaledVector(Oo,f.y).addScaledVector(Bo,f.z)),r&&(i.getVertexAttribute("uv1",a,Fo),i.getVertexAttribute("uv1",l,Oo),i.getVertexAttribute("uv1",c,Bo),h.uv1=new at().addScaledVector(Fo,f.x).addScaledVector(Oo,f.y).addScaledVector(Bo,f.z)),o&&(i.getVertexAttribute("normal",a,Fu),i.getVertexAttribute("normal",l,Ou),i.getVertexAttribute("normal",c,Bu),h.normal=new F().addScaledVector(Fu,f.x).addScaledVector(Ou,f.y).addScaledVector(Bu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};gr.getNormal(Do,No,Uo,u.normal),h.face=u,h.barycoord=f}return h}var li=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ce,h=Ce,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new ve,zu=new ve,Vo=[],Gu=new qn,l0=new ve,sr=new Vt,rr=new wi,Ai=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),Gu.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),rr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),zu.multiplyMatrices(n,Ts),sr.matrixWorld=zu,sr.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let l=Vo[o];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(s*this.count),s,this.count,Oa,Ke));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new wi,c0=new at(.5,.5),Ho=new F,Ei=class{constructor(t=new nn,e=new nn,n=new nn,s=new nn,r=new nn,o=new nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,g-d,b-_).normalize(),s[1].setComponents(c+o,p+h,g+d,b+_).normalize(),s[2].setComponents(c+a,p+f,g+v,b+y).normalize(),s[3].setComponents(c-a,p-f,g-v,b-y).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,g-m,b-M).normalize();else if(s[4].setComponents(c-l,p-u,g-m,b-M).normalize(),e===Rn)s[5].setComponents(c+l,p+u,g+m,b+M).normalize();else if(e===Ps)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=c0.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new ve,da=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _r=class extends on{constructor(t=[],e=fi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends on{constructor(t,e,n=bn,s,r,o,a=Ce,l=Ce,c,h=Wn,f=1){if(h!==Wn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends On{constructor(t,e=bn,n=fi,s,r,o=Ce,a=Ce,l,c=Wn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function d(v,m,g,_,y,M,b,S,x,w,R){let E=M/x,C=b/w,N=M/2,P=b/2,U=S/2,z=x+1,k=w+1,L=0,q=0,W=new F;for(let j=0;j<k;j++){let it=j*C-P;for(let St=0;St<z;St++){let zt=St*E-N;W[v]=zt*_,W[m]=it*y,W[g]=U,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(St/x),f.push(1-j/w),L+=1}}for(let j=0;j<w;j++)for(let it=0;it<x;it++){let St=u+it+z*j,zt=u+it+z*(j+1),$=u+(it+1)+z*(j+1),ut=u+(it+1)+z*j;l.push(St,zt,ut),l.push(zt,$,ut),q+=6}a.addGroup(p,q,R),p+=q,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},br=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,d=n*2+r,v=s+1,m=new F,g=new F;for(let _=0;_<=d;_++){let y=0,M=0,b=0,S=0;if(_<=n){let R=_/n,E=R*Math.PI/2;M=-h-t*Math.cos(E),b=t*Math.sin(E),S=-t*Math.cos(E),y=R*f}else if(_<=n+r){let R=(_-n)/r;M=-h+R*e,b=t,S=0,y=f+R*u}else{let R=(_-n-r)/n,E=R*Math.PI/2;M=h+t*Math.sin(E),b=t*Math.cos(E),S=t*Math.sin(E),y=f+u+R*f}let x=Math.max(0,Math.min(1,y/p)),w=0;_===0?w=-.5/s:_===d&&(w=.5/s);for(let R=0;R<=s;R++){let E=R/s,C=E*Math.PI*2,N=Math.sin(C),P=Math.cos(C);g.x=-b*P,g.y=M,g.z=b*N,a.push(g.x,g.y,g.z),m.set(-b*P,S,b*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+w,x)}if(_>0){let R=(_-1)*v;for(let E=0;E<s;E++){let C=R+E,N=R+E+1,P=_*v+E,U=_*v+E+1;o.push(C,N,P),o.push(N,U,P)}}}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var ln=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,v=[],m=n/2,g=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(p,2));function _(){let M=new F,b=new F,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let R=[],E=w/r,C=E*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,U=P*l+a,z=Math.sin(U),k=Math.cos(U);b.x=C*z,b.y=-E*n+m,b.z=C*k,f.push(b.x,b.y,b.z),M.set(z,x,k).normalize(),u.push(M.x,M.y,M.z),p.push(P,1-E),R.push(d++)}v.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let E=v[R][w],C=v[R+1][w],N=v[R+1][w+1],P=v[R][w+1];(t>0||R!==0)&&(h.push(E,C,P),S+=3),(e>0||R!==r-1)&&(h.push(C,N,P),S+=3)}c.addGroup(g,S,0),g+=S}function y(M){let b=d,S=new at,x=new F,w=0,R=M===!0?t:e,E=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),d++;let C=d;for(let N=0;N<=s;N++){let U=N/s*l+a,z=Math.cos(U),k=Math.sin(U);x.x=R*k,x.y=m*E,x.z=R*z,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=z*.5+.5,S.y=k*.5*E+.5,p.push(S.x,S.y),d++}for(let N=0;N<s;N++){let P=b+N,U=C+N;M===!0?h.push(U,U+1,P):h.push(U+1,U,P),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ve;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hu=new F,Wu=new F,Oc=new Ah,Bc=new Ah,kc=new Ah,ma=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wu.subVectors(s[0],s[1]).add(s[0]),c=Wu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,v,m),Bc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,v,m),kc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Bc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),kc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function h0(i,t){let e=1-i;return e*e*t}function u0(i,t){return 2*(1-i)*i*t}function f0(i,t){return i*i*t}function cr(i,t,e,n){return h0(i,t)+u0(i,e)+f0(i,n)}function d0(i,t){let e=1-i;return e*e*e*t}function p0(i,t){let e=1-i;return 3*e*e*i*t}function m0(i,t){return 3*(1-i)*i*i*t}function g0(i,t){return i*i*i*t}function hr(i,t,e,n,s){return d0(i,t)+p0(i,e)+m0(i,n)+g0(i,s)}var wr=class extends yn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends yn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(t,s.x,r.x,o.x,a.x),hr(t,s.y,r.y,o.y,a.y),hr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tr=class extends yn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends yn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends yn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends yn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y),cr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,l.x,c.x,h.x,f.x),Xu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ma,CubicBezierCurve:wr,CubicBezierCurve3:ga,EllipseCurve:Us,LineCurve:Tr,LineCurve3:va,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:xa,SplineCurve:Er}),_a=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zi=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Tr(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ar(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wr(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Us(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ci=class extends Zi{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zi().fromJSON(s))}return this}};function v0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=b0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],d=i[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Rr(r,o,e,a,l,c,0),o}function Hf(i,t,e,n,s){let r;if(s===D0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qu(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(Ir(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||De(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&E0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_0(i,n,s,r):x0(i)){t.push(l.i,i.i,c.i),Ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y0(Ji(i),t),Rr(i,t,e,n,s,r,2)):o===2&&M0(i,t,e,n,s,r):Rr(Ji(i),t,e,n,s,r,1);break}}}function x0(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&or(s,a,r,l,o,c,d.x,d.y)&&De(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function _0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),v=Math.max(a,l,c),m=Math.max(h,f,u),g=qc(p,d,t,e,n),_=qc(v,m,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&or(a,h,l,f,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=v&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,f,c,u,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&or(a,h,l,f,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=v&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,f,c,u,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function y0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fs(n,s)&&Xf(n,e,e.next,s)&&Cr(n,s)&&Cr(s,n)&&(t.push(n.i,e.i,s.i),Ir(e),Ir(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function M0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I0(o,a)){let l=qf(o,a);o=Ji(o,o.next),l=Ji(l,l.next),Rr(o,t,e,n,s,r,0),Rr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Hf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(C0(c))}s.sort(S0);for(let r=0;r<s.length;r++)e=w0(s[r],e);return e}function S0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function w0(i,t){let e=T0(i,t);if(!e)return t;let n=qf(e,i);return Ji(n,n.next),Ji(e,e.next)}function T0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Cr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&A0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function A0(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function E0(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R0(s)}function R0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function or(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Wf(i,t,e,n,s,r,o,a)}function I0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!P0(i,t)&&(Cr(i,t)&&Cr(t,i)&&L0(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Fs(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Xf(i,t,e,n){let s=Xo(De(i,t,e)),r=Xo(De(i,t,n)),o=Xo(De(e,n,i)),a=Xo(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Wo(i,e,t)||r===0&&Wo(i,n,t)||o===0&&Wo(e,i,n)||a===0&&Wo(e,t,n))}function Wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xo(i){return i>0?1:i<0?-1:0}function P0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Cr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function L0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qf(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $c=class{static triangulate(t,e,n=2){return v0(t,e,n)}},Cn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),$u(n,t);let o=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$u(n,e[l]);let a=$c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Pr=class i extends ze{constructor(t=new ci([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:N0,y,M=!1,b,S,x,w;if(g){y=g.getSpacedPoints(h),M=!0,u=!1;let et=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,et),S=new F,x=new F,w=new F}u||(m=0,p=0,d=0,v=0);let R=a.extractPoints(c),E=R.shape,C=R.holes;!Cn.isClockWise(E)&&(E=E.reverse());for(let et=0,vt=C.length;et<vt;et++){let dt=C[et];Cn.isClockWise(dt)&&(C[et]=dt.reverse())}function P(et){let dt=10000000000000001e-36,It=et[0];for(let bt=1;bt<=et.length;bt++){let jt=bt%et.length,Bt=et[jt],se=Bt.x-It.x,le=Bt.y-It.y,pe=se*se+le*le,B=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),Oe=dt*B*B;if(pe<=Oe){et.splice(jt,1),bt--;continue}It=Bt}}P(E),C.forEach(P);let U=C.length,z=E;for(let et=0;et<U;et++){let vt=C[et];E=E.concat(vt)}function k(et,vt,dt){return vt||Wt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(vt,dt)}let L=E.length;function q(et,vt,dt){let It,bt,jt,Bt=et.x-vt.x,se=et.y-vt.y,le=dt.x-et.x,pe=dt.y-et.y,B=Bt*Bt+se*se,Oe=Bt*pe-se*le;if(Math.abs(Oe)>Number.EPSILON){let re=Math.sqrt(B),Me=Math.sqrt(le*le+pe*pe),mt=vt.x-se/re,Ue=vt.y+Bt/re,Ht=dt.x-pe/Me,Zt=dt.y+le/Me,I=((Ht-mt)*pe-(Zt-Ue)*le)/(Bt*pe-se*le);It=mt+Bt*I-et.x,bt=Ue+se*I-et.y;let T=It*It+bt*bt;if(T<=2)return new at(It,bt);jt=Math.sqrt(T/2)}else{let re=!1;Bt>Number.EPSILON?le>Number.EPSILON&&(re=!0):Bt<-Number.EPSILON?le<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(pe)&&(re=!0),re?(It=-se,bt=Bt,jt=Math.sqrt(B)):(It=Bt,bt=se,jt=Math.sqrt(B/2))}return new at(It/jt,bt/jt)}let W=[];for(let et=0,vt=z.length,dt=vt-1,It=et+1;et<vt;et++,dt++,It++)dt===vt&&(dt=0),It===vt&&(It=0),W[et]=q(z[et],z[dt],z[It]);let j=[],it,St=W.concat();for(let et=0,vt=U;et<vt;et++){let dt=C[et];it=[];for(let It=0,bt=dt.length,jt=bt-1,Bt=It+1;It<bt;It++,jt++,Bt++)jt===bt&&(jt=0),Bt===bt&&(Bt=0),it[It]=q(dt[It],dt[jt],dt[Bt]);j.push(it),St=St.concat(it)}let zt;if(m===0)zt=Cn.triangulateShape(z,C);else{let et=[],vt=[];for(let dt=0;dt<m;dt++){let It=dt/m,bt=p*Math.cos(It*Math.PI/2),jt=d*Math.sin(It*Math.PI/2)+v;for(let Bt=0,se=z.length;Bt<se;Bt++){let le=k(z[Bt],W[Bt],jt);Nt(le.x,le.y,-bt),It===0&&et.push(le)}for(let Bt=0,se=U;Bt<se;Bt++){let le=C[Bt];it=j[Bt];let pe=[];for(let B=0,Oe=le.length;B<Oe;B++){let re=k(le[B],it[B],jt);Nt(re.x,re.y,-bt),It===0&&pe.push(re)}It===0&&vt.push(pe)}}zt=Cn.triangulateShape(et,vt)}let $=zt.length,ut=d+v;for(let et=0;et<L;et++){let vt=u?k(E[et],St[et],ut):E[et];M?(x.copy(b.normals[0]).multiplyScalar(vt.x),S.copy(b.binormals[0]).multiplyScalar(vt.y),w.copy(y[0]).add(x).add(S),Nt(w.x,w.y,w.z)):Nt(vt.x,vt.y,0)}for(let et=1;et<=h;et++)for(let vt=0;vt<L;vt++){let dt=u?k(E[vt],St[vt],ut):E[vt];M?(x.copy(b.normals[et]).multiplyScalar(dt.x),S.copy(b.binormals[et]).multiplyScalar(dt.y),w.copy(y[et]).add(x).add(S),Nt(w.x,w.y,w.z)):Nt(dt.x,dt.y,f/h*et)}for(let et=m-1;et>=0;et--){let vt=et/m,dt=p*Math.cos(vt*Math.PI/2),It=d*Math.sin(vt*Math.PI/2)+v;for(let bt=0,jt=z.length;bt<jt;bt++){let Bt=k(z[bt],W[bt],It);Nt(Bt.x,Bt.y,f+dt)}for(let bt=0,jt=C.length;bt<jt;bt++){let Bt=C[bt];it=j[bt];for(let se=0,le=Bt.length;se<le;se++){let pe=k(Bt[se],it[se],It);M?Nt(pe.x,pe.y+y[h-1].y,y[h-1].x+dt):Nt(pe.x,pe.y,f+dt)}}}ft(),kt();function ft(){let et=s.length/3;if(u){let vt=0,dt=L*vt;for(let It=0;It<$;It++){let bt=zt[It];ae(bt[2]+dt,bt[1]+dt,bt[0]+dt)}vt=h+m*2,dt=L*vt;for(let It=0;It<$;It++){let bt=zt[It];ae(bt[0]+dt,bt[1]+dt,bt[2]+dt)}}else{for(let vt=0;vt<$;vt++){let dt=zt[vt];ae(dt[2],dt[1],dt[0])}for(let vt=0;vt<$;vt++){let dt=zt[vt];ae(dt[0]+L*h,dt[1]+L*h,dt[2]+L*h)}}n.addGroup(et,s.length/3-et,0)}function kt(){let et=s.length/3,vt=0;ct(z,vt),vt+=z.length;for(let dt=0,It=C.length;dt<It;dt++){let bt=C[dt];ct(bt,vt),vt+=bt.length}n.addGroup(et,s.length/3-et,1)}function ct(et,vt){let dt=et.length;for(;--dt>=0;){let It=dt,bt=dt-1;bt<0&&(bt=et.length-1);for(let jt=0,Bt=h+m*2;jt<Bt;jt++){let se=L*jt,le=L*(jt+1),pe=vt+It+se,B=vt+bt+se,Oe=vt+bt+le,re=vt+It+le;Ot(pe,B,Oe,re)}}}function Nt(et,vt,dt){l.push(et),l.push(vt),l.push(dt)}function ae(et,vt,dt){Qt(et),Qt(vt),Qt(dt);let It=s.length/3,bt=_.generateTopUV(n,s,It-3,It-2,It-1);fe(bt[0]),fe(bt[1]),fe(bt[2])}function Ot(et,vt,dt,It){Qt(et),Qt(vt),Qt(It),Qt(vt),Qt(dt),Qt(It);let bt=s.length/3,jt=_.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);fe(jt[0]),fe(jt[1]),fe(jt[3]),fe(jt[1]),fe(jt[2]),fe(jt[3])}function Qt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function fe(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xc[s.type]().fromJSON(s)),new i(n,t.options)}},N0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],d=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-f),new at(u,1-d),new at(v,1-g)]:[new at(a,1-l),new at(h,1-f),new at(p,1-d),new at(m,1-g)]}};function U0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hi=class i extends ze{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new F,u=new at,p=new F,d=new F,v=new F,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=e;_++){let y=n+_*h*s,M=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*b,o.push(f.x,f.y,f.z),u.x=_/e,u.y=S/(t.length-1),a.push(u.x,u.y);let x=l[3*S+0]*M,w=l[3*S+1],R=l[3*S+0]*b;c.push(x,w,R)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,b=M,S=M+t.length,x=M+t.length+1,w=M+1;r.push(b,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ye=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let y=0;y<c;y++){let M=y*f-r;d.push(M,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,M=_+c*(g+1),b=_+1+c*(g+1),S=_+1+c*g;p.push(y,M,S),p.push(M,b,S)}this.setIndex(p),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Lr=class i extends ze{constructor(t=new ci([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,d=u.holes;Cn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];Cn.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=Cn.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+f,M=_[1]+f,b=_[2]+f;n.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return F0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function F0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ci=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new F,u=new F,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=o+y*a,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=s+R*r;f.x=-S*Math.cos(E),f.y=b,f.z=S*Math.sin(E),d.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],b=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&p.push(y,M,S),(g!==n-1||l<Math.PI)&&p.push(M,b,S)}this.setIndex(p),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,p=new F,d=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Yf={clone:rs,merge:sn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Os=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ya=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,a=2*e-n;break;case Wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*n-e;break;case Wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),v=d*d,m=v*d,g=-u*m+2*u*v-u*d,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,M=p*m-p*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+_*o[c+b]+y*o[l+b]+M*o[f+b];return r}},Sa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},wa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let u=a*2,p=t-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*u+d*2,_=f[g],y=f[g+1],M=t*u+d*2,b=h[M],S=h[M+1],x=G0(n,e,_,b,s);r[d]=$f(x,v,y,S,m)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function z0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function G0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$f(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=z0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qo(t.settings)&&(n.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qo(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qo(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Rp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let v=e[f+d];if(v!==e[u+d]||v!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=aa;var Pi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ur;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="color";var Ea=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="number";var Ra=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Mn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ur;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Ia,Pa=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var zc=new ve,ju=new F,Qu=new F,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new F,$o=new dn,Vn=new F,Fr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,$o,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,$o,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yo,$o,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,$o,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bi=new F,tf=new at,ef=new at,qe=class extends Fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zc=class extends Ur{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Yi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Or=class extends Nr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ji=class extends Fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jc=class extends Ur{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qi=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Es=-90,Rs=1,ks=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Es,Rs,t,e);s.layers=this.layers,this.add(s);let r=new qe(Es,Rs,t,e);r.layers=this.layers,this.add(r);let o=new qe(Es,Rs,t,e);o.layers=this.layers,this.add(o);let a=new qe(Es,Rs,t,e);a.layers=this.layers,this.add(a);let l=new qe(Es,Rs,t,e);l.layers=this.layers,this.add(l);let c=new qe(Es,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},La=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",V0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",H0="[^"+Rh.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),X0=/(WCOD+)?/.source.replace("WCOD",H0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),$0=new RegExp("^"+W0+X0+q0+Y0+"$"),Z0=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=$0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(n)||Zo.includes(e.objectIndex)||Zo.includes(s)||Zo.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Kc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ih(i,t,e,n){let s=J0(n);switch(e){case xh:return i*t;case Oa:return i*t/s.components*s.byteLength;case Ba:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case ka:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case za:return i*t*4/s.components*s.byteLength;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Wa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Xa:case qa:case $a:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Hr:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wr:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J0(i){switch(i){case gn:case ph:return{byteLength:1,components:1};case Vs:case mh:case Sn:return{byteLength:2,components:1};case Ua:case Fa:return{byteLength:2,components:4};case bn:case Na:case Ke:return{byteLength:4,components:1};case gh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function j0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let v=u[p],m=u[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,v=u.length;d<v;d++){let m=u[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ANISOTROPY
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Jm=`uniform sampler2D dfgLUT;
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
}`,Km=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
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
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Q0,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:om,batching_pars_vertex:am,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:fm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:vm,color_fragment:xm,color_pars_fragment:_m,color_pars_vertex:ym,color_vertex:Mm,common:bm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:wm,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Em,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Im,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:zm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Hm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:$m,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Km,lights_fragment_maps:jm,lights_fragment_end:Qm,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:vg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:yg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Eg,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:kg,skinning_vertex:zg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tv,backgroundCube_frag:ev,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:ov,distance_frag:av,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:fv,meshbasic_frag:dv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:vv,meshnormal_vert:xv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:Sv,meshtoon_vert:wv,meshtoon_frag:Tv,points_vert:Av,points_frag:Ev,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Iv,sprite_frag:Pv},Zr=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ui});r.uniforms.tEquirect.value=e;let o=new Vt(s,r),a=e.minFilter;return e.minFilter===Bn&&(e.minFilter=Ne),new ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ml=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Vt(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(i,t,e){return new Zr(i,{minFilter:Bn,generateMipmaps:t,type:Sn,colorSpace:Si,depthBuffer:e})}function Xs(i,t,e){return new me({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:cn,blending:ui,depthTest:!1,depthWrite:!1})}function Jf(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lv=256,jf=256,Dv=512,Dh=class{constructor(t){this._cubeMapGenerator=new Ml(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(qr(6/r),16),Lv),a=Math.min(2*o,jf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bl(o,!1,!1),n.texture.minFilter=Ne);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qr(s),jf),Dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nv(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Jn={basic:{uniforms:sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:sn([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:sn([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:sn([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:sn([Rt.lights,Rt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Jn.physical={uniforms:sn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var _l={r:0,b:0,g:0},Uv=new ve,xd=new Jt;xd.set(-1,0,0,0,1,0,0,0,1);function Fv(i,t,e,n,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===fi||x===Ni||x===ns||x===Br)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,x=p.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new Dh(i)),x.renderTarget=d.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(b){let S=!1,x=v(b);x===null?y(o,a):x&&x.isColor&&(y(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Vt(new mn(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:rs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=he.getTransfer(x.colorSpace)!==_e,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Vt(new Ye(2,2),new me({name:"BackgroundMaterial",uniforms:rs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,S){b.getRGB(_l,Eh(i)),e.buffers.color.setClear(_l.r,_l.g,_l.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,y(o,a)},render:g,addToRenderList:_,dispose:M}}function Ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,N,P,U,z){let k=!1,L=f(C,U,P,N);r!==L&&(r=L,c(r.object)),k=p(C,U,P,z),k&&d(C,U,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(C,N,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,N,P,U){let z=U.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let L=C.isInstancedMesh===!0?C.id:0,q=k[L];q===void 0&&(q={},k[L]=q);let W=q[P.id];W===void 0&&(W={},q[P.id]=W);let j=W[z];return j===void 0&&(j=u(l()),W[z]=j),j}function u(C){let N=[],P=[],U=[];for(let z=0;z<e;z++)N[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:U,object:C,attributes:{},index:null}}function p(C,N,P,U){let z=r.attributes,k=N.attributes,L=0,q=P.getAttributes();for(let W in q)if(q[W].location>=0){let it=z[W],St=k[W];if(St===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),it===void 0||it.attribute!==St||St&&it.data!==St.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function d(C,N,P,U){let z={},k=N.attributes,L=0,q=P.getAttributes();for(let W in q)if(q[W].location>=0){let it=k[W];it===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(it=C.instanceColor));let St={};St.attribute=it,it&&it.data&&(St.data=it.data),z[W]=St,L++}r.attributes=z,r.attributesNum=L,r.index=U}function v(){let C=r.newAttributes;for(let N=0,P=C.length;N<P;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),z[C]!==N&&(i.vertexAttribDivisor(C,N),z[C]=N)}function _(){let C=r.newAttributes,N=r.enabledAttributes;for(let P=0,U=N.length;P<U;P++)N[P]!==C[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function y(C,N,P,U,z,k,L){L===!0?i.vertexAttribIPointer(C,N,P,z,k):i.vertexAttribPointer(C,N,P,U,z,k)}function M(C,N,P,U){v();let z=U.attributes,k=P.getAttributes(),L=N.defaultAttributeValues;for(let q in k){let W=k[q];if(W.location>=0){let j=z[q];if(j===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let it=j.normalized,St=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let $=zt.buffer,ut=zt.type,ft=zt.bytesPerElement,kt=ut===i.INT||ut===i.UNSIGNED_INT||j.gpuType===Na;if(j.isInterleavedBufferAttribute){let ct=j.data,Nt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ae=j.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot,ct.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)m(W.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ot=0;Ot<W.locationSize;Ot++)y(W.location+Ot,St/W.locationSize,ut,it,Nt*ft,(ae+St/W.locationSize*Ot)*ft,kt)}else{if(j.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ct=0;ct<W.locationSize;ct++)y(W.location+ct,St/W.locationSize,ut,it,St*ft,St/W.locationSize*ct*ft,kt)}}else if(L!==void 0){let it=L[q];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}_()}function b(){R();for(let C in n){let N=n[C];for(let P in N){let U=N[P];for(let z in U){let k=U[z];for(let L in k)h(k[L].object),delete k[L];delete U[z]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let P in N){let U=N[P];for(let z in U){let k=U[z];for(let L in k)h(k[L].object),delete k[L];delete U[z]}}delete n[C.id]}function x(C){for(let N in n){let P=n[N];for(let U in P){let z=P[U];if(z[C.id]===void 0)continue;let k=z[C.id];for(let L in k)h(k[L].object),delete k[L];delete z[C.id]}}}function w(C){for(let N in n){let P=n[N],U=C.isInstancedMesh===!0?C.id:0,z=P[U];if(z!==void 0){for(let k in z){let L=z[k];for(let q in L)h(L[q].object),delete L[q];delete z[k]}delete P[U],Object.keys(P).length===0&&delete n[N]}}}function R(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Bv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Ke&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:S}}function zv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new nn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;l.value=M,M=h(d,u,y,p);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,d){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=p;y!==v;++y,M+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Qf=256,Gv=3,Vv=20,_d=256,yd=16,Hv=3,Wv=new F,Xv=new Et,Ws=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ml(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Wv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Xv));let m=new ks(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,qr(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Ni?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bl(t,!1,!1),n=Math.log2(t)-Gv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qv(),this._integrationMaterial=Yv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Hv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(_d*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qv(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function Yv(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function $v(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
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
	`)}function Zv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ns||p===Br)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let v=new Zr(d.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===ns||p===Br,v=p===fi||p===Ni;if(d||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ws(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ws(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===ns?u.mapping=fi:p===Br&&(u.mapping=Ni),u}function l(u){let p=0,d=6;for(let v=0;v<d;v++)u[v]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hn("WebGLRenderer: "+n+" extension not supported."),s}}}function Kv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,y=m.count>=65535?xr:vr,M=new y(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,R=0;w<_;w+=3){let E=x[w+0],C=x[w+1],N=x[w+2];b[R++]=E,b[R++]=C,b[R++]=C,b[R++]=N,b[R++]=N,b[R++]=E}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let R=x+0,E=x+1,C=x+2;b[w++]=R,b[w++]=E,b[w++]=E,b[w++]=C,b[w++]=C,b[w++]=R}}M.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,M)}function u(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function jv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*f),x=new pr(S,M,b,f);x.type=Ke,x.needsUpdate=!0;let w=y*4;for(let E=0;E<f;E++){let C=m[E],N=g[E],P=_[E],U=M*b*4*E;for(let z=0;z<C.count;z++){let k=z*w;p===!0&&(s.fromBufferAttribute(C,z),S[U+k+0]=s.x,S[U+k+1]=s.y,S[U+k+2]=s.z,S[U+k+3]=0),d===!0&&(s.fromBufferAttribute(N,z),S[U+k+4]=s.x,S[U+k+5]=s.y,S[U+k+6]=s.z,S[U+k+7]=0),v===!0&&(s.fromBufferAttribute(P,z),S[U+k+8]=s.x,S[U+k+9]=s.y,S[U+k+10]=s.z,S[U+k+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new at(M,b)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ex(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var nx={[rh]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function ix(i,t,e,n,s,r){let o=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let f=new Os({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vt(h,f),p=new ji(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,_=null,y=[],M=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<y.length;w++){let R=y[w];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=o.width,w=o.height;y.length>0&&a===null&&(a=new an(x,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new an(x,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new On(x,w),r===!0&&(c.format=$n,c.type=is)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<y.length;E++){let C=y[E];C.setSize&&C.setSize(x,w),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Yn&&y.length===0)return!1;if(_=x,x!==null){let w=x.width,R=x.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let R=o,E=a;for(let C=0;C<y.length;C++){let N=y[C];N.enabled!==!1&&(N.render(S,E,R,w),N.needsSwap!==!1&&(R=E,E=E===a?l:a))}if(d!==S.outputColorSpace||v!==S.toneMapping){d=S.outputColorSpace,v=S.toneMapping,f.defines={},he.getTransfer(d)===_e&&(f.defines.SRGB_TRANSFER="");let C=nx[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(u,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Md=new on,bd=new On(1,1),Sd=new yr(1),wd=new pr,Td=new ha,Ad=new _r,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wl(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),We(e,n)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),We(e,n)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),We(e,n)}}function ux(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Tl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(bd):r=Md,e.setTexture2D(t||r,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Td,s)}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(Sd):r=Ad,e.setTextureCube(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(i,t){i.uniform1fv(this.addr,t)}function Tx(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ax(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ex(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Rx(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cx(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ix(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Px(i,t){i.uniform1iv(this.addr,t)}function Lx(i,t){i.uniform2iv(this.addr,t)}function Dx(i,t){i.uniform3iv(this.addr,t)}function Nx(i,t){i.uniform4iv(this.addr,t)}function Ux(i,t){i.uniform1uiv(this.addr,t)}function Fx(i,t){i.uniform2uiv(this.addr,t)}function Ox(i,t){i.uniform3uiv(this.addr,t)}function Bx(i,t){i.uniform4uiv(this.addr,t)}function kx(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Tl(bd):o=Md;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Td,r[o])}function Gx(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Tl(Sd):o=Ad;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Vx(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function Hx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Ex;case 35674:return Rx;case 35675:return Cx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function Wx(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(e,c===void 0?new Nh(a,i,t):new Uh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fh(a),rd(e,f)),e=f}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xx=37297,qx=0;function Yx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ad=new Jt;function $x(i){he._getMatrix(ad,he.workingColorSpace,i);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case fr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yx(i.getShaderSource(t),a)}else return r}function Zx(i,t){let e=$x(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jx={[rh]:"Linear",[oh]:"Reinhard",[ah]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function Kx(i,t){let e=Jx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new F;function jx(){he.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function t1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $r(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(n1,i1)}function i1(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(s1,r1)}function r1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var o1={[ts]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function a1(i){return o1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l1={[Ni]:"ENVMAP_MODE_REFRACTION"};function c1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[sh]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function u1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h1[i.combine]||"ENVMAP_BLENDING_NONE"}function f1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c1(e),f=u1(e),u=Qx(e),p=t1(r),d=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($r).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($r).join(`
`),m.length>0&&(m+=`
`)):(v=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=Oh(o),o=cd(o,e),o=hd(o,e),a=Oh(a),a=cd(a,e),a=hd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,y=g+m+a,M=od(s,s.VERTEX_SHADER,_),b=od(s,s.FRAGMENT_SHADER,y);s.attachShader(d,M),s.attachShader(d,b),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(b)||"",U=C.trim(),z=N.trim(),k=P.trim(),L=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,M,b);else{let W=ld(s,M,"vertex"),j=ld(s,b,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+W+`
`+j)}else U!==""?Xt("WebGLProgram: Program Info Log:",U):(z===""||k==="")&&(q=!1);q&&(E.diagnostics={runnable:L,programLog:U,vertexShader:{log:z,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(b),x=new Hs(s,d),w=e1(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(d,Xx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=b,this}var d1=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function p1(i){return i===Ui||i===Hr||i===Wr}function m1(i,t,e,n,s,r){let o=new mr,a=new Bh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,w,R,E,C,N){let P=E.fog,U=C.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||z,k),q=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=j!==void 0?j.length:0,St=0;U.morphAttributes.position!==void 0&&(St=1),U.morphAttributes.normal!==void 0&&(St=2),U.morphAttributes.color!==void 0&&(St=3);let zt,$,ut,ft;if(q){let At=Jn[q];zt=At.vertexShader,$=At.fragmentShader}else{zt=x.vertexShader,$=x.fragmentShader;let At=a.getVertexShaderStage(x),ee=a.getFragmentShaderStage(x);a.update(x,At,ee),ut=At.id,ft=ee.id}let kt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Nt=C.isInstancedMesh===!0,ae=C.isBatchedMesh===!0,Ot=!!x.map,Qt=!!x.matcap,fe=!!L,et=fe&&L.isPMREMTexture===!0,vt=!!x.aoMap,dt=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,jt=!!x.displacementMap,Bt=!!x.emissiveMap,se=!!x.metalnessMap,le=!!x.roughnessMap,pe=x.anisotropy>0,B=x.clearcoat>0,Oe=x.diffuseRoughness>0,re=x.dispersion>0,Me=x.retroreflectivity>0,mt=x.iridescence>0,Ue=x.sheen>0,Ht=x.transmission>0,Zt=pe&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,st=Oe&&!!x.diffuseRoughnessMap,tt=mt&&!!x.iridescenceMap,gt=mt&&!!x.iridescenceThicknessMap,_t=Ue&&!!x.sheenColorMap,J=Ue&&!!x.sheenRoughnessMap,K=!!x.specularMap,xt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,D=Ht&&!!x.transmissionMap,Z=Ht&&!!x.thicknessMap,rt=!!x.gradientMap,ht=!!x.alphaMap,wt=x.alphaTest>0,Tt=!!x.alphaHash,qt=!!x.extensions,ot=Yn;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let te=et?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ft={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:$,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ae,batchingColor:ae&&C._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&C.instanceColor!==null,instancingMorph:Nt&&C.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:Qt,envMap:fe,envMapMode:fe&&L.mapping,envMapPMREM:et,envMapMaxLod:et?te.length-1:null,envMapSize:et?te[0].width:null,aoMap:vt,lightMap:dt,bumpMap:It,normalMap:bt,displacementMap:jt,emissiveMap:Bt,normalMapObjectSpace:bt&&x.normalMapType===Rf,normalMapTangentSpace:bt&&x.normalMapType===vl,packedNormalMap:bt&&x.normalMapType===vl&&p1(x.normalMap.format),metalnessMap:se,roughnessMap:le,anisotropy:pe,anisotropyMap:Zt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Oe,diffuseRoughnessMap:st,dispersion:re,retroreflection:Me,iridescence:mt,iridescenceMap:tt,iridescenceThicknessMap:gt,sheen:Ue,sheenColorMap:_t,sheenRoughnessMap:J,specularMap:K,specularColorMap:xt,specularIntensityMap:Pt,transmission:Ht,transmissionMap:D,thicknessMap:Z,gradientMap:rt,opaque:x.transparent===!1&&x.blending===Gs&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:wt,alphaHash:Tt,combine:x.combine,mapUv:Ot&&p(x.map.channel),aoMapUv:vt&&p(x.aoMap.channel),lightMapUv:dt&&p(x.lightMap.channel),bumpMapUv:It&&p(x.bumpMap.channel),normalMapUv:bt&&p(x.normalMap.channel),displacementMapUv:jt&&p(x.displacementMap.channel),emissiveMapUv:Bt&&p(x.emissiveMap.channel),metalnessMapUv:se&&p(x.metalnessMap.channel),roughnessMapUv:le&&p(x.roughnessMap.channel),anisotropyMapUv:Zt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:xt&&p(x.specularColorMap.channel),specularIntensityMapUv:Pt&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:ht&&p(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(bt||pe),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ot||ht),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=u[x.type],R;if(w){let E=Jn[w];R=Yf.clone(E.uniforms)}else R=x.uniforms;return R}function y(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new f1(i,w,x,s),c.push(R),h.set(w,R)),R}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:S}}function g1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,v,m,g){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=d,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,p,d,v,m,g,_){_.reversedDepth===!0&&(m=-m);let y=a(u,p,d,v,m,g);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):e.push(y)}function c(u,p,d,v,m,g){let _=a(u,p,d,v,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||v1),n.length>1&&n.sort(p||dd),s.length>1&&s.sort(p||dd)}function f(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function x1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Et};break;case"SpotLight":e={position:new F,direction:new F,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M1=0;function b1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S1(i){let t=new _1,e=y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ve,o=new ve;function a(c){let h=0,f=0,u=0,p=0,d=0,v=0,m=0,g=0,_=0,y=0,M=0,b=0,S=0,x=0,w=0,R=0;c.sort(b1);for(let C=0,N=c.length;C<N;C++){let P=c[C],U=P.color,z=P.intensity,k=P.distance,L=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?L=P.shadow.map.texture:L=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*z,f+=U.g*z,u+=U.b*z;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[d]=j,n.sunShadowMap[d]=L;let it=W.getViewportCount();for(let St=0;St<it;St++)n.sunShadowMatrix[v+St]=W.getMatrix(St),n.sunShadowCascade[v+St]=W._cascadeData[St];v+=it,d++}n.sun[p]=q,p++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(U).multiplyScalar(z),q.distance=k,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;let W=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=L,x++}_++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(U).multiplyScalar(z),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=q,y++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(z),q.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[M]=q,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==d||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=d,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=w,n.version=M1++)}function l(c,h){let f=0,u=0,p=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(M.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function md(i){let t=new S1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new md(i),t.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
}`,E1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],R1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],gd=new ve,Yr=new F,Lh=new F;function C1(i,t,e){let n=new Ei,s=new at,r=new at,o=new ye,a=new ya,l=new Ma,c={},h=e.maxTextureSize,f={[Di]:cn,[cn]:Di,[we]:we},u=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new ze;d.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===rf&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ui),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=S.length;U<z;U++){let k=S[U],L=k.shadow;if(L===void 0){Xt("WebGLShadowMap:",k,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let q=L.getFrameExtents();s.multiply(q),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,L.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=W,L.map===null||P===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===zs){if(k.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new an(s.x,s.y,{format:Ui,type:Sn,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),L.map.texture.name=k.name+".shadowMap",L.map.depthTexture=new On(s.x,s.y,Ke),L.map.depthTexture.name=k.name+".shadowMapDepth",L.map.depthTexture.format=Wn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ce,L.map.depthTexture.magFilter=Ce}else k.isPointLight?(L.map=new Zr(s.x),L.map.depthTexture=new yr(s.x,bn)):(L.map=new an(s.x,s.y),L.map.depthTexture=new On(s.x,s.y,bn)),L.map.depthTexture.name=k.name+".shadowMap",L.map.depthTexture.format=Wn,this.type===ts?(L.map.depthTexture.compareFunction=W?Mh:yh,L.map.depthTexture.minFilter=Ne,L.map.depthTexture.magFilter=Ne):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ce,L.map.depthTexture.magFilter=Ce);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let j=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();k.isPointLight!==!0&&L.updateMatrices(k,w);let it=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:w.layers;for(let St=0;St<j;St++){let zt=L.getCamera(St);if(k.isPointLight){let $=L.camera,ut=L.matrix,ft=k.distance||$.far;ft!==$.far&&($.far=ft,$.updateProjectionMatrix()),Yr.setFromMatrixPosition(k.matrixWorld),$.position.copy(Yr),Lh.copy($.position),Lh.add(E1[St]),$.up.copy(R1[St]),$.lookAt(Lh),$.updateMatrixWorld(),ut.makeTranslation(-Yr.x,-Yr.y,-Yr.z),gd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L._frustum.setFromProjectionMatrix(gd,$.coordinateSystem,$.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,St),i.clear();else{St===0&&(i.setRenderTarget(L.map),i.clear());let $=L.getViewport(St);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}n=L.getFrustum(St),M(x,w,zt,k,it,this.type)}L.isPointLightShadow!==!0&&this.type===zs&&_(L,w),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,C)};function _(S,x){let w=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new an(s.x,s.y,{format:Ui,type:Sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,p,v,null)}function y(S,x,w,R){let E=null,C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,P=x.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let z=U[P];z===void 0&&(z=E.clone(),U[P]=z,x.addEventListener("dispose",b)),E=z}if(E.visible=x.visible,E.wireframe=x.wireframe,R===zs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=w}return E}function M(S,x,w,R,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===zs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let U=t.update(S),z=S.material;if(Array.isArray(z)){let k=U.groups;for(let L=0,q=k.length;L<q;L++){let W=k[L],j=z[W.materialIndex];if(j&&j.visible){let it=y(S,j,R,C);S.onBeforeShadow(i,S,x,w,U,it,W),i.renderBufferDirect(w,null,U,it,S,W),S.onAfterShadow(i,S,x,w,U,it,W)}}}else if(z.visible){let k=y(S,z,R,C);S.onBeforeShadow(i,S,x,w,U,k,null),i.renderBufferDirect(w,null,U,k,S,null),S.onAfterShadow(i,S,x,w,U,k,null)}}let P=S.children;for(let U=0,z=P.length;U<z;U++)M(P[U],x,w,R,E,C)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let R=c[w],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function I1(i,t){function e(){let D=!1,Z=new ye,rt=null,ht=new ye(0,0,0,0);return{setMask:function(wt){rt!==wt&&!D&&(i.colorMask(wt,wt,wt,wt),rt=wt)},setLocked:function(wt){D=wt},setClear:function(wt,Tt,qt,ot,te){te===!0&&(wt*=ot,Tt*=ot,qt*=ot),Z.set(wt,Tt,qt,ot),ht.equals(Z)===!1&&(i.clearColor(wt,Tt,qt,ot),ht.copy(Z))},reset:function(){D=!1,rt=null,ht.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,rt=null,ht=null,wt=null;return{setReversed:function(Tt){if(Z!==Tt){let qt=t.get("EXT_clip_control");Tt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Z=Tt;let ot=wt;wt=null,this.setClear(ot)}},getReversed:function(){return Z},setTest:function(Tt){Tt?ct(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Tt){rt!==Tt&&!D&&(i.depthMask(Tt),rt=Tt)},setFunc:function(Tt){if(Z&&(Tt=kf[Tt]),ht!==Tt){switch(Tt){case jo:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Tt}},setLocked:function(Tt){D=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,Z&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){D=!1,rt=null,ht=null,wt=null,Z=!1}}}function s(){let D=!1,Z=null,rt=null,ht=null,wt=null,Tt=null,qt=null,ot=null,te=null;return{setTest:function(Ft){D||(Ft?ct(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!D&&(i.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,At,ee){(rt!==Ft||ht!==At||wt!==ee)&&(i.stencilFunc(Ft,At,ee),rt=Ft,ht=At,wt=ee)},setOp:function(Ft,At,ee){(Tt!==Ft||qt!==At||ot!==ee)&&(i.stencilOp(Ft,At,ee),Tt=Ft,qt=At,ot=ee)},setLocked:function(Ft){D=Ft},setClear:function(Ft){te!==Ft&&(i.clearStencil(Ft),te=Ft)},reset:function(){D=!1,Z=null,rt=null,ht=null,wt=null,Tt=null,qt=null,ot=null,te=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,y=null,M=null,b=null,S=null,x=null,w=new Et(0,0,0),R=0,E=!1,C=null,N=null,P=null,U=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),L=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),L=q>=2);let j=null,it={},St=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),$=new ye().fromArray(St),ut=new ye().fromArray(zt);function ft(D,Z,rt,ht){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(D,Tt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<rt;qt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Z+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let kt={};kt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Is),bt(!1),jt(Qc),ct(i.CULL_FACE),dt(ui);function ct(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Nt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ae(D,Z){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[D]===Z?!1:(i.bindFramebuffer(D,Z),u[D]=Z,!0)}function Ot(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Qt(D,Z){let rt=d,ht=!1;if(D){rt=p.get(Z),rt===void 0&&(rt=[],p.set(Z,rt));let wt=D.textures;if(rt.length!==wt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,qt=wt.length;Tt<qt;Tt++)rt[Tt]=i.COLOR_ATTACHMENT0+Tt;rt.length=wt.length,ht=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(rt)}function fe(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let et={[es]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};et[cf]=i.MIN,et[hf]=i.MAX;let vt={[uf]:i.ZERO,[ff]:i.ONE,[df]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(D,Z,rt,ht,wt,Tt,qt,ot,te,Ft){if(D===ui){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),D!==of){if(D!==g||Ft!==E){if((_!==es||b!==es)&&(i.blendEquation(i.FUNC_ADD),_=es,b=es),Ft)switch(D){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,w.set(0,0,0),R=0,g=D,E=Ft}return}wt=wt||Z,Tt=Tt||rt,qt=qt||ht,(Z!==_||wt!==b)&&(i.blendEquationSeparate(et[Z],et[wt]),_=Z,b=wt),(rt!==y||ht!==M||Tt!==S||qt!==x)&&(i.blendFuncSeparate(vt[rt],vt[ht],vt[Tt],vt[qt]),y=rt,M=ht,S=Tt,x=qt),(ot.equals(w)===!1||te!==R)&&(i.blendColor(ot.r,ot.g,ot.b,te),w.copy(ot),R=te),g=D,E=!1}function It(D,Z){D.side===we?Nt(i.CULL_FACE):ct(i.CULL_FACE);let rt=D.side===cn;Z&&(rt=!rt),bt(rt),D.blending===Gs&&D.transparent===!1?dt(ui):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;a.setTest(ht),ht&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function jt(D){D!==nf?(ct(i.CULL_FACE),D!==N&&(D===Qc?i.cullFace(i.BACK):D===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),N=D}function Bt(D){D!==P&&(L&&i.lineWidth(D),P=D)}function se(D,Z,rt){D?(ct(i.POLYGON_OFFSET_FILL),(U!==Z||z!==rt)&&(U=Z,z=rt,o.getReversed()&&(Z=-Z,rt=-rt),i.polygonOffset(Z,rt))):Nt(i.POLYGON_OFFSET_FILL)}function le(D){D?ct(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function pe(D){D===void 0&&(D=i.TEXTURE0+k-1),j!==D&&(i.activeTexture(D),j=D)}function B(D,Z,rt){rt===void 0&&(j===null?rt=i.TEXTURE0+k-1:rt=j);let ht=it[rt];ht===void 0&&(ht={type:void 0,texture:void 0},it[rt]=ht),(ht.type!==D||ht.texture!==Z)&&(j!==rt&&(i.activeTexture(rt),j=rt),i.bindTexture(D,Z||kt[D]),ht.type=D,ht.texture=Z)}function Oe(){let D=it[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function mt(){try{i.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function st(){try{i.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function tt(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function gt(D,Z){f[D]!==Z&&(i.pixelStorei(D,Z),f[D]=Z)}function _t(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function J(D){ut.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ut.copy(D))}function K(D,Z){let rt=c.get(Z);rt===void 0&&(rt=new WeakMap,c.set(Z,rt));let ht=rt.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,ht,ht),rt.set(D,ht))}function xt(D,Z,rt){let wt=c.get(Z).get(D);l[wt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,rt),l[wt]=rt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,it={},u={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,y=null,M=null,b=null,S=null,x=null,w=new Et(0,0,0),R=0,E=!1,C=null,N=null,P=null,U=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Nt,bindFramebuffer:ae,getBoundFramebuffer:Ot,drawBuffers:Qt,useProgram:fe,setBlending:dt,setMaterial:It,setFlipSided:bt,setCullFace:jt,setLineWidth:Bt,setPolygonOffset:se,setScissorTest:le,activeTexture:pe,bindTexture:B,unbindTexture:Oe,compressedTexImage2D:re,compressedTexImage3D:Me,texImage2D:G,texImage3D:st,pixelStorei:gt,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:T,texSubImage2D:mt,texSubImage3D:Ue,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Zt,scissor:_t,viewport:J,reset:Pt}}function P1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,v=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):dr("canvas")}function _(I,T,G){let st=1,tt=Zt(I);if((tt.width>G||tt.height>G)&&(st=G/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let gt=Math.floor(st*tt.width),_t=Math.floor(st*tt.height);u===void 0&&(u=g(gt,_t));let J=T?g(gt,_t):u;return J.width=gt,J.height=_t,J.getContext("2d").drawImage(I,0,0,gt,_t),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+gt+"x"+_t+")."),J}else return"data"in I&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function y(I){return I.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,G,st,tt,gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;st&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&_t&&(J=_t.R16_EXT),G===i.SHORT&&_t&&(J=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),T===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&_t&&(J=_t.RG16_EXT),G===i.SHORT&&_t&&(J=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&_t&&(J=_t.RGB16_EXT),G===i.SHORT&&_t&&(J=_t.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=gt?fr:he.getTransfer(tt);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===_e?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_t&&(J=_t.RGBA16_EXT),G===i.SHORT&&_t&&(J=_t.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(I,T){let G;return I?T===null||T===bn||T===is?G=i.DEPTH24_STENCIL8:T===Ke?G=i.DEPTH32F_STENCIL8:T===Vs&&(G=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bn||T===is?G=i.DEPTH_COMPONENT24:T===Ke?G=i.DEPTH_COMPONENT32F:T===Vs&&(G=i.DEPTH_COMPONENT16),G}function w(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ce&&I.minFilter!==Ne?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,d.add(T),v.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(d.delete(T),v.unregister(T))}function C(I){P(I.target)}function N(I){U(I.target)}function P(I){I.removeEventListener("dispose",C),E(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function U(I){I.removeEventListener("dispose",N),E(I),q(I)}function z(){for(let I of d){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):P(T))}d.clear(),f.clear()}function k(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,st=p.get(G);if(st){let tt=st[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&L(I),Object.keys(st).length===0&&p.delete(G)}n.remove(I)}function L(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,st=p.get(G);delete st[T.__cacheKey],o.memory.textures--}function q(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&P(G),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let gt=0;gt<T.__webglFramebuffer[tt].length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[tt][gt]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=I.textures;for(let tt=0,gt=st.length;tt<gt;tt++){let _t=n.get(st[tt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(st[tt])}n.remove(I)}let W=0;function j(){W=0}function it(){return W}function St(I){W=I}function zt(){let I=W;return I>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function $(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ut(I,T){let G=n.get(I);if(I.isVideoTexture&&Ue(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let st=I.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function ft(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){dt(G,I,T);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function kt(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){dt(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function ct(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){It(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Nt={[ra]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},ae={[Ce]:i.NEAREST,[Da]:i.NEAREST_MIPMAP_NEAREST,[dh]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[Af]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Ot={[If]:i.NEVER,[bh]:i.ALWAYS,[Pf]:i.LESS,[yh]:i.LEQUAL,[Lf]:i.EQUAL,[Mh]:i.GEQUAL,[Df]:i.GREATER,[Nf]:i.NOTEQUAL};function Qt(I,T){let G=T.magFilter,st=T.minFilter;if(T.type===Ke&&T.format!==Wn&&T.format!==$n&&t.has("OES_texture_float_linear")===!1&&((G!==Ce||st!==Ce&&st!==Da)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ce,st=st!==Ce&&st!==Ne&&T.mipmaps.length>0?Da:Ce),i.texParameteri(I,i.TEXTURE_WRAP_S,Nt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Nt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Nt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[st]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ce||T.minFilter!==dh&&T.minFilter!==Bn||T.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),R(T));let st=T.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let gt=$(T);if(gt!==I.__cacheKey){tt[gt]===void 0&&(tt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[gt].usedTimes++;let _t=tt[I.__cacheKey];_t!==void 0&&(tt[I.__cacheKey].usedTimes--,_t.usedTimes===0&&L(T)),I.__cacheKey=gt,I.__webglTexture=tt[gt].texture}return G}function et(I,T,G){return Math.floor(Math.floor(I/G)/T)}function vt(I,T,G,st){let gt=I.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,st,T.data);else{gt.sort((Pt,D)=>Pt.start-D.start);let _t=0;for(let Pt=1;Pt<gt.length;Pt++){let D=gt[_t],Z=gt[Pt],rt=D.start+D.count,ht=et(Z.start,T.width,4),wt=et(D.start,T.width,4);Z.start<=rt+1&&ht===wt&&et(Z.start+Z.count-1,T.width,4)===ht?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++_t,gt[_t]=Z)}gt.length=_t+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,D=gt.length;Pt<D;Pt++){let Z=gt[Pt],rt=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),wt=rt%T.width,Tt=Math.floor(rt/T.width),qt=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Tt,qt,ot,G,st,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function dt(I,T,G){let st=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=i.TEXTURE_3D);let tt=fe(I,T),gt=T.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+G);let _t=n.get(gt);if(gt.version!==_t.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=he.getPrimaries(he.workingColorSpace),te=T.colorSpace===di?null:he.getPrimaries(T.colorSpace),Ft=T.colorSpace===di||ot===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=_(T.image,!1,s.maxTextureSize);K=Ht(T,K);let xt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),D=S(T.internalFormat,xt,Pt,T.normalized,T.colorSpace,T.isVideoTexture);Qt(st,T);let Z,rt=T.mipmaps,ht=T.isVideoTexture!==!0,wt=_t.__version===void 0||tt===!0,Tt=gt.dataReady,qt=w(T,K);if(T.isDepthTexture)D=x(T.format===$n,T.type),wt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,xt,Pt,null));else if(T.isDataTexture)if(rt.length>0){ht&&wt&&e.texStorage2D(i.TEXTURE_2D,qt,D,rt[0].width,rt[0].height);for(let ot=0,te=rt.length;ot<te;ot++)Z=rt[ot],ht?Tt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,xt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,ot,D,Z.width,Z.height,0,xt,Pt,Z.data);T.generateMipmaps=!1}else ht?(wt&&e.texStorage2D(i.TEXTURE_2D,qt,D,K.width,K.height),Tt&&vt(T,K,xt,Pt)):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,xt,Pt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,D,rt[0].width,rt[0].height,K.depth);for(let ot=0,te=rt.length;ot<te;ot++)if(Z=rt[ot],T.format!==un)if(xt!==null)if(ht){if(Tt)if(T.layerUpdates.size>0){let Ft=Ih(Z.width,Z.height,T.format,T.type);for(let At of T.layerUpdates){let ee=Z.data.subarray(At*Ft/Z.data.BYTES_PER_ELEMENT,(At+1)*Ft/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,At,Z.width,Z.height,1,xt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,K.depth,xt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,D,Z.width,Z.height,K.depth,0,Z.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,K.depth,xt,Pt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,D,Z.width,Z.height,K.depth,0,xt,Pt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&wt&&e.texStorage2D(i.TEXTURE_2D,qt,D,rt[0].width,rt[0].height);for(let ot=0,te=rt.length;ot<te;ot++)Z=rt[ot],T.format!==un?xt!==null?ht?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,xt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,D,Z.width,Z.height,0,Z.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Tt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,xt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,ot,D,Z.width,Z.height,0,xt,Pt,Z.data)}else if(T.isDataArrayTexture)if(ht){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,D,K.width,K.height,K.depth),Tt)if(T.layerUpdates.size>0){let ot=Ih(K.width,K.height,T.format,T.type);for(let te of T.layerUpdates){let Ft=K.data.subarray(te*ot/K.data.BYTES_PER_ELEMENT,(te+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,K.width,K.height,1,xt,Pt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,xt,Pt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,xt,Pt,K.data);else if(T.isData3DTexture)ht?(wt&&e.texStorage3D(i.TEXTURE_3D,qt,D,K.width,K.height,K.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,xt,Pt,K.data)):e.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,xt,Pt,K.data);else if(T.isFramebufferTexture){if(wt)if(ht)e.texStorage2D(i.TEXTURE_2D,qt,D,K.width,K.height);else{let ot=K.width,te=K.height;for(let Ft=0;Ft<qt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,D,ot,te,0,xt,Pt,null),ot>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ot){ot.appendChild(K),f.add(T),ot.onpaint=ee=>{let Be=ee.changedElements;for(let Pn of f)Be.includes(Pn.image)&&(Pn.needsUpdate=!0)},ot.requestPaint();return}let te;try{te=ot.getElementImageDefaultSize(K)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ot.requestPaint();return}let Ft=Math.ceil(te.width),At=Math.ceil(te.height);if(Ft===0||At===0)return;(wt||I.__width!==Ft||I.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,At,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ft,I.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ft,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&wt){let ot=Zt(rt[0]);e.texStorage2D(i.TEXTURE_2D,qt,D,ot.width,ot.height)}for(let ot=0,te=rt.length;ot<te;ot++)Z=rt[ot],ht?Tt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,xt,Pt,Z):e.texImage2D(i.TEXTURE_2D,ot,D,xt,Pt,Z);T.generateMipmaps=!1}else if(ht){if(wt){let ot=Zt(K);e.texStorage2D(i.TEXTURE_2D,qt,D,ot.width,ot.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Pt,K)}else e.texImage2D(i.TEXTURE_2D,0,D,xt,Pt,K);y(T)&&T.mipmapsAutoUpdate===!0&&M(st),_t.__version=gt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function It(I,T,G){if(T.image.length!==6)return;let st=fe(I,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let gt=n.get(tt);if(tt.version!==gt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let _t=he.getPrimaries(he.workingColorSpace),J=T.colorSpace===di?null:he.getPrimaries(T.colorSpace),K=T.colorSpace===di||_t===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let At=0;At<6;At++)!xt&&!Pt?D[At]=_(T.image[At],!0,s.maxCubemapSize):D[At]=Pt?T.image[At].image:T.image[At],D[At]=Ht(T,D[At]);let Z=D[0],rt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),wt=S(T.internalFormat,rt,ht,T.normalized,T.colorSpace),Tt=T.isVideoTexture!==!0,qt=gt.__version===void 0||st===!0,ot=tt.dataReady,te=w(T,Z);Qt(i.TEXTURE_CUBE_MAP,T);let Ft;if(T.isDepthTexture){if(wt=x(T.format===$n,T.type),qt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Z.width,Z.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,Z.width,Z.height,0,rt,ht,null)}else if(xt){Tt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,wt,Z.width,Z.height);for(let At=0;At<6;At++){Ft=D[At].mipmaps;for(let ee=0;ee<Ft.length;ee++){let Be=Ft[ee];T.format!==un?rt!==null?Tt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,0,0,Be.width,Be.height,rt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,wt,Be.width,Be.height,0,Be.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,0,0,Be.width,Be.height,rt,ht,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,wt,Be.width,Be.height,0,rt,ht,Be.data)}}}else{if(Ft=T.mipmaps,Tt&&qt){Ft.length>0&&te++;let At=Zt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){Tt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,D[At].width,D[At].height,rt,ht,D[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,D[At].width,D[At].height,0,rt,ht,D[At].data);for(let ee=0;ee<Ft.length;ee++){let Pn=Ft[ee].image[At].image;Tt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,0,0,Pn.width,Pn.height,rt,ht,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,wt,Pn.width,Pn.height,0,rt,ht,Pn.data)}}else{Tt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,rt,ht,D[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,rt,ht,D[At]);for(let ee=0;ee<Ft.length;ee++){let Be=Ft[ee];Tt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,0,0,rt,ht,Be.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,wt,rt,ht,Be.image[At])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function bt(I,T,G,st,tt,gt){let _t=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,_t,J,G.normalized,G.colorSpace),xt=n.get(T),Pt=n.get(G);if(Pt.__renderTarget=T,!xt.__hasExternalTextures){let D=Math.max(1,T.width>>gt),Z=Math.max(1,T.height>>gt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,gt,K,D,Z,T.depth,0,_t,J,null):e.texImage2D(tt,gt,K,D,Z,0,_t,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,Pt.__webglTexture,0,Me(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,Pt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let st=T.depthTexture,tt=st&&st.isDepthTexture?st.type:null,gt=x(T.stencilBuffer,tt),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),gt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let st=T.textures;for(let tt=0;tt<st.length;tt++){let gt=st[tt],_t=r.convert(gt.format,gt.colorSpace),J=r.convert(gt.type),K=S(gt.internalFormat,_t,J,gt.normalized,gt.colorSpace);mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),K,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(I,T,G){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(T.depthTexture);tt.__renderTarget=T;let gt=st?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),st?ct(T.depthTexture,0):ut(T.depthTexture,0);let _t=tt.__webglTexture,J=Me(T),K=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xt=T.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Wn)mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,K,_t,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xt,K,_t,0);else if(T.depthTexture.format===$n)mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,K,_t,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xt,K,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=st}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Bt(T.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],I,0):Bt(T.__webglFramebuffer,I,0);else if(G){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=i.createRenderbuffer(),jt(T.__webglDepthbuffer[st],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,gt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),jt(T.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,T,G){let st=n.get(I);T!==void 0&&bt(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&se(I)}function pe(I){let T=I.texture,G=n.get(I),st=n.get(T);I.addEventListener("dispose",N),R(I);let tt=I.textures,gt=I.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=T.version,o.memory.textures++),gt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_t)for(let J=0,K=tt.length;J<K;J++){let xt=n.get(tt[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&mt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let K=tt[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let xt=r.convert(K.format,K.colorSpace),Pt=r.convert(K.type),D=S(K.internalFormat,xt,Pt,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=Me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)bt(G.__webglFramebuffer[J][K],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else bt(G.__webglFramebuffer[J],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let J=0,K=tt.length;J<K;J++){let xt=tt[J],Pt=n.get(xt),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Pt.__webglTexture),Qt(D,xt),bt(G.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+J,D,0),y(xt)&&M(D)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Qt(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)bt(G.__webglFramebuffer[K],I,T,i.COLOR_ATTACHMENT0,J,K);else bt(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,J,0);y(T)?M(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&se(I)}function B(I){let T=I.textures;for(let G=0,st=T.length;G<st;G++){let tt=T[G];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let gt=b(I),_t=n.get(tt).__webglTexture;e.bindTexture(gt,_t),M(gt),e.unbindTexture()}}}let Oe=[];function re(I){if(I.samples>0){if(mt(I)===!1){let T=I.textures,G=I.width,st=I.height,tt=i.COLOR_BUFFER_BIT,gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),J=T.length>1;if(J)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Pt=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,tt,i.NEAREST),l===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Oe.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Pt=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ht(I,T){let G=I.colorSpace,st=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Si&&G!==di&&(he.getTransfer(G)===_e?(st!==un||tt!==gn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),T}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=it,this.setTextureUnits=St,this.setTexture2D=ut,this.setTexture2DArray=ft,this.setTexture3D=kt,this.setTextureCube=ct,this.rebindTextures=le,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=mt,this.dispose=z}function L1(i,t){function e(n,s=di){let r,o=he.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===bn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===un)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===ka)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===kr||n===zr||n===Gr||n===Vr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Va||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Hr||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$a)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===Wr||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:D1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new zh,g={},_=e.getContextAttributes(),y=null,M=null,b=[],S=[],x=new at,w=null,R=null,E=new qe;E.viewport=new ye;let C=new qe;C.viewport=new ye;let N=[E,C],P=new La,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=b[$];return ut===void 0&&(ut=new Ns,b[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=b[$];return ut===void 0&&(ut=new Ns,b[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=b[$];return ut===void 0&&(ut=new Ns,b[$]=ut),ut.getHandSpace()};function k($){let ut=S.indexOf($.inputSource);if(ut===-1)return;let ft=b[ut];ft!==void 0&&(ft.update($.inputSource,$.frame,c||o),ft.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let $=0;$<b.length;$++){let ut=S[$];ut!==null&&(S[$]=null,b[$].disconnect(ut))}U=null,z=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(y),p=null,u=null,f=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,kt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?$n:Wn,kt=_.stencil?is:bn);let Nt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new an(u.textureWidth,u.textureHeight,{format:un,type:gn,depthTexture:new On(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new an(p.framebufferWidth,p.framebufferHeight,{format:un,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let ut=0;ut<$.removed.length;ut++){let ft=$.removed[ut],kt=S.indexOf(ft);kt>=0&&(S[kt]=null,b[kt].disconnect(ft))}for(let ut=0;ut<$.added.length;ut++){let ft=$.added[ut],kt=S.indexOf(ft);if(kt===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=S.length){S.push(ft),kt=Nt;break}else if(S[Nt]===null){S[Nt]=ft,kt=Nt;break}if(kt===-1)break}let ct=b[kt];ct&&ct.connect(ft)}}function W($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,ft=$.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),P.near=C.near=E.near=ut,P.far=C.far=E.far=ft,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=$.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let kt=$.parent,ct=P.cameras;W(P,kt);for(let Nt=0;Nt<ct.length;Nt++)W(ct[Nt],kt);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),j($,P,kt)};function j($,ut,ft){ft===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(ft.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Yi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return g[$]};let it=null;function St($,ut){if(h=ut.getViewerPose(c||o),d=ut,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let kt=!1;ft.length!==P.cameras.length&&(P.cameras.length=0,kt=!0);for(let Ot=0;Ot<ft.length;Ot++){let Qt=ft[Ot],fe=null;if(p!==null)fe=p.getViewport(Qt);else{let vt=f.getViewSubImage(u,Qt);fe=vt.viewport,Ot===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let et=N[Ot];et===void 0&&(et=new qe,et.layers.enable(Ot),et.viewport=new ye,N[Ot]=et),et.matrix.fromArray(Qt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Qt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(fe.x,fe.y,fe.width,fe.height),Ot===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),kt===!0&&P.cameras.push(et)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ot=f.getDepthInformation(ft[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<ft.length;Ot++){let Qt=ft[Ot].camera;if(Qt){let fe=g[Qt];fe||(fe=new Mr,g[Qt]=fe);let et=f.getCameraImage(Qt);fe.sourceTexture=et}}}}for(let ft=0;ft<b.length;ft++){let kt=S[ft],ct=b[ft];kt!==null&&ct!==void 0&&ct.update(kt,ut,c||o)}it&&it($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),d=null}let zt=new vd;zt.setAnimationLoop(St),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},U1=new ve,Ed=new Jt;Ed.set(-1,0,0,0,1,0,0,0,1);function F1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Eh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ed),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O1(i,t,e,n){let s={},r={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(d(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let w=M[S];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)h(w[R],S,R,b);else h(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,b){if(u(_,y,M,b)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let E=x[R],C=v(E,!0);f(E,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,b){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],R=!1;for(let E=0;E<S.length;E++)p(S[E],w,E)===!0&&(R=!0);return R}return p(S,b,x)}function p(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let b=y[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function d(_){let y=_.uniforms,M=0,b=16;for(let x=0,w=y.length;x<w;x++){let R=Array.isArray(y[x])?y[x]:[y[x]];for(let E=0,C=R.length;E<C;E++){let N=R[E],P=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(y[x])||Array.isArray(N.value),z=M;for(let L=0,q=P.length;L<q;L++){let W=P[L],j=v(W,U),it=M%b,St=it%j.boundary,zt=it+St;M+=St,zt!==0&&b-zt<j.storage&&(M+=b-zt),L===0&&(z=M),M+=j.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function k1(){return Zn===null&&(Zn=new li(B1,16,16,Ui,Sn),Zn.name="DFG_LUT",Zn.minFilter=Ne,Zn.magFilter=Ne,Zn.wrapS=_n,Zn.wrapT=_n,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Sl=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([za,ka,Ba]),g=new Set([gn,bn,Vs,is,Ua,Fa]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,N=null,P=null,U=null,z=null;this._outputColorSpace=Je;let k=0,L=0,q=null,W=-1,j=null,it=new ye,St=new ye,zt=null,$=new Et(0),ut=0,ft=e.width,kt=e.height,ct=1,Nt=null,ae=null,Ot=new ye(0,0,ft,kt),Qt=new ye(0,0,ft,kt),fe=!1,et=new Ei,vt=new da,dt=!1,It=!1,bt=new ve,jt=new F,Bt=new ye,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function pe(){return q===null?ct:1}let B=n;function Oe(A,O){return e.getContext(A,O)}let re,Me,mt,Ue,Ht,Zt,I,T,G,st,tt,gt,_t,J,K,xt,Pt,D,Z,rt,ht,wt,Tt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",At,!1),B===null){let O="webgl2";if(B=Oe(O,A),B===null)throw Oe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Wt("WebGLRenderer: "+A.message),A}function qt(){re=new Jv(B),re.init(),ht=new L1(B,re),Me=new kv(B,re,t,ht),mt=new I1(B,re),Me.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),P=B.createFramebuffer(),U=B.createFramebuffer(),z=B.createFramebuffer(),Ue=new Qv(B),Ht=new g1,Zt=new P1(B,re,mt,Ht,Me,ht,Ue),I=new Zv(E),T=new j0(B),wt=new Ov(B,T),G=new Kv(B,T,Ue,wt),st=new ex(B,G,T,wt,Ue),D=new tx(B,Me,Zt),K=new zv(Ht),tt=new m1(E,I,re,Me,wt,K),gt=new F1(E,Ht),_t=new x1,J=new w1(re),Pt=new Fv(E,I,mt,st,d,l),xt=new C1(E,st,Me),Tt=new O1(B,Ue,Me,mt),Z=new Bv(B,re,Ue),rt=new jv(B,re,Ue),Ue.programs=tt.programs,E.capabilities=Me,E.extensions=re,E.properties=Ht,E.renderLists=_t,E.shadowMap=xt,E.state=mt,E.info=Ue}v!==gn&&(R=new ix(v,e.width,e.height,a,s,r));let ot=new Gh(E,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(A){A===void 0||A===ct||(ct=A,this.setSize(ft,kt,!1))},this.getSize=function(A){return A.set(ft,kt)},this.setSize=function(A,O,X=!0){if(ot.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=A,kt=O,e.width=Math.floor(A*ct),e.height=Math.floor(O*ct),X===!0&&(e.style.width=A+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ft*ct,kt*ct).floor()},this.setDrawingBufferSize=function(A,O,X){ft=A,kt=O,ct=X,e.width=Math.floor(A*X),e.height=Math.floor(O*X),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===gn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,O,X,V){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,O,X,V),mt.viewport(it.copy(Ot).multiplyScalar(pe()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,O,X,V){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,O,X,V),mt.scissor(St.copy(Qt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){mt.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Nt=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,X=!0){let V=0;if(A){let H=!1;if(q!==null){let yt=q.texture.format;H=m.has(yt)}if(H){let yt=q.texture.type,Lt=g.has(yt),Mt=Pt.getClearColor(),Ct=Pt.getClearAlpha(),Gt=Mt.r,Yt=Mt.g,ce=Mt.b;Lt?(_[0]=Gt,_[1]=Yt,_[2]=ce,_[3]=Ct,B.clearBufferuiv(B.COLOR,0,_)):(y[0]=Gt,y[1]=Yt,y[2]=ce,y[3]=Ct,B.clearBufferiv(B.COLOR,0,y))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),R!==null&&R.dispose(),Pt.dispose(),_t.dispose(),J.dispose(),Zt.dispose(),Ht.dispose(),I.dispose(),st.dispose(),G.dispose(),wt.dispose(),Tt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",uu),ot.removeEventListener("sessionend",fu),ki.stop()};function te(A){A.preventDefault(),Sh("WebGLRenderer: Context Lost."),C=!0}function Ft(){Sh("WebGLRenderer: Context Restored."),C=!1;let A=Ue.autoReset,O=xt.enabled,X=xt.autoUpdate,V=xt.needsUpdate,H=xt.type;qt(),Ue.autoReset=A,xt.enabled=O,xt.autoUpdate=X,xt.needsUpdate=V,xt.type=H}function At(A){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let O=A.target;O.removeEventListener("dispose",ee),Be(O)}function Be(A){Pn(A),Ht.remove(A)}function Pn(A){let O=Ht.get(A).programs;O!==void 0&&(O.forEach(function(X){tt.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,X,V,H,yt){O===null&&(O=se);let Lt=H.isMesh&&H.matrixWorld.determinantAffine()<0,Mt=Mp(A,O,X,V,H);mt.setMaterial(V,Lt);let Ct=X.index,Gt=1;if(V.wireframe===!0){if(Ct=G.getWireframeAttribute(X),Ct===void 0)return;Gt=2}let Yt=X.drawRange,ce=X.attributes.position,Ut=Yt.start*Gt,oe=(Yt.start+Yt.count)*Gt;yt!==null&&(Ut=Math.max(Ut,yt.start*Gt),oe=Math.min(oe,(yt.start+yt.count)*Gt)),Ct!==null?(Ut=Math.max(Ut,0),oe=Math.min(oe,Ct.count)):ce!=null&&(Ut=Math.max(Ut,0),oe=Math.min(oe,ce.count));let Fe=oe-Ut;if(Fe<0||Fe===1/0)return;wt.setup(H,V,Mt,X,Ct);let Se,be=Z;if(Ct!==null&&(Se=T.get(Ct),be=rt,be.setIndex(Se)),H.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*pe()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(H.isLine){let je=V.linewidth;je===void 0&&(je=1),mt.setLineWidth(je*pe()),H.isLineSegments?be.setMode(B.LINES):H.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else H.isPoints?be.setMode(B.POINTS):H.isSprite&&be.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(re.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let je=H._multiDrawStarts,Dt=H._multiDrawCounts,rn=H._multiDrawCount,ge=Ct?T.get(Ct).bytesPerElement:1,zi=Ht.get(V).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)zi.setValue(B,"_gl_DrawID",Qe),be.render(je[Qe]/ge,Dt[Qe])}else if(H.isInstancedMesh)be.renderInstances(Ut,Fe,H.count);else if(X.isInstancedBufferGeometry){let je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dt=Math.min(X.instanceCount,je);be.renderInstances(Ut,Fe,Dt)}else be.render(Ut,Fe)};function hu(A,O,X,V){N!==null&&A.isNodeMaterial&&N.setObject(V,A),dt===!0&&K.setState(A,X,!1),A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,Qs(A,O,V),A.side=Di,A.needsUpdate=!0,Qs(A,O,V),A.side=we):Qs(A,O,V)}this.compile=function(A,O,X=null){X===null&&(X=A),N!==null&&N.renderStart(A,O,X),S=J.get(X),S.init(O),w.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),It=this.localClippingEnabled,dt=K.init(this.clippingPlanes,It),dt===!0&&K.setGlobalState(this.clippingPlanes,O),N!==null&&xt.render(S.state.shadowsArray,X,O);let V=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){let Mt=yt[Lt];hu(Mt,X,O,H),V.add(Mt)}else hu(yt,X,O,H),V.add(yt)}),S=w.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(A,O,X=null){let V=this.compile(A,O,X);return new Promise(H=>{function yt(){if(V.forEach(function(Lt){let Ct=Ht.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Lt)}),V.size===0){H(A);return}setTimeout(yt,10)}re.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let pc=null;function _p(A){pc&&pc(A)}function uu(){ki.stop()}function fu(){ki.start()}let ki=new vd;ki.setAnimationLoop(_p),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(A){pc=A,ot.setAnimationLoop(A),A===null?ki.stop():ki.start()},ot.addEventListener("sessionstart",uu),ot.addEventListener("sessionend",fu),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(A,O);let X=ot.enabled===!0&&ot.isPresenting===!0,V=R!==null&&(q===null||X)&&R.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,q),S=J.get(A,w.length),S.init(O),S.state.textureUnits=Zt.getTextureUnits(),w.push(S),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?vt.setFromArrayCamera(O):et.setFromProjectionMatrix(bt,Rn,O.reversedDepth),It=this.localClippingEnabled,dt=K.init(this.clippingPlanes,It),b=_t.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=E.xr.getDepthSensingMesh();Lt!==null&&mc(Lt,O,-1/0,E.sortObjects)}mc(A,O,0,E.sortObjects),b.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(Nt,ae),le=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,le&&Pt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),dt===!0&&K.beginShadows();let H=S.state.shadowsArray;if(xt.render(H,A,O),dt===!0&&K.endShadows(),(V&&R.hasRenderPass())===!1){let Lt=b.opaque,Mt=b.transmissive;if(S.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(Mt.length>0)for(let Gt=0,Yt=Ct.length;Gt<Yt;Gt++){let ce=Ct[Gt];pu(Lt,Mt,A,ce)}le&&Pt.render(A);for(let Gt=0,Yt=Ct.length;Gt<Yt;Gt++){let ce=Ct[Gt];du(b,A,ce,ce.viewport)}}else Mt.length>0&&pu(Lt,Mt,A,O),le&&Pt.render(A),du(b,A,O)}q!==null&&L===0&&(Zt.updateMultisampleRenderTarget(q),Zt.updateRenderTargetMipmap(q)),V&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),wt.resetDefaultState(),W=-1,j=null,w.pop(),w.length>0?(S=w[w.length-1],Zt.setTextureUnits(S.state.textureUnits),dt===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,N!==null&&N.renderEnd()};function mc(A,O,X,V){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Lt=O.isArrayCamera?vt:et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){V&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let Mt=st.update(A),Ct=A.material;Ct.visible&&b.push(A,Mt,Ct,X,Bt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=O.isArrayCamera?vt:et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let Mt=st.update(A),Ct=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Bt.copy(Mt.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Ct)){let Gt=Mt.groups;for(let Yt=0,ce=Gt.length;Yt<ce;Yt++){let Ut=Gt[Yt],oe=Ct[Ut.materialIndex];oe&&oe.visible&&b.push(A,Mt,oe,X,Bt.z,Ut,O)}}else Ct.visible&&b.push(A,Mt,Ct,X,Bt.z,null,O)}}}let yt=A.children;for(let Lt=0,Mt=yt.length;Lt<Mt;Lt++)mc(yt[Lt],O,X,V)}function du(A,O,X,V){let{opaque:H,transmissive:yt,transparent:Lt}=A;S.setupLightsView(X),dt===!0&&K.setGlobalState(E.clippingPlanes,X),V&&mt.viewport(it.copy(V)),H.length>0&&yo(H,O,X),yt.length>0&&yo(yt,O,X),Lt.length>0&&yo(Lt,O,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function pu(A,O,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ut=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new an(1,1,{generateMipmaps:!0,type:Ut?Sn:gn,minFilter:Bn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let yt=S.state.transmissionRenderTarget[V.id],Lt=V.viewport||it;yt.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Ct=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(yt),E.getClearColor($),ut=E.getClearAlpha(),ut<1&&E.setClearColor(16777215,.5),E.clear(),le&&Pt.render(X);let Yt=E.toneMapping;E.toneMapping=Yn;let ce=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),dt===!0&&K.setGlobalState(E.clippingPlanes,V),yo(A,X,V),Zt.updateMultisampleRenderTarget(yt),Zt.updateRenderTargetMipmap(yt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let oe=0,Fe=O.length;oe<Fe;oe++){let Se=O[oe],{object:be,geometry:je,material:Dt,group:rn}=Se;if(Dt.side===we&&be.layers.test(V.layers)){let ge=Dt.side;Dt.side=cn,Dt.needsUpdate=!0,mu(be,X,V,je,Dt,rn),Dt.side=ge,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Zt.updateMultisampleRenderTarget(yt),Zt.updateRenderTargetMipmap(yt))}E.setRenderTarget(Mt,Ct,Gt),E.setClearColor($,ut),ce!==void 0&&(V.viewport=ce),E.toneMapping=Yt}function yo(A,O,X){let V=O.isScene===!0?O.overrideMaterial:null;for(let H=0,yt=A.length;H<yt;H++){let Lt=A[H],{object:Mt,geometry:Ct,group:Gt}=Lt,Yt=Lt.material;Yt.allowOverride===!0&&V!==null&&(Yt=V),Mt.layers.test(X.layers)&&mu(Mt,O,X,Ct,Yt,Gt)}}function mu(A,O,X,V,H,yt){N!==null&&H.isNodeMaterial&&N.setObject(A,H),A.onBeforeRender(E,O,X,V,H,yt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(E,O,X,V,A,yt),H.transparent===!0&&H.side===we&&H.forceSinglePass===!1?(H.side=cn,H.needsUpdate=!0,E.renderBufferDirect(X,O,V,H,A,yt),H.side=Di,H.needsUpdate=!0,E.renderBufferDirect(X,O,V,H,A,yt),H.side=we):E.renderBufferDirect(X,O,V,H,A,yt),A.onAfterRender(E,O,X,V,H,yt)}function gu(A){let O=0;for(let X of A)X.texture!==null&&O++;return O}function Qs(A,O,X){O.isScene!==!0&&(O=se);let V=Ht.get(A),H=S.state.lights,yt=S.state.shadowsArray,Lt=H.state.version,Mt=tt.getParameters(A,H.state,yt,O,X,S.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(Mt),Gt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=I.get(A.envMap||V.environment,Yt),V.envMapRotation=V.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ee),Gt=new Map,V.programs=Gt,V.programVariants=new Map);let ce=Gt.get(Ct);if(ce!==void 0){if(V.currentProgram===ce&&V.lightsStateVersion===Lt)return xu(A,Mt),ce}else Mt.uniforms=tt.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,X,Mt),A.onBeforeCompile(Mt,E),ce=tt.acquireProgram(Mt,Ct),Gt.set(Ct,ce),V.uniforms=Mt.uniforms;let Ut=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=K.uniform),xu(A,Mt),V.needsLights=Sp(A),V.lightsStateVersion=Lt,V.needsLights&&(Ut.ambientLightColor.value=H.state.ambient,Ut.sunLights.value=H.state.sun,Ut.sunLightShadows.value=H.state.sunShadow,Ut.directionalLights.value=H.state.directional,Ut.directionalLightShadows.value=H.state.directionalShadow,Ut.spotLights.value=H.state.spot,Ut.spotLightShadows.value=H.state.spotShadow,Ut.rectAreaLights.value=H.state.rectArea,Ut.ltc_1.value=H.state.rectAreaLTC1,Ut.ltc_2.value=H.state.rectAreaLTC2,Ut.pointLights.value=H.state.point,Ut.pointLightShadows.value=H.state.pointShadow,Ut.hemisphereLights.value=H.state.hemi,Ut.sunShadowMatrix.value=H.state.sunShadowMatrix,Ut.sunShadowCascade.value=H.state.sunShadowCascade,Ut.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ut.spotLightMatrix.value=H.state.spotLightMatrix,Ut.spotLightMap.value=H.state.spotLightMap,Ut.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=gu(S.state.lightProbeGridArray),V.currentProgram=ce,V.uniformsList=null,ce}function yp(A,O,X,V,H){let yt=Ht.get(A),Lt=yt.currentProgram.id+","+V+","+H,Mt=yt.programVariants.get(Lt);return Mt===void 0?(Mt=Qs(A,O,X),yt.programVariants.set(Lt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=V,yt.toneMapping=H),Mt}function vu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Hs.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function xu(A,O){let X=Ht.get(A);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Mp(A,O,X,V,H){O.isScene!==!0&&(O=se),Zt.resetTextureUnits();let yt=O.fog,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Mt=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:he.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Gt=I.get(V.envMap||Lt,Ct),Yt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ce=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,Fe=!!X.morphAttributes.color,Se=Yn;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Se=E.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,je=be!==void 0?be.length:0,Dt=Ht.get(V),rn=S.state.lights;if(dt===!0&&(It===!0||A!==j)){let Ee=A===j&&V.id===W;K.setState(V,A,Ee)}let ge=!1,zi=!1;V.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==rn.state.version||H.isBatchedMesh&&Dt.batching===!1||!H.isBatchedMesh&&Dt.batching===!0||H.isBatchedMesh&&Dt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Dt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Dt.instancing===!1||!H.isInstancedMesh&&Dt.instancing===!0||H.isSkinnedMesh&&Dt.skinning===!1||!H.isSkinnedMesh&&Dt.skinning===!0||H.isInstancedMesh&&Dt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Dt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Dt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Dt.instancingMorph===!1&&H.morphTexture!==null||Dt.envMap!==Gt||V.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==K.numPlanes||Dt.numIntersection!==K.numIntersection)||Dt.vertexAlphas!==Yt||Dt.vertexTangents!==ce||Dt.morphTargets!==Ut||Dt.morphNormals!==oe||Dt.morphColors!==Fe||Dt.morphTargetsCount!==je||Dt.numLightProbeGrids!==gu(S.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==Se)&&(zi=!0):(ge=!0,Dt.__version=V.version);let Qe=Dt.currentProgram;(ge===!0||zi===!0)&&(Qe=zi===!0?yp(V,O,H,Mt,Se):Qs(V,O,H),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Qe,Dt));let Mo=!1,xi=!1,Gi=!1,de=Qe.getUniforms(),Xe=Dt.uniforms;if(mt.useProgram(Qe.program)&&(Mo=!0,xi=!0,Gi=!0),V.id!==W&&(W=V.id,xi=!0),Mo||j!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),de.setValue(B,"projectionMatrix",A.projectionMatrix),de.setValue(B,"viewMatrix",A.matrixWorldInverse);let Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(B,jt.setFromMatrixPosition(A.matrixWorld)),Me.logarithmicDepthBuffer&&de.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,xi=!0,Gi=!0)}if(Dt.needsLights&&(rn.state.sunShadowMap.length>0&&de.setValue(B,"sunShadowMap",rn.state.sunShadowMap,Zt),rn.state.directionalShadowMap.length>0&&de.setValue(B,"directionalShadowMap",rn.state.directionalShadowMap,Zt),rn.state.spotShadowMap.length>0&&de.setValue(B,"spotShadowMap",rn.state.spotShadowMap,Zt),rn.state.pointShadowMap.length>0&&de.setValue(B,"pointShadowMap",rn.state.pointShadowMap,Zt)),H.isSkinnedMesh){de.setOptional(B,H,"bindMatrix"),de.setOptional(B,H,"bindMatrixInverse");let Ee=H.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),de.setValue(B,"boneTexture",Ee.boneTexture,Zt))}H.isBatchedMesh&&(de.setOptional(B,H,"batchingTexture"),de.setValue(B,"batchingTexture",H._matricesTexture,Zt),de.setOptional(B,H,"batchingIdTexture"),de.setValue(B,"batchingIdTexture",H._indirectTexture,Zt),de.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&de.setValue(B,"batchingColorTexture",H._colorsTexture,Zt));let Ln=X.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&D.update(H,X,Qe),(xi||Dt.receiveShadow!==H.receiveShadow)&&(Dt.receiveShadow=H.receiveShadow,de.setValue(B,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Xe.envMapIntensity.value=O.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=k1()),xi){if(de.setValue(B,"toneMappingExposure",E.toneMappingExposure),Dt.needsLights&&bp(Xe,Gi),yt&&V.fog===!0&&gt.refreshFogUniforms(Xe,yt),gt.refreshMaterialUniforms(Xe,V,ct,kt,S.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ee=M,Ge=0;for(let zn of S.state.lightProbeGridArray)zn.texture!==null&&(Ee.textures[Ge]=zn.texture,Ee.min[Ge]=zn.boundingBox.min,Ee.max[Ge]=zn.boundingBox.max,Ee.resolution[Ge]=zn.resolution,Ee.intensity[Ge]=zn.intensity,Ge++);for(let zn in Ee)Ee[zn].length=Ge;Xe.probesSH.value=Ee.textures,Xe.probesMin.value=Ee.min,Xe.probesMax.value=Ee.max,Xe.probesResolution.value=Ee.resolution,Xe.probesIntensity.value=Ee.intensity}Hs.upload(B,vu(Dt),Xe,Zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hs.upload(B,vu(Dt),Xe,Zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(B,"center",H.center),de.setValue(B,"modelViewMatrix",H.modelViewMatrix),de.setValue(B,"normalMatrix",H.normalMatrix),de.setValue(B,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Ee=V.uniformsGroups;for(let Ge=0,zn=Ee.length;Ge<zn;Ge++){let yu=Ee[Ge];Tt.update(yu,Qe),Tt.bind(yu,Qe)}}return Qe}function bp(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Sp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,O,X){let V=Ht.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=O,Ht.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let X=Ht.get(A);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,X=0){q=A,k=O,L=X;let V=null,H=!1,yt=!1;if(A){let Mt=Ht.get(A);if(Mt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),it.copy(A.viewport),St.copy(A.scissor),zt=A.scissorTest,mt.viewport(it),mt.scissor(St),mt.setScissorTest(zt),W=-1;return}else if(Mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(Mt.__hasExternalTextures)Zt.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(Mt.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);let Gt=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?V=Gt[O][X]:V=Gt[O],H=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?V=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?V=Gt[X]:V=Gt,it.copy(A.viewport),St.copy(A.scissor),zt=A.scissorTest}else it.copy(Ot).multiplyScalar(ct).round(),St.copy(Qt).multiplyScalar(ct).round(),zt=fe;if(X!==0&&(V=P),mt.bindFramebuffer(B.FRAMEBUFFER,V)&&mt.drawBuffers(A,V),mt.viewport(it),mt.scissor(St),mt.setScissorTest(zt),H){let Mt=Ht.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,X)}else if(yt){let Mt=O;for(let Ct=0;Ct<A.textures.length;Ct++){let Gt=Ht.get(A.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,Gt.__webglTexture,X,Mt)}}else if(A!==null&&X!==0){let Mt=Ht.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,X)}W=-1};function _u(A){let O=Ht.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Me.textureFormatReadable(A.format),O.__typeReadable=Me.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,X,V,H,yt,Lt,Mt=0){if(!(A&&A.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Gt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);try{let Yt=A.textures[Mt],ce=Yt.format,Ut=Yt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let oe=_u(Yt);if(oe.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-V&&X>=0&&X<=A.height-H&&B.readPixels(O,X,V,H,ht.convert(ce),ht.convert(Ut),yt)}finally{mt.bindFramebuffer(B.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,O,X,V,H,yt,Lt,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(O>=0&&O<=A.width-V&&X>=0&&X<=A.height-H){let Gt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);let Yt=A.textures[Mt],ce=Yt.format,Ut=Yt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let oe=_u(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Fe),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),B.readPixels(O,X,V,H,ht.convert(ce),ht.convert(Ut),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(B.READ_FRAMEBUFFER,Gt);let Se=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bf(B,Se,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Fe),B.deleteSync(Se),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,X=0){let V=Math.pow(2,-X),H=Math.floor(A.image.width*V),yt=Math.floor(A.image.height*V),Lt=O!==null?O.x:0,Mt=O!==null?O.y:0;Zt.setTexture2D(A,0),mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Lt,Mt,H,yt),mt.unbindTexture()},this.copyTextureToTexture=function(A,O,X=null,V=null,H=0,yt=0){let Lt,Mt,Ct,Gt,Yt,ce,Ut,oe,Fe,Se=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(X!==null)Lt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Gt=X.min.x,Yt=X.min.y,ce=X.isBox3?X.min.z:0;else{let de=Math.pow(2,-H);Lt=Math.floor(A.width*de),Mt=Math.floor(A.height*de),A.isDataArrayTexture?Ct=Se.depth:A.isData3DTexture?Ct=Math.floor(Se.depth*de):Ct=1,Gt=0,Yt=0,ce=0}V!==null?(Ut=V.x,oe=V.y,Fe=V.z):(Ut=0,oe=0,Fe=0);let be=ht.convert(O.format),je=ht.convert(O.type),Dt;O.isData3DTexture?(Zt.setTexture3D(O,0),Dt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Zt.setTexture2DArray(O,0),Dt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(O,0),Dt=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let rn=mt.getParameter(B.UNPACK_ROW_LENGTH),ge=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),zi=mt.getParameter(B.UNPACK_SKIP_PIXELS),Qe=mt.getParameter(B.UNPACK_SKIP_ROWS),Mo=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,Se.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),mt.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,ce);let xi=A.isDataArrayTexture||A.isData3DTexture,Gi=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let de=Ht.get(A),Xe=Ht.get(O),Ln=Ht.get(de.__renderTarget),Ee=Ht.get(Xe.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ln.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ge=0;Ge<Ct;Ge++)xi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,H,ce+Ge),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(O).__webglTexture,yt,Fe+Ge)),B.blitFramebuffer(Gt,Yt,Gt+Lt,Yt+Mt,Ut,oe,Ut+Lt,oe+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Ht.has(A)){let de=Ht.get(A),Xe=Ht.get(O);mt.bindFramebuffer(B.READ_FRAMEBUFFER,U),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Ln=0;Ln<Ct;Ln++)xi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.__webglTexture,H,ce+Ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,H),Gi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.__webglTexture,yt,Fe+Ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,yt),H!==0?B.blitFramebuffer(Gt,Yt,Gt+Lt,Yt+Mt,Ut,oe,Ut+Lt,oe+Mt,B.COLOR_BUFFER_BIT,B.NEAREST):Gi?B.copyTexSubImage3D(Dt,yt,Ut,oe,Fe+Ln,Gt,Yt,Lt,Mt):B.copyTexSubImage2D(Dt,yt,Ut,oe,Gt,Yt,Lt,Mt);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Gi?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Dt,yt,Ut,oe,Fe,Lt,Mt,Ct,be,je,Se.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,yt,Ut,oe,Fe,Se.width,Se.height,Ct,be,Se.data):B.texSubImage3D(Dt,yt,Ut,oe,Fe,Lt,Mt,Ct,be,je,Se):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,Ut,oe,Lt,Mt,be,je,Se.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,Ut,oe,Se.width,Se.height,be,Se.data):B.texSubImage2D(B.TEXTURE_2D,yt,Ut,oe,Lt,Mt,be,je,Se);mt.pixelStorei(B.UNPACK_ROW_LENGTH,rn),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,zi),mt.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Mo),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Dt),mt.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){k=0,L=0,q=null,mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var z1=`
  in vec3 position; out vec2 v;
  void main() { v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,Vh="precision highp float; in vec2 v; out vec4 color; uniform sampler2D map; uniform vec2 texel;",G1=`${Vh} uniform float first;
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
  }`,Rd=`${Vh} uniform float share;
  void main() {
    vec3 s = texture(map, v).rgb * 4.;
    s += (texture(map, v + vec2(texel.x, 0.)).rgb + texture(map, v - vec2(texel.x, 0.)).rgb + texture(map, v + vec2(0., texel.y)).rgb + texture(map, v - vec2(0., texel.y)).rgb) * 2.;
    s += texture(map, v + texel).rgb + texture(map, v - texel).rgb + texture(map, v + vec2(texel.x, -texel.y)).rgb + texture(map, v + vec2(-texel.x, texel.y)).rgb;
    color = vec4(s / 16. * share, 1.);
  }`,V1=`${Vh} uniform float wide, least;
  void main() {
    vec3 s = vec3(0.); float w = 0.;
    for (int n = -8; n <= 8; n += 1) { float k = exp(-abs(float(n)) * .26); vec3 c = texture(map, v + vec2(float(n) * wide * texel.x, 0.)).rgb; s += max(c - least, 0.) * k; w += k; }
    color = vec4(s / w, 1.);
  }`,H1=`
  precision highp float; in vec2 v; out vec4 color;
  uniform sampler2D map, glow, streak, depth, soft; uniform vec2 size; uniform vec4 shock, shock2; uniform vec3 lift, tint; uniform vec4 focus;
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
    vec2 d = (uv - s.xy) * vec2(size.x / size.y, 1.); float r = length(d), k = (r - s.z) / .11;
    return -normalize(d + 1e-5) * s.w * exp(-k * k) * vec2(size.y / size.x, 1.);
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
  }`,$s=(i=0,t={})=>new an(4,4,{type:Sn,minFilter:Ne,magFilter:Ne,wrapS:_n,wrapT:_n,depthBuffer:!1,generateMipmaps:!1,samples:i,...t}),Jr=(i,t,e={})=>new Os({glslVersion:Xr,vertexShader:z1,fragmentShader:i,uniforms:Object.fromEntries(Object.entries(t).map(([n,s])=>[n,{value:s}])),depthTest:!1,depthWrite:!1,blending:ui,...e}),Ys=6,Al=class{constructor(t,{samples:e=4}={}){this.renderer=t,this.main=$s(e,{depthBuffer:!0}),this.main.depthTexture=new On(4,4,bn),this.down=Array.from({length:Ys},()=>$s()),this.up=Array.from({length:Ys-1},()=>$s()),this.wide=[$s(),$s()],this.scene=new $i,this.quad=new Vt(new Ye(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.camera=new ji(-1,1,1,-1,0,1),this.downs=Jr(G1,{map:null,texel:new at,first:0}),this.ups=Jr(Rd,{map:null,texel:new at,share:1},{blending:hn,transparent:!0}),this.copy=Jr(Rd,{map:null,texel:new at,share:1}),this.streaks=Jr(V1,{map:null,texel:new at,wide:1,least:1}),this.look=Jr(H1,{map:null,glow:null,streak:null,depth:null,soft:null,size:new at,shock:[0,0,0,0],shock2:[0,0,0,0],lift:new F,tint:new F(1,1,1),focus:[.1,100,10,0],exposure:1,bloom:.12,streaks:.1,grain:.04,time:0,split:.004,edge:.55,black:0,white:0,heat:0,colorful:1.12,contrast:.35,warp:0}),this.width=this.height=0}get set(){return this.look.uniforms}smooth(t){t!==this.main.samples&&(this.main.samples=t,this.main.dispose())}size(t,e){if(t===this.width&&e===this.height)return;Object.assign(this,{width:t,height:e}),this.main.setSize(t,e);let[n,s]=[t,e];for(let r=0;r<Ys;r+=1)if([n,s]=[Math.max(2,Math.round(n/2)),Math.max(2,Math.round(s/2))],this.down[r].setSize(n,s),r<Ys-1&&this.up[r].setSize(n,s),r===2)for(let o of this.wide)o.setSize(n,Math.max(2,Math.round(s/1)));this.set.size.value.set(t,e)}pass(t,e,n=!0){this.quad.material=t,this.renderer.autoClear=n,this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.camera),this.renderer.autoClear=!0}draw(t,e){let{renderer:n,main:s,down:r,up:o,downs:a,ups:l,copy:c,streaks:h,wide:f,look:u,set:p}=this;n.setRenderTarget(s),n.render(t,e);let d=(m,g)=>m.uniforms.texel.value.set(1/g.width,1/g.height),v=s;r.forEach((m,g)=>{a.uniforms.map.value=v.texture,a.uniforms.first.value=g===0?1:0,d(a,v),this.pass(a,m),v=m});for(let m=Ys-2;m>=0;m-=1){c.uniforms.map.value=r[m].texture,c.uniforms.share.value=[.42,.34,.3,.3,.34][m],d(c,r[m]),this.pass(c,o[m]);let g=m===Ys-2?r[m+1]:o[m+1];l.uniforms.map.value=g.texture,l.uniforms.share.value=[.62,.72,.78,.8,.8][m],d(l,g),this.pass(l,o[m],!1)}if(p.streaks.value>0){let[m,g]=f;Object.assign(h.uniforms.map,{value:r[2].texture}),Object.assign(h.uniforms.wide,{value:1.6}),Object.assign(h.uniforms.least,{value:1.6}),d(h,r[2]),this.pass(h,m),Object.assign(h.uniforms.map,{value:m.texture}),Object.assign(h.uniforms.wide,{value:7}),Object.assign(h.uniforms.least,{value:0}),this.pass(h,g)}p.map.value=s.texture,p.depth.value=s.depthTexture,p.glow.value=o[0].texture,p.soft.value=o[1].texture,p.streak.value=f[1].texture,p.focus.value[0]=e.near,p.focus.value[1]=e.far,this.pass(u,null)}async warm(t){this.size(64,36),await t();for(let e of[this.main,this.down[0],this.up[0]])this.renderer.setRenderTarget(e),this.renderer.clear(),await t();for(let e of[this.downs,this.ups,this.copy,this.streaks,this.look])this.quad.material=e,this.renderer.setRenderTarget(e===this.look?null:this.down[0]),await this.renderer.compileAsync(this.scene,this.camera),await t();this.renderer.setRenderTarget(null)}destroy(){for(let t of[this.main,...this.down,...this.up,...this.wide])t.dispose();for(let t of[this.downs,this.ups,this.copy,this.streaks,this.look])t.dispose();this.quad.geometry.dispose()}},Cd=()=>$s(0,{depthBuffer:!0,generateMipmaps:!0,minFilter:Bn});var Y=-1.78,Dl=i=>{let t=i;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Fi=`
  float nHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(nHash(i), nHash(i + vec2(1., 0.)), f.x), mix(nHash(i + vec2(0., 1.)), nHash(i + vec2(1., 1.)), f.x), f.y); }
  float cloud(vec2 p) { return noise(p) * .5 + noise(p * 2.03 + 11.) * .27 + noise(p * 4.1 + 5.) * .15 + noise(p * 8.3) * .08; }`,El=class{constructor(){this.mirror=Cd(),this.camera=new qe,this.uniforms={map:{value:this.mirror.texture},matrix:{value:new ve},color:{value:new Et("#ffb52e")},second:{value:new Et("#3b5bff")},rings:{value:.5},gloss:{value:1},time:{value:0},wave:{value:[0,0,-9,0]},on:{value:1}};let t=new me({uniforms:this.uniforms,vertexShader:`
        uniform mat4 matrix; varying vec4 vMirror; varying vec3 vAt;
        void main() { vec4 world = modelMatrix * vec4(position, 1.); vAt = world.xyz; vMirror = matrix * world; gl_Position = projectionMatrix * viewMatrix * world; }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 color, second; uniform float rings, gloss, time, on; uniform vec4 wave; varying vec4 vMirror; varying vec3 vAt;
        ${Fi}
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
        }`});this.mesh=new Vt(new Ye(60,60).rotateX(-Math.PI/2),t),this.mesh.position.y=Y}size(t,e){this.mirror.setSize(Math.max(64,Math.round(t)),Math.max(64,Math.round(e)))}reflect(t,e,n,s){let{mirror:r,uniforms:o}=this;if(!o.on.value)return;let a=this.camera,l=new nn(new F(0,1,0),-Y);a.position.setFromMatrixPosition(n.matrixWorld);let c=new F(0,0,-1).applyQuaternion(n.getWorldQuaternion(new dn)).add(a.position);a.position.y=2*Y-a.position.y,c.y=2*Y-c.y;let h=new F(0,1,0).applyQuaternion(n.getWorldQuaternion(new dn));a.up.set(h.x,-h.y,h.z),a.lookAt(c),a.near=n.near,a.far=n.far,a.projectionMatrix.copy(n.projectionMatrix),a.updateMatrixWorld(),o.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),l.applyMatrix4(a.matrixWorldInverse);let f=new ye(l.normal.x,l.normal.y,l.normal.z,l.constant),{elements:u}=a.projectionMatrix,p=new ye((Math.sign(f.x)+u[8])/u[0],(Math.sign(f.y)+u[9])/u[5],-1,(1+u[10])/u[14]);f.multiplyScalar(2/f.dot(p)),[u[2],u[6],u[10],u[14]]=[f.x,f.y,f.z+1,f.w],this.mesh.visible=!1;let d=s.map(v=>v.visible);for(let v of s)v.visible=!1;t.setRenderTarget(r),t.render(e,a),t.setRenderTarget(null),this.mesh.visible=!0,s.forEach((v,m)=>v.visible=d[m])}},Rl=class{constructor(){this.uniforms={color:{value:new Et("#ffb52e")},second:{value:new Et("#5b2bff")},power:{value:.5},time:{value:0},burst:{value:0},calm:{value:1},letters:{value:null},show:{value:0},glitch:{value:0},dots:{value:1}};let t=1.36,e=new ln(15,15,8.4,64,1,!0,Math.PI-t/2,t);this.mesh=new Vt(e,new me({side:we,uniforms:this.uniforms,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color, second; uniform float power, time, burst, calm, show, glitch, dots; uniform sampler2D letters; ${Fi}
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
          }`})),this.mesh.position.set(0,Y+4.7,4.2);let n=new Ie({color:"#090a0d",metalness:.7,roughness:.5});this.frame=new Vt(new ln(15.15,15.15,8.9,64,1,!0,Math.PI-t/2-.02,t+.04),n),n.side=we,this.frame.position.copy(this.mesh.position),this.group=new nt().add(this.frame,this.mesh),this.canvas=Object.assign(document.createElement("canvas"),{width:1200,height:496}),this.texture=new Ri(this.canvas),this.texture.colorSpace=Je,this.texture.minFilter=Ne,this.texture.generateMipmaps=!1,this.uniforms.letters.value=this.texture}};function Kn(i,t,e,{rows:n=3,outline:s=!0}={}){let{canvas:r,texture:o}=i,a=r.getContext("2d");a.clearRect(0,0,r.width,r.height);let l=r.height/n;a.font=`900 ${l*1.12}px "Big Show", "Arial Black", sans-serif`,a.textBaseline="alphabetic";let c=`${t.toLocaleUpperCase()}  `,h=a.measureText(c).width;for(let f=0;f<n;f+=1){let u=l*(f+.89);for(let p=-h*(f%2?.5:.15);p<r.width;p+=h){let d=(Math.round(p/h)+f)%2===0;a.lineWidth=l*.022,a.strokeStyle=a.fillStyle=e,d||!s?a.fillText(c,p,u):a.strokeText(c,p,u)}}o.needsUpdate=!0}var Cl=class{constructor(){let t=new Ve,e=[];for(let r of[-1,1])for(let o=0;o<9;o+=1)e.push([r*(6.6+o*1.05),-8.2+o*.95+o%2*.35,4.2+o%3*.9,r,o]);let n=new ln(.045,.045,1,10,1).translate(0,.5,0);this.uniforms={color:{value:new Et("#ffb52e")},second:{value:new Et("#5b2bff")},power:{value:1},time:{value:0},chase:{value:.3},kick:{value:0}},this.mesh=new Ai(n,new me({uniforms:this.uniforms,vertexShader:"attribute float index; varying float vI; varying vec2 v; varying vec3 n; void main() { vI = index; v = uv; n = normalMatrix * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`
          varying float vI; varying vec2 v; varying vec3 n; uniform vec3 color, second; uniform float power, time, chase, kick;
          void main() {
            float run = pow(.5 + .5 * sin(time * 1.7 - abs(vI - 8.5) * .55 + v.y * 2.2), 3.), lit = mix(.55, run * 1.6, chase) + kick * smoothstep(kick * 1.4, kick * 1.4 - .5, v.y);
            vec3 c = mix(color, second, clamp(abs(vI - 8.5) / 9. + (v.y - .5) * .4, 0., 1.));
            gl_FragColor = vec4(mix(c, vec3(1.), .25) * lit * power * 3.2 * smoothstep(0., .02, v.y) * smoothstep(1., .98, v.y), 1.);
          }`}),e.length);let s=new Float32Array(e.length);e.forEach(([r,o,a,l,c],h)=>{t.position.set(r,Y+.05,o),t.scale.set(1,a,1),t.rotation.y=0,t.updateMatrix(),this.mesh.setMatrixAt(h,t.matrix),s[h]=l<0?8-c:9+c}),n.setAttribute("index",new pn(s,1)),this.mesh.frustumCulled=!1}},Kr=(i,t,e,n)=>i.push([new F(...t),new F(...e),n]);function W1(i,t){let e=new Ai(new ln(1,1,1,6,1),t,i.length),n=new F(0,1,0),s=new ve;return i.forEach(([r,o,a],l)=>{let c=o.clone().sub(r),h=c.length();s.compose(r.clone().add(o).multiplyScalar(.5),new dn().setFromUnitVectors(n,c.normalize()),new F(a,h,a)),e.setMatrixAt(l,s)}),e.frustumCulled=!1,e}var Id=i=>new me({uniforms:i,transparent:!0,depthWrite:!1,blending:hn,side:we,vertexShader:`
            uniform float reach, wide; centroid varying vec3 vN, vS; centroid varying float along; centroid varying vec3 vP;
            void main() {
              along = -position.z; vec3 p = vec3(position.xy * (.1 / max(wide * reach, .01) * (1. - along) + along) * wide * reach, -along * reach);
              if (along < .001) p.xy = normalize(position.xy + 1e-6) * 0.;
              vec4 at = modelViewMatrix * vec4(p, 1.); vP = (modelMatrix * vec4(p, 1.)).xyz;
              vN = normalize(normalMatrix * vec3(normalize(position.xy + vec2(1e-5, 2e-5)), wide)); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at;
            }`,fragmentShader:`
            uniform vec3 color; uniform float power, time, haze, seed, reach, soft1; centroid varying vec3 vN, vS, vP; centroid varying float along; ${Fi}
            void main() {
              float at = clamp(along, 0., 1.), face = abs(dot(vN / max(length(vN), 1e-3), normalize(vS))), soft = pow(max(face, 1e-3), soft1) * smoothstep(0., .35, face);
              float smoke = .45 + .9 * cloud(vec2(vP.x * .55 + vP.z * .3 + seed, vP.y * .5 - time * .22) + time * .05);
              float a = soft * (1.7 / (1. + at * reach * .42)) * smoothstep(1., .55, at) * smoke * haze; if (!(a >= 0. && a < 60.)) a = 0.;
              gl_FragColor = vec4(clamp(mix(color, vec3(1.), .22 * exp(-at * 7.)) * a * power, vec3(0.), vec3(40.)), 1.);
            }`}),Il=class{constructor(t=14){this.group=new nt;let e=[],n=(c,h,f,u,p)=>{let d=(v,m,g)=>{let _=v/u*Math.PI*2;return[(c+g)*Math.cos(_),h+m,f+(c+g)*Math.sin(_)]};for(let v=0;v<u;v+=1){for(let[m,g]of[[0,0],[0,p],[p,p/2]])Kr(e,d(v,m,g),d(v+1,m,g),.028);Kr(e,d(v,0,0),d(v+.5,p,p/2),.014),Kr(e,d(v+.5,p,p/2),d(v+1,0,0),.014),Kr(e,d(v,0,p),d(v+.5,p,p/2),.014),Kr(e,d(v+.5,p,p/2),d(v+1,0,p),.014)}};n(5.4,5.1,-2.4,36,.36),n(9.6,6.6,-1.5,48,.42),this.metal=new Ie({color:"#70757f",metalness:.9,roughness:.42}),this.group.add(W1(e,this.metal)),this.heads=[];let s=new Ie({color:"#0b0c10",metalness:.5,roughness:.45}),r=new ln(.15,.12,.4,18).rotateX(-Math.PI/2),o=new mn(.42,.1,.12),a=new ln(.13,.13,.02,24).rotateX(-Math.PI/2),l=new Sr(1,1,40,1,!0).translate(0,-.5,0).rotateX(Math.PI/2);this.shared={time:{value:0},haze:{value:1}};for(let c=0;c<t;c+=1){let h=c>=t-6,f=c<t-6,u=new F;if(f){let _=c/(t-7),y=Math.PI*(1.06+.88*_);u.set(5.55*Math.cos(y),4.95,-2.4+5.55*Math.sin(y)*.96)}else{let _=c-(t-6);u.set([-8.4,-6.9,-5.6,5.6,6.9,8.4][_],Y+.2,[-5.4,-6.7,-7.6,-7.6,-6.7,-5.4][_])}let p=new nt;p.position.copy(u);let d={color:{value:new Et("#fff")},power:{value:1},reach:{value:16},wide:{value:.06},seed:{value:c*7.7},soft1:{value:2.4},...this.shared},v=new Vt(l,Id(d));v.frustumCulled=!1,v.renderOrder=5;let m=new Vt(a,new me({uniforms:d,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .5) * power * 9., 1.); }"}));m.position.z=-.21;let g=new nt().add(new Vt(r,s),m,v);p.add(new Vt(o,s),g),this.group.add(p),this.heads.push({head:p,tilt:g,beam:v,uniforms:d,low:h,place:u,share:f?c/(t-7):(c-(t-6))/5})}this.spot={color:{value:new Et("#fff1d6")},power:{value:0},reach:{value:9},wide:{value:.055},seed:{value:3},soft1:{value:4.5},...this.shared},this.follow=new Vt(l,Id(this.spot)),this.follow.frustumCulled=!1,this.follow.renderOrder=6,this.group.add(this.follow),this.at=new F}aim(t,e,n,s){t.tilt.lookAt(this.at.set(2*t.place.x-e,2*t.place.y-n,2*t.place.z-s))}},Hh=8,jr=[128,192];function X1(){let i=document.createElement("canvas");i.width=jr[0]*Hh,i.height=jr[1];let t=i.getContext("2d"),e=Dl(5),n=[],s=(u,p)=>{t.lineWidth=p,t.lineCap=t.lineJoin="round",t.beginPath(),u.forEach(([d,v],m)=>m?t.lineTo(d,v):t.moveTo(d,v)),t.stroke()};for(let u=0;u<Hh;u+=1){t.save(),t.translate(jr[0]*(u+.5),0),t.fillStyle=t.strokeStyle="#fff";let p=25+e()*6;t.beginPath(),t.ellipse(0,74,13.5,17,0,0,7),t.fill(),u%3===1&&(t.beginPath(),t.ellipse(0,70,18,19,0,Math.PI,0),t.fill(),t.fillRect(-17,68,6,26),t.fillRect(11,68,6,26)),t.fillRect(-6,84,12,16),t.beginPath(),t.moveTo(-p,192),t.lineTo(-p,116),t.quadraticCurveTo(-p,98,-8,95),t.lineTo(8,95),t.quadraticCurveTo(p,98,p,116),t.lineTo(p,192),t.fill();let d=11;if(u===4)for(let v of[-1,1])s([[v*(p-5),108],[v*(p+12),76],[v*(p+4),34]],d);if(u===5&&(s([[p-5,108],[p+14,72],[p+6,30]],d),t.beginPath(),t.arc(p+6,26,8,0,7),t.fill()),u===6)for(let v of[-1,1])s([[v*(p-5),108],[v*(p+16),70],[v*9,38]],d);if(u===7){for(let v of[-1,1])s([[v*(p-5),108],[v*(p+8),72],[v*26,40]],d);t.fillRect(-42,6,84,38),n.push(u)}t.restore()}let r=t.getImageData(0,0,i.width,i.height),o=document.createElement("canvas");Object.assign(o,{width:i.width,height:i.height});let a=o.getContext("2d");a.filter="blur(3px)",a.drawImage(i,0,5);let l=a.getImageData(0,0,i.width,i.height).data;a.clearRect(0,0,o.width,o.height),a.filter="none",a.fillStyle="#fff";for(let u of n)a.fillRect(jr[0]*(u+.5)-40,8,80,34);a.globalCompositeOperation="destination-out",a.font='900 41px "Big Show", "Arial Black", sans-serif',a.textAlign="center";for(let u of n)a.fillText("180",jr[0]*(u+.5),39);let c=a.getImageData(0,0,i.width,i.height).data,{data:h}=r;for(let u=0;u<h.length;u+=4){let p=h[u+3];h[u+1]=Math.max(0,255-l[u+3]*1.05),h[u]=p,h[u+2]=c[u+3]}t.putImageData(r,0,0);let f=new Ri(i);return f.minFilter=Ne,f.generateMipmaps=!1,f}var Pl=class{constructor(t=2400){let e=Dl(11),n=new Qi,s=new Ye(.72,1.08).translate(0,.54,0);n.index=s.index;for(let f of["position","uv"])n.setAttribute(f,s.attributes[f]);let r=new Float32Array(t*4),o=new Float32Array(t*4),a=0,l=Math.round(t*.42);for(;a<l;){let f=Math.floor(Math.pow(e(),.8)*22),u=7.4+f*.62,p=(e()*2-1)*(7+f*.62);r.set([p,Y-1.05+f*.03,u+e()*.2,0],a*4),a+=1}for(;a<t;){let f=Math.floor(e()*13),u=e()<.5?-1:1,p=.5+e()*1.75,d=14.5+f*.72;r.set([u*d*Math.sin(p),Y-.6+f*.44,3-d*Math.cos(p)*1.05,1],a*4),a+=1}for(let f=0;f<t;f+=1)o.set([e(),e(),e(),e()],f*4);let c=Array.from({length:t},(f,u)=>u).sort((f,u)=>r[f*4+2]-r[u*4+2]),h=new Float32Array(t*4);c.forEach((f,u)=>h.set(r.subarray(f*4,f*4+4),u*4)),n.setAttribute("place",new pn(h,4)),n.setAttribute("kind",new pn(o,4)),n.instanceCount=t,this.uniforms={map:{value:X1()},time:{value:0},wild:{value:0},phones:{value:.12},color:{value:new Et("#ffb52e")},second:{value:new Et("#5b2bff")},power:{value:.6},flash:{value:0},over:{value:0},stage:{value:new F(0,.6,-1)}},this.mesh=new Vt(n,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:we,vertexShader:`
          attribute vec4 place, kind; uniform float time, wild, over; varying vec2 v; varying vec4 vKind; varying float vFar, vFace; varying vec2 vQ; uniform vec3 stage;
          void main() {
            vKind = kind; float up = step(1. - wild * 1.05, kind.y), pose = floor(kind.x * 4.) + up * 4.; if (pose > 6.5 && (kind.w < .7 || place.w < .5)) pose = 4. + floor(kind.w * 2.99);
            float beat = time * (1.7 + kind.z * .9) + kind.w * 6.28, jump = abs(sin(beat * 1.6)) * wild * (.12 + .26 * kind.z) + sin(beat * .35) * .012;
            v = vec2((pose + uv.x) / ${Hh}., uv.y); vQ = uv;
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
          }`})),this.mesh.frustumCulled=!1}},Ll=class{constructor(){this.uniforms={color:{value:new Et("#ffb52e")},second:{value:new Et("#5b2bff")},power:{value:.4},time:{value:0}};let t=new ze,[e,n,s,r]=[[],[],[],[]];[[-9,34,12,1.6],[-5.5,30,6,-.4],[-3.4,26,3.4,-1.1]].forEach(([o,a,l,c],h)=>{e.push(-a/2,c-l/2,o,a/2,c-l/2,o,a/2,c+l/2,o,-a/2,c+l/2,o),n.push(0,0,1,0,1,1,0,1),r.push(h,h,h,h),s.push(h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3)}),t.setAttribute("position",new ue(e,3)),t.setAttribute("uv",new ue(n,2)),t.setAttribute("depth",new ue(r,1)),t.setIndex(s),this.mesh=new Vt(t,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"attribute float depth; varying vec2 v; varying float vD; void main() { v = uv; vD = depth; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; varying float vD; uniform vec3 color, second; uniform float power, time; ${Fi}
          void main() {
            float s = cloud(vec2(v.x * (6. - vD) + time * (.03 + .02 * vD) + vD * 9., v.y * 2.6 - time * .02)), edge = smoothstep(0., .22, v.x) * smoothstep(1., .78, v.x) * smoothstep(0., .4, v.y) * smoothstep(1., .45, v.y);
            gl_FragColor = vec4(mix(second, color, clamp(v.y * .9 + (s - .5), 0., 1.)) * s * s * edge * power * .16, 1.);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}};var Zs=(i,t)=>i.room??{width:t.clientWidth,height:t.clientHeight};function Nl(i,t,e=2,n=null){let s=i/t,r=n==="table"||n==="card"&&e>3?.72:1.12;if(s>=r){let p=t<330,d=p?3.1:t<520?3.4:3.72,v=d*s,m=p?2.86:3.5,g=n==="card"?1.15:n==="table"?t<316?1.05:.56+e*.12:0,_=Math.min(.46,Math.max(n==="table"&&t<316?.35:.3,.94-g*.86/s)),y=Math.min(1,v*_/m),M=p?.08:.17,b=-v/2+M+m*y/2,S=b+m*y/2+(p?.08:.2),x=v/2-M*1.3,[w,R]=[d/2-M,-d/2+(p?.08:.36)];return{high:d,tall:!1,blocks:n==="table"&&(w-R)/d*t<316?2:1,board:{x:b,y:p?0:.08,scale:y},panel:{x:(S+x)/2,y:(w+R)/2,w:x-S,h:w-R,z:-.3,turn:-.045}}}let o=3.62,a=o/s,l=(e>4?.36:e>2?.42:.48)*(n==="table"?.8:1),c=e>4?3.1:e>2?2.8:2.45,h=Math.min(s>.62?Math.max(l,1-(c+.16)/a):l,3.35/a),f=Math.min(1,a*h/3.3),u=a/2-a*h;return{high:a,tall:!0,blocks:n==="table"&&(u+a/2-.18)/a*t<316?2:1,board:{x:0,y:a/2-a*h/2,scale:f},panel:{x:0,y:(u-a/2+.08)/2+.04,w:o-.24,h:u+a/2-.18,z:-.2,turn:0}}}var jn=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],xe={bull:6.35/170,outer:15.9/170,treble:[99/170,107/170],double:[162/170,1],edge:225/170};function Js(i){if(!i||i==="BULL")return[0,0];if(i==="25")return[0,.065];if(i==="MISS")return[.86,-.86];let t=jn.indexOf(Number(i.slice(1)))*Math.PI/10,e={D:.976,T:.606,S:.79}[i[0]];return[e*Math.sin(t),e*Math.cos(t)]}var Qr=(i,t)=>i.x===null||i.x===void 0?Js(i.bed).map((e,n)=>e+((t*37+n*17)%9-4)*.004):[i.x,i.y];function Pd(i,t,e){let n=Math.hypot(t,e),s=i.filter(r=>r!=="MISS"&&r!=="25").map(r=>{if(r==="BULL")return Math.max(0,n-xe.bull);let o=jn.indexOf(Number(r.slice(1)))*Math.PI/10,a=Math.abs((Math.atan2(t,e)-o+Math.PI*3)%(Math.PI*2)-Math.PI),l=a>Math.PI/20?n*Math.sin(Math.min(Math.PI/2,a-Math.PI/20)):0,[c,h]={D:xe.double,T:xe.treble,S:[xe.outer,xe.double[0]]}[r[0]];return Math.hypot(l,Math.max(0,c-n,n-h))});return s.length?Math.min(...s)*170:null}var Ul=({board:i,room:t})=>["stopped","problem","offline","calibrating"].includes(i?.status)&&!i.byHand&&!t?.keypad;function os(i){let{game:t,match:e}=i;if(Ul(i))return null;let n=e?.stakes?.decides??e?.stakes??null;if(!n)return null;let s=(e.stakesBeds??e.stakes.beds??[]).filter(r=>r!=="MISS");return{decides:n,beds:s.length?s:t.aim??[]}}var Fl=i=>Ul(i)?[]:os(i)?.beds??i.game.aim??[];var Ol=Math.PI/10,to=120,q1=`
  varying vec2 vFace; uniform sampler2D uBeds; uniform float uDark, uTime;
  float fHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float fNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fHash(i), fHash(i + vec2(1., 0.)), f.x), mix(fHash(i + vec2(0., 1.)), fHash(i + vec2(1., 1.)), f.x), f.y); }
  const float WIRE = .0046;
  // How far the nearest wire is, and in which direction it lies.
  vec3 wire(vec2 p) {
    float r = length(p); vec2 out1 = p / max(r, 1e-4); float d = 9.; vec2 way = out1;
    float list[6]; list[0] = ${xe.bull}; list[1] = ${xe.outer}; list[2] = ${xe.treble[0]}; list[3] = ${xe.treble[1]}; list[4] = ${xe.double[0]}; list[5] = 1.;
    for (int n = 0; n < 6; n += 1) { float e = r - list[n]; if (abs(e) < abs(d)) { d = e; way = out1; } }
    if (r > ${xe.outer} && r < 1.02) { float a = atan(p.x, p.y) / ${Ol} , e = fract(a) - .5; float side = sin(e * ${Ol}) * r; if (abs(side) < abs(d)) { d = side; way = vec2(out1.y, -out1.x); } }
    return vec3(d, way);
  }`,Y1=`
  float fR = length(vFace), fA = atan(vFace.x, vFace.y) / ${Ol};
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
  diffuseColor.rgb = mix(fFace, vec3(.72, .74, .78) * mix(max(uDark, .3), 1., .5), fIs);`,Bl=class{constructor(t){let e=this.group=new nt;this.beds=new li(new Float32Array(400),20,5,un,Ke),this.beds.minFilter=this.beds.magFilter=Ce;let n=this.shared={uBeds:{value:this.beds},uDark:{value:1},uTime:{value:0}},s=new Ie({roughness:.86,metalness:0});s.onBeforeCompile=m=>{Object.assign(m.uniforms,n),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFace = position.xy;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
${q1}`).replace("#include <map_fragment>",Y1).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(fOut ? .5 : .9, .24, fIs);").replace("#include <metalnessmap_fragment>","float metalnessFactor = fIs;").replace("#include <normal_fragment_maps>",`vec2 fTilt = fWire.yz * clamp(fWire.x / WIRE, -1., 1.) * fIs * .8 + (vec2(fNoise(vFace * 300.), fNoise(vFace * 300. + 40.)) - .5) * .8 * fNear * (1. - fIs) * (fOut ? .25 : 1.);
           normal = normalize(normal + (viewMatrix * modelMatrixOut * vec4(fTilt, 0., 0.)).xyz);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fHot.rgb * fLit * (1. - fIs * .7) * (.75 + .25 * fine);"),m.fragmentShader=m.fragmentShader.replace("varying vec2 vFace;","varying vec2 vFace; uniform mat4 modelMatrixOut;"),m.uniforms.modelMatrixOut={value:o.matrixWorld}};let r=new ln(xe.edge,xe.edge,.001,128,1).rotateX(Math.PI/2),o=new Vt(r,s);o.receiveShadow=!0,e.add(o);let a=new Ie({color:"#0a0b0e",roughness:.55,metalness:.1}),l=new Vt(new hi([[1.3,.001],[1.335,.004],[1.35,-.02],[1.35,-.2],[1.3,-.23]].map(([m,g])=>new at(m,g)),128).rotateX(Math.PI/2),a);l.receiveShadow=!0,e.add(l);let c=new Ie({color:"#eef1f6",metalness:.55,roughness:.3,emissive:"#ffffff",emissiveIntensity:.16});this.metal=c,jn.forEach((m,g)=>{let _=String(m),{signs:y,width:M}=t.line(_,.02),b=new nt;for(let{sign:w,x:R}of y){let E=new Vt(t.body(w,{deep:.1,edge:.018,steps:2}),c);E.position.set(R-M/2,-.5,0),E.castShadow=!0,b.add(E)}let S=g*Ol,x=Math.cos(S)<-.2;b.scale.setScalar(.155),b.position.set(1.165*Math.sin(S),1.165*Math.cos(S),.018),b.rotation.z=x?Math.PI-S:-S,e.add(b)});let h=new Vt(new hi([[0,-.34],[1.7,-.34],[1.74,-.31],[1.74,-.26],[1.7,-.235],[1.42,-.235],[1.34,-.2]].reverse().map(([m,g])=>new at(m,g)),96).rotateX(Math.PI/2),new Ie({color:"#15171d",metalness:.85,roughness:.38,side:we}));e.add(h),this.light=new me({uniforms:{color:{value:new Et("#ffb52e")},power:{value:5}},vertexShader:"varying vec3 n; void main() { n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 n; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .35) * power * (.35 + .65 * max(normalize(n).z, 0.)), 1.); }"});let f=new Vt(new Ki(1.415,.017,10,160),this.light);f.position.z=-.17,e.add(f),this.crown=new me({uniforms:{color:{value:new Et("#ffb52e")},power:{value:1},time:{value:0},hit:{value:[0,9,0,0]},fill:{value:.25}},vertexShader:`
        attribute float index; varying float lit; varying float along; uniform float time, fill; uniform vec4 hit;
        void main() {
          float a = index / ${to}. * 6.2831853; along = position.y;
          float idle = .5 + .5 * sin(a * 3. + time * 1.3) * sin(a * 5. - time * .8);
          float d = abs(mod(a - hit.x + 3.14159265, 6.2831853) - 3.14159265), wave = exp(-pow((d - hit.y * 5.) * 2.2, 2.)) * exp(-hit.y * 1.4) * hit.z;
          lit = clamp(fill * (.35 + .65 * idle) + wave * 1.3 + hit.w, 0., 1.4);
          vec3 p = position; p.y = 1.475 + position.y * (.035 + .2 * lit);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.);
        }`,fragmentShader:"varying float lit, along; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), clamp(lit - .7, 0., .6)) * power * (.1 + lit * 3.4) , 1.); }"});let u=new mn(.02,1,.012).translate(0,.5,0),p=new Ai(u,this.crown,to),d=new Ve,v=new Float32Array(to);for(let m=0;m<to;m+=1)v[m]=m,d.rotation.z=-m/to*Math.PI*2,d.position.z=-.225,d.updateMatrix(),p.setMatrixAt(m,d.matrix);u.setAttribute("index",new pn(v,1)),p.frustumCulled=!1,e.add(p),this.front=o,this.mark=new Vt(new Ye(1.5,1.5),new me({uniforms:{color:{value:new Et("#ffb52e")},power:{value:1},time:{value:0}},transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color; uniform float power, time;
          void main() {
            float r = length(v), w = fwidth(r), a = atan(v.y, v.x), c = 0.;
            float t = fract(time / 1.1), near = mix(.62, .15, 1. - pow(1. - t, 3.));
            c += (1. - smoothstep(.006, .006 + w * 1.5, abs(r - near))) * smoothstep(0., .25, t) * (1. - smoothstep(.75, 1., t)) * 2.;
            float cuts = step(.12, abs(fract(a / 1.5707963 + time * .06) - .5)); c += (1. - smoothstep(.009, .009 + w * 1.5, abs(r - .15))) * cuts * 3.;
            c += exp(-r * 9.) * .5 * (.6 + .4 * sin(time * 5.7));
            gl_FragColor = vec4(mix(color, vec3(1.), .4) * c * power, 1.);
          }`})),this.mark.visible=!1,this.mark.renderOrder=3,e.add(this.mark)}glow(t){let{data:e}=this.beds.image;e.fill(0);for(let[n,s]of Object.entries(t)){let r=n==="BULL"?81:n==="25"?80:n==="MISS"?-1:jn.indexOf(Number(n.slice(1)))+20*{S:2,D:3,T:1}[n[0]];r<0||(e.set(s,r*4),n[0]==="S"&&e.set(s,(r-40)*4))}this.beds.needsUpdate=!0}},Wh=(i,t=28)=>new hi(i.map(([e,n])=>new at(e,n)),t).rotateX(Math.PI/2),eo=null;function $1(){if(eo)return eo;let i=new ci;i.moveTo(.004,.63),i.bezierCurveTo(.03,.63,.05,.645,.085,.69),i.bezierCurveTo(.125,.74,.137,.78,.135,.83),i.bezierCurveTo(.133,.88,.12,.905,.095,.905),i.bezierCurveTo(.06,.905,.03,.885,.004,.865);let t=new Lr(i,10).rotateX(Math.PI/2);return eo={point:Wh([[0,0],[.0045,.02],[.0068,.05],[.0068,.2]]),barrel:Wh([[.0068,.19],[.0125,.196],[.0185,.22],[.0205,.25],[.0215,.33],[.0205,.41],[.0165,.455],[.0125,.468],[.0085,.47]]),shaft:Wh([[.0085,.468],[.0115,.476],[.0095,.5],[.0085,.64],[.011,.65],[.0085,.7],[.004,.86],[0,.87]]),flight:t,steel:new Ie({color:"#dfe4ea",metalness:1,roughness:.18}),tungsten:new Ie({color:"#9aa0ab",metalness:1,roughness:.3})},eo.tungsten.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAlong = position.z;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <color_fragment>","float cut = smoothstep(.235, .25, vAlong) * (1. - smoothstep(.41, .425, vAlong)), ring = .5 + .5 * cos(vAlong * 640.); diffuseColor.rgb *= 1. - .62 * cut * ring;").replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + .2 * cut;")},eo}var kl=class{constructor(t){let{point:e,barrel:n,shaft:s,flight:r,steel:o,tungsten:a}=$1(),l=this.group=new nt,c=this.body=new nt;l.add(c),this.color=new Et(t),this.paint=new Ie({color:t,roughness:.42,metalness:.1,emissive:t,emissiveIntensity:.2,side:we}),this.paint.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWing;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWing = position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWing;`).replace("#include <color_fragment>","float far = vWing.x, at = vWing.z - far * .55; float stripe = smoothstep(.748, .752, at) * (1. - smoothstep(.772, .776, at)); diffuseColor.rgb = mix(diffuseColor.rgb * (.55 + 3.2 * far), vec3(.9), stripe * .85);")};let h=new Ie({color:"#101116",roughness:.4});c.add(new Vt(e,o),new Vt(n,a),new Vt(s,h));for(let u=0;u<4;u+=1){let p=new Vt(r,this.paint);p.rotation.z=u*Math.PI/2+Math.PI/4,c.add(p)}for(let u of c.children)u.castShadow=!0,u.receiveShadow=!0;this.trail=new Vt(new Ye(1,1).translate(0,.5,0),new me({uniforms:{color:{value:this.color},power:{value:0}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; void main() { float a = pow(clamp(1. - v.y, 0., 1.), 2.2) * pow(clamp(1. - abs(v.x * 2. - 1.), 0., 1.), 1.6); gl_FragColor = vec4(mix(color, vec3(1.), .35 * a) * a * power, 1.); }",blending:hn,depthWrite:!1,transparent:!0,side:we})),this.trail.rotation.x=Math.PI/2,this.trail.position.z=.7,this.trail.scale.set(.2,3.2,1);let f=this.trail.clone();f.rotation.set(Math.PI/2,Math.PI/2,0),this.trails=[this.trail,f],c.add(...this.trails)}tint(t){this.color.set(t),this.paint.color.set(t),this.paint.emissive.set(t)}fly({x:t,y:e,z:n=0,part:s=1,after:r=9,from:o=[t*.25+.4,e*.25-1.1,9],lean:a=.15,side:l=0,deep:c=.055}){let h=Math.min(1,s),f=Math.sin(h*Math.PI)*.05*(o[2]-n);this.group.position.set(o[0]+(t-o[0])*h,o[1]+(e-o[1])*h+f,o[2]+(n-c-o[2])*h);let u=h<1?0:Math.exp(-r*6.5)*Math.sin(r*62)*.13,p=-Math.atan2(e-o[1]+Math.cos(h*Math.PI)*.05*Math.PI*(o[2]-n),o[2]-n),d=h<1?0:Math.min(1,r*9);this.group.rotation.set(p*(1-d)-a*d+u,l*d+Math.atan2(o[0]-t,o[2]-n)*(1-d),0,"YXZ"),this.body.rotation.z=h*7;let v=h<1?1.6*Math.min(1,h*3):Math.max(0,1.6-r*9);for(let m of this.trails)m.visible=v>0,m.material.uniforms.power.value=v}};var Xh={value:5e-4};function Hl(i,t,e,n=1){let s=new Qi,r=new Ye(t,e,1,n);s.index=r.index;for(let o of["position","uv"])s.setAttribute(o,r.attributes[o]);return s.instanceCount=i,s}var no=(i,t,e)=>{let n=Dl(e);return new pn(Float32Array.from({length:i*t},n),t)},io=class{constructor(t=1600){let e=Hl(t,.075,.115);e.setAttribute("a",no(t,4,3)),e.setAttribute("b",no(t,4,4)),this.count=t,this.uniforms={time:{value:-1},power:{value:1},mode:{value:0},colors:{value:[new Et("#ffb52e"),new Et("#ffffff"),new Et("#4b2bff"),new Et("#ff3d81")]},light:{value:1},spread:{value:1}},this.mesh=new Vt(e,new me({uniforms:this.uniforms,side:we,vertexShader:`
          attribute vec4 a, b; uniform float time, mode, spread; uniform vec3 colors[4]; varying vec3 vC; varying float vFlash, vOn;
          mat3 turn(vec3 axis, float t) { float s = sin(t), c = cos(t); vec3 u = normalize(axis); return mat3(c) + s * mat3(0., u.z, -u.y, -u.z, 0., u.x, u.y, -u.x, 0.) + (1. - c) * outerProduct(u, u); }
          void main() {
            float t = time - a.w * mix(.35, 5., mode); vOn = step(0., t); t = max(t, 0.);
            float side = a.x < .5 ? -1. : 1.; vec3 p;
            if (mode < .5) {
              vec3 from = vec3(side * (6.2 + b.x), ${Y} + .1, -1.5 + b.y * 3.);
              vec3 v = vec3(-side * (3.5 + a.y * 9.) * spread, 10. + a.z * 9., (b.z - .45) * 9.); float k = 1.5;
              p = from + v * (1. - exp(-k * t)) / k; float fall = .55 + b.w * .55; p.y -= fall * (t - (1. - exp(-k * t)) / k);
            } else p = vec3((a.x * 2. - 1.) * 9. * spread, 7.5 - t * (.7 + b.w * .6), -5. + a.y * 11.);
            float sway = t * (1.4 + b.x * 1.6) + b.y * 6.28; p.x += sin(sway) * .22; p.z += cos(sway * .8) * .22;
            float low = ${Y} + .012 + b.z * .01; float down = step(p.y, low); p.y = max(p.y, low);
            mat3 r = turn(vec3(b.x - .5, .35, b.y - .5), t * (3. + b.z * 7.) * (1. - down * .0) + b.w * 6.28);
            if (down > .5) r = turn(vec3(1., 0., 0.), 1.5707963) ;
            vec3 n = r * vec3(0., 0., 1.); vec4 at = viewMatrix * vec4(p + r * (position * (.75 + b.w * .6)), 1.);
            vec3 h = normalize(normalize(vec3(.3, .8, .5)) + normalize(cameraPosition - p)); vFlash = pow(abs(dot(n, h)), 26.) * 7. + .32 + .5 * abs(n.z);
            vC = colors[int(floor(a.z * 3.999))]; gl_Position = vOn > .5 ? projectionMatrix * at : vec4(9., 9., 9., 1.);
          }`,fragmentShader:"uniform float light, power; varying vec3 vC; varying float vFlash; void main() { gl_FragColor = vec4(vC * vFlash * light * power, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0}},so=class{constructor(t=900,e=8){let n=Hl(t,1,1);n.setAttribute("a",no(t,4,e)),n.setAttribute("b",no(t,4,e+1)),this.uniforms={time:{value:-1},from:{value:new F},way:{value:new F(0,1,0)},fast:{value:6},wide:{value:1},fall:{value:5.5},life:{value:1.1},fountain:{value:0},long:{value:3},places:{value:[0,0,0,0,0,0].map(()=>new F)},jets:{value:1},power:{value:1},heat:{value:new Et("#ffb347")},size:{value:1},pixel:Xh},this.mesh=new Vt(n,new me({uniforms:{...this.uniforms},transparent:!0,depthWrite:!1,blending:hn,side:we,vertexShader:`
          attribute vec4 a, b; uniform float time, fast, wide, fall, life, fountain, jets, size, pixel; uniform vec3 from, way, places[6]; uniform float long1; varying float vAge, vAcross, vAlong, vHot, vThin;
          void main() {
            float life1 = life * (.45 + a.w * .75), t = time - b.w * mix(.03, 1., 0.); vec3 start = from;
            if (fountain > .5) { float cycle = life1; float run = time - b.w * life1; if (run < 0.) t = -1.; else t = mod(run, cycle); if (time > long1 && time - t > long1) t = -1.; start = places[int(floor(a.x * jets * .9999))]; }
            vec3 any = vec3(a.x * 2. - 1., a.y * 2. - 1., a.z * 2. - 1.); if (fountain > .5) any = vec3(b.x * 2. - 1., (a.y - .5), b.y * 2. - 1.);
            any = normalize(any + 1e-4) * pow(b.z, .4); vec3 v = (normalize(way + any * wide)) * fast * (.35 + .8 * a.y);
            float k = .9; vec3 p = start + v * (1. - exp(-k * t)) / k; p.y -= .5 * fall * t * t; vec3 now = v * exp(-k * t); now.y -= fall * t;
            float bounce = ${Y} + .01; if (p.y < bounce) { p.y = bounce + (bounce - p.y) * .25; now.y *= -.3; }
            vAge = t / life1; vHot = a.z;
            vec4 at = viewMatrix * vec4(p, 1.); vec3 way1 = (viewMatrix * vec4(now, 0.)).xyz; vec2 d = way1.xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0., 1.);
            float along = .012 + length(now) * (.012 + .022 * b.x) * size, across = .0042 * size * (1.3 - vAge * .8) * (.6 + .8 * b.y); float least = pixel * -at.z * .75; vThin = min(1., across / least); across = max(across, least); at.xy += d * position.y * along + vec2(-d.y, d.x) * position.x * across * 2.;
            vAcross = position.x * 2.; vAlong = position.y + .5; gl_Position = (t < 0. || vAge > 1.) ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,fragmentShader:`
          uniform vec3 heat; uniform float power; varying float vAge, vAcross, vAlong, vHot, vThin;
          void main() { float a = (1. - vAcross * vAcross) * smoothstep(0., .5, vAlong) * smoothstep(1., .92, vAlong) * (1. - vAge * vAge); vec3 c = mix(vec3(1., .93, .8), heat, smoothstep(0., .45, vAge)); c = mix(c, heat * vec3(1., .35, .18), smoothstep(.5, 1., vAge)); gl_FragColor = vec4(c * a * vThin * power * (5. + 26. * vHot * vHot * (1. - vAge)), 1.); }`})),this.mesh.material.uniforms.long1=this.uniforms.long,this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}burst(t,e,n,{fast:s=6,wide:r=1,fall:o=5.5,life:a=1.1,way:l=[0,.2,1],heat:c="#ffb347",power:h=1,size:f=1}={}){let u=this.uniforms;return u.fountain.value=0,u.from.value.set(t,e,n),u.way.value.set(...l),Object.assign(u.fast,{value:s}),Object.assign(u.wide,{value:r}),Object.assign(u.fall,{value:o}),Object.assign(u.life,{value:a}),Object.assign(u.power,{value:h}),Object.assign(u.size,{value:f}),u.heat.value.set(c),this}fountain(t,{fast:e=9,long:n=3,heat:s="#ffd9a0",power:r=1,wide:o=.16,fall:a=5,life:l=1.25}={}){let c=this.uniforms;c.fountain.value=1,t.forEach((h,f)=>c.places.value[f].set(...h)),c.jets.value=t.length,c.way.value.set(0,1,0);for(let[h,f]of Object.entries({fast:e,long:n,power:r,wide:o,fall:a,life:l,size:.9}))c[h].value=f;return c.heat.value.set(s),this}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0}},zl=class{constructor(t=6){let e=Hl(t,1,1);e.setAttribute("place",new pn(new Float32Array(t*4),4)),this.count=t,this.uniforms={time:{value:-1},power:{value:1},tall:{value:4.2},cold:{value:0},color:{value:new Et("#ff7a18")}},this.mesh=new Vt(e,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,side:we,vertexShader:`
          attribute vec4 place; uniform float time, tall; varying vec2 v; varying float vT, vSeed;
          void main() {
            v = uv; vT = time - place.w; vSeed = place.x * 3.7 + place.z; vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
            vec3 p = place.xyz + right * position.x * tall * .62 + vec3(0., (position.y + .5) * tall * 1.15, 0.); gl_Position = vT < 0. || vT > 1.5 ? vec4(9., 9., 9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.);
          }`,fragmentShader:`
          uniform float power, cold; uniform vec3 color; varying vec2 v; varying float vT, vSeed; ${Fi}
          void main() {
            float rise = 1. - exp(-vT * 7.), out1 = smoothstep(.45, 1.35, vT); vec2 p = vec2((v.x - .5) * 2., v.y);
            float curl = cloud(vec2(p.x * 2.2 + vSeed, p.y * 2.6 - vT * 5.5)), fine = cloud(vec2(p.x * 6. - vSeed, p.y * 6. - vT * 9.));
            p.x += (curl - .5) * .75 * p.y; float wide = .11 + .42 * smoothstep(0., .9, p.y) * rise;
            float body = 1. - abs(p.x) / wide; body += (fine - .55) * 1.5 * (.25 + p.y); float top = rise * 1.02 + (curl - .5) * .5;
            float d = smoothstep(.0, .75, body) * smoothstep(top, top - .35, p.y) * smoothstep(0., .03, p.y); d *= 1. - smoothstep(.0, 1., out1 * 1.5 + (fine - .5) * .8 - (1. - p.y) * .2);
            vec3 c = mix(vec3(1., .09, .01), color, smoothstep(.1, .5, d)); c = mix(c, vec3(1., .78, .4), smoothstep(.45, 1., d)); c = mix(c, vec3(.75, .88, 1.) * .4, cold);
            gl_FragColor = vec4(c * d * d * power * mix(9., 2.2, cold), 1.);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}set(t){let{place:e}=this.mesh.geometry.attributes;for(let n=0;n<this.count;n+=1)e.setXYZW(n,t[n]?.[0]??0,Y,t[n]?.[1]??0,t[n]?.[2]??99);return e.needsUpdate=!0,this}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0}},Gl=class{constructor(){this.uniforms={color:{value:new Et("#ffb52e")},power:{value:0},time:{value:0},open:{value:1},count:{value:14}},this.mesh=new Vt(new Ye(1,1),new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color; uniform float power, time, open, count; ${Fi}
          void main() {
            float r = length(v), a = atan(v.y, v.x), s = 0.;
            s += pow(.5 + .5 * sin(a * count + time * .5), 3.) * (.8 + .2 * noise(vec2(a * 3., time * .4))); s += pow(.5 + .5 * sin(a * (count - 5.) - time * .33 + 1.), 5.) * .6;
            float fall = smoothstep(1., .1, r / max(open, .01)); gl_FragColor = vec4(mix(color, vec3(1.), .5 * exp(-r * 5.)) * (s * fall * fall + exp(-r * 6. / max(open, .01)) * 1.4) * power, 1.);
          }`})),this.mesh.renderOrder=2,this.mesh.visible=!1}set(t,e,n,s,r,o=1){this.mesh.visible=r>.003,this.mesh.position.set(t,e,n),this.mesh.scale.setScalar(s),this.uniforms.power.value=r,this.uniforms.open.value=o}},Vl=class{constructor(t=46){let e=Hl(t,1,1);e.setAttribute("a",no(t,4,21)),this.uniforms={time:{value:-1},from:{value:new F},wide:{value:3},reach:{value:3.4},color:{value:new Et("#ffb52e")},second:{value:new Et("#4b2bff")},power:{value:1}},this.mesh=new Vt(e,new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:we,vertexShader:`
          attribute vec4 a; uniform float time, wide, reach; uniform vec3 from; varying vec2 v; varying float vAge, vSeed;
          void main() {
            v = uv; float t = max(time, 0.) - a.w * .08; vAge = t / (1.5 + a.z); vSeed = a.x * 40.; float k = 1. - exp(-t * 3.2), side = a.x * 2. - 1.;
            vec3 p = from + vec3(side * wide + side * k * reach, .12 + k * (.15 + a.z * .5) + t * .1, (a.y - .35) * k * reach); float size = .5 + k * (1.3 + a.w) + t * .25;
            vec4 at = viewMatrix * vec4(p, 1.); at.xy += position.xy * size * vec2(1.3, 1.); gl_Position = t < 0. || vAge > 1. ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,fragmentShader:`
          uniform vec3 color, second; uniform float power; varying vec2 v; varying float vAge, vSeed; ${Fi}
          void main() { vec2 p = v - .5; float n = cloud(p * 3. + vSeed), a = smoothstep(.5, .05, length(p) + (n - .5) * .45) * pow(1. - vAge, 1.6) * smoothstep(0., .06, vAge); gl_FragColor = vec4(mix(second, color, clamp(v.y + n - .5, 0., 1.)) * (.18 + n * .5) * power, a * .42); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}at(t){this.uniforms.time.value=t,this.mesh.visible=t>=0&&t<2.6}};var ro=i=>i.reduce((t,[e,n],s)=>{let[r,o]=i[(s+1)%i.length];return t+e*o-r*n},0)/2,Z1=([i,t],e)=>e.reduce((n,[s,r],o)=>{let[a,l]=e[(o+1)%e.length];return r>t!=l>t&&i<(a-s)*(t-r)/(l-r)+s?!n:n},!1);function J1(i){let t=new DataView(i),e=h=>t.getUint16(h),n=h=>t.getInt16(h),s={};for(let h=0,f=12;h<e(4);h+=1,f+=16){let u=String.fromCharCode(...new Uint8Array(i,f,4));s[u]=t.getUint32(f+8)}let r=new Map,o=s.cmap+t.getUint32(s.cmap+8),a=e(o+6)/2;for(let h=0;h<a;h+=1){let f=e(o+14+h*2),u=e(o+16+(a+h)*2),p=n(o+16+(a*2+h)*2);for(let d=u;d<=f&&d<65535;d+=1)r.set(d,d+p&65535)}let l=new Map;for(let h=0,f=s.kern+18;h<e(s.kern+10);h+=1,f+=6)l.set(e(f)*65536+e(f+2),n(f+4));return{glyph:h=>r.get(h.codePointAt(0)),width:h=>e(s.hmtx+h*4)/1e3,kern:(h,f)=>(l.get(h*65536+f)??0)/1e3,loops:h=>{let f=t.getUint32(s.loca+h*4);if(f===t.getUint32(s.loca+h*4+4))return[];let u=s.glyf+f,p=n(u);u+=10;let d=Array.from({length:p},(b,S)=>e(u+S*2));u+=p*2,u+=2+e(u);let v=d.at(-1)+1,m=[];for(;m.length<v;){let b=t.getUint8(u++);if(m.push(b),b&8)for(let S=t.getUint8(u++);S>0;S-=1)m.push(b)}let g=(b,S)=>{let x=0;return m.map(w=>(w&b?x+=(w&S?1:-1)*t.getUint8(u++):w&S||(x+=n(u),u+=2),x))},_=g(2,16),y=g(4,32),M=0;return d.map(b=>{let S=[];for(let x=M;x<=b;x+=1)S.push([_[x]/1e3,y[x]/1e3]);return M=b+1,S})}}}var K1=160,pi=null;function j1(i){pi??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});let t=`900 ${K1}px "Arial Black", "Segoe UI Black", "Roboto Black", "Noto Sans CJK JP", system-ui, sans-serif`;pi.font=t;let e=pi.measureText(i).width;pi.canvas.width=Math.ceil(e)+48,pi.canvas.height=256,pi.font=t,pi.fillText(i,24,184);let{width:n,height:s,data:r}=pi.getImageData(0,0,pi.canvas.width,256),o=(d,v)=>r[(v*n+d)*4+3]/255-.5,a=new Map,l=([d,v])=>`${d.toFixed(2)},${v.toFixed(2)}`,c=(d,v)=>Math.abs(d-v)<1e-9?.5:d/(d-v);for(let d=0;d<s-1;d+=1)for(let v=0;v<n-1;v+=1){let[m,g,_,y]=[o(v,d),o(v+1,d),o(v+1,d+1),o(v,d+1)],M=(m>0)+(g>0)*2+(_>0)*4+(y>0)*8;if(M===0||M===15)continue;let b=[v+c(m,g),d],S=[v+1,d+c(g,_)],x=[v+c(y,_),d+1],w=[v,d+c(m,y)],R=[[],[w,b],[b,S],[w,S],[S,x],[w,b,S,x],[b,x],[w,x],[x,w],[x,b],[b,S,x,w],[x,S],[S,w],[S,b],[b,w]][M];for(let E=0;E<R.length;E+=2)a.set(l(R[E]),R[E+1])}let h=[];for(;a.size;){let[d]=a.keys(),v=[];for(;a.has(d);){let m=a.get(d);a.delete(d),v.push(m),d=l(m)}v.length>8&&h.push(Q1([...v,v[0]]).slice(0,-1))}let f=.7/116,u=h.filter(d=>d.length>2).map(d=>d.map(([v,m])=>[(v-24)*f,(184-m)*f])),p=[...u].sort((d,v)=>Math.abs(ro(v))-Math.abs(ro(d)))[0];return{loops:p&&ro(p)>0?u.map(d=>[...d].reverse()):u,width:e*f}}function Q1(i,t=.4){if(i.length<3)return i;let e=i.reduce((s,r,o)=>Math.hypot(r[0]-i[0][0],r[1]-i[0][1])>s[0]?[Math.hypot(r[0]-i[0][0],r[1]-i[0][1]),o]:s,[0,0])[1],n=(s,r)=>{let[o,a]=i[s],[l,c]=i[r],h=Math.hypot(l-o,c-a)||1,[f,u]=[t,0];for(let p=s+1;p<r;p+=1){let d=Math.abs((l-o)*(a-i[p][1])-(o-i[p][0])*(c-a))/h;d>f&&([f,u]=[d,p])}return u?[...n(s,u).slice(0,-1),...n(u,r)]:[i[s],i[r]]};return[...n(0,e).slice(0,-1),...n(e,i.length-1)]}function t_(i,{deep:t=.2,edge:e=.022,steps:n=4,flat:s=!1}={}){let[r,o]=[[],[]],a=[[],[]],l=(d,v,m,g,_,y)=>(r.push(d,v,m),o.push(g,_,y),r.length/3-1),c=t/2,h=[];for(let d of i){let v=d.length,g=d.map(([M,b],S)=>{let[x,w]=d[(S+1)%v],R=Math.hypot(x-M,w-b)||1;return[(x-M)/R,(w-b)/R]}).map(([M,b])=>[-b,M]),_=d.map((M,b)=>{let[S,x]=[g[(b+v-1)%v],g[b]],[w,R]=[S[0]+x[0],S[1]+x[1]],E=Math.hypot(w,R)||1,C=S[0]*x[0]+S[1]*x[1],N=Math.min(2.2,1/Math.max(.3,Math.sqrt((1+C)/2))),P=[w/E,R/E];return{move:[P[0]*N,P[1]*N],soft:C>.72,middle:P,a:S,b:x}}),y=[[0,-c,0,1,0]];for(let M=0;M<=n;M+=1){let b=M/n*(Math.PI/2);y.push([e*(1-Math.cos(b)),c-e+e*Math.sin(b),1,Math.cos(b),Math.sin(b)])}if(h.push(d.map(([M,b],S)=>[M-_[S].move[0]*e,b-_[S].move[1]*e])),!s)for(let M=0;M<v;M+=1){let b=(M+1)%v,[S,x]=[_[M],_[b]],w=S.soft?S.middle:S.b,R=x.soft?x.middle:x.a,E=null;for(let[C,N,P,U,z]of y){let k=l(d[M][0]-S.move[0]*C,d[M][1]-S.move[1]*C,N,w[0]*U,w[1]*U,z),L=l(d[b][0]-x.move[0]*C,d[b][1]-x.move[1]*C,N,R[0]*U,R[1]*U,z);E&&a[P===1&&N>c-e+1e-6?0:1].push(E[0],k,E[1],k,L,E[1]),E=[k,L]}}}let f=h.filter(d=>ro(d)<0),u=h.filter(d=>ro(d)>=0);for(let d of f){let v=u.filter(b=>Z1(b[0],d)),m=[[...d].reverse(),...v.map(b=>[...b].reverse())],g=Cn.triangulateShape(m[0].map(([b,S])=>new at(b,S)),m.slice(1).map(b=>b.map(([S,x])=>new at(S,x)))),_=m.flat(),y=_.map(([b,S])=>l(b,S,c,0,0,1));for(let[b,S,x]of g)a[0].push(y[b],y[S],y[x]);if(s)continue;let M=_.map(([b,S])=>l(b,S,-c,0,0,-1));for(let[b,S,x]of g)a[1].push(M[b],M[x],M[S])}let p=new ze;return p.setAttribute("position",new fn(new Float32Array(r),3)),p.setAttribute("normal",new fn(new Float32Array(o),3)),p.setIndex([...a[0],...a[1]]),p.addGroup(0,a[0].length,0),a[1].length&&p.addGroup(a[0].length,a[1].length,1),p.computeBoundingSphere(),p}var Wl=class{constructor(t){this.font=J1(t),this.made=new Map,this.others=new Map}outline(t){let e=this.font.glyph(t);return e!==void 0?{loops:this.font.loops(e),width:this.font.width(e),glyph:e}:(this.others.has(t)||this.others.set(t,j1(t)),this.others.get(t))}body(t,e={}){let n=`${t}|${JSON.stringify(e)}`;if(!this.made.has(n)){let{loops:s}=this.outline(t),r=s.map(o=>o.map(([a,l])=>[a/.7,l/.7]));this.made.set(n,r.length?t_(r,e):null)}return this.made.get(n)}line(t,e=0){let n=[],s=0,r;for(let o of t){let{width:a,glyph:l}=this.outline(o);r!==void 0&&l!==void 0&&(s+=this.font.kern(r,l)/.7),n.push({sign:o,x:s,width:a/.7}),s+=a/.7+e,r=l}return{signs:n,width:Math.max(0,s-e)}}destroy(){for(let t of this.made.values())t?.dispose();this.made.clear()}};function*e_(i){let[t,e]=[128,64],n=new Float32Array(t*e*4),s=(c,h,f,u)=>{let p=d=>1/(1+Math.exp(-d/u));return p(c-h)*p(f-c)},r=[[.02,.1,.25,.75,9,8.6,8.2],[.88,.97,.3,.7,9,8.6,8.2],[.16,.19,-.5,.9,7,7.6,9.5],[.8,.83,-.5,.9,9.5,7.8,5.4],[.27,.33,.1,.5,2.6,3,4.6],[.66,.72,.05,.45,4.6,3.2,2],[.42,.45,-.2,.8,3,3,3.4],[.55,.58,-.2,.8,3,3,3.4]];for(let c=0;c<e;c+=1)for(let h=0;h<t;h+=1){let[f,u]=[(h+.5)/t,1-(c+.5)/e*2],p=u>0?.012+2.1*s(u,.42,.86,.035)+.22*Math.pow(u,.8):.012+.34*Math.exp(-Math.abs(u+.3)*5),d=u>0?[p,p*1.02,p*1.1]:[p*1.15,p*.82,p*.5];for(let[v,m,g,_,...y]of r){let M=s(f,v,m,.004)*s(u,g,_,.02);y.forEach((b,S)=>d[S]+=b*M)}n.set([...d,1],((e-1-c)*t+h)*4)}let o=new li(n,t,e,un,Ke);o.mapping=ns,o.magFilter=o.minFilter=Ne,o.colorSpace=Si,o.needsUpdate=!0,yield;let a=new Ws(i);a.compileEquirectangularShader(),yield;let l=a.fromEquirectangular(o);return o.dispose(),a.dispose(),l}var Xl=class{constructor(t,e,{quality:n=3}={}){Object.assign(this,{canvas:t,font:e}),this.quality=n,this.width=this.height=0}*steps(){let{canvas:t,quality:e,font:n}=this,s=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!s)throw new Error("this browser has no WebGL 2");yield;let r=this.renderer=new Sl({canvas:t,context:s,antialias:!1,alpha:!1,stencil:!1,depth:!1});r.outputColorSpace=Si,r.shadowMap.enabled=e>0,r.shadowMap.type=ts,r.setClearColor("#000",1),yield,this.film=new Al(r,{samples:e>1?4:0}),this.letters=new Wl(n);let o=this.scene=new $i;yield,this.world=yield*e_(r),yield,o.environment=this.world.texture,o.environmentIntensity=.5,this.camera=new qe(24,1,.2,80),this.key=new Or("#fff3dd",40,0,.36,.55,0),this.key.position.set(1.6,6.6,7.4),this.key.castShadow=e>0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-4e-4,this.key.shadow.radius=2.4,this.key.shadow.camera.near=2,this.key.shadow.camera.far=20,this.left=new Bs("#ffffff",.6),this.left.position.set(-6,3,-2),this.right=new Bs("#ffffff",.6),this.right.position.set(6,2.4,-2.4),o.add(this.key,this.key.target,this.left,this.right),yield,this.floor=new El,this.wall=new Rl,this.tubes=new Cl,this.rig=new Il,yield,this.crowd=new Pl(e>2?3e3:e>1?1600:800),this.haze=new Ll,yield,this.board=new Bl(this.letters),yield,o.add(this.floor.mesh,this.wall.group,this.tubes.mesh,this.rig.group,this.crowd.mesh,this.haze.mesh,this.board.group),this.darts=[0,1,2].map(()=>{let a=new kl("#ffb52e");return a.group.visible=!1,this.board.group.add(a.group),a}),this.panel=new qh(e),o.add(this.panel.group),this.props=new nt,o.add(this.props),yield,this.view={from:new F(0,0,9),to:new F(0,0,0),roll:0,fov:24,shake:0}}size(t,e,n){let[s,r]=[Math.max(2,Math.round(t*n)),Math.max(2,Math.round(e*n))];s===this.width&&r===this.height||(Object.assign(this,{width:s,height:r}),this.renderer.setPixelRatio(1),this.renderer.setSize(s,r,!1),this.film.size(s,r),this.floor.size(s/2,r/2),this.camera.aspect=s/r,this.camera.updateProjectionMatrix())}async warm(t){let{renderer:e,scene:n,camera:s}=this,r=[];n.traverse(l=>l.material&&r.push(l));let o=r.map(l=>l.visible);for(let l of r)l.visible=!0;for(let l of r)l.visible=!1;let a=new Set;for(let l of r){let c=[l.material].flat().map(h=>h.uuid).join();a.has(c)||(a.add(c),l.visible=!0,await e.compileAsync(n,s),l.visible=!1,await t())}await this.film.warm(t),r.forEach((l,c)=>l.visible=o[c])}beauty({edges:t=4,haze:e=!0,mirror:n=!0}={}){this.film.smooth(t),this.haze.mesh.visible=e,this.floor.uniforms.on.value=n?1:0,this.renderer.shadowMap.needsUpdate=!0}draw(t){let{camera:e,view:n,film:s,floor:r,renderer:o,scene:a}=this;if(e.fov=n.fov,Xh.value=2*Math.tan(n.fov*Math.PI/360)/this.height,e.position.copy(n.from),e.up.set(Math.sin(n.roll),Math.cos(n.roll),0),e.lookAt(n.to),n.shake>0){let f=(u,p)=>Math.sin(t*u)*Math.sin(t*p+1.3);e.rotation.x+=f(61,23)*n.shake*.02,e.rotation.y+=f(53,29)*n.shake*.02,e.rotation.z+=f(47,19)*n.shake*.014}e.updateProjectionMatrix(),e.updateMatrixWorld();for(let f of[this.wall,this.tubes,this.crowd,this.haze,r])f.uniforms.time.value=t;this.rig.shared.time.value=t,this.board.crown.uniforms.time.value=t,s.set.time.value=t%97;let[l,c]=[this.board.group,this.panel.group],h=[l.visible,c.visible];this.bare&&(l.visible=c.visible=!1),o.shadowMap.autoUpdate=!this.bare&&!this.still,r.reflect(o,a,e,[this.crowd.mesh,this.haze.mesh]),s.draw(a,e),[l.visible,c.visible]=h}destroy(){this.scene.traverse(t=>{t.geometry?.dispose?.();for(let e of[t.material].flat())e?.dispose?.()}),this.letters.destroy(),this.film.destroy(),this.floor.mirror.dispose(),this.world.dispose(),this.panel.destroy(),this.renderer.dispose()}},qh=class i{constructor(t){this.group=new nt,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=8,this.pen=this.canvas.getContext("2d"),this.texture=null,this.quality=t,this.uniforms={map:{value:null},power:{value:1},color:{value:new Et("#ffb52e")},off:{value:0},time:{value:0},shape:{value:[1,1]}},this.glass=new Vt(new Ye(1,1),new me({uniforms:this.uniforms,vertexShader:"varying vec2 v; varying vec3 vN, vS; void main() { v = uv; vec4 at = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at; }",fragmentShader:`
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
          }`}));let e=new Ie({color:"#1a1c22",metalness:.9,roughness:.32});this.rim=new me({uniforms:{color:this.uniforms.color,power:{value:1}},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .3) * 3.6 * power, 1.); }"}),this.edges=[],this.box=n=>{let s=new Vt(i.cube(),n);return this.group.add(s),this.edges.push(s),s},this.back=this.box(e),this.lines=[this.box(this.rim),this.box(this.rim)],this.legs=[this.box(e),this.box(e)],this.group.add(this.glass)}static cube(){return i.shape??=new mn(1,1,1),i.shape}size(t,e,n){this.width=t,this.height=e,this.glass.scale.set(t,e,1),this.uniforms.shape.value=[t,e],this.back.scale.set(t+.09,e+.09,.1),this.back.position.z=-.056;for(let[o,a]of this.lines.entries())a.scale.set(t+.09,.014,.012),a.position.set(0,(o?1:-1)*(e/2+.026),.004);let[s,r]=[Math.max(8,Math.round(n*t)),Math.max(8,Math.round(n*e))];this.canvas.width===s&&this.canvas.height===r&&this.texture||(this.canvas.width=s,this.canvas.height=r,this.texture?.dispose(),this.texture=new Ri(this.canvas),this.texture.colorSpace=Je,this.texture.minFilter=Bn,this.texture.anisotropy=8,this.uniforms.map.value=this.texture)}shown(){this.texture.needsUpdate=!0}stand(t,e,n,s){this.group.position.set(t,e,n),this.group.rotation.y=s;let r=e-this.height/2-Y;for(let[o,a]of this.legs.entries())a.scale.set(.09,Math.max(.01,r),.05),a.position.set((o?1:-1)*this.width*.34,-this.height/2-r/2,-.09),a.visible=r>.05}destroy(){this.texture?.dispose()}},ql=class{constructor(t){this.letters=t,this.group=new nt,this.uniforms={color:{value:new Et("#ffb52e")},power:{value:1}},this.face=new Ie({color:"#cfd3da",metalness:1,roughness:.2}),this.face.onBeforeCompile=e=>{Object.assign(e.uniforms,{uGlow:this.uniforms.color,uPower:this.uniforms.power}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; varying vec3 vOwnN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOwn = position; vOwnN = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; varying vec3 vOwnN; uniform vec3 uGlow; uniform float uPower;`).replace("#include <emissivemap_fragment>","float front = smoothstep(.94, .995, normalize(vOwnN).z); totalEmissiveRadiance += (mix(uGlow * 1.05, vec3(1.02, 1.0, .96), smoothstep(-.05, .72, vOwn.y)) * 1.12 * front + uGlow * .12) * uPower;")},this.side=new Ie({color:"#30333c",metalness:1,roughness:.28}),this.slots=[],this.text=null}mesh(t){let e=this.letters.body(t,{deep:.17,edge:.03,steps:4});if(!e)return null;let n=new Vt(e,[this.face,this.side]);return n.castShadow=!1,n}set(t,e=!1){if(t===this.text)return;let{signs:n,width:s}=this.letters.line(t,.035);this.width=s;let r=this.slots;this.slots=n.map(({sign:o,x:a,width:l},c)=>{let h=r[r.length-(n.length-c)],f=h&&h.sign===o,u=f?h:{sign:o,group:new nt,at:0,before:null};if(!f){let p=this.mesh(o);p&&(p.position.set(-l/2,-.5,0),u.group.add(p)),this.group.add(u.group),e?(u.at=-.001,u.wait=(n.length-1-c)*.03,u.before=h?.group??null,u.group.visible=!1):h&&this.group.remove(h.group)}return u.x=a+l/2,f&&(r[r.indexOf(h)]=null),u});for(let o of r)o&&(o.before&&this.group.remove(o.before),this.slots.some(a=>a.before===o.group)||this.group.remove(o.group));this.text=t,this.place()}place(){for(let t of this.slots)t.group.position.x=t.x-this.width/2}move(t){let e=!1;for(let n of this.slots){if(n.at===0)continue;e=!0,n.at=Math.min(0,n.at)-t;let s=(-n.at-n.wait)/.26;if(s<0)continue;let r=Math.min(1,s/.45),o=Math.min(1,Math.max(0,(s-.3)/.7));n.before&&(n.before.rotation.x=-r*r*1.7,n.before.visible=r<1);let a=1-Math.pow(1-o,3)*Math.cos(o*5.2);n.group.visible=s>.3,n.group.rotation.x=(1-a)*1.7,s>=1&&(n.at=0,n.group.rotation.x=0,n.before&&this.group.remove(n.before),n.before=null)}return e}};var Ld='"Big Show", "Arial Black", "Segoe UI Black", system-ui, sans-serif',$e="#f5f7fc",Qn="rgba(222,228,245,.62)",oo="rgba(222,228,245,.16)",wn=(i,t,e)=>{let n=o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)),[s,r]=[n(i),n(t)];return`#${s.map((o,a)=>Math.round(o+(r[a]-o)*e).toString(16).padStart(2,"0")).join("")}`},Te=(i,t)=>`${i}${Math.round(Math.max(0,Math.min(1,t))*255).toString(16).padStart(2,"0")}`,as=class{constructor(t){this.c=t,this.widths=new Map}measure(t,e,n=0){let s=`${e}|${t}`,r=this.widths.get(s);return r===void 0&&(this.c.font=`${e} 100px ${Ld}`,this.c.letterSpacing="0px",r=this.c.measureText(t).width/100,this.widths.size>600&&this.widths.clear(),this.widths.set(s,r)),r+n*[...t].length}text(t,e,n,s,{weight:r=900,color:o=$e,align:a="left",max:l=1/0,spacing:c=0,narrow:h=.8,small:f=.62,glow:u=0}={}){let p=String(t).toLocaleUpperCase();if(!p)return 0;let{c:d}=this,v=s/.7,m=this.measure(p,r,c)*v,g=1;if(m>l&&(g=Math.max(h,l/m),m*g>l)){let y=Math.max(f,l/(m*g));v*=y,m*=y;let M=new RegExp("\\p{L}","u").test(p)?5:1/0;for(;m*g>l*1.005&&[...p].length>M;)p=`${[...p].slice(0,p.endsWith("\u2026")?-2:-1).join("").trimEnd()}\u2026`,m=this.measure(p,r,c)*v;m*g>l*1.005&&(v*=l/(m*g),m=l/g)}let _=m*g;return d.save(),d.translate(e-(a==="center"?_/2:a==="right"?_:0),n+v*.35),d.scale(g,1),d.font=`${r} ${v}px ${Ld}`,d.letterSpacing=`${c*v}px`,d.textAlign="left",d.textBaseline="alphabetic",u&&(d.shadowColor=typeof o=="string"?o:$e,d.shadowBlur=u),d.fillStyle=o,d.fillText(p,0,0),d.restore(),_}wide(t,e,{weight:n=900,max:s=1/0,spacing:r=0}={}){return Math.min(s,this.measure(String(t).toLocaleUpperCase(),n,r)*e/.7)}fill(t,e,n,s,r){this.c.fillStyle=r,this.c.fillRect(t,e,n,s)}round(t,e,n,s,r,o,{line:a=0}={}){let{c:l}=this;l.beginPath(),l.roundRect(t,e,Math.max(0,n),Math.max(0,s),Math.max(0,Math.min(r,n/2,s/2))),a?(l.lineWidth=a,l.strokeStyle=o,l.stroke()):(l.fillStyle=o,l.fill())}plate(t,e,n,s,r,o=.26){let{c:a}=this,l=s*o;a.beginPath(),a.moveTo(t+l,e),a.lineTo(t+n,e),a.lineTo(t+n-l,e+s),a.lineTo(t,e+s),a.closePath(),a.fillStyle=r,a.fill()}across(t,e,n,...s){let r=this.c.createLinearGradient(t,e,t+n,e);return s.forEach((o,a)=>r.addColorStop(s.length>1?a/(s.length-1):0,o)),r}down(t,e,n,...s){let r=this.c.createLinearGradient(t,e,t,e+n);return s.forEach((o,a)=>r.addColorStop(s.length>1?a/(s.length-1):0,o)),r}line(t,e,n,{cap:s="butt",join:r="miter"}={}){let{c:o}=this;o.beginPath(),t.forEach(([a,l],c)=>c?o.lineTo(a,l):o.moveTo(a,l)),Object.assign(o,{lineWidth:e,strokeStyle:n,lineCap:s,lineJoin:r}),o.stroke()}ring(t,e,n,s,r,o=0,a=Math.PI*2){let{c:l}=this;l.beginPath(),l.arc(t,e,Math.max(0,n),o,a),Object.assign(l,{lineWidth:s,strokeStyle:r,lineCap:"butt"}),l.stroke()}disc(t,e,n,s){let{c:r}=this;r.beginPath(),r.arc(t,e,Math.max(0,n),0,Math.PI*2),r.fillStyle=s,r.fill()}heart(t,e,n,s,{line:r=0}={}){let{c:o}=this;o.beginPath(),o.moveTo(t,e+n),o.bezierCurveTo(t-n*1.5,e+n*.02,t-n*1.05,e-n*1.02,t-n*.5,e-n*.92),o.bezierCurveTo(t-n*.2,e-n*.88,t,e-n*.68,t,e-n*.5),o.bezierCurveTo(t,e-n*.68,t+n*.2,e-n*.88,t+n*.5,e-n*.92),o.bezierCurveTo(t+n*1.05,e-n*1.02,t+n*1.5,e+n*.02,t,e+n),r?Object.assign(o,{lineWidth:r,strokeStyle:s}).stroke():Object.assign(o,{fillStyle:s}).fill()}};var Yh=i=>/\d/.test(i),ao=new Map;function Dd(i,t,e){let n=JSON.stringify([i,e.toFixed(2),t("W").toFixed(3)]);return ao.has(n)||(ao.size>200&&ao.clear(),ao.set(n,n_(i,s=>[...s].reduce((r,o)=>r+t(o),0)<=e))),ao.get(n)}function n_(i,t){let e=(r,o=1/0)=>{if(t(r))return{text:r};let a=[...r],l=i.filter(u=>u!==r).map(u=>u.toLowerCase()),c=u=>!(Yh(a[u-1])&&Yh(a[u]??"")),h=(u,p)=>a.slice(u,p).join(""),f=null;for(let u=Math.min(o,a.length-1);u>0;u-=1){if(!/[\p{L}\p{N}]/u.test(a[u-1])||!c(u)||!t(`${h(0,u)}.`))continue;let p=l.filter(d=>d.startsWith(h(0,u).toLowerCase()));if(!p.length)return{text:`${h(0,u)}.`};for(let d=u;d<a.length;d+=1){if(a[d]===" "||!c(d))continue;let v=a[d-1]===" ";for(let m=a.length;m>d;m-=1){let[g,_]=[m===a.length,h(d,m)];if(!c(m)||!v&&!(g&&(m-d>1||Yh(_))))continue;let y=u+m-d+(v?3:0)+(g?2:0),M=`${h(0,u)}.${v?" ":""}${_}${g?"":"."}`;if(y<=(f?.worth??0)||!t(M))continue;let b=_.toLowerCase();p.some(S=>g?S.endsWith(b):S.includes(b,u))||(f={text:M,head:u,worth:y})}}}return f},n=i.map(r=>e(r)),s=Math.min(...n.map(r=>r?.head??1/0));return n.map((r,o)=>(r?.head>s?e(i[o],s):r)?.text??null)}var mi="#07080c",Jh={bust:"#ff4a4a",paused:"#ff4a4a",aim:$e};function Yl(i,t,e,n,{solid:s=!1,blocks:r=1}={}){i.c.clearRect(0,0,t,e);let o=Math.min(t*.045,e*.07),a={x:o,y:o,w:t-o*2,h:e-o*2};return n.tense?s_(i,a,n,s):n.kind==="killer"?f_(i,a,n):n.rows?c_(i,a,n,r):n.throws?m_(i,a,n):n.card?p_(i,a,n):i_(i,a,n,s)}function ti(i,t,{name:e},n,s,r,{max:o,narrow:a=.8,small:l=.62,...c}){if(i.wide(e,r)*a*l<=o)return i.text(e,n,s,r,{max:o,narrow:a,small:l,...c});let f=(t.throws??t.sides).map(u=>u.name);for(let u of[1.18,1,.8,.6,.45]){let p=Dd(f,d=>i.wide(d,1),o/(r*a*l*u))[f.indexOf(e)];if(p)return i.text(p,n,s,r,{max:o,narrow:a,small:l*Math.min(1,u),...c})}return i.text(e,n,s,r,{max:o,narrow:a,small:l,...c})}function i_(i,{x:t,y:e,w:n,h:s},r,o){let{sides:a,up:l,alone:c}=r,h=n/s<1.05,f=c?[]:a.length===2?a.filter(g=>g!==l):a,u=f.length?h?f.length>4?2:1:f.length<=4?f.length:Math.ceil(f.length/2):0,p=u?Math.ceil(f.length/u):0,d=Math.min(n,s)*.024,v=p?h?Math.min(.5,(a.length===2?.17:.105)*p):[0,a.length===2?.2:.25,.4][p]:0,m={x:t,y:e+s*(1-v),w:n,h:s*v};return f.forEach((g,_)=>{let[y,M]=[(n-d*(u-1))/u,(m.h-d*(p-1))/p];a_(i,t+_%u*(y+d),m.y+Math.floor(_/u)*(M+d),y,M,g,r)}),o_(i,{x:t,y:e,w:n,h:s-m.h-(p?d*1.6:0)},r,{solid:o,slim:h})}function s_(i,{x:t,y:e,w:n,h:s},r,o){let{color:a}=r.up,l=s*.13;ti(i,r,r.up,t,e+l/2,l*.62,{color:a,max:n*.52}),i.text(r.say[r.tense],t+n,e+l/2,l*.42,{align:"right",weight:600,color:$e,max:n*.44,spacing:.1}),i.fill(t,e+l*1.12,n,Math.max(2,s*.006),Te(a,.8));let c=r.number,h=r.chips.length?r.chips:r.target?[r.target]:[],f=e+l*1.5,u={h:e+s-f,w:n*(h.length?.6:1)},p=null;if(c!==null){let d=Math.min(u.h*.8,u.w/Math.max(1.4,i.wide(c,1)));p={x:t+d*.02,y:f+u.h/2,size:d,text:c,color:a},o||Bd(i,p)}if(h.length){let d=c===null?t:Math.max(t+n*.5,p.x+i.wide(c,p.size)+n*.05),v=t+n-d,m=Math.min(u.h*.34,v/Math.max(1.7,i.wide(h[0],1)*1.35));i.plate(d,f+u.h/2-m*.95,v,m*1.9,a,.16),i.text(h[0],d+v/2,f+u.h/2,m,{align:"center",color:mi,max:v*.8})}return p}function Fd(i,t,e,n,s,r,o,{max:a=n}={}){let l=s*.56,c=Math.min(a-s*.9,i.wide(r.name,l)),h=c+s*.95;return i.plate(t,e,h,s,i.across(t,e,h,r.color,wn(r.color,"#ffffff",.32))),ti(i,o,r,t+s*.48,e+s*.5,l,{color:mi,max:c*1.01}),h}function r_(i,t,e,n,s,r){let o=t+n,a=s*.56;for(let[l,c]of r){let h=i.wide(c,a)+i.wide(l,a,{weight:600})+a*.3;if(o-h<t+a*.6)break;i.text(c,o,e+s/2,a,{align:"right"}),i.text(l,o-i.wide(c,a)-a*.3,e+s/2,a,{weight:600,color:Qn,align:"right"}),o-=h+a*1.1}}function Nd(i,t,e,n,s,r){let o=s*.14;if(r)i.plate(t,e,n,s,"rgba(222,228,245,.15)",.14);else{let a=Math.max(1.5,s*.035);i.c.beginPath(),i.c.moveTo(t+o,e+a/2),i.c.lineTo(t+n-a/2,e+a/2),i.c.lineTo(t+n-o,e+s-a/2),i.c.lineTo(t+a/2,e+s-a/2),i.c.closePath(),i.c.lineWidth=a,i.c.strokeStyle=oo,i.c.stroke()}i.text(r,t+n/2,e+s/2,s*.54,{align:"center",max:n*.8,small:.45})}var Zh=(i,t,e,[n],s)=>Math.min(e*(s?.47:.8),t/(i.wide(n,1)+.86));function $h(i,t,e,n,s,{beds:r,leaves:o},a,l){let c=l?Jh.paused:a,[h,...f]=r,u=[f.join("  "),o].filter(Boolean).join("  "),p=Zh(i,n,s,r,u),d=Math.min(p*.62,s*.3),v=p+(u?d*1.6:0),m=e+(s-v)/2,{c:g}=i;if(l)for(let _ of[0,.32])i.fill(t+p*_,m,p*.2,p,c);else g.beginPath(),g.moveTo(t,m+p*.14),g.lineTo(t+p*.56,m+p*.5),g.lineTo(t,m+p*.86),g.closePath(),g.fillStyle=c,g.fill();i.text(h,t+p*.82,m+p/2,p,{color:wn(c,"#ffffff",l?.1:.35),max:n-p*.82,small:.4}),i.text(u,t+p*.82,m+v-d/2,d,{color:"rgba(245,247,252,.85)",max:n-p*.82,narrow:.7,small:.5})}function Od(i,t,e,n,s,{at:r,of:o},a){let l=Math.min(n/o/3,s*.6),c=(n-l*(o-1))/o;for(let h=0;h<o;h+=1)i.fill(t+h*(c+l),e,c,s,h<r-1?Te(a,.75):h===r-1?$e:oo)}function o_(i,{x:t,y:e,w:n,h:s},r,{solid:o,slim:a}){let{up:l,noteKind:c}=r,{color:h}=l,f=Math.min(s*(a?.17:.18),n*.13),u=t+Fd(i,t,e,n,f,l,r,{max:n*(r.stats.length||r.legs?.56:1)})+f*.22,p=[...r.sets?[l.sets]:[],...r.legs?[l.legs]:[]];p.forEach((C,N)=>{lo(i,u,e,f,C,h,N===0&&p.length>1),u+=f*1.12}),r_(i,u,e,t+n-u,f,r.stats);let d=e+s;if(r.steps){let{at:C,of:N,label:P,more:U}=r.steps,z=Math.max(3,s*.028);d-=z,Od(i,t,d,n,z,r.steps,h);let k=f*.5;(P||U)&&s>150?(d-=k*1.75,i.text(`${U||P} ${C}/${N}`,t,d+k*.85,k,{weight:600,color:Qn})):d-=k*.35}if(r.note&&!(r.paused&&r.slots.length)){let C=Math.min(f*.62,s*.12),N=Jh[c]??(c==="won"?h:Qn);d-=C*1.5,i.text(i.wide(r.note,C)>n*1.25?r.short:r.note,t,d+C*.85,C,{color:N,max:n,narrow:.7,small:.5})}let v={y:e+f+s*.06,h:0};v.h=d-v.y-(r.steps||r.note?0:s*.02);let{slots:m,number:g,advice:_}=r,y=a||n/v.h<1.35,M=Math.min(n,s)*.022,b={x:t,y:v.y,w:n,h:v.h},S=(C,N,P,U)=>{let z=(P-M*(m.length-1))/m.length;m.forEach((k,L)=>Nd(i,C+L*(z+M),N,z,U,k))};if(m.length&&y){let C=Math.min(v.h*.3,n*.17);S(t,v.y+v.h-C,n,C),b={...b,h:v.h-C-M*1.4}}else if(m.length){let C=g===null?n*.5:Math.min(n*.36,v.h*.85),N=g===null?0:Math.min(n-C-M*2.4,v.h*.98*i.wide(g,1)),P=Math.min(n-N-M*2.4,v.h*1.45),U=t+n-P;if(_){let z=Math.min(v.h*.28,P*.2);S(U,v.y,P,z),$h(i,U,v.y+z+M*2,P,v.h-z-M*2,_,h,r.paused)}else{let z=(v.h-M*(m.length-1))/m.length;m.forEach((k,L)=>Nd(i,U,v.y+L*(z+M),P,z,k))}b={...b,w:n-P-M*2.4}}if(g===null)return null;let x=0;r.label&&(x=Math.min(f*.62,b.h*.2),i.text(r.label,t,b.y+x*.5,x,{weight:600,color:Qn,max:b.w}),x*=1.5);let w=Math.min((b.h-x)*.94,b.w/Math.max(1,i.wide(g,1))),R=b.y+x+(b.h-x)/2;if(_&&y){let C=t+i.wide(g,w)+M*3,N=b.h-x,P=Math.max((N-w)*.8,N*.22),U=_.beds.length>1||_.leaves;Zh(i,t+n-C,N,_.beds,U)>Zh(i,n,P,_.beds,U)*.7?$h(i,C,b.y+x,t+n-C,N,_,h,r.paused):(w=Math.min(w,N-P),R=b.y+x+(N-P)/2,$h(i,t,b.y+b.h-P,n,P,_,h,r.paused))}let E={x:t+w*.01,y:R,size:w,text:g,color:h};return o||Bd(i,E),E}function Bd(i,{x:t,y:e,size:n,text:s,color:r}){let o=Math.max(1,n*.028);i.text(s,t+o*1.4,e+o*1.4,n,{color:wn(r,"#000000",.62)}),i.text(s,t,e,n,{color:r,glow:n*.06}),i.text(s,t,e,n,{color:wn(r,"#ffffff",.75)}),i.text(s,t,e+n*.012,n,{color:i.down(0,-n,n,"#ffffff","#fffaf0",wn(r,"#ffffff",.45),r)})}function a_(i,t,e,n,s,r,o){let{color:a,up:l}=r,{c}=i;c.save(),r.out&&(c.globalAlpha=.35),i.fill(t,e,n,s,l?i.across(t,e,n,Te(a,.62),Te(a,.2)):"rgba(222,228,245,.065)");let h=Math.max(3,Math.min(n*.02,s*.08));i.fill(t,e,h,s,a);let[f,u]=[t+h+Math.min(n*.05,s*.22),t+n-Math.min(n*.045,s*.2)],p=l&&o.sides.length>2?(n>s*4||s>n*.42)&&o.gain?o.gain:"\u25B6":r.score??"\u2013",d=s<=n*.42&&n<s*4.4,v=d?[]:[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]];if(s>n*.42){let m=Math.min(s*.22,n*.15),g=m*1.55;ti(i,o,r,f,e+s*.26,m,{color:$e,max:u-f-v.length*g*1.1}),v.forEach((_,y)=>lo(i,u-(v.length-y)*g*1.08+g*.08,e+s*.26-g/2,g,_,a,y===0&&v.length>1)),i.text(p,f,e+s*.69,Math.min(s*.4,n*.3),{max:u-f})}else{let m=Math.min(s*.6,n*.2),g=Math.min(s*.4,n*.09);i.text(p,u,e+s/2,m,{align:"right"});let _=u-(d?i.wide(p,m):Math.max(i.wide(p,m),i.wide("888",m)))-g*.5,y=Math.min(s*.64,g*1.7);for(let[S,x]of[...v.entries()].reverse())_-=y,lo(i,_,e+s/2-y/2,y,x,a,S===0&&v.length>1),_-=y*.12;let M=r.average===null?"":o.say.format(r.average),b=g*1.4+i.wide(M,g,{weight:600})+i.wide("\xD8",g,{weight:600});M&&n>s*6.5&&_-b-f-g*.4>i.wide(r.name,g)*.6&&(i.text(M,_-g*.4,e+s/2,g,{align:"right",weight:600,color:"rgba(245,247,252,.8)"}),i.text("\xD8",_-g*.7-i.wide(M,g,{weight:600}),e+s/2,g,{align:"right",weight:600,color:Qn}),_-=b),ti(i,o,r,f,e+s/2,g,{max:_-f-g*.4,small:.7})}r.won&&i.round(t+1,e+1,n-2,s-2,0,a,{line:Math.max(2,s*.04)}),c.restore()}function lo(i,t,e,n,s,r,o){i.round(t,e,n,n,n*.12,o?Te(r,.9):"rgba(222,228,245,.14)"),i.text(s,t+n/2,e+n/2,n*.52,{align:"center",color:o?mi:$e})}function l_(i,t,e,n,s,r,o){let a=n*.34,l=o?"rgba(222,228,245,.3)":r,c=n*.72;s>=3&&i.ring(t,e,n*.92,a*.9,l);let h=s>=3?.6:1;s>=1&&i.line([[t-c*h,e+c*h],[t+c*h,e-c*h]],a,l),s>=2&&i.line([[t-c*h,e-c*h],[t+c*h,e+c*h]],a,l)}function c_(i,{x:t,y:e,w:n,h:s},r,o){let{rows:a,sides:l}=r,c=Math.ceil(a.length/o),h=l.length===2,f=o>1?s*(h?.17:.25):Math.min(s*.24,s/(c+2.4)*2.5),u=(s-f)/c,p=o>1?n*.03:0,d=(n-p*(o-1))/o,v=Math.min(d*(h?.2:.16)*(o>1?1.7:1),u*3.4),m=u*(r.shape==="table"?.6:.5),g=({name:b,short:S})=>i.wide(b,m)*.6>v*.78?S:b,_=(d-v)/l.length,y=b=>h?b*(_+v):v+b*_,M=o>1?n/l.length:_;return l.forEach((b,S)=>{let x=o>1?t+S*M:t+y(S);for(let w=0;w<o;w+=1){let[R,E]=[t+w*(d+p)+y(S),o>1?e+f:e];b.up&&i.fill(R,E,_,e+s-E,i.down(R,E,e+s-E,Te(b.color,.34),Te(b.color,.05))),o>1&&i.fill(R,E,_,Math.max(2,s*.012),b.color)}o>1&&h?u_(i,{x,y:e,w:M,h:f*.86},b,r):h_(i,{x,y:e,w:M,h:f},b,r)}),a.forEach((b,S)=>{let x=t+Math.floor(S/c)*(d+p),w=e+f+S%c*u,R=S===r.aimRow,E=h?x+_:x;R&&i.fill(x,w+u*.06,d,u*.88,Te(r.up.color,.22)),i.fill(x,w,d,Math.max(1,s*.002),oo),R&&i.plate(E+v*.06,w+u*.1,v*.88,u*.8,r.up.color,.14),i.text(g(b),E+v/2,w+u/2,m,{align:"center",color:R?mi:b.dead?"rgba(222,228,245,.3)":b.open?Qn:$e,max:v*.78,narrow:.6}),l.forEach((C,N)=>l_(i,x+y(N)+_/2,w+u/2,Math.min(u*.41,_*.3),C.marks[S],C.color,b.dead)),b.dead&&i.fill(x,w+u/2-u*.02,d,u*.04,"rgba(222,228,245,.22)")}),null}function h_(i,{x:t,y:e,w:n,h:s},r,o){let a=Math.min(s*.24,n*.17);r.up&&i.fill(t,e,n,s*.42,r.color),ti(i,o,r,t+n/2,e+s*.21,a,{align:"center",color:r.up?mi:r.color,max:n*.88}),r.score!==null&&i.text(r.score,t+n/2,e+s*.7,Math.min(s*.4,n*.32),{align:"center",max:n*.8});let l=[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]],c=Math.min(s*.3,n*.16);n>c*6&&l.forEach((h,f)=>lo(i,t+n-(l.length-f)*c*1.12-c*.1,e+s*.7-c/2,c,h,r.color,f===0&&l.length>1))}function u_(i,{x:t,y:e,w:n,h:s},r,o){let[a,l]=[e+s/2,n*.05];r.up&&i.fill(t,e,n,s,r.color);let c=r.score===null?0:i.text(r.score,t+n-l,a,s*.62,{align:"right",color:r.up?mi:$e,max:n*.4}),h=[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]],f=s*.62,u=t+n-l-c-l;for(let p of h.reverse()){if(u-f<t+n*.5)break;u-=f,lo(i,u,a-f/2,f,p,r.color,!1),u-=l}ti(i,o,r,t+l,a,s*.46,{color:r.up?mi:r.color,max:u-t-l})}function Ud(i,t,e,n,s){i.ring(t,e,n,n*.17,s);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]])i.line([[t+r*n*.55,e+o*n*.55],[t+r*n*1.4,e+o*n*1.4]],n*.17,s);i.disc(t,e,n*.16,s)}function f_(i,{x:t,y:e,w:n,h:s},r){let{sides:o}=r,a=Math.min(s*.115,n*.075),l=s-a*1.25,c={size:0,columns:1};for(let y=1;y<=o.length;y+=1){let M=Math.ceil(o.length/y),b=Math.min(n/y/1.25,l/M);b>c.size&&(c={size:b,columns:y,rows:M})}let{columns:h,rows:f}=c,u=Math.min(n,l)*.022,[p,d]=[(n-u*(h-1))/h,(l-u*(f-1))/f];o.forEach((y,M)=>{let[b,S]=[t+M%h*(p+u),e+Math.floor(M/h)*(d+u)],{c:x}=i;x.save(),y.out&&(x.globalAlpha=.3),i.fill(b,S,p,d,y.up?i.down(b,S,d,Te(y.color,.62),Te(y.color,.2)):"rgba(222,228,245,.06)"),i.fill(b,S,p,Math.max(3,d*.035),y.color);let w=Math.min(d,p/1.15),[R,E]=[b+p*.07,b+p*.93];ti(i,r,y,R,S+d*.17,w*.145,{max:p*.86,color:$e});let C=y.lives??0;i.text(C,R,S+d*.505,w*.45,{color:y.killer||y.up?"#ffffff":wn(y.color,"#ffffff",.35)});let N=Math.min(w*.085,p*.07);for(let k=0;k<Math.max(3,C);k+=1){let[L,q]=[R+N*1.2+k*N*2.9,S+d*.86];k<C?i.heart(L,q,N*1.15,"#ff3b52"):i.heart(L,q,N*1.05,"rgba(222,228,245,.25)",{line:Math.max(1.5,N*.16)})}let[P,U]=[`D${y.number??"?"}`,w*.27],z=i.wide(P,U*.7)+U*.55;i.plate(E-z,S+d*.51-w*.225,z,U,y.up?wn(y.color,"#ffffff",.75):y.color,.2),i.text(P,E-z/2,S+d*.51-w*.09,U*.7,{align:"center",color:mi}),y.killer&&Ud(i,E-z/2,S+d*.51+w*.17,w*.08,"#ff3b52"),y.out&&i.line([[b+p*.04,S+d*.9],[b+p*.96,S+d*.12]],w*.035,"#ff3b52"),(y.up||y.won)&&i.round(b+1.5,S+1.5,p-3,d-3,0,y.up?$e:y.color,{line:Math.max(2,w*.018)}),x.restore()});let v=r.up.killer&&r.noteKind==="aim",m=a*.62,g=t+(v?m*1.9:0);v&&Ud(i,t+m*.75,e+s-a/2,m*.52,"#ff3b52");let _=i.wide(r.note,m)>(t+n-g)*1.5;return i.text(_?r.short:r.note,g,e+s-a/2,m,{color:Jh[r.noteKind]??Qn,max:t+n-g,narrow:.75,small:.7}),null}var d_=(i,t,e,n)=>t.find(s=>i.wide(s,e)*.56<=n)??t.at(-1);function p_(i,{x:t,y:e,w:n,h:s},r){let{sides:o,card:a,steps:l}=r,c=Math.min(s*.3,n*.4,Math.max(s*.2,s-o.length*s*.16)),h=c*.46,f=Fd(i,t,e,n,h,r.up,r,{max:n*.6}),u=n-f-h*.6,p=d_(i,[`${l.more||l.label} ${a.at}`,`${a.at}/${a.of}`],h*.62,u);i.text(p,t+n,e+h/2,h*.62,{align:"right",max:u}),Od(i,t,e+h+c*.12,n,Math.max(3,c*.05),l,r.up.color);let d=e+h+c*.25,v={y:d,h:e+s-d},m=Math.min(v.h*.14,n*.11),g=Math.min((v.h-m)/o.length,n*.55),_=Math.min(g,n*.2)*.32,y=Math.max(...o.map(k=>i.wide(k.name,g*.32))),M=n<g*4.2||y*.55>n*.34-_*1.6&&g>n*.15,b=M?0:Math.min(n*.34,y+_*1.6),S=M?g*.6:g,x=S*(M?.62:.5),w=Math.min(n*.34,Math.max(...o.map(k=>i.wide(k.score,x)))+g*.4),R=Math.max(a.of,a.at),E=Math.max(13,S*.8),C=Math.max(1,Math.min(R,Math.floor((n-b-w)/E))),N=Math.max(0,Math.min(R-C,a.at-Math.ceil(C*.7))),P=(n-b-w)/C;for(let k=0;k<C;k+=1){let L=N+k+1,q=L===a.at;q&&i.fill(t+b+k*P,v.y,P,m+g*o.length,Te(r.up.color,.2)),i.text(L,t+b+(k+.5)*P,v.y+m*.5,Math.min(m*.52,P*.4),{align:"center",weight:q?900:600,color:q?$e:Qn,max:P*.9})}let z=(a.lowest?Math.min:Math.max)(...o.map(k=>k.value??0));return o.forEach((k,L)=>{let q=v.y+m+g*L,W=M?q+g*.66:q+g/2;i.fill(t,q+g*.04,n,g*.92,k.up?i.across(t,0,n,Te(k.color,.5),Te(k.color,.1)):L%2?"rgba(222,228,245,.035)":"rgba(222,228,245,.065)"),i.fill(t,q+g*.04,Math.max(3,Math.min(g,n*.2)*.09),g*.92,k.color),k.out&&(i.c.globalAlpha=.4),M?ti(i,r,k,t+_,q+g*.22,g*.2,{max:n-_*2,small:.72}):ti(i,r,k,t+_,W,g*.32,{max:b-_*1.4,small:.72});for(let j=0;j<C;j+=1){let it=N+j,St=k.up&&it+1===a.at&&a.now!==null&&a.now!==void 0,zt=St?a.now:k.card?.[it];if(zt===void 0)continue;let $=a.lowest?zt<=2:zt>=4,[ut,ft]=[t+b+(j+.5)*P,Math.min(S*.66,P*.84)];$&&i.round(ut-ft/2,W-ft/2,ft,ft,a.lowest&&zt===1?ft/2:ft*.12,St?$e:Te(k.color,.92)),i.text(zt,ut,W,ft*.54,{align:"center",color:$?mi:St?$e:"rgba(245,247,252,.8)",max:ft*.84})}i.text(k.score,t+n-g*.2,W,x,{align:"right",color:k.value===z?$e:"rgba(245,247,252,.72)",max:w-g*.3}),i.c.globalAlpha=1}),null}function m_(i,{x:t,y:e,w:n,h:s},r){let o=r.throws.length,a=Math.min(s/o,s*.36),l=e+(s-a*o)/2,c=Math.max(40,...r.throws.map(h=>h.distance??0));return r.throws.forEach((h,f)=>{let[u,p]=[l+f*a,l+(f+.5)*a];i.fill(t,u+a*.05,n,a*.9,h.up?i.across(t,0,n,Te(h.color,.55),Te(h.color,.12)):"rgba(222,228,245,.05)"),i.fill(t,u+a*.05,Math.max(4,a*.07),a*.9,h.color);let d=Math.min(a*.3,n*.07),v=h.bed?i.wide(h.text,d*1.1,{max:n*.4})+d*(h.leads?1.9:.6):h.up?n*.48:0;if(ti(i,r,h,t+a*.24,p-(h.bed?a*.13:0),d,{max:n-a*.5-v}),h.bed){let m=h.distance===null?.5:Math.max(.03,1-h.distance/c);i.fill(t+a*.24,p+a*.2,n-a*.5,a*.07,oo),i.fill(t+a*.24,p+a*.2,(n-a*.5)*m,a*.07,h.leads?$e:h.color),i.text(h.text,t+n-a*.24,p-a*.13,d*1.1,{align:"right",color:h.leads?$e:Qn,max:n*.4}),h.leads&&i.text("\u2605",t+n-a*.34-i.wide(h.text,d*1.1,{max:n*.4}),p-a*.13,d*.8,{align:"right",color:h.color})}else h.up&&i.text(r.paused?r.note:"\u25B6 BULL",t+n-a*.24,p,d,{align:"right",color:h.color,max:n*.45})}),null}var kd={en:{round:"Round",hole:"Hole",inning:"Inning",goal:"Goal",togo:"To go",targets:"Targets",finish:"Finish",visit:"Visit",rate:"Success",darts:"Darts",best:"Best",versus:"vs",tonight:"Tonight",live:"Live",replay:"Replay",next:"Next",match:"For the match",leg:"For the leg",set:"For the set",missed:"missed by",record:"Board record",average:"Average",checkout:"Checkout",winner:"Winner",again:"Again",darts_in:"in {count} darts",out:"Out",life:"Life lost",killer:"Killer",halved:"Halved",back:"Back to zero",closed:"Closed",throws:"throws first",tie:"All square",draw:"Draw",party:"Big Show",highest:"Highest finish",thanks:"Good night",max:"One hundred and eighty",second:"again",third:"unstoppable",leaves:"leaves",paused:"Board paused",become:"Hit your {bed} to be a killer",own:"Hit your {bed}",mark:["No marks","mark","marks"],stroke:["No strokes","stroke","strokes"],run:["No runs","run","runs"]},de:{round:"Runde",hole:"Loch",inning:"Inning",goal:"Ziel",togo:"Noch",targets:"Ziele",finish:"Finish",visit:"Aufnahme",rate:"Quote",darts:"Darts",best:"Bestwert",versus:"gegen",tonight:"Heute Abend",live:"Live",replay:"Replay",next:"Als N\xE4chstes",match:"Zum Match",leg:"Zum Leg",set:"Zum Satz",missed:"daneben um",record:"Board-Rekord",average:"Average",checkout:"Checkout",winner:"Sieger",again:"Noch mal",darts_in:"in {count} Darts",out:"Raus",life:"Leben verloren",killer:"Killer",halved:"Halbiert",back:"Zur\xFCck auf null",closed:"Zu",throws:"wirft zuerst",tie:"Unentschieden",draw:"Unentschieden",party:"Big Show",highest:"H\xF6chstes Finish",thanks:"Gute Nacht",max:"Hundertachtzig",second:"schon wieder",third:"nicht zu stoppen",leaves:"Rest",paused:"Board pausiert",become:"Triff dein {bed}, dann bist du Killer",own:"Triff dein {bed}",mark:["Keine Marks","Mark","Marks"],stroke:["Kein Schlag","Schlag","Schl\xE4ge"],run:["Keine Runs","Run","Runs"]},es:{round:"Ronda",hole:"Hoyo",inning:"Entrada",goal:"Meta",togo:"Faltan",targets:"Objetivos",finish:"Cierre",visit:"Turno",rate:"\xC9xito",darts:"Dardos",best:"R\xE9cord",versus:"vs",tonight:"Esta noche",live:"En vivo",replay:"Repetici\xF3n",next:"Ahora",match:"Por el partido",leg:"Por la pierna",set:"Por el set",missed:"por",record:"R\xE9cord de la diana",average:"Media",checkout:"Cierre",winner:"Ganador",again:"Otra vez",darts_in:"en {count} dardos",out:"Fuera",life:"Vida perdida",killer:"Killer",halved:"A la mitad",back:"Vuelta a cero",closed:"Cerrado",throws:"empieza",tie:"Empate",draw:"Empate",party:"Big Show",highest:"Mayor cierre",thanks:"Buenas noches",max:"Ciento ochenta",second:"otra vez",third:"imparable",leaves:"deja",paused:"Diana en pausa",become:"Acierta tu {bed} y ser\xE1s killer",own:"Acierta tu {bed}",mark:["Sin marcas","marca","marcas"],stroke:["Sin golpes","golpe","golpes"],run:["Sin carreras","carrera","carreras"]},fr:{round:"Tour",hole:"Trou",inning:"Manche",goal:"But",togo:"Reste",targets:"Cibles",finish:"Finish",visit:"Vol\xE9e",rate:"R\xE9ussite",darts:"Fl\xE9chettes",best:"Record",versus:"contre",tonight:"Ce soir",live:"En direct",replay:"Ralenti",next:"\xC0 suivre",match:"Pour le match",leg:"Pour le leg",set:"Pour le set",missed:"manqu\xE9 de",record:"Record de la cible",average:"Moyenne",checkout:"Checkout",winner:"Vainqueur",again:"Encore",darts_in:"en {count} fl\xE9chettes",out:"\xC9limin\xE9",life:"Vie perdue",killer:"Killer",halved:"Divis\xE9 par deux",back:"Retour \xE0 z\xE9ro",closed:"Ferm\xE9",throws:"commence",tie:"\xC9galit\xE9",draw:"Match nul",party:"Big Show",highest:"Meilleur finish",thanks:"Bonne nuit",max:"Cent quatre-vingts",second:"encore",third:"inarr\xEAtable",leaves:"laisse",paused:"Cible en pause",become:"Touchez votre {bed} pour devenir killer",own:"Touchez votre {bed}",mark:["Aucune marque","marque","marques"],stroke:["Aucun coup","coup","coups"],run:["Aucun point","point","points"]},nl:{round:"Ronde",hole:"Hole",inning:"Inning",goal:"Doel",togo:"Nog",targets:"Doelen",finish:"Finish",visit:"Beurt",rate:"Succes",darts:"Darts",best:"Beste",versus:"tegen",tonight:"Vanavond",live:"Live",replay:"Herhaling",next:"Hierna",match:"Voor de match",leg:"Voor de leg",set:"Voor de set",missed:"ernaast",record:"Bordrecord",average:"Gemiddelde",checkout:"Checkout",winner:"Winnaar",again:"Nog eens",darts_in:"in {count} darts",out:"Uit",life:"Leven kwijt",killer:"Killer",halved:"Gehalveerd",back:"Terug naar nul",closed:"Dicht",throws:"begint",tie:"Gelijk",draw:"Gelijkspel",party:"Big Show",highest:"Hoogste finish",thanks:"Welterusten",max:"Honderdtachtig",second:"alweer",third:"niet te stoppen",leaves:"rest",paused:"Bord pauzeert",become:"Raak je {bed} en je bent killer",own:"Raak je {bed}",mark:["Geen marks","mark","marks"],stroke:["Geen slagen","slag","slagen"],run:["Geen runs","run","runs"]}},$l=i=>({...kd.en,...kd[String(i).slice(0,2)]});var g_=(i,t)=>t[((i.players?.[0]??i).seat-1)%t.length]??t[0],Ze=i=>i!=null;function Zl(i,t,e){let{game:n,match:s,visit:r}=i,o={...$l(t.language),format:d=>t.number(d,1)},a=n.sides.map(d=>({key:d.key,name:d.name,color:g_(d,e.seats),up:d.up,won:d.won,out:d.out,score:Ze(d.score)?t.number(d.score):null,value:d.score,legs:d.legs,sets:d.sets,marks:d.marks,lives:d.lives,number:d.number,killer:d.killer,card:d.scorecard,left:d.left,done:d.done,average:d.players?.[0]?.average??null,mpr:d.players?.[0]?.mpr??null})),l=a.find(d=>d.up)??a.find(d=>d.won)??a[0],c={kind:n.kind,mode:n.mode,name:n.name,sides:a,up:l,alone:a.length===1,most:n.maxPlayers,legs:s!==null&&s.legsToWin>1,sets:s!==null&&s.setsToWin>1,over:n.over,note:n.note,short:n.shortNote,noteKind:n.noteKind??"info",stakes:os(i),result:s?.result??null,bust:r.bust,chips:[],advice:null,number:l?.score??null,label:"",stats:[],steps:null,target:null,next:n.next?.name??null,say:o},h=(d,v)=>Ze(v)&&v!=="\u2013"&&c.stats.push([d,String(v)]);Ze(r.scored)&&r.scored>0&&(c.gain=`+${t.number(r.scored)}`);let f=l?.average;if(Ze(f)&&h("\xD8",t.number(f,1)),Ze(l?.mpr)&&h("MPR",t.number(l.mpr,2)),n.route?.length&&!r.bust&&(c.chips=n.route.map(d=>t.bed(d))),Ze(n.target)&&(c.target=t.target(n.target)),n.mode==="x01")c.rows=null,n.rounds?c.steps={at:Math.min(n.round,n.rounds),of:n.rounds,label:o.round}:c.alone&&h(o.round,n.round),c.alone&&s&&h(t.t("score_legs"),l.legs);else if(n.mode==="cricket"){let d={any_bull:"B",any_double:"D",any_treble:"T",three_in_a_bed:"3\xD7"};c.rows=n.rows.map(v=>({name:v.name,short:d[v.target]??v.name,dead:v.dead,open:v.target===null})),c.aimRow=n.aimRow,c.lowest=n.lowestWins}else n.mode==="bull_off"?c.throws=n.throws.map(d=>({name:d.player.name,color:e.seats[(d.player.seat-1)%e.seats.length],bed:d.bed,text:Ze(d.distance)?`${t.number(d.distance,1)} mm`:d.bed?t.bed(d.bed):"",distance:d.distance,leads:d.leads,up:d.player.up})):n.mode==="party"?(Ze(n.rounds)&&(c.steps={at:Math.min(n.round,n.rounds),of:n.rounds,label:o[n.kind==="golf"?"hole":n.kind==="baseball"?"inning":"round"],more:n.playoff?t.t("playoff"):""}),(n.kind==="golf"||n.kind==="baseball")&&(c.card={of:n.rounds,at:n.round,now:r.scored,lowest:n.lowestWins}),n.kind==="gotcha"&&(h(o.goal,n.goal),Ze(l?.left)&&h(o.togo,l.left)),n.kind==="round_the_world"&&(c.steps={at:l?.done??0,of:n.targets,label:o.targets}),n.kind==="killer"&&(c.owners=Object.fromEntries(a.filter(d=>d.number&&!d.out).map(d=>[`D${d.number}`,d.color])),l?.killer&&(c.short=c.note.split(" \u2013 ").pop()))):n.mode==="training"?(n.plan&&(c.plan=n.plan),Ze(n.steps)&&(c.steps={at:Math.min(n.done+(n.over?0:1),n.steps),of:n.steps,label:""}),Ze(n.goal)?(c.number=t.number(n.remaining),c.label=`${o.finish} ${n.goal}`,h(o.visit,`${n.attempt.visit}/${n.attempt.visits}`)):Ze(n.points)&&(c.number=t.number(n.points)),Ze(n.hitRate)&&h(t.t("drill_hits"),t.percent(n.hitRate)),Ze(n.rate)&&h(o.rate,t.percent(n.rate)),Ze(n.average)&&h("\xD8",t.number(n.average,1)),Ze(n.thrown)&&h(o.darts,n.thrown),Ze(n.best)&&h(o.best,t.number(n.best)),n.success&&(c.good=!0)):c.target=Ze(n.target)?c.target:null;let u=i.darts.map(d=>t.bed(d.bed));c.slots=n.over&&!u.length?[]:[0,1,2].map(d=>u[d]??""),r.done&&!r.bust&&!c.result&&n.next&&!c.alone&&(c.note=c.short=`${o.next} \u25B6 ${n.next.name}`);let p=r.done||n.over?[]:c.chips.length?c.chips.slice(0,3-u.length):c.target?[c.target]:[];if(p.length&&(c.advice={beds:p,leaves:c.chips.length&&n.leaves?`${o.leaves} ${t.number(n.leaves)}`:""},c.kind==="killer"?Object.assign(c,{note:o.become.replace("{bed}",p[0]),short:o.own.replace("{bed}",p[0])}):c.noteKind==="aim"&&(c.note=c.short="")),c.shape=c.card?"card":c.rows?.length>8?"table":null,Ul(i)&&!c.result&&!n.over){let[d,...v]=o.paused.split(" ");Object.assign(c,{paused:!0,aimRow:-1,note:o.paused,short:o.paused,noteKind:"paused",advice:{beds:[d],leaves:v.join(" ")}})}return c}function zd({game:i,match:t}){if(t?.stakes)return 1;if(i.mode==="x01"){let e=Math.min(...i.sides.map(n=>n.remaining));return i.leaves===0?.9:e<=60?.85:e<=110?.72:e<=170?.55:Math.max(0,.45-(e-170)/700)}return i.mode==="cricket"?Math.max(...i.sides.map(e=>e.marks.reduce((n,s)=>n+s,0)/(e.marks.length*3))):i.kind==="killer"?i.phase==="choose"?0:1-(i.sides.reduce((n,s)=>n+s.lives,0)-1)/(i.sides.length*3):i.kind==="gotcha"?Math.max(...i.sides.map(e=>1-e.left/i.goal)):i.kind==="round_the_world"?Math.max(...i.sides.map(e=>e.done/i.targets)):typeof i.rounds=="number"?Math.min(1,i.round/i.rounds):typeof i.steps=="number"?i.done/i.steps*.7:.3}var Gd=[["layer1",.4],["layer2",.58],["layer3",.78]];var Ks={};Tp(Ks,{bust:()=>ep,finish:()=>Qd,half:()=>ip,leg:()=>jd,max:()=>Vd,out:()=>np,ton:()=>tp,trick:()=>Jd,walkon:()=>lc,winner:()=>qd,word:()=>Kd});var Jl=class{constructor(t){let e=(n,s,r,o={})=>new Ie({color:n,metalness:1,roughness:s,envMap:t.texture,envMapIntensity:r,...o});this.gold=e("#ffb03a",.13,1.25,{emissive:"#ff8a10",emissiveIntensity:.05}),this.goldSide=e("#8f4c0a",.26,.8),this.silver=e("#dfe5f0",.16,1.4,{emissive:"#8fa8ff",emissiveIntensity:.03}),this.silverSide=e("#666f82",.28,1),this.red=e("#ff3a2e",.24,1.3,{emissive:"#ff1a08",emissiveIntensity:.35}),this.redSide=e("#7a120c",.35,.9),this.black=e("#24262e",.3,1);for(let n of[this.gold,this.silver,this.red])n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOwn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOwn = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; float mHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float mNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mHash(i), mHash(i + vec2(1., 0.)), f.x), mix(mHash(i + vec2(0., 1.)), mHash(i + vec2(1., 1.)), f.x), f.y); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + .035 * mNoise(vOwn.xy * vec2(3., 120.)) + .03 * mNoise(vOwn.xy * 190.);").replace("#include <normal_fragment_maps>","normal = normalize(normal + (viewMatrix * vec4((vOwn.x - .45) * .16, (vOwn.y - .5) * .62, 0., 0.)).xyz * step(.5, abs(normal.z)) + vec3(mNoise(vOwn.xy * 4.) - .5, mNoise(vOwn.xy * 4. + 9.) - .5, 0.) * .03);")}}own(t){this.mine??=[this.silver.clone(),this.silverSide.clone()];let[e,n]=this.mine;return e.onBeforeCompile=this.silver.onBeforeCompile,e.color.set(t).lerp(new Et("#ffffff"),.12),e.emissive.set(t),e.emissiveIntensity=.12,n.color.set(t).multiplyScalar(.4),this.mine}shine(t){for(let e of Object.values(this).flat())e.envMapRotation?.set?.(0,t,0)}destroy(){for(let t of Object.values(this).flat())t.dispose?.()}},Kl=class{constructor(t,e,{front:n,side:s,deep:r=.34,edge:o=.035,space:a=.03,steps:l=5}={}){this.group=new nt;let{signs:c,width:h}=t.line(e,a);this.width=h,this.letters=[];for(let{sign:f,x:u,width:p}of c){let d=t.body(f,{deep:r,edge:o,steps:l}),v=new nt;if(v.position.set(u+p/2-h/2,0,0),v.home=v.position.clone(),v.wide=p,d){let m=new Vt(d,[n,s??n]);m.position.set(-p/2,0,0),m.castShadow=!0,m.receiveShadow=!0,v.add(m)}this.letters.push(v),this.group.add(v)}}fit(t,e){return Math.min(e,t/Math.max(.5,this.width))}};var Pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),In=(i,t,e)=>Pe((i-t)/(e-t)),Kt=(i,t=0,e=1)=>{let n=In(i,t,e);return n*n*(3-2*n)},$t=(i,t=0,e=1,n=3)=>1-Math.pow(1-In(i,t,e),n),Le=(i,t=0,e=1,n=3)=>Math.pow(In(i,t,e),n),Q=(i,t,e)=>i+(t-i)*e,pt=(i,t,e=6)=>i<t?0:Math.exp(-(i-t)*e),ls=(i,t,e,n=.12)=>{let s=In(i,t,e);if(s<.7)return Math.pow(s/.7,2);let r=(s-.7)/.3;return 1-Math.sin(r*Math.PI)*n},jl=class{constructor(t){this.stage=t,this.metals=new Jl(t.world),this.paper=new io(t.quality>2?1800:900),this.rain=new io(t.quality>2?1300:600),this.rain.uniforms.mode.value=1,this.sparks=new so(t.quality>2?1e3:500,8),this.more=new so(t.quality>2?900:500,31),this.fire=new zl(8),this.rays=new Gl,this.smoke=new Vl,this.things=[this.paper,this.rain,this.sparks,this.more,this.fire,this.rays,this.smoke];for(let e of this.things)t.scene.add(e.mesh);this.from=new F,this.to=new F}word(t,e="gold",n={}){return new Kl(this.stage.letters,t,{front:this.metals[e],side:this.metals[`${e}Side`],...n})}colors(...t){for(let e of[this.paper,this.rain])e.uniforms.colors.value.forEach((n,s)=>n.set(t[s%t.length]));this.smoke.uniforms.color.value.set(t[0])}clear(){for(let t of this.things)t.mesh.visible=!1}destroy(){for(let{mesh:t}of this.things)t.removeFromParent(),t.geometry.dispose(),t.material.dispose();this.metals.destroy()}};var v_=i=>{let t=i.filter(e=>e.x!==null&&e.x!==void 0);return t.length?[t.reduce((e,n)=>e+n.x,0)/t.length,t.reduce((e,n)=>e+n.y,0)/t.length]:[0,.606]};function Vd(i,{darts:t,name:e,color:n,count:s=1,version:r=0,record:o=null}){let{stage:a,set:l,desk:c}=i,{view:h,board:f}=a,u=r%3,p=i.wide,d=Pe(p/1.55,.5,1),v=l.word("180","gold",{deep:.42,edge:.045,space:.02}),m=Math.min(2.3,6.4*d/v.width);v.group.scale.setScalar(m),a.props.add(v.group),f.group.position.set(0,1.02,-.6),f.group.scale.setScalar(1.22);let[g,_]=v_(t),y=[g*1.22,1.02+_*1.22,-.6];i.pose(t,n,2),c.colors("#ffa51f",i.theme.second,!0),l.colors("#ffb52e","#fff4d6",n,"#ffd98a"),f.glow({T20:[3.2,1.5,.3,1]}),Kn(a.wall,o??"180","#ffb63d");let M=[.98,1.52,1.78][u],b=[[M,M+.012,M+.024],[.56,1.04,M],[M,M,M]][u],S=13.6/d;return l.fire.set([[-4.6,-1.6,M],[4.6,-1.6,M+.03],[-3.1,-3.2,M+.13],[3.1,-3.2,M+.16],...s>1?[[-6,.4,M+.55],[6,.4,M+.6]]:[],...s>2?[[-4.6,-1.6,M+1.5],[4.6,-1.6,M+1.5]]:[]]),{long:6.4+(s-1)*.8,sounds:[[.1,"dart1"],[M-.86,"rise"],...u===1?b.slice(0,2).map(x=>[x,"boom"]):[],[M,`max${["",2,3][u]}`]],at(x){i.fly(2,t[2]??{bed:"T20",x:.03,y:.6},{part:Pe(x/.13),after:Math.max(0,x-.13),near:!0});let w=u===0?Le(x,.3,M,2.2):u===1?x<.32?0:1:Le(x,M-.3,M,2),R=x-M,E=R>0?R:0,C=[y[0]+.62-x*.35,y[1]-.42+x*.1,1.15-x*.12],N=[Math.sin(E*.24+.12)*3.1*(R>0?$t(R,0,1.4,2):0),.35+E*.17,S-1.4+1.4*$t(R,0,.7)-E*.18],P=R>1.75&&R<3.5;if(h.from.set(Q(C[0],N[0],w),Q(C[1],N[1],w),Q(C[2],N[2],w)),h.to.set(Q(y[0]-.05,0,w),Q(y[1]-.02,.62+E*.02,w),Q(y[2],0,w)),h.fov=Q(34,27,w)+5*pt(x,M,5),h.roll=Q(-.12,0,w)+Math.sin(E*.4)*.012,u===1&&x>.32&&R<0){let k=x<b[0]+.24?0:x<b[1]+.24?1:2,L=x-(k?b[k-1]+.24:.32),q=(k-1)*m*.78;h.from.set(q+(k-1)*1.6+L*.5,-1.2,7.4/d),h.to.set(q*.7,-.5,1.6),h.fov=34,h.roll=(k-1)*-.06}else if(u===2&&w<1){let k=Q(-.95,.95,Kt(x,.1,M)),L=[y[0]+Math.sin(k)*1.35,y[1]-.12+x*.08,y[2]+.28+Math.cos(k)*1.25];h.from.set(Q(L[0],N[0],w),Q(L[1],N[1],w),Q(L[2],N[2],w)),h.to.set(Q(y[0],0,w),Q(y[1],.62,w),Q(y[2]+.3,0,w)),h.fov=Q(36,27,w),h.roll=k*.12*(1-w)}if(P){let k=R-1.75,L=i.wide<1;h.from.set(1.5-k*.5,L?1.3+k*.1:-1.3+k*.06,(L?N[2]:16.4/d)-k*.3),h.to.set(.1,L?.35:.75,0),h.fov=27}else if(R>=3.5){let k=R-3.5,L=.62-k*.2;h.from.set(Math.sin(L)*10.5/d,-.7+k*.12,2.1+Math.cos(L)*9.2/d),h.to.set(0,-.15,1.6),h.fov=24,h.roll=-.03+k*.01}h.shake=.5*pt(x,.13,9)+2.6*pt(x,M,4.2)+(u===1?1.4*(pt(x,b[0],6)+pt(x,b[1],6)):0),v.letters.forEach((k,L)=>{let q=b[L]-.35+(u===1?.06:L*.03),W=Le(x,q,b[L],2.4),j=pt(x,b[L],7)*Math.sin(Math.max(0,x-b[L])*34+L);k.position.y=Q(9,0,W)/m+j*.012,k.rotation.set((1-W)*-.9+j*.018,(1-W)*(L-1)*.5,0),k.visible=x>q-.05}),v.group.position.set(0,Y,2.1),l.metals.shine(1.1+E*.42+w),c.cue(x<M-.1?"leg":"party",{pace:x<M?7:16,more:x<M-.1?{key:7,keyWide:.4,close:.6,dark:.75,spot:0,exposure:1,env:.5,split:.004}:{exposure:1,env:.4,key:6,keyWide:.5,split:.0022,words:.6,wild:1},mode:R<1.75?"up":R<3.5?"people":"cross"}),c.kick=pt(x,M,5);let{set:U}=a.film;a.tubes.uniforms.kick.value=2.4*pt(x,M,1.7),U.shock.value=[.5,.36,.05+$t(R,0,.62,2)*1.3,R>0&&R<.62?.055*(1-R/.62):0],U.shock2.value=x>.13&&x<.5?[.5,.52,(x-.13)*2.2,.03*(1-(x-.13)/.37)]:[0,0,0,0],a.floor.uniforms.wave.value=[0,1.6,Math.max(0,R)*9,R>0?2.6*Math.exp(-R*2):0],f.crown.uniforms.hit.value=[0,x<M?x-.13:(x-M)%.95,1.6,.12*Kt(x,M,M+.2)],c.white=.32*pt(x,M,9),l.rays.uniforms.color.value.set("#7aa2ff"),l.rays.set(0,.9,-1.4,17,.2*Kt(x,M,M+.25)*(1-.45*In(x,2,4)),$t(R,0,.8));let z=u===1&&x<M?x>=b[1]?1:x>=b[0]?0:-1:-1;z>=0?l.sparks.burst((z-1)*m*.8,Y+.05,2.3,{fast:8,wide:1.4,fall:7,life:.8,way:[0,.7,.4],size:1.1}).at(x-b[z]):x<M?l.sparks.burst(y[0],y[1],y[2]+.06,{fast:3.6,wide:1.1,fall:u===2?.5:3,life:.7,size:.7}).at((x-.13)*(u===2?.2:1)):l.sparks.burst(0,Y+.1,2.3,{fast:11,wide:1.5,fall:7,life:1.5,way:[0,.8,.35],size:1.5}).at(R),l.smoke.uniforms.from.value.set(0,Y,2.2),l.smoke.at(R),l.fire.at(x),l.paper.at(R-.02),l.more.fountain([[-5.6,Y,.4],[5.6,Y,.4],[-7,Y,-2.4],[7,Y,-2.4]],{long:2.4+s,fast:9.5}).at(R-.28),(s>1||u===2||o)&&l.rain.at(R-.9),R>.7&&i.titles.third("max",e,n,[s>1?`${s} \xD7 180`:i.say.max],o)},end(){v.group.removeFromParent()}}}var Ql=class{constructor(t,e){this.world=t,this.letters=e,this.paints=new Map,this.shapes=new Map}paint(t,{rough:e=.32,metal:n=0,light:s=.9,glow:r=0,double:o=!1,clear:a=0}={}){if(a){let l=this.paint2(t,e,n,s,r);return Object.assign(l,{transparent:!0,opacity:a,depthWrite:!1}),l}if(o){let l=this.paint2(this.golden?"#ffb03a":t,e,this.golden?1:n,s,r);return l.side=we,l}return this.golden?this.paint2("#ffb03a",.16,1,1.25,0):this.paint2(t,e,n,s,r)}paint2(t,e,n,s,r){let o=[t,e,n,s,r].join();return this.paints.has(o)||this.paints.set(o,new Ie({color:t,roughness:e,metalness:n,envMap:this.world.texture,envMapIntensity:s,emissive:t,emissiveIntensity:r})),this.paints.get(o)}keep(t,e){return this.shapes.has(t)||this.shapes.set(t,e()),this.shapes.get(t)}mesh(t,e,[n,s,r]=[0,0,0],o=[0,0,0],a=1){let l=new Vt(t,e);return l.position.set(n,s,r),l.rotation.set(...o),Array.isArray(a)?l.scale.set(...a):l.scale.setScalar(a),l.castShadow=l.receiveShadow=!0,l}ball(t,e,n,s){return this.mesh(this.keep("ball",()=>new Ci(1,32,20)),e,n,void 0,Array.isArray(s)?s.map(r=>r*t):t*(s??1))}rod(t,e,n,s,r,o=t){return this.mesh(this.keep(`rod${(o/t).toFixed(2)}`,()=>new ln(o/t,1,1,24)),n,s,r,[t,e,t])}pill(t,e,n,s,r){return this.mesh(this.keep(`pill${(e/t).toFixed(1)}`,()=>new br(1,e/t,8,20)),n,s,r,t)}ring(t,e,n,s,r,o=Math.PI*2){return this.mesh(this.keep(`ring${(e/t).toFixed(2)}|${o}`,()=>new Ki(1,e/t,14,48,o)),n,s,r,t)}box(t,e,n,s,r,o){return this.mesh(this.keep("box",()=>new mn(1,1,1)),s,r,o,[t,e,n])}slab(t,e,n,s,r,o,a){let l=this.keep(`slab${t}`,()=>{let c=new ci,h=[];s(c,()=>{let u=new Zi;return h.push(u),u}),c.holes.push(...h);let f=new Pr(c,{depth:Math.max(.001,e-n*2),bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:18,steps:1});return f.translate(0,0,-(e-n*2)/2),f});return this.mesh(l,r,o,a)}brick(t,e,n,s,r,o,a,l=Math.min(n,s)*.35){return this.slab(`${t}|${e}|${n}|${s}`,n,l,c=>co(c,t-l*2,e-l*2,s-l),r,o,a)}turned(t,e,n,s,r){return this.mesh(this.keep(`turned${t}`,()=>new hi(e.map(([o,a])=>new at(o,a)),36)),n,s,r)}eyes(t,e,{lid:n=null}={}){let s=new nt,r=this.paint2("#ffffff",.18,0,.7,.12),o=this.paint2("#08080a",.12,0,1,0);s.pupils=[],s.lids=[];for(let a of[-1,1]){let l=new nt;l.position.x=a*e*.5,l.add(this.ball(t,r,[0,0,0],[1,1.12,.62]));let c=new nt;if(c.add(this.ball(t*.46,o,[0,0,t*.5],[1,1.1,.5]),this.ball(t*.13,r,[t*.15,t*.2,t*.7],[1,1,.5])),l.add(c),n){let h=new Vt(this.keep("lid",()=>new Ci(1,28,12,0,Math.PI*2,0,Math.PI/2)),n);h.scale.set(t*1.08,t*1.2,t*.72),h.rotation.x=-1.2,l.add(h),s.lids.push(h)}s.pupils.push(c),s.add(l)}return s.look=(a,l)=>{for(let c of s.pupils)c.position.set(a*t*.42,l*t*.5,0)},s.shut=(a,l=0)=>s.lids.forEach((c,h)=>c.rotation.set(-1.35+a*1.5,0,(h?-1:1)*l)),s}sign(t,e,n,{deep:s=.06,edge:r=.012}={}){let o=new nt,{signs:a,width:l}=this.letters.line(t,.02);for(let{sign:c,x:h}of a){let f=this.letters.body(c,{deep:s,edge:r,steps:2});f&&o.add(this.mesh(f,n,[h-l/2,-.5,0]))}return o.scale.setScalar(e),o}destroy(){for(let t of[...this.paints.values(),...this.shapes.values()])t.dispose()}};function co(i,t,e,n){let[s,r]=[t/2,e/2];i.moveTo(-s+n,-r),i.lineTo(s-n,-r),i.quadraticCurveTo(s,-r,s,-r+n),i.lineTo(s,r-n),i.quadraticCurveTo(s,r,s-n,r),i.lineTo(-s+n,r),i.quadraticCurveTo(-s,r,-s,r-n),i.lineTo(-s,-r+n),i.quadraticCurveTo(-s,-r,-s+n,-r)}function Oi(i,{from:t,speed:e,floor:n,fall:s=9,bounce:r=.42,times:o=4}){let[a,l,c]=[t[1],e[1],Math.max(0,i)],[h,f]=[0,1];for(let u=0;;u+=1){let p=(l+Math.sqrt(Math.max(0,l*l+2*s*(a-n))))/s;if(c<=p||u>=o){let d=u>=o,v=d?n:a+l*c-.5*s*c*c;h+=d?0:c*f;let m=u===0?1:c/.12;return{x:t[0]+e[0]*h,y:v,z:t[2]+e[2]*h,press:u>0?Math.max(0,1-m)*Math.pow(r,u-1):0,rest:d,turn:h,bounced:u}}c-=p,h+=p*f,f*=.72,l=(s*p-l)*r,a=n}}var Tn=Math.PI*2,Hd=(i,t,e=0)=>Math.sin(i*t+e);function x_(i,t,e="#ff3b3b"){let n=new nt,s=i.paint(e,{rough:.3}),r=i.paint("#17181d",{rough:.25}),o=i.paint("#ffb52e",{metal:1,rough:.14,light:1.4});if(t==="top"&&n.add(i.rod(.5,.06,r,[0,0,0]),i.rod(.3,.5,r,[0,.27,0]),i.rod(.31,.1,s,[0,.08,0])),t==="cap"&&n.add(i.ball(.32,s,[0,0,0],[1,.75,1]),i.brick(.42,.5,.05,.18,s,[0,0,.36],[Math.PI/2-.12,0,0])),t==="party"&&n.add(i.turned("cone",[[.28,0],[0,.72]],s),i.ball(.09,i.paint("#ffffff"),[0,.72,0])),t==="chef"&&n.add(i.rod(.27,.26,i.paint("#ffffff"),[0,.1,0]),i.ball(.36,i.paint("#ffffff"),[0,.36,0],[1,.62,1])),t==="crown"){n.add(i.turned("band",[[.3,0],[.33,0],[.36,.24],[.33,.24],[.3,0]],i.paint("#ffb52e",{metal:1,rough:.14,light:1.4,double:!0})));for(let a=0;a<6;a+=1){let l=a/6*Tn;n.add(i.turned("spike",[[.1,0],[0,.24]],o,[Math.sin(l)*.33,.2,Math.cos(l)*.33]),i.ball(.05,s,[Math.sin(l)*.35,.12,Math.cos(l)*.35]))}}return n}function Ae(i,{hair:t="#ff3b3b",glasses:e=!1,cheeks:n=!0,face:s="happy",hat:r=null}={}){let o=new nt,a=new nt;o.add(a);let l=i.paint("#f4f1ea",{rough:.24,light:.75}),c=i.paint("#17181d",{rough:.3}),h=i.paint("#c9ced8",{metal:1,rough:.18,light:1.2}),f=i.paint(t,{rough:.3});a.add(i.turned("tip",[[0,0],[.035,.1],[.05,.34],[.08,.36],[.08,.4],[0,.4]],h),i.turned("body",[[0,.36],[.12,.38],[.24,.5],[.33,.7],[.36,.92],[.32,1.12],[.2,1.26],[.1,1.31],[0,1.32]],l),i.rod(.075,.14,c,[0,1.36,0]));let u=_=>{_.moveTo(0,0),_.bezierCurveTo(.3,.06,.4,.28,.3,.56),_.bezierCurveTo(.2,.62,.06,.52,0,.4),_.lineTo(0,0)},p=new nt;p.position.y=1.38;for(let _ of[.35,Math.PI-.35,Math.PI/2+.2,-Math.PI/2-.2])p.add(i.slab("leaf",.05,.02,u,f,[0,0,0],[0,_,0]));a.add(p);let d=i.eyes(.115,.27,{lid:l});d.position.set(0,.98,.31),a.add(d);let v=i.ring(.1,.022,c,[0,.8,.335],[.1,0,Math.PI],Math.PI),m=i.ball(.07,c,[0,.76,.33],[1,1.25,.4]);if(m.visible=!1,a.add(v,m),s==="proud"&&v.scale.set(.13,.08,.1),r){let _=x_(i,r,t);_.position.y=r==="cap"?1.22:1.3,p.visible=r==="cap",a.add(_),o.hat=_}if(n)for(let _ of[-1,1])a.add(i.ball(.055,i.paint("#ff9d9d",{rough:.5}),[_*.225,.82,.27],[1,.7,.4]));if(e)for(let _ of[-1,1])a.add(i.ring(.14,.022,c,[_*.135,.98,.4]));let g=[-1,1].map(_=>{let y=new nt;return y.position.set(_*.31,.88,0),y.add(i.pill(.045,.24,l,[0,-.16,0]),i.ball(.075,l,[0,-.35,0])),y.side=_,a.add(y),y});return o.body=a,o.crest=p,o.eyes=d,o.arm=(_,y,M=0)=>g[_].rotation.set(-M,0,g[_].side*(.25+y*2.5)),o.both=(_,y)=>[0,1].forEach(M=>o.arm(M,_,y)),o.mouth=_=>{m.visible=_>.3,v.visible=!m.visible,m.scale.set(.07,.09*Math.max(.6,_),.03)},o.press=_=>a.scale.set(1+_*.45,1-_*.5,1+_*.45),o.both(0),o}var cs=(i,t,e,n="#22242c")=>{let s=new nt;s.add(i.ring(t*.78,t*.24,i.paint(n,{rough:.55})),i.rod(t*.42,t*.3,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,0,0],[Math.PI/2,0,0]));for(let r=0;r<3;r+=1)s.add(i.box(t*1.3,t*.1,t*.1,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,0,0],[0,0,r*Math.PI/3]));return s.position.set(...e),s};function tc(i,t=1){let e=new nt,n=i.paint("#f4f6fb",{rough:.7,light:.6});for(let[s,r,o]of[[-.75,0,.42],[-.25,.2,.6],[.35,.12,.52],[.85,-.04,.36],[0,-.12,.5]])e.add(i.ball(o,n,[s,r,0]));return e.scale.setScalar(t),e}function ec(i,t,{w:e=1.6,h:n=.9,color:s="#ffffff",ink:r="#14151b",post:o=0,size:a=.56}={}){let l=new nt;o&&l.add(i.rod(.06,o,i.paint("#9aa1ad",{metal:1,rough:.3}),[0,o/2,-.06])),l.add(i.brick(e,n,.12,.14,i.paint(s,{rough:.35}),[0,o+n/2,0]));let c=i.sign(t,n*a,i.paint(r,{rough:.5}),{deep:.06,edge:.01});return c.position.set(0,o+n/2,.09),l.add(c),l}function nc(i,t,e,{w:n=1.7,h:s=3}={}){let r=new nt,o=i.paint("#f2ead9",{rough:.5});r.add(i.box(.18,s+.2,.3,o,[-n/2-.09,s/2,0]),i.box(.18,s+.2,.3,o,[n/2+.09,s/2,0]),i.box(n+.36,.2,.3,o,[0,s+.1,0])),r.add(i.box(n,s,.05,i.paint("#060608",{rough:.9}),[0,s/2,-.12]));let a=new nt;a.position.set(-n/2,0,.04),a.add(i.brick(n-.04,s-.04,.12,.06,i.paint(t,{rough:.3}),[n/2,s/2,0])),a.add(i.ball(.09,i.paint("#ffc94d",{metal:1,rough:.2}),[n-.22,s*.46,.12]));let l=i.sign(e,.5,i.paint("#ffffff",{rough:.4}));return l.position.set(n/2,s*.76,.1),a.add(l),r.add(a),r.leaf=a,r}function ho(i,t,e){let n=new nt,s=i.paint(t,{rough:.12,light:1.1});if(n.skin=i.turned("balloon",[[0,-1.02],[.1,-.98],[.5,-.72],[.9,-.2],[.98,.25],[.8,.72],[.45,.96],[0,1.04]],s),n.add(n.skin,i.turned("knot",[[0,-1.2],[.14,-1.18],[.05,-1.04],[.06,-.98],[0,-.98]],s)),e){let r=i.sign(e,.7,i.paint("#ffffff",{rough:.4}));r.position.set(0,.2,.96),n.add(r)}return n}function ic(i){let t=i.paint("#dfe4ea",{metal:1,rough:.12,light:1.5}),e=i.paint("#17181d",{rough:.35}),n=i.paint("#e8332a",{rough:.22}),s=new nt;s.add(i.brick(2.5,1.55,1.3,.5,n,[0,.95,0]),i.brick(2.62,.3,1.42,.14,t,[0,.28,0]),i.brick(1.9,.2,.86,.1,t,[0,1.68,0]),i.box(1.7,.03,.2,e,[0,1.785,.2]),i.box(1.7,.03,.2,e,[0,1.785,-.2]),i.box(.08,.7,.12,e,[1.26,1.05,0]),i.rod(.1,.12,e,[-.9,.08,.45]),i.rod(.1,.12,e,[.9,.08,.45]));let r=i.brick(.34,.16,.3,.07,t,[1.42,.8,0]),o=i.eyes(.25,.62,{lid:n});return o.position.set(0,1.14,.68),s.add(r,o,i.ring(.22,.035,e,[0,.8,.67],[0,0,Math.PI],Math.PI)),{one:s,lever:r,eyes:o}}function uo(i,t){let e=new nt,n=i.paint("#d99a52",{rough:.5}),s=i.paint("#17181d",{rough:.3}),r=i.paint("#8a5526",{rough:.5}),o=new nt,a=i.eyes(.17,.46,{lid:n});a.position.set(0,.2,.52);let l=[-1,1].map(u=>{let p=i.pill(.17,.42,r,[u*.62,.02,0],[0,0,u*.35]);return o.add(p),p}),c=Ae(i,t);c.scale.setScalar(.62),c.position.set(-.55,-.28,.86),c.rotation.z=-Math.PI/2,o.add(i.ball(.66,n,[0,.08,0],[1,.95,.9]),i.ball(.36,i.paint("#f3dcb8",{rough:.5}),[0,-.18,.5],[1,.78,.9]),i.ball(.12,s,[0,-.02,.84],[1.2,.85,.8]),a,c),o.position.set(0,1.5,.75);let h=new nt;h.position.set(0,1.15,-.95),h.add(i.pill(.09,.6,n,[0,.35,0]));let f=[[-.36,.55],[.36,.55],[-.36,-.6],[.36,-.6]].map(([u,p])=>{let d=i.pill(.15,.4,n,[u,.36,p]);return e.add(d),d});return e.add(i.pill(.52,1,n,[0,.95,-.1],[Math.PI/2,0,0]),i.ring(.42,.07,i.paint("#ff3b3b"),[0,1.22,.5],[1.1,0,0]),o,h),{one:e,head:o,eyes:a,ears:l,hero:c,tail:h,legs:f}}function sc(i){let t=new nt,e=i.paint("#6b3b1f",{rough:.45}),n=i.paint("#f4ead2",{rough:.25}),s=i.paint("#ff9db0",{rough:.3}),r=i.paint("#17181d",{rough:.4}),o=new nt,a=i.eyes(.17,.52,{lid:e});a.position.set(0,.24,.6),o.add(i.ball(.72,e,[0,0,0],[1,1.05,.9]),i.ball(.46,s,[0,-.42,.42],[1.1,.72,.7]),i.ball(.09,r,[-.18,-.38,.72],[1,1.2,.6]),i.ball(.09,r,[.18,-.38,.72],[1,1.2,.6]),i.ring(.17,.035,i.paint("#ffc933",{metal:1,rough:.15}),[0,-.62,.7]),a);for(let c of[-1,1])o.add(i.turned("horn2",[[0,.95],[.07,.7],[.14,.3],[.16,0],[0,0]],n,[c*.56,.5,0],[.1,0,c*-.95])),o.add(i.ball(.2,e,[c*.82,.2,0],[1.5,.7,.6]));o.position.set(0,1.55,1.25);let l=[[-.5,.75],[.5,.75],[-.5,-.85],[.5,-.85]].map(([c,h])=>{let f=new nt;return f.position.set(c,.85,h),f.add(i.pill(.2,.55,e,[0,-.35,0]),i.rod(.21,.18,r,[0,-.76,0])),t.add(f),f});return t.add(i.ball(1,e,[0,1.45,-.1],[.92,.85,1.35]),o),{one:t,head:o,eyes:a,legs:l}}function fo(i){let t=new nt,e=i.paint("#e2b070",{rough:.25}),n=i.paint("#a8552b",{rough:.2}),s=[-1,1].map(o=>{let a=new nt;return a.position.set(1.25,.85,o*.2),a.add(i.pill(.06,.6,e,[0,.3,0])),t.add(a),a}),r=s.map(o=>{let a=i.eyes(.17,.001,{lid:e});return a.children[1].visible=!1,a.position.set(0,.7,.05),a.rotation.y=.6,o.add(a),a});t.add(i.pill(.34,2,e,[0,.3,0],[0,0,Math.PI/2]),i.ball(.42,e,[1.15,.6,0],[.9,1.1,.8]),i.ball(.95,n,[-.25,1.15,0],[1,1,.62]));for(let o=0;o<3;o+=1)t.add(i.ring(.72-o*.24,.07,i.paint("#6e3216",{rough:.3}),[-.25,1.15,.42+o*.07]));return{one:t,stalks:s,eyes:r}}function po(i){let t=i.paint("#ffd21f",{rough:.16,light:1}),e=new nt,n=i.eyes(.13,.36,{lid:t});return n.position.set(.08,1.12,.36),e.add(i.ball(.72,t,[-.1,.35,0],[1.2,.8,.95]),i.ball(.46,t,[.05,1,.1]),i.brick(.42,.14,.4,.07,i.paint("#ff7a1a",{rough:.25}),[.06,.92,.58]),n,i.ball(.26,t,[-.95,.62,0],[1,.7,.8])),{one:e,eyes:n}}function rc(i){let t=i.paint("#ff2412",{rough:.12,light:1.1}),e=new nt,n=i.eyes(.15,.36,{lid:t});n.position.set(0,1.45,.42);let s=new nt,r=i.paint("#101116",{rough:.05,light:1.8});return s.add(i.brick(.42,.26,.08,.1,r,[-.24,0,0]),i.brick(.42,.26,.08,.1,r,[.24,0,0]),i.box(.2,.05,.05,r,[0,.05,0])),s.position.set(0,1.45,.62),e.add(i.turned("chili",[[0,0],[.12,.16],[.3,.6],[.46,1.2],[.5,1.6],[.36,1.95],[0,2.02]],t),i.turned("stem",[[.3,0],[.12,.1],[.07,.4],[0,.42]],i.paint("#2fa34a"),[0,1.95,0],[0,0,.2]),n,s,i.ring(.14,.026,r,[0,1.12,.46],[0,0,Math.PI],Math.PI)),e.shades=s,e.eyes=n,e}function oc(i,t){let e=i.paint("#17181d",{rough:.35}),n=new nt,s=i.paint(t,{rough:.22}),r=new nt,o=i.sign("20",.92,i.paint("#17181d",{rough:.4}));o.position.set(0,.24,.26);let a=i.eyes(.13,.36,{lid:s});a.position.set(0,-.42,.24),r.add(i.rod(.98,.42,s,[0,0,0],[Math.PI/2,0,0]),o,a,i.ring(.13,.024,e,[0,-.6,.24],[0,0,Math.PI],Math.PI)),r.position.y=1.55;let l=[-1,1].map(h=>{let f=new nt;return f.position.set(h*.4,-.86,0),f.add(i.pill(.07,.42,e,[0,-.24,0]),i.ball(.17,e,[0,-.52,.07],[1,.62,1.5])),r.add(f),f}),c=[-1,1].map(h=>{let f=new nt;return f.position.set(h*.94,0,0),f.add(i.pill(.06,.4,e,[h*.26,0,0],[0,0,Math.PI/2]),i.ball(.13,i.paint("#ffffff"),[h*.56,0,0])),r.add(f),f});return n.add(r),{one:n,body:r,legs:l,arms:c,eyes:a}}function mo(i,{rocket:t=!1}={}){let e=new nt,n=i.paint("#5fae3f",{rough:.35}),s=i.paint("#2e7d4f",{rough:.2}),r=new nt,o=i.eyes(.15,.36,{lid:n});o.position.set(.2,.22,0),o.rotation.y=Math.PI/2-.5,r.add(i.ball(.34,n,[0,0,0],[1.1,.95,1]),o),r.position.set(1.35,.72,0);let a=[[-.7,.55],[.7,.55],[-.7,-.55],[.7,-.55]].map(([l,c])=>i.ball(.24,n,[l,.2,c],[1,.85,1]));return e.add(i.ball(1,s,[0,.42,0],[1.15,.85,.95]),i.ring(1.04,.1,n,[0,.42,0],[Math.PI/2,0,0]),r,...a),t&&e.add(i.pill(.28,1.4,i.paint("#e9edf4",{rough:.2}),[-.2,1.5,0],[0,0,Math.PI/2]),i.turned("nose",[[.28,0],[.2,.3],[0,.6]],i.paint("#ff3b3b"),[.72,1.5,0],[0,0,-Math.PI/2])),{one:e,move(l,c=0){a.forEach((h,f)=>h.position.x=(f%2?.7:-.7)+Hd(l,6,f*1.6)*.12),r.position.y=.72+Hd(l,3)*.04,r.rotation.y=c*.9,o.shut(.45-c*.45)}}}var An=(i,t,e=0)=>Math.sin(i*t+e),ac={breakfast:i=>{let{one:t,eyes:e,lever:n}=ic(i);return{one:t,size:.62,room:1.75,idle:s=>(e.look(0,.2),n.position.y=.8+.3*Math.max(0,An(s,5)))}},lonely_one:i=>{let{one:t,stalks:e,eyes:n}=fo(i);return{one:t,size:.66,room:2,turn:-.9,idle:s=>(e.forEach((r,o)=>r.rotation.z=An(s,4,o*2)*.16),n.forEach(r=>r.look(.3,.2)))}},serial_bust:i=>{let{one:t,eyes:e}=po(i),n=new nt().add(t);return t.position.y=.3,{one:n,size:.95,room:1.7,idle:s=>(e.look(0,0),t.rotation.z=An(s,6)*.1)}},cheer_up:i=>{let{one:t,tail:e,hero:n,eyes:s}=uo(i,{});return n.visible=!1,{one:t,size:.78,room:1.6,idle:r=>(s.look(0,.1),e.rotation.set(-.5,0,An(r,24)*.7))}},both_bulls:i=>{let{one:t,eyes:e}=sc(i);return{one:t,size:.62,room:1.6,idle:()=>e.shut(.3,.2)}},overtake:i=>{let{one:t,move:e}=mo(i);return{one:t,size:.72,room:1.9,turn:-.7,idle:n=>e(n*.5)}},all_red:i=>{let t=rc(i);return{one:t,size:.8,room:1.2,idle:e=>t.shades.rotation.z=An(e,3)*.05}},three_twenties:i=>{let{one:t,legs:e,arms:n,eyes:s}=oc(i,"#ff7ab8");return{one:t,size:.66,room:1.7,idle:r=>(e.forEach((o,a)=>o.rotation.z=Math.max(0,An(r,6,a*Math.PI))*.4),n.forEach((o,a)=>o.rotation.z=(a?1:-1)*(.3+.2*An(r,6))),s.shut(0))}},best_so_far:i=>{let t=ho(i,"#ff3b52"),e=i.eyes(.17,.46);return e.position.set(0,.25,.93),t.add(e),t.position.y=1.6,{one:new nt().add(t),size:.78,room:1.5,idle:n=>t.position.y=1.6+An(n,2.4)*.12}}};Object.assign(ac,{comeback:ac.overtake,crash:ac.best_so_far,sandwich:null});var Wd=(i,t,e=1)=>{let n=Ae(i,t);return{one:n,size:e,room:1.15,hero:n,idle:(s,r)=>(n.both(.85+An(s,11,r)*.18),n.eyes.look(An(s,1.3,r)*.4,.1))}};function Xd(i,{guests:t=[],color:e,own:n}){let{toys:s,stage:r,theme:o}=i;s.golden=!1;let a=new Set,l=[];for(let _ of t){let y=ac[_];!y||a.has(y)||(a.add(y),l.push(y(s)))}for(let _ of o.seats){if(l.length>=4)break;_!==e&&l.push(Wd(s,{hair:_}))}let c=Wd(s,{...n,hair:e,hat:"crown"},1.32),h=i.wide>1.5?6:i.wide>.9?4:2,f=l.slice(0,h),u=Math.ceil(f.length/2),p=[...f.slice(0,u),c,...f.slice(u)],d=p.reduce((_,y)=>_+y.room,0),v=-d/2;p.forEach((_,y)=>{_.x=v+_.room/2,v+=_.room,_.side=_===c?0:y<u?-1:1,_.z=3.5-Math.abs(_.x)*.12+(_===c?.35:0),_.one.scale.setScalar(_.size),_.one.visible=!1,r.props.add(_.one)});let m=Math.max(.46,Math.min(1,i.wide/1.55)),g=Math.min(1,(11.4/m-3.5)*2*Math.tan(13*Math.PI/180)*i.wide*.97/d);return{at(_){return p.forEach((y,M)=>{let{one:b,side:S}=y,x=y===c?.9:.12*Math.abs(M-u)+.1,w=$t(_,x,x+1.15,1.5);b.visible=_>x;let R=w<1,E=R?Math.abs(An(_,13,M))*.28:Math.abs(An(_,5,M))*.04,C=Kt(_,2.3,2.55)-Kt(_,3,3.3)+Kt(_,3.95,4.2)-Kt(_,4.7,5);b.position.set(y.x*g+S*(1-w)*8,Y+E*(1-C)+(S?0:(1-w)*5),y.z),b.scale.setScalar(y.size*g),b.rotation.set(y.hero?0:C*.42,R?-S*1.1:(y.turn??0)+An(_,1.6,M)*.08,0),y.idle(_,M),y.hero&&(b.body.rotation.x=C*.8,C>.1&&b.both(.3,.5),b.eyes.shut(C*.8))}),Pe(_/1.2)},end(){for(let{one:_}of p)_.removeFromParent()}}}function qd(i,{darts:t,names:e,color:n,line:s="",record:r=null,guests:o=[],own:a={}}){let{stage:l,set:c,desk:h}=i,{view:f,board:u}=l,p=i.wide,d=Pe(p/1.55,.46,1),v=e.length>1?e.slice(0,2):__(e[0]),m=v.map(L=>c.word(L.toLocaleUpperCase(),"gold",{deep:.36,edge:.04})),g=8.6*d,_=Math.min(...m.map(L=>L.fit(g,v.length>1?1.45:2.25)));m.forEach((L,q)=>{L.group.scale.setScalar(_),L.group.position.set(0,Y+(m.length-1-q)*_*1.1,1.6-q*.12),l.props.add(L.group)});let y=Math.max(...m.map(L=>L.width*_)),M=Math.max(11.4/d,1.6+y*.54/(Math.tan(13*Math.PI/180)*p)),b=m.flatMap(L=>L.letters),S=_*(1+(m.length-1)*1.1);u.group.position.set(0,Math.max(1.35,Y+S+.95),-2.6),u.group.scale.setScalar(1.05),i.pose(t,n,3);let x=t.length-1;h.colors("#ffa51f",i.theme.second,!0),c.colors("#ffb52e","#fff4d6",n,"#ffd98a"),Kn(l.wall,v.join(" "),"#ffb63d"),u.glow({});let w=.14,R=.95,E=Math.min(.2,1.5/b.length),C=R+E*b.length+.25,N=13.2/d;c.fire.set([[-5.4,-1,C],[5.4,-1,C+.04],[-3.8,-3.4,C+.16],[3.8,-3.4,C+.2],[-5.4,-1,C+2.4],[5.4,-1,C+2.44],[-3.8,-3.4,C+2.6],[3.8,-3.4,C+2.64]]);let P=u.group.position,U=t[x]?.x===null||!t[x]?[0,0]:[t[x].x,t[x].y],z=C+4.35,k=Xd(i,{guests:o,color:n,own:a});return{sounds:[[w,"dart2"],[w,"boom"],...b.map((L,q)=>[R+q*E,"boom",{volume:.4+.3*q/b.length}]),[C-.04,"win"]],long:C+11.8,done:C,letters:b.length,at(L){let q=L<R-.05,[W,j]=[P.x+U[0]*1.05,P.y+U[1]*1.05];t[x]&&i.fly(x,t[x],{part:Pe(L/w),after:Math.max(0,L-w),near:!0});let it=L-C,St=Math.max(0,it);if(q)f.from.set(W+.5-L*.2,j-.35,P.z+1.35+.5*$t(L,w,R)),f.to.set(W,j,P.z),f.fov=34,f.roll=-.1+L*.05;else{let ct=Kt(L,R,C+.35),Nt=Q(-.75,0,ct)+Math.sin(St*.2)*.3,ae=Q(6.4/d,N,$t(L,C-.5,C+1.6,2.4))-St*.1;f.from.set(Math.sin(Nt)*ae,Q(-1.2,.25,ct)+St*.13,1.6+Math.cos(Nt)*ae),f.to.set(Q(-1.5*d,0,ct),Q(-.8,.12,ct),Q(1.6,0,ct)),f.fov=Q(34,27,ct)+4*pt(L,C,4),f.roll=Q(-.07,0,ct)+Math.sin(St*.3)*.01}let zt=.6*pt(L,w,8)+1.8*pt(L,C,3.4);b.forEach((ct,Nt)=>{let ae=R+Nt*E,Ot=Le(L,ae-.26,ae,2.2),Qt=pt(L,ae,7)*Math.sin(Math.max(0,L-ae)*36);ct.visible=L>ae-.26,ct.position.y=(1-Ot)*(6/_)+Qt*.02+.028*pt(L,C,5)*Math.sin(L*40+Nt),ct.rotation.set(-(1-Ot)*.8+Qt*.03,(1-Ot)*.7,0),zt+=.55*pt(L,ae,9)}),f.shake=zt,c.metals.shine(.6+L*.34);let $=L>C-.05,ut=Kt(L,z,z+1.4),ft=Kt(L,C+9.6,C+11.6);ut>0&&(f.from.set(Q(f.from.x,.9-(L-z)*.12,ut),Q(f.from.y,-.75,ut),Q(f.from.z,M,ut)),f.to.set(0,Q(f.to.y,v.length>1?.1:-.45,ut),Q(f.to.z,2.4,ut)),f.fov=Q(f.fov,26,ut)),k.at(L-z),h.cue(q?"match":$?"party":"leg",{pace:$?ft>0?1.4:14:9,more:q?{spot:0,keyWide:.3,dark:.8,exposure:1}:$?{env:Q(.42,.3,ft),words:Q(.5,0,ft),beams:Q(.85,.12,ft),wall:Q(.55,.1,ft),tubes:Q(1.5,.15,ft),people:Q(1.3,.12,ft),wild:Q(1,.1,ft),fog:Q(.4,.2,ft),rings:Q(1.6,.5,ft)}:{key:5,keyWide:.4,close:0,env:.5,dark:.35,people:.3,wild:.4,beams:.3,tubes:.3},mode:it<2?"up":it<4.4?"people":"cross"}),h.white=.22*pt(L,w,10)+.3*pt(L,C,8),l.tubes.uniforms.kick.value=2.2*pt(L,C,1.6);let{set:kt}=l.film;if(kt.shock.value=[.5,.4,.05+$t(it,0,.7,2)*1.3,it>0&&it<.7?.05*(1-it/.7):0],kt.shock2.value=L>w&&L<.55?[.5,.5,(L-w)*2,.035*(1-(L-w)/.41)]:[0,0,0,0],l.floor.uniforms.wave.value=[0,1.6,St*9,it>0?2.6*Math.exp(-it*2):0],u.crown.uniforms.hit.value=[0,L<C?Math.max(0,L-w):it%.95,1.5,.1*Kt(L,C,C+.3)*(1-ft)],c.rays.uniforms.color.value.set("#7aa2ff"),c.rays.set(0,P.y-.5,-3.4,19,.2*Kt(L,C,C+.3)*(1-ft),$t(it,0,.9)),q)c.sparks.burst(W,j,P.z+.06,{fast:4,wide:1.1,fall:3,life:.8,size:.7}).at(L-w);else{let ct=Math.min(b.length-1,Math.max(0,Math.floor((L-R)/E))),Nt=b[ct],ae=m.find(Ot=>Ot.letters.includes(Nt));L<C?c.sparks.burst(Nt.position.x*_,ae.group.position.y+.05,2,{fast:6,wide:1.2,fall:7,life:.7,way:[0,.7,.6]}).at(L-(R+ct*E)):c.sparks.burst(0,Y+.1,2.2,{fast:12,wide:1.6,fall:7,life:1.5,way:[0,.8,.3],size:1.4}).at(it)}c.smoke.uniforms.from.value.set(0,Y,1.9),c.smoke.at(it),c.fire.at(L),c.paper.at(it-.03),c.rain.at(it-1.1),c.more.fountain([[-6.4,Y,.6],[6.4,Y,.6],[-7.6,Y,-2.2],[7.6,Y,-2.2],[-4.6,Y,-4],[4.6,Y,-4]],{long:5.2,fast:10}).at(it-.2),it>4.2?i.titles.off():it>1.2&&i.titles.third("winner",i.say.winner,"#ffb52e",[s],r)},end(){for(let L of m)L.group.removeFromParent();k.end()}}}function __(i){let t=String(i).trim(),e=t.split(/[\s-]+/);if([...t].length<11||e.length<2)return[t];let n=[t,""],s=1/0;for(let r=1;r<e.length;r+=1){let[o,a]=[e.slice(0,r).join(" "),e.slice(r).join(" ")];Math.max(o.length,a.length)<s&&(s=Math.max(o.length,a.length),n=[o,a])}return n}var lt=(i,t,e=0)=>Math.sin(i*t+e),gi=(i,t,e)=>{let n=i/t%1;return{y:e*4*n*(1-n),press:Math.max(0,1-Math.min(n,1-n)*9)*.5}};function y_({toys:i,board:t,on:e,all:n,own:s,times:r=1}){let{one:o,lever:a,eyes:l}=ic(i);o.position.set(-2.5,Y,2.2),o.rotation.y=.32,t.position.x=1.5;let c=["2","6"].map(g=>{let _=new nt,y=b=>S=>{S.moveTo(-.62*b,-.72*b),S.lineTo(.62*b,-.72*b),S.quadraticCurveTo(.7*b,-.72*b,.7*b,-.6*b),S.lineTo(.68*b,.24*b),S.bezierCurveTo(1.02*b,.42*b,.86*b,.92*b,.42*b,.86*b),S.quadraticCurveTo(0,.98*b,-.42*b,.86*b),S.bezierCurveTo(-.86*b,.92*b,-1.02*b,.42*b,-.68*b,.24*b),S.lineTo(-.7*b,-.6*b),S.quadraticCurveTo(-.7*b,-.72*b,-.62*b,-.72*b)},M=i.sign(g,.92,i.paint("#2b1206",{rough:.8,light:.3}),{deep:.04,edge:.01});return M.position.set(0,.04,.125),_.add(i.slab("crust",.24,.05,y(.94),i.paint("#a8611c",{rough:.62,light:.5})),i.slab("crumb",.25,.03,y(.86),i.paint("#e9b364",{rough:.78,light:.45})),M),n.add(_),_}),h=new nt,f=i.paint("#ff8a00",{rough:.1,light:1.1}),u=i.eyes(.115,.25,{lid:f});u.position.set(0,.07,.3),h.add(i.slab("egg",.12,.055,M_,i.paint("#e9e4d8",{rough:.16,light:.8})),i.ball(.4,f,[0,0,.08],[1,1,.62]),u),e(t,h),n.add(o);let p=[],d=(g,_,y,M)=>{g.at=[_,y,M],p.push(g),n.add(g)};if(r>1){let g=new nt,_=i.paint("#f3f5fa",{rough:.12}),y=i.eyes(.13,.34,{lid:_});y.position.set(0,.5,.52),g.add(i.turned("cup2",[[0,0],[.38,0],[.52,.2],[.56,.95],[.5,.95],[.46,.85],[0,.82]],_),i.ring(.24,.07,_,[.62,.5,0]),i.rod(.47,.02,i.paint("#4a2412",{rough:.1}),[0,.86,0]),i.rod(.85,.07,_,[0,0,0]),y),d(g,-.5,3.4,.5)}if(r>2){let g=new nt;for(let M=0;M<5;M+=1)g.add(i.rod(.72-M%2*.05,.17,i.paint("#e2a04a",{rough:.5}),[M%2*.05,.12+M*.17,0]));g.add(i.brick(.34,.34,.14,.05,i.paint("#ffe27a",{rough:.2}),[0,1,0],[Math.PI/2,0,.4]),i.rod(.95,.06,i.paint("#f3f5fa"),[0,0,0])),d(g,1.15,3.5,.72);let _=new nt;_.add(i.turned("juice",[[0,.12],[.56,.12],[.7,1.35],[0,1.4]],i.paint("#ff8a1f",{rough:.1})),i.rod(.05,2.1,i.paint("#ff3b3b"),[.25,1.5,-.2],[0,0,.3])),_.scale.setScalar(.8),d(_,2.75,2.9,.92);let y=Ae(i,{...s,hat:"chef"});y.scale.setScalar(1.15),d(y,4.1,2.4,.3),y.both(.9)}let v=.86,m=.62;return{sounds:[[.05,"ding"],[m,"splat"],[1.95,"thud"]],at(g){let _=pt(g,.06,5);for(let S of p){let[x,w,R]=S.at;S.position.set(x,Q(7,Y,ls(g,R,R+.4,.05)),w)}o.scale.set(v*(1+_*.12),v*(1-_*.2*Math.cos(g*26)),v*(1+_*.12)),a.position.y=Q(.62,1.3,$t(g,.03,.1)),c.forEach((S,x)=>{let w=x?1:-1,R=Oi((g-.06)*.92,{from:[-2.5+w*.4,Y+1.3,2.2-w*.2],speed:[w*1.35+.35,4.9,-.3],floor:Y+.16,fall:5.2,bounce:.3,times:3}),E=R.bounced>0?Kt(g,1.75,2.05):0;S.position.set(R.x,Math.max(R.y+.55*(1-E),Y+.14),R.z),S.rotation.set(Q(lt(g,2.2,x)*.22,-Math.PI/2,E),lt(g,1.9,x*2)*.35*(1-E),w*-.16*(1-E)+w*.4*E)});let y=Le(g,.18,m,1.4),M=Kt(g,.95,2.6)*.34,b=pt(g,m,7);return h.position.set(Q(6,0,y),Q(-1.5,0,y)+Math.sin(y*Math.PI)*1.6-M,Q(5,.06,y)),h.rotation.set(0,(1-y)*5,(1-y)*3),h.scale.set(1+b*.32,1+b*.32+M*.3,g<m?1.6:1-b*.45),u.look(lt(g,3)*.5,g>1?-.5:.2),u.shut(g<m?0:.35+.5*pt(g,m,4)),l.look(g<1.4?.1:.7,g<1.4?.9:.35),l.shut(pt(g,.06,8)*.9+.95*(pt(g,1.55,9)+pt(g,1.85,9))),{shake:.5*pt(g,.06,9)+.9*pt(g,m,8),shock:m}}}}var M_=i=>{let e=s=>{let r=s/11*Tn,o=1+.11*Math.sin(r*2+.6)+.07*Math.cos(r*3)+.06*Math.sin(r*5+1);return[o*Math.cos(r),o*Math.sin(r)]},n=(s,r)=>[(s[0]+r[0])/2,(s[1]+r[1])/2];i.moveTo(...n(e(0),e(1)));for(let s=1;s<=11;s+=1)i.quadraticCurveTo(...e(s),...n(e(s),e(s+1)))};function b_({toys:i,all:t,color:e,title2:n,own:s}){let r=new nt,o=i.paint("#e8332a",{rough:.25}),a=i.paint("#ffc933",{rough:.3}),l=i.paint("#1b1c22",{rough:.4});r.add(i.pill(.42,1.9,o,[0,0,0],[0,0,Math.PI/2]),i.brick(.9,3.6,.1,.3,a,[.35,-.28,0],[Math.PI/2,0,0]),i.brick(.9,3.6,.1,.3,a,[.45,.72,0],[Math.PI/2,0,0]),i.brick(.5,1.3,.08,.18,a,[-1.35,.1,0],[Math.PI/2,0,0]),i.brick(.55,.75,.08,.2,o,[-1.35,.5,0]),i.rod(.05,.3,l,[1.5,0,0],[0,0,Math.PI/2]));for(let d of[-1.2,1.2])r.add(i.rod(.035,1,l,[.4,.22,d]));for(let d of[-.45,.45])r.add(cs(i,.2,[.55,-.72,d]));let c=new nt;c.add(i.brick(.12,1.5,.06,.05,l,[0,0,0])),c.position.set(1.62,0,0),c.rotation.y=Math.PI/2;let h=Ae(i,{...s,glasses:!0});h.scale.setScalar(.86),h.position.set(-.3,.12,0),h.rotation.y=Math.PI/2,r.add(c,h);let f=ec(i,n,{w:Math.max(2.6,n.length*.62),h:.9,color:"#fff6dc",size:.6}),u=i.rod(.015,1.2,l,[0,0,0],[0,0,Math.PI/2]),p=Math.max(2.6,n.length*.62);return t.add(r,f,u),{sounds:[[0,"motor"],[.6,"whoosh"]],camera:{from:[.4,-.4,13],to:[0,.4,0],fov:29},at(d){let v=N=>{let P=-.9+N*2.6;return[Math.sin(P)*5.6,.7+Math.sin(P*1.7+.5)*1.1,1.2+Math.cos(P)*2.6]},m=d/2.6,[g,_,y]=v(m),[M,b,S]=v(m+.02);r.position.set(g,_,y),r.rotation.set(0,-Math.atan2(S-y,M-g),Math.atan2(b-_,Math.hypot(M-g,S-y)),"YZX"),r.rotation.x=-.35+(d>1.3?Le(d,1.3,1.95,1)*Tn:0)+lt(d,7)*.05,r.rotation.order="YZX",c.rotation.x=d*60;let[x,w,R]=v(m-.2-p*.022),[E,,C]=v(m-.16-p*.022);return f.position.set(x,w-.5+lt(d,5)*.06,R),f.rotation.set(0,-Math.atan2(C-R,E-x),lt(d,5.5)*.06),u.position.set((g+x+p*.3)/2-.4,(_+w)/2-.02,(y+R)/2),u.visible=!1,h.both(.75+lt(d,12)*.2,.2),h.mouth(1),h.eyes.look(.4,.2),{shake:.12}}}}function S_({toys:i,all:t,v:e,own:n}){let s=new nt,r=i.paint("#ff3b3b",{rough:.25}),o=[cs(i,.62,[-1.5,.62,0]),cs(i,.62,[1.5,.62,0])];s.add(...o,i.rod(.07,3,r,[0,.62,0],[0,0,Math.PI/2]),i.rod(.07,1.8,r,[-.6,1.02,0],[0,0,-1.1]),i.rod(.07,1.8,r,[.75,1.02,0],[0,0,-1.1]),i.rod(.06,1.1,r,[1.42,1.1,0],[0,0,.14]),i.rod(.06,.7,r,[-.05,1.3,0],[0,0,.14]));let a=[Ae(i,{hair:"#ff3b3b"}),Ae(i,{hair:"#3b82ff"})];a.forEach((c,h)=>{c.position.set(h?.55:-.95,.86,0),c.scale.setScalar(1.05),c.rotation.y=.75,s.add(c)}),t.add(s);let l=e<.5?1:-1;return{sounds:[[0,"bell"],[1.35,"bell"]],at(c){let h=Q(-6.4,6.6,In(c,-.35,2.7));s.position.set(h*l,Y+Math.abs(lt(c,13))*.05,2.4-Math.cos(h*.3)*.8),s.scale.set(l,1,1),s.rotation.z=pt(c,1.1,2.5)*-.32*l*(c>1.1?1:0);for(let f of o)f.rotation.z=-h*1.6;return a.forEach((f,u)=>{f.body.rotation.z=lt(c,13,u*Math.PI)*.12,f.both(u?.35:.95+lt(c,10)*.2,u?.9:0),f.eyes.look(.2,.1),f.mouth(c>.9?1:0)}),{}}}}function w_({toys:i,board:t,on:e,d:n,own:s}){let r=new nt,o=i.paint("#ff1f1f",{rough:.1,light:1.2,glow:1.4}),a=i.paint("#c6ccd6",{metal:1,rough:.25});r.add(i.rod(.34,.16,a,[0,0,0]),i.pill(.27,.3,o,[0,.3,0])),r.position.set(0,1.76,.05);let l=new nt,c=i.eyes(.24,.58);c.position.set(0,.22,.1);let h=i.ball(.2,i.paint("#17181d"),[0,-.38,.06],[1,1.2,.3]);l.add(c,h);let f=[-1,1].map(p=>i.turned("horn",[[.1,0],[.13,.3],[.2,.55],[.46,.85],[.5,.9],[.4,.86],[.1,.5],[0,.4]],i.paint("#ffc933",{metal:1,rough:.2}),[p*1.72,.2,.1],[0,0,p*-Math.PI*.5]));e(t,r,l,...f);let u=[t.position.x,t.position.y];return{sounds:[[0,"siren"]],camera:{from:[0,-.2,11],to:[0,.55,0],fov:28},light:{cool:0,key:4,beams:1,tubes:1.2},colors:["#ff2418","#3a0508"],at(p){let d=Math.sin(p*46)*(.5+.5*Math.sin(p*8.4)**2);return t.rotation.z=d*.045,t.position.set(u[0]+d*.03,u[1]+Math.abs(lt(p,8.4))*.16,-.8),f.forEach((v,m)=>v.scale.setScalar(1+.18*Math.max(0,lt(p,24,m)))),h.scale.set(.2,.24*(.7+.5*Math.abs(lt(p,17))),.06),c.look(Math.sin(p*9)*.8,.1),r.children[1].rotation.y=p*8,n.stage.tubes.uniforms.power.value*=.8+.4*lt(p,8.4),{shake:.35}},end(){t.rotation.z=0}}}function T_({toys:i,all:t,own:e}){let n=["#ffc933","#ff7ab8","#59c1ff"].map(r=>{let{one:o,body:a,legs:l,arms:c,eyes:h}=oc(i,r);return t.add(o),{one:o,body:a,legs:l,arms:c,eyes:h}}),s=new nt;return s.add(i.ball(.62,i.paint("#e8edf5",{metal:1,rough:.05,light:2.4}),[0,0,0]),i.rod(.03,3,i.paint("#9aa1ad"),[0,2,0])),s.position.set(0,2.1,1.4),t.add(s),{sounds:[[0,"charleston"]],camera:{from:[0,-.5,12.6],to:[0,.2,0],fov:28},at(r){let o=r*5.2;return n.forEach(({one:a,body:l,legs:c,arms:h,eyes:f},u)=>{let p=lt(o,1,u===2?-.35:0);a.position.set((u-1)*2.55+p*.2,Y+Math.abs(lt(o,1))*.22,2.3),l.rotation.z=p*.2,c.forEach((d,v)=>d.rotation.set(0,0,(v?-1:1)*-.1+Math.max(0,lt(o,1,v*Math.PI))*(v?.9:-.9))),h.forEach((d,v)=>d.rotation.z=lt(o,1,u+v)*.55*(v?1:-1)),f.shut(lt(o,.5)>.2?.9:.1)}),s.rotation.y=r*1.6,s.position.y=Q(4,1.95,$t(r,0,.5)),{}}}}function A_({toys:i,all:t,value:e,own:n}){let s=new nt,r=i.paint("#ff8fc4",{rough:.3}),o=[cs(i,.42,[-.95,.42,.5]),cs(i,.42,[.95,.42,.5])],a=i.sign(String(e??3),.72,i.paint("#ffffff",{rough:.4}));a.position.set(0,1.25,.86),s.add(...o,i.slab("pram",1.5,.1,c=>{c.moveTo(-1.55,.7),c.lineTo(1.55,.7),c.bezierCurveTo(1.5,-.45,.8,-.7,0,-.7),c.bezierCurveTo(-.8,-.7,-1.5,-.45,-1.55,.7)},r,[0,1.35,0]),i.rod(.05,1.5,i.paint("#e8ebf0",{metal:1,rough:.2}),[1.95,2.2,0],[0,0,-.75]),i.rod(.07,1.2,i.paint("#e8ebf0",{metal:1,rough:.2}),[2.45,2.75,0],[Math.PI/2,0,0]),a);let l=["#ff3b3b","#ffc933","#3b82ff"].map((c,h)=>{let f=Ae(i,{hair:c});return f.scale.setScalar(1.05),f.position.set((h-1)*.86,1.2,.1),s.add(f),f});return t.add(s),{sounds:[[.12,"pop"],[.3,"pop"],[1.05,"pop"],[1.2,"tada"]],at(c){s.position.set(Q(-1.1,.2,$t(c,0,.7)),Y,2.4),s.rotation.set(0,-.25,lt(c,8)*.035*(1-In(c,.5,1.4)));for(let h of o)h.rotation.z=-$t(c,0,.7)*3;return l.forEach((h,f)=>{let u=[.08,.26,1.02][f],p=Pe((c-u)/.3);h.position.y=.5+1*ls(p,0,1,.2),h.press(p>0&&p<1?-.2:0),h.both(c>1.25?.9+lt(c,12,f)*.15:.1,0),h.mouth(f===2&&c>.9&&c<1.6?1:0),h.eyes.look(f<2&&c>.55&&c<1.15?f?.8:.9:0,.1),h.eyes.shut(f===2&&c>1.5?.6:0)}),{shake:.4*pt(c,1.1,8)}}}}function E_({toys:i,board:t,all:e,darts:n,own:s}){let r=new nt,o=i.paint("#23252e",{rough:.4}),a=i.paint("#f4f1ea",{rough:.4}),l=new nt,c=i.eyes(.12,.42);c.position.set(.06,.12,0),c.rotation.y=.2,l.add(i.ball(.4,o,[0,0,0],[1.05,1,.95]),i.ball(.3,i.paint("#ff3b3b",{rough:.35}),[.08,.3,0],[1.1,.7,.7]),i.turned("beak",[[0,.85],[.05,.5],[.13,.05],[.14,0],[0,0]],i.paint("#ffc933",{rough:.25}),[-.3,0,0],[0,0,Math.PI/2]));let h=i.eyes(.13,.01);h.position.set(-.12,.12,.32),h.children[0].visible=!1,l.add(h),c.visible=!1,l.position.set(0,.95,0),r.add(i.ball(.62,o,[.12,0,0],[.9,1.3,.85]),i.ball(.46,a,[-.14,-.05,.06],[.8,1.15,.85]),i.brick(.4,1.2,.14,.12,o,[.5,-.85,0],[0,0,.35]),l),e.add(r),t.position.x=-.9;let f=n.at(-1),[u,p]=f&&f.x!==null?[f.x,f.y]:[0,.6],d=.3;return{sounds:[[.14,"knock"],[1.25,"knock"]],camera:{from:[1.2,-.1,11.6],to:[0,.4,0],fov:28},at(v){let m=[t.position.x+u*1.16+1.25,1+p*1.16-.9,.4],g=$t(v,0,.14);r.position.set(Q(6,m[0],g),Q(2,m[1],g),m[2]);let _=v>.12&&v<.72||v>1.2&&v<1.8,y=_?Math.max(0,Math.sin((v-.12)/.2*Tn)):0;return l.rotation.z=_?.45-y*.75:-.1,l.position.x=_?.18-y*.42:.1,l.rotation.y=v>.8&&v<1.15?Kt(v,.8,.9)*.9:0,h.look(-.4,.2),r.rotation.z=lt(v,3)*.03,{shake:y*.35}}}}function R_({toys:i,all:t,own:e}){let n=["#ff3b3b","#ffc933","#3b82ff"].map(o=>Ae(i,{hair:o})),s=i.paint("#ff5c9d",{rough:.2}),r=Array.from({length:6},()=>{let o=i.slab("heart",.22,.09,Zd,s);return t.add(o),o});return t.add(...n),{sounds:[[.22,"squeak"],[.35,"aww"]],camera:{from:[0,-.6,9.6],to:[0,.1,0],fov:28},at(o){let a=$t(o,0,.3,2),l=.6*pt(o,.26,4)*Math.cos((o-.26)*16)+.12*(.5+.5*lt(o,6));return n.forEach((c,h)=>{let f=h-1;c.scale.setScalar(1.35),c.position.set(Q(f*5,f*.72,a),Y,2.6-Math.abs(f)*.15),c.rotation.set(0,f*-.35,f*.13*a+lt(o,3,0)*.05),c.press(l*.6),c.arm(0,h===0?.35:.3,1.2*a),c.arm(1,h===2?.35:.3,1.2*a),c.eyes.shut(o>.34?.92:0)}),r.forEach((c,h)=>{let f=o-.35-h*.24;c.visible=f>0,c.position.set(lt(h*2.4,1)*1.2+lt(f,3,h)*.2,Y+2.4+f*1.5,2.4-h%2*.5),c.scale.setScalar(.55*$t(f,0,.25)*(1-Kt(f,1.1,1.7))),c.rotation.set(0,lt(f,3)*.6,lt(f,4)*.2)}),{}}}}var Zd=i=>{i.moveTo(0,-.75),i.bezierCurveTo(-1.15,0,-.85,.75,-.4,.72),i.bezierCurveTo(-.15,.7,0,.55,0,.4),i.bezierCurveTo(0,.55,.15,.7,.4,.72),i.bezierCurveTo(.85,.75,1.15,0,0,-.75)};function Yd({toys:i,all:t,color:e,darts:n,slow:s=!1,own:r}){let o=new nt,a=i.paint(s?"#ffc933":e,{rough:.16,light:1.1}),l=[[-1.05,.62],[1.1,.62],[-1.05,-.62],[1.1,-.62]].map(([u,p])=>cs(i,.4,[u,.4,p]));o.add(...l,i.brick(3.5,.72,1.4,.3,a,[0,.72,0],void 0,.16),i.brick(.12,.6,1.2,.05,i.paint("#bfe3ff",{rough:.05,light:1.6}),[.72,1.3,0],[0,0,.35]),i.ball(.17,i.paint("#fff7d6",{glow:1.6}),[1.72,.8,.45],[.5,1,1]),i.ball(.17,i.paint("#fff7d6",{glow:1.6}),[1.72,.8,-.45],[.5,1,1]));let c=Ae(i,{...r,glasses:!0});c.position.set(-.15,.62,0),c.rotation.y=.7,o.add(c),t.add(o);let h=s?[]:n.map((u,p)=>{let d=ec(i,String(u.number||"?"),{post:1.1,w:1.2,h:1,color:["#2fb344","#ffc933","#ff3b3b"][p]});return d.position.set((p-1)*3,Y,.7),t.add(d),d}),f=null;return s&&(f=mo(i),t.add(f.one)),{sounds:[[0,"motor"],[.75,"honk"]],camera:{from:[.8,-.7,12],to:[0,.1,0],fov:28},at(u){let p=Q(-7.4,8.5,Math.pow(In(u,-.1,2.3),.9));o.position.set(p,Y+Math.abs(lt(u,31))*.025,2.5),o.rotation.z=.05+lt(u,9)*.015;for(let d of l)d.rotation.z=-p*2.4;return c.crest.rotation.x=0,c.body.rotation.z=.12,c.arm(0,.3,1.2),c.arm(1,.85+lt(u,11)*.2,0),c.mouth(1),c.eyes.look(.5,0),h.forEach((d,v)=>{let m=u-(.42+v*.42);d.rotation.set(0,-.1,m>0?-.7*pt(m,0,2.4)*Math.cos(m*12):0)}),f&&(f.one.position.set(Q(.4,1.3,u/2.6),Y,1.1),f.move(u,u>.9&&u<1.6?1:0)),{shake:.25*pt(u,.95,4)}}}}function C_({toys:i,board:t,all:e,d:n,own:s}){let{one:r,head:o,eyes:a,legs:l}=sc(i),c=r.clone();return e.add(r,c),{sounds:[[0,"gallop"],[.62,"moo"],[1.75,"squeak"]],camera:{from:[.6,-.7,12],to:[0,.25,0],fov:30},at(h){let f=Le(h,0,1.9,1.5),u=Q(-1.2,12.5,f);r.position.set(Q(0,-1.7,f),Y+Math.abs(lt(h,15))*.22,u),r.rotation.set(lt(h,15)*.07,-.1,0);let p=$t(h,0,.35);r.scale.setScalar(.55+.75*p),o.rotation.x=.35+lt(h,15,1)*.12,l.forEach((g,_)=>g.rotation.x=lt(h,15,_%2?0:Math.PI)*.8),a.shut(.35,.5);let d=h-1.35,{y:v,press:m}=gi(Math.max(0,d),.24,.35);return c.visible=d>0,c.position.set(Q(-.6,1.5,Pe(d/1.3)),Y+v,Q(-1,4.4,Pe(d/1.3))),c.scale.set(.42*(1+m*.2),.42*(1-m*.2),.42),c.rotation.y=.3,t.position.z=-.8-.5*pt(h,.02,4),t.rotation.x=-.25*pt(h,.02,3)*Math.cos(h*14),n.set.smoke.uniforms.from.value.set(r.position.x,Y,u-1.4),n.set.smoke.at(h*1.6%1.4),{shake:.9*f*(1-Kt(h,1.8,2.2))+.2}},end(){t.rotation.x=0}}}function I_({toys:i,all:t,d:e,own:n}){let s=[0,1,2].map(r=>{let o=rc(i);return o.position.set((r-1)*2.05,Y,2.3-Math.abs(r-1)*.3),t.add(o),o});return e.set.fire.set([[-3.6,.6,.12],[-1.2,.2,.2],[1.2,.2,.28],[3.6,.6,.36],[-2.4,0,1.2],[2.4,0,1.3],[0,-.4,1.4]]),{sounds:[[0,"fire"],[.3,"sting"]],light:{cool:0,wall:.8},colors:["#ff4a18","#7a0a05"],at(r){return s.forEach((o,a)=>{let{y:l,press:c}=gi(r+a*.12,.42,.35);o.position.y=Y+l,o.scale.set(1+c*.2,1-c*.25,1+c*.2),o.rotation.set(0,lt(r,5,a)*.25,lt(r,7.5,a)*.1),o.shades.position.y=Q(3.6,1.45,ls(r,.35+a*.12,.65+a*.12,.05))}),e.set.fire.mesh.material.uniforms.tall.value=3.2,e.set.fire.at(r),{}}}}function P_({toys:i,all:t,own:e}){let n=new nt,s=i.paint("#23262f",{rough:.35}),r=[0,1,2].map(a=>{let l=new nt,c=i.paint("#24e05a",{rough:.2,glow:.9}),h=i.eyes(.12,.34,{lid:c});return h.position.set(0,.08,.2),l.add(i.ball(.52,c,[0,0,0],[1,1,.4]),h,i.ring(.17,.03,s,[0,-.1,.2],[0,0,Math.PI],Math.PI)),l.position.set(0,(1-a)*1.2,.36),n.add(l),{face:l,eyes:h}});n.add(i.brick(1.5,3.9,.7,.4,s,[0,0,0]),i.rod(.12,2,i.paint("#9aa1ad",{metal:1,rough:.3}),[0,-2.8,-.1])),n.position.set(-1.9,.55,2.2),n.scale.setScalar(.86),t.add(n);let o=Ae(i,{hair:"#24e05a"});return t.add(o),{sounds:[[.05,"ding"],[.35,"ding"],[.65,"ding"],[.9,"motor"]],colors:["#24e05a","#0a5a3a"],light:{cool:0},at(a){n.rotation.z=lt(a,5.2)*.07,r.forEach(({face:h,eyes:f},u)=>{let p=$t(a,.05+u*.3,.2+u*.3);h.scale.setScalar(.6+.4*p+.1*pt(a,.1+u*.3,7)),f.shut(p>.5?0:.95),f.look(.7,-.2)});let l=a-.85,{y:c}=gi(Math.max(0,l),.3,.5);return o.scale.setScalar(1.3),o.position.set(l<0?.8:.8+l*l*3.4,Y+(l>0?c:0),2.8),o.rotation.set(0,l>0?1.1:.1,l>0?-.2:lt(a,24)*.04),o.both(l>0?.5+lt(a,22)*.5:.1,l>0?lt(a,22):0),o.eyes.look(l>0?.3:-.9,l>0?0:.5),o.mouth(l>0?1:0),{}}}}function L_({toys:i,all:t,own:e,times:n=1}){let s=i.paint("#d98a35",{rough:.35}),r=[[i.rod(1.5,.5,s,[0,0,0]),.3],[i.rod(1.6,.2,i.paint("#5a2f18",{rough:.6}),[0,0,0]),.66],[i.brick(2.7,2.7,.1,.08,i.paint("#ffc933",{rough:.25}),[0,0,0],[Math.PI/2,0,.5]),.83],[i.rod(1.55,.14,i.paint("#ff3f2e",{rough:.15}),[0,0,0]),.98],[$d(i),1.13]],o=Ae(i,e);o.scale.setScalar(.74);let a=new nt;a.add(i.ball(1.55,s,[0,0,0],[1,.62,1]),i.rod(1.52,.12,s,[0,.02,0]));let l=i.paint("#fff2cf",{rough:.5});for(let u=0;u<16;u+=1){let[p,d]=[u*2.4,.3+u%4*.28];a.add(i.ball(.06,l,[Math.cos(p)*d,.94*Math.sqrt(Math.max(0,1-(d/1.56)**2))+.02,Math.sin(p)*d],[1,.6,1.5]))}let c=Math.min(4,n)-1,h=c*.62;for(let u=0;u<c;u+=1)r.push([i.rod(1.6,.2,i.paint("#5a2f18",{rough:.6}),[0,0,0]),1.32+u*.62]),r.push([i.brick(2.7,2.7,.1,.08,i.paint("#ffc933",{rough:.25}),[0,0,0],[Math.PI/2,0,.3+u]),1.5+u*.62]),r.push([$d(i),1.68+u*.62]);let f=new nt;return f.scale.setScalar(1-c*.12),f.add(...r.map(([u])=>u),o,a),f.position.set(0,Y,2.2),t.add(f),{sounds:[[.1,"thud"],[.3,"thud"],[.72,"boing"]],camera:{from:[-.8,.5,11.4],to:[0,.1,0],fov:28},at(u){r.forEach(([m,g],_)=>{let y=Le(u,-.2+_*(.45/r.length),.05+_*(.45/r.length),2);m.position.y=Q(6,g,y),m.scale.y=Math.abs(m.scale.y)});let p=Le(u,.18,.42,2),d=Le(u,.45,.68,2),v=pt(u,.68,4)*Math.cos((u-.68)*15);return o.position.set(0,Q(6,1.05+h,p),1.25),o.body.rotation.x=-.1,o.press(u>.68?.35+v*.4:0),o.both(u>.68?.62+lt(u,13)*.25:.9,0),o.mouth(u<1.3?1:0),o.eyes.look(lt(u,5)*.7,u>.6?.5:0),a.position.y=Q(7,2.3+h,d)-v*.2,a.rotation.set(.04,0,lt(u,3)*.05),f.rotation.y=Math.sin(u*.8)*.25,{shake:.8*pt(u,.68,7),shock:.68}}}}var $d=i=>i.slab("salad",.12,.05,t=>{for(let e=0;e<=48;e+=1){let n=e/48*Tn,s=1.72+.14*Math.sin(n*11);e?t.lineTo(s*Math.cos(n),s*Math.sin(n)):t.moveTo(s*Math.cos(n),s*Math.sin(n))}},i.paint("#58c33a",{rough:.4}),[0,0,0],[Math.PI/2,0,0]);function D_({toys:i,all:t,own:e}){let n=i.paint("#ffc933",{rough:.18}),s=i.paint("#3b82ff",{rough:.3}),r=l=>[Q(-2.9,2.7,l),Y+Q(3.5,.35,Kt(l))+(l>.86?(l-.86)*1.2:0)],o=26;for(let l=0;l<o;l+=1){let[c,h]=[r(l/o),r((l+1)/o)],[f,u]=[h[0]-c[0],h[1]-c[1]],p=Math.hypot(f,u)*1.12;for(let[d,v,m]of[[0,.1,1.15],[.6,.36,.1],[-.6,.36,.1]])t.add(i.box(p,v,m,n,[(c[0]+h[0])/2,(c[1]+h[1])/2+(v>.2?.08:-.05),2.1+d],[0,0,Math.atan2(u,f)]))}for(let l of[1.6,2.6])t.add(i.rod(.07,3.7,s,[-3.15,Y+1.85,l]),i.rod(.07,3.7,s,[-2.75,Y+1.7,l]));for(let l=0;l<7;l+=1)t.add(i.rod(.05,1,s,[-3.15,Y+.4+l*.5,2.1],[Math.PI/2,0,0]));let a=Ae(i,e);return a.scale.setScalar(1.15),t.add(a),{sounds:[[0,"down"],[1.25,"boing"]],camera:{from:[.8,-.2,12.2],to:[0,.3,0],fov:28},at(l){let c=Pe(Math.pow(l/1.15,1.5)*.98+.02),[h,f]=r(c),[u,p]=r(Math.min(1,c+.02));if(l<1.15)a.position.set(h,f+.1,2.15),a.rotation.set(0,.5,Math.atan2(p-f,u-h)+.5);else{let d=Oi(l-1.15,{from:[h,f+.2,2.15],speed:[3.1,4.6,.6],floor:Y,fall:11,bounce:.35,times:3});a.position.set(d.x,d.y,d.z),a.rotation.set(0,.4,d.bounced?0:-(l-1.15)*7.4),a.press(d.press)}return a.both(.95+lt(l,14)*.12,0),a.mouth(1),{shake:.4*pt(l,2,8)}}}}function N_({toys:i,all:t,color:e,own:n}){let s=[0,1,2].map(a=>{let l=i.brick(1.7,.8*(a+1),1.5,.1,i.paint(["#3b6bff","#a14bff","#ffb02e"][a],{rough:.25}),[(a-1)*1.72-.3,Y+.4*(a+1),1.9]),c=i.sign(String(a+1),.62,i.paint("#ffffff"));return c.position.set((a-1)*1.72-.3,Y+.8*(a+1)-.42,2.68),t.add(l,c),l}),r=new nt;r.add(i.rod(.05,2,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,1,0]),i.slab("flag",.06,.02,a=>{a.moveTo(0,0),a.lineTo(1.1,.35),a.lineTo(0,.7),a.lineTo(0,0)},i.paint(e,{rough:.3}),[.04,1.25,0])),r.position.set(2.05,Y+2.4,1.7);let o=Ae(i,n);return t.add(r,o),{sounds:[[.3,"ding"],[.65,"ding2"],[1,"ding3"],[1.05,"tada"]],camera:{from:[-1,.2,12.4],to:[0,.45,0],fov:29},at(a){let l=Math.min(2,Math.floor(a/.35)),c=Pe((a-l*.35)/.3),h=l-1,f=Q((h-1)*1.72-.3,(l-1)*1.72-.3,c),u=Q(.8*(h+1),.8*(l+1),Kt(c))+Math.sin(c*Math.PI)*.75,p=a>1.05,d=p?gi(a-1.05,.4,.4):{y:0,press:0};return o.position.set(p?1.42:f,Y+(p?2.4+d.y:u),2.1),o.press(p?d.press:c>.95?.3:0),o.both(p?1:.4,0),o.mouth(p?1:0),r.rotation.z=lt(a,7)*.05,r.scale.y=$t(a,.95,1.25),{}}}}function U_({toys:i,all:t,value:e,d:n,own:s}){let r=(l,c)=>{let h=new nt,f=i.paint("#d8ecff",{rough:.04,light:1.9,clear:.3}),u=i.paint(l,{rough:.1,glow:.12}),p=i.eyes(.17,.42,{lid:u});return p.position.set(0,.95,.62),h.add(i.turned("juice",[[0,.12],[.56,.12],[.7,1.35],[0,1.4]],u),i.turned("glass",[[0,0],[.62,0],[.66,.06],[.86,1.8],[.8,1.82],[.6,.12],[0,.1]],f),i.rod(.05,2.1,i.paint("#ff3b3b"),[.25,1.5,-.2],[0,0,c*.3]),p,i.ring(.15,.028,i.paint("#17181d"),[0,.68,.64],[0,0,Math.PI],Math.PI)),h.eyes=p,t.add(h),h},o=[r("#ff8a1f",1),r("#ff4f86",-1)],a=i.sign(String(e??66),1.35,i.paint("#ffc94d",{metal:1,rough:.16,light:1.3}),{deep:.24,edge:.04});return t.add(a),{sounds:[[.26,"clink"],[1.1,"clink"]],at(l){let c=f=>pt(l,f,5);o.forEach((f,u)=>{let p=u?1:-1,d=Q(3.4,.98,Le(l,0,.26,2))+.5*(l>.26?Math.sin(Math.min(1,(l-.26)/.84)*Math.PI):0);f.position.set(p*d,Y+.5+Math.abs(lt(l,4))*.12,2.3),f.rotation.z=p*(-.16+.3*(c(.26)+c(1.1))*Math.cos(l*20)),f.scale.setScalar(1.12),f.eyes.look(-p*.8,.15),f.eyes.shut(c(.26)>.3||c(1.1)>.3?.95:0)}),a.position.set(0,Q(-1,1.75,$t(l,.24,.55,2)),1.8),a.scale.setScalar(1.35*$t(l,.24,.5)),a.rotation.y=lt(l,2)*.35;let h=l<1.1?.26:1.1;return n.set.sparks.burst(0,Y+2.4,2.6,{fast:4.5,wide:1.5,fall:7,life:.8,way:[0,1,.3],heat:"#ffd98a",size:.8}).at(l-h),{shake:.4*(c(.26)+c(1.1))}}}}function F_({toys:i,all:t,value:e,d:n,own:s}){let r=new nt,o=i.paint("#ffb52e",{metal:1,rough:.16,light:1.4}),a=i.paint("#d98a14",{metal:1,rough:.3,light:1}),l=i.eyes(.17,.5,{lid:o});l.position.set(0,-.42,.22);let c=i.sign(String(e??100),.86,a,{deep:.12,edge:.03});return c.position.set(0,.3,.24),r.add(i.rod(1.6,.36,o,[0,0,0],[Math.PI/2,0,0]),i.ring(1.42,.07,a,[0,0,.18]),c,l,i.ring(.18,.03,a,[0,-.7,.22],[0,0,Math.PI],Math.PI)),t.add(r),{sounds:[[0,"coin"],[.95,"coin2"]],at(h){let{y:f,press:u}=gi(Math.min(h,1.88)+.47,.94,2.2*(h<.47?1:.7));return r.position.set(0,Y+1.6+(h<1.88?f:0),2.2),r.rotation.set(0,h<1.4?h*9:1.4*9+(Math.ceil(1.4*9/Tn)*Tn-1.4*9)*$t(h,1.4,1.9),0),r.scale.set(1+u*.1,1-u*.14,1),l.shut(h>1.95&&h<2.15?.95:0),n.set.sparks.burst(0,Y+.05,2.3,{fast:5,wide:1.7,fall:7,life:.7,way:[0,.7,.2],heat:"#ffd98a"}).at((h-.47)%.94),{shake:u*.5}}}}function O_({toys:i,all:t,value:e,board:n,own:s}){let r=new nt,o=i.paint("#ff2f2f",{rough:.12,light:1.1}),a=i.paint("#cfd5df",{metal:1,rough:.16,light:1.3}),l=new nt,c=i.sign(String(e??"!"),.72,i.paint("#ffffff"));c.position.set(.1,0,.94),l.add(i.ball(1,o,[0,0,0],[1.12,.98,.9]),i.ball(.45,o,[-.05,.72,.5],[1.4,.8,.9]),i.brick(.55,1.25,1.2,.2,i.paint("#ffffff",{rough:.35}),[-1.1,0,0]),c);let h=Array.from({length:9},()=>i.ring(.42,.07,a,[0,0,0],[0,Math.PI/2,0]));return r.add(l,...h),r.position.set(-6.2,.2,2),t.add(r),n.position.x=2.2,{sounds:[[.1,"boing"],[.24,"boom"],[.3,"bell"]],at(f){let u=f<.24?Le(f,0,.24,2):1-.34*Kt(f,.3,1.2)+.2*pt(f,.24,3)*Math.sin((f-.24)*22),p=Q(1.6,6.9,u);return l.position.set(p,lt(f,4)*.05,0),l.rotation.z=lt(f,9)*.05,h.forEach((d,v)=>d.position.set((v+.5)/9*(p-1.35),lt(v+f*5,1)*.06,0)),n.position.z=-.8-1.1*pt(f,.24,3),n.rotation.y=.55*pt(f,.24,2.6)*Math.cos((f-.24)*9)*(f>.24?1:0),{shake:1.5*pt(f,.24,6),shock:.24}},end(){n.rotation.y=0}}}function B_({toys:i,all:t,value:e,own:n}){let s=new nt,r=["#3b82ff","#ffffff","#ffc933","#ffffff"];for(let f=0;f<8;f+=1)s.add(i.mesh(i.keep("dome",()=>new Ci(1.75,10,14,0,Tn/8,0,1.35)),i.paint(r[f%4],{rough:.45,double:!0}),[0,2,0],[0,f*Tn/8,0]));let o=i.paint("#e8ebf0",{rough:.6});for(let f=0;f<6;f+=1){let u=f/6*Tn,[p,d]=[1.66*Math.sin(u),1.66*Math.cos(u)],v=Math.hypot(p,1.5,d),m=i.rod(.014,v,o,[p/2,1.62,d/2]);m.rotation.set(Math.atan2(d,1.5),0,-Math.atan2(p,Math.hypot(1.5,d))),s.add(m)}let a=Ae(i,{...n,glasses:!0});s.add(a),a.position.y=-.4;let l=new nt;for(let[f,u,p]of[[1.7,"#ff3b3b",.05],[1.25,"#ffffff",.08],[.75,"#ff3b3b",.11]])l.add(i.rod(f,.1,i.paint(u,{rough:.4}),[0,p,0]));let c=ec(i,String(e??""),{post:.9,w:1.3,h:.95,color:"#ffc933"});c.position.set(2.7,Y,1.8),l.position.set(0,Y,2.2),c.visible=e!=null,t.add(s,l,c);let h=1.05;return{sounds:[[0,"up"],[h,"ding"],[h+.1,"tada"]],camera:{from:[.6,.2,12.6],to:[0,.3,0],fov:29},at(f){let u=Pe(f/h),p=f>h;s.position.set(lt(f,4)*.5*(1-u),Q(1.4,Y+.55,u),2.2),s.rotation.z=lt(f,4,1)*.16*(1-u*.8);let d=Kt(f,h,h+.9);return s.children.forEach(v=>{v!==a&&(v.visible=d<1,v.scale.y=v.geometry===i.shapes.get("dome")?1-d*.8:v.scale.y,v.position.x=v.geometry===i.shapes.get("dome")?d*1.8:v.position.x),v!==a&&v.geometry!==i.shapes.get("dome")&&(v.visible=!p)}),a.press(.7*pt(f,h,6)),a.both(p?1:.95,0),a.mouth(p?1:0),a.eyes.look(0,p?.1:-.8),{shake:.4*pt(f,h,7)}}}}function k_({toys:i,all:t,value:e,own:n}){let s=new nt,r=ho(i,"#ff3b3b",String(e??""));r.scale.setScalar(1.5),r.position.y=2.5;let o=new nt;o.add(i.brick(1.05,.75,1,.12,i.paint("#a8703a",{rough:.7}),[0,0,0]));for(let c of[-.45,.45])for(let h of[-.4,.4])o.add(i.rod(.02,.8,i.paint("#5a3a1c"),[c,.7,h]));let a=Ae(i,n);a.scale.setScalar(.8),a.position.set(0,-.25,.1),o.add(a),s.add(r,o);let l=[tc(i,.9),tc(i,.7),tc(i,.8)];return t.add(s,...l),{sounds:[[0,"up"],[.5,"tada"]],camera:{from:[0,-.4,12.4],to:[0,.6,0],fov:30},at(c){return s.position.set(lt(c,1.6)*.35,Q(-3.4,-1.15,$t(c,0,.8,2))+c*.16,2),s.scale.setScalar(.86),s.rotation.z=lt(c,1.8,1)*.07,a.both(.9+lt(c,11)*.2,0),a.mouth(1),a.eyes.look(0,-.3),l.forEach((h,f)=>h.position.set([-3.6,3.5,-3][f]+lt(c,1,f)*.2,[1.9,.6,-.5][f]-c*.8,[1,1.6,3][f])),{}}}}function z_({toys:i,all:t,own:e,times:n=1}){let{one:s,head:r,eyes:o,ears:a,hero:l,tail:c,legs:h}=uo(i,e),f=Array.from({length:Math.min(4,(n-1)*2)},(p,d)=>{let v=uo(i,e);return v.hero.visible=!1,v.one.scale.setScalar(.62),v.side=d%2?1:-1,v.far=2.5+(d>>1)*1.6,t.add(v.one),v}),u=[0,1,2].map(()=>{let p=i.slab("heart",.22,.09,Zd,i.paint("#ff5c9d",{rough:.2}));return t.add(p),p});return t.add(s),{sounds:[[.75,"bark"],[1.05,"bark"],[1.3,"aww"]],camera:{from:[.3,-.7,10.6],to:[0,.05,0],fov:28},at(p){let d=$t(p,0,.75,1.7),v=p<.75;return s.scale.setScalar(1.25),s.position.set(Q(-7,0,d),Y+(v?Math.abs(lt(p,20))*.25:0),2.4),s.rotation.y=v?Q(1.3,.2,Kt(p,.45,.75)):.2,h.forEach((m,g)=>m.rotation.x=v?lt(p,20,g%2?0:Math.PI)*.7:0),c.rotation.set(-.5,0,lt(p,26)*.7),r.rotation.set(0,0,p>1?.24*Kt(p,1,1.2):0),a.forEach((m,g)=>m.rotation.x=v?-.6:lt(p,5,g)*.08),f.forEach((m,g)=>{let _=$t(p,.3+g*.12,1+g*.12),{y}=gi(p+g*.1,.34,.35);m.one.position.set(m.side*Q(8,m.far,_),Y+y,2.2+g%2*.4),m.one.rotation.y=-m.side*Q(1.3,.25,_),m.tail.rotation.set(-.5,0,lt(p,24,g)*.7)}),o.look(0,.25),l.both(.9+lt(p,13)*.3,0),l.mouth(1),u.forEach((m,g)=>{let _=p-.95-g*.28;m.visible=_>0,m.position.set(.9+lt(_,4,g)*.25+g*.3,Y+2.9+_*1.2,2.4),m.scale.setScalar(.42*$t(_,0,.2))}),{}}}}function G_({toys:i,board:t,on:e,all:n,own:s}){let r=i.eyes(.26,.64,{lid:i.paint("#15161b",{rough:.6})});r.position.set(0,.4,.12),e(t,r);let o=i.paint("#e9b98a",{rough:.6}),a=i.paint("#f6dcc0",{rough:.7}),l=[[-3.1,1.7,.5],[2.9,1.2,-.4],[2.4,-.7,.9]].map(([h,f,u],p)=>{let d=new nt;return d.add(i.brick(1.5,.5,.08,.24,o,[0,0,0]),i.brick(.5,.42,.1,.04,a,[0,0,.02])),d.position.set(h,f,.5),d.rotation.z=u,d.at=.12+p*.16,n.add(d),d}),c=["?","?","?"].map(h=>{let f=i.sign(h,.7,i.paint("#ffffff",{rough:.3}),{deep:.16,edge:.03});return n.add(f),f});return{sounds:[[.1,"wall"],[.26,"wall"],[.42,"wall"],[.6,"down"],[1.7,"squeak"]],at(h){let f=Kt(h,.1,.5)-.62*Kt(h,1.25,1.55);t.position.y=1-f*3.1,t.rotation.z=lt(h,30)*.04*pt(h,.1,2),l.forEach(p=>p.scale.setScalar(Math.max(.001,ls(h,p.at,p.at+.2,.2))*1.05));let u=h<1.5?.2:Math.sign(lt(h-1.5,6))*.95;return r.look(u,h<1.2?.7:.1),r.shut(h>.12&&h<1.2?.7:0),c.forEach((p,d)=>{let v=h-.75-d*.14;p.visible=v>0,p.position.set((d-1)*1.1,.4+d*.14+v*.35,1.4),p.scale.setScalar(.8*$t(v,0,.25)),p.rotation.z=(d-1)*-.25+lt(h,4,d)*.1}),{shake:.7*(pt(h,.12,10)+pt(h,.28,10)+pt(h,.44,10))}},end(){t.rotation.z=0}}}function V_({toys:i,all:t,d:e,own:n,times:s=1}){let{one:r,stalks:o,eyes:a}=fo(i),l=new nt,c=i.paint("#e8ebf0",{metal:1,rough:.2});l.add(i.rod(.07,2.4,c,[0,1.2,-1.2]),i.rod(.07,2.4,c,[0,1.2,1.2]));let h=i.brick(.06,.42,2.4,.02,i.paint("#ff3b3b",{rough:.4}),[0,1.2,0]);l.add(h),l.position.set(1.7,Y,2);let f=new nt,u=i.paint("#ffb52e",{metal:1,rough:.14,light:1.4});f.add(i.turned("cup",[[0,0],[.42,0],[.42,.12],[.1,.24],[.1,.5],[.5,.8],[.6,1.4],[.52,1.4],[.4,.85],[0,.6]],u),i.ring(.3,.06,u,[.62,1.05,0]),i.ring(.3,.06,u,[-.62,1.05,0])),t.add(r,l,f);let p=Array.from({length:Math.min(4,s-1)},(d,v)=>{let{one:m}=fo(i);return m.scale.setScalar(.42),t.add(m),m});return{sounds:[[.4,"squeak"],[.85,"tada"]],camera:{from:[1.2,-.7,11],to:[.2,0,0],fov:28},at(d){let v=-1.5+d*.95+lt(d,5)*.05;r.position.set(v,Y,2),r.rotation.y=-.35,r.scale.set(1.15+lt(d,5)*.05,1.15,1.15),o.forEach((g,_)=>g.rotation.set(0,0,lt(d,4,_*2)*.16-.1)),a.forEach(g=>{g.look(.3,d>1?.5:0),g.shut(d<.8?.45:0)}),p.forEach((g,_)=>{g.position.set(v-2.4-_*1.3+(_===1?Math.max(0,d-.6)**2*3:0),Y+(_===1&&d>.6?.2:0),2.7),g.rotation.y=-.35});let m=d-.85;return h.visible=m<.5,h.position.x=Math.max(0,m)*3,h.rotation.y=Math.max(0,m)*2,f.position.set(-1.6,Q(5,Y,ls(d,.8,1.2,.05)),3),f.scale.setScalar(.9),d>.85&&e.set.paper.at((d-.85)*1.1),{shake:.4*pt(d,1.1,8)}}}}function H_({toys:i,all:t,own:e}){let n=nc(i,"#ff3b3b","20"),s=nc(i,"#2fa34a","5");n.position.set(-1.6,Y,1.4),s.position.set(1.6,Y,1.4);let r=new nt,o=i.paint("#c08a4e",{rough:.7}),a=i.sign("20",.34,i.paint("#4a2c10",{rough:.7}));a.position.set(0,.45,.47),r.add(i.brick(1.05,.9,.9,.05,o,[0,.45,0]),i.box(.2,.92,.92,i.paint("#e8c48a",{rough:.5}),[0,.45,0]),a);let l=Ae(i,{hair:"#3b82ff"}),c=Ae(i,{hair:"#ff3b3b"});return t.add(n,s,r,l,c),{sounds:[[0,"ring"],[.5,"squeak"],[1.2,"ohh"]],camera:{from:[0,-.3,12.2],to:[0,.25,0],fov:28},at(h){s.leaf.rotation.y=-1.9*$t(h,.1,.4),n.leaf.rotation.y=-1.25*$t(h,.75,1.1);let f=Oi(h,{from:[1.5,1.5,2.6],speed:[.05,1,0],floor:Y,fall:12,bounce:.25,times:2});r.position.set(f.x,f.y,f.z),r.rotation.y=.2;let u=gi(h,.42,.4);l.position.set(1.75,Y+(h>.5?u.y:0),1.75),l.scale.setScalar(1.12*$t(h,.2,.5)),l.both(h>.5?1:.3,0),l.mouth(h>.5?1:0),l.eyes.look(0,-.4),c.position.set(Q(-1.9,-1.3,$t(h,.9,1.2)),Y,1.7),c.rotation.y=.7*Kt(h,1,1.3),c.scale.setScalar(1.12);let p=Kt(h,1.45,1.6)-Kt(h,2.1,2.3);return c.both(.42*p,.3*p),c.eyes.look(h>1.45?0:.9,h>1.45?.2:-.3),c.mouth(h>1&&h<1.5?1:0),{shake:.3*pt(h,.62,8)}}}}function W_({toys:i,all:t,own:e}){let n=ho(i,"#ff3b52"),s=i.paint("#ff3b52",{rough:.12,light:1.1}),r=i.eyes(.17,.46,{lid:s});r.position.set(0,.25,.93);let o=i.ball(.12,i.paint("#17181d"),[0,-.18,.93],[1,1.2,.4]);return n.add(r,o),t.add(n),{sounds:[[.12,"pfff"],[2,"splat"]],camera:{from:[0,-.3,12.2],to:[0,.3,0],fov:29},at(a){let l=Pe((a-.1)/1.75),c=l*15,h=2.9*Math.sin(l*Math.PI)**.6,f=1-l,[u,p]=[Math.sin(c)*h,.5+Math.sin(c*1.6+1)*1.3*f+l*-.6],d=a>1.85,v=Le(a,1.85,2.02,2);n.position.set(d?.2:u,d?Q(-.1,Y+.12,v):p,2.4+Math.cos(c)*.6*f),n.rotation.set(0,0,a<.1||d?d?.3:0:-c+Math.PI/2);let m=1.45*(.24+.76*f);return n.scale.set(m*(d?1.5:1),m*(d?.5:1+.12*Math.sin(a*50)),m),r.look(d?0:Math.sin(c),0),r.shut(d?.55:0),o.scale.set(.12,d?.03:.15,.05),{}}}}function X_({toys:i,all:t,d:e,own:n,times:s=1}){let r=new nt,o=i.paint("#f3f5fa",{rough:.1,light:.9}),a=i.paint("#ffc933",{metal:1,rough:.18}),l=i.paint("#3fb3ff",{rough:.06,light:1.4,glow:.1}),c=i.eyes(.17,.5,{lid:o});c.position.set(0,.95,1.02),r.add(i.slab("tub",1.9,.16,m=>co(m,4,1.3,.55),o,[0,.95,0]),i.brick(4.3,2.1,.2,.3,o,[0,1.62,0],[Math.PI/2,0,0]),i.slab("sea",.2,.05,m=>co(m,3.7,1.6,.3),l,[0,1.72,0],[Math.PI/2,0,0]),c,i.ring(.15,.03,i.paint("#17181d"),[0,.66,1],[0,0,Math.PI],Math.PI));for(let m of[-1.5,1.5])for(let g of[-.6,.6])r.add(i.ball(.22,a,[m,.2,g]));let h=new nt;h.add(i.rod(.1,1.2,a,[0,.5,0]),i.rod(.1,.7,a,[.3,1.05,0],[0,0,Math.PI/2]),i.rod(.1,.3,a,[.62,.92,0])),h.position.set(-1.9,1.6,0);let f=i.rod(.09,1.1,l,[-1.28,1.9,0]);r.add(h,f);let{one:u,eyes:p}=po(i);r.add(u),r.position.set(0,Y,1.8);let d=Array.from({length:Math.min(8,(s-1)*3)},(m,g)=>{let{one:_}=po(i);return _.scale.setScalar(.5),_.place=[(g%2?1:-1)*(2.7+(g>>1)*.75),2.6+g%3*.5],t.add(_),_}),v=Array.from({length:14},(m,g)=>{let _=i.ball(.13+g%3*.05,l);return t.add(_),_});return t.add(r),{sounds:[[0,"water"],[.5,"quack"],[1.4,"quack"]],camera:{from:[.8,.1,11.6],to:[0,.05,0],fov:29},at(m){let g=lt(m,4);return r.rotation.z=g*.025,u.position.set(g*.7,1.82+lt(m,5.4,1)*.12,.05),u.rotation.set(0,.3+g*.4,lt(m,4,1)*.16),p.look(.2,.1),d.forEach((_,y)=>{let{y:M,press:b}=gi(m+y*.13,.36,.3);_.position.set(_.place[0],Y+.12+M,_.place[1]),_.rotation.y=-_.place[0]*.2+lt(m,6,y)*.2,_.scale.set(.5*(1+b*.2),.5*(1-b*.3),.5)}),c.look(.1,.9),c.shut(.25),f.scale.x=.09*(1+lt(m,40)*.15),v.forEach((_,y)=>{let M=y%2?1:-1,b=(m*1.1+y*.137)%1,S=Oi(b*1.1,{from:[M*2,Y+1.7,2+y*7%5*.2-.4],speed:[M*(.6+y%4*.35),1.6+y%3*.7,.8],floor:Y+.08,fall:8,bounce:.2,times:1});_.position.set(S.x,S.y,S.z)}),{}}}}function q_({toys:i,all:t,value:e,own:n}){let s=nc(i,"#7a4a24",String(e??169));s.position.set(.7,Y,1.2);let r=Ae(i,n),o=new nt,a=i.paint("#ffc933",{metal:1,rough:.16,light:1.3});o.add(i.ring(.34,.09,a,[0,0,0]),i.rod(.075,1.3,a,[.95,0,0],[0,0,Math.PI/2]),i.box(.12,.34,.12,a,[1.45,-.18,0]),i.box(.12,.26,.12,a,[1.2,-.14,0]));let l=i.eyes(.2,.5,{lid:i.paint("#7a4a24",{rough:.3})});return l.position.set(.85,1.75,.12),s.leaf.add(l),t.add(s,r,o),{sounds:[[.15,"rattle"],[.75,"rattle"],[1.45,"ohh"]],camera:{from:[-.4,-.3,11.6],to:[0,.2,0],fov:28},at(c){let h=c>.12&&c<.6||c>.75&&c<1.25,f=Kt(c,1.35,1.5);return r.scale.setScalar(1.25),r.position.set(-1.6,Y,2.3),r.rotation.y=Q(.95,.05,f),r.arm(1,Q(.5,.45,f),Q(1.3,.2,f)),r.arm(0,.45*f,.2*f),r.eyes.look(f>.5?0:.7,.1),r.mouth(f>.5?1:0),o.position.set(Q(-1.15,-2.5,f),Q(Y+1.35,Y+.35,Le(c,1.35,1.6)),2.6),o.rotation.set(h?lt(c,34)*.7:0,.12,f*-.5),s.rotation.z=h?lt(c,34)*.012:0,l.look(-.8,-.1),l.shut(c<.4?.9:h?.4:.15),{shake:h?.12:0}}}}function Y_({toys:i,all:t,own:e}){let n=new nt,s=i.paint("#e9dcc6",{rough:.6});n.add(i.box(.5,3.4,.6,s,[-2.2,1.7,0]),i.box(.5,3.4,.6,s,[2.2,1.7,0]),i.box(4.9,.5,.6,s,[0,3.45,0]),i.box(4,3.2,.05,i.paint("#0b0c11",{rough:.9}),[0,1.6,-.2]));for(let h=0;h<7;h+=1)n.add(i.brick(.72,.95,.12,.3,i.paint(h%2?"#ffffff":"#ff3b3b",{rough:.4}),[(h-3)*.7,3.1,.62],[-.65,0,0]));let r=new nt,o=i.paint("#aab3c2",{metal:.7,rough:.35});for(let h=0;h<12;h+=1)r.add(i.box(3.9,.24,.1,o,[0,h*.262+.13,0],[.18,0,0]));let a=i.eyes(.26,.9,{lid:o});a.position.set(0,1.75,.12),r.add(a,i.ring(.24,.045,i.paint("#17181d"),[0,1.2,.12],[0,0,0],Math.PI)),n.add(r),n.position.set(0,Y,1.3);let l=["Z","Z","Z"].map(h=>{let f=i.sign(h,.6,i.paint("#ffffff"),{deep:.12,edge:.02});return t.add(f),f});t.add(n);let c=.42;return{sounds:[[0,"shutter"],[c,"boom"],[1.1,"snore"]],camera:{from:[.6,-.4,12],to:[0,.35,0],fov:28},at(h){return r.position.y=(1-Le(h,0,c,1.8))*3.1+.12*pt(h,c,6)*Math.abs(Math.sin((h-c)*26)),a.look(0,0),a.shut(h<.75?.35:Q(.35,1,Kt(h,.75,1))),l.forEach((f,u)=>{let p=h-1.05-u*.3;f.visible=p>0,f.position.set(1.2+p*.6+u*.1,Y+2.7+p*.9,2),f.scale.setScalar(.35+p*.35),f.rotation.z=lt(p,3)*.2-.1}),{shake:1.3*pt(h,c,7),shock:c}}}}function $_({toys:i,all:t,d:e,color:n,own:s}){let r=i.paint("#c8102e",{rough:.55}),o=[-1,1].map(h=>{let f=new nt;for(let u=0;u<9;u+=1)f.add(i.rod(.36,6.4,r,[h*(.3+u*.62),.9,0],void 0,.36));return f.position.z=3,t.add(f),f}),a=Ae(i,s),l=new nt,c=i.paint("#17181d",{rough:.25});return l.add(i.rod(.5,.06,c,[0,0,0]),i.rod(.3,.5,c,[0,.27,0]),i.rod(.31,.1,i.paint("#ff3b3b"),[0,.08,0])),l.position.set(0,1.42,0),a.crest.visible=!1,a.body.add(l),a.scale.setScalar(1.55),t.add(a),{sounds:[[0,"drum"],[.62,"tada"]],camera:{from:[0,-.4,12],to:[0,.15,0],fov:28},at(h){let f=Kt(h,.12,.75);o.forEach((p,d)=>{let v=d?1:-1;p.position.x=v*f*3.3,p.children.forEach((m,g)=>{m.position.x=v*(.3+g*Q(.62,.32,f))+lt(h,6,g)*.03,m.rotation.z=v*f*.05*g*.2})});let u=Kt(h,1,1.25)-Kt(h,1.7,1.95);return a.position.set(0,Y+gi(Math.max(0,.5-h),.5,.2).y,1.9),a.body.rotation.x=u*.7,l.position.set(u*.65,1.42+u*.2,u*.3),l.rotation.z=-u*.9,a.arm(1,.35+u*.4,u*.7),a.arm(0,h<.95?.95+lt(h,13)*.15:.1,0),a.mouth(0),a.eyes.shut(u*.9),h>.6&&e.set.paper.at(h-.6),{}}}}function Z_({toys:i,board:t,all:e,own:n}){let s=new nt,r=i.paint("#17181d",{rough:.25}),o=i.paint("#8a4a1f",{rough:.3}),a=i.eyes(.62,.001);a.children[1].visible=!1,a.position.z=-.15,s.add(i.ring(1.15,.13,i.paint("#d6dbe4",{metal:1,rough:.12,light:1.4}),[0,0,0]),i.pill(.17,1.3,o,[1.25,-1.25,0],[0,0,Math.PI/4]),a);let l=Ae(i,n);l.position.set(2.7,Y,2.4),l.scale.setScalar(1.2);let c=new nt,h=i.paint("#ffd21f",{rough:.3});c.add(i.brick(2.6,.34,.05,.03,h,[1.3,0,0]),i.brick(.8,.8,.4,.2,r,[-.1,0,0]));for(let f=0;f<9;f+=1)c.add(i.box(.025,f%2?.1:.18,.02,r,[.5+f*.24,.07,.04]));return c.position.set(-3.4,Y+.6,2.6),e.add(s,l,c),t.position.x=-.4,{sounds:[[.05,"whoosh"],[.55,"squeak"],[1.1,"ohh"]],at(f){let u=$t(f,0,.4);return s.position.set(Q(4,-.3,u)+lt(f,2.4)*.45,Q(-1,.95,u)+lt(f,3.1)*.25,1.9),s.rotation.z=lt(f,2)*.08,a.look(lt(f,2.4,1)*.9,lt(f,3.1,1)*.6),c.scale.x=.2+.8*$t(f,.35,.75),l.both(.86+lt(f,16)*.05,.25),l.mouth(1),l.rotation.set(0,-.5,lt(f,8)*.06),l.eyes.look(-.6,.4),{}}}}function J_({toys:i,all:t,own:e}){let n=new nt,s=i.paint("#7a4424",{rough:.45}),r=i.paint("#4b2712",{rough:.45}),o=i.paint("#fff4da",{rough:.4}),a=i.paint("#17181d",{rough:.3}),l=[.5,.78].map(u=>{let p=new nt;return p.add(i.brick(.09,u,.05,.03,a,[0,u/2,0])),p.position.set(0,0,.62),n.add(p),p});n.add(i.brick(2.5,2.7,1,.1,s,[0,.2,0]),i.box(2.2,.2,1.3,r,[-.85,1.95,0],[0,0,.7]),i.box(2.2,.2,1.3,r,[.85,1.95,0],[0,0,-.7]),i.rod(.92,.1,o,[0,0,.52],[Math.PI/2,0,0]),i.box(.9,.9,.1,a,[0,1.3,.48]));let c=[-1,1].map(u=>{let p=new nt;return p.position.set(u*.46,1.3,.56),p.add(i.box(.46,.92,.06,r,[-u*.23,0,0])),n.add(p),p}),h=Ae(i,e);h.scale.setScalar(.72),n.add(h);let f=new nt;return f.add(i.rod(.04,1.5,a,[0,-.75,0]),i.rod(.32,.12,i.paint("#ffb52e",{metal:1,rough:.15}),[0,-1.5,0],[Math.PI/2,0,0])),f.position.set(0,-1.1,.2),n.add(f),n.position.set(0,.05,1.6),n.scale.setScalar(.84),t.add(n),{sounds:[[0,"tick"],[.3,"cuckoo"],[.95,"cuckoo"],[1.6,"cuckoo"]],camera:{from:[.8,0,11.4],to:[0,.35,0],fov:28},at(u){let p=(u-.25)%.65,d=u<.25||u>2.2?0:Kt(p,0,.1)-Kt(p,.42,.55);return c.forEach((v,m)=>v.rotation.y=(m?1:-1)*2*Math.min(1,$t(u,.2,.3))*-1*(m?-1:1)),h.position.set(0,.62,.1+d*.95),h.both(d,.4),h.mouth(d>.5?1:0),l[0].rotation.z=-u*2,l[1].rotation.z=-u*24,f.rotation.z=lt(u,4.8)*.45,n.rotation.z=lt(u,4.8,1.5)*.02,{}}}}function K_({toys:i,all:t,value:e,own:n}){let s=i.paint("#3f4c78",{rough:.6,light:.5}),r=i.paint("#f4f8ff",{rough:.5});[[-2.6,2.6,.6],[.4,3.6,-.6],[3.2,2.9,.2]].forEach(([l,c,h],f)=>{t.add(i.turned(`peak${f}`,[[c*.72,0],[c*.46,c*.36],[c*.3,c*.62],[c*.12,c*.9],[0,c]],s,[l,Y,h]),i.turned(`snow${f}`,[[c*.315,c*.6],[c*.22,c*.7],[c*.14,c*.9],[0,c*1.02]],r,[l,Y,h]))});let o=Ae(i,n);o.position.set(-3.1,Y+1.35,2.3),o.scale.setScalar(1.1),t.add(o,i.ball(1.2,s,[-3.1,Y+.25,2.1],[1.2,.95,1]));let a=[0,1,2].map(l=>{let c=i.sign(String(e??45),1,i.paint(["#ffb52e","#ff8a5c","#c76bff"][l],{rough:.25}),{deep:.2,edge:.03});return t.add(c),c});return{sounds:[[.05,"yodel"],[.7,"yodel",{volume:.5}],[1.35,"yodel",{volume:.22}]],camera:{from:[0,0,12.6],to:[0,.3,0],fov:29},at(l){let c=l<.55;return o.rotation.y=.8,o.both(c?.72:.2,c?.9:.4),o.mouth(c?1:0),o.eyes.look(.6,c?.4:.1),o.body.rotation.z=c?-.12:.05,a.forEach((h,f)=>{let u=l-.08-f*.65;h.visible=u>0;let p=$t(u,0,.6,2);h.position.set(Q(-2.2,-.4+f*2.1,p),Q(.3,1.2+f*.55,p),Q(2.4,1.2-f,p)),h.scale.setScalar((1.5-f*.42)*(.3+.7*p)),h.rotation.set(0,-.2,lt(l,3,f)*.06)}),{}}}}function j_({toys:i,all:t,d:e,own:n}){let s=mo(i,{rocket:!0});t.add(s.one);let r=Ae(i,{...n,glasses:!0});return r.position.set(-.1,1.72,0),r.rotation.y=.8,s.one.add(r),{sounds:[[0,"tick"],[.68,"whoosh"],[.7,"boom",{volume:.5}]],camera:{from:[.6,-.6,12],to:[0,.1,0],fov:28},at(o){let a=-2.4+o*.7,l=Math.max(0,o-.7),c=a+l*l*3.6;return s.one.position.set(c,Y+(l>0?.25+lt(o,40)*.03:0),2.4),s.one.rotation.z=l>0?.16*$t(l,0,.3):0,s.one.rotation.y=-.25,s.move(o*(1+l*6),l>0?.3:0),r.both(l>0?1:.2,0),r.mouth(l>0?1:0),r.body.rotation.z=l>0?.35:0,e.set.sparks.burst(c-1.4,Y+1.75,2.4,{fast:7,wide:.5,fall:3,life:.5,way:[-1,.1,0]}).at(l>0?l%.5+.02:-1),e.set.smoke.uniforms.from.value.set(c-2,Y,2.2),e.set.smoke.at(l),{shake:l>0?.3:0}}}}function Q_({toys:i,all:t,d:e,color:n,own:s}){let r=new nt,o=i.paint("#ff3b52",{rough:.25}),a=i.paint("#ffc933",{metal:1,rough:.2,light:1.2});r.add(i.brick(2.5,1.8,2.2,.1,o,[0,.9,0]),i.box(.4,1.82,2.24,a,[0,.9,0]),i.box(2.54,1.82,.36,a,[0,.9,0]));let l=new nt;l.add(i.brick(2.8,.45,2.5,.08,o,[0,0,0]),i.box(.42,.47,2.54,a,[0,0,0]),i.ring(.36,.1,a,[-.34,.5,0],[0,.5,0]),i.ring(.36,.1,a,[.34,.5,0],[0,-.5,0]));let c=Ae(i,s);return c.scale.setScalar(1.35),t.add(r,l,c),r.position.set(0,Y,2),{sounds:[[.05,"rattle"],[.34,"pop"],[.4,"tada"]],at(h){r.rotation.z=h<.34?lt(h,50)*.05:0;let f=Oi(Math.max(0,h-.34),{from:[0,Y+1.95,2],speed:[2.3,7,-.6],floor:Y+.25,fall:10,bounce:.3,times:3});l.position.set(f.x,f.y,f.z),l.rotation.z=h<.34?lt(h,50)*.05:-Math.min(Tn,(h-.34)*4.4);let u=ls(h,.34,.75,.14);return c.visible=h>.32,c.position.set(0,Y+.2+u*1.35,2),c.both(1,0),c.mouth(1),c.rotation.y=lt(h,4)*.3,h>.34&&e.set.paper.at((h-.34)*1.2),{shake:.7*pt(h,.34,7)}}}}var Kh={breakfast:y_,three_doubles:b_,two_doubles:S_,three_triples:w_,three_twenties:T_,three_of_a_kind:A_,same_bed:E_,tight_group:R_,straight:Yd,overtake:i=>Yd({...i,slow:!0}),both_bulls:C_,all_red:I_,all_green:P_,sandwich:L_,slide:D_,upstairs:N_,repdigit:U_,ton:F_,counter:O_,landing:B_,best_so_far:k_,cheer_up:z_,three_misses:G_,lonely_one:V_,wrong_door:H_,crash:W_,serial_bust:X_,bogey:q_,closed_shop:Y_,premiere:$_,wire:Z_,steady:J_,echo:K_,comeback:j_,surprise:Q_};var ty={cool:.5,key:3.6,keyWide:.55,env:.5,rim:1.1,beams:.5,burst:.2,wall:.6,tubes:.9,people:.9,wild:.6,edge:.65,exposure:1.05},ey={from:[-.6,-.2,12.4],to:[0,.12,0],fov:28};function Jd(i,{trick:t,darts:e,color:n,title:s="",by:r="",golden:o=!1,value:a=null,dice:l=0,times:c=1,mood:h="cheer",own:f={hair:n}}){let{stage:u,set:p,desk:d,toys:v}=i,{view:m,board:g}=u;v.golden=o,g.group.position.set(0,1,-.8),g.group.rotation.set(0,0,0),g.group.scale.setScalar(1.16),g.glow({}),i.pose(e,n,3);let _=new nt,y=[],M=(U,...z)=>{U.add(...z),y.push(...z)},S=(Kh[t]??Kh.surprise)({d:i,toys:v,all:_,on:M,board:g.group,darts:e,color:n,value:a,times:c,own:f,v:l,title2:s.replace(/[!¡]/g,"").toLocaleUpperCase()});u.props.add(_),d.colors(...o?["#ffa51f","#6b3a00"]:S.colors??[n,i.theme.second],!0),p.colors(o?"#ffb52e":n,"#ffffff","#ffd23f",o?"#ff9d14":i.theme.second);let x=Pe(i.wide/1.4,.5,1),{from:w,to:R,fov:E}=S.camera??ey,C=l>=.5?-1:1,N={...ty,...S.light};d.cue("party",{pace:30,more:N,mode:"fan"}),d.jump();let P=[...S.sounds??[]];return P.some(([,U])=>["tada","aww","ohh","laugh","charleston"].includes(U))||P.push([1.15,h==="cheer"?"tada":"laugh",{volume:.75}]),o&&P.push([0,"leg"]),{long:o?3.4:2.7,sounds:P,at(U){d.cue("party",{pace:10,more:N,mode:"fan"});let z=U*.12;m.from.set((w[0]+z)*C,w[1]+z*.3,w[2]/x-z),m.to.set(R[0]*C,R[1]-.38,R[2]),m.fov=E,m.roll=0;let{shake:k=0,shock:L=null}=S.at(U)??{};m.shake=k,u.film.set.shock.value=L!==null&&U>L&&U<L+.4?[.5,.6,(U-L)*2,.03*(1-(U-L)/.4)]:[0,0,0,0],p.metals.shine(U*.5),o&&(p.rain.at(U),p.rays.uniforms.color.value.set("#ffb52e"),p.rays.set(0,.6,-2,17,.3,1),d.white=.12*pt(U,.02,9)),U>.3&&i.titles.loud("trick",s,o?"#ffc94d":n,r)},end(){_.removeFromParent();for(let U of y)U.removeFromParent();g.group.rotation.set(0,0,0),S.end?.(),v.golden=!1}}}function hs(i,{darts:t,color:e,colors:n,y:s=1.35,z:r=-2.4,size:o=1.08}){let{board:a}=i.stage;return a.group.position.set(0,s,r),a.group.scale.setScalar(o),a.glow({}),i.pose(t,e,3),i.desk.colors(...n,!0),Math.max(.46,Math.min(1,i.wide/1.55))}var ny=(i,t,e)=>t==="own"?i.set.metals.own(e):[i.set.metals[t],i.set.metals[`${t}Side`]];function us(i,t,e,n,{room:s=8,high:r=2,z:o=1.8}={}){let[a,l]=ny(i,e,n),c=i.set.word(String(t).toLocaleUpperCase(),"gold",{front:a,side:l});return c.size=c.fit(s,r),c.group.scale.setScalar(c.size),c.group.position.set(0,Y,o),i.stage.props.add(c.group),c}var fs=(i,t,e,n=.4,s=.045)=>{let r=t-e;i.stage.film.set.shock.value=r>0&&r<.6?[.5,n,.05+$t(r,0,.6,2)*1.2,s*(1-r/.6)]:[0,0,0,0],i.stage.floor.uniforms.wave.value=[0,1.6,Math.max(0,r)*9,r>0?2.2*Math.exp(-r*2):0]};function Kd(i,{darts:t=[],text:e,metal:n="silver",color:s,name:r="",more:o=[],sound:a="sting",big:l=!1,record:c=null}){let{set:h,stage:f,desk:u}=i,p=hs(i,{darts:t,color:s,colors:[s,i.theme.second]}),d=us(i,e,n,s,{room:8.4*p,high:l?2.2:1.8});h.colors(s,"#ffffff",i.theme.second,"#ffd98a");let v=.34;return{long:l?4.6:3.2,sounds:[[.05,"whoosh"],[v,a]],at(m){let{view:g}=f;d.letters.forEach((y,M)=>{let b=v+M*.03,S=Le(m,b-.3,b,2);y.visible=m>b-.3,y.position.y=(1-S)*(5/d.size)+.014*pt(m,b,7)*Math.sin((m-b)*40),y.rotation.x=(1-S)*-.8});let _=Math.max(0,m-v);g.from.set(Math.sin(_*.25)*1.4,.1+_*.12,12.6/p-$t(m,0,1)*.8),g.to.set(0,.25,0),g.fov=27+4*pt(m,v,5),g.roll=0,g.shake=1.6*pt(m,v,5),h.metals.shine(.8+m*.6),u.cue("party",{pace:14,more:l?{}:{burst:.3,beams:.5,people:.8,wild:.5,cool:.6},mode:"up"}),fs(i,m,v),h.smoke.uniforms.from.value.set(0,Y,1.9),h.smoke.at(m-v),l&&h.paper.at(m-v),m>.6&&i.titles.third("word",r||o[0]||"",s,r?o:o.slice(1),c)},end:()=>d.group.removeFromParent()}}function jd(i,{darts:t,name:e,color:n,more:s=[],text:r,big:o,record:a=null}){let{set:l,stage:c,desk:h}=i,{board:f}=c,u=hs(i,{darts:t,color:n,colors:[n,i.theme.second]}),p=us(i,e,"own",n,{room:8.2*u,high:o?2.1:1.7});l.colors(n,"#ffffff",n,"#ffd98a"),Kn(c.wall,a??r,a?"#ffb63d":"#ffffff");let d=t.at(-1),v=d&&d.x!==null?[d.x,d.y]:[0,0],m=[v[0]*1.08,1.35+v[1]*1.08,-2.4],g=.62,_=.98;return l.fire.set(o?[[-5,-1.4,_],[5,-1.4,_+.05],[-3.5,-3.2,_+.2],[3.5,-3.2,_+.25]]:[]),{long:o?5:3.9,sounds:[[0,"dart1"],[.1,"whoosh",{volume:.7}],[_-.02,"leg"]],at(y){let{view:M}=c;d&&i.fly(t.length-1,d,{part:Pe(y/.11),after:Math.max(0,y-.11),near:!0});let b=Kt(y,.42,_+.1),S=Math.max(0,y-_);M.from.set(Q(m[0]+.5,-2.6+S*.9,b),Q(m[1]-.3,-.9+S*.25,b),Q(m[2]+1.7,12/u-S*.25,b)),M.to.set(Q(m[0],0,b),Q(m[1],.3,b),Q(m[2],0,b)),M.fov=Q(34,26,b)+3*pt(y,_,5),M.roll=Q(-.1,0,b),M.shake=.4*pt(y,.11,9)+1.4*pt(y,_,5),p.letters.forEach((x,w)=>{let R=g+w*Math.min(.05,.4/p.letters.length),E=$t(y,R,R+.42,3);x.visible=y>R,x.position.y=(1-E)*-1.1,x.rotation.set(0,(1-E)*2.6,0)}),l.metals.shine(.5+y*.8),h.cue(y<.45?"leg":"party",{pace:y<.45?8:9,more:{cool:.35,words:.5,burst:o?.7:.3,wild:o?1:.7,env:.5},mode:"up"}),f.crown.uniforms.hit.value=[0,y%.95,1.4,0],c.tubes.uniforms.kick.value=2*pt(y,_,1.8),fs(i,y,_),y<g?l.sparks.burst(m[0],m[1],m[2]+.06,{fast:3.4,wide:1.1,fall:3,life:.6,size:.7}).at(y-.11):l.sparks.burst(0,Y+.05,1.9,{fast:8,wide:1.8,fall:7,life:1.1,way:[0,.7,.3],heat:n}).at(y-_),l.fire.at(y),l.paper.uniforms.spread.value=1,l.paper.at(o?y-_:-1),l.more.fountain([[-5.6,Y,.2],[5.6,Y,.2]],{long:1.4,fast:8}).at(y-_),a&&l.rain.at(y-_),y>_+.15&&i.titles.third("leg",r,n,s,a)},end:()=>p.group.removeFromParent()}}function Qd(i,{darts:t,name:e,color:n,text:s,more:r=[],record:o=null,metal:a="gold"}){let{set:l,stage:c,desk:h}=i,{board:f}=c,u=hs(i,{darts:t,color:n,colors:["#ffa51f",i.theme.second],y:1.2,z:-1.6,size:1.15}),p=us(i,s,a,n,{room:7*u,high:2.3,z:1.9});l.colors("#ffb52e","#fff4d6",n,"#ffd98a"),Kn(c.wall,o??s,o?"#ffb63d":"#ffffff");let d=t.filter(y=>y.x!==null&&y.x!==void 0),v=.52,m=d.length*v+.05,g=m+.5;l.fire.set([[-4.8,-1.4,g],[4.8,-1.4,g+.04],[-3.3,-3.2,g+.18],[3.3,-3.2,g+.22]]);let _=y=>[d[y].x*1.15,1.2+d[y].y*1.15,-1.6];return{long:g+4.4,sounds:[...d.map((y,M)=>[M*v+.08,`dart${1+M}`]),[Math.max(0,g-.86),"rise"],[g,"leg"],[g,"boom"]],at(y){let{view:M}=c,b=Math.min(d.length-1,Math.floor(y/v)),S=Math.max(0,y-g);if(y<m&&b>=0){let w=y-b*v;d.forEach((N,P)=>{let U=t.indexOf(N);P<b?i.fly(U,N,{part:1,after:9}):P>b?c.darts[U].group.visible=!1:i.fly(U,N,{part:Pe(w/.1),after:Math.max(0,w-.1),near:!0})});let[R,E,C]=_(b);M.from.set(R+(b%2?-.7:.7)+w*.2,E-.4,C+1.9-w*.3),M.to.set(R,E,C),M.fov=34,M.roll=b%2?.1:-.1,M.shake=.5*pt(w,.1,9),l.sparks.burst(R,E,C+.06,{fast:3.2,wide:1.1,fall:3,life:.5,size:.7}).at(w-.1),i.titles.third(`way ${b}`,i.ui.bed(d[b].bed),n)}else{y<g&&i.titles.off();let w=$t(y,m,g+.3,2);M.from.set(Q(1.6,-1.2+S*.5,w),Q(-1.1,.1+S*.1,w),Q(7.5,12.4,w)/u-S*.15),M.to.set(0,Q(-.4,.2,w),Q(1.6,0,w)),M.fov=27+4*pt(y,g,5),M.roll=0,M.shake=.5*Kt(y,m,g)*(y<g?1:0)+2*pt(y,g,5),l.sparks.burst(0,Y+.1,2.1,{fast:10,wide:1.6,fall:7,life:1.4,way:[0,.8,.3],size:1.4}).at(y-g)}let x=Le(y,m,g,1.6);p.group.visible=y>m,p.group.position.y=Y-(1-x)*p.size*1.05+.04*pt(y,g,7)*Math.sin(y*40),l.metals.shine(.9+y*.4),h.cue(y<g?"leg":"party",{pace:y<g?10:15,more:y<g?{key:6,keyWide:.5,close:0,dark:.9}:{words:.55},mode:S<2?"up":"cross"}),h.white=.2*pt(y,g,9),f.crown.uniforms.hit.value=[0,y<m?y%v:S%.95,1.5,0],c.tubes.uniforms.kick.value=2.2*pt(y,g,1.8),fs(i,y,g),l.rays.uniforms.color.value.set("#7aa2ff"),l.rays.set(0,.6,-2.6,17,.2*Kt(y,g,g+.2),1),l.smoke.uniforms.from.value.set(0,Y,2),l.smoke.at(y-g),l.fire.at(y),l.paper.at(y-g),l.more.fountain([[-5.6,Y,.2],[5.6,Y,.2]],{long:2.4}).at(y-g-.2),o&&l.rain.at(y-g-.6),y>g+.5&&i.titles.third("finish",e,n,r,o)},end:()=>p.group.removeFromParent()}}function tp(i,{darts:t,name:e,color:n,text:s,hot:r,record:o=null}){let{set:a,stage:l,desk:c}=i,h=hs(i,{darts:t,color:n,colors:[n,i.theme.second],y:1.1,z:-1.8,size:1.12}),f=us(i,s,"silver",n,{room:6.6*h,high:2.1,z:1.7}),u=.3;o&&Kn(l.wall,o,"#ffb63d");let p=f.width*f.size/2;return r&&a.fire.set([-.8,-.4,0,.4,.8].map((d,v)=>[d*p,1.1,u+.05+Math.abs(v-2)*.05]).concat([[-p-.9,1.4,u+.35],[p+.9,1.4,u+.4]])),{long:o?3.4:r?2.9:2.3,sounds:[[0,"whoosh"],[u,r?"fire":"sting"],[u,"boom",{volume:r?.8:.45}]],at(d){let{view:v}=l,m=$t(d,0,u,1.6),g=.3*pt(d,u,5)*Math.cos((d-u)*16);f.group.position.x=-(1-m)*15,f.letters.forEach((y,M)=>y.rotation.set(0,0,d<u?.12:-g*(1+M*.2))),v.from.set(1.4-d*.5,-.5+d*.15,11.6/h),v.to.set(0,.15,0),v.fov=27+3*pt(d,u,5),v.roll=0,v.shake=1.5*pt(d,u,5),a.metals.shine(.4+d);let _=r?{cool:.25,people:1.1}:{burst:.2,beams:.5,people:.7,wild:.45,cool:.6};c.cue("party",{pace:14,more:o?{..._,words:.5}:_,mode:"fan"}),a.sparks.burst(p*.6,Y+.04,1.9,{fast:9,wide:.7,fall:6,life:.8,way:[1,.45,.4],size:1.1}).at(d-u+.08),fs(i,d,u),a.fire.mesh.material.uniforms.tall.value=3.4,a.fire.at(r?d:-1),o&&a.rain.at(d-u),d>.45&&i.titles.third("ton",e,n,[],o)},end:()=>{f.group.removeFromParent(),a.fire.mesh.material.uniforms.tall.value=4.2}}}function ep(i,{darts:t,name:e,color:n,text:s}){let{set:r,stage:o,desk:a}=i,l=hs(i,{darts:t,color:n,colors:["#ff3b2e","#5a0d16"],y:1.15,z:-1.8,size:1.12}),c=us(i,s,"red",n,{room:7.4*l,high:1.9,z:1.7}),h=.2,f=.95;return{long:2.1,sounds:[[0,"bust1"],[f,"bust2",{volume:.7}]],at(u){let{view:p}=o;c.letters.forEach((d,v)=>{let m=Le(u,h-.2,h+v*.02,2),g=f+v*.1,_=Pe((u-g)/.34),y=_>=1?.09*pt(u,g+.34,6)*Math.abs(Math.sin((u-g)*20)):0;d.position.y=(1-m)*(5/c.size),d.rotation.set(Math.PI/2*(_*_-y)*(_>0?1:0),0,.05*(v%2?1:-1)*_),d.position.z=_*.3}),p.from.set(-1.8+u*.5,.5,11.4/l),p.to.set(0,0,0),p.fov=27,p.roll=-.03+.02*u,p.shake=1.1*pt(u,h,6)+.7*pt(u,f+.5,5),a.cue("night",{pace:u<.1?40:6,more:{key:2.4,keyWide:.6,env:.75,rim:1.6,ring:.6,crown:.5,rings:.6,people:.25,dark:.35,edge:.95}}),o.tubes.uniforms.kick.value=1.4*pt(u,.02,9),fs(i,u,h,.4,.03),u>.5&&i.titles.third("bust",e,n)},end:()=>c.group.removeFromParent()}}function np(i,{name:t,color:e,by:n,killer:s,out:r}){let{set:o,stage:a,desk:l}=i,c=hs(i,{darts:[],color:e,colors:["#ff3b2e",i.theme.second],y:1.5,z:-3.4}),h=us(i,t,"silver",e,{room:7.8*c,high:1.8,z:1.2}),f=.62,u=a.darts[0];u.tint(s),u.group.visible=!0;let{board:p}=a,d=h.width*h.size/2;return{long:3.7,sounds:[[0,"whoosh"],[f,"boom"],[f,"bust2"]],at(v){let{view:m}=a,g=v/f,_=Q(-d-7,d+7,g*.62);u.group.position.set(_/1.08,(-1-1.5)/1.08,(1.2+3.4)/1.08),u.group.rotation.set(0,-Math.PI/2,0),u.group.scale.setScalar(2.6),u.body.rotation.z=v*16;for(let y of u.trails)y.visible=!0,y.material.uniforms.power.value=1.4;h.letters.forEach((y,M)=>{let b=(y.home.x*h.size+d)/(2*d),S=f*(.52+.3*b);if(v<S)return;let x=Oi(v-S,{from:[0,0,0],speed:[2.2+M%3,5+M%2*1.6,1.4-M*.6],floor:0,fall:11,bounce:.4,times:4});y.position.set(y.home.x+x.x/h.size,x.y/h.size,x.z/h.size);let w=Math.min(1.9,(v-S)*1.4);y.rotation.set(w*(M%2?2:-1.6),w*1.2,x.rest?-Math.PI/2:-w*2.2)}),m.from.set(2.6-v*.7,-.6+v*.2,11.2/c),m.to.set(0,-.1,0),m.fov=27+4*pt(v,f,4),m.roll=0,m.shake=1.9*pt(v,f,5),o.metals.shine(.5+v*.5),l.cue("party",{pace:14,more:{cool:.3,wall:.3,tubes:.7,people:.8},mode:"fan"}),o.sparks.burst(0,-.9,1.4,{fast:9,wide:1.2,fall:6,life:.9,way:[1,.5,.4],size:1.2}).at(v-f*.6),fs(i,v,f*.7),v>.9&&i.titles.third("out",n,s,[`\u25B6 ${t}`],r)},end:()=>{h.group.removeFromParent(),u.group.scale.setScalar(1)}}}function ip(i,{darts:t,name:e,color:n,from:s,to:r,more:o=[]}){let{set:a,stage:l,desk:c}=i,h=hs(i,{darts:t,color:n,colors:["#ff5a3c",i.theme.second],y:1.2,z:-2});l.renderer.localClippingEnabled=!0;let f=Y+1,u=new F(.24,1,0).normalize(),d=[new nn(u.clone(),0),new nn(u.clone().negate(),0)].map(g=>{let _=a.metals.silver.clone(),y=a.metals.silverSide.clone();_.onBeforeCompile=a.metals.silver.onBeforeCompile,_.clippingPlanes=y.clippingPlanes=[g];let[M]=[a.word(s,"gold",{front:_,side:y})],b=M.fit(6.6*h,2);return M.group.scale.setScalar(b),M.group.position.set(0,Y,1.7),l.props.add(M.group),{w:M,plane:g,front:_,side:y}}),v=us(i,r,"red",n,{room:5*h,high:2,z:1.7}),m=.42;return{long:2.9,sounds:[[m-.1,"whoosh"],[m,"bust1"],[1.5,"boom",{volume:.6}]],at(g){let{view:_}=l,y=Math.max(0,g-m-.12),M=[y*y*5.5,y*y*-1.32-Math.max(0,y-.35)**2*8,0];d[0].w.group.position.set(M[0],Y+M[1],1.7),d[0].w.group.rotation.z=-y*y*.9,d[0].plane.normal.copy(u).applyAxisAngle(new F(0,0,1),d[0].w.group.rotation.z),d[0].plane.constant=-d[0].plane.normal.dot(new F(M[0],f+M[1],0)),d[1].plane.constant=u.y*f;let b=Le(g,1.05,1.4,2);d[1].w.group.position.y=Y-b*2.4,d[0].w.group.visible=y<1.1;let S=Le(g,1.2,1.5,2);v.group.visible=g>1.2,v.group.position.y=Y+(1-S)*6,_.from.set(-1.4+g*.4,0,11.6/h),_.to.set(0,.1,0),_.fov=27,_.roll=0,_.shake=.8*pt(g,m,6)+1.4*pt(g,1.5,6),a.metals.shine(.5+g*.7),c.cue("party",{pace:12,more:{cool:.3,burst:0,wall:.3,beams:.4,people:.6,wild:.3},mode:"fan"}),a.sparks.burst(Q(-3,3,Pe((g-m+.1)/.14)),f,2,{fast:6,wide:1.2,fall:7,life:.7,way:[.6,.5,.6]}).at(g-m+.1),fs(i,g,1.5,.4,.03),g>.6&&i.titles.third("half",e,n,o)},end:()=>{for(let{w:g,front:_,side:y}of d)g.group.removeFromParent(),_.dispose(),y.dispose();v.group.removeFromParent()}}}function lc(i,{sides:t,title:e}){let{stage:n,set:s,desk:r,home:o}=i,{view:a}=n,l=Math.max(.46,Math.min(1,i.wide/1.55)),c=t.slice(0,8),h=60/112,f=2*h,u=(c.length>4?1:c.length>2?2:3)*h,p=f+u*c.length,d=p+1.5,{places:v}=i;n.panel.group.visible=!0,n.board.group.position.set(v.board.x,v.board.y,0),Kn(n.wall,e,"#ffffff");let m=c.map(g=>{let[_,y]=s.metals.own(g.color).map(S=>{let x=S.clone();return x.onBeforeCompile=S.onBeforeCompile,x}),M=s.word(g.name.toLocaleUpperCase(),"gold",{front:_,side:y,deep:.3}),b=M.fit(7.6*l,1.75);return M.group.scale.setScalar(b),M.group.position.set(0,Y,2.4),M.metals=[_,y],n.props.add(M.group),M});return{long:d,sounds:[[0,"walk"],...c.slice(1).map((g,_)=>[f+(_+1)*u,"boom",{volume:.35}]),[p+.15,"whoosh",{volume:.7}]],at(g){let _=Math.min(c.length-1,Math.max(0,Math.floor((g-f)/u))),y=g-f-_*u,M=g>f,b=Kt(g,p,d);m.forEach((C,N)=>{C.group.visible=M&&N===_&&b<.75,N===_&&C.letters.forEach((P,U)=>{let z=$t(y,U*.02,.22+U*.02);P.position.y=(1-z)*-1.15-(N<c.length-1?Kt(y,u-.14,u)*1.4:b*2),P.rotation.y=(1-z)*1.4})});let S=c[_];r.colors(M?S.color:i.theme.second,i.theme.second),b>0?r.cue("play",{pace:3,mode:"fan"}):r.cue(M?"party":"night",{pace:M?9:5,more:M?{wall:.35,words:.4,tubes:.6,burst:.2,beams:.9,people:.7,wild:.6,key:2.5,panel:.05,ring:.2,crown:.4,dark:.3}:{beams:.5,panel:.02,people:.14,phones:.5},mode:M?"board":"people"});let x=(_%2?1:-1)*Q(.5,.34,Math.min(1,y/u)),w=M?[Math.sin(x)*11/l,Q(-1.1,-.7,y),2.4+Math.cos(x)*10.4/l]:[Q(2.4,.6,g/f),Q(-1.3,-1,g/f),17/l],R=M?[0,-.65,2.2]:[0,Q(1.6,.4,g/f),0],E=b*b*(3-2*b);a.from.set(Q(w[0],o.from.x,E),Q(w[1],o.from.y,E),Q(w[2],o.from.z,E)),a.to.set(Q(R[0],o.to.x,E),Q(R[1],o.to.y,E),Q(R[2],o.to.z,E)),a.fov=Q(26,24,E),a.roll=M?x*.06*(1-E):0,a.shake=M?.9*pt(y,.02,6)*(1-E):0,s.metals.shine(g*.7);for(let C of m)for(let N of C.metals)N.envMapRotation.set(0,g*.9,0);M&&b===0?s.more.fountain([[-4.6,Y,1.2],[4.6,Y,1.2]],{long:u*.6,fast:7,heat:S.color}).at(y):s.more.at(-1),i.number.group.visible=b>.3},end(){for(let g of m){g.group.removeFromParent();for(let _ of g.metals)_.dispose()}i.number.group.visible=!0}}}var vi={key:5.6,keyWide:.4,spot:0,close:0,env:.42,rim:.7,dark:1,ring:1,crown:.9,fill:.28,panel:1,number:1,wall:.7,calm:1,burst:0,words:0,cool:0,tubes:.55,chase:.45,beams:.6,speed:1,haze:1,fog:.5,people:.5,wild:.03,phones:.1,flash:0,rings:.5,gloss:1,exposure:1,bloom:.13,streaks:.08,edge:.6,grain:.012,split:0,colorful:1.1,contrast:.35,black:0,white:0,tint:[1,1,1]},sp={play:vi,leg:{...vi,key:6,keyWide:.24,spot:.35,close:.6,wall:.1,tubes:.12,beams:.12,people:.16,phones:.16,rings:.2,panel:.8,crown:.4,dark:.5,edge:.85,fog:.3},match:{...vi,key:9,keyWide:.085,spot:.4,close:1,env:.12,rim:.25,dark:.32,ring:.16,crown:.12,fill:.05,panel:.62,number:.75,wall:.012,tubes:0,beams:0,haze:1.4,fog:.26,people:.05,wild:0,phones:.3,rings:.05,gloss:.9,bloom:.2,streaks:.16,edge:1,grain:.05,colorful:1},party:{...vi,cool:1,wall:.55,burst:.7,calm:.3,tubes:1.5,chase:1,beams:.8,speed:2.4,fog:.4,people:1.3,wild:1,phones:.2,flash:1,rings:1.6,crown:1.6,fill:.7,bloom:.12,streaks:.14,edge:.75,contrast:.5},night:{...vi,key:.6,env:.1,rim:.4,dark:.22,ring:.1,crown:.1,fill:.05,panel:.3,wall:.03,tubes:.04,beams:.05,people:.08,phones:.35,rings:.05,edge:.9},black:{...vi,key:0,env:.03,rim:.05,dark:.1,ring:0,crown:0,fill:0,panel:.05,number:.2,wall:0,tubes:0,beams:0,fog:.05,people:.02,phones:.15,rings:0}},cc=class{constructor(t){this.stage=t,this.now={...vi},this.goal=vi,this.pace=3,this.main=new Et("#ffa51f"),this.second=new Et("#4b2bff"),this.mainGoal=this.main.clone(),this.secondGoal=this.second.clone(),this.leaning=new Et,this.wanted=new Et,this.leans=0,this.leant=0,this.mode="fan",this.time=0,this.target=[0,0],this.white=0,this.beat=0}cue(t,{pace:e=3,more:n=null,mode:s=null}={}){this.goal=n?{...sp[t],...n}:sp[t],this.pace=e,s&&(this.mode=s)}colors(t,e,n=!1){this.mainGoal.set(t),this.secondGoal.set(e),n&&(this.main.copy(this.mainGoal),this.second.copy(this.secondGoal))}lean(t,e){this.leaning.set(t??this.secondGoal),this.leans=t?e*.8:0}jump(){Object.assign(this.now,this.goal),this.main.copy(this.mainGoal),this.second.copy(this.secondGoal)}move(t){let{now:e,goal:n,stage:s}=this,r=1-Math.exp(-t*this.pace);for(let o of Object.keys(vi))o==="tint"?e.tint=e.tint.map((a,l)=>a+(n.tint[l]-a)*r):e[o]+=(n[o]-e[o])*r;this.main.lerp(this.mainGoal,1-Math.exp(-t*4)),this.leant+=(this.leans-this.leant)*(1-Math.exp(-t*.5)),this.wanted.copy(this.secondGoal).lerp(this.leaning,this.stage.panel.group.visible?this.leant:0),this.second.lerp(this.wanted,1-Math.exp(-t*2.5)),this.time+=t*e.speed,this.apply()}apply(){let{now:t,stage:e,main:n,second:s,beat:r}=this,{board:o,wall:a,tubes:l,floor:c,crowd:h,haze:f,rig:u,panel:p,key:d,left:v,right:m,film:g,scene:_}=e;d.intensity=t.key*(1+r*.35),d.angle=t.keyWide;let{group:y}=o,[M,b]=this.target.map(R=>R*y.scale.x);d.target.position.set(y.position.x+M*t.close,y.position.y+b*t.close,0);let{follow:S,spot:x}=u;S.visible=t.spot>.01,S.position.set(y.position.x+M+2.6,y.position.y+b+5,3.4),S.lookAt(2*S.position.x-y.position.x-M,2*S.position.y-y.position.y-b,2*S.position.z),x.power.value=t.spot*(1+r*.5),x.reach.value=7.2,_.environmentIntensity=t.env,v.intensity=t.rim*1.6,m.intensity=t.rim*1.6,v.color.copy(s).lerp(jh,.25),m.color.copy(n).lerp(jh,.25),o.shared.uDark.value=t.dark,o.light.uniforms.color.value.copy(n),o.light.uniforms.power.value=t.ring*3.4*(1+r*1.2),o.crown.uniforms.color.value.copy(n),o.crown.uniforms.power.value=t.crown*2.2,o.crown.uniforms.fill.value=t.fill+r*.5,p.uniforms.color.value.copy(n),p.uniforms.power.value=t.panel,p.rim.uniforms.power.value=t.panel;for(let R of[a,l,c,h,f])R.uniforms.color.value.copy(n),R.uniforms.second.value.copy(s);for(let R of[a,f])R.uniforms.color.value.lerp(rp,t.cool);a.uniforms.power.value=t.wall,a.uniforms.burst.value=t.burst,a.uniforms.calm.value=t.calm,a.uniforms.show.value=t.words,l.uniforms.power.value=t.tubes,l.uniforms.chase.value=t.chase,c.uniforms.rings.value=t.rings,c.uniforms.gloss.value=t.gloss,h.uniforms.power.value=t.people,h.uniforms.wild.value=t.wild,h.uniforms.phones.value=t.phones,h.uniforms.flash.value=t.flash,f.uniforms.power.value=t.fog,u.shared.haze.value=t.haze,e.number&&(e.number.uniforms.power.value=t.number),u.heads.forEach((R,E)=>{let{uniforms:C,low:N,share:P}=R;C.color.value.copy(E%2?n:s).lerp(rp,E%2?t.cool*.75:0).lerp(jh,.12),C.power.value=t.beams*(N?.8:1);let[U,z,k]=iy[this.mode](R,E,P*2-1,this.time);u.aim(R,U,z,k)});let{set:w}=g;for(let R of["exposure","bloom","streaks","edge","grain","split","colorful","contrast","black","white"])w[R].value=t[R];w.white.value+=this.white,w.tint.value.set(...t.tint)}},jh=new Et("#ffffff"),rp=new Et("#3f7bff"),iy={fan:({low:i,place:t},e,n,s)=>i?[n*9+Math.sin(s*.31+e)*2.4,9,-7+Math.cos(s*.23+e)]:[n*9+Math.sin(s*.27+e*.8)*2.4,Y,Math.min(-2.6,t.z-.4+Math.cos(s*.21+e)*1.4)],cross:({low:i},t,e,n)=>i?[-e*5+Math.sin(n*.9+t)*2,10,-3]:[-e*7+Math.sin(n*.8+t*.7)*3,Y,2+Math.cos(n*.6+t)*2],up:({low:i,place:t},e,n,s)=>i?[t.x+n*3+Math.sin(s+e)*.8,12,t.z]:[n*16,7+Math.sin(s*1.1+e*1.3)*3,14],people:({low:i},t,e,n)=>i?[e*12+Math.sin(n*.7+t*2)*4,8,8]:[e*13+Math.sin(n*.9+t*1.7)*5,Y-.4,11+Math.cos(n*.8+t)*4],board:({low:i},t,e,n)=>i?[e*2,5,-1]:[Math.sin(n+t)*.6,.1,-.4]};var op=24,sy=xl.degToRad;function ry({game:i},{sides:t}){let e=t.filter(a=>typeof a.value=="number"&&!a.out);if(e.length<2)return[null,0];let n=i.mode==="x01"||i.lowestWins===!0,[s,r]=[...e].sort((a,l)=>n?a.value-l.value:l.value-a.value),o=i.mode==="x01"?i.start??501:Math.max(20,Math.abs(s.value),Math.abs(r.value));return[s.color,Math.min(1,Math.abs(s.value-r.value)/o*2.2)]}var ap={shown:null,third(){},loud(){},show(){},off(){}},oy=["max","winner","trick"],hc=class{static moments=Ks;constructor(t,e){this.stage=t,this.desk=new cc(t),this.set=new jl(t),this.later=[],this.played=new Map,this.waves=null,this.ui=null,this.toys=new Ql(t.world,t.letters),this.moment=null,this.theme=e,this.pen=new as(t.panel.pen),this.number=t.number=new ql(t.letters),t.panel.group.add(this.number.group),this.time=0,this.flat=!1,this.flights=[],this.kick=0,this.model=null,this.titles=ap,this.tense=null,this.zoom=0,this.rest=0,this.mark=t.board.mark,this.home={from:new F,to:new F},this.eye={from:new F,to:new F}}wear(t){this.theme!==t&&(this.theme=t,this.model=null,this.thrown=null,this.stage.darts.forEach(e=>e.group.visible=!1),this.flights=[])}quiet(){this.ui=null,this.titles=ap,this.later=[],this.played.clear(),this.crowd=this.heart=this.layers=null,this.moment?.own&&this.close()}get resting(){return!this.moment&&!this.tense&&this.rest>2.5}get still(){return!this.moment&&!this.flights.length&&this.rest>.2}colorOf(t){return this.theme.seats[(t.seat-1)%this.theme.seats.length]}play(t,e){this.played.get(t)?.stop(),this.played.set(t,this.ui?.play(t,e))}sound(t,e=0,n){this.later.push({at:this.time+e,run:()=>this.play(t,n)})}plate(t,e,n,s,r=null,o=2.6){let{titles:a}=this;a.third(t,e,n,s,r,this.clear()),this.later.push({at:this.time+o,run:()=>a.shown===t&&a.off()})}wave(t,e=1){this.waves={color:t,power:e,at:this.time},this.stage.board.crown.uniforms.hit.value=[0,0,e,0]}hush(){for(let t of[this.crowd,...this.layers??[]])t?.volume?.(0,.05);this.heart?.stop(),this.heart=null,this.sound("ohh",1.05),this.later.push({at:this.time+2.6,run:()=>this.listen()})}fell({bed:t,dart:e},{darts:n},s){let r=n[e-1];this.desk.cue("play",{pace:.9}),s.decides==="match"?this.hush():this.sound("ohh",.2);let o=r?.x===null||!r?null:Pd(s.beds,r.x,r.y);o!==null&&o>0&&o<30&&this.plate(`miss ${this.time}`,`${this.ui.number(o,1)} mm`,this.model.up.color,[`${this.say.missed} ${this.ui.bed(s.beds.find(a=>a!=="MISS")??t)}`],null,2.4)}async warm(t){let{stage:e}=this,{width:n,height:s}=this;e.size(320,180,1);for(let r of oy){await t(),this.held??={places:null,size:[320,180]},this.open(Ks[r],{darts:[{bed:"T20",x:0,y:.6},{bed:"T20",x:.01,y:.6},{bed:"T20",x:-.01,y:.6}],name:"A",names:["A1"],color:"#ffb02e",trick:"breakfast",count:3},{width:320,height:180,ratio:1});for(let o of[.2,1.4,3])await t(),this.move(o-this.moment.time),await e.renderer.compileAsync(e.scene,e.camera),e.draw(o);this.close()}n&&this.room(n,s,this.ratio)}clear(){let{board:t,high:e,tall:n}=this.places;return n?`${(.5-(t.y-this.home.to.y-1.17*t.scale)/e)*100}%`:""}room(t,e,n){Object.assign(this,{width:t,height:e,ratio:n}),this.stage.size(t,e,n),this.settle()}settle(){let{stage:t,width:e,height:n,ratio:s}=this,r=this.places=Nl(e,n,this.model?.sides.length,this.model?.shape),o=Math.max(0,Y+.1-(r.panel.y-r.panel.h/2));r.board.y+=o,r.panel.y+=o;let{board:a,panel:l,high:c}=r;this.far=c/2/Math.tan(sy(op/2)),t.view.fov=op,t.board.group.position.set(a.x,a.y,0),t.board.group.scale.setScalar(a.scale),t.key.position.set(a.x+1.5*a.scale,a.y+6.2,7.4),t.panel.size(l.w,l.h,n*s*1.08/c),t.panel.stand(l.x,l.y,l.z,l.turn),this.home.from.set(0,o+(r.tall?.1:.16),this.far),this.home.to.set(0,o,0),t.renderer.shadowMap.needsUpdate=!0,this.write()}write(t=!1){let{stage:e,model:n,pen:s,number:r}=this;if(!n)return;let{canvas:o}=e.panel,a=Yl(s,o.width,o.height,n,{solid:!0,blocks:this.places.blocks});if(e.panel.shown(),r.group.visible=a!==null,!a)return;let l=a.size/o.height*e.panel.height;r.set(a.text,t),r.group.scale.setScalar(l),r.group.position.set((a.x/o.width-.5)*e.panel.width+r.width*l/2,(.5-a.y/o.height)*e.panel.height,.1+l*.07),r.uniforms.color.value.set(a.color)}walkon(t){let{match:e,game:n}=t;if(!e?.fresh||t.darts.length||n.mode==="bull_off"||this.known===n.id)return;this.known=n.id;let{width:s,height:r,ratio:o}=this;this.open(lc,{sides:this.model.sides,title:n.name},{width:s,height:r,ratio:o}),this.moment.own=!0}listen(){let{ui:t,theme:e,tense:n}=this;if(!t)return;let s=e.crowd?n==="match"?.05:n?.4:1:0;if(e.music&&(this.layers=Gd.map(([r,o])=>{let a=n==="match"||this.heat<o?0:n?.45:1,l=t.play(r,{loop:!0,volume:a});return l.volume?.(a,a?2:1.2),l})),e.crowd&&(this.crowd=t.play("crowd",{loop:!0,volume:s}),this.crowd.volume?.(s,n?1.6:2.5)),n){let r={leg:.5,set:.7,match:1}[n];this.heart=t.play("heart",{loop:!0,volume:r})}else this.heart?.stop(),this.heart=null}between(t,e){let n=t.match?.lastLeg;if(!n||n.leg===e)return;let{say:s,ui:r}=this,[o]=n.winners;if(!o)return;let a=[`${r.t("score_legs")} ${n.leg}`,n.checkout?`${s.checkout} ${n.checkout}`:"",n.darts?s.darts_in.replace("{count}",n.darts):""];this.later.push({at:this.time+.5,run:()=>this.plate(`leg ${n.leg}`,n.winners.map(l=>l.name).join(" & "),this.colorOf(o),a,null,4.5)})}chat(){let{model:t,say:e,ui:n}=this;if(!t||!n||this.height<300)return;let s=t.sides.flatMap(r=>r.average===null?[]:[[r.name,r.color,[`${e.average} ${n.number(r.average,1)}`]]]);t.next&&!t.paused&&s.push([t.next,this.theme.second,[e.next]]),s.push(["Big Show",this.theme.seats[0],[t.name]]),this.chats=((this.chats??-1)+1)%s.length,this.plate(`chat ${this.time}`,...s[this.chats],null,5)}show(t,e,n){this.moment?.own&&e.cause!=="first"&&e.cause!=="size"&&this.close();let s=this.model,r=this.lastLeg;this.lastLeg=t.match?.lastLeg?.leg??null,this.heat=zd(t);let o=this.model=Zl(t,n,this.theme),{stage:a,desk:l}=this;(s?.sides.length!==o.sides.length||s.shape!==o.shape)&&this.settle(),this.say=o.say;let{animate:c}=e,h=o.stakes?.decides??null;o.tense=h,l.colors(o.up.color,this.theme.second),l.lean(...ry(t,o)),this.darts(t,e,o),this.aim(t,o),this.write(c),h!==this.tense&&(this.tense=h,l.cue(h===null?"play":h==="match"?"match":"leg",{pace:h===null?1.6:2.4})),this.rest=0,c||l.jump(),this.listen(),c&&this.between(t,r)}darts({darts:t,visit:e},{animate:n},s){let{stage:r}=this,o=this.thrown??[],a=t.map((l,c)=>`${e.id}.${c}.${l.bed}`);r.darts.forEach((l,c)=>{let h=t[c];if(!h){l.group.visible&&!(n&&o[c]&&!this.leave(c))&&(l.group.visible=!1);return}if(a[c]===o[c])return;let[f,u]=Qr(h,c);l.tint(s.up.color),l.group.visible=h.bed!==null;let p=Math.sin((e.id+c*7.3)*12.9898)*43758.5453%1,d={x:f,y:u,side:.36+(c-1)*.12+p*.1,lean:.36+Math.abs(p)*.1};n?this.flights.push({one:l,pose:d,at:this.time,long:.17,bed:h.bed,landed:!1}):l.fly(d)}),this.thrown=a}leave(t){let e=this.stage.darts[t];return this.flights.some(n=>n.one===e&&n.out)||this.flights.push({one:e,out:!0,at:this.time+t*.05,from:e.group.position.clone(),turn:e.group.rotation.x}),!0}open(t,e,{width:n,height:s,ratio:r=this.ratio}){this.close();let{stage:o}=this;this.held={places:this.places,size:[this.width,this.height]},this.resize({width:n,height:s,ratio:r}),o.panel.group.visible=!1,o.board.mark.visible=!1,this.desk.beat=0,this.say=$l(this.ui?.language??"en"),this.moment={...t(this,e),time:0},this.moment.due=[...this.moment.sounds??[]].sort((a,l)=>a[0]-l[0]),this.heart?.stop(),this.heart=null;for(let a of this.layers??[])a.volume?.(0,.12);this.crowd?.volume?.(.35,.3);for(let[a,l]of this.moment.due)a>.25&&this.ui?.play(l,{volume:0})?.stop();return this.moment}resize({width:t,height:e,ratio:n}){this.now={width:t,height:e},this.stage.crowd.uniforms.over.value=t<e?1:0,this.stage.size(t,e,n),this.wide=t/e}close(){if(!this.moment)return;let{stage:t,held:e}=this;this.moment.end?.(),this.moment=null,this.set.clear(),t.panel.group.visible=!0,t.film.set.shock.value=[0,0,0,0],t.film.set.shock2.value=[0,0,0,0],t.tubes.uniforms.kick.value=0,this.titles.off(),this.desk.white=0,this.desk.mode="fan",[this.width,this.height]=e.size,this.width&&(t.size(this.width,this.height,this.ratio),this.settle()),this.model&&this.desk.colors(this.model.up.color,this.theme.second),this.desk.cue(this.tense===null?"play":this.tense==="match"?"match":"leg",{pace:1.4})}pose(t,e,n=3){this.flights=[],this.stage.darts.forEach((s,r)=>{let o=t[r];s.group.visible=!!o&&o.bed!==null&&r<n,o&&(s.tint(e),s.fly(this.poseOf(o,r)))})}poseOf(t,e){let[n,s]=Qr(t,e);return{x:n,y:s,side:.3+(e-1)*.12,lean:.32+e*.035}}fly(t,e,{part:n,after:s,near:r=!1}){let o=this.stage.darts[t],a=this.poseOf(e,t);o.group.visible=!0,o.fly({...a,part:n,after:s,...r?{from:[a.x+.9,a.y-.9,4.2]}:{}})}aim(t,e){let n=os(t),s={},r=this.stage.board.light.uniforms.color.value.clone(),o=Fl(t),a=n?n.decides==="match"?7:4:e.owners?2.6:1.1;for(let l of o??[])r.set(e.owners?.[l]??e.up.color),s[l]=[r.r*a,r.g*a,r.b*a,1];this.stage.board.glow(s),this.target=o?.length?Js(o[0]):[0,0],this.desk.target=this.target,this.stage.board.mark.position.set(this.target[0],this.target[1],.03)}move(t){let{stage:e,desk:n}=this;this.time+=t,this.rest+=t,this.rest>18&&Math.floor((this.rest-18)/16)!==Math.floor((this.rest-t-18)/16)&&this.chat();let{crown:s}=e.board,{hit:r}=s.uniforms;if(r.value[1]+=t,this.later.length){let l=this.later.filter(c=>c.at<=this.time);this.later=this.later.filter(c=>c.at>this.time);for(let c of l)c.run()}let o=e.floor.uniforms.wave;if(this.waves){let l=this.time-this.waves.at;o.value=[this.places?.board.x??0,0,l*8,this.waves.power*Math.exp(-l*2.2)],l>2.5&&(this.waves=null,o.value=[0,0,-9,0])}if(this.moment){let{moment:l}=this;for(l.time+=t;l.due.length&&l.due[0][0]<=l.time+.008;){let[,c,h]=l.due.shift();this.play(c,h)}l.at(l.time,t),n.move(t),l.own&&l.time>=l.long&&(this.close(),this.desk.jump(),this.listen());return}if(this.flights=this.flights.filter(l=>{let{one:c,pose:h,at:f,long:u}=l,p=this.time-f;if(l.out){let v=Math.max(0,p)/.34;return c.group.position.set(l.from.x,l.from.y-v*v*1.6,l.from.z+v*2.2),c.group.rotation.x=l.turn-v*1.4,v<1?!0:(c.group.visible=!1,!1)}let d=p/u;if(c.fly({...h,part:d,after:Math.max(0,p-u)}),d>=1&&!l.landed){l.landed=!0;let v=jn.indexOf(Number(l.bed?.slice(1)));r.value=[v<0?0:v*Math.PI/10,0,l.bed==="MISS"?.3:{T:1.3,D:1.1}[l.bed[0]]??.7,0],this.kick=1}return p<u+1.2}),this.number.move(t),this.kick*=Math.exp(-t*9),this.tense){let l=this.time%1.1/1.1,c=h=>Math.exp(-Math.max(0,l-h)*14)*(l>=h?1:0);n.beat=(c(0)+c(.24)*.7)*(this.tense==="match"?1:.5)}else n.beat*=Math.exp(-t*6);let{mark:a}=e.board;a.visible=!!this.tense,a.material.uniforms.time.value=this.time,a.material.uniforms.power.value=this.tense==="match"?1:.6,a.material.uniforms.color.value.copy(n.main),n.move(t),this.look(t)}look(t){let{stage:e,home:n,eye:s,time:r,places:o}=this,a=r,l=xl.smoothstep(this.rest,25,45),c=this.tense?this.tense==="match"?1:.45:0;this.zoom+=(c-this.zoom)*(1-Math.exp(-t*(c>this.zoom?.55:1.8)));let h=(.05+l*.4)*this.theme.camera;s.from.copy(n.from),s.to.copy(n.to),s.from.x+=Math.sin(a*.23)*h*1.6,s.from.y+=Math.sin(a*.31+1)*h*.6+l*.5,s.from.z+=l*1.6-this.kick*.03;let f=this.zoom*this.zoom*(3-2*this.zoom),{board:u}=o,p=[u.x+this.target?.[0]*u.scale,u.y+this.target?.[1]*u.scale],d=o.tall?.2:.26;s.from.x+=(p[0]-s.from.x)*d*.4*f,s.from.y+=(p[1]-s.from.y)*d*f,s.from.z*=1-d*.2*f,s.to.x+=(p[0]*.55-s.to.x)*d*.4*f,s.to.y+=(p[1]*.5-s.to.y)*d*f,e.view.from.copy(s.from),e.view.to.copy(s.to),e.view.roll=Math.sin(a*.17)*h*.02,e.view.shake=this.kick*.12*this.theme.camera}draw(){this.stage.bare=this.flat&&!this.moment,this.stage.still=this.still,this.stage.draw(this.time)}};var Bi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e.append(n),n},js=class{constructor(t){this.root=Bi("div","titles",t),this.shown=null}size(t,e){this.root.classList.toggle("tall",t<e),this.root.classList.toggle("low",t>e*2)}show(t,e){this.shown!==t&&(this.shown=t,this.root.textContent="",e&&e(this.root))}third(t,e,n,s=[],r=null,o=null){this.show(t,a=>{let l=Bi("div","third",a);l.style.setProperty("--c",n),o!==null&&(l.className=o?"third aside tall":"third aside"),l.style.setProperty("--at",o||"auto"),Bi("b","",l).textContent=e;for(let c of s.filter(Boolean))Bi("i","",l).textContent=c;r&&(Bi("small","",l).textContent=r)})}loud(t,e,n,s){this.show(t,r=>{let o=Bi("div","loud",r);o.style.setProperty("--c",n),Bi("span","",o).textContent=e,s&&(Bi("small","",o).textContent=s)})}off(){this.show(null)}};var uc={w:13.4,h:6},ay=3.52,ds={size:.9,x:.1/.9,y:.1/.9};function ly(i,t,e){i.transform(.49,.2,.01,-.53,0,0);for(let n of t)i.drawImage(n,-e*ds.x,-e*(1-ds.y),e,e)}var eu=()=>Promise.all([900,600].map(i=>document.fonts.load(`${i} 20px "Big Show"`,"0A\xDF"))).catch(()=>{}),Qh=new Map;function cy(i){if(!Qh.has(i)){let t=new Image;t.src=i,Qh.set(i,{image:t,ready:t.decode().then(()=>!0,()=>!1)})}return Qh.get(i)}var go=i=>i.complete&&i.naturalWidth>0,ps=class{constructor(t,e,n,{glass:s=!1}={}){this.theme=n,this.kind=s?"hall glass":"hall",this.root=document.createElement("div"),this.root.className=this.kind,this.root.innerHTML='<div class="plate"></div><div class="tone"></div><div class="ray" style="left:12%"></div><div class="ray" style="left:46%"></div><div class="ray" style="left:76%"></div><canvas></canvas>',t.append(this.root),[this.plate,this.tone]=this.root.children,this.canvas=this.root.querySelector("canvas"),this.pen=new as(this.canvas.getContext("2d")),this.screen=document.createElement("canvas"),this.screenPen=new as(this.screen.getContext("2d")),this.plate.style.backgroundImage=`url("${e.file("hall.webp")}")`,this.images=Object.fromEntries(["board","dart-body","dart-flight"].map(r=>[r,cy(e.file(`${r}.webp`))])),this.gone=!1;for(let{ready:r}of Object.values(this.images))r.then(()=>this.model&&!this.gone&&this.draw());eu().then(()=>{this.screenPen.widths.clear(),this.pen.widths.clear(),this.model&&!this.gone&&this.write()}),this.flights=[],this.time=0,this.ring=null}room(t,e){let n=Math.min(2,window.devicePixelRatio||1,2200/t);Object.assign(this,{width:t,height:e,ratio:n}),this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n),this.model&&this.settle()}settle(){if(!this.width||!this.height)return;let t=this.places=Nl(this.width,this.height,this.model.sides.length,this.model.shape),e=this.unit=this.height/t.high,n=Math.max(1,this.width/(uc.w*e),this.height/(uc.h*e));Object.assign(this.plate.style,{width:`${uc.w*e*n}px`,height:`${uc.h*e*n}px`}),this.root.style.setProperty("--x",`${50+t.board.x/(t.high*(this.width/this.height))*100}%`);let{panel:s}=t;this.screen.width=Math.max(8,Math.round(s.w*e*this.ratio)),this.screen.height=Math.max(8,Math.round(s.h*e*this.ratio)),this.write()}show(t,e,n,s=null){let r=this.model,o=this.model=Zl(t,n,this.theme);o.tense=o.stakes?.decides??null,this.root.className=`${this.kind} ${o.tense??""}`,this.root.style.setProperty("--c",o.up.color),this.beds=Fl(t);let{darts:a,visit:l}=t,c=this.thrown??[];return this.thrown=a.map((h,f)=>`${l.id}.${f}.${h.bed}`),this.darts=a.filter(h=>h.bed!==null).map((h,f)=>({at:Qr(h,f),since:e.animate&&this.thrown[f]!==c[f]?this.time:-9})),s?this.room(s.width,s.height):!this.places||r?.sides.length!==o.sides.length||r.shape!==o.shape?this.settle():this.write(),this.aim(),this.moves=e.animate&&this.darts.some(h=>h.since===this.time),this.moves}go(t){this.moves&&(this.moves=this.move(t))}aim(){if(this.ring?.remove(),this.ring=null,!this.model.tense||!this.beds.length)return;let{board:t}=this.places,[e,n]=Js(this.beds[0]);this.ring=document.createElement("div"),this.ring.className="ring";let s=.3*t.scale*this.unit;Object.assign(this.ring.style,{width:`${s}px`,height:`${s}px`,left:`${this.width/2+(t.x+e*t.scale)*this.unit}px`,top:`${this.height/2-(t.y+n*t.scale)*this.unit}px`}),this.root.append(this.ring)}write(){Yl(this.screenPen,this.screen.width,this.screen.height,this.model,{blocks:this.places.blocks}),this.draw()}move(t){return this.time+=t/1e3,this.draw(),this.darts.some(e=>this.time-e.since<.7)}draw(){if(!this.places)return;let{pen:t,places:e,unit:n,ratio:s,width:r,height:o,model:a}=this,{c:l}=t,{board:c,panel:h}=e;l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,this.canvas.width,this.canvas.height),l.setTransform(s,0,0,s,r/2*s,o/2*s);let f=a.up.color;this.face(l,c.x*n,-c.y*n,c.scale*n,f,a.tense);let[u,p,d,v]=[(h.x-h.w/2)*n,-(h.y+h.h/2)*n,h.w*n,h.h*n],m=Math.max(1.5,n*.013);t.fill(u,p,d,v,t.down(u,p,v,"rgba(9,10,17,.93)","rgba(4,4,8,.95)")),t.fill(u,p,d,v,t.across(u,p,d,Te(f,.09),Te(f,0))),l.save(),l.shadowColor=f,l.shadowBlur=n*.16*s;for(let _ of[p-m,p+v])t.fill(u-m,_,d+m*2,m,wn(f,"#ffffff",.55));l.restore(),l.drawImage(this.screen,u,p,d,v);let g=o/2-(p+v+m);g>6&&(l.save(),l.beginPath(),l.rect(u,p+v+m,d,g),l.clip(),l.globalAlpha=.16,l.translate(0,2*(p+v)+m*3),l.scale(1,-1),l.drawImage(this.screen,u,p,d,v),l.restore())}face(t,e,n,s,r,o){let{pen:a}=this;t.save(),t.translate(e,n);let l=t.createRadialGradient(0,0,s*1.2,0,0,s*2.3);l.addColorStop(0,Te(r,o?.12:.4)),l.addColorStop(1,Te(r,0)),t.fillStyle=l,t.fillRect(-s*2.4,-s*2.4,s*4.8,s*4.8);let{image:c}=this.images.board,h=ay*s;go(c)?t.drawImage(c,-h/2,-h/2,h,h):this.plain(t,s);let f=wn(r,"#ffffff",.4);if(o){let[u,p]=Js(this.beds[0]),d=t.createRadialGradient(u*s,-p*s,s*.2,u*s,-p*s,s*1.15);d.addColorStop(0,"rgba(2,2,6,0)"),d.addColorStop(1,"rgba(2,2,6,.82)"),a.disc(0,0,s*1.76,d)}t.save(),t.shadowColor=r,t.shadowBlur=s*.14*this.ratio,a.ring(0,0,s*1.415,s*.026,o?Te(f,.6):f),t.restore(),t.beginPath();for(let u=0;u<120;u+=1){let p=u/120*Math.PI*2,d=1.52+.035*(1+Math.sin(p*3+1)*Math.sin(p*5));t.moveTo(Math.sin(p)*s*1.485,-Math.cos(p)*s*1.485),t.lineTo(Math.sin(p)*s*d,-Math.cos(p)*s*d)}Object.assign(t,{lineWidth:s*.02,strokeStyle:Te(r,o?.25:.95),lineCap:"butt"}),t.stroke();for(let u of this.beds)this.bed(t,s,u,this.model.owners?.[u]??r,o);this.darts.forEach((u,p)=>this.dart(t,s,u,p,r)),t.restore()}bed(t,e,n,s,r){let o=()=>{if(t.beginPath(),n==="BULL")t.arc(0,0,xe.bull*e,0,7);else if(n==="25")t.arc(0,0,xe.outer*e,0,7),t.arc(0,0,xe.bull*e,7,0,!0);else{let a=jn.indexOf(Number(n.slice(1)))*Math.PI/10-Math.PI/2,[l,c]={D:xe.double,T:xe.treble,S:[xe.treble[1],xe.double[0]]}[n[0]];t.arc(0,0,c*e,a-Math.PI/20,a+Math.PI/20),t.arc(0,0,l*e,a+Math.PI/20,a-Math.PI/20,!0)}t.closePath()};t.save(),o(),t.globalCompositeOperation="lighter",t.fillStyle=Te(s,r?.95:.34),t.shadowColor=s,t.shadowBlur=e*(r?.2:.08)*this.ratio,t.fill(),t.lineWidth=Math.max(1,e*.014),t.strokeStyle=wn(s,"#ffffff",.6),t.stroke(),t.restore()}dart(t,e,{at:[n,s],since:r},o,a){let l=this.time-r,c=Math.min(1,l/.13),[h,f]=[this.images["dart-body"].image,this.images["dart-flight"].image],u=ds.size*e*(1+(1-c)*2.4),p=l>.13&&l<.7?Math.exp(-(l-.13)*8)*Math.sin((l-.13)*60)*.09:0;if(t.save(),t.translate(n*e+(1-c)*e*.9,-s*e+(1-c)*e*1.5),c>=1&&l<.45){let d=(l-.13)/.32;this.pen.ring(0,0,e*(.05+d*.3),e*.03*(1-d),Te(wn(a,"#ffffff",.5),1-d))}if(c>=1&&go(h)&&go(f)&&(t.save(),t.beginPath(),t.arc(-n*e,s*e,e*1.4,0,7),t.clip(),t.globalAlpha=.42,t.rotate((o-1)*.16),ly(t,[tu(h,"#000000"),tu(f,"#000000")],u),t.restore()),t.rotate((o-1)*.16+p),!go(h)||!go(f)){this.pen.disc(0,0,e*.035,a),t.restore();return}t.drawImage(h,-u*ds.x,-u*(1-ds.y),u,u),t.drawImage(tu(f,a),-u*ds.x,-u*(1-ds.y),u,u),t.restore()}plain(t,e){this.pen.disc(0,0,e*1.34,"#0c0d12"),jn.forEach((n,s)=>{let r=s*Math.PI/10-Math.PI/2,o=(a,l,c)=>{t.beginPath(),t.arc(0,0,l*e,r-Math.PI/20,r+Math.PI/20),t.arc(0,0,a*e,r+Math.PI/20,r-Math.PI/20,!0),t.fillStyle=c,t.fill()};o(.09,1,s%2?"#e6d6ae":"#15161b");for(let a of[xe.treble,xe.double])o(...a,s%2?"#0d8f4b":"#d3222f");this.pen.text(n,1.165*e*Math.sin(s*Math.PI/10),-1.165*e*Math.cos(s*Math.PI/10),e*.13,{align:"center"})}),this.pen.disc(0,0,xe.outer*e,"#0d8f4b"),this.pen.disc(0,0,xe.bull*e,"#d3222f")}destroy(){this.gone=!0,this.root.remove()}},vo=new Map;function tu(i,t){let e=`${i.src}|${t}`;if(!vo.has(e)){let n=document.createElement("canvas");n.width=i.naturalWidth,n.height=i.naturalHeight;let s=n.getContext("2d");s.drawImage(i,0,0),s.globalCompositeOperation="multiply",s.fillStyle=t,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="destination-in",s.drawImage(i,0,0),vo.size>24&&vo.clear(),vo.set(e,n)}return vo.get(e)}function nu(i,t,e){let n=new ps(i,t,e),s="",r=(o,a)=>n.move(a);return{update(o,a,l){let{width:c,height:h}=Zs(t,i),f=`${c}x${h}`,u=n.show(o,a,l,f===s?null:{width:c,height:h});s=f,u&&t.frame(r)},destroy:()=>n.destroy()}}function lp(i,t,e,n,s){let{say:r}=i,o=i.colorOf(t.player),a=(l,c,...h)=>i.plate(`${t.id}`,l,c,h);switch(t.type){case"dart":{i.sound(t.bed==="MISS"?"wall":`dart${1+t.id%3}`,.17);let l=n.before&&os(n.before);l&&!e.match?.result&&i.fell(t,e,l);break}case"number_closed":i.wave(o,1.3),i.sound("ping",.25),a(s.target(t.target),o,r.closed);break;case"number_shown":case"number_claimed":i.wave(o,1),i.sound("ping",.25),a(t.player.name,o,t.number?String(t.number):s.target(t.target));break;case"target_done":t.hits>0&&(i.wave(o,1.2),i.sound("ping",.25));break;case"killer_made":i.wave("#ff3b52",1.8),i.sound("sting",.2),a(t.player.name,o,r.killer);break;case"life_lost":i.wave("#ff3b52",1.5),i.sound("bust1",.2),a(t.player.name,o,r.life,"\u2665".repeat(t.lives));break;case"checkout_attempt":i.wave(t.success?o:"#ff3b52",1.4),i.sound(t.success?"sting":"bust2",.2);break;case"bull_off_won":i.wave(o,1.8),i.sound("sting",.2),a(t.player.name,o,r.throws);break;default:}}var _o=[],su=null,xo={slow:!1,sharp:1},ru=class{constructor(t){this.canvas=Object.assign(document.createElement("canvas"),{className:"world"}),this.canvas.dataset.keep="",this.stage=new Xl(this.canvas,su),this.theme=t,this.home=null,this.lent=!1,this.lost=!1,this.pace=new au(this),this.ready=!1,this.canvas.addEventListener("webglcontextlost",()=>py(this)),_o.push(this)}*steps(){yield*this.stage.steps(),this.director=new hc(this.stage,this.theme),yield}ratio(t,e){let n=Math.min(2,window.devicePixelRatio||1);return Math.min(n,Math.sqrt(2560*1440/Math.max(1,t*e)))*xo.sharp}},kn=[{},{edges:2}];kn.push({...kn[1],haze:!1});kn.push({...kn[2],mirror:!1});kn.push({...kn[3],half:!0});kn.push({...kn[4],flat:!0,edges:0});kn.push({...kn[5],sharp:.7});var[hy,fc]=[5,6],cp="homedarts-big-show quality",hp={get(){try{let i=localStorage.getItem(cp)??"";return{step:Math.max(0,Math.min(fc,Number.parseInt(i)||0)),thrift:i.endsWith("+")}}catch{return{step:0,thrift:!1}}},set({step:i,thrift:t}){try{localStorage.setItem(cp,`${i}${t?"+":""}`)}catch{}}},uy=9,ou=3e5,up=16*ou,fp=60,au=class{constructor(t){this.hall=t,this.beat=16.7,this.list=[],this.still=[],this.work=0,this.step=0,this.thrift=!1,this.slow=0,this.calm=fp,this.waits=0,this.rests=!1,this.next=!1,this.fine=0,this.patience=ou,this.tried=!1}due(t,e=!1){if(this.waits+=t,this.rests=e,(this.half||e)&&!this.next&&this.waits<28)return 0;let{waits:n}=this;return this.waits=0,this.next=!1,n}hurry(){this.next=!0}jolt(){this.calm=fp,this.list=[],this.work=0}frame(t,e=0){if(t<=0)return!0;if(this.calm>0)return this.calm-=1,!0;let{rests:n}=this,s=n?this.still:this.list;if(s.push(t),n||(this.work+=e,this.fine+=t),s.length<(t>45?20:45))return!0;let r=[...s].sort((a,l)=>a-l)[s.length>>1],o=this.work/this.list.length;return s.length=0,n||(this.work=0),r<Math.max(this.half||n?42:21,this.beat*1.26)?(this.slow=0,n?this.more():!0):(this.fine=0,this.slow+=1,this.slow<2?!0:(this.slow=0,this.less(r,o)))}less(t,e=0){if(this.patience=this.tried?Math.min(up,this.patience*2):ou,this.tried=!1,e>uy&&!this.half)this.thrift=!0;else if(this.step<fc)this.step=Math.min(fc,Math.max(this.step+1,t>62?fc:t>45?hy:0));else return xo.slow=!0,setTimeout(()=>xo.slow=!1,up),!1;return this.apply(),!0}more(){return!this.step&&!this.thrift||this.fine<this.patience||(this.fine=0,this.tried=!0,this.thrift?this.thrift=!1:this.step-=1,this.apply()),!0}begin(){Object.assign(this,hp.get()),this.apply()}apply(){hp.set(this),this.jolt();let{half:t=!1,flat:e=!1,sharp:n=1,...s}=kn[this.step],{stage:r,director:o}=this.hall;r.beauty(s),this.half=t||this.thrift,o.flat=e,xo.sharp=n,o.width&&(o.ratio=this.hall.ratio(o.width,o.height));let{width:a,height:l}=o.moment?o.now:o;if(!a)return;let c=this.hall.ratio(a,l);o.moment?o.resize({width:a,height:l,ratio:c}):o.room(a,l,c)}},fy=()=>new Promise(i=>{let t=[],e=null,n=s=>{e!==null&&t.push(s-e),e=s,t.length<12?requestAnimationFrame(n):i(t.sort((r,o)=>r-o)[3])};requestAnimationFrame(n),setTimeout(i,2e3,16.7)}),mp=null,iu=0;async function dy(i,t,e){if(mp=[i,t,e],!su){let o=await fetch(i.file("big-show-900.ttf"));if(!o.ok)throw new Error("the font of the show didn't load");su=await o.arrayBuffer()}if(await eu(),await e(),_o.length)return;let n=new ru(t);await e();for(let o of n.steps())await e();let{stage:s,director:r}=n;await s.warm(e),await r.warm(e),n.pace.beat=await fy(),n.pace.begin(),n.ready=!n.lost}function py(i){i.lost=!0,_o.splice(_o.indexOf(i),1),iu+=1,iu<=4&&setTimeout(()=>dy(...mp).catch(()=>{}),3e3*iu)}var cu=()=>_o.find(i=>i.ready&&!i.lost),Cw=()=>!xo.slow&&cu()!==void 0,gp=i=>Math.min(.1,i/1e3),Iw=i=>({mount(t,e,n){let{theme:s}=i,r=cu();if(!r||r.home)return nu(t,n,s);let{director:o}=r,a=new js(t),l=r.home={root:t,ui:n,theme:s,titles:a,under:null,last:null};r.lent||dc(r);let c={width:0,height:0},h=null;n.after?.(1800,()=>{if(r.lent||h)return;lu(l),l.under.root.style.visibility="hidden";let p=new js(t);p.root.style.opacity="0.004",p.size(c.width,c.height),p.third("warm","Big Show",s.seats[0],["180"],"0"),n.after(260,()=>p.loud("warm2","Big Show",s.seats[1],"180")),n.after(520,()=>p.root.remove())});let f=()=>{let{width:p,height:d}=Zs(n,t);p===c.width&&d===c.height||(c={width:p,height:d},a.size(p,d),!r.lent&&p&&d&&o.room(p,d,r.ratio(p,d)))},u=(p,d)=>{if(r.lent)return!0;let v=r.pace.due(d,o.resting);if(d>0&&v===0)return!0;let m=performance.now();return xp(r,l,v),o.move(gp(v)),o.draw(),n.motion==="reduced"?!1:!r.lost&&r.pace.frame(v,performance.now()-m)?!0:(dp(r,l),a.off(),h=nu(t,n,s),h.update(l.last[0],{cause:"first",events:[],before:null,animate:!1},n),!1)};return{update(p,d,v){if(h){h.update(p,d,v);return}if(l.last=[p,d],f(),l.glass?.show(p,d,v,vp(l,l.glass)),r.lent){lu(l),n.frame(u);return}if(r.pace.hurry(),o.show(p,d,v),d.animate)for(let m of d.events)lp(o,m,p,d,v);(d.cause==="first"||d.before?.game.id!==p.game.id)&&v.motion!=="reduced"&&!p.room.preview&&o.walkon(p),n.frame(u)},destroy(){h?.destroy(),dp(r,l)}}}});function lu(i){i.under||(i.under=new ps(i.root,i.ui,i.theme),i.root.prepend(i.under.root)),i.under.root.style.visibility="";let{clientWidth:t,clientHeight:e}=i.root;i.under.show(i.last[0],{animate:!1},i.ui,t===i.under.width&&e===i.under.height?null:{width:t,height:e})}function vp({root:i,ui:t},{width:e,height:n}){let s=Zs(t,i);return s.width===e&&s.height===n?null:s}function xp({director:i},t,e){!i.flat&&t.glass&&(t.glass.root.style.visibility="hidden"),!(!i.flat||!t.last)&&(t.glass||(t.glass=new ps(t.root,t.ui,t.theme,{glass:!0}),t.titles.root.before(t.glass.root),t.glass.show(t.last[0],{animate:!1},t.ui,vp(t,t.glass))),t.glass.root.style.visibility=i.moment?"hidden":"",e>0&&t.glass.go(e))}function dc(i){let{director:t,canvas:e,home:n}=i;if(e.remove(),!n){t.quiet();return}if(t.wear(n.theme),t.titles=n.titles,t.ui=n.ui,(n.glass?.root??n.titles.root).before(e),n.under&&(n.under.root.style.visibility="hidden"),!n.last)return;xp(i,n,0);let{clientWidth:s,clientHeight:r}=n.root;s&&r&&t.room(s,r,i.ratio(s,r)),t.show(n.last[0],{cause:"other",events:[],animate:!1},n.ui),t.draw()}function dp(i,t){i.home===t&&(i.home=null,t.under?.destroy(),t.glass?.destroy(),i.lent||dc(i))}var pp=i=>i.getRootNode().host?.getRootNode();function Pw(i,t,e,{over:n="screen",ms:s,best:r},o){return{over:n,ms:s,best:r,mount(a,l,c){let h=cu();if(h?.lent&&h.card===pp(a)&&h.release(),!h||h.lent)return c.render(o.html),o.sound&&c.play(o.sound),{done:new Promise(S=>c.after(o.ms??3e3,S))};let{director:f,canvas:u,home:p}=h;p?.last&&lu(p),p?.glass&&(p.glass.root.style.visibility="hidden"),h.lent=!0,h.card=pp(a),f.moment&&f.close();let d=new js(a);f.wear(t),f.titles=d,f.ui=c,d.root.before(u);let v=()=>{let{width:S,height:x}=Zs(c,a);return d.size(S,x),{width:S,height:x,ratio:h.ratio(S,x)}},m;try{m=f.open(Ks[i],e(l,c),v())}catch(S){throw h.lent=!1,f.moment=null,dc(h),S}let g,_=new Promise(S=>g=S),y=!1,M=(S,x)=>{if(y)return!1;let w=h.pace.due(x);if(x>0&&w===0)return!0;let R=performance.now();return f.move(gp(w)),f.draw(),h.pace.frame(w,performance.now()-R),m.time<m.long&&!h.lost?!0:(g(),!1)};h.pace.jolt(),M(0,0),c.frame(M);let b=h.release=()=>{y||(y=!0,f.close(),h.pace.jolt(),h.lent=!1,dc(h))};return{done:_,update(S,x){x.cause==="size"&&f.resize(v())},destroy:b}}}}export{au as Pace,fy as beatOf,Cw as isOpen,dy as open,Iw as scene,Pw as show,xo as state};
