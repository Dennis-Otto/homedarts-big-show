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
var Cp=Object.defineProperty;var Rp=(i,e)=>{for(var t in e)Cp(i,t,{get:e[t],enumerable:!0})};var af=0,nh=1,lf=2;var ts=1,cf=2,Vs=3,Ni=0,cn=1,wt=2,fi=0,Hs=1,hn=2,ih=3,sh=4,hf=5;var ns=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,vf=202,xf=203,rh=204,oh=205,_f=206,yf=207,bf=208,Mf=209,Sf=210,wf=211,Af=212,Tf=213,Ef=214,ea=0,ta=1,na=2,Ls=3,ia=4,sa=5,ra=6,oa=7,ah=0,Cf=1,Rf=2,$n=0,lh=1,ch=2,hh=3,uh=4,fh=5,dh=6,ph=7;var mh=300,di=301,Ui=302,is=303,Gr=304,aa=1e3,_n=1001,la=1002,Rt=1003,Ua=1004;var gh=1005;var Nt=1006,Pf=1007;var Bn=1008;var gn=1009,vh=1010,xh=1011,Ws=1012,Fa=1013,Mn=1014,Kt=1015,Sn=1016,Oa=1017,ka=1018,ss=1020,_h=35902,yh=35899,bh=1021,Mh=1022,un=1023,Xn=1026,Zn=1027,Ba=1028,za=1029,Fi=1030,Ga=1031;var Va=1033,Vr=33776,Hr=33777,Wr=33778,Xr=33779,Ha=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,$a=37492,Za=37496,Ja=37488,Ka=37489,qr=37490,ja=37491,Qa=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,vl=36284,Yr=36285,xl=36286;var pr=2300,ca=2301,jo=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402;var If=3200;var _l=0,Lf=1,pi="",Jt="srgb",wi="srgb-linear",mr="linear",_t="srgb";var Qo=7680;var Df=519,Nf=512,Uf=513,Ff=514,Sh=515,Of=516,kf=517,wh=518,Ah=519,Bf=35044;var $r="300 es",Rn=2e3,Ds=2001;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=gr("canvas");return i.style.display="block",i}var Au={},Ns=null;function Th(...i){let e="THREE."+i.shift();Ns?Ns("log",e,...i):console.log(e,...i)}function Gf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Gf(i);let e="THREE."+i.shift();if(Ns)Ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Gf(i);let e="THREE."+i.shift();if(Ns)Ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wn(...i){let e=i.join(" ");e in Au||(Au[e]=!0,Xe(...i))}function Vf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hf={[ea]:ea,[na]:ra,[ia]:ia,[Ls]:sa,[ta]:ta,[ra]:na,[oa]:oa,[sa]:Ls},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,hr=Math.PI/180,$i=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Eh(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Np(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function Up(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function Fp(i,e=1){return e-Math.abs(Eh(i,e*2)-e)}function Op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zp(i,e){return i+Math.random()*(e-i)}function Gp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(Tu=i);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hp(i){return i*hr}function Wp(i){return i*$i}function Xp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function qp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Zr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var yl={DEG2RAD:hr,RAD2DEG:$i,generateUUID:rs,clamp:nt,euclideanModulo:Eh,mapLinear:Dp,inverseLerp:Np,lerp:ur,damp:Up,pingpong:Fp,smoothstep:Op,smootherstep:kp,randInt:Bp,randFloat:zp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Hp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:qp,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:Yp,normalize:Xf,denormalize:Wf},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*v;m<0&&(u=-u,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y,l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-a*p,e[t+2]=c*d+h*p+a*u-l*f,e[t+3]=h*d-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new F,Eu=new dn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],b=s[7],M=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+l*M,r[3]=o*m+a*y+l*S,r[6]=o*g+a*b+l*x,r[1]=c*v+h*_+f*M,r[4]=c*m+h*y+f*S,r[7]=c*g+h*b+f*x,r[2]=u*v+p*_+d*M,r[5]=u*m+p*y+d*S,r[8]=u*g+p*b+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=t*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new Je,Cu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $p(){let i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wi]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var ht=$p();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=gr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zp=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Jp=0,Mc=new F,on=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,s=_n,r=Nt,o=Bn,a=un,l=gn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=rs(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case aa:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case aa:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=mh;on.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,M=(g+1)/2,S=(h+u)/4,x=(f+v)/4,w=(d+m)/4;return y>b&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-d)*(m-d)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,u,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,v,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),o=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,d=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,v=c*f;t[0]=u+v*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*f,d=a*h,v=a*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=d*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,jp)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),yi.crossVectors(n,vn),yi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),yi.crossVectors(n,vn)),yi.normalize(),wo.crossVectors(vn,yi),s[0]=yi.x,s[4]=wo.x,s[8]=vn.x,s[1]=yi.y,s[5]=wo.y,s[9]=vn.y,s[2]=yi.z,s[6]=wo.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],b=n[11],M=n[15],S=s[0],x=s[4],w=s[8],C=s[12],E=s[1],R=s[5],N=s[9],I=s[13],U=s[2],z=s[6],B=s[10],L=s[14],q=s[3],W=s[7],j=s[11],ie=s[15];return r[0]=o*S+a*E+l*U+c*q,r[4]=o*x+a*R+l*z+c*W,r[8]=o*w+a*N+l*B+c*j,r[12]=o*C+a*I+l*L+c*ie,r[1]=h*S+f*E+u*U+p*q,r[5]=h*x+f*R+u*z+p*W,r[9]=h*w+f*N+u*B+p*j,r[13]=h*C+f*I+u*L+p*ie,r[2]=d*S+v*E+m*U+g*q,r[6]=d*x+v*R+m*z+g*W,r[10]=d*w+v*N+m*B+g*j,r[14]=d*C+v*I+m*L+g*ie,r[3]=_*S+y*E+b*U+M*q,r[7]=_*x+y*R+b*z+M*W,r[11]=_*w+y*N+b*B+M*j,r[15]=_*C+y*I+b*L+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],_=l*p-c*u,y=a*p-c*f,b=a*u-l*f,M=o*p-c*h,S=o*u-l*h,x=o*f-a*h;return t*(v*_-m*y+g*b)-n*(d*_-m*M+g*S)+s*(d*y-v*M+g*x)-r*(d*b-v*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,y=t*l-s*o,b=t*c-r*o,M=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=h*v-f*d,C=h*m-u*d,E=h*g-p*d,R=f*m-u*v,N=f*g-p*v,I=u*g-p*m,U=_*I-y*N+b*R+M*E-S*C+x*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(a*I-l*N+c*R)*z,e[1]=(s*N-n*I-r*R)*z,e[2]=(v*x-m*S+g*M)*z,e[3]=(u*S-f*x-p*M)*z,e[4]=(l*E-o*I-c*C)*z,e[5]=(t*I-s*E+r*C)*z,e[6]=(m*b-d*x-g*y)*z,e[7]=(h*x-u*b+p*y)*z,e[8]=(o*N-a*E+c*w)*z,e[9]=(n*E-t*N-r*w)*z,e[10]=(d*S-v*b+g*_)*z,e[11]=(f*b-h*S-p*_)*z,e[12]=(a*C-o*R-l*w)*z,e[13]=(t*R-n*C+s*w)*z,e[14]=(v*y-d*M-m*_)*z,e[15]=(h*M-f*y+u*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,v=o*h,m=o*f,g=a*f,_=l*c,y=l*h,b=l*f,M=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*M,s[1]=(p+b)*M,s[2]=(d-y)*M,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(u+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(d+y)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Rn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===Rn)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ds)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Rn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===Rn)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ds)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new F,Nn=new vt,Kp=new F(0,0,0),jp=new F(1,1,1),yi=new F,wo=new F,vn=new F,Pu=new vt,Iu=new dn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qp=0,Lu=new F,_s=new dn,ni=new vt,Ao=new F,ir=new F,e0=new F,t0=new dn,Du=new F(1,0,0),Nu=new F(0,1,0),Uu=new F(0,0,1),Fu={type:"added"},n0={type:"removed"},ys={type:"childadded",child:null},Sc={type:"childremoved",child:null},wc=!0,Ac=!0,Vt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new li,n=new dn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Je}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ir,Ao,this.up):ni.lookAt(Ao,ir,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ni),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),ys.child=e,this.dispatchEvent(ys),ys.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n0),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=e}};Vt.DEFAULT_UP=new F(0,1,0);var ne=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Eh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Tc(o,r,e+1/3),this.g=Tc(o,r,e),this.b=Tc(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return ht.workingToColorSpace(tn.copy(this),e),Math.round(nt(tn.r*255,0,255))*65536+Math.round(nt(tn.g*255,0,255))*256+Math.round(nt(tn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Jt){ht.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Hi),Un.s===0&&(Un.h=Hi.h),Hi.s===0&&(Hi.h=Un.h);let n=ur(Un.h,Hi.h,t),s=ur(Un.s,Hi.s,t),r=ur(Un.l,Hi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ee;Ee.NAMES=qf;var Zi=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new F,ii=new F,Ec=new F,si=new F,bs=new F,Ms=new F,Ou=new F,Cc=new F,Rc=new F,Pc=new F,Ic=new yt,Lc=new yt,Dc=new yt,_r=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ii.subVectors(n,t),Ec.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ii),l=Fn.dot(Ec),c=ii.dot(ii),h=ii.dot(Ec),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ii.subVectors(e,t),Fn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ms.subVectors(r,n),Cc.subVectors(e,n);let l=bs.dot(Cc),c=Ms.dot(Cc);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,s);let h=bs.dot(Rc),f=Ms.dot(Rc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(bs,o);Pc.subVectors(e,r);let p=bs.dot(Pc),d=Ms.dot(Pc);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Ms,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return Ou.subVectors(r,s),a=(f-h)/(f-h+(p-d)),t.copy(s).addScaledVector(Ou,a);let g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(bs,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sr),Eo.subVectors(this.max,sr),Ss.subVectors(e.a,sr),ws.subVectors(e.b,sr),As.subVectors(e.c,sr),!Nc(s0,Ss,ws,As,Eo)))return!1;bi.subVectors(ws,Ss),Mi.subVectors(As,ws),Wi.subVectors(Ss,As);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Wi.y,Wi.x,0];return Nc(t,Ss,ws,As,Eo)?(Co.crossVectors(bi,Mi),t=[Co.x,Co.y,Co.z],Nc(t,Ss,ws,As,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,To=new Yn,Ss=new F,ws=new F,As=new F,bi=new F,Mi=new F,Wi=new F,sr=new F,Eo=new F,Co=new F,Xi=new F,s0=[1,0,0,0,1,0,0,0,1];function Nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bt=new F,Ro=new ae,r0=0,fn=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?Ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xf(e,this.array)}};var yr=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var br=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},o0=new Yn,rr=new F,Uc=new F,Ai=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):o0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Uc)),this.expandByPoint(rr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},a0=0,Cn=new vt,Fc=new Vt,Ts=new F,xn=new Yn,or=new Yn,Vn=new F,Po=new F,Io=new F,zt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?br:yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,xn.min),Io.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Po.addVectors(xn.min,or.min),Io.addVectors(xn.max,or.max),xn.expandByPoint(Po),xn.expandByPoint(Io)):(xn.expandByPoint(or.min),xn.expandByPoint(or.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vn.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(e,c),Vn.add(Ts)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new F,l[C]=new F;let h=new F,f=new F,u=new F,p=new ae,d=new ae,v=new ae,m=new F,g=new F;function _(C,E,R){c[C]=c[E]=c[R]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),d.sub(p),v.sub(p);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(N),a[C].add(m),a[E].add(m),a[R].add(m),l[C].add(g),l[E].add(g),l[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let R=y[C],N=R.start,I=R.count;for(let U=N,z=Math.min(e.count,N+I);U<z;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new F,M=new F,S=new F,x=new F;function w(C){S.fromBufferAttribute(s,C),x.copy(S);let E=a[C];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),M.crossVectors(x,E);let N=M.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,N)}for(let C=0,E=n.count;C<E;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new fn(u,h,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new F,l0=new F,c0=new Je,nn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oc.subVectors(n,t).cross(l0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||c0.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h0=0,Ti=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Hs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new F,kc=new F,Lo=new F,Do=new F,da=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kc).addScaledVector(Lo,u),p}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,d=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,b=Math.abs(l),M=Math.abs(c),S=Math.abs(h),x,w,C,E,R,N,I,U,z,B,L,q;if(b>=M&&b>=S?(C=l,N=f,z=d,q=g,l>=0?(x=c,w=h,E=u,R=p,I=v,U=m,B=_,L=y):(x=h,w=c,E=p,R=u,I=m,U=v,B=y,L=_)):M>=S?(C=c,N=u,z=v,q=_,c>=0?(x=h,w=l,E=p,R=f,I=m,U=d,B=y,L=g):(x=l,w=h,E=f,R=p,I=d,U=m,B=g,L=y)):(C=h,N=p,z=m,q=y,h>=0?(x=l,w=c,E=f,R=u,I=d,U=v,B=g,L=_):(x=c,w=l,E=u,R=f,I=v,U=d,B=_,L=g)),C===0)return null;let W=x/C,j=w/C,ie=1/C,Se=E-W*N,ze=R-j*N,$=I-W*z,ue=U-j*z,fe=B-W*q,Be=L-j*q,ce=fe*ue-Be*$,Ne=Se*Be-ze*fe,at=$*ze-ue*Se;if(s){if(ce<0||Ne<0||at<0)return null}else if((ce<0||Ne<0||at<0)&&(ce>0||Ne>0||at>0))return null;let Oe=ce+Ne+at;if(Oe===0)return null;let Qe=ie*(ce*N+Ne*z+at*q);return(Oe>0?Qe<0:Qe>0)?null:this.at(Qe/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pa=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ku=new vt,qi=new da,No=new Ai,Bu=new F,Uo=new F,Fo=new F,Oo=new F,zu=new F,Gu=new F,Vu=new F,ko=new ae,Bo=new ae,zo=new ae,Bc=new yt,Go=new yt,Hu=new F,Vo=new F,Ve=class extends Vt{constructor(e=new zt,t=new pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Go.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Bc.fromBufferAttribute(o[c],t),a?Go.addScaledVector(Bc,f):Go.addScaledVector(Bc.sub(n),f))}n.add(Go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(No.containsPoint(qi.origin)===!1&&(qi.intersectSphere(No,Bu)===null||qi.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(ku.copy(r).invert(),qi.copy(e.ray).applyMatrix4(ku),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,M=y;b<M;b+=3){let S=a.getX(b),x=a.getX(b+1),w=a.getX(b+2);s=Ho(this,g,e,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=Ho(this,o,e,n,c,h,f,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,M=y;b<M;b+=3){let S=b,x=b+1,w=b+2;s=Ho(this,g,e,n,c,h,f,S,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=m,y=m+1,b=m+2;s=Ho(this,o,e,n,c,h,f,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function u0(i,e,t,n,s,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ni,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Ho(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Uo),i.getVertexAttribute("position",l,Fo),i.getVertexAttribute("position",c,Oo);let h=u0(i,e,t,n,Uo,Fo,Oo,Hu);if(h){let f=new F;_r.getBarycoord(Hu,Uo,Fo,Oo,f),s&&(i.getVertexAttribute("uv",a,ko),i.getVertexAttribute("uv",l,Bo),i.getVertexAttribute("uv",c,zo),h.uv=new ae().addScaledVector(ko,f.x).addScaledVector(Bo,f.y).addScaledVector(zo,f.z)),r&&(i.getVertexAttribute("uv1",a,ko),i.getVertexAttribute("uv1",l,Bo),i.getVertexAttribute("uv1",c,zo),h.uv1=new ae().addScaledVector(ko,f.x).addScaledVector(Bo,f.y).addScaledVector(zo,f.z)),o&&(i.getVertexAttribute("normal",a,zu),i.getVertexAttribute("normal",l,Gu),i.getVertexAttribute("normal",c,Vu),h.normal=new F().addScaledVector(zu,f.x).addScaledVector(Gu,f.y).addScaledVector(Vu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};_r.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=f}return h}var ci=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Rt,h=Rt,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new vt,Wu=new vt,Wo=[],Xu=new Yn,f0=new vt,ar=new Ve,lr=new Ai,Ei=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Xu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),lr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Wu.multiplyMatrices(n,Es),ar.matrixWorld=Wu,ar.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Ba,Kt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yi=new Ai,d0=new ae(.5,.5),Xo=new F,Ci=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,o=new nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,g-d,M-_).normalize(),s[1].setComponents(c+o,p+h,g+d,M+_).normalize(),s[2].setComponents(c+a,p+f,g+v,M+y).normalize(),s[3].setComponents(c-a,p-f,g-v,M-y).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,g-m,M-b).normalize();else if(s[4].setComponents(c-l,p-u,g-m,M-b).normalize(),t===Rn)s[5].setComponents(c+l,p+u,g+m,M+b).normalize();else if(t===Ds)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=d0.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new vt,ma=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Mr=class extends on{constructor(e=[],t=di,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends on{constructor(e,t,n=Mn,s,r,o,a=Rt,l=Rt,c,h=Xn,f=1){if(h!==Xn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends kn{constructor(e,t=Mn,n=di,s,r,o=Rt,a=Rt,l,c=Xn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function d(v,m,g,_,y,b,M,S,x,w,C){let E=b/x,R=M/w,N=b/2,I=M/2,U=S/2,z=x+1,B=w+1,L=0,q=0,W=new F;for(let j=0;j<B;j++){let ie=j*R-I;for(let Se=0;Se<z;Se++){let ze=Se*E-N;W[v]=ze*_,W[m]=ie*y,W[g]=U,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(Se/x),f.push(1-j/w),L+=1}}for(let j=0;j<w;j++)for(let ie=0;ie<x;ie++){let Se=u+ie+z*j,ze=u+ie+z*(j+1),$=u+(ie+1)+z*(j+1),ue=u+(ie+1)+z*j;l.push(Se,ze,ue),l.push(ze,$,ue),q+=6}a.addGroup(p,q,C),p+=q,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ar=class i extends zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,d=n*2+r,v=s+1,m=new F,g=new F;for(let _=0;_<=d;_++){let y=0,b=0,M=0,S=0;if(_<=n){let C=_/n,E=C*Math.PI/2;b=-h-e*Math.cos(E),M=e*Math.sin(E),S=-e*Math.cos(E),y=C*f}else if(_<=n+r){let C=(_-n)/r;b=-h+C*t,M=e,S=0,y=f+C*u}else{let C=(_-n-r)/n,E=C*Math.PI/2;b=h+e*Math.sin(E),M=e*Math.cos(E),S=e*Math.sin(E),y=f+u+C*f}let x=Math.max(0,Math.min(1,y/p)),w=0;_===0?w=-.5/s:_===d&&(w=.5/s);for(let C=0;C<=s;C++){let E=C/s,R=E*Math.PI*2,N=Math.sin(R),I=Math.cos(R);g.x=-M*I,g.y=b,g.z=M*N,a.push(g.x,g.y,g.z),m.set(-M*I,S,M*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+w,x)}if(_>0){let C=(_-1)*v;for(let E=0;E<s;E++){let R=C+E,N=C+E+1,I=_*v+E,U=_*v+E+1;o.push(R,N,I),o.push(N,U,I)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var ln=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,v=[],m=n/2,g=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(p,2));function _(){let b=new F,M=new F,S=0,x=(t-e)/n;for(let w=0;w<=r;w++){let C=[],E=w/r,R=E*(t-e)+e;for(let N=0;N<=s;N++){let I=N/s,U=I*l+a,z=Math.sin(U),B=Math.cos(U);M.x=R*z,M.y=-E*n+m,M.z=R*B,f.push(M.x,M.y,M.z),b.set(z,x,B).normalize(),u.push(b.x,b.y,b.z),p.push(I,1-E),C.push(d++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let E=v[C][w],R=v[C+1][w],N=v[C+1][w+1],I=v[C][w+1];(e>0||C!==0)&&(h.push(E,R,I),S+=3),(t>0||C!==r-1)&&(h.push(R,N,I),S+=3)}c.addGroup(g,S,0),g+=S}function y(b){let M=d,S=new ae,x=new F,w=0,C=b===!0?e:t,E=b===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),d++;let R=d;for(let N=0;N<=s;N++){let U=N/s*l+a,z=Math.cos(U),B=Math.sin(U);x.x=C*B,x.y=m*E,x.z=C*z,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=z*.5+.5,S.y=B*.5*E+.5,p.push(S.x,S.y),d++}for(let N=0;N<s;N++){let I=M+N,U=R+N;b===!0?h.push(U,U+1,I):h.push(U+1,U,I),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tr=class i extends ln{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new vt;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Os=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ga=class extends Os{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Yu=new F,$u=new F,zc=new Rh,Gc=new Rh,Vc=new Rh,va=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),c=$u);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),zc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,v,m),Gc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,v,m),Vc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Gc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Vc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(zc.calc(l),Gc.calc(l),Vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function p0(i,e){let t=1-i;return t*t*e}function m0(i,e){return 2*(1-i)*i*e}function g0(i,e){return i*i*e}function fr(i,e,t,n){return p0(i,e)+m0(i,t)+g0(i,n)}function v0(i,e){let t=1-i;return t*t*t*e}function x0(i,e){let t=1-i;return 3*t*t*i*e}function _0(i,e){return 3*(1-i)*i*i*e}function y0(i,e){return i*i*i*e}function dr(i,e,t,n,s){return v0(i,e)+x0(i,t)+_0(i,n)+y0(i,s)}var Er=class extends yn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends yn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y),dr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends yn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends yn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends yn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,s.x,r.x,o.x),fr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends yn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,s.x,r.x,o.x),fr(e,s.y,r.y,o.y),fr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,l.x,c.x,h.x,f.x),Zu(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:va,CubicBezierCurve:Er,CubicBezierCurve3:xa,EllipseCurve:Os,LineCurve:Cr,LineCurve3:_a,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:ya,SplineCurve:Pr}),ba=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ji=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Rr(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Er(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Os(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class extends Ji{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ji().fromJSON(s))}return this}};function b0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=T0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let p=i[u],d=i[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ir(r,o,t,a,l,c,0),o}function Yf(i,e,t,n,s){let r;if(s===O0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&ks(r,r.next)&&(Dr(r),r=r.next),r}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ks(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(i,e,t,n,s,r,o){if(!i)return;!o&&r&&I0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?S0(i,n,s,r):M0(i)){e.push(l.i,i.i,c.i),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=w0(Ki(i),e),Ir(i,e,t,n,s,r,2)):o===2&&A0(i,e,t,n,s,r):Ir(Ki(i),e,t,n,s,r,1);break}}}function M0(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&cr(s,a,r,l,o,c,d.x,d.y)&&Dt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function S0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),v=Math.max(a,l,c),m=Math.max(h,f,u),g=Zc(p,d,e,t,n),_=Zc(v,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=g&&b&&b.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&cr(a,h,l,f,c,u,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=v&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&cr(a,h,l,f,c,u,b.x,b.y)&&Dt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&cr(a,h,l,f,c,u,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&cr(a,h,l,f,c,u,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function w0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ks(n,s)&&Zf(n,t,t.next,s)&&Lr(n,s)&&Lr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return Ki(t)}function A0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N0(o,a)){let l=Jf(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Ir(o,e,t,n,s,r,0),Ir(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function T0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Yf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(D0(c))}s.sort(E0);for(let r=0;r<s.length;r++)t=C0(s[r],t);return t}function E0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function C0(i,e){let t=R0(i,e);if(!t)return e;let n=Jf(t,i);return Ki(n,n.next),Ki(t,t.next)}function R0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ks(i,t))return t;do{if(ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$f(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Lr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&P0(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function P0(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function I0(i,e,t,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function D0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $f(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function cr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&$f(i,e,t,n,s,r,o,a)}function N0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!U0(i,e)&&(Lr(i,e)&&Lr(e,i)&&F0(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||ks(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ks(i,e){return i.x===e.x&&i.y===e.y}function Zf(i,e,t,n){let s=Yo(Dt(i,e,t)),r=Yo(Dt(i,e,n)),o=Yo(Dt(t,n,i)),a=Yo(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||o===0&&qo(t,i,n)||a===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function U0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function F0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jf(i,e){let t=Jc(i.i,i.x,i.y),n=Jc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(i,e,t,n){let s=Jc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kc=class{static triangulate(e,t,n=2){return b0(e,t,n)}},Pn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ku(e),ju(n,e);let o=e.length;t.forEach(Ku);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ju(n,t[l]);let a=Kc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ju(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nr=class i extends zt{constructor(e=new hi([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:k0,y,b=!1,M,S,x,w;if(g){y=g.getSpacedPoints(h),b=!0,u=!1;let te=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,te),S=new F,x=new F,w=new F}u||(m=0,p=0,d=0,v=0);let C=a.extractPoints(c),E=C.shape,R=C.holes;!Pn.isClockWise(E)&&(E=E.reverse());for(let te=0,ve=R.length;te<ve;te++){let de=R[te];Pn.isClockWise(de)&&(R[te]=de.reverse())}function I(te){let de=10000000000000001e-36,Pe=te[0];for(let Me=1;Me<=te.length;Me++){let je=Me%te.length,ke=te[je],st=ke.x-Pe.x,lt=ke.y-Pe.y,pt=st*st+lt*lt,k=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Pe.x),Math.abs(Pe.y)),Ot=de*k*k;if(pt<=Ot){te.splice(je,1),Me--;continue}Pe=ke}}I(E),R.forEach(I);let U=R.length,z=E;for(let te=0;te<U;te++){let ve=R[te];E=E.concat(ve)}function B(te,ve,de){return ve||We("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ve,de)}let L=E.length;function q(te,ve,de){let Pe,Me,je,ke=te.x-ve.x,st=te.y-ve.y,lt=de.x-te.x,pt=de.y-te.y,k=ke*ke+st*st,Ot=ke*pt-st*lt;if(Math.abs(Ot)>Number.EPSILON){let rt=Math.sqrt(k),bt=Math.sqrt(lt*lt+pt*pt),me=ve.x-st/rt,Ut=ve.y+ke/rt,He=de.x-pt/bt,Ze=de.y+lt/bt,P=((He-me)*pt-(Ze-Ut)*lt)/(ke*pt-st*lt);Pe=me+ke*P-te.x,Me=Ut+st*P-te.y;let A=Pe*Pe+Me*Me;if(A<=2)return new ae(Pe,Me);je=Math.sqrt(A/2)}else{let rt=!1;ke>Number.EPSILON?lt>Number.EPSILON&&(rt=!0):ke<-Number.EPSILON?lt<-Number.EPSILON&&(rt=!0):Math.sign(st)===Math.sign(pt)&&(rt=!0),rt?(Pe=-st,Me=ke,je=Math.sqrt(k)):(Pe=ke,Me=st,je=Math.sqrt(k/2))}return new ae(Pe/je,Me/je)}let W=[];for(let te=0,ve=z.length,de=ve-1,Pe=te+1;te<ve;te++,de++,Pe++)de===ve&&(de=0),Pe===ve&&(Pe=0),W[te]=q(z[te],z[de],z[Pe]);let j=[],ie,Se=W.concat();for(let te=0,ve=U;te<ve;te++){let de=R[te];ie=[];for(let Pe=0,Me=de.length,je=Me-1,ke=Pe+1;Pe<Me;Pe++,je++,ke++)je===Me&&(je=0),ke===Me&&(ke=0),ie[Pe]=q(de[Pe],de[je],de[ke]);j.push(ie),Se=Se.concat(ie)}let ze;if(m===0)ze=Pn.triangulateShape(z,R);else{let te=[],ve=[];for(let de=0;de<m;de++){let Pe=de/m,Me=p*Math.cos(Pe*Math.PI/2),je=d*Math.sin(Pe*Math.PI/2)+v;for(let ke=0,st=z.length;ke<st;ke++){let lt=B(z[ke],W[ke],je);Ne(lt.x,lt.y,-Me),Pe===0&&te.push(lt)}for(let ke=0,st=U;ke<st;ke++){let lt=R[ke];ie=j[ke];let pt=[];for(let k=0,Ot=lt.length;k<Ot;k++){let rt=B(lt[k],ie[k],je);Ne(rt.x,rt.y,-Me),Pe===0&&pt.push(rt)}Pe===0&&ve.push(pt)}}ze=Pn.triangulateShape(te,ve)}let $=ze.length,ue=d+v;for(let te=0;te<L;te++){let ve=u?B(E[te],Se[te],ue):E[te];b?(x.copy(M.normals[0]).multiplyScalar(ve.x),S.copy(M.binormals[0]).multiplyScalar(ve.y),w.copy(y[0]).add(x).add(S),Ne(w.x,w.y,w.z)):Ne(ve.x,ve.y,0)}for(let te=1;te<=h;te++)for(let ve=0;ve<L;ve++){let de=u?B(E[ve],Se[ve],ue):E[ve];b?(x.copy(M.normals[te]).multiplyScalar(de.x),S.copy(M.binormals[te]).multiplyScalar(de.y),w.copy(y[te]).add(x).add(S),Ne(w.x,w.y,w.z)):Ne(de.x,de.y,f/h*te)}for(let te=m-1;te>=0;te--){let ve=te/m,de=p*Math.cos(ve*Math.PI/2),Pe=d*Math.sin(ve*Math.PI/2)+v;for(let Me=0,je=z.length;Me<je;Me++){let ke=B(z[Me],W[Me],Pe);Ne(ke.x,ke.y,f+de)}for(let Me=0,je=R.length;Me<je;Me++){let ke=R[Me];ie=j[Me];for(let st=0,lt=ke.length;st<lt;st++){let pt=B(ke[st],ie[st],Pe);b?Ne(pt.x,pt.y+y[h-1].y,y[h-1].x+de):Ne(pt.x,pt.y,f+de)}}}fe(),Be();function fe(){let te=s.length/3;if(u){let ve=0,de=L*ve;for(let Pe=0;Pe<$;Pe++){let Me=ze[Pe];at(Me[2]+de,Me[1]+de,Me[0]+de)}ve=h+m*2,de=L*ve;for(let Pe=0;Pe<$;Pe++){let Me=ze[Pe];at(Me[0]+de,Me[1]+de,Me[2]+de)}}else{for(let ve=0;ve<$;ve++){let de=ze[ve];at(de[2],de[1],de[0])}for(let ve=0;ve<$;ve++){let de=ze[ve];at(de[0]+L*h,de[1]+L*h,de[2]+L*h)}}n.addGroup(te,s.length/3-te,0)}function Be(){let te=s.length/3,ve=0;ce(z,ve),ve+=z.length;for(let de=0,Pe=R.length;de<Pe;de++){let Me=R[de];ce(Me,ve),ve+=Me.length}n.addGroup(te,s.length/3-te,1)}function ce(te,ve){let de=te.length;for(;--de>=0;){let Pe=de,Me=de-1;Me<0&&(Me=te.length-1);for(let je=0,ke=h+m*2;je<ke;je++){let st=L*je,lt=L*(je+1),pt=ve+Pe+st,k=ve+Me+st,Ot=ve+Me+lt,rt=ve+Pe+lt;Oe(pt,k,Ot,rt)}}}function Ne(te,ve,de){l.push(te),l.push(ve),l.push(de)}function at(te,ve,de){Qe(te),Qe(ve),Qe(de);let Pe=s.length/3,Me=_.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);ft(Me[0]),ft(Me[1]),ft(Me[2])}function Oe(te,ve,de,Pe){Qe(te),Qe(ve),Qe(Pe),Qe(ve),Qe(de),Qe(Pe);let Me=s.length/3,je=_.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);ft(je[0]),ft(je[1]),ft(je[3]),ft(je[1]),ft(je[2]),ft(je[3])}function Qe(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function ft(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $c[s.type]().fromJSON(s)),new i(n,e.options)}},k0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],d=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-f),new ae(u,1-d),new ae(v,1-g)]:[new ae(a,1-l),new ae(h,1-f),new ae(p,1-d),new ae(m,1-g)]}};function B0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ui=class i extends zt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new F,u=new ae,p=new F,d=new F,v=new F,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=t;_++){let y=n+_*h*s,b=Math.sin(y),M=Math.cos(y);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*b,f.y=e[S].y,f.z=e[S].x*M,o.push(f.x,f.y,f.z),u.x=_/t,u.y=S/(e.length-1),a.push(u.x,u.y);let x=l[3*S+0]*b,w=l[3*S+1],C=l[3*S+0]*M;c.push(x,w,C)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let b=y+_*e.length,M=b,S=b+e.length,x=b+e.length+1,w=b+1;r.push(M,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yt=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let y=0;y<c;y++){let b=y*f-r;d.push(b,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,b=_+c*(g+1),M=_+1+c*(g+1),S=_+1+c*g;p.push(y,b,S),p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ur=class i extends zt{constructor(e=new hi([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),p=u.shape,d=u.holes;Pn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];Pn.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=Pn.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+f,b=_[1]+f,M=_[2]+f;n.push(y,b,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function z0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Pi=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new F,u=new F,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,b=o+y*a,M=e*Math.cos(b),S=Math.sqrt(e*e-M*M),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let C=w/t,E=s+C*r;f.x=-S*Math.cos(E),f.y=M,f.z=S*Math.sin(E),d.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],b=h[g][_],M=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&p.push(y,b,S),(g!==n-1||l<Math.PI)&&p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ji=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,p=new F,d=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(g,_,b),l.push(_,y,b)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qu(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function G0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Kf={clone:os,merge:sn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=G0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bs=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ma=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sa=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends Ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qc:r=e,a=2*t-n;break;case Yc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:o=e,l=2*n-t;break;case Yc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,m=v*d,g=-u*m+2*u*v-u*d,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,b=p*m-p*v;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+_*o[c+M]+y*o[l+M]+b*o[f+M];return r}},Aa=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ta=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends Ii{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-t)/(s-t),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let u=a*2,p=e-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*u+d*2,_=f[g],y=f[g+1],b=e*u+d*2,M=h[b],S=h[b+1],x=X0(n,t,_,M,s);r[d]=jf(x,v,y,S,m)}return r}};function jf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function W0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function X0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=jf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=W0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$o(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break;case Wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$o(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$o(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Lp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let v=t[f+d];if(v!==t[u+d]||v!==t[p+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ef(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ca;var Li=class extends bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=pr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="number";var Pa=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=pr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new La,Da=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Hc=new vt,nf=new F,sf=new F,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new F,Jo=new dn,Hn=new F,Br=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Jo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Zo,Jo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Si=new F,rf=new ae,of=new ae,qt=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,rf,of),t.subVectors(of,rf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends kr{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$i*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zr=class extends Or{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Qi=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends kr{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var es=class extends zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Ps=1,Gs=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Rs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new qt(Rs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new qt(Rs,Ps,e,t);o.layers=this.layers,this.add(o);let a=new qt(Rs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new qt(Rs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new qt(Rs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Na=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",q0=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",Y0="[^"+Ih.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Z0=/(WCOD+)?/.source.replace("WCOD",Y0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),j0=new RegExp("^"+$0+Z0+J0+K0+"$"),Q0=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],eh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(e){let t=j0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(t.objectIndex)||Ko.includes(s)||Ko.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=eh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Dh(i,e,t,n){let s=em(n);switch(t){case bh:return i*e;case Ba:return i*e/s.components*s.byteLength;case za:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Ga:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Va:return i*e*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(e,8)/4;case Ha:case Xa:return Math.max(i,8)*Math.max(e,8)/2;case Ya:case $a:case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case qr:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yr:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function em(i){switch(i){case gn:case vh:return{byteLength:1,components:1};case Ws:case xh:case Sn:return{byteLength:2,components:1};case Oa:case ka:return{byteLength:2,components:4};case Mn:case Fa:case Kt:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nm(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let v=u[p],m=u[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,v=u.length;d<v;d++){let m=u[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$m=`#ifdef USE_ANISOTROPY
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,eg=`uniform sampler2D dfgLUT;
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
}`,tg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform float backgroundBlurriness;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,u1=`#define DISTANCE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,R1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:vm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:ym,clipping_planes_vertex:bm,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Am,common:Tm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Cm,displacementmap_vertex:Rm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:$m,envmap_vertex:km,fog_vertex:Bm,fog_pars_vertex:zm,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:Km,lights_phong_pars_fragment:jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,lightprobes_pars_fragment:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:vg,morphtarget_pars_vertex:xg,morphtarget_vertex:_g,normal_fragment_begin:yg,normal_fragment_maps:bg,normal_pars_fragment:Mg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Rg,opaque_fragment:Pg,packing:Ig,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ng,dithering_pars_fragment:Ug,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:Gg,skinbase_vertex:Vg,skinning_pars_vertex:Hg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:$g,tonemapping_pars_fragment:Zg,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:e1,worldpos_vertex:t1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:o1,cube_frag:a1,depth_vert:l1,depth_frag:c1,distance_vert:h1,distance_frag:u1,equirect_vert:f1,equirect_frag:d1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:v1,meshlambert_vert:x1,meshlambert_frag:_1,meshmatcap_vert:y1,meshmatcap_frag:b1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:w1,meshphong_frag:A1,meshphysical_vert:T1,meshphysical_frag:E1,meshtoon_vert:C1,meshtoon_frag:R1,points_vert:P1,points_frag:I1,shadow_vert:L1,shadow_frag:D1,sprite_vert:N1,sprite_frag:U1},jr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:fi});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Nt),new Gs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Ve(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===di||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,e,t){return new jr(i,{minFilter:Bn,generateMipmaps:e,type:Sn,colorSpace:wi,depthBuffer:t})}function Ys(i,e,t){return new mt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:cn,blending:fi,depthTest:!1,depthWrite:!1})}function ed(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F1=256,nd=256,O1=512,Fh=class{constructor(e){this._cubeMapGenerator=new Sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zr(6/r),16),F1),a=Math.min(2*o,nd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=wl(o,!1,!1),n.texture.minFilter=Nt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=k1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===di||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zr(s),nd),O1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function k1(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Kn={basic:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:sn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:sn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ee(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:sn([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:sn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:sn([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:sn([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:sn([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:sn([Ce.lights,Ce.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Kn.physical={uniforms:sn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var bl={r:0,b:0,g:0},B1=new vt,Md=new Je;Md.set(-1,0,0,0,1,0,0,0,1);function z1(i,e,t,n,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function v(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let x=S.mapping;(x===di||x===Ui||x===is||x===Gr)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(M):S=e.get(S)}return S}function m(M){let S=M.background,x=p.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(M,x));let w=M.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new Fh(i)),x.renderTarget=d.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(M){let S=!1,x=v(M);x===null?y(o,a):x&&x.isColor&&(y(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new mn(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:os(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=ht.getTransfer(x.colorSpace)!==_t,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ve(new Yt(2,2),new mt({name:"BackgroundMaterial",uniforms:os(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ht.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function y(M,S){M.getRGB(bl,Ph(i)),t.buffers.color.setClear(bl.r,bl.g,bl.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,y(o,a)},render:g,addToRenderList:_,dispose:b}}function G1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,N,I,U,z){let B=!1,L=f(R,U,I,N);r!==L&&(r=L,c(r.object)),B=p(R,U,I,z),B&&d(R,U,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(R,N,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,N,I,U){let z=U.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let L=R.isInstancedMesh===!0?R.id:0,q=B[L];q===void 0&&(q={},B[L]=q);let W=q[I.id];W===void 0&&(W={},q[I.id]=W);let j=W[z];return j===void 0&&(j=u(l()),W[z]=j),j}function u(R){let N=[],I=[],U=[];for(let z=0;z<t;z++)N[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:R,attributes:{},index:null}}function p(R,N,I,U){let z=r.attributes,B=N.attributes,L=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let ie=z[W],Se=B[W];if(Se===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor)),ie===void 0||ie.attribute!==Se||Se&&ie.data!==Se.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function d(R,N,I,U){let z={},B=N.attributes,L=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let ie=B[W];ie===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor));let Se={};Se.attribute=ie,ie&&ie.data&&(Se.data=ie.data),z[W]=Se,L++}r.attributes=z,r.attributesNum=L,r.index=U}function v(){let R=r.newAttributes;for(let N=0,I=R.length;N<I;N++)R[N]=0}function m(R){g(R,0)}function g(R,N){let I=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;I[R]=1,U[R]===0&&(i.enableVertexAttribArray(R),U[R]=1),z[R]!==N&&(i.vertexAttribDivisor(R,N),z[R]=N)}function _(){let R=r.newAttributes,N=r.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==R[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function y(R,N,I,U,z,B,L){L===!0?i.vertexAttribIPointer(R,N,I,z,B):i.vertexAttribPointer(R,N,I,U,z,B)}function b(R,N,I,U){v();let z=U.attributes,B=I.getAttributes(),L=N.defaultAttributeValues;for(let q in B){let W=B[q];if(W.location>=0){let j=z[q];if(j===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),j!==void 0){let ie=j.normalized,Se=j.itemSize,ze=e.get(j);if(ze===void 0)continue;let $=ze.buffer,ue=ze.type,fe=ze.bytesPerElement,Be=ue===i.INT||ue===i.UNSIGNED_INT||j.gpuType===Fa;if(j.isInterleavedBufferAttribute){let ce=j.data,Ne=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,at=j.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Oe=0;Oe<W.locationSize;Oe++)g(W.location+Oe,ce.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)m(W.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Oe=0;Oe<W.locationSize;Oe++)y(W.location+Oe,Se/W.locationSize,ue,ie,Ne*fe,(at+Se/W.locationSize*Oe)*fe,Be)}else{if(j.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce,j.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ce=0;ce<W.locationSize;ce++)y(W.location+ce,Se/W.locationSize,ue,ie,Se*fe,Se/W.locationSize*ce*fe,Be)}}else if(L!==void 0){let ie=L[q];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(W.location,ie);break;case 3:i.vertexAttrib3fv(W.location,ie);break;case 4:i.vertexAttrib4fv(W.location,ie);break;default:i.vertexAttrib1fv(W.location,ie)}}}}_()}function M(){C();for(let R in n){let N=n[R];for(let I in N){let U=N[I];for(let z in U){let B=U[z];for(let L in B)h(B[L].object),delete B[L];delete U[z]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let I in N){let U=N[I];for(let z in U){let B=U[z];for(let L in B)h(B[L].object),delete B[L];delete U[z]}}delete n[R.id]}function x(R){for(let N in n){let I=n[N];for(let U in I){let z=I[U];if(z[R.id]===void 0)continue;let B=z[R.id];for(let L in B)h(B[L].object),delete B[L];delete z[R.id]}}}function w(R){for(let N in n){let I=n[N],U=R.isInstancedMesh===!0?R.id:0,z=I[U];if(z!==void 0){for(let B in z){let L=z[B];for(let q in L)h(L[q].object),delete L[q];delete z[B]}delete I[U],Object.keys(I).length===0&&delete n[N]}}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function V1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function H1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Kt&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:M,samples:S}}function W1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new nn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,b=g.clippingState||null;l.value=b,b=h(d,u,y,p);for(let M=0;M!==y;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,d){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,b=p;y!==v;++y,b+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var id=256,X1=3,q1=20,Sd=256,wd=16,Y1=3,$1=new F,Z1=new Ee,qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Z1));let m=new Gs(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,Zr(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Ui?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wl(e,!1,!1),n=Math.log2(e)-X1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=K1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function J1(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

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
	`)}function K1(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function j1(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q1}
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
	`)}function Q1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===is||p===Gr)if(e.has(u)){let d=e.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let v=new jr(d.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===is||p===Gr,v=p===di||p===Ui;if(d||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new qs(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new qs(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===is?u.mapping=di:p===Gr&&(u.mapping=Ui),u}function l(u){let p=0,d=6;for(let v=0;v<d;v++)u[v]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,y=m.count>=65535?br:yr,b=new y(Math.ceil(_/3)*6,1),M=b.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,C=0;w<_;w+=3){let E=x[w+0],R=x[w+1],N=x[w+2];M[C++]=E,M[C++]=R,M[C++]=R,M[C++]=N,M[C++]=N,M[C++]=E}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let C=x+0,E=x+1,R=x+2;M[w++]=C,M[w++]=E,M[w++]=E,M[w++]=R,M[w++]=R,M[w++]=C}}b.version=g;let S=r.get(d);S&&e.remove(S),r.set(d,b)}function u(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function nv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*M*4*f),x=new vr(S,b,M,f);x.type=Kt,x.needsUpdate=!0;let w=y*4;for(let E=0;E<f;E++){let R=m[E],N=g[E],I=_[E],U=b*M*4*E;for(let z=0;z<R.count;z++){let B=z*w;p===!0&&(s.fromBufferAttribute(R,z),S[U+B+0]=s.x,S[U+B+1]=s.y,S[U+B+2]=s.z,S[U+B+3]=0),d===!0&&(s.fromBufferAttribute(N,z),S[U+B+4]=s.x,S[U+B+5]=s.y,S[U+B+6]=s.z,S[U+B+7]=0),v===!0&&(s.fromBufferAttribute(I,z),S[U+B+8]=s.x,S[U+B+9]=s.y,S[U+B+10]=s.z,S[U+B+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ae(b,M)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ov={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function av(i,e,t,n,s,r){let o=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new zt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let f=new Bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,f),p=new Qi(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,_=null,y=[],b=!1,M=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let x=o.width,w=o.height;y.length>0&&a===null&&(a=new an(x,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new an(x,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(E=>E.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new kn(x,w),r===!0&&(c.format=Zn,c.type=ss)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let E=0;E<y.length;E++){let R=y[E];R.setSize&&R.setSize(x,w),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===$n&&y.length===0)return!1;if(_=x,x!==null){let w=x.width,C=x.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=$n,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),w=(x-M)/1e3;M=x;let C=o,E=a;for(let R=0;R<y.length;R++){let N=y[R];N.enabled!==!1&&(N.render(S,E,C,w),N.needsSwap!==!1&&(C=E,E=E===a?l:a))}if(d!==S.outputColorSpace||v!==S.toneMapping){d=S.outputColorSpace,v=S.toneMapping,f.defines={},ht.getTransfer(d)===_t&&(f.defines.SRGB_TRANSFER="");let R=ov[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(u,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ad=new on,Td=new kn(1,1),Ed=new Sr(1),Cd=new vr,Rd=new fa,Pd=new Mr,sd=[],rd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),Wt(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;ad.set(n),i.uniformMatrix3fv(this.addr,!1,ad),Wt(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),Wt(t,n)}}function mv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function El(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(Td):r=Ad,t.setTexture2D(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rd,s)}function Av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(Ed):r=Pd,t.setTextureCube(e||r,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cd,s)}function Ev(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return yv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Tv}}function Cv(i,e){i.uniform1fv(this.addr,e)}function Rv(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dv(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function kv(i,e){i.uniform4iv(this.addr,e)}function Bv(i,e){i.uniform1uiv(this.addr,e)}function zv(i,e){i.uniform2uiv(this.addr,e)}function Gv(i,e){i.uniform3uiv(this.addr,e)}function Vv(i,e){i.uniform4uiv(this.addr,e)}function Hv(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=El(Td):o=Ad;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wv(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rd,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=El(Ed):o=Pd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qv(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cd,r[o])}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Rv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return zv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function cd(i,e){i.seq.push(e),i.map[e.id]=e}function $v(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cd(t,c===void 0?new Oh(a,i,e):new kh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Bh(a),cd(t,f)),t=f}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$v(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,Jv=0;function Kv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ud=new Je;function jv(i){ht._getMatrix(ud,ht.workingColorSpace,i);let e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kv(i.getShaderSource(e),a)}else return r}function Qv(i,e){let t=jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ex={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};function tx(i,e){let t=ex[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new F;function nx(){ht.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Kr(i){return i!==""}function dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(ox,ax)}function ax(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(lx,cx)}function cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hx={[ts]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function ux(i){return hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[Ui]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var px={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":px[i.combine]||"ENVMAP_BLENDING_NONE"}function gx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ux(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dx(t),f=mx(t),u=ix(t),p=sx(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Kr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(v=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?it.tonemapping_pars_fragment:"",t.toneMapping!==$n?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),o=zh(o),o=dd(o,t),o=pd(o,t),a=zh(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===$r?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$r?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,y=g+m+a,b=hd(s,s.VERTEX_SHADER,_),M=hd(s,s.FRAGMENT_SHADER,y);s.attachShader(d,b),s.attachShader(d,M),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(M)||"",U=R.trim(),z=N.trim(),B=I.trim(),L=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,M);else{let W=fd(s,b,"vertex"),j=fd(s,M,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+W+`
`+j)}else U!==""?Xe("WebGLProgram: Program Info Log:",U):(z===""||B==="")&&(q=!1);q&&(E.diagnostics={runnable:L,programLog:U,vertexShader:{log:z,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(M),x=new Xs(s,d),w=rx(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,Zv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=M,this}var vx=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=vx++,this.code=e,this.usedTimes=0}};function xx(i){return i===Fi||i===qr||i===Yr}function _x(i,e,t,n,s,r){let o=new xr,a=new Gh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,w,C,E,R,N){let I=E.fog,U=R.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||z,B),q=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ie=j!==void 0?j.length:0,Se=0;U.morphAttributes.position!==void 0&&(Se=1),U.morphAttributes.normal!==void 0&&(Se=2),U.morphAttributes.color!==void 0&&(Se=3);let ze,$,ue,fe;if(q){let Te=Kn[q];ze=Te.vertexShader,$=Te.fragmentShader}else{ze=x.vertexShader,$=x.fragmentShader;let Te=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,Te,tt),ue=Te.id,fe=tt.id}let Be=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,at=R.isBatchedMesh===!0,Oe=!!x.map,Qe=!!x.matcap,ft=!!L,te=ft&&L.isPMREMTexture===!0,ve=!!x.aoMap,de=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,je=!!x.displacementMap,ke=!!x.emissiveMap,st=!!x.metalnessMap,lt=!!x.roughnessMap,pt=x.anisotropy>0,k=x.clearcoat>0,Ot=x.diffuseRoughness>0,rt=x.dispersion>0,bt=x.retroreflectivity>0,me=x.iridescence>0,Ut=x.sheen>0,He=x.transmission>0,Ze=pt&&!!x.anisotropyMap,P=k&&!!x.clearcoatMap,A=k&&!!x.clearcoatNormalMap,G=k&&!!x.clearcoatRoughnessMap,se=Ot&&!!x.diffuseRoughnessMap,ee=me&&!!x.iridescenceMap,ge=me&&!!x.iridescenceThicknessMap,_e=Ut&&!!x.sheenColorMap,J=Ut&&!!x.sheenRoughnessMap,K=!!x.specularMap,xe=!!x.specularColorMap,Ie=!!x.specularIntensityMap,D=He&&!!x.transmissionMap,Z=He&&!!x.thicknessMap,re=!!x.gradientMap,he=!!x.alphaMap,we=x.alphaTest>0,Ae=!!x.alphaHash,qe=!!x.extensions,oe=$n;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);let et=te?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Fe={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:ze,fragmentShader:$,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:at,batchingColor:at&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:Qe,envMap:ft,envMapMode:ft&&L.mapping,envMapPMREM:te,envMapMaxLod:te?et.length-1:null,envMapSize:te?et[0].width:null,aoMap:ve,lightMap:de,bumpMap:Pe,normalMap:Me,displacementMap:je,emissiveMap:ke,normalMapObjectSpace:Me&&x.normalMapType===Lf,normalMapTangentSpace:Me&&x.normalMapType===_l,packedNormalMap:Me&&x.normalMapType===_l&&xx(x.normalMap.format),metalnessMap:st,roughnessMap:lt,anisotropy:pt,anisotropyMap:Ze,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:Ot,diffuseRoughnessMap:se,dispersion:rt,retroreflection:bt,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:ge,sheen:Ut,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:K,specularColorMap:xe,specularIntensityMap:Ie,transmission:He,transmissionMap:D,thicknessMap:Z,gradientMap:re,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:we,alphaHash:Ae,combine:x.combine,mapUv:Oe&&p(x.map.channel),aoMapUv:ve&&p(x.aoMap.channel),lightMapUv:de&&p(x.lightMap.channel),bumpMapUv:Pe&&p(x.bumpMap.channel),normalMapUv:Me&&p(x.normalMap.channel),displacementMapUv:je&&p(x.displacementMap.channel),emissiveMapUv:ke&&p(x.emissiveMap.channel),metalnessMapUv:st&&p(x.metalnessMap.channel),roughnessMapUv:lt&&p(x.roughnessMap.channel),anisotropyMapUv:Ze&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:xe&&p(x.specularColorMap.channel),specularIntensityMapUv:Ie&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:he&&p(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||pt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Oe||he),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Se,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wt,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=u[x.type],C;if(w){let E=Kn[w];C=Kf.clone(E.uniforms)}else C=x.uniforms;return C}function y(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new gx(i,w,x,s),c.push(C),h.set(w,C)),C}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:S}}function yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,v,m,g){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=d,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),e++,_}function l(u,p,d,v,m,g,_){_.reversedDepth===!0&&(m=-m);let y=a(u,p,d,v,m,g);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):t.push(y)}function c(u,p,d,v,m,g){let _=a(u,p,d,v,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,p){t.length>1&&t.sort(u||bx),n.length>1&&n.sort(p||vd),s.length>1&&s.sort(p||vd)}function f(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Mx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xd,i.set(n,[o])):s>=r.length?(o=new xd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ee};break;case"SpotLight":t={position:new F,direction:new F,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ax=0;function Tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ex(i){let e=new Sx,t=wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new vt,o=new vt;function a(c){let h=0,f=0,u=0,p=0,d=0,v=0,m=0,g=0,_=0,y=0,b=0,M=0,S=0,x=0,w=0,C=0;c.sort(Tx);for(let R=0,N=c.length;R<N;R++){let I=c[R],U=I.color,z=I.intensity,B=I.distance,L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fi?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*z,f+=U.g*z,u+=U.b*z;else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[d]=j,n.sunShadowMap[d]=L;let ie=W.getViewportCount();for(let Se=0;Se<ie;Se++)n.sunShadowMatrix[v+Se]=W.getMatrix(Se),n.sunShadowCascade[v+Se]=W._cascadeData[Se];v+=ie,d++}n.sun[p]=q,p++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=q,m++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(z),q.distance=B,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[_]=q;let W=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,W.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=L,x++}_++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(U).multiplyScalar(z),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=q,y++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let W=I.shadow,j=t.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=q,g++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(z),q.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[b]=q,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==b||E.numSunShadows!==d||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=b,E.numSunShadows=d,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=w,n.version=Ax++)}function l(c,h){let f=0,u=0,p=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let b=c[_];if(b.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function _d(i){let e=new Ex(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _d(i),e.set(s,[a])):r>=o.length?(a=new _d(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
}`,Ix=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Lx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yd=new vt,Jr=new F,Uh=new F;function Dx(i,e,t){let n=new Ci,s=new ae,r=new ae,o=new yt,a=new Ma,l=new Sa,c={},h=t.maxTextureSize,f={[Ni]:cn,[cn]:Ni,[wt]:wt},u=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Rx,fragmentShader:Px}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new zt;d.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===cf&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=S.length;U<z;U++){let B=S[U],L=B.shadow;if(L===void 0){Xe("WebGLShadowMap:",B,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let q=L.getFrameExtents();s.multiply(q),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,L.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=W,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Vs){if(B.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new an(s.x,s.y,{format:Fi,type:Sn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),L.map.texture.name=B.name+".shadowMap",L.map.depthTexture=new kn(s.x,s.y,Kt),L.map.depthTexture.name=B.name+".shadowMapDepth",L.map.depthTexture.format=Xn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Rt,L.map.depthTexture.magFilter=Rt}else B.isPointLight?(L.map=new jr(s.x),L.map.depthTexture=new Sr(s.x,Mn)):(L.map=new an(s.x,s.y),L.map.depthTexture=new kn(s.x,s.y,Mn)),L.map.depthTexture.name=B.name+".shadowMap",L.map.depthTexture.format=Xn,this.type===ts?(L.map.depthTexture.compareFunction=W?wh:Sh,L.map.depthTexture.minFilter=Nt,L.map.depthTexture.magFilter=Nt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Rt,L.map.depthTexture.magFilter=Rt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let j=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();B.isPointLight!==!0&&L.updateMatrices(B,w);let ie=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:w.layers;for(let Se=0;Se<j;Se++){let ze=L.getCamera(Se);if(B.isPointLight){let $=L.camera,ue=L.matrix,fe=B.distance||$.far;fe!==$.far&&($.far=fe,$.updateProjectionMatrix()),Jr.setFromMatrixPosition(B.matrixWorld),$.position.copy(Jr),Uh.copy($.position),Uh.add(Ix[Se]),$.up.copy(Lx[Se]),$.lookAt(Uh),$.updateMatrixWorld(),ue.makeTranslation(-Jr.x,-Jr.y,-Jr.z),yd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L._frustum.setFromProjectionMatrix(yd,$.coordinateSystem,$.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(L.map),i.clear());let $=L.getViewport(Se);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}n=L.getFrustum(Se),b(x,w,ze,B,ie,this.type)}L.isPointLightShadow!==!0&&this.type===Vs&&_(L,w),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,R)};function _(S,x){let w=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new an(s.x,s.y,{format:Fi,type:Sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,p,v,null)}function y(S,x,w,C){let E=null,R=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)E=R;else if(E=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,I=x.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let z=U[I];z===void 0&&(z=E.clone(),U[I]=z,x.addEventListener("dispose",M)),E=z}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Vs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=w}return E}function b(S,x,w,C,E,R){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let U=e.update(S),z=S.material;if(Array.isArray(z)){let B=U.groups;for(let L=0,q=B.length;L<q;L++){let W=B[L],j=z[W.materialIndex];if(j&&j.visible){let ie=y(S,j,C,R);S.onBeforeShadow(i,S,x,w,U,ie,W),i.renderBufferDirect(w,null,U,ie,S,W),S.onAfterShadow(i,S,x,w,U,ie,W)}}}else if(z.visible){let B=y(S,z,C,R);S.onBeforeShadow(i,S,x,w,U,B,null),i.renderBufferDirect(w,null,U,B,S,null),S.onAfterShadow(i,S,x,w,U,B,null)}}let I=S.children;for(let U=0,z=I.length;U<z;U++)b(I[U],x,w,C,E,R)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let C=c[w],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Nx(i,e){function t(){let D=!1,Z=new yt,re=null,he=new yt(0,0,0,0);return{setMask:function(we){re!==we&&!D&&(i.colorMask(we,we,we,we),re=we)},setLocked:function(we){D=we},setClear:function(we,Ae,qe,oe,et){et===!0&&(we*=oe,Ae*=oe,qe*=oe),Z.set(we,Ae,qe,oe),he.equals(Z)===!1&&(i.clearColor(we,Ae,qe,oe),he.copy(Z))},reset:function(){D=!1,re=null,he.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,re=null,he=null,we=null;return{setReversed:function(Ae){if(Z!==Ae){let qe=e.get("EXT_clip_control");Ae?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Z=Ae;let oe=we;we=null,this.setClear(oe)}},getReversed:function(){return Z},setTest:function(Ae){Ae?ce(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(Ae){re!==Ae&&!D&&(i.depthMask(Ae),re=Ae)},setFunc:function(Ae){if(Z&&(Ae=Hf[Ae]),he!==Ae){switch(Ae){case ea:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ae}},setLocked:function(Ae){D=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,Z&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){D=!1,re=null,he=null,we=null,Z=!1}}}function s(){let D=!1,Z=null,re=null,he=null,we=null,Ae=null,qe=null,oe=null,et=null;return{setTest:function(Fe){D||(Fe?ce(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Fe){Z!==Fe&&!D&&(i.stencilMask(Fe),Z=Fe)},setFunc:function(Fe,Te,tt){(re!==Fe||he!==Te||we!==tt)&&(i.stencilFunc(Fe,Te,tt),re=Fe,he=Te,we=tt)},setOp:function(Fe,Te,tt){(Ae!==Fe||qe!==Te||oe!==tt)&&(i.stencilOp(Fe,Te,tt),Ae=Fe,qe=Te,oe=tt)},setLocked:function(Fe){D=Fe},setClear:function(Fe){et!==Fe&&(i.clearStencil(Fe),et=Fe)},reset:function(){D=!1,Z=null,re=null,he=null,we=null,Ae=null,qe=null,oe=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,y=null,b=null,M=null,S=null,x=null,w=new Ee(0,0,0),C=0,E=!1,R=null,N=null,I=null,U=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),L=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),L=q>=2);let j=null,ie={},Se=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),$=new yt().fromArray(Se),ue=new yt().fromArray(ze);function fe(D,Z,re,he){let we=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(D,Ae),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<re;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Z+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ae}let Be={};Be[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Ls),Me(!1),je(nh),ce(i.CULL_FACE),de(fi);function ce(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ne(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function at(D,Z){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[D]===Z?!1:(i.bindFramebuffer(D,Z),u[D]=Z,!0)}function Oe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Qe(D,Z){let re=d,he=!1;if(D){re=p.get(Z),re===void 0&&(re=[],p.set(Z,re));let we=D.textures;if(re.length!==we.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,qe=we.length;Ae<qe;Ae++)re[Ae]=i.COLOR_ATTACHMENT0+Ae;re.length=we.length,he=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,he=!0);he&&i.drawBuffers(re)}function ft(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let te={[ns]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};te[df]=i.MIN,te[pf]=i.MAX;let ve={[mf]:i.ZERO,[gf]:i.ONE,[vf]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function de(D,Z,re,he,we,Ae,qe,oe,et,Fe){if(D===fi){m===!0&&(Ne(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),D!==hf){if(D!==g||Fe!==E){if((_!==ns||M!==ns)&&(i.blendEquation(i.FUNC_ADD),_=ns,M=ns),Fe)switch(D){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",D);break}else switch(D){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",D);break}y=null,b=null,S=null,x=null,w.set(0,0,0),C=0,g=D,E=Fe}return}we=we||Z,Ae=Ae||re,qe=qe||he,(Z!==_||we!==M)&&(i.blendEquationSeparate(te[Z],te[we]),_=Z,M=we),(re!==y||he!==b||Ae!==S||qe!==x)&&(i.blendFuncSeparate(ve[re],ve[he],ve[Ae],ve[qe]),y=re,b=he,S=Ae,x=qe),(oe.equals(w)===!1||et!==C)&&(i.blendColor(oe.r,oe.g,oe.b,et),w.copy(oe),C=et),g=D,E=!1}function Pe(D,Z){D.side===wt?Ne(i.CULL_FACE):ce(i.CULL_FACE);let re=D.side===cn;Z&&(re=!re),Me(re),D.blending===Hs&&D.transparent===!1?de(fi):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;a.setTest(he),he&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),st(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function je(D){D!==af?(ce(i.CULL_FACE),D!==N&&(D===nh?i.cullFace(i.BACK):D===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),N=D}function ke(D){D!==I&&(L&&i.lineWidth(D),I=D)}function st(D,Z,re){D?(ce(i.POLYGON_OFFSET_FILL),(U!==Z||z!==re)&&(U=Z,z=re,o.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Ne(i.POLYGON_OFFSET_FILL)}function lt(D){D?ce(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function pt(D){D===void 0&&(D=i.TEXTURE0+B-1),j!==D&&(i.activeTexture(D),j=D)}function k(D,Z,re){re===void 0&&(j===null?re=i.TEXTURE0+B-1:re=j);let he=ie[re];he===void 0&&(he={type:void 0,texture:void 0},ie[re]=he),(he.type!==D||he.texture!==Z)&&(j!==re&&(i.activeTexture(re),j=re),i.bindTexture(D,Z||Be[D]),he.type=D,he.texture=Z)}function Ot(){let D=ie[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function me(){try{i.texSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){We("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){We("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function ee(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ge(D,Z){f[D]!==Z&&(i.pixelStorei(D,Z),f[D]=Z)}function _e(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function J(D){ue.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function K(D,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let he=re.get(D);he===void 0&&(he=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,he,he),re.set(D,he))}function xe(D,Z,re){let we=c.get(Z).get(D);l[we]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,re),l[we]=re)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,ie={},u={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,y=null,b=null,M=null,S=null,x=null,w=new Ee(0,0,0),C=0,E=!1,R=null,N=null,I=null,U=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ne,bindFramebuffer:at,getBoundFramebuffer:Oe,drawBuffers:Qe,useProgram:ft,setBlending:de,setMaterial:Pe,setFlipSided:Me,setCullFace:je,setLineWidth:ke,setPolygonOffset:st,setScissorTest:lt,activeTexture:pt,bindTexture:k,unbindTexture:Ot,compressedTexImage2D:rt,compressedTexImage3D:bt,texImage2D:G,texImage3D:se,pixelStorei:ge,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:A,texSubImage2D:me,texSubImage3D:Ut,compressedTexSubImage2D:He,compressedTexSubImage3D:Ze,scissor:_e,viewport:J,reset:Ie}}function Ux(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,v=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return m?new OffscreenCanvas(P,A):gr("canvas")}function _(P,A,G){let se=1,ee=Ze(P);if((ee.width>G||ee.height>G)&&(se=G/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(se*ee.width),_e=Math.floor(se*ee.height);u===void 0&&(u=g(ge,_e));let J=A?g(ge,_e):u;return J.width=ge,J.height=_e,J.getContext("2d").drawImage(P,0,0,ge,_e),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ge+"x"+_e+")."),J}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function y(P){return P.type===Kt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,A,G,se,ee,ge=!1){if(P!==null){if(i[P]!==void 0)return i[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;se&&(_e=e.get("EXT_texture_norm16"),_e||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),G===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),A===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),G===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),G===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),A===i.RGBA){let K=ge?mr:ht.getTransfer(ee);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===_t?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),G===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,A){let G;return P?A===null||A===Mn||A===ss?G=i.DEPTH24_STENCIL8:A===Kt?G=i.DEPTH32F_STENCIL8:A===Ws&&(G=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mn||A===ss?G=i.DEPTH_COMPONENT24:A===Kt?G=i.DEPTH_COMPONENT32F:A===Ws&&(G=i.DEPTH_COMPONENT16),G}function w(P,A){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rt&&P.minFilter!==Nt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=new WeakRef(P);n.get(P).__ref=A,d.add(A),v.register(P,A,A)}function E(P){let A=n.get(P).__ref;A!==void 0&&(d.delete(A),v.unregister(A))}function R(P){I(P.target)}function N(P){U(P.target)}function I(P){P.removeEventListener("dispose",R),E(P),B(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function U(P){P.removeEventListener("dispose",N),E(P),q(P)}function z(){for(let P of d){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):I(A))}d.clear(),f.clear()}function B(P){let A=n.get(P);if(A.__webglInit===void 0)return;let G=P.source,se=p.get(G);if(se){let ee=se[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&L(P),Object.keys(se).length===0&&p.delete(G)}n.remove(P)}function L(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let G=P.source,se=p.get(G);delete se[A.__cacheKey],o.memory.textures--}function q(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&I(G),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let ge=0;ge<A.__webglFramebuffer[ee].length;ge++)i.deleteFramebuffer(A.__webglFramebuffer[ee][ge]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let se=P.textures;for(let ee=0,ge=se.length;ee<ge;ee++){let _e=n.get(se[ee]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(se[ee])}n.remove(P)}let W=0;function j(){W=0}function ie(){return W}function Se(P){W=P}function ze(){let P=W;return P>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function $(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ue(P,A){let G=n.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let se=P.image;if(se===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,P,A);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function fe(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){de(G,P,A);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function Be(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){de(G,P,A);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function ce(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Pe(G,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Ne={[aa]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},at={[Rt]:i.NEAREST,[Ua]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Pf]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Oe={[Nf]:i.NEVER,[Ah]:i.ALWAYS,[Uf]:i.LESS,[Sh]:i.LEQUAL,[Ff]:i.EQUAL,[wh]:i.GEQUAL,[Of]:i.GREATER,[kf]:i.NOTEQUAL};function Qe(P,A){let G=A.magFilter,se=A.minFilter;if(A.type===Kt&&A.format!==Xn&&A.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((G!==Rt||se!==Rt&&se!==Ua)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Rt,se=se!==Rt&&se!==Nt&&A.mipmaps.length>0?Ua:Rt),i.texParameteri(P,i.TEXTURE_WRAP_S,Ne[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ne[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ne[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[se]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rt||A.minFilter!==gh&&A.minFilter!==Bn||A.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ft(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",R),C(A));let se=A.source,ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));let ge=$(A);if(ge!==P.__cacheKey){ee[ge]===void 0&&(ee[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[ge].usedTimes++;let _e=ee[P.__cacheKey];_e!==void 0&&(ee[P.__cacheKey].usedTimes--,_e.usedTimes===0&&L(A)),P.__cacheKey=ge,P.__webglTexture=ee[ge].texture}return G}function te(P,A,G){return Math.floor(Math.floor(P/G)/A)}function ve(P,A,G,se){let ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,se,A.data);else{ge.sort((Ie,D)=>Ie.start-D.start);let _e=0;for(let Ie=1;Ie<ge.length;Ie++){let D=ge[_e],Z=ge[Ie],re=D.start+D.count,he=te(Z.start,A.width,4),we=te(D.start,A.width,4);Z.start<=re+1&&he===we&&te(Z.start+Z.count-1,A.width,4)===he?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++_e,ge[_e]=Z)}ge.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ie=0,D=ge.length;Ie<D;Ie++){let Z=ge[Ie],re=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),we=re%A.width,Ae=Math.floor(re/A.width),qe=he,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,we,Ae,qe,oe,G,se,A.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function de(P,A,G){let se=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=i.TEXTURE_3D);let ee=ft(P,A),ge=A.source;t.bindTexture(se,P.__webglTexture,i.TEXTURE0+G);let _e=n.get(ge);if(ge.version!==_e.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let oe=ht.getPrimaries(ht.workingColorSpace),et=A.colorSpace===pi?null:ht.getPrimaries(A.colorSpace),Fe=A.colorSpace===pi||oe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let K=_(A.image,!1,s.maxTextureSize);K=He(A,K);let xe=r.convert(A.format,A.colorSpace),Ie=r.convert(A.type),D=S(A.internalFormat,xe,Ie,A.normalized,A.colorSpace,A.isVideoTexture);Qe(se,A);let Z,re=A.mipmaps,he=A.isVideoTexture!==!0,we=_e.__version===void 0||ee===!0,Ae=ge.dataReady,qe=w(A,K);if(A.isDepthTexture)D=x(A.format===Zn,A.type),we&&(he?t.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,xe,Ie,null));else if(A.isDataTexture)if(re.length>0){he&&we&&t.texStorage2D(i.TEXTURE_2D,qe,D,re[0].width,re[0].height);for(let oe=0,et=re.length;oe<et;oe++)Z=re[oe],he?Ae&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,xe,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,oe,D,Z.width,Z.height,0,xe,Ie,Z.data);A.generateMipmaps=!1}else he?(we&&t.texStorage2D(i.TEXTURE_2D,qe,D,K.width,K.height),Ae&&ve(A,K,xe,Ie)):t.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,xe,Ie,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){he&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,D,re[0].width,re[0].height,K.depth);for(let oe=0,et=re.length;oe<et;oe++)if(Z=re[oe],A.format!==un)if(xe!==null)if(he){if(Ae)if(A.layerUpdates.size>0){let Fe=Dh(Z.width,Z.height,A.format,A.type);for(let Te of A.layerUpdates){let tt=Z.data.subarray(Te*Fe/Z.data.BYTES_PER_ELEMENT,(Te+1)*Fe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Te,Z.width,Z.height,1,xe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,K.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,D,Z.width,Z.height,K.depth,0,Z.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,K.depth,xe,Ie,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,D,Z.width,Z.height,K.depth,0,xe,Ie,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{he&&we&&t.texStorage2D(i.TEXTURE_2D,qe,D,re[0].width,re[0].height);for(let oe=0,et=re.length;oe<et;oe++)Z=re[oe],A.format!==un?xe!==null?he?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,D,Z.width,Z.height,0,Z.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ae&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,xe,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,oe,D,Z.width,Z.height,0,xe,Ie,Z.data)}else if(A.isDataArrayTexture)if(he){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,D,K.width,K.height,K.depth),Ae)if(A.layerUpdates.size>0){let oe=Dh(K.width,K.height,A.format,A.type);for(let et of A.layerUpdates){let Fe=K.data.subarray(et*oe/K.data.BYTES_PER_ELEMENT,(et+1)*oe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,K.width,K.height,1,xe,Ie,Fe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,xe,Ie,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,xe,Ie,K.data);else if(A.isData3DTexture)he?(we&&t.texStorage3D(i.TEXTURE_3D,qe,D,K.width,K.height,K.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,xe,Ie,K.data)):t.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,xe,Ie,K.data);else if(A.isFramebufferTexture){if(we)if(he)t.texStorage2D(i.TEXTURE_2D,qe,D,K.width,K.height);else{let oe=K.width,et=K.height;for(let Fe=0;Fe<qe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,D,oe,et,0,xe,Ie,null),oe>>=1,et>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==oe){oe.appendChild(K),f.add(A),oe.onpaint=tt=>{let kt=tt.changedElements;for(let Ln of f)kt.includes(Ln.image)&&(Ln.needsUpdate=!0)},oe.requestPaint();return}let et;try{et=oe.getElementImageDefaultSize(K)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;oe.requestPaint();return}let Fe=Math.ceil(et.width),Te=Math.ceil(et.height);if(Fe===0||Te===0)return;(we||P.__width!==Fe||P.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Fe,P.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Fe,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(he&&we){let oe=Ze(re[0]);t.texStorage2D(i.TEXTURE_2D,qe,D,oe.width,oe.height)}for(let oe=0,et=re.length;oe<et;oe++)Z=re[oe],he?Ae&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,xe,Ie,Z):t.texImage2D(i.TEXTURE_2D,oe,D,xe,Ie,Z);A.generateMipmaps=!1}else if(he){if(we){let oe=Ze(K);t.texStorage2D(i.TEXTURE_2D,qe,D,oe.width,oe.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Ie,K)}else t.texImage2D(i.TEXTURE_2D,0,D,xe,Ie,K);y(A)&&A.mipmapsAutoUpdate===!0&&b(se),_e.__version=ge.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Pe(P,A,G){if(A.image.length!==6)return;let se=ft(P,A),ee=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let ge=n.get(ee);if(ee.version!==ge.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let _e=ht.getPrimaries(ht.workingColorSpace),J=A.colorSpace===pi?null:ht.getPrimaries(A.colorSpace),K=A.colorSpace===pi||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ie=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Te=0;Te<6;Te++)!xe&&!Ie?D[Te]=_(A.image[Te],!0,s.maxCubemapSize):D[Te]=Ie?A.image[Te].image:A.image[Te],D[Te]=He(A,D[Te]);let Z=D[0],re=r.convert(A.format,A.colorSpace),he=r.convert(A.type),we=S(A.internalFormat,re,he,A.normalized,A.colorSpace),Ae=A.isVideoTexture!==!0,qe=ge.__version===void 0||se===!0,oe=ee.dataReady,et=w(A,Z);Qe(i.TEXTURE_CUBE_MAP,A);let Fe;if(A.isDepthTexture){if(we=x(A.format===Zn,A.type),qe)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,Z.width,Z.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,Z.width,Z.height,0,re,he,null)}else if(xe){Ae&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,we,Z.width,Z.height);for(let Te=0;Te<6;Te++){Fe=D[Te].mipmaps;for(let tt=0;tt<Fe.length;tt++){let kt=Fe[tt];A.format!==un?re!==null?Ae?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,kt.width,kt.height,re,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,we,kt.width,kt.height,0,kt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,kt.width,kt.height,re,he,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,we,kt.width,kt.height,0,re,he,kt.data)}}}else{if(Fe=A.mipmaps,Ae&&qe){Fe.length>0&&et++;let Te=Ze(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,we,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){Ae?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,D[Te].width,D[Te].height,re,he,D[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,D[Te].width,D[Te].height,0,re,he,D[Te].data);for(let tt=0;tt<Fe.length;tt++){let Ln=Fe[tt].image[Te].image;Ae?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,Ln.width,Ln.height,re,he,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,we,Ln.width,Ln.height,0,re,he,Ln.data)}}else{Ae?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,he,D[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,re,he,D[Te]);for(let tt=0;tt<Fe.length;tt++){let kt=Fe[tt];Ae?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,re,he,kt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,we,re,he,kt.image[Te])}}}y(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ge.__version=ee.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Me(P,A,G,se,ee,ge){let _e=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,_e,J,G.normalized,G.colorSpace),xe=n.get(A),Ie=n.get(G);if(Ie.__renderTarget=A,!xe.__hasExternalTextures){let D=Math.max(1,A.width>>ge),Z=Math.max(1,A.height>>ge);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ge,K,D,Z,A.depth,0,_e,J,null):t.texImage2D(ee,ge,K,D,Z,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,Ie.__webglTexture,0,bt(A)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,Ie.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(P,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let se=A.depthTexture,ee=se&&se.isDepthTexture?se.type:null,ge=x(A.stencilBuffer,ee),_e=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(A),ge,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(A),ge,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let se=A.textures;for(let ee=0;ee<se.length;ee++){let ge=se[ee],_e=r.convert(ge.format,ge.colorSpace),J=r.convert(ge.type),K=S(ge.internalFormat,_e,J,ge.normalized,ge.colorSpace);me(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(A),K,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(A),K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(P,A,G){let se=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(A.depthTexture);ee.__renderTarget=A;let ge=se?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||ge.width!==A.width||ge.height!==A.height)&&(ge.width=A.width,ge.height=A.height,A.depthTexture.needsUpdate=!0),se?ce(A.depthTexture,0):ue(A.depthTexture,0);let _e=ee.__webglTexture,J=bt(A),K=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xe=A.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xn)me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,K,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xe,K,_e,0);else if(A.depthTexture.format===Zn)me(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,K,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xe,K,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(P){let A=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),se){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=se}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)ke(A.__webglFramebuffer[se],P,se);else P.texture.mipmaps.length>0?ke(A.__webglFramebuffer[0],P,0):ke(A.__webglFramebuffer,P,0);else if(G){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]===void 0)A.__webglDepthbuffer[se]=i.createRenderbuffer(),je(A.__webglDepthbuffer[se],P,!1);else{let ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),je(A.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,A,G){let se=n.get(P);A!==void 0&&Me(se.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&st(P)}function pt(P){let A=P.texture,G=n.get(P),se=n.get(A);P.addEventListener("dispose",N),C(P);let ee=P.textures,ge=P.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=A.version,o.memory.textures++),ge){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<A.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,K=ee.length;J<K;J++){let xe=n.get(ee[J]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&me(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let xe=r.convert(K.format,K.colorSpace),Ie=r.convert(K.type),D=S(K.internalFormat,xe,Ie,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),Z=bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),je(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Me(G.__webglFramebuffer[J][K],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Me(G.__webglFramebuffer[J],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,K=ee.length;J<K;J++){let xe=ee[J],Ie=n.get(xe),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ie.__webglTexture),Qe(D,xe),Me(G.__webglFramebuffer,P,xe,i.COLOR_ATTACHMENT0+J,D,0),y(xe)&&b(D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),Qe(J,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Me(G.__webglFramebuffer[K],P,A,i.COLOR_ATTACHMENT0,J,K);else Me(G.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,J,0);y(A)?b(J):A.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&st(P)}function k(P){let A=P.textures;for(let G=0,se=A.length;G<se;G++){let ee=A[G];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let ge=M(P),_e=n.get(ee).__webglTexture;t.bindTexture(ge,_e),b(ge),t.unbindTexture()}}}let Ot=[];function rt(P){if(P.samples>0){if(me(P)===!1){let A=P.textures,G=P.width,se=P.height,ee=i.COLOR_BUFFER_BIT,ge=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),J=A.length>1;if(J)for(let xe=0;xe<A.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Ie=n.get(A[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,G,se,0,0,G,se,ee,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ot.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<A.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Ie=n.get(A[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function bt(P){return Math.min(s.maxSamples,P.samples)}function me(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function He(P,A){let G=P.colorSpace,se=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==wi&&G!==pi&&(ht.getTransfer(G)===_t?(se!==un||ee!==gn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",G)),A}function Ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Se,this.setTexture2D=ue,this.setTexture2DArray=fe,this.setTexture3D=Be,this.setTextureCube=ce,this.rebindTextures=lt,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=me,this.dispose=z}function Fx(i,e){function t(n,s=pi){let r,o=ht.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===un)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Ba)return i.RED;if(n===za)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Wr||n===Xr)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===qr||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===$a)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ja)return r.COMPRESSED_R11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===vl||n===Yr||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:Ox,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new Hh,g={},_=t.getContextAttributes(),y=null,b=null,M=[],S=[],x=new ae,w=null,C=null,E=new qt;E.viewport=new yt;let R=new qt;R.viewport=new yt;let N=[E,R],I=new Na,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=M[$];return ue===void 0&&(ue=new Fs,M[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=M[$];return ue===void 0&&(ue=new Fs,M[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=M[$];return ue===void 0&&(ue=new Fs,M[$]=ue),ue.getHandSpace()};function B($){let ue=S.indexOf($.inputSource);if(ue===-1)return;let fe=M[ue];fe!==void 0&&(fe.update($.inputSource,$.frame,c||o),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let $=0;$<M.length;$++){let ue=S[$];ue!==null&&(S[$]=null,M[$].disconnect(ue))}U=null,z=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(y),p=null,u=null,f=null,s=null,b=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Be=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=_.stencil?Zn:Xn,Be=_.stencil?ss:Mn);let Ne={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new an(u.textureWidth,u.textureHeight,{format:un,type:gn,depthTexture:new kn(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new an(p.framebufferWidth,p.framebufferHeight,{format:un,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let ue=0;ue<$.removed.length;ue++){let fe=$.removed[ue],Be=S.indexOf(fe);Be>=0&&(S[Be]=null,M[Be].disconnect(fe))}for(let ue=0;ue<$.added.length;ue++){let fe=$.added[ue],Be=S.indexOf(fe);if(Be===-1){for(let Ne=0;Ne<M.length;Ne++)if(Ne>=S.length){S.push(fe),Be=Ne;break}else if(S[Ne]===null){S[Ne]=fe,Be=Ne;break}if(Be===-1)break}let ce=M[Be];ce&&ce.connect(fe)}}function W($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,fe=$.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),I.near=R.near=E.near=ue,I.far=R.far=E.far=fe,(U!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,z=I.far),I.layers.mask=$.layers.mask|6,E.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Be=$.parent,ce=I.cameras;W(I,Be);for(let Ne=0;Ne<ce.length;Ne++)W(ce[Ne],Be);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),j($,I,Be)};function j($,ue,fe){fe===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$i*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return g[$]};let ie=null;function Se($,ue){if(h=ue.getViewerPose(c||o),d=ue,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Be=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,Be=!0);for(let Oe=0;Oe<fe.length;Oe++){let Qe=fe[Oe],ft=null;if(p!==null)ft=p.getViewport(Qe);else{let ve=f.getViewSubImage(u,Qe);ft=ve.viewport,Oe===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let te=N[Oe];te===void 0&&(te=new qt,te.layers.enable(Oe),te.viewport=new yt,N[Oe]=te),te.matrix.fromArray(Qe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Qe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ft.x,ft.y,ft.width,ft.height),Oe===0&&(I.matrix.copy(te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Be===!0&&I.cameras.push(te)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Oe=f.getDepthInformation(fe[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Oe=0;Oe<fe.length;Oe++){let Qe=fe[Oe].camera;if(Qe){let ft=g[Qe];ft||(ft=new wr,g[Qe]=ft);let te=f.getCameraImage(Qe);ft.sourceTexture=te}}}}for(let fe=0;fe<M.length;fe++){let Be=S[fe],ce=M[fe];Be!==null&&ce!==void 0&&ce.update(Be,ue,c||o)}ie&&ie($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),d=null}let ze=new bd;ze.setAnimationLoop(Se),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}},Bx=new vt,Id=new Je;Id.set(-1,0,0,0,1,0,0,0,1);function zx(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ph(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,b=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Id),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gx(i,e,t,n){let s={},r={};function o(_,y){let b=y.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,y){let b=s[_.id];b===void 0&&(d(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(_,M);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),b=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],b=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=b.length;S<x;S++){let w=b[S];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)h(w[C],S,C,M);else h(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,b,M){if(u(_,y,b,M)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let E=x[C],R=v(E,!0);f(E,_.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,y,b){typeof _=="number"||typeof _=="boolean"?y[b]=_:_.isMatrix3?(y[b]=_.elements[0],y[b+1]=_.elements[1],y[b+2]=_.elements[2],y[b+3]=0,y[b+4]=_.elements[3],y[b+5]=_.elements[4],y[b+6]=_.elements[5],y[b+7]=0,y[b+8]=_.elements[6],y[b+9]=_.elements[7],y[b+10]=_.elements[8],y[b+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-b),b):_.toArray(y,b)}function u(_,y,b,M){let S=_.value,x=y+"_"+b;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let w=M[x],C=!1;for(let E=0;E<S.length;E++)p(S[E],w,E)===!0&&(C=!0);return C}return p(S,M,x)}function p(_,y,b){if(y[b]===void 0)return typeof _=="number"||typeof _=="boolean"?y[b]=_:ArrayBuffer.isView(_)?y[b]=_.slice():y[b]=_.clone(),!0;{let M=y[b];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return y[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function d(_){let y=_.uniforms,b=0,M=16;for(let x=0,w=y.length;x<w;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let E=0,R=C.length;E<R;E++){let N=C[E],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(y[x])||Array.isArray(N.value),z=b;for(let L=0,q=I.length;L<q;L++){let W=I[L],j=v(W,U),ie=b%M,Se=ie%j.boundary,ze=ie+Se;b+=Se,ze!==0&&M-ze<j.storage&&(b+=M-ze),L===0&&(z=b),b+=j.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((b-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let S=b%M;return S>0&&(b+=M-S),_.__size=b,_.__cache={},this}function v(_,y){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function Hx(){return Jn===null&&(Jn=new ci(Vx,16,16,Fi,Sn),Jn.name="DFG_LUT",Jn.minFilter=Nt,Jn.magFilter=Nt,Jn.wrapS=_n,Jn.wrapT=_n,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Al=class{constructor(e={}){let{canvas:t=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([Va,Ga,za]),g=new Set([gn,Mn,Ws,ss,Oa,ka]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,x=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,N=null,I=null,U=null,z=null;this._outputColorSpace=Jt;let B=0,L=0,q=null,W=-1,j=null,ie=new yt,Se=new yt,ze=null,$=new Ee(0),ue=0,fe=t.width,Be=t.height,ce=1,Ne=null,at=null,Oe=new yt(0,0,fe,Be),Qe=new yt(0,0,fe,Be),ft=!1,te=new Ci,ve=new ma,de=!1,Pe=!1,Me=new vt,je=new F,ke=new yt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function pt(){return q===null?ce:1}let k=n;function Ot(T,O){return t.getContext(T,O)}let rt,bt,me,Ut,He,Ze,P,A,G,se,ee,ge,_e,J,K,xe,Ie,D,Z,re,he,we,Ae;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),k===null){let O="webgl2";if(k=Ot(O,T),k===null)throw Ot(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(T){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),We("WebGLRenderer: "+T.message),T}function qe(){rt=new ev(k),rt.init(),he=new Fx(k,rt),bt=new H1(k,rt,e,he),me=new Nx(k,rt),bt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),I=k.createFramebuffer(),U=k.createFramebuffer(),z=k.createFramebuffer(),Ut=new iv(k),He=new yx,Ze=new Ux(k,rt,me,He,bt,he,Ut),P=new Q1(E),A=new nm(k),we=new G1(k,A),G=new tv(k,A,Ut,we),se=new rv(k,G,A,we,Ut),D=new sv(k,bt,Ze),K=new W1(He),ee=new _x(E,P,rt,bt,we,K),ge=new zx(E,He),_e=new Mx,J=new Cx(rt),Ie=new z1(E,P,me,se,d,l),xe=new Dx(E,se,bt),Ae=new Gx(k,Ut,bt,me),Z=new V1(k,rt,Ut),re=new nv(k,rt,Ut),Ut.programs=ee.programs,E.capabilities=bt,E.extensions=rt,E.properties=He,E.renderLists=_e,E.shadowMap=xe,E.state=me,E.info=Ut}v!==gn&&(C=new av(v,t.width,t.height,a,s,r));let oe=new Wh(E,k);this.xr=oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T===void 0||T===ce||(ce=T,this.setSize(fe,Be,!1))},this.getSize=function(T){return T.set(fe,Be)},this.setSize=function(T,O,X=!0){if(oe.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,Be=O,t.width=Math.floor(T*ce),t.height=Math.floor(O*ce),X===!0&&(t.style.width=T+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(fe*ce,Be*ce).floor()},this.setDrawingBufferSize=function(T,O,X){fe=T,Be=O,ce=X,t.width=Math.floor(T*X),t.height=Math.floor(O*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===gn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Oe)},this.setViewport=function(T,O,X,V){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,O,X,V),me.viewport(ie.copy(Oe).multiplyScalar(pt()).round())},this.getScissor=function(T){return T.copy(Qe)},this.setScissor=function(T,O,X,V){T.isVector4?Qe.set(T.x,T.y,T.z,T.w):Qe.set(T,O,X,V),me.scissor(Se.copy(Qe).multiplyScalar(pt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(T){me.setScissorTest(ft=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,X=!0){let V=0;if(T){let H=!1;if(q!==null){let ye=q.texture.format;H=m.has(ye)}if(H){let ye=q.texture.type,Le=g.has(ye),be=Ie.getClearColor(),Re=Ie.getClearAlpha(),Ge=be.r,Ye=be.g,ct=be.b;Le?(_[0]=Ge,_[1]=Ye,_[2]=ct,_[3]=Re,k.clearBufferuiv(k.COLOR,0,_)):(y[0]=Ge,y[1]=Ye,y[2]=ct,y[3]=Re,k.clearBufferiv(k.COLOR,0,y))}else V|=k.COLOR_BUFFER_BIT}O&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),Ie.dispose(),_e.dispose(),J.dispose(),Ze.dispose(),He.dispose(),P.dispose(),se.dispose(),G.dispose(),we.dispose(),Ae.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",mu),oe.removeEventListener("sessionend",gu),zi.stop()};function et(T){T.preventDefault(),Th("WebGLRenderer: Context Lost."),R=!0}function Fe(){Th("WebGLRenderer: Context Restored."),R=!1;let T=Ut.autoReset,O=xe.enabled,X=xe.autoUpdate,V=xe.needsUpdate,H=xe.type;qe(),Ut.autoReset=T,xe.enabled=O,xe.autoUpdate=X,xe.needsUpdate=V,xe.type=H}function Te(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){let O=T.target;O.removeEventListener("dispose",tt),kt(O)}function kt(T){Ln(T),He.remove(T)}function Ln(T){let O=He.get(T).programs;O!==void 0&&(O.forEach(function(X){ee.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,V,H,ye){O===null&&(O=st);let Le=H.isMesh&&H.matrixWorld.determinantAffine()<0,be=Ap(T,O,X,V,H);me.setMaterial(V,Le);let Re=X.index,Ge=1;if(V.wireframe===!0){if(Re=G.getWireframeAttribute(X),Re===void 0)return;Ge=2}let Ye=X.drawRange,ct=X.attributes.position,Ue=Ye.start*Ge,ot=(Ye.start+Ye.count)*Ge;ye!==null&&(Ue=Math.max(Ue,ye.start*Ge),ot=Math.min(ot,(ye.start+ye.count)*Ge)),Re!==null?(Ue=Math.max(Ue,0),ot=Math.min(ot,Re.count)):ct!=null&&(Ue=Math.max(Ue,0),ot=Math.min(ot,ct.count));let Ft=ot-Ue;if(Ft<0||Ft===1/0)return;we.setup(H,V,be,X,Re);let St,Mt=Z;if(Re!==null&&(St=A.get(Re),Mt=re,Mt.setIndex(St)),H.isMesh)V.wireframe===!0?(me.setLineWidth(V.wireframeLinewidth*pt()),Mt.setMode(k.LINES)):Mt.setMode(k.TRIANGLES);else if(H.isLine){let jt=V.linewidth;jt===void 0&&(jt=1),me.setLineWidth(jt*pt()),H.isLineSegments?Mt.setMode(k.LINES):H.isLineLoop?Mt.setMode(k.LINE_LOOP):Mt.setMode(k.LINE_STRIP)}else H.isPoints?Mt.setMode(k.POINTS):H.isSprite&&Mt.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let jt=H._multiDrawStarts,De=H._multiDrawCounts,rn=H._multiDrawCount,gt=Re?A.get(Re).bytesPerElement:1,Gi=He.get(V).currentProgram.getUniforms();for(let Qt=0;Qt<rn;Qt++)Gi.setValue(k,"_gl_DrawID",Qt),Mt.render(jt[Qt]/gt,De[Qt])}else if(H.isInstancedMesh)Mt.renderInstances(Ue,Ft,H.count);else if(X.isInstancedBufferGeometry){let jt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,De=Math.min(X.instanceCount,jt);Mt.renderInstances(Ue,Ft,De)}else Mt.render(Ue,Ft)};function pu(T,O,X,V){N!==null&&T.isNodeMaterial&&N.setObject(V,T),de===!0&&K.setState(T,X,!1),T.transparent===!0&&T.side===wt&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,nr(T,O,V),T.side=Ni,T.needsUpdate=!0,nr(T,O,V),T.side=wt):nr(T,O,V)}this.compile=function(T,O,X=null){X===null&&(X=T),N!==null&&N.renderStart(T,O,X),S=J.get(X),S.init(O),w.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Pe=this.localClippingEnabled,de=K.init(this.clippingPlanes,Pe),de===!0&&K.setGlobalState(this.clippingPlanes,O),N!==null&&xe.render(S.state.shadowsArray,X,O);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ye=H.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let be=ye[Le];pu(be,X,O,H),V.add(be)}else pu(ye,X,O,H),V.add(ye)}),S=w.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(T,O,X=null){let V=this.compile(T,O,X);return new Promise(H=>{function ye(){if(V.forEach(function(Le){let Re=He.get(Le).currentProgram;(Re===void 0||Re.isReady())&&V.delete(Le)}),V.size===0){H(T);return}setTimeout(ye,10)}rt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vc=null;function Sp(T){vc&&vc(T)}function mu(){zi.stop()}function gu(){zi.start()}let zi=new bd;zi.setAnimationLoop(Sp),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(T){vc=T,oe.setAnimationLoop(T),T===null?zi.stop():zi.start()},oe.addEventListener("sessionstart",mu),oe.addEventListener("sessionend",gu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(T,O);let X=oe.enabled===!0&&oe.isPresenting===!0,V=C!==null&&(q===null||X)&&C.begin(E,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,O,q),S=J.get(T,w.length),S.init(O),S.state.textureUnits=Ze.getTextureUnits(),w.push(S),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ve.setFromArrayCamera(O):te.setFromProjectionMatrix(Me,Rn,O.reversedDepth),Pe=this.localClippingEnabled,de=K.init(this.clippingPlanes,Pe),M=_e.get(T,x.length),M.init(),x.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&xc(Le,O,-1/0,E.sortObjects)}xc(T,O,0,E.sortObjects),M.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(Ne,at),lt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,lt&&Ie.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),de===!0&&K.beginShadows();let H=S.state.shadowsArray;if(xe.render(H,T,O),de===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let Le=M.opaque,be=M.transmissive;if(S.setupLights(),O.isArrayCamera){let Re=O.cameras;if(be.length>0)for(let Ge=0,Ye=Re.length;Ge<Ye;Ge++){let ct=Re[Ge];xu(Le,be,T,ct)}lt&&Ie.render(T);for(let Ge=0,Ye=Re.length;Ge<Ye;Ge++){let ct=Re[Ge];vu(M,T,ct,ct.viewport)}}else be.length>0&&xu(Le,be,T,O),lt&&Ie.render(T),vu(M,T,O)}q!==null&&L===0&&(Ze.updateMultisampleRenderTarget(q),Ze.updateRenderTargetMipmap(q)),V&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,O),we.resetDefaultState(),W=-1,j=null,w.pop(),w.length>0?(S=w[w.length-1],Ze.setTextureUnits(S.state.textureUnits),de===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,N!==null&&N.renderEnd()};function xc(T,O,X,V){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Le=O.isArrayCamera?ve:te;if(!T.frustumCulled||T.intersectsFrustum(Le)){V&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let be=se.update(T),Re=T.material;Re.visible&&M.push(T,be,Re,X,ke.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=O.isArrayCamera?ve:te;if(!T.frustumCulled||T.intersectsFrustum(Le)){let be=se.update(T),Re=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ke.copy(be.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(Re)){let Ge=be.groups;for(let Ye=0,ct=Ge.length;Ye<ct;Ye++){let Ue=Ge[Ye],ot=Re[Ue.materialIndex];ot&&ot.visible&&M.push(T,be,ot,X,ke.z,Ue,O)}}else Re.visible&&M.push(T,be,Re,X,ke.z,null,O)}}}let ye=T.children;for(let Le=0,be=ye.length;Le<be;Le++)xc(ye[Le],O,X,V)}function vu(T,O,X,V){let{opaque:H,transmissive:ye,transparent:Le}=T;S.setupLightsView(X),de===!0&&K.setGlobalState(E.clippingPlanes,X),V&&me.viewport(ie.copy(V)),H.length>0&&Mo(H,O,X),ye.length>0&&Mo(ye,O,X),Le.length>0&&Mo(Le,O,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xu(T,O,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ue=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new an(1,1,{generateMipmaps:!0,type:Ue?Sn:gn,minFilter:Bn,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let ye=S.state.transmissionRenderTarget[V.id],Le=V.viewport||ie;ye.setSize(Le.z*E.transmissionResolutionScale,Le.w*E.transmissionResolutionScale);let be=E.getRenderTarget(),Re=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor($),ue=E.getClearAlpha(),ue<1&&E.setClearColor(16777215,.5),E.clear(),lt&&Ie.render(X);let Ye=E.toneMapping;E.toneMapping=$n;let ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),de===!0&&K.setGlobalState(E.clippingPlanes,V),Mo(T,X,V),Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ot=0,Ft=O.length;ot<Ft;ot++){let St=O[ot],{object:Mt,geometry:jt,material:De,group:rn}=St;if(De.side===wt&&Mt.layers.test(V.layers)){let gt=De.side;De.side=cn,De.needsUpdate=!0,_u(Mt,X,V,jt,De,rn),De.side=gt,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye))}E.setRenderTarget(be,Re,Ge),E.setClearColor($,ue),ct!==void 0&&(V.viewport=ct),E.toneMapping=Ye}function Mo(T,O,X){let V=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ye=T.length;H<ye;H++){let Le=T[H],{object:be,geometry:Re,group:Ge}=Le,Ye=Le.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),be.layers.test(X.layers)&&_u(be,O,X,Re,Ye,Ge)}}function _u(T,O,X,V,H,ye){N!==null&&H.isNodeMaterial&&N.setObject(T,H),T.onBeforeRender(E,O,X,V,H,ye),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(E,O,X,V,T,ye),H.transparent===!0&&H.side===wt&&H.forceSinglePass===!1?(H.side=cn,H.needsUpdate=!0,E.renderBufferDirect(X,O,V,H,T,ye),H.side=Ni,H.needsUpdate=!0,E.renderBufferDirect(X,O,V,H,T,ye),H.side=wt):E.renderBufferDirect(X,O,V,H,T,ye),T.onAfterRender(E,O,X,V,H,ye)}function yu(T){let O=0;for(let X of T)X.texture!==null&&O++;return O}function nr(T,O,X){O.isScene!==!0&&(O=st);let V=He.get(T),H=S.state.lights,ye=S.state.shadowsArray,Le=H.state.version,be=ee.getParameters(T,H.state,ye,O,X,S.state.lightProbeGridArray),Re=ee.getProgramCacheKey(be),Ge=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=P.get(T.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",tt),Ge=new Map,V.programs=Ge,V.programVariants=new Map);let ct=Ge.get(Re);if(ct!==void 0){if(V.currentProgram===ct&&V.lightsStateVersion===Le)return Mu(T,be),ct}else be.uniforms=ee.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,X,be),T.onBeforeCompile(be,E),ct=ee.acquireProgram(be,Re),Ge.set(Re,ct),V.uniforms=be.uniforms;let Ue=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=K.uniform),Mu(T,be),V.needsLights=Ep(T),V.lightsStateVersion=Le,V.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.sunLights.value=H.state.sun,Ue.sunLightShadows.value=H.state.sunShadow,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.sunShadowMatrix.value=H.state.sunShadowMatrix,Ue.sunShadowCascade.value=H.state.sunShadowCascade,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=yu(S.state.lightProbeGridArray),V.currentProgram=ct,V.uniformsList=null,ct}function wp(T,O,X,V,H){let ye=He.get(T),Le=ye.currentProgram.id+","+V+","+H,be=ye.programVariants.get(Le);return be===void 0?(be=nr(T,O,X),ye.programVariants.set(Le,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=H),be}function bu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Xs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Mu(T,O){let X=He.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Ap(T,O,X,V,H){O.isScene!==!0&&(O=st),Ze.resetTextureUnits();let ye=O.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,be=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ht.workingColorSpace,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=P.get(V.envMap||Le,Re),Ye=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ct=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,Ft=!!X.morphAttributes.color,St=$n;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(St=E.toneMapping);let Mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,De=He.get(V),rn=S.state.lights;if(de===!0&&(Pe===!0||T!==j)){let Et=T===j&&V.id===W;K.setState(V,T,Et)}let gt=!1,Gi=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==rn.state.version||H.isBatchedMesh&&De.batching===!1||!H.isBatchedMesh&&De.batching===!0||H.isBatchedMesh&&De.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&De.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&De.instancing===!1||!H.isInstancedMesh&&De.instancing===!0||H.isSkinnedMesh&&De.skinning===!1||!H.isSkinnedMesh&&De.skinning===!0||H.isInstancedMesh&&De.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&De.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&De.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&De.instancingMorph===!1&&H.morphTexture!==null||De.envMap!==Ge||V.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==K.numPlanes||De.numIntersection!==K.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==ct||De.morphTargets!==Ue||De.morphNormals!==ot||De.morphColors!==Ft||De.morphTargetsCount!==jt||De.numLightProbeGrids!==yu(S.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==be||De.toneMapping!==St)&&(Gi=!0):(gt=!0,De.__version=V.version);let Qt=De.currentProgram;(gt===!0||Gi===!0)&&(Qt=Gi===!0?wp(V,O,H,be,St):nr(V,O,H),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Qt,De));let So=!1,_i=!1,Vi=!1,dt=Qt.getUniforms(),Xt=De.uniforms;if(me.useProgram(Qt.program)&&(So=!0,_i=!0,Vi=!0),V.id!==W&&(W=V.id,_i=!0),So||j!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(k,"projectionMatrix",T.projectionMatrix),dt.setValue(k,"viewMatrix",T.matrixWorldInverse);let Gt=dt.map.cameraPosition;Gt!==void 0&&Gt.setValue(k,je.setFromMatrixPosition(T.matrixWorld)),bt.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,_i=!0,Vi=!0)}if(De.needsLights&&(rn.state.sunShadowMap.length>0&&dt.setValue(k,"sunShadowMap",rn.state.sunShadowMap,Ze),rn.state.directionalShadowMap.length>0&&dt.setValue(k,"directionalShadowMap",rn.state.directionalShadowMap,Ze),rn.state.spotShadowMap.length>0&&dt.setValue(k,"spotShadowMap",rn.state.spotShadowMap,Ze),rn.state.pointShadowMap.length>0&&dt.setValue(k,"pointShadowMap",rn.state.pointShadowMap,Ze)),H.isSkinnedMesh){dt.setOptional(k,H,"bindMatrix"),dt.setOptional(k,H,"bindMatrixInverse");let Et=H.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),dt.setValue(k,"boneTexture",Et.boneTexture,Ze))}H.isBatchedMesh&&(dt.setOptional(k,H,"batchingTexture"),dt.setValue(k,"batchingTexture",H._matricesTexture,Ze),dt.setOptional(k,H,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",H._indirectTexture,Ze),dt.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",H._colorsTexture,Ze));let Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&D.update(H,X,Qt),(_i||De.receiveShadow!==H.receiveShadow)&&(De.receiveShadow=H.receiveShadow,dt.setValue(k,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Xt.envMapIntensity.value=O.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Hx()),_i){if(dt.setValue(k,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&Tp(Xt,Vi),ye&&V.fog===!0&&ge.refreshFogUniforms(Xt,ye),ge.refreshMaterialUniforms(Xt,V,ce,Be,S.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){let Et=b,Gt=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(Et.textures[Gt]=Gn.texture,Et.min[Gt]=Gn.boundingBox.min,Et.max[Gt]=Gn.boundingBox.max,Et.resolution[Gt]=Gn.resolution,Et.intensity[Gt]=Gn.intensity,Gt++);for(let Gn in Et)Et[Gn].length=Gt;Xt.probesSH.value=Et.textures,Xt.probesMin.value=Et.min,Xt.probesMax.value=Et.max,Xt.probesResolution.value=Et.resolution,Xt.probesIntensity.value=Et.intensity}Xs.upload(k,bu(De),Xt,Ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xs.upload(k,bu(De),Xt,Ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(k,"center",H.center),dt.setValue(k,"modelViewMatrix",H.modelViewMatrix),dt.setValue(k,"normalMatrix",H.normalMatrix),dt.setValue(k,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Et=V.uniformsGroups;for(let Gt=0,Gn=Et.length;Gt<Gn;Gt++){let wu=Et[Gt];Ae.update(wu,Qt),Ae.bind(wu,Qt)}}return Qt}function Tp(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ep(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,O,X){let V=He.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=O,He.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let X=He.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){q=T,B=O,L=X;let V=null,H=!1,ye=!1;if(T){let be=He.get(T);if(be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),ie.copy(T.viewport),Se.copy(T.scissor),ze=T.scissorTest,me.viewport(ie),me.scissor(Se),me.setScissorTest(ze),W=-1;return}else if(be.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(be.__hasExternalTextures)Ze.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);let Ge=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?V=Ge[O][X]:V=Ge[O],H=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?V=He.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[X]:V=Ge,ie.copy(T.viewport),Se.copy(T.scissor),ze=T.scissorTest}else ie.copy(Oe).multiplyScalar(ce).round(),Se.copy(Qe).multiplyScalar(ce).round(),ze=ft;if(X!==0&&(V=I),me.bindFramebuffer(k.FRAMEBUFFER,V)&&me.drawBuffers(T,V),me.viewport(ie),me.scissor(Se),me.setScissorTest(ze),H){let be=He.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,X)}else if(ye){let be=O;for(let Re=0;Re<T.textures.length;Re++){let Ge=He.get(T.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Ge.__webglTexture,X,be)}}else if(T!==null&&X!==0){let be=He.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,X)}W=-1};function Su(T){let O=He.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=bt.textureFormatReadable(T.format),O.__typeReadable=bt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,X,V,H,ye,Le,be=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ge=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,Re);try{let Ye=T.textures[be],ct=Ye.format,Ue=Ye.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ot=Su(Ye);if(ot.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-V&&X>=0&&X<=T.height-H&&k.readPixels(O,X,V,H,he.convert(ct),he.convert(Ue),ye)}finally{me.bindFramebuffer(k.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,V,H,ye,Le,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re)if(O>=0&&O<=T.width-V&&X>=0&&X<=T.height-H){let Ge=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,Re);let Ye=T.textures[be],ct=Ye.format,Ue=Ye.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ot=Su(Ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(O,X,V,H,he.convert(ct),he.convert(Ue),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Vf(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ft),k.deleteSync(St),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,X=0){let V=Math.pow(2,-X),H=Math.floor(T.image.width*V),ye=Math.floor(T.image.height*V),Le=O!==null?O.x:0,be=O!==null?O.y:0;Ze.setTexture2D(T,0),me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Le,be,H,ye),me.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,V=null,H=0,ye=0){let Le,be,Re,Ge,Ye,ct,Ue,ot,Ft,St=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(X!==null)Le=X.max.x-X.min.x,be=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,Ye=X.min.y,ct=X.isBox3?X.min.z:0;else{let dt=Math.pow(2,-H);Le=Math.floor(T.width*dt),be=Math.floor(T.height*dt),T.isDataArrayTexture?Re=St.depth:T.isData3DTexture?Re=Math.floor(St.depth*dt):Re=1,Ge=0,Ye=0,ct=0}V!==null?(Ue=V.x,ot=V.y,Ft=V.z):(Ue=0,ot=0,Ft=0);let Mt=he.convert(O.format),jt=he.convert(O.type),De;O.isData3DTexture?(Ze.setTexture3D(O,0),De=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),De=k.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),De=k.TEXTURE_2D),me.activeTexture(k.TEXTURE0),me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let rn=me.getParameter(k.UNPACK_ROW_LENGTH),gt=me.getParameter(k.UNPACK_IMAGE_HEIGHT),Gi=me.getParameter(k.UNPACK_SKIP_PIXELS),Qt=me.getParameter(k.UNPACK_SKIP_ROWS),So=me.getParameter(k.UNPACK_SKIP_IMAGES);me.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),me.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),me.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),me.pixelStorei(k.UNPACK_SKIP_IMAGES,ct);let _i=T.isDataArrayTexture||T.isData3DTexture,Vi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let dt=He.get(T),Xt=He.get(O),Dn=He.get(dt.__renderTarget),Et=He.get(Xt.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,Dn.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Gt=0;Gt<Re;Gt++)_i&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(T).__webglTexture,H,ct+Gt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(O).__webglTexture,ye,Ft+Gt)),k.blitFramebuffer(Ge,Ye,Ge+Le,Ye+be,Ue,ot,Ue+Le,ot+be,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||He.has(T)){let dt=He.get(T),Xt=He.get(O);me.bindFramebuffer(k.READ_FRAMEBUFFER,U),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Dn=0;Dn<Re;Dn++)_i?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,H,ct+Dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,H),Vi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.__webglTexture,ye,Ft+Dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xt.__webglTexture,ye),H!==0?k.blitFramebuffer(Ge,Ye,Ge+Le,Ye+be,Ue,ot,Ue+Le,ot+be,k.COLOR_BUFFER_BIT,k.NEAREST):Vi?k.copyTexSubImage3D(De,ye,Ue,ot,Ft+Dn,Ge,Ye,Le,be):k.copyTexSubImage2D(De,ye,Ue,ot,Ge,Ye,Le,be);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Vi?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(De,ye,Ue,ot,Ft,Le,be,Re,Mt,jt,St.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(De,ye,Ue,ot,Ft,St.width,St.height,Re,Mt,St.data):k.texSubImage3D(De,ye,Ue,ot,Ft,Le,be,Re,Mt,jt,St):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Ue,ot,Le,be,Mt,jt,St.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Ue,ot,St.width,St.height,Mt,St.data):k.texSubImage2D(k.TEXTURE_2D,ye,Ue,ot,Le,be,Mt,jt,St);me.pixelStorei(k.UNPACK_ROW_LENGTH,rn),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,gt),me.pixelStorei(k.UNPACK_SKIP_PIXELS,Gi),me.pixelStorei(k.UNPACK_SKIP_ROWS,Qt),me.pixelStorei(k.UNPACK_SKIP_IMAGES,So),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(De),me.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){B=0,L=0,q=null,me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Wx=`
  in vec3 position; out vec2 v;
  void main() { v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,Xh="precision highp float; in vec2 v; out vec4 color; uniform sampler2D map; uniform vec2 texel;",Xx=`${Xh} uniform float first;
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
  }`,Ld=`${Xh} uniform float share;
  void main() {
    vec3 s = texture(map, v).rgb * 4.;
    s += (texture(map, v + vec2(texel.x, 0.)).rgb + texture(map, v - vec2(texel.x, 0.)).rgb + texture(map, v + vec2(0., texel.y)).rgb + texture(map, v - vec2(0., texel.y)).rgb) * 2.;
    s += texture(map, v + texel).rgb + texture(map, v - texel).rgb + texture(map, v + vec2(texel.x, -texel.y)).rgb + texture(map, v + vec2(-texel.x, texel.y)).rgb;
    color = vec4(s / 16. * share, 1.);
  }`,qx=`${Xh} uniform float wide, least;
  void main() {
    vec3 s = vec3(0.); float w = 0.;
    for (int n = -8; n <= 8; n += 1) { float k = exp(-abs(float(n)) * .26); vec3 c = texture(map, v + vec2(float(n) * wide * texel.x, 0.)).rgb; s += max(c - least, 0.) * k; w += k; }
    color = vec4(s / w, 1.);
  }`,Yx=`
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
  }`,Js=(i=0,e={})=>new an(4,4,{type:Sn,minFilter:Nt,magFilter:Nt,wrapS:_n,wrapT:_n,depthBuffer:!1,generateMipmaps:!1,samples:i,...e}),Qr=(i,e,t={})=>new Bs({glslVersion:$r,vertexShader:Wx,fragmentShader:i,uniforms:Object.fromEntries(Object.entries(e).map(([n,s])=>[n,{value:s}])),depthTest:!1,depthWrite:!1,blending:fi,...t}),Zs=6,Cl=class{constructor(e,{samples:t=4}={}){this.renderer=e,this.main=Js(t,{depthBuffer:!0}),this.main.depthTexture=new kn(4,4,Mn),this.down=Array.from({length:Zs},()=>Js()),this.up=Array.from({length:Zs-1},()=>Js()),this.wide=[Js(),Js()],this.scene=new Zi,this.quad=new Ve(new Yt(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.camera=new Qi(-1,1,1,-1,0,1),this.downs=Qr(Xx,{map:null,texel:new ae,first:0}),this.ups=Qr(Ld,{map:null,texel:new ae,share:1},{blending:hn,transparent:!0}),this.copy=Qr(Ld,{map:null,texel:new ae,share:1}),this.streaks=Qr(qx,{map:null,texel:new ae,wide:1,least:1}),this.look=Qr(Yx,{map:null,glow:null,streak:null,depth:null,soft:null,size:new ae,aspect:1,shock:[0,0,0,0],shock2:[0,0,0,0],lift:new F,tint:new F(1,1,1),focus:[.1,100,10,0],exposure:1,bloom:.12,streaks:.1,grain:.04,time:0,split:.004,edge:.55,black:0,white:0,heat:0,colorful:1.12,contrast:.35,warp:0}),this.width=this.height=0}get set(){return this.look.uniforms}smooth(e){e!==this.main.samples&&(this.main.samples=e,this.main.dispose())}size(e,t){if(e===this.width&&t===this.height)return;Object.assign(this,{width:e,height:t}),this.main.setSize(e,t);let[n,s]=[e,t];for(let r=0;r<Zs;r+=1)if([n,s]=[Math.max(2,Math.round(n/2)),Math.max(2,Math.round(s/2))],this.down[r].setSize(n,s),r<Zs-1&&this.up[r].setSize(n,s),r===2)for(let o of this.wide)o.setSize(n,Math.max(2,Math.round(s/1)));this.set.size.value.set(e,t)}pass(e,t,n=!0){this.quad.material=e,this.renderer.autoClear=n,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.camera),this.renderer.autoClear=!0}draw(e,t){let{renderer:n,main:s,down:r,up:o,downs:a,ups:l,copy:c,streaks:h,wide:f,look:u,set:p}=this;n.setRenderTarget(s),n.render(e,t);let d=(m,g)=>m.uniforms.texel.value.set(1/g.width,1/g.height),v=s;r.forEach((m,g)=>{a.uniforms.map.value=v.texture,a.uniforms.first.value=g===0?1:0,d(a,v),this.pass(a,m),v=m});for(let m=Zs-2;m>=0;m-=1){c.uniforms.map.value=r[m].texture,c.uniforms.share.value=[.42,.34,.3,.3,.34][m],d(c,r[m]),this.pass(c,o[m]);let g=m===Zs-2?r[m+1]:o[m+1];l.uniforms.map.value=g.texture,l.uniforms.share.value=[.62,.72,.78,.8,.8][m],d(l,g),this.pass(l,o[m],!1)}if(p.streaks.value>0){let[m,g]=f;Object.assign(h.uniforms.map,{value:r[2].texture}),Object.assign(h.uniforms.wide,{value:1.6}),Object.assign(h.uniforms.least,{value:1.6}),d(h,r[2]),this.pass(h,m),Object.assign(h.uniforms.map,{value:m.texture}),Object.assign(h.uniforms.wide,{value:7}),Object.assign(h.uniforms.least,{value:0}),this.pass(h,g)}p.map.value=s.texture,p.depth.value=s.depthTexture,p.glow.value=o[0].texture,p.soft.value=o[1].texture,p.streak.value=f[1].texture,p.focus.value[0]=t.near,p.focus.value[1]=t.far,this.pass(u,null)}async warm(e){this.size(64,36),await e();for(let t of[this.main,this.down[0],this.up[0]])this.renderer.setRenderTarget(t),this.renderer.clear(),await e();for(let t of[this.downs,this.ups,this.copy,this.streaks,this.look])this.quad.material=t,this.renderer.setRenderTarget(t===this.look?null:this.down[0]),await this.renderer.compileAsync(this.scene,this.camera),await e();this.renderer.setRenderTarget(null)}destroy(){for(let e of[this.main,...this.down,...this.up,...this.wide])e.dispose();for(let e of[this.downs,this.ups,this.copy,this.streaks,this.look])e.dispose();this.quad.geometry.dispose()}},Dd=()=>Js(0,{depthBuffer:!0,generateMipmaps:!0,minFilter:Bn});var Y=-1.78,Ul=i=>{let e=i;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},Oi=`
  float nHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(nHash(i), nHash(i + vec2(1., 0.)), f.x), mix(nHash(i + vec2(0., 1.)), nHash(i + vec2(1., 1.)), f.x), f.y); }
  float cloud(vec2 p) { return noise(p) * .5 + noise(p * 2.03 + 11.) * .27 + noise(p * 4.1 + 5.) * .15 + noise(p * 8.3) * .08; }`,Rl=class{constructor(){this.mirror=Dd(),this.camera=new qt,this.uniforms={map:{value:this.mirror.texture},matrix:{value:new vt},color:{value:new Ee("#ffb52e")},second:{value:new Ee("#3b5bff")},rings:{value:.5},gloss:{value:1},time:{value:0},wave:{value:[0,0,-9,0]},on:{value:1}};let e=new mt({uniforms:this.uniforms,vertexShader:`
        uniform mat4 matrix; varying vec4 vMirror; varying vec3 vAt;
        void main() { vec4 world = modelMatrix * vec4(position, 1.); vAt = world.xyz; vMirror = matrix * world; gl_Position = projectionMatrix * viewMatrix * world; }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 color, second; uniform float rings, gloss, time, on; uniform vec4 wave; varying vec4 vMirror; varying vec3 vAt;
        ${Oi}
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
        }`});this.mesh=new Ve(new Yt(60,60).rotateX(-Math.PI/2),e),this.mesh.position.y=Y}size(e,t){this.mirror.setSize(Math.max(64,Math.round(e)),Math.max(64,Math.round(t)))}reflect(e,t,n,s){let{mirror:r,uniforms:o}=this;if(!o.on.value)return;let a=this.camera,l=new nn(new F(0,1,0),-Y);a.position.setFromMatrixPosition(n.matrixWorld);let c=new F(0,0,-1).applyQuaternion(n.getWorldQuaternion(new dn)).add(a.position);a.position.y=2*Y-a.position.y,c.y=2*Y-c.y;let h=new F(0,1,0).applyQuaternion(n.getWorldQuaternion(new dn));a.up.set(h.x,-h.y,h.z),a.lookAt(c),a.near=n.near,a.far=n.far,a.projectionMatrix.copy(n.projectionMatrix),a.updateMatrixWorld(),o.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),l.applyMatrix4(a.matrixWorldInverse);let f=new yt(l.normal.x,l.normal.y,l.normal.z,l.constant),{elements:u}=a.projectionMatrix,p=new yt((Math.sign(f.x)+u[8])/u[0],(Math.sign(f.y)+u[9])/u[5],-1,(1+u[10])/u[14]);f.multiplyScalar(2/f.dot(p)),[u[2],u[6],u[10],u[14]]=[f.x,f.y,f.z+1,f.w],this.mesh.visible=!1;let d=s.map(v=>v.visible);for(let v of s)v.visible=!1;e.setRenderTarget(r),e.render(t,a),e.setRenderTarget(null),this.mesh.visible=!0,s.forEach((v,m)=>v.visible=d[m])}},Pl=class{constructor(){this.uniforms={color:{value:new Ee("#ffb52e")},second:{value:new Ee("#5b2bff")},power:{value:.5},time:{value:0},burst:{value:0},calm:{value:1},letters:{value:null},show:{value:0},glitch:{value:0},dots:{value:1}};let e=1.36,t=new ln(15,15,8.4,64,1,!0,Math.PI-e/2,e);this.mesh=new Ve(t,new mt({side:wt,uniforms:this.uniforms,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color, second; uniform float power, time, burst, calm, show, glitch, dots; uniform sampler2D letters; ${Oi}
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
          }`})),this.mesh.position.set(0,Y+4.7,4.2);let n=new Pt({color:"#090a0d",metalness:.7,roughness:.5});this.frame=new Ve(new ln(15.15,15.15,8.9,64,1,!0,Math.PI-e/2-.02,e+.04),n),n.side=wt,this.frame.position.copy(this.mesh.position),this.group=new ne().add(this.frame,this.mesh),this.canvas=Object.assign(document.createElement("canvas"),{width:1200,height:496}),this.texture=new Ri(this.canvas),this.texture.colorSpace=Jt,this.texture.minFilter=Nt,this.texture.generateMipmaps=!1,this.uniforms.letters.value=this.texture}};function jn(i,e,t,{rows:n=3,outline:s=!0}={}){let{canvas:r,texture:o}=i,a=r.getContext("2d");a.clearRect(0,0,r.width,r.height);let l=r.height/n;a.font=`900 ${l*1.12}px "Big Show", "Arial Black", sans-serif`,a.textBaseline="alphabetic";let c=`${e.toLocaleUpperCase()}  `,h=a.measureText(c).width;for(let f=0;f<n;f+=1){let u=l*(f+.89);for(let p=-h*(f%2?.5:.15);p<r.width;p+=h){let d=(Math.round(p/h)+f)%2===0;a.lineWidth=l*.022,a.strokeStyle=a.fillStyle=t,d||!s?a.fillText(c,p,u):a.strokeText(c,p,u)}}o.needsUpdate=!0}var Il=class{constructor(){let e=new Vt,t=[];for(let r of[-1,1])for(let o=0;o<9;o+=1)t.push([r*(6.6+o*1.05),-8.2+o*.95+o%2*.35,4.2+o%3*.9,r,o]);let n=new ln(.045,.045,1,10,1).translate(0,.5,0);this.uniforms={color:{value:new Ee("#ffb52e")},second:{value:new Ee("#5b2bff")},power:{value:1},time:{value:0},chase:{value:.3},kick:{value:0}},this.mesh=new Ei(n,new mt({uniforms:this.uniforms,vertexShader:"attribute float index; varying float vI; varying vec2 v; varying vec3 n; void main() { vI = index; v = uv; n = normalMatrix * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`
          varying float vI; varying vec2 v; varying vec3 n; uniform vec3 color, second; uniform float power, time, chase, kick;
          void main() {
            float run = pow(.5 + .5 * sin(time * 1.7 - abs(vI - 8.5) * .55 + v.y * 2.2), 3.), lit = mix(.55, run * 1.6, chase) + kick * smoothstep(kick * 1.4, kick * 1.4 - .5, v.y);
            vec3 c = mix(color, second, clamp(abs(vI - 8.5) / 9. + (v.y - .5) * .4, 0., 1.));
            gl_FragColor = vec4(mix(c, vec3(1.), .25) * lit * power * 3.2 * smoothstep(0., .02, v.y) * smoothstep(1., .98, v.y), 1.);
          }`}),t.length);let s=new Float32Array(t.length);t.forEach(([r,o,a,l,c],h)=>{e.position.set(r,Y+.05,o),e.scale.set(1,a,1),e.rotation.y=0,e.updateMatrix(),this.mesh.setMatrixAt(h,e.matrix),s[h]=l<0?8-c:9+c}),n.setAttribute("index",new pn(s,1)),this.mesh.frustumCulled=!1}},eo=(i,e,t,n)=>i.push([new F(...e),new F(...t),n]);function $x(i,e){let t=new Ei(new ln(1,1,1,6,1),e,i.length),n=new F(0,1,0),s=new vt;return i.forEach(([r,o,a],l)=>{let c=o.clone().sub(r),h=c.length();s.compose(r.clone().add(o).multiplyScalar(.5),new dn().setFromUnitVectors(n,c.normalize()),new F(a,h,a)),t.setMatrixAt(l,s)}),t.frustumCulled=!1,t}var Nd=i=>new mt({uniforms:i,transparent:!0,depthWrite:!1,blending:hn,side:wt,vertexShader:`
            uniform float reach, wide; centroid varying vec3 vN, vS; centroid varying float along; centroid varying vec3 vP;
            void main() {
              along = -position.z; vec3 p = vec3(position.xy * (.1 / max(wide * reach, .01) * (1. - along) + along) * wide * reach, -along * reach);
              if (along < .001) p.xy = normalize(position.xy + 1e-6) * 0.;
              vec4 at = modelViewMatrix * vec4(p, 1.); vP = (modelMatrix * vec4(p, 1.)).xyz;
              vN = normalize(normalMatrix * vec3(normalize(position.xy + vec2(1e-5, 2e-5)), wide)); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at;
            }`,fragmentShader:`
            uniform vec3 color; uniform float power, time, haze, seed, reach, soft1; centroid varying vec3 vN, vS, vP; centroid varying float along; ${Oi}
            void main() {
              float at = clamp(along, 0., 1.), face = abs(dot(vN / max(length(vN), 1e-3), normalize(vS))), soft = pow(max(face, 1e-3), soft1) * smoothstep(0., .35, face);
              float smoke = .45 + .9 * cloud(vec2(vP.x * .55 + vP.z * .3 + seed, vP.y * .5 - time * .22) + time * .05);
              float a = soft * (1.7 / (1. + at * reach * .42)) * smoothstep(1., .55, at) * smoke * haze; if (!(a >= 0. && a < 60.)) a = 0.;
              gl_FragColor = vec4(clamp(mix(color, vec3(1.), .22 * exp(-at * 7.)) * a * power, vec3(0.), vec3(40.)), 1.);
            }`}),Ll=class{constructor(e=14){this.group=new ne;let t=[],n=(c,h,f,u,p)=>{let d=(v,m,g)=>{let _=v/u*Math.PI*2;return[(c+g)*Math.cos(_),h+m,f+(c+g)*Math.sin(_)]};for(let v=0;v<u;v+=1){for(let[m,g]of[[0,0],[0,p],[p,p/2]])eo(t,d(v,m,g),d(v+1,m,g),.028);eo(t,d(v,0,0),d(v+.5,p,p/2),.014),eo(t,d(v+.5,p,p/2),d(v+1,0,0),.014),eo(t,d(v,0,p),d(v+.5,p,p/2),.014),eo(t,d(v+.5,p,p/2),d(v+1,0,p),.014)}};n(5.4,5.1,-2.4,36,.36),n(9.6,6.6,-1.5,48,.42),this.metal=new Pt({color:"#70757f",metalness:.9,roughness:.42}),this.group.add($x(t,this.metal)),this.heads=[];let s=new Pt({color:"#0b0c10",metalness:.5,roughness:.45}),r=new ln(.15,.12,.4,18).rotateX(-Math.PI/2),o=new mn(.42,.1,.12),a=new ln(.13,.13,.02,24).rotateX(-Math.PI/2),l=new Tr(1,1,40,1,!0).translate(0,-.5,0).rotateX(Math.PI/2);this.shared={time:{value:0},haze:{value:1}};for(let c=0;c<e;c+=1){let h=c>=e-6,f=c<e-6,u=new F;if(f){let _=c/(e-7),y=Math.PI*(1.06+.88*_);u.set(5.55*Math.cos(y),4.95,-2.4+5.55*Math.sin(y)*.96)}else{let _=c-(e-6);u.set([-8.4,-6.9,-5.6,5.6,6.9,8.4][_],Y+.2,[-5.4,-6.7,-7.6,-7.6,-6.7,-5.4][_])}let p=new ne;p.position.copy(u);let d={color:{value:new Ee("#fff")},power:{value:1},reach:{value:16},wide:{value:.06},seed:{value:c*7.7},soft1:{value:2.4},...this.shared},v=new Ve(l,Nd(d));v.frustumCulled=!1,v.renderOrder=5;let m=new Ve(a,new mt({uniforms:d,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .5) * power * 9., 1.); }"}));m.position.z=-.21;let g=new ne().add(new Ve(r,s),m,v);p.add(new Ve(o,s),g),this.group.add(p),this.heads.push({head:p,tilt:g,beam:v,uniforms:d,low:h,place:u,share:f?c/(e-7):(c-(e-6))/5})}this.spot={color:{value:new Ee("#fff1d6")},power:{value:0},reach:{value:9},wide:{value:.055},seed:{value:3},soft1:{value:4.5},...this.shared},this.follow=new Ve(l,Nd(this.spot)),this.follow.frustumCulled=!1,this.follow.renderOrder=6,this.group.add(this.follow),this.at=new F}aim(e,t,n,s){e.tilt.lookAt(this.at.set(2*e.place.x-t,2*e.place.y-n,2*e.place.z-s))}},qh=8,to=[128,192];function Zx(){let i=document.createElement("canvas");i.width=to[0]*qh,i.height=to[1];let e=i.getContext("2d"),t=Ul(5),n=[],s=(u,p)=>{e.lineWidth=p,e.lineCap=e.lineJoin="round",e.beginPath(),u.forEach(([d,v],m)=>m?e.lineTo(d,v):e.moveTo(d,v)),e.stroke()};for(let u=0;u<qh;u+=1){e.save(),e.translate(to[0]*(u+.5),0),e.fillStyle=e.strokeStyle="#fff";let p=25+t()*6;e.beginPath(),e.ellipse(0,74,13.5,17,0,0,7),e.fill(),u%3===1&&(e.beginPath(),e.ellipse(0,70,18,19,0,Math.PI,0),e.fill(),e.fillRect(-17,68,6,26),e.fillRect(11,68,6,26)),e.fillRect(-6,84,12,16),e.beginPath(),e.moveTo(-p,192),e.lineTo(-p,116),e.quadraticCurveTo(-p,98,-8,95),e.lineTo(8,95),e.quadraticCurveTo(p,98,p,116),e.lineTo(p,192),e.fill();let d=11;if(u===4)for(let v of[-1,1])s([[v*(p-5),108],[v*(p+12),76],[v*(p+4),34]],d);if(u===5&&(s([[p-5,108],[p+14,72],[p+6,30]],d),e.beginPath(),e.arc(p+6,26,8,0,7),e.fill()),u===6)for(let v of[-1,1])s([[v*(p-5),108],[v*(p+16),70],[v*9,38]],d);if(u===7){for(let v of[-1,1])s([[v*(p-5),108],[v*(p+8),72],[v*26,40]],d);e.fillRect(-42,6,84,38),n.push(u)}e.restore()}let r=e.getImageData(0,0,i.width,i.height),o=document.createElement("canvas");Object.assign(o,{width:i.width,height:i.height});let a=o.getContext("2d");a.filter="blur(3px)",a.drawImage(i,0,5);let l=a.getImageData(0,0,i.width,i.height).data;a.clearRect(0,0,o.width,o.height),a.filter="none",a.fillStyle="#fff";for(let u of n)a.fillRect(to[0]*(u+.5)-40,8,80,34);a.globalCompositeOperation="destination-out",a.font='900 41px "Big Show", "Arial Black", sans-serif',a.textAlign="center";for(let u of n)a.fillText("180",to[0]*(u+.5),39);let c=a.getImageData(0,0,i.width,i.height).data,{data:h}=r;for(let u=0;u<h.length;u+=4){let p=h[u+3];h[u+1]=Math.max(0,255-l[u+3]*1.05),h[u]=p,h[u+2]=c[u+3]}e.putImageData(r,0,0);let f=new Ri(i);return f.minFilter=Nt,f.generateMipmaps=!1,f}var Dl=class{constructor(e=2400){let t=Ul(11),n=new es,s=new Yt(.72,1.08).translate(0,.54,0);n.index=s.index;for(let f of["position","uv"])n.setAttribute(f,s.attributes[f]);let r=new Float32Array(e*4),o=new Float32Array(e*4),a=0,l=Math.round(e*.42);for(;a<l;){let f=Math.floor(Math.pow(t(),.8)*22),u=7.4+f*.62,p=(t()*2-1)*(7+f*.62);r.set([p,Y-1.05+f*.03,u+t()*.2,0],a*4),a+=1}for(;a<e;){let f=Math.floor(t()*13),u=t()<.5?-1:1,p=.5+t()*1.75,d=14.5+f*.72;r.set([u*d*Math.sin(p),Y-.6+f*.44,3-d*Math.cos(p)*1.05,1],a*4),a+=1}for(let f=0;f<e;f+=1)o.set([t(),t(),t(),t()],f*4);let c=Array.from({length:e},(f,u)=>u).sort((f,u)=>r[f*4+2]-r[u*4+2]),h=new Float32Array(e*4);c.forEach((f,u)=>h.set(r.subarray(f*4,f*4+4),u*4)),n.setAttribute("place",new pn(h,4)),n.setAttribute("kind",new pn(o,4)),n.instanceCount=e,this.uniforms={map:{value:Zx()},time:{value:0},wild:{value:0},phones:{value:.12},color:{value:new Ee("#ffb52e")},second:{value:new Ee("#5b2bff")},power:{value:.6},flash:{value:0},over:{value:0},stage:{value:new F(0,.6,-1)}},this.mesh=new Ve(n,new mt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:wt,vertexShader:`
          attribute vec4 place, kind; uniform float time, wild, over; varying vec2 v; varying vec4 vKind; varying float vFar, vFace; varying vec2 vQ; uniform vec3 stage;
          void main() {
            vKind = kind; float up = step(1. - wild * 1.05, kind.y), pose = floor(kind.x * 4.) + up * 4.; if (pose > 6.5 && (kind.w < .7 || place.w < .5)) pose = 4. + floor(kind.w * 2.99);
            float beat = time * (1.7 + kind.z * .9) + kind.w * 6.28, jump = abs(sin(beat * 1.6)) * wild * (.12 + .26 * kind.z) + sin(beat * .35) * .012;
            v = vec2((pose + uv.x) / ${qh}., uv.y); vQ = uv;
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
          }`})),this.mesh.frustumCulled=!1}},Nl=class{constructor(){this.uniforms={color:{value:new Ee("#ffb52e")},second:{value:new Ee("#5b2bff")},power:{value:.4},time:{value:0}};let e=new zt,[t,n,s,r]=[[],[],[],[]];[[-9,34,12,1.6],[-5.5,30,6,-.4],[-3.4,26,3.4,-1.1]].forEach(([o,a,l,c],h)=>{t.push(-a/2,c-l/2,o,a/2,c-l/2,o,a/2,c+l/2,o,-a/2,c+l/2,o),n.push(0,0,1,0,1,1,0,1),r.push(h,h,h,h),s.push(h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3)}),e.setAttribute("position",new ut(t,3)),e.setAttribute("uv",new ut(n,2)),e.setAttribute("depth",new ut(r,1)),e.setIndex(s),this.mesh=new Ve(e,new mt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"attribute float depth; varying vec2 v; varying float vD; void main() { v = uv; vD = depth; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; varying float vD; uniform vec3 color, second; uniform float power, time; ${Oi}
          void main() {
            float s = cloud(vec2(v.x * (6. - vD) + time * (.03 + .02 * vD) + vD * 9., v.y * 2.6 - time * .02)), edge = smoothstep(0., .22, v.x) * smoothstep(1., .78, v.x) * smoothstep(0., .4, v.y) * smoothstep(1., .45, v.y);
            gl_FragColor = vec4(mix(second, color, clamp(v.y * .9 + (s - .5), 0., 1.)) * s * s * edge * power * .16, 1.);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}};var Ks=(i,e)=>i.room??{width:e.clientWidth,height:e.clientHeight};function Fl(i,e,t=2,n=null){let s=i/e,r=n==="table"||n==="card"&&t>3?.72:1.12;if(s>=r){let p=e<330,d=p?3.1:e<520?3.4:3.72,v=d*s,m=p?2.86:3.5,g=n==="card"?1.15:n==="table"?e<316?1.05:.56+t*.12:0,_=Math.min(.46,Math.max(n==="table"&&e<316?.35:.3,.94-g*.86/s)),y=Math.min(1,v*_/m),b=p?.08:.17,M=-v/2+b+m*y/2,S=M+m*y/2+(p?.08:.2),x=v/2-b*1.3,[w,C]=[d/2-b,-d/2+(p?.08:.36)];return{high:d,tall:!1,blocks:n==="table"&&(w-C)/d*e<316?2:1,board:{x:M,y:p?0:.08,scale:y},panel:{x:(S+x)/2,y:(w+C)/2,w:x-S,h:w-C,z:-.3,turn:-.045}}}let o=3.62,a=o/s,l=(t>4?.36:t>2?.42:.48)*(n==="table"?.8:1),c=t>4?3.1:t>2?2.8:2.45,h=Math.min(s>.62?Math.max(l,1-(c+.16)/a):l,3.35/a),f=Math.min(1,a*h/3.3),u=a/2-a*h;return{high:a,tall:!0,blocks:n==="table"&&(u+a/2-.18)/a*e<316?2:1,board:{x:0,y:a/2-a*h/2,scale:f},panel:{x:0,y:(u-a/2+.08)/2+.04,w:o-.24,h:u+a/2-.18,z:-.2,turn:0}}}var Qn=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],xt={bull:6.35/170,outer:15.9/170,treble:[99/170,107/170],double:[162/170,1],edge:225/170};function js(i){if(!i||i==="BULL")return[0,0];if(i==="25")return[0,.065];if(i==="MISS")return[.86,-.86];let e=Qn.indexOf(Number(i.slice(1)))*Math.PI/10,t={D:.976,T:.606,S:.79}[i[0]];return[t*Math.sin(e),t*Math.cos(e)]}var no=(i,e)=>i.x===null||i.x===void 0?js(i.bed).map((t,n)=>t+((e*37+n*17)%9-4)*.004):[i.x,i.y];function Ud(i,e,t){let n=Math.hypot(e,t),s=i.filter(r=>r!=="MISS"&&r!=="25").map(r=>{if(r==="BULL")return Math.max(0,n-xt.bull);let o=Qn.indexOf(Number(r.slice(1)))*Math.PI/10,a=Math.abs((Math.atan2(e,t)-o+Math.PI*3)%(Math.PI*2)-Math.PI),l=a>Math.PI/20?n*Math.sin(Math.min(Math.PI/2,a-Math.PI/20)):0,[c,h]={D:xt.double,T:xt.treble,S:[xt.outer,xt.double[0]]}[r[0]];return Math.hypot(l,Math.max(0,c-n,n-h))});return s.length?Math.min(...s)*170:null}var Ol=({board:i,room:e})=>["stopped","problem","offline","calibrating"].includes(i?.status)&&!i.byHand&&!e?.keypad;function as(i){let{game:e,match:t}=i;if(Ol(i))return null;let n=t?.stakes?.decides??t?.stakes??null;if(!n)return null;let s=(t.stakesBeds??t.stakes.beds??[]).filter(r=>r!=="MISS");return{decides:n,beds:s.length?s:e.aim??[]}}var kl=i=>Ol(i)?[]:as(i)?.beds??i.game.aim??[];var Bl=Math.PI/10,io=120,Jx=`
  varying vec2 vFace; uniform sampler2D uBeds; uniform float uDark, uTime;
  float fHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float fNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fHash(i), fHash(i + vec2(1., 0.)), f.x), mix(fHash(i + vec2(0., 1.)), fHash(i + vec2(1., 1.)), f.x), f.y); }
  const float WIRE = .0046;
  // How far the nearest wire is, and in which direction it lies.
  vec3 wire(vec2 p) {
    float r = length(p); vec2 out1 = p / max(r, 1e-4); float d = 9.; vec2 way = out1;
    float list[6]; list[0] = ${xt.bull}; list[1] = ${xt.outer}; list[2] = ${xt.treble[0]}; list[3] = ${xt.treble[1]}; list[4] = ${xt.double[0]}; list[5] = 1.;
    for (int n = 0; n < 6; n += 1) { float e = r - list[n]; if (abs(e) < abs(d)) { d = e; way = out1; } }
    if (r > ${xt.outer} && r < 1.02) { float a = atan(p.x, p.y) / ${Bl} , e = fract(a) - .5; float side = sin(e * ${Bl}) * r; if (abs(side) < abs(d)) { d = side; way = vec2(out1.y, -out1.x); } }
    return vec3(d, way);
  }`,Kx=`
  float fR = length(vFace), fA = atan(vFace.x, vFace.y) / ${Bl};
  int fBed = int(mod(floor(fA + .5) + 20., 20.)); bool fOdd = (fBed & 1) == 1;
  float fPix = max(fwidth(vFace.x), fwidth(vFace.y));
  vec3 fFace = fOdd ? vec3(.78, .66, .46) : vec3(.0065, .0065, .0075); int fRing = 0; float fPart = 0.;
  if (fR > ${xt.double[0]}) { fFace = fOdd ? vec3(.0, .235, .085) : vec3(.56, .012, .03); fRing = 3; }
  else if (fR > ${xt.treble[1]}) fRing = 2;
  else if (fR > ${xt.treble[0]}) { fFace = fOdd ? vec3(.0, .235, .085) : vec3(.56, .012, .03); fRing = 1; }
  if (fR < ${xt.outer}) { fFace = vec3(.0, .235, .085); fRing = 4; fBed = 0; }
  if (fR < ${xt.bull}) { fFace = vec3(.56, .012, .03); fRing = 4; fBed = 1; }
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
  diffuseColor.rgb = mix(fFace, vec3(.72, .74, .78) * mix(max(uDark, .3), 1., .5), fIs);`,zl=class{constructor(e){let t=this.group=new ne;this.beds=new ci(new Float32Array(400),20,5,un,Kt),this.beds.minFilter=this.beds.magFilter=Rt;let n=this.shared={uBeds:{value:this.beds},uDark:{value:1},uTime:{value:0}},s=new Pt({roughness:.86,metalness:0});s.onBeforeCompile=m=>{Object.assign(m.uniforms,n),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFace = position.xy;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
${Jx}`).replace("#include <map_fragment>",Kx).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(fOut ? .5 : .9, .24, fIs);").replace("#include <metalnessmap_fragment>","float metalnessFactor = fIs;").replace("#include <normal_fragment_maps>",`vec2 fTilt = fWire.yz * clamp(fWire.x / WIRE, -1., 1.) * fIs * .8 + (vec2(fNoise(vFace * 300.), fNoise(vFace * 300. + 40.)) - .5) * .8 * fNear * (1. - fIs) * (fOut ? .25 : 1.);
           normal = normalize(normal + (viewMatrix * modelMatrixOut * vec4(fTilt, 0., 0.)).xyz);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fHot.rgb * fLit * (1. - fIs * .7) * (.75 + .25 * fine);"),m.fragmentShader=m.fragmentShader.replace("varying vec2 vFace;","varying vec2 vFace; uniform mat4 modelMatrixOut;"),m.uniforms.modelMatrixOut={value:o.matrixWorld}};let r=new ln(xt.edge,xt.edge,.001,128,1).rotateX(Math.PI/2),o=new Ve(r,s);o.receiveShadow=!0,t.add(o);let a=new Pt({color:"#0a0b0e",roughness:.55,metalness:.1}),l=new Ve(new ui([[1.3,.001],[1.335,.004],[1.35,-.02],[1.35,-.2],[1.3,-.23]].map(([m,g])=>new ae(m,g)),128).rotateX(Math.PI/2),a);l.receiveShadow=!0,t.add(l);let c=new Pt({color:"#eef1f6",metalness:.55,roughness:.3,emissive:"#ffffff",emissiveIntensity:.16});this.metal=c,Qn.forEach((m,g)=>{let _=String(m),{signs:y,width:b}=e.line(_,.02),M=new ne;for(let{sign:w,x:C}of y){let E=new Ve(e.body(w,{deep:.1,edge:.018,steps:2}),c);E.position.set(C-b/2,-.5,0),E.castShadow=!0,M.add(E)}let S=g*Bl,x=Math.cos(S)<-.2;M.scale.setScalar(.155),M.position.set(1.165*Math.sin(S),1.165*Math.cos(S),.018),M.rotation.z=x?Math.PI-S:-S,t.add(M)});let h=new Ve(new ui([[0,-.34],[1.7,-.34],[1.74,-.31],[1.74,-.26],[1.7,-.235],[1.42,-.235],[1.34,-.2]].reverse().map(([m,g])=>new ae(m,g)),96).rotateX(Math.PI/2),new Pt({color:"#15171d",metalness:.85,roughness:.38,side:wt}));t.add(h),this.light=new mt({uniforms:{color:{value:new Ee("#ffb52e")},power:{value:5}},vertexShader:"varying vec3 n; void main() { n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 n; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .35) * power * (.35 + .65 * max(normalize(n).z, 0.)), 1.); }"});let f=new Ve(new ji(1.415,.017,10,160),this.light);f.position.z=-.17,t.add(f),this.crown=new mt({uniforms:{color:{value:new Ee("#ffb52e")},power:{value:1},time:{value:0},hit:{value:[0,9,0,0]},fill:{value:.25}},vertexShader:`
        attribute float index; varying float lit; varying float along; uniform float time, fill; uniform vec4 hit;
        void main() {
          float a = index / ${io}. * 6.2831853; along = position.y;
          float idle = .5 + .5 * sin(a * 3. + time * 1.3) * sin(a * 5. - time * .8);
          float d = abs(mod(a - hit.x + 3.14159265, 6.2831853) - 3.14159265), wave = exp(-pow((d - hit.y * 5.) * 2.2, 2.)) * exp(-hit.y * 1.4) * hit.z;
          lit = clamp(fill * (.35 + .65 * idle) + wave * 1.3 + hit.w, 0., 1.4);
          vec3 p = position; p.y = 1.475 + position.y * (.035 + .2 * lit);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.);
        }`,fragmentShader:"varying float lit, along; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), clamp(lit - .7, 0., .6)) * power * (.1 + lit * 3.4) , 1.); }"});let u=new mn(.02,1,.012).translate(0,.5,0),p=new Ei(u,this.crown,io),d=new Vt,v=new Float32Array(io);for(let m=0;m<io;m+=1)v[m]=m,d.rotation.z=-m/io*Math.PI*2,d.position.z=-.225,d.updateMatrix(),p.setMatrixAt(m,d.matrix);u.setAttribute("index",new pn(v,1)),p.frustumCulled=!1,t.add(p),this.front=o,this.mark=new Ve(new Yt(1.5,1.5),new mt({uniforms:{color:{value:new Ee("#ffb52e")},power:{value:1},time:{value:0}},transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color; uniform float power, time;
          void main() {
            float r = length(v), w = fwidth(r), a = atan(v.y, v.x), c = 0.;
            float t = fract(time / 1.1), near = mix(.62, .15, 1. - pow(1. - t, 3.));
            c += (1. - smoothstep(.006, .006 + w * 1.5, abs(r - near))) * smoothstep(0., .25, t) * (1. - smoothstep(.75, 1., t)) * 2.;
            float cuts = step(.12, abs(fract(a / 1.5707963 + time * .06) - .5)); c += (1. - smoothstep(.009, .009 + w * 1.5, abs(r - .15))) * cuts * 3.;
            c += exp(-r * 9.) * .5 * (.6 + .4 * sin(time * 5.7));
            gl_FragColor = vec4(mix(color, vec3(1.), .4) * c * power, 1.);
          }`})),this.mark.visible=!1,this.mark.renderOrder=3,t.add(this.mark)}glow(e){let{data:t}=this.beds.image;t.fill(0);for(let[n,s]of Object.entries(e)){let r=n==="BULL"?81:n==="25"?80:n==="MISS"?-1:Qn.indexOf(Number(n.slice(1)))+20*{S:2,D:3,T:1}[n[0]];r<0||(t.set(s,r*4),n[0]==="S"&&t.set(s,(r-40)*4))}this.beds.needsUpdate=!0}},Yh=(i,e=28)=>new ui(i.map(([t,n])=>new ae(t,n)),e).rotateX(Math.PI/2),so=null;function jx(){if(so)return so;let i=new hi;i.moveTo(.004,.63),i.bezierCurveTo(.03,.63,.05,.645,.085,.69),i.bezierCurveTo(.125,.74,.137,.78,.135,.83),i.bezierCurveTo(.133,.88,.12,.905,.095,.905),i.bezierCurveTo(.06,.905,.03,.885,.004,.865);let e=new Ur(i,10).rotateX(Math.PI/2);return so={point:Yh([[0,0],[.0045,.02],[.0068,.05],[.0068,.2]]),barrel:Yh([[.0068,.19],[.0125,.196],[.0185,.22],[.0205,.25],[.0215,.33],[.0205,.41],[.0165,.455],[.0125,.468],[.0085,.47]]),shaft:Yh([[.0085,.468],[.0115,.476],[.0095,.5],[.0085,.64],[.011,.65],[.0085,.7],[.004,.86],[0,.87]]),flight:e,steel:new Pt({color:"#dfe4ea",metalness:1,roughness:.18}),tungsten:new Pt({color:"#9aa0ab",metalness:1,roughness:.3})},so.tungsten.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAlong = position.z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vAlong;`).replace("#include <color_fragment>","float cut = smoothstep(.235, .25, vAlong) * (1. - smoothstep(.41, .425, vAlong)), ring = .5 + .5 * cos(vAlong * 640.); diffuseColor.rgb *= 1. - .62 * cut * ring;").replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + .2 * cut;")},so}var Gl=class{constructor(e){let{point:t,barrel:n,shaft:s,flight:r,steel:o,tungsten:a}=jx(),l=this.group=new ne,c=this.body=new ne;l.add(c),this.color=new Ee(e),this.paint=new Pt({color:e,roughness:.42,metalness:.1,emissive:e,emissiveIntensity:.2,side:wt}),this.paint.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWing;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWing = position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWing;`).replace("#include <color_fragment>","float far = vWing.x, at = vWing.z - far * .55; float stripe = smoothstep(.748, .752, at) * (1. - smoothstep(.772, .776, at)); diffuseColor.rgb = mix(diffuseColor.rgb * (.55 + 3.2 * far), vec3(.9), stripe * .85);")};let h=new Pt({color:"#101116",roughness:.4});c.add(new Ve(t,o),new Ve(n,a),new Ve(s,h));for(let u=0;u<4;u+=1){let p=new Ve(r,this.paint);p.rotation.z=u*Math.PI/2+Math.PI/4,c.add(p)}for(let u of c.children)u.castShadow=!0,u.receiveShadow=!0;this.trail=new Ve(new Yt(1,1).translate(0,.5,0),new mt({uniforms:{color:{value:this.color},power:{value:0}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; void main() { float a = pow(clamp(1. - v.y, 0., 1.), 2.2) * pow(clamp(1. - abs(v.x * 2. - 1.), 0., 1.), 1.6); gl_FragColor = vec4(mix(color, vec3(1.), .35 * a) * a * power, 1.); }",blending:hn,depthWrite:!1,transparent:!0,side:wt})),this.trail.rotation.x=Math.PI/2,this.trail.position.z=.7,this.trail.scale.set(.2,3.2,1);let f=this.trail.clone();f.rotation.set(Math.PI/2,Math.PI/2,0),this.trails=[this.trail,f],c.add(...this.trails)}tint(e){this.color.set(e),this.paint.color.set(e),this.paint.emissive.set(e)}fly({x:e,y:t,z:n=0,part:s=1,after:r=9,from:o=[e*.25+.4,t*.25-1.1,9],lean:a=.15,side:l=0,deep:c=.055}){let h=Math.min(1,s),f=Math.sin(h*Math.PI)*.05*(o[2]-n);this.group.position.set(o[0]+(e-o[0])*h,o[1]+(t-o[1])*h+f,o[2]+(n-c-o[2])*h);let u=h<1?0:Math.exp(-r*6.5)*Math.sin(r*62)*.13,p=-Math.atan2(t-o[1]+Math.cos(h*Math.PI)*.05*Math.PI*(o[2]-n),o[2]-n),d=h<1?0:Math.min(1,r*9);this.group.rotation.set(p*(1-d)-a*d+u,l*d+Math.atan2(o[0]-e,o[2]-n)*(1-d),0,"YXZ"),this.body.rotation.z=h*7;let v=h<1?1.6*Math.min(1,h*3):Math.max(0,1.6-r*9);for(let m of this.trails)m.visible=v>0,m.material.uniforms.power.value=v}};var $h={value:5e-4};function Xl(i,e,t,n=1){let s=new es,r=new Yt(e,t,1,n);s.index=r.index;for(let o of["position","uv"])s.setAttribute(o,r.attributes[o]);return s.instanceCount=i,s}var ro=(i,e,t)=>{let n=Ul(t);return new pn(Float32Array.from({length:i*e},n),e)},oo=class{constructor(e=1600){let t=Xl(e,.075,.115);t.setAttribute("a",ro(e,4,3)),t.setAttribute("b",ro(e,4,4)),this.count=e,this.uniforms={time:{value:-1},power:{value:1},mode:{value:0},colors:{value:[new Ee("#ffb52e"),new Ee("#ffffff"),new Ee("#4b2bff"),new Ee("#ff3d81")]},light:{value:1},spread:{value:1}},this.mesh=new Ve(t,new mt({uniforms:this.uniforms,side:wt,vertexShader:`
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
          }`,fragmentShader:"uniform float light, power; varying vec3 vC; varying float vFlash; void main() { gl_FragColor = vec4(vC * vFlash * light * power, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}at(e){this.uniforms.time.value=e,this.mesh.visible=e>=0}},ao=class{constructor(e=900,t=8){let n=Xl(e,1,1);n.setAttribute("a",ro(e,4,t)),n.setAttribute("b",ro(e,4,t+1)),this.uniforms={time:{value:-1},from:{value:new F},way:{value:new F(0,1,0)},fast:{value:6},wide:{value:1},fall:{value:5.5},life:{value:1.1},fountain:{value:0},long:{value:3},places:{value:[0,0,0,0,0,0].map(()=>new F)},jets:{value:1},power:{value:1},heat:{value:new Ee("#ffb347")},size:{value:1},pixel:$h},this.mesh=new Ve(n,new mt({uniforms:{...this.uniforms},transparent:!0,depthWrite:!1,blending:hn,side:wt,vertexShader:`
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
          void main() { float a = (1. - vAcross * vAcross) * smoothstep(0., .5, vAlong) * smoothstep(1., .92, vAlong) * (1. - vAge * vAge); vec3 c = mix(vec3(1., .93, .8), heat, smoothstep(0., .45, vAge)); c = mix(c, heat * vec3(1., .35, .18), smoothstep(.5, 1., vAge)); gl_FragColor = vec4(c * a * vThin * power * (5. + 26. * vHot * vHot * (1. - vAge)), 1.); }`})),this.mesh.material.uniforms.long1=this.uniforms.long,this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}burst(e,t,n,{fast:s=6,wide:r=1,fall:o=5.5,life:a=1.1,way:l=[0,.2,1],heat:c="#ffb347",power:h=1,size:f=1}={}){let u=this.uniforms;return u.fountain.value=0,u.from.value.set(e,t,n),u.way.value.set(...l),Object.assign(u.fast,{value:s}),Object.assign(u.wide,{value:r}),Object.assign(u.fall,{value:o}),Object.assign(u.life,{value:a}),Object.assign(u.power,{value:h}),Object.assign(u.size,{value:f}),u.heat.value.set(c),this}fountain(e,{fast:t=9,long:n=3,heat:s="#ffd9a0",power:r=1,wide:o=.16,fall:a=5,life:l=1.25}={}){let c=this.uniforms;c.fountain.value=1,e.forEach((h,f)=>c.places.value[f].set(...h)),c.jets.value=e.length,c.way.value.set(0,1,0);for(let[h,f]of Object.entries({fast:t,long:n,power:r,wide:o,fall:a,life:l,size:.9}))c[h].value=f;return c.heat.value.set(s),this}at(e){this.uniforms.time.value=e,this.mesh.visible=e>=0}},Vl=class{constructor(e=6){let t=Xl(e,1,1);t.setAttribute("place",new pn(new Float32Array(e*4),4)),this.count=e,this.uniforms={time:{value:-1},power:{value:1},tall:{value:4.2},cold:{value:0},color:{value:new Ee("#ff7a18")}},this.mesh=new Ve(t,new mt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,side:wt,vertexShader:`
          attribute vec4 place; uniform float time, tall; varying vec2 v; varying float vT, vSeed;
          void main() {
            v = uv; vT = time - place.w; vSeed = place.x * 3.7 + place.z; vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
            vec3 p = place.xyz + right * position.x * tall * .62 + vec3(0., (position.y + .5) * tall * 1.15, 0.); gl_Position = vT < 0. || vT > 1.5 ? vec4(9., 9., 9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.);
          }`,fragmentShader:`
          uniform float power, cold; uniform vec3 color; varying vec2 v; varying float vT, vSeed; ${Oi}
          void main() {
            float rise = 1. - exp(-vT * 7.), out1 = smoothstep(.45, 1.35, vT); vec2 p = vec2((v.x - .5) * 2., v.y);
            float curl = cloud(vec2(p.x * 2.2 + vSeed, p.y * 2.6 - vT * 5.5)), fine = cloud(vec2(p.x * 6. - vSeed, p.y * 6. - vT * 9.));
            p.x += (curl - .5) * .75 * p.y; float wide = .11 + .42 * smoothstep(0., .9, p.y) * rise;
            float body = 1. - abs(p.x) / wide; body += (fine - .55) * 1.5 * (.25 + p.y); float top = rise * 1.02 + (curl - .5) * .5;
            float d = smoothstep(.0, .75, body) * smoothstep(top, top - .35, p.y) * smoothstep(0., .03, p.y); d *= 1. - smoothstep(.0, 1., out1 * 1.5 + (fine - .5) * .8 - (1. - p.y) * .2);
            vec3 c = mix(vec3(1., .09, .01), color, smoothstep(.1, .5, d)); c = mix(c, vec3(1., .78, .4), smoothstep(.45, 1., d)); c = mix(c, vec3(.75, .88, 1.) * .4, cold);
            gl_FragColor = vec4(c * d * d * power * mix(9., 2.2, cold), 1.);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}set(e){let{place:t}=this.mesh.geometry.attributes;for(let n=0;n<this.count;n+=1)t.setXYZW(n,e[n]?.[0]??0,Y,e[n]?.[1]??0,e[n]?.[2]??99);return t.needsUpdate=!0,this}at(e){this.uniforms.time.value=e,this.mesh.visible=e>=0}},Hl=class{constructor(){this.uniforms={color:{value:new Ee("#ffb52e")},power:{value:0},time:{value:0},open:{value:1},count:{value:14}},this.mesh=new Ve(new Yt(1,1),new mt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
          varying vec2 v; uniform vec3 color; uniform float power, time, open, count; ${Oi}
          void main() {
            float r = length(v), a = atan(v.y, v.x), s = 0.;
            s += pow(.5 + .5 * sin(a * count + time * .5), 3.) * (.8 + .2 * noise(vec2(a * 3., time * .4))); s += pow(.5 + .5 * sin(a * (count - 5.) - time * .33 + 1.), 5.) * .6;
            float fall = smoothstep(1., .1, r / max(open, .01)); gl_FragColor = vec4(mix(color, vec3(1.), .5 * exp(-r * 5.)) * (s * fall * fall + exp(-r * 6. / max(open, .01)) * 1.4) * power, 1.);
          }`})),this.mesh.renderOrder=2,this.mesh.visible=!1}set(e,t,n,s,r,o=1){this.mesh.visible=r>.003,this.mesh.position.set(e,t,n),this.mesh.scale.setScalar(s),this.uniforms.power.value=r,this.uniforms.open.value=o}},Wl=class{constructor(e=46){let t=Xl(e,1,1);t.setAttribute("a",ro(e,4,21)),this.uniforms={time:{value:-1},from:{value:new F},wide:{value:3},reach:{value:3.4},color:{value:new Ee("#ffb52e")},second:{value:new Ee("#4b2bff")},power:{value:1}},this.mesh=new Ve(t,new mt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:wt,vertexShader:`
          attribute vec4 a; uniform float time, wide, reach; uniform vec3 from; varying vec2 v; varying float vAge, vSeed;
          void main() {
            v = uv; float t = max(time, 0.) - a.w * .08; vAge = t / (1.5 + a.z); vSeed = a.x * 40.; float k = 1. - exp(-t * 3.2), side = a.x * 2. - 1.;
            vec3 p = from + vec3(side * wide + side * k * reach, .12 + k * (.15 + a.z * .5) + t * .1, (a.y - .35) * k * reach); float size = .5 + k * (1.3 + a.w) + t * .25;
            vec4 at = viewMatrix * vec4(p, 1.); at.xy += position.xy * size * vec2(1.3, 1.); gl_Position = t < 0. || vAge > 1. ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,fragmentShader:`
          uniform vec3 color, second; uniform float power; varying vec2 v; varying float vAge, vSeed; ${Oi}
          void main() { vec2 p = v - .5; float n = cloud(p * 3. + vSeed), a = smoothstep(.5, .05, length(p) + (n - .5) * .45) * pow(1. - vAge, 1.6) * smoothstep(0., .06, vAge); gl_FragColor = vec4(mix(second, color, clamp(v.y + n - .5, 0., 1.)) * (.18 + n * .5) * power, a * .42); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}at(e){this.uniforms.time.value=e,this.mesh.visible=e>=0&&e<2.6}};var lo=i=>i.reduce((e,[t,n],s)=>{let[r,o]=i[(s+1)%i.length];return e+t*o-r*n},0)/2,Qx=([i,e],t)=>t.reduce((n,[s,r],o)=>{let[a,l]=t[(o+1)%t.length];return r>e!=l>e&&i<(a-s)*(e-r)/(l-r)+s?!n:n},!1);function e_(i){let e=new DataView(i),t=h=>e.getUint16(h),n=h=>e.getInt16(h),s={};for(let h=0,f=12;h<t(4);h+=1,f+=16){let u=String.fromCharCode(...new Uint8Array(i,f,4));s[u]=e.getUint32(f+8)}let r=new Map,o=s.cmap+e.getUint32(s.cmap+8),a=t(o+6)/2;for(let h=0;h<a;h+=1){let f=t(o+14+h*2),u=t(o+16+(a+h)*2),p=n(o+16+(a*2+h)*2);for(let d=u;d<=f&&d<65535;d+=1)r.set(d,d+p&65535)}let l=new Map;for(let h=0,f=s.kern+18;h<t(s.kern+10);h+=1,f+=6)l.set(t(f)*65536+t(f+2),n(f+4));return{glyph:h=>r.get(h.codePointAt(0)),width:h=>t(s.hmtx+h*4)/1e3,kern:(h,f)=>(l.get(h*65536+f)??0)/1e3,loops:h=>{let f=e.getUint32(s.loca+h*4);if(f===e.getUint32(s.loca+h*4+4))return[];let u=s.glyf+f,p=n(u);u+=10;let d=Array.from({length:p},(M,S)=>t(u+S*2));u+=p*2,u+=2+t(u);let v=d.at(-1)+1,m=[];for(;m.length<v;){let M=e.getUint8(u++);if(m.push(M),M&8)for(let S=e.getUint8(u++);S>0;S-=1)m.push(M)}let g=(M,S)=>{let x=0;return m.map(w=>(w&M?x+=(w&S?1:-1)*e.getUint8(u++):w&S||(x+=n(u),u+=2),x))},_=g(2,16),y=g(4,32),b=0;return d.map(M=>{let S=[];for(let x=b;x<=M;x+=1)S.push([_[x]/1e3,y[x]/1e3]);return b=M+1,S})}}}var t_=160,mi=null;function n_(i){mi??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});let e=`900 ${t_}px "Arial Black", "Segoe UI Black", "Roboto Black", "Noto Sans CJK JP", system-ui, sans-serif`;mi.font=e;let t=mi.measureText(i).width;mi.canvas.width=Math.ceil(t)+48,mi.canvas.height=256,mi.font=e,mi.fillText(i,24,184);let{width:n,height:s,data:r}=mi.getImageData(0,0,mi.canvas.width,256),o=(d,v)=>r[(v*n+d)*4+3]/255-.5,a=new Map,l=([d,v])=>`${d.toFixed(2)},${v.toFixed(2)}`,c=(d,v)=>Math.abs(d-v)<1e-9?.5:d/(d-v);for(let d=0;d<s-1;d+=1)for(let v=0;v<n-1;v+=1){let[m,g,_,y]=[o(v,d),o(v+1,d),o(v+1,d+1),o(v,d+1)],b=(m>0)+(g>0)*2+(_>0)*4+(y>0)*8;if(b===0||b===15)continue;let M=[v+c(m,g),d],S=[v+1,d+c(g,_)],x=[v+c(y,_),d+1],w=[v,d+c(m,y)],C=[[],[w,M],[M,S],[w,S],[S,x],[w,M,S,x],[M,x],[w,x],[x,w],[x,M],[M,S,x,w],[x,S],[S,w],[S,M],[M,w]][b];for(let E=0;E<C.length;E+=2)a.set(l(C[E]),C[E+1])}let h=[];for(;a.size;){let[d]=a.keys(),v=[];for(;a.has(d);){let m=a.get(d);a.delete(d),v.push(m),d=l(m)}v.length>8&&h.push(i_([...v,v[0]]).slice(0,-1))}let f=.7/116,u=h.filter(d=>d.length>2).map(d=>d.map(([v,m])=>[(v-24)*f,(184-m)*f])),p=[...u].sort((d,v)=>Math.abs(lo(v))-Math.abs(lo(d)))[0];return{loops:p&&lo(p)>0?u.map(d=>[...d].reverse()):u,width:t*f}}function i_(i,e=.4){if(i.length<3)return i;let t=i.reduce((s,r,o)=>Math.hypot(r[0]-i[0][0],r[1]-i[0][1])>s[0]?[Math.hypot(r[0]-i[0][0],r[1]-i[0][1]),o]:s,[0,0])[1],n=(s,r)=>{let[o,a]=i[s],[l,c]=i[r],h=Math.hypot(l-o,c-a)||1,[f,u]=[e,0];for(let p=s+1;p<r;p+=1){let d=Math.abs((l-o)*(a-i[p][1])-(o-i[p][0])*(c-a))/h;d>f&&([f,u]=[d,p])}return u?[...n(s,u).slice(0,-1),...n(u,r)]:[i[s],i[r]]};return[...n(0,t).slice(0,-1),...n(t,i.length-1)]}function s_(i,{deep:e=.2,edge:t=.022,steps:n=4,flat:s=!1}={}){let[r,o]=[[],[]],a=[[],[]],l=(d,v,m,g,_,y)=>(r.push(d,v,m),o.push(g,_,y),r.length/3-1),c=e/2,h=[];for(let d of i){let v=d.length,g=d.map(([b,M],S)=>{let[x,w]=d[(S+1)%v],C=Math.hypot(x-b,w-M)||1;return[(x-b)/C,(w-M)/C]}).map(([b,M])=>[-M,b]),_=d.map((b,M)=>{let[S,x]=[g[(M+v-1)%v],g[M]],[w,C]=[S[0]+x[0],S[1]+x[1]],E=Math.hypot(w,C)||1,R=S[0]*x[0]+S[1]*x[1],N=Math.min(2.2,1/Math.max(.3,Math.sqrt((1+R)/2))),I=[w/E,C/E];return{move:[I[0]*N,I[1]*N],soft:R>.72,middle:I,a:S,b:x}}),y=[[0,-c,0,1,0]];for(let b=0;b<=n;b+=1){let M=b/n*(Math.PI/2);y.push([t*(1-Math.cos(M)),c-t+t*Math.sin(M),1,Math.cos(M),Math.sin(M)])}if(h.push(d.map(([b,M],S)=>[b-_[S].move[0]*t,M-_[S].move[1]*t])),!s)for(let b=0;b<v;b+=1){let M=(b+1)%v,[S,x]=[_[b],_[M]],w=S.soft?S.middle:S.b,C=x.soft?x.middle:x.a,E=null;for(let[R,N,I,U,z]of y){let B=l(d[b][0]-S.move[0]*R,d[b][1]-S.move[1]*R,N,w[0]*U,w[1]*U,z),L=l(d[M][0]-x.move[0]*R,d[M][1]-x.move[1]*R,N,C[0]*U,C[1]*U,z);E&&a[I===1&&N>c-t+1e-6?0:1].push(E[0],B,E[1],B,L,E[1]),E=[B,L]}}}let f=h.filter(d=>lo(d)<0),u=h.filter(d=>lo(d)>=0);for(let d of f){let v=u.filter(M=>Qx(M[0],d)),m=[[...d].reverse(),...v.map(M=>[...M].reverse())],g=Pn.triangulateShape(m[0].map(([M,S])=>new ae(M,S)),m.slice(1).map(M=>M.map(([S,x])=>new ae(S,x)))),_=m.flat(),y=_.map(([M,S])=>l(M,S,c,0,0,1));for(let[M,S,x]of g)a[0].push(y[M],y[S],y[x]);if(s)continue;let b=_.map(([M,S])=>l(M,S,-c,0,0,-1));for(let[M,S,x]of g)a[1].push(b[M],b[x],b[S])}let p=new zt;return p.setAttribute("position",new fn(new Float32Array(r),3)),p.setAttribute("normal",new fn(new Float32Array(o),3)),p.setIndex([...a[0],...a[1]]),p.addGroup(0,a[0].length,0),a[1].length&&p.addGroup(a[0].length,a[1].length,1),p.computeBoundingSphere(),p}var ql=class{constructor(e){this.font=e_(e),this.made=new Map,this.others=new Map}outline(e){let t=this.font.glyph(e);return t!==void 0?{loops:this.font.loops(t),width:this.font.width(t),glyph:t}:(this.others.has(e)||this.others.set(e,n_(e)),this.others.get(e))}body(e,t={}){let n=`${e}|${JSON.stringify(t)}`;if(!this.made.has(n)){let{loops:s}=this.outline(e),r=s.map(o=>o.map(([a,l])=>[a/.7,l/.7]));this.made.set(n,r.length?s_(r,t):null)}return this.made.get(n)}line(e,t=0){let n=[],s=0,r;for(let o of e){let{width:a,glyph:l}=this.outline(o);r!==void 0&&l!==void 0&&(s+=this.font.kern(r,l)/.7),n.push({sign:o,x:s,width:a/.7}),s+=a/.7+t,r=l}return{signs:n,width:Math.max(0,s-t)}}destroy(){for(let e of this.made.values())e?.dispose();this.made.clear()}};function*r_(i){let[e,t]=[128,64],n=new Float32Array(e*t*4),s=(c,h,f,u)=>{let p=d=>1/(1+Math.exp(-d/u));return p(c-h)*p(f-c)},r=[[.02,.1,.25,.75,9,8.6,8.2],[.88,.97,.3,.7,9,8.6,8.2],[.16,.19,-.5,.9,7,7.6,9.5],[.8,.83,-.5,.9,9.5,7.8,5.4],[.27,.33,.1,.5,2.6,3,4.6],[.66,.72,.05,.45,4.6,3.2,2],[.42,.45,-.2,.8,3,3,3.4],[.55,.58,-.2,.8,3,3,3.4]];for(let c=0;c<t;c+=1)for(let h=0;h<e;h+=1){let[f,u]=[(h+.5)/e,1-(c+.5)/t*2],p=u>0?.012+2.1*s(u,.42,.86,.035)+.22*Math.pow(u,.8):.012+.34*Math.exp(-Math.abs(u+.3)*5),d=u>0?[p,p*1.02,p*1.1]:[p*1.15,p*.82,p*.5];for(let[v,m,g,_,...y]of r){let b=s(f,v,m,.004)*s(u,g,_,.02);y.forEach((M,S)=>d[S]+=M*b)}n.set([...d,1],((t-1-c)*e+h)*4)}let o=new ci(n,e,t,un,Kt);o.mapping=is,o.magFilter=o.minFilter=Nt,o.colorSpace=wi,o.needsUpdate=!0,yield;let a=new qs(i);a.compileEquirectangularShader(),yield;let l=a.fromEquirectangular(o);return o.dispose(),a.dispose(),l}var Fd=1.25,Yl=class{constructor(e,t,{quality:n=3}={}){Object.assign(this,{canvas:e,font:t}),this.quality=n,this.width=this.height=0}*steps(){let{canvas:e,quality:t,font:n}=this,s=e.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!s)throw new Error("this browser has no WebGL 2");yield;let r=this.renderer=new Al({canvas:e,context:s,antialias:!1,alpha:!1,stencil:!1,depth:!1});r.outputColorSpace=wi,r.shadowMap.enabled=t>0,r.shadowMap.type=ts,r.setClearColor("#000",1),yield,this.film=new Cl(r,{samples:t>1?4:0}),this.letters=new ql(n);let o=this.scene=new Zi;yield,this.world=yield*r_(r),yield,o.environment=this.world.texture,o.environmentIntensity=.5,this.camera=new qt(24,1,.2,80),this.key=new zr("#fff3dd",40,0,.36,.55,0),this.key.position.set(1.6,6.6,7.4),this.key.castShadow=t>0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-4e-4,this.key.shadow.radius=2.4,this.key.shadow.camera.near=2,this.key.shadow.camera.far=20,this.left=new zs("#ffffff",.6),this.left.position.set(-6,3,-2),this.right=new zs("#ffffff",.6),this.right.position.set(6,2.4,-2.4),o.add(this.key,this.key.target,this.left,this.right),yield,this.floor=new Rl,this.wall=new Pl,this.tubes=new Il,this.rig=new Ll,yield,this.crowd=new Dl(t>2?3e3:t>1?1600:800),this.haze=new Nl,yield,this.board=new zl(this.letters),yield,o.add(this.floor.mesh,this.wall.group,this.tubes.mesh,this.rig.group,this.crowd.mesh,this.haze.mesh,this.board.group),this.darts=[0,1,2].map(()=>{let a=new Gl("#ffb52e");return a.group.visible=!1,this.board.group.add(a.group),a}),this.panel=new Zh(t),o.add(this.panel.group),this.props=new ne,o.add(this.props),yield,this.view={from:new F(0,0,9),to:new F(0,0,0),roll:0,fov:24,shake:0}}size(e,t,n,s=!1){this.camera.aspect=this.film.set.aspect.value=e/t,this.camera.updateProjectionMatrix();let[r,o]=[Math.max(2,Math.round(e*n)),Math.max(2,Math.round(t*n))],a=(l,c)=>l<=c*Fd&&c<=l*Fd;(s?a(r,this.width)&&a(o,this.height):r===this.width&&o===this.height)||(Object.assign(this,{width:r,height:o}),this.renderer.setPixelRatio(1),this.renderer.setSize(r,o,!1),this.film.size(r,o),this.floor.size(r/2,o/2))}async warm(e){let{renderer:t,scene:n,camera:s}=this,r=[];n.traverse(l=>l.material&&r.push(l));let o=r.map(l=>l.visible);for(let l of r)l.visible=!0;for(let l of r)l.visible=!1;let a=new Set;for(let l of r){let c=[l.material].flat().map(h=>h.uuid).join();a.has(c)||(a.add(c),l.visible=!0,await t.compileAsync(n,s),l.visible=!1,await e())}await this.film.warm(e),r.forEach((l,c)=>l.visible=o[c])}beauty({edges:e=4,haze:t=!0,mirror:n=!0}={}){this.film.smooth(e),this.haze.mesh.visible=t,this.floor.uniforms.on.value=n?1:0,this.renderer.shadowMap.needsUpdate=!0}draw(e){let{camera:t,view:n,film:s,floor:r,renderer:o,scene:a}=this;if(t.fov=n.fov,$h.value=2*Math.tan(n.fov*Math.PI/360)/this.height,t.position.copy(n.from),t.up.set(Math.sin(n.roll),Math.cos(n.roll),0),t.lookAt(n.to),n.shake>0){let f=(u,p)=>Math.sin(e*u)*Math.sin(e*p+1.3);t.rotation.x+=f(61,23)*n.shake*.02,t.rotation.y+=f(53,29)*n.shake*.02,t.rotation.z+=f(47,19)*n.shake*.014}t.updateProjectionMatrix(),t.updateMatrixWorld();for(let f of[this.wall,this.tubes,this.crowd,this.haze,r])f.uniforms.time.value=e;this.rig.shared.time.value=e,this.board.crown.uniforms.time.value=e,s.set.time.value=e%97;let[l,c]=[this.board.group,this.panel.group],h=[l.visible,c.visible];this.bare&&(l.visible=c.visible=!1),o.shadowMap.autoUpdate=!this.bare&&!this.still,r.reflect(o,a,t,[this.crowd.mesh,this.haze.mesh]),s.draw(a,t),[l.visible,c.visible]=h}destroy(){this.scene.traverse(e=>{e.geometry?.dispose?.();for(let t of[e.material].flat())t?.dispose?.()}),this.letters.destroy(),this.film.destroy(),this.floor.mirror.dispose(),this.world.dispose(),this.panel.destroy(),this.renderer.dispose(),this.renderer.forceContextLoss()}},Zh=class i{constructor(e){this.group=new ne,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=8,this.pen=this.canvas.getContext("2d"),this.texture=null,this.quality=e,this.uniforms={map:{value:null},power:{value:1},color:{value:new Ee("#ffb52e")},off:{value:0},time:{value:0},shape:{value:[1,1]}},this.glass=new Ve(new Yt(1,1),new mt({uniforms:this.uniforms,vertexShader:"varying vec2 v; varying vec3 vN, vS; void main() { v = uv; vec4 at = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at; }",fragmentShader:`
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
          }`}));let t=new Pt({color:"#1a1c22",metalness:.9,roughness:.32});this.rim=new mt({uniforms:{color:this.uniforms.color,power:{value:1}},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .3) * 3.6 * power, 1.); }"}),this.edges=[],this.box=n=>{let s=new Ve(i.cube(),n);return this.group.add(s),this.edges.push(s),s},this.back=this.box(t),this.lines=[this.box(this.rim),this.box(this.rim)],this.legs=[this.box(t),this.box(t)],this.group.add(this.glass)}static cube(){return i.shape??=new mn(1,1,1),i.shape}size(e,t,n){this.width=e,this.height=t,this.glass.scale.set(e,t,1),this.uniforms.shape.value=[e,t],this.back.scale.set(e+.09,t+.09,.1),this.back.position.z=-.056;for(let[o,a]of this.lines.entries())a.scale.set(e+.09,.014,.012),a.position.set(0,(o?1:-1)*(t/2+.026),.004);let[s,r]=[Math.max(8,Math.round(n*e)),Math.max(8,Math.round(n*t))];this.canvas.width===s&&this.canvas.height===r&&this.texture||(this.canvas.width=s,this.canvas.height=r,this.texture?.dispose(),this.texture=new Ri(this.canvas),this.texture.colorSpace=Jt,this.texture.minFilter=Bn,this.texture.anisotropy=8,this.uniforms.map.value=this.texture)}shown(){this.texture.needsUpdate=!0}stand(e,t,n,s){this.group.position.set(e,t,n),this.group.rotation.y=s;let r=t-this.height/2-Y;for(let[o,a]of this.legs.entries())a.scale.set(.09,Math.max(.01,r),.05),a.position.set((o?1:-1)*this.width*.34,-this.height/2-r/2,-.09),a.visible=r>.05}destroy(){this.texture?.dispose()}},$l=class{constructor(e){this.letters=e,this.group=new ne,this.uniforms={color:{value:new Ee("#ffb52e")},power:{value:1}},this.face=new Pt({color:"#cfd3da",metalness:1,roughness:.2}),this.face.onBeforeCompile=t=>{Object.assign(t.uniforms,{uGlow:this.uniforms.color,uPower:this.uniforms.power}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; varying vec3 vOwnN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOwn = position; vOwnN = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; varying vec3 vOwnN; uniform vec3 uGlow; uniform float uPower;`).replace("#include <emissivemap_fragment>","float front = smoothstep(.94, .995, normalize(vOwnN).z); totalEmissiveRadiance += (mix(uGlow * 1.05, vec3(1.02, 1.0, .96), smoothstep(-.05, .72, vOwn.y)) * 1.12 * front + uGlow * .12) * uPower;")},this.side=new Pt({color:"#30333c",metalness:1,roughness:.28}),this.slots=[],this.text=null}mesh(e){let t=this.letters.body(e,{deep:.17,edge:.03,steps:4});if(!t)return null;let n=new Ve(t,[this.face,this.side]);return n.castShadow=!1,n}set(e,t=!1){if(e===this.text)return;let{signs:n,width:s}=this.letters.line(e,.035);this.width=s;let r=this.slots;this.slots=n.map(({sign:o,x:a,width:l},c)=>{let h=r[r.length-(n.length-c)],f=h&&h.sign===o,u=f?h:{sign:o,group:new ne,at:0,before:null};if(!f){let p=this.mesh(o);p&&(p.position.set(-l/2,-.5,0),u.group.add(p)),this.group.add(u.group),t?(u.at=-.001,u.wait=(n.length-1-c)*.03,u.before=h?.group??null,u.group.visible=!1):h&&this.group.remove(h.group)}return u.x=a+l/2,f&&(r[r.indexOf(h)]=null),u});for(let o of r)o&&(o.before&&this.group.remove(o.before),this.slots.some(a=>a.before===o.group)||this.group.remove(o.group));this.text=e,this.place()}place(){for(let e of this.slots)e.group.position.x=e.x-this.width/2}move(e){let t=!1;for(let n of this.slots){if(n.at===0)continue;t=!0,n.at=Math.min(0,n.at)-e;let s=(-n.at-n.wait)/.26;if(s<0)continue;let r=Math.min(1,s/.45),o=Math.min(1,Math.max(0,(s-.3)/.7));n.before&&(n.before.rotation.x=-r*r*1.7,n.before.visible=r<1);let a=1-Math.pow(1-o,3)*Math.cos(o*5.2);n.group.visible=s>.3,n.group.rotation.x=(1-a)*1.7,s>=1&&(n.at=0,n.group.rotation.x=0,n.before&&this.group.remove(n.before),n.before=null)}return t}};var wn="\uE000";var ls=i=>String(i).replace(/ \(bot\)/gi,wn),Jh=i=>/\d/.test(i),o_=/[.]?\ue000?$/u;function Kh(i,e,t=[]){if(!i.includes(wn)||!i.includes(" & "))return i;for(let n=i.length;n>0;n-=1){let s=new RegExp(`^(.{0,${n-1}}(?:\\p{L}|\\d(?!\\d))).*?(?=${wn}?$)`,"u"),r=i.split(" & ").map(l=>l.replace(s,(c,h)=>c===h?h:`${h}.`)),o=r.map(l=>l.replace(o_,"").toLowerCase());if(!t.some(l=>l!==i&&l.split(" & ").every((c,h)=>h<r.length&&c.toLowerCase().startsWith(o[h])))&&e(r.join(" & ")))return r.join(" & ")}return i.replace(wn,"")}var co=new Map;function Od(i,e,t){let n=JSON.stringify([i,t.toFixed(2),e("W").toFixed(3)]);return co.has(n)||(co.size>200&&co.clear(),co.set(n,a_(i,s=>[...s].reduce((r,o)=>r+e(o),0)<=t))),co.get(n)}function a_(i,e){let t=i.map(o=>e(o)?o:Kh(o,e,i)),n=(o,a=1/0,l=e)=>{if(l(o))return{text:o};if(o.endsWith(wn)){let d=n(o.slice(0,-wn.length),a,v=>l(v+wn));return d&&{...d,text:d.text+wn}}let c=[...o],h=t.filter(d=>d!==o&&d!==o+wn).map(d=>d.toLowerCase()),f=d=>!(Jh(c[d-1])&&Jh(c[d]??"")),u=(d,v)=>c.slice(d,v).join(""),p=null;for(let d=Math.min(a,c.length-1);d>0;d-=1){if(!/[\p{L}\p{N}]/u.test(c[d-1])||!f(d)||!l(`${u(0,d)}.`))continue;let v=h.filter(m=>m.startsWith(u(0,d).toLowerCase()));if(!v.length)return{text:`${u(0,d)}.`};for(let m=d;m<c.length;m+=1){if(c[m]===" "||!f(m))continue;let g=c[m-1]===" ";for(let _=c.length;_>m;_-=1){let[y,b]=[_===c.length,u(m,_)];if(!f(_)||!g&&!(y&&(_-m>1||Jh(b))))continue;let M=d+_-m+(g?3:0)+(y?2:0),S=`${u(0,d)}.${g?" ":""}${b}${y?"":"."}`;if(M<=(p?.worth??0)||!l(S))continue;let x=b.toLowerCase();v.some(w=>y?w.endsWith(x):w.includes(x,d))||(p={text:S,head:d,worth:M})}}}return p},s=t.map(o=>n(o)),r=Math.min(...s.map(o=>o?.head??1/0));return s.map((o,a)=>(o?.head>r?n(t[a],r):o)?.text??null)}var kd='"Big Show", "Arial Black", "Segoe UI Black", system-ui, sans-serif',$t="#f5f7fc",ei="rgba(222,228,245,.62)",ho="rgba(222,228,245,.16)",An=(i,e,t)=>{let n=o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)),[s,r]=[n(i),n(e)];return`#${s.map((o,a)=>Math.round(o+(r[a]-o)*t).toString(16).padStart(2,"0")).join("")}`},At=(i,e)=>`${i}${Math.round(Math.max(0,Math.min(1,e))*255).toString(16).padStart(2,"0")}`,cs=class{constructor(e){this.c=e,this.widths=new Map}measure(e,t,n=0){let s=`${t}|${e}`,r=this.widths.get(s);return r===void 0&&(this.c.font=`${t} 100px ${kd}`,this.c.letterSpacing="0px",r=this.c.measureText(e).width/100,this.widths.size>600&&this.widths.clear(),this.widths.set(s,r)),r+n*[...e].length}text(e,t,n,s,{weight:r=900,color:o=$t,align:a="left",max:l=1/0,spacing:c=0,narrow:h=.8,small:f=.62,glow:u=0}={}){let p=String(e).toLocaleUpperCase();if(!p)return 0;let{c:d}=this,v=s/.7,m=this.measure(p,r,c)*v,g=1;m*h>l&&ls(p)!==p&&(p=ls(p),m=this.measure(p,r,c)*v),m*h*f>l&&(p=Kh(p,b=>this.measure(b,r,c)*v*h*f<=l),m=this.measure(p,r,c)*v);let _=p.endsWith(wn)?wn:"";if(m>l&&(g=Math.max(h,l/m),m*g>l)){let b=Math.max(f,l/(m*g));v*=b,m*=b;let M=new RegExp("\\p{L}","u").test(p)?5+_.length:1/0;for(;m*g>l*1.005&&[...p].length>M;){let S=[...p.slice(0,p.length-_.length)];p=`${S.slice(0,S.at(-1)==="\u2026"?-2:-1).join("").trimEnd()}\u2026${_}`,m=this.measure(p,r,c)*v}m*g>l*1.005&&(v*=l/(m*g),m=l/g)}let y=m*g;return d.save(),d.translate(t-(a==="center"?y/2:a==="right"?y:0),n+v*.35),d.scale(g,1),d.font=`${r} ${v}px ${kd}`,d.letterSpacing=`${c*v}px`,d.textAlign="left",d.textBaseline="alphabetic",u&&(d.shadowColor=typeof o=="string"?o:$t,d.shadowBlur=u),d.fillStyle=o,d.fillText(p,0,0),d.restore(),y}wide(e,t,{weight:n=900,max:s=1/0,spacing:r=0}={}){return Math.min(s,this.measure(String(e).toLocaleUpperCase(),n,r)*t/.7)}fill(e,t,n,s,r){this.c.fillStyle=r,this.c.fillRect(e,t,n,s)}round(e,t,n,s,r,o,{line:a=0}={}){let{c:l}=this;l.beginPath(),l.roundRect(e,t,Math.max(0,n),Math.max(0,s),Math.max(0,Math.min(r,n/2,s/2))),a?(l.lineWidth=a,l.strokeStyle=o,l.stroke()):(l.fillStyle=o,l.fill())}plate(e,t,n,s,r,o=.26){let{c:a}=this,l=s*o;a.beginPath(),a.moveTo(e+l,t),a.lineTo(e+n,t),a.lineTo(e+n-l,t+s),a.lineTo(e,t+s),a.closePath(),a.fillStyle=r,a.fill()}across(e,t,n,...s){let r=this.c.createLinearGradient(e,t,e+n,t);return s.forEach((o,a)=>r.addColorStop(s.length>1?a/(s.length-1):0,o)),r}down(e,t,n,...s){let r=this.c.createLinearGradient(e,t,e,t+n);return s.forEach((o,a)=>r.addColorStop(s.length>1?a/(s.length-1):0,o)),r}line(e,t,n,{cap:s="butt",join:r="miter"}={}){let{c:o}=this;o.beginPath(),e.forEach(([a,l],c)=>c?o.lineTo(a,l):o.moveTo(a,l)),Object.assign(o,{lineWidth:t,strokeStyle:n,lineCap:s,lineJoin:r}),o.stroke()}ring(e,t,n,s,r,o=0,a=Math.PI*2){let{c:l}=this;l.beginPath(),l.arc(e,t,Math.max(0,n),o,a),Object.assign(l,{lineWidth:s,strokeStyle:r,lineCap:"butt"}),l.stroke()}disc(e,t,n,s){let{c:r}=this;r.beginPath(),r.arc(e,t,Math.max(0,n),0,Math.PI*2),r.fillStyle=s,r.fill()}heart(e,t,n,s,{line:r=0}={}){let{c:o}=this;o.beginPath(),o.moveTo(e,t+n),o.bezierCurveTo(e-n*1.5,t+n*.02,e-n*1.05,t-n*1.02,e-n*.5,t-n*.92),o.bezierCurveTo(e-n*.2,t-n*.88,e,t-n*.68,e,t-n*.5),o.bezierCurveTo(e,t-n*.68,e+n*.2,t-n*.88,e+n*.5,t-n*.92),o.bezierCurveTo(e+n*1.05,t-n*1.02,e+n*1.5,t+n*.02,e,t+n),r?Object.assign(o,{lineWidth:r,strokeStyle:s}).stroke():Object.assign(o,{fillStyle:s}).fill()}};var gi="#07080c",eu={bust:"#ff4a4a",paused:"#ff4a4a",aim:$t};function Zl(i,e,t,n,{solid:s=!1,blocks:r=1}={}){i.c.clearRect(0,0,e,t);let o=Math.min(e*.045,t*.07),a={x:o,y:o,w:e-o*2,h:t-o*2};return n.tense?c_(i,a,n,s):n.kind==="killer"?v_(i,a,n):n.rows?p_(i,a,n,r):n.throws?y_(i,a,n):n.card?__(i,a,n):l_(i,a,n,s)}function ti(i,e,{name:t},n,s,r,{max:o,narrow:a=.8,small:l=.62,...c}){if(i.wide(i.wide(t,r)*a>o?ls(t):t,r)*a*l<=o)return i.text(t,n,s,r,{max:o,narrow:a,small:l,...c});let f=(e.throws??e.sides).map(u=>ls(u.name));for(let u of[1.18,1,.8,.6,.45]){let p=Od(f,d=>i.wide(d,1),o/(r*a*l*u))[f.indexOf(ls(t))];if(p)return i.text(p,n,s,r,{max:o,narrow:a,small:l*Math.min(1,u),...c})}return i.text(t,n,s,r,{max:o,narrow:a,small:l,...c})}function l_(i,{x:e,y:t,w:n,h:s},r,o){let{sides:a,up:l,alone:c}=r,h=n/s<1.05,f=c?[]:a.length===2?a.filter(g=>g!==l):a,u=f.length?h?f.length>4?2:1:f.length<=4?f.length:Math.ceil(f.length/2):0,p=u?Math.ceil(f.length/u):0,d=Math.min(n,s)*.024,v=p?h?Math.min(.5,(a.length===2?.17:.105)*p):[0,a.length===2?.2:.25,.4][p]:0,m={x:e,y:t+s*(1-v),w:n,h:s*v};return f.forEach((g,_)=>{let[y,b]=[(n-d*(u-1))/u,(m.h-d*(p-1))/p];f_(i,e+_%u*(y+d),m.y+Math.floor(_/u)*(b+d),y,b,g,r)}),u_(i,{x:e,y:t,w:n,h:s-m.h-(p?d*1.6:0)},r,{solid:o,slim:h})}function c_(i,{x:e,y:t,w:n,h:s},r,o){let{color:a}=r.up,l=s*.13;ti(i,r,r.up,e,t+l/2,l*.62,{color:a,max:n*.52}),i.text(r.say[r.tense],e+n,t+l/2,l*.42,{align:"right",weight:600,color:$t,max:n*.44,spacing:.1}),i.fill(e,t+l*1.12,n,Math.max(2,s*.006),At(a,.8));let c=r.number,h=r.chips.length?r.chips:r.target?[r.target]:[],f=t+l*1.5,u={h:t+s-f,w:n*(h.length?.6:1)},p=null;if(c!==null){let d=Math.min(u.h*.8,u.w/Math.max(1.4,i.wide(c,1)));p={x:e+d*.02,y:f+u.h/2,size:d,text:c,color:a},o||Hd(i,p)}if(h.length){let d=c===null?e:Math.max(e+n*.5,p.x+i.wide(c,p.size)+n*.05),v=e+n-d,m=Math.min(u.h*.34,v/Math.max(1.7,i.wide(h[0],1)*1.35));i.plate(d,f+u.h/2-m*.95,v,m*1.9,a,.16),i.text(h[0],d+v/2,f+u.h/2,m,{align:"center",color:gi,max:v*.8})}return p}function Gd(i,e,t,n,s,r,o,{max:a=n}={}){let l=s*.56,c=Math.min(a-s*.9,i.wide(r.name,l)),h=c+s*.95;return i.plate(e,t,h,s,i.across(e,t,h,r.color,An(r.color,"#ffffff",.32))),ti(i,o,r,e+s*.48,t+s*.5,l,{color:gi,max:c*1.01}),h}function h_(i,e,t,n,s,r){let o=e+n,a=s*.56;for(let[l,c]of r){let h=i.wide(c,a)+i.wide(l,a,{weight:600})+a*.3;if(o-h<e+a*.6)break;i.text(c,o,t+s/2,a,{align:"right"}),i.text(l,o-i.wide(c,a)-a*.3,t+s/2,a,{weight:600,color:ei,align:"right"}),o-=h+a*1.1}}function Bd(i,e,t,n,s,r){let o=s*.14;if(r)i.plate(e,t,n,s,"rgba(222,228,245,.15)",.14);else{let a=Math.max(1.5,s*.035);i.c.beginPath(),i.c.moveTo(e+o,t+a/2),i.c.lineTo(e+n-a/2,t+a/2),i.c.lineTo(e+n-o,t+s-a/2),i.c.lineTo(e+a/2,t+s-a/2),i.c.closePath(),i.c.lineWidth=a,i.c.strokeStyle=ho,i.c.stroke()}i.text(r,e+n/2,t+s/2,s*.54,{align:"center",max:n*.8,small:.45})}var Qh=(i,e,t,[n],s)=>Math.min(t*(s?.47:.8),e/(i.wide(n,1)+.86));function jh(i,e,t,n,s,{beds:r,leaves:o},a,l){let c=l?eu.paused:a,[h,...f]=r,u=[f.join("  "),o].filter(Boolean).join("  "),p=Qh(i,n,s,r,u),d=Math.min(p*.62,s*.3),v=p+(u?d*1.6:0),m=t+(s-v)/2,{c:g}=i;if(l)for(let _ of[0,.32])i.fill(e+p*_,m,p*.2,p,c);else g.beginPath(),g.moveTo(e,m+p*.14),g.lineTo(e+p*.56,m+p*.5),g.lineTo(e,m+p*.86),g.closePath(),g.fillStyle=c,g.fill();i.text(h,e+p*.82,m+p/2,p,{color:An(c,"#ffffff",l?.1:.35),max:n-p*.82,small:.4}),i.text(u,e+p*.82,m+v-d/2,d,{color:"rgba(245,247,252,.85)",max:n-p*.82,narrow:.7,small:.5})}function Vd(i,e,t,n,s,{at:r,of:o},a){let l=Math.min(n/o/3,s*.6),c=(n-l*(o-1))/o;for(let h=0;h<o;h+=1)i.fill(e+h*(c+l),t,c,s,h<r-1?At(a,.75):h===r-1?$t:ho)}function u_(i,{x:e,y:t,w:n,h:s},r,{solid:o,slim:a}){let{up:l,noteKind:c}=r,{color:h}=l,f=Math.min(s*(a?.17:.18),n*.13),u=e+Gd(i,e,t,n,f,l,r,{max:n*(r.stats.length||r.legs?.56:1)})+f*.22,p=[...r.sets?[l.sets]:[],...r.legs?[l.legs]:[]];p.forEach((R,N)=>{uo(i,u,t,f,R,h,N===0&&p.length>1),u+=f*1.12}),h_(i,u,t,e+n-u,f,r.stats);let d=t+s;if(r.steps){let{at:R,of:N,label:I,more:U}=r.steps,z=Math.max(3,s*.028);d-=z,Vd(i,e,d,n,z,r.steps,h);let B=f*.5;(I||U)&&s>150?(d-=B*1.75,i.text(`${U||I} ${R}/${N}`,e,d+B*.85,B,{weight:600,color:ei})):d-=B*.35}if(r.note&&!(r.paused&&r.slots.length)){let R=Math.min(f*.62,s*.12),N=eu[c]??(c==="won"?h:ei);d-=R*1.5,i.text(i.wide(r.note,R)>n*1.25?r.short:r.note,e,d+R*.85,R,{color:N,max:n,narrow:.7,small:.5})}let v={y:t+f+s*.06,h:0};v.h=d-v.y-(r.steps||r.note?0:s*.02);let{slots:m,number:g,advice:_}=r,y=a||n/v.h<1.35,b=Math.min(n,s)*.022,M={x:e,y:v.y,w:n,h:v.h},S=(R,N,I,U)=>{let z=(I-b*(m.length-1))/m.length;m.forEach((B,L)=>Bd(i,R+L*(z+b),N,z,U,B))};if(m.length&&y){let R=Math.min(v.h*.3,n*.17);S(e,v.y+v.h-R,n,R),M={...M,h:v.h-R-b*1.4}}else if(m.length){let R=g===null?n*.5:Math.min(n*.36,v.h*.85),N=g===null?0:Math.min(n-R-b*2.4,v.h*.98*i.wide(g,1)),I=Math.min(n-N-b*2.4,v.h*1.45),U=e+n-I;if(_){let z=Math.min(v.h*.28,I*.2);S(U,v.y,I,z),jh(i,U,v.y+z+b*2,I,v.h-z-b*2,_,h,r.paused)}else{let z=(v.h-b*(m.length-1))/m.length;m.forEach((B,L)=>Bd(i,U,v.y+L*(z+b),I,z,B))}M={...M,w:n-I-b*2.4}}if(g===null)return null;let x=0;r.label&&(x=Math.min(f*.62,M.h*.2),i.text(r.label,e,M.y+x*.5,x,{weight:600,color:ei,max:M.w}),x*=1.5);let w=Math.min((M.h-x)*.94,M.w/Math.max(1,i.wide(g,1))),C=M.y+x+(M.h-x)/2;if(_&&y){let R=e+i.wide(g,w)+b*3,N=M.h-x,I=Math.max((N-w)*.8,N*.22),U=_.beds.length>1||_.leaves;Qh(i,e+n-R,N,_.beds,U)>Qh(i,n,I,_.beds,U)*.7?jh(i,R,M.y+x,e+n-R,N,_,h,r.paused):(w=Math.min(w,N-I),C=M.y+x+(N-I)/2,jh(i,e,M.y+M.h-I,n,I,_,h,r.paused))}let E={x:e+w*.01,y:C,size:w,text:g,color:h};return o||Hd(i,E),E}function Hd(i,{x:e,y:t,size:n,text:s,color:r}){let o=Math.max(1,n*.028);i.text(s,e+o*1.4,t+o*1.4,n,{color:An(r,"#000000",.62)}),i.text(s,e,t,n,{color:r,glow:n*.06}),i.text(s,e,t,n,{color:An(r,"#ffffff",.75)}),i.text(s,e,t+n*.012,n,{color:i.down(0,-n,n,"#ffffff","#fffaf0",An(r,"#ffffff",.45),r)})}function f_(i,e,t,n,s,r,o){let{color:a,up:l}=r,{c}=i;c.save(),r.out&&(c.globalAlpha=.35),i.fill(e,t,n,s,l?i.across(e,t,n,At(a,.62),At(a,.2)):"rgba(222,228,245,.065)");let h=Math.max(3,Math.min(n*.02,s*.08));i.fill(e,t,h,s,a);let[f,u]=[e+h+Math.min(n*.05,s*.22),e+n-Math.min(n*.045,s*.2)],p=l&&o.sides.length>2?(n>s*4||s>n*.42)&&o.gain?o.gain:"\u25B6":r.score??"\u2013",d=s<=n*.42&&n<s*4.4,v=d?[]:[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]];if(s>n*.42){let m=Math.min(s*.22,n*.15),g=m*1.55;ti(i,o,r,f,t+s*.26,m,{color:$t,max:u-f-v.length*g*1.1}),v.forEach((_,y)=>uo(i,u-(v.length-y)*g*1.08+g*.08,t+s*.26-g/2,g,_,a,y===0&&v.length>1)),i.text(p,f,t+s*.69,Math.min(s*.4,n*.3),{max:u-f})}else{let m=Math.min(s*.6,n*.2),g=Math.min(s*.4,n*.09);i.text(p,u,t+s/2,m,{align:"right"});let _=u-(d?i.wide(p,m):Math.max(i.wide(p,m),i.wide("888",m)))-g*.5,y=Math.min(s*.64,g*1.7);for(let[S,x]of[...v.entries()].reverse())_-=y,uo(i,_,t+s/2-y/2,y,x,a,S===0&&v.length>1),_-=y*.12;let b=r.average===null?"":o.say.format(r.average),M=g*1.4+i.wide(b,g,{weight:600})+i.wide("\xD8",g,{weight:600});b&&n>s*6.5&&_-M-f-g*.4>i.wide(r.name,g)*.6&&(i.text(b,_-g*.4,t+s/2,g,{align:"right",weight:600,color:"rgba(245,247,252,.8)"}),i.text("\xD8",_-g*.7-i.wide(b,g,{weight:600}),t+s/2,g,{align:"right",weight:600,color:ei}),_-=M),ti(i,o,r,f,t+s/2,g,{max:_-f-g*.4,small:.7})}r.won&&i.round(e+1,t+1,n-2,s-2,0,a,{line:Math.max(2,s*.04)}),c.restore()}function uo(i,e,t,n,s,r,o){i.round(e,t,n,n,n*.12,o?At(r,.9):"rgba(222,228,245,.14)"),i.text(s,e+n/2,t+n/2,n*.52,{align:"center",color:o?gi:$t})}function d_(i,e,t,n,s,r,o){let a=n*.34,l=o?"rgba(222,228,245,.3)":r,c=n*.72;s>=3&&i.ring(e,t,n*.92,a*.9,l);let h=s>=3?.6:1;s>=1&&i.line([[e-c*h,t+c*h],[e+c*h,t-c*h]],a,l),s>=2&&i.line([[e-c*h,t-c*h],[e+c*h,t+c*h]],a,l)}function p_(i,{x:e,y:t,w:n,h:s},r,o){let{rows:a,sides:l}=r,c=Math.ceil(a.length/o),h=l.length===2,f=o>1?s*(h?.17:.25):Math.min(s*.24,s/(c+2.4)*2.5),u=(s-f)/c,p=o>1?n*.03:0,d=(n-p*(o-1))/o,v=Math.min(d*(h?.2:.16)*(o>1?1.7:1),u*3.4),m=u*(r.shape==="table"?.6:.5),g=({name:M,short:S})=>i.wide(M,m)*.6>v*.78?S:M,_=(d-v)/l.length,y=M=>h?M*(_+v):v+M*_,b=o>1?n/l.length:_;return l.forEach((M,S)=>{let x=o>1?e+S*b:e+y(S);for(let w=0;w<o;w+=1){let[C,E]=[e+w*(d+p)+y(S),o>1?t+f:t];M.up&&i.fill(C,E,_,t+s-E,i.down(C,E,t+s-E,At(M.color,.34),At(M.color,.05))),o>1&&i.fill(C,E,_,Math.max(2,s*.012),M.color)}o>1&&h?g_(i,{x,y:t,w:b,h:f*.86},M,r):m_(i,{x,y:t,w:b,h:f},M,r)}),a.forEach((M,S)=>{let x=e+Math.floor(S/c)*(d+p),w=t+f+S%c*u,C=S===r.aimRow,E=h?x+_:x;C&&i.fill(x,w+u*.06,d,u*.88,At(r.up.color,.22)),i.fill(x,w,d,Math.max(1,s*.002),ho),C&&i.plate(E+v*.06,w+u*.1,v*.88,u*.8,r.up.color,.14),i.text(g(M),E+v/2,w+u/2,m,{align:"center",color:C?gi:M.dead?"rgba(222,228,245,.3)":M.open?ei:$t,max:v*.78,narrow:.6}),l.forEach((R,N)=>d_(i,x+y(N)+_/2,w+u/2,Math.min(u*.41,_*.3),R.marks[S],R.color,M.dead)),M.dead&&i.fill(x,w+u/2-u*.02,d,u*.04,"rgba(222,228,245,.22)")}),null}function m_(i,{x:e,y:t,w:n,h:s},r,o){let a=Math.min(s*.24,n*.17);r.up&&i.fill(e,t,n,s*.42,r.color),ti(i,o,r,e+n/2,t+s*.21,a,{align:"center",color:r.up?gi:r.color,max:n*.88}),r.score!==null&&i.text(r.score,e+n/2,t+s*.7,Math.min(s*.4,n*.32),{align:"center",max:n*.8});let l=[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]],c=Math.min(s*.3,n*.16);n>c*6&&l.forEach((h,f)=>uo(i,e+n-(l.length-f)*c*1.12-c*.1,t+s*.7-c/2,c,h,r.color,f===0&&l.length>1))}function g_(i,{x:e,y:t,w:n,h:s},r,o){let[a,l]=[t+s/2,n*.05];r.up&&i.fill(e,t,n,s,r.color);let c=r.score===null?0:i.text(r.score,e+n-l,a,s*.62,{align:"right",color:r.up?gi:$t,max:n*.4}),h=[...o.sets?[r.sets]:[],...o.legs?[r.legs]:[]],f=s*.62,u=e+n-l-c-l;for(let p of h.reverse()){if(u-f<e+n*.5)break;u-=f,uo(i,u,a-f/2,f,p,r.color,!1),u-=l}ti(i,o,r,e+l,a,s*.46,{color:r.up?gi:r.color,max:u-e-l})}function zd(i,e,t,n,s){i.ring(e,t,n,n*.17,s);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]])i.line([[e+r*n*.55,t+o*n*.55],[e+r*n*1.4,t+o*n*1.4]],n*.17,s);i.disc(e,t,n*.16,s)}function v_(i,{x:e,y:t,w:n,h:s},r){let{sides:o}=r,a=Math.min(s*.115,n*.075),l=s-a*1.25,c={size:0,columns:1};for(let y=1;y<=o.length;y+=1){let b=Math.ceil(o.length/y),M=Math.min(n/y/1.25,l/b);M>c.size&&(c={size:M,columns:y,rows:b})}let{columns:h,rows:f}=c,u=Math.min(n,l)*.022,[p,d]=[(n-u*(h-1))/h,(l-u*(f-1))/f];o.forEach((y,b)=>{let[M,S]=[e+b%h*(p+u),t+Math.floor(b/h)*(d+u)],{c:x}=i;x.save(),y.out&&(x.globalAlpha=.3),i.fill(M,S,p,d,y.up?i.down(M,S,d,At(y.color,.62),At(y.color,.2)):"rgba(222,228,245,.06)"),i.fill(M,S,p,Math.max(3,d*.035),y.color);let w=Math.min(d,p/1.15),[C,E]=[M+p*.07,M+p*.93];ti(i,r,y,C,S+d*.17,w*.145,{max:p*.86,color:$t});let R=y.lives??0;i.text(R,C,S+d*.505,w*.45,{color:y.killer||y.up?"#ffffff":An(y.color,"#ffffff",.35)});let N=Math.min(w*.085,p*.07);for(let B=0;B<Math.max(3,R);B+=1){let[L,q]=[C+N*1.2+B*N*2.9,S+d*.86];B<R?i.heart(L,q,N*1.15,"#ff3b52"):i.heart(L,q,N*1.05,"rgba(222,228,245,.25)",{line:Math.max(1.5,N*.16)})}let[I,U]=[`D${y.number??"?"}`,w*.27],z=i.wide(I,U*.7)+U*.55;i.plate(E-z,S+d*.51-w*.225,z,U,y.up?An(y.color,"#ffffff",.75):y.color,.2),i.text(I,E-z/2,S+d*.51-w*.09,U*.7,{align:"center",color:gi}),y.killer&&zd(i,E-z/2,S+d*.51+w*.17,w*.08,"#ff3b52"),y.out&&i.line([[M+p*.04,S+d*.9],[M+p*.96,S+d*.12]],w*.035,"#ff3b52"),(y.up||y.won)&&i.round(M+1.5,S+1.5,p-3,d-3,0,y.up?$t:y.color,{line:Math.max(2,w*.018)}),x.restore()});let v=r.up.killer&&r.noteKind==="aim",m=a*.62,g=e+(v?m*1.9:0);v&&zd(i,e+m*.75,t+s-a/2,m*.52,"#ff3b52");let _=i.wide(r.note,m)>(e+n-g)*1.5;return i.text(_?r.short:r.note,g,t+s-a/2,m,{color:eu[r.noteKind]??ei,max:e+n-g,narrow:.75,small:.7}),null}var x_=(i,e,t,n)=>e.find(s=>i.wide(s,t)*.56<=n)??e.at(-1);function __(i,{x:e,y:t,w:n,h:s},r){let{sides:o,card:a,steps:l}=r,c=Math.min(s*.3,n*.4,Math.max(s*.2,s-o.length*s*.16)),h=c*.46,f=Gd(i,e,t,n,h,r.up,r,{max:n*.6}),u=n-f-h*.6,p=x_(i,[`${l.more||l.label} ${a.at}`,`${a.at}/${a.of}`],h*.62,u);i.text(p,e+n,t+h/2,h*.62,{align:"right",max:u}),Vd(i,e,t+h+c*.12,n,Math.max(3,c*.05),l,r.up.color);let d=t+h+c*.25,v={y:d,h:t+s-d},m=Math.min(v.h*.14,n*.11),g=Math.min((v.h-m)/o.length,n*.55),_=Math.min(g,n*.2)*.32,y=Math.max(...o.map(B=>i.wide(B.name,g*.32))),b=n<g*4.2||y*.55>n*.34-_*1.6&&g>n*.15,M=b?0:Math.min(n*.34,y+_*1.6),S=b?g*.6:g,x=S*(b?.62:.5),w=Math.min(n*.34,Math.max(...o.map(B=>i.wide(B.score,x)))+g*.4),C=Math.max(a.of,a.at),E=Math.max(13,S*.8),R=Math.max(1,Math.min(C,Math.floor((n-M-w)/E))),N=Math.max(0,Math.min(C-R,a.at-Math.ceil(R*.7))),I=(n-M-w)/R;for(let B=0;B<R;B+=1){let L=N+B+1,q=L===a.at;q&&i.fill(e+M+B*I,v.y,I,m+g*o.length,At(r.up.color,.2)),i.text(L,e+M+(B+.5)*I,v.y+m*.5,Math.min(m*.52,I*.4),{align:"center",weight:q?900:600,color:q?$t:ei,max:I*.9})}let z=(a.lowest?Math.min:Math.max)(...o.map(B=>B.value??0));return o.forEach((B,L)=>{let q=v.y+m+g*L,W=b?q+g*.66:q+g/2;i.fill(e,q+g*.04,n,g*.92,B.up?i.across(e,0,n,At(B.color,.5),At(B.color,.1)):L%2?"rgba(222,228,245,.035)":"rgba(222,228,245,.065)"),i.fill(e,q+g*.04,Math.max(3,Math.min(g,n*.2)*.09),g*.92,B.color),B.out&&(i.c.globalAlpha=.4),b?ti(i,r,B,e+_,q+g*.22,g*.2,{max:n-_*2,small:.72}):ti(i,r,B,e+_,W,g*.32,{max:M-_*1.4,small:.72});for(let j=0;j<R;j+=1){let ie=N+j,Se=B.up&&ie+1===a.at&&a.now!==null&&a.now!==void 0,ze=Se?a.now:B.card?.[ie];if(ze===void 0)continue;let $=a.lowest?ze<=2:ze>=4,[ue,fe]=[e+M+(j+.5)*I,Math.min(S*.66,I*.84)];$&&i.round(ue-fe/2,W-fe/2,fe,fe,a.lowest&&ze===1?fe/2:fe*.12,Se?$t:At(B.color,.92)),i.text(ze,ue,W,fe*.54,{align:"center",color:$?gi:Se?$t:"rgba(245,247,252,.8)",max:fe*.84})}i.text(B.score,e+n-g*.2,W,x,{align:"right",color:B.value===z?$t:"rgba(245,247,252,.72)",max:w-g*.3}),i.c.globalAlpha=1}),null}function y_(i,{x:e,y:t,w:n,h:s},r){let o=r.throws.length,a=Math.min(s/o,s*.36),l=t+(s-a*o)/2,c=Math.max(40,...r.throws.map(h=>h.distance??0));return r.throws.forEach((h,f)=>{let[u,p]=[l+f*a,l+(f+.5)*a];i.fill(e,u+a*.05,n,a*.9,h.up?i.across(e,0,n,At(h.color,.55),At(h.color,.12)):"rgba(222,228,245,.05)"),i.fill(e,u+a*.05,Math.max(4,a*.07),a*.9,h.color);let d=Math.min(a*.3,n*.07),v=h.bed?i.wide(h.text,d*1.1,{max:n*.4})+d*(h.leads?1.9:.6):h.up?n*.48:0;if(ti(i,r,h,e+a*.24,p-(h.bed?a*.13:0),d,{max:n-a*.5-v}),h.bed){let m=h.distance===null?.5:Math.max(.03,1-h.distance/c);i.fill(e+a*.24,p+a*.2,n-a*.5,a*.07,ho),i.fill(e+a*.24,p+a*.2,(n-a*.5)*m,a*.07,h.leads?$t:h.color),i.text(h.text,e+n-a*.24,p-a*.13,d*1.1,{align:"right",color:h.leads?$t:ei,max:n*.4}),h.leads&&i.text("\u2605",e+n-a*.34-i.wide(h.text,d*1.1,{max:n*.4}),p-a*.13,d*.8,{align:"right",color:h.color})}else h.up&&i.text(r.paused?r.note:"\u25B6 BULL",e+n-a*.24,p,d,{align:"right",color:h.color,max:n*.45})}),null}var Wd={en:{round:"Round",hole:"Hole",inning:"Inning",goal:"Goal",togo:"To go",targets:"Targets",finish:"Finish",visit:"Visit",rate:"Success",darts:"Darts",best:"Best",versus:"vs",tonight:"Tonight",live:"Live",replay:"Replay",next:"Next",match:"For the match",leg:"For the leg",set:"For the set",missed:"missed by",record:"Board record",average:"Average",checkout:"Checkout",winner:"Winner",again:"Again",darts_in:"in {count} darts",out:"Out",life:"Life lost",killer:"Killer",halved:"Halved",back:"Back to zero",closed:"Closed",throws:"throws first",tie:"All square",draw:"Draw",party:"Big Show",highest:"Highest finish",thanks:"Good night",max:"One hundred and eighty",second:"again",third:"unstoppable",leaves:"leaves",paused:"Board paused",become:"Hit your {bed} to be a killer",own:"Hit your {bed}",mark:["No marks","mark","marks"],stroke:["No strokes","stroke","strokes"],run:["No runs","run","runs"]},de:{round:"Runde",hole:"Loch",inning:"Inning",goal:"Ziel",togo:"Noch",targets:"Ziele",finish:"Finish",visit:"Aufnahme",rate:"Quote",darts:"Darts",best:"Bestwert",versus:"gegen",tonight:"Heute Abend",live:"Live",replay:"Replay",next:"Als N\xE4chstes",match:"Zum Match",leg:"Zum Leg",set:"Zum Satz",missed:"daneben um",record:"Board-Rekord",average:"Average",checkout:"Checkout",winner:"Sieger",again:"Noch mal",darts_in:"in {count} Darts",out:"Raus",life:"Leben verloren",killer:"Killer",halved:"Halbiert",back:"Zur\xFCck auf null",closed:"Zu",throws:"wirft zuerst",tie:"Unentschieden",draw:"Unentschieden",party:"Big Show",highest:"H\xF6chstes Finish",thanks:"Gute Nacht",max:"Hundertachtzig",second:"schon wieder",third:"nicht zu stoppen",leaves:"Rest",paused:"Board pausiert",become:"Triff dein {bed}, dann bist du Killer",own:"Triff dein {bed}",mark:["Keine Marks","Mark","Marks"],stroke:["Kein Schlag","Schlag","Schl\xE4ge"],run:["Keine Runs","Run","Runs"]},es:{round:"Ronda",hole:"Hoyo",inning:"Entrada",goal:"Meta",togo:"Faltan",targets:"Objetivos",finish:"Cierre",visit:"Turno",rate:"\xC9xito",darts:"Dardos",best:"R\xE9cord",versus:"vs",tonight:"Esta noche",live:"En vivo",replay:"Repetici\xF3n",next:"Ahora",match:"Por el partido",leg:"Por la pierna",set:"Por el set",missed:"por",record:"R\xE9cord de la diana",average:"Media",checkout:"Cierre",winner:"Ganador",again:"Otra vez",darts_in:"en {count} dardos",out:"Fuera",life:"Vida perdida",killer:"Killer",halved:"A la mitad",back:"Vuelta a cero",closed:"Cerrado",throws:"empieza",tie:"Empate",draw:"Empate",party:"Big Show",highest:"Mayor cierre",thanks:"Buenas noches",max:"Ciento ochenta",second:"otra vez",third:"imparable",leaves:"deja",paused:"Diana en pausa",become:"Acierta tu {bed} y ser\xE1s killer",own:"Acierta tu {bed}",mark:["Sin marcas","marca","marcas"],stroke:["Sin golpes","golpe","golpes"],run:["Sin carreras","carrera","carreras"]},fr:{round:"Tour",hole:"Trou",inning:"Manche",goal:"But",togo:"Reste",targets:"Cibles",finish:"Finish",visit:"Vol\xE9e",rate:"R\xE9ussite",darts:"Fl\xE9chettes",best:"Record",versus:"contre",tonight:"Ce soir",live:"En direct",replay:"Ralenti",next:"\xC0 suivre",match:"Pour le match",leg:"Pour le leg",set:"Pour le set",missed:"manqu\xE9 de",record:"Record de la cible",average:"Moyenne",checkout:"Checkout",winner:"Vainqueur",again:"Encore",darts_in:"en {count} fl\xE9chettes",out:"\xC9limin\xE9",life:"Vie perdue",killer:"Killer",halved:"Divis\xE9 par deux",back:"Retour \xE0 z\xE9ro",closed:"Ferm\xE9",throws:"commence",tie:"\xC9galit\xE9",draw:"Match nul",party:"Big Show",highest:"Meilleur finish",thanks:"Bonne nuit",max:"Cent quatre-vingts",second:"encore",third:"inarr\xEAtable",leaves:"laisse",paused:"Cible en pause",become:"Touchez votre {bed} pour devenir killer",own:"Touchez votre {bed}",mark:["Aucune marque","marque","marques"],stroke:["Aucun coup","coup","coups"],run:["Aucun point","point","points"]},nl:{round:"Ronde",hole:"Hole",inning:"Inning",goal:"Doel",togo:"Nog",targets:"Doelen",finish:"Finish",visit:"Beurt",rate:"Succes",darts:"Darts",best:"Beste",versus:"tegen",tonight:"Vanavond",live:"Live",replay:"Herhaling",next:"Hierna",match:"Voor de match",leg:"Voor de leg",set:"Voor de set",missed:"ernaast",record:"Bordrecord",average:"Gemiddelde",checkout:"Checkout",winner:"Winnaar",again:"Nog eens",darts_in:"in {count} darts",out:"Uit",life:"Leven kwijt",killer:"Killer",halved:"Gehalveerd",back:"Terug naar nul",closed:"Dicht",throws:"begint",tie:"Gelijk",draw:"Gelijkspel",party:"Big Show",highest:"Hoogste finish",thanks:"Welterusten",max:"Honderdtachtig",second:"alweer",third:"niet te stoppen",leaves:"rest",paused:"Bord pauzeert",become:"Raak je {bed} en je bent killer",own:"Raak je {bed}",mark:["Geen marks","mark","marks"],stroke:["Geen slagen","slag","slagen"],run:["Geen runs","run","runs"]}},Jl=i=>({...Wd.en,...Wd[String(i).slice(0,2)]});var b_=(i,e)=>e[((i.players?.[0]??i).seat-1)%e.length]??e[0],Zt=i=>i!=null;function Kl(i,e,t){let{game:n,match:s,visit:r}=i,o={...Jl(e.language),format:d=>e.number(d,1)},a=n.sides.map(d=>({key:d.key,name:d.name,color:b_(d,t.seats),up:d.up,won:d.won,out:d.out,score:Zt(d.score)?e.number(d.score):null,value:d.score,legs:d.legs,sets:d.sets,marks:d.marks,lives:d.lives,number:d.number,killer:d.killer,card:d.scorecard,left:d.left,done:d.done,average:d.players?.[0]?.average??null,mpr:d.players?.[0]?.mpr??null})),l=a.find(d=>d.up)??a.find(d=>d.won)??a[0],c={kind:n.kind,mode:n.mode,name:n.name,sides:a,up:l,alone:a.length===1,most:n.maxPlayers,legs:s!==null&&s.legsToWin>1,sets:s!==null&&s.setsToWin>1,over:n.over,note:n.note,short:n.shortNote,noteKind:n.noteKind??"info",stakes:as(i),result:s?.result??null,bust:r.bust,chips:[],advice:null,number:l?.score??null,label:"",stats:[],steps:null,target:null,next:n.next?.name??null,say:o},h=(d,v)=>Zt(v)&&v!=="\u2013"&&c.stats.push([d,String(v)]);Zt(r.scored)&&r.scored>0&&(c.gain=`+${e.number(r.scored)}`);let f=l?.average;if(Zt(f)&&h("\xD8",e.number(f,1)),Zt(l?.mpr)&&h("MPR",e.number(l.mpr,2)),n.route?.length&&!r.bust&&(c.chips=n.route.map(d=>e.bed(d))),Zt(n.target)&&(c.target=e.target(n.target)),n.mode==="x01")c.rows=null,n.rounds?c.steps={at:Math.min(n.round,n.rounds),of:n.rounds,label:o.round}:c.alone&&h(o.round,n.round),c.alone&&s&&h(e.t("score_legs"),l.legs);else if(n.mode==="cricket"){let d={any_bull:"B",any_double:"D",any_treble:"T",three_in_a_bed:"3\xD7"};c.rows=n.rows.map(v=>({name:v.name,short:d[v.target]??v.name,dead:v.dead,open:v.target===null})),c.aimRow=n.aimRow,c.lowest=n.lowestWins}else n.mode==="bull_off"?c.throws=n.throws.map(d=>({name:d.player.name,color:t.seats[(d.player.seat-1)%t.seats.length],bed:d.bed,text:Zt(d.distance)?`${e.number(d.distance,1)} mm`:d.bed?e.bed(d.bed):"",distance:d.distance,leads:d.leads,up:d.player.up})):n.mode==="party"?(Zt(n.rounds)&&(c.steps={at:Math.min(n.round,n.rounds),of:n.rounds,label:o[n.kind==="golf"?"hole":n.kind==="baseball"?"inning":"round"],more:n.playoff?e.t("playoff"):""}),(n.kind==="golf"||n.kind==="baseball")&&(c.card={of:n.rounds,at:n.round,now:r.scored,lowest:n.lowestWins}),n.kind==="gotcha"&&(h(o.goal,n.goal),Zt(l?.left)&&h(o.togo,l.left)),n.kind==="round_the_world"&&(c.steps={at:l?.done??0,of:n.targets,label:o.targets}),n.kind==="killer"&&(c.owners=Object.fromEntries(a.filter(d=>d.number&&!d.out).map(d=>[`D${d.number}`,d.color])),l?.killer&&(c.short=c.note.split(" \u2013 ").pop()))):n.mode==="training"?(n.plan&&(c.plan=n.plan),Zt(n.steps)&&(c.steps={at:Math.min(n.done+(n.over?0:1),n.steps),of:n.steps,label:""}),Zt(n.goal)?(c.number=e.number(n.remaining),c.label=`${o.finish} ${n.goal}`,h(o.visit,`${n.attempt.visit}/${n.attempt.visits}`)):Zt(n.points)&&(c.number=e.number(n.points)),Zt(n.hitRate)&&h(e.t("drill_hits"),e.percent(n.hitRate)),Zt(n.rate)&&h(o.rate,e.percent(n.rate)),Zt(n.average)&&h("\xD8",e.number(n.average,1)),Zt(n.thrown)&&h(o.darts,n.thrown),Zt(n.best)&&h(o.best,e.number(n.best)),n.success&&(c.good=!0)):c.target=Zt(n.target)?c.target:null;let u=i.darts.map(d=>e.bed(d.bed));c.slots=n.over&&!u.length?[]:[0,1,2].map(d=>u[d]??""),r.done&&!r.bust&&!c.result&&n.next&&!c.alone&&(c.note=c.short=`${o.next} \u25B6 ${n.next.name}`);let p=r.done||n.over?[]:c.chips.length?c.chips.slice(0,3-u.length):c.target?[c.target]:[];if(p.length&&(c.advice={beds:p,leaves:c.chips.length&&n.leaves?`${o.leaves} ${e.number(n.leaves)}`:""},c.kind==="killer"?Object.assign(c,{note:o.become.replace("{bed}",p[0]),short:o.own.replace("{bed}",p[0])}):c.noteKind==="aim"&&(c.note=c.short="")),c.shape=c.card?"card":c.rows?.length>8?"table":null,Ol(i)&&!c.result&&!n.over){let[d,...v]=o.paused.split(" ");Object.assign(c,{paused:!0,aimRow:-1,note:o.paused,short:o.paused,noteKind:"paused",advice:{beds:[d],leaves:v.join(" ")}})}return c}function Xd({game:i,match:e}){if(e?.stakes)return 1;if(i.mode==="x01"){let t=Math.min(...i.sides.map(n=>n.remaining));return i.leaves===0?.9:t<=60?.85:t<=110?.72:t<=170?.55:Math.max(0,.45-(t-170)/700)}return i.mode==="cricket"?Math.max(...i.sides.map(t=>t.marks.reduce((n,s)=>n+s,0)/(t.marks.length*3))):i.kind==="killer"?i.phase==="choose"?0:1-(i.sides.reduce((n,s)=>n+s.lives,0)-1)/(i.sides.length*3):i.kind==="gotcha"?Math.max(...i.sides.map(t=>1-t.left/i.goal)):i.kind==="round_the_world"?Math.max(...i.sides.map(t=>t.done/i.targets)):typeof i.rounds=="number"?Math.min(1,i.round/i.rounds):typeof i.steps=="number"?i.done/i.steps*.7:.3}var qd=[["layer1",.4],["layer2",.58],["layer3",.78]];var Qs={};Rp(Qs,{bust:()=>op,finish:()=>sp,half:()=>lp,leg:()=>ip,max:()=>Yd,out:()=>ap,ton:()=>rp,trick:()=>tp,walkon:()=>hc,winner:()=>Kd,word:()=>np});var jl=class{constructor(e){let t=(n,s,r,o={})=>new Pt({color:n,metalness:1,roughness:s,envMap:e.texture,envMapIntensity:r,...o});this.gold=t("#ffb03a",.13,1.25,{emissive:"#ff8a10",emissiveIntensity:.05}),this.goldSide=t("#8f4c0a",.26,.8),this.silver=t("#dfe5f0",.16,1.4,{emissive:"#8fa8ff",emissiveIntensity:.03}),this.silverSide=t("#666f82",.28,1),this.red=t("#ff3a2e",.24,1.3,{emissive:"#ff1a08",emissiveIntensity:.35}),this.redSide=t("#7a120c",.35,.9),this.black=t("#24262e",.3,1);for(let n of[this.gold,this.silver,this.red])n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOwn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOwn = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOwn; float mHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float mNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mHash(i), mHash(i + vec2(1., 0.)), f.x), mix(mHash(i + vec2(0., 1.)), mHash(i + vec2(1., 1.)), f.x), f.y); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness + .035 * mNoise(vOwn.xy * vec2(3., 120.)) + .03 * mNoise(vOwn.xy * 190.);").replace("#include <normal_fragment_maps>","normal = normalize(normal + (viewMatrix * vec4((vOwn.x - .45) * .16, (vOwn.y - .5) * .62, 0., 0.)).xyz * step(.5, abs(normal.z)) + vec3(mNoise(vOwn.xy * 4.) - .5, mNoise(vOwn.xy * 4. + 9.) - .5, 0.) * .03);")}}own(e){this.mine??=[this.silver.clone(),this.silverSide.clone()];let[t,n]=this.mine;return t.onBeforeCompile=this.silver.onBeforeCompile,t.color.set(e).lerp(new Ee("#ffffff"),.12),t.emissive.set(e),t.emissiveIntensity=.12,n.color.set(e).multiplyScalar(.4),this.mine}shine(e){for(let t of Object.values(this).flat())t.envMapRotation?.set?.(0,e,0)}destroy(){for(let e of Object.values(this).flat())e.dispose?.()}},Ql=class{constructor(e,t,{front:n,side:s,deep:r=.34,edge:o=.035,space:a=.03,steps:l=5}={}){this.group=new ne;let{signs:c,width:h}=e.line(t,a);this.width=h,this.letters=[];for(let{sign:f,x:u,width:p}of c){let d=e.body(f,{deep:r,edge:o,steps:l}),v=new ne;if(v.position.set(u+p/2-h/2,0,0),v.home=v.position.clone(),v.wide=p,d){let m=new Ve(d,[n,s??n]);m.position.set(-p/2,0,0),m.castShadow=!0,m.receiveShadow=!0,v.add(m)}this.letters.push(v),this.group.add(v)}}fit(e,t){return Math.min(t,e/Math.max(.5,this.width))}};var It=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),In=(i,e,t)=>It((i-e)/(t-e)),Ke=(i,e=0,t=1)=>{let n=In(i,e,t);return n*n*(3-2*n)},$e=(i,e=0,t=1,n=3)=>1-Math.pow(1-In(i,e,t),n),Lt=(i,e=0,t=1,n=3)=>Math.pow(In(i,e,t),n),Q=(i,e,t)=>i+(e-i)*t,pe=(i,e,t=6)=>i<e?0:Math.exp(-(i-e)*t),hs=(i,e,t,n=.12)=>{let s=In(i,e,t);if(s<.7)return Math.pow(s/.7,2);let r=(s-.7)/.3;return 1-Math.sin(r*Math.PI)*n},ec=class{constructor(e){this.stage=e,this.metals=new jl(e.world),this.paper=new oo(e.quality>2?1800:900),this.rain=new oo(e.quality>2?1300:600),this.rain.uniforms.mode.value=1,this.sparks=new ao(e.quality>2?1e3:500,8),this.more=new ao(e.quality>2?900:500,31),this.fire=new Vl(8),this.rays=new Hl,this.smoke=new Wl,this.things=[this.paper,this.rain,this.sparks,this.more,this.fire,this.rays,this.smoke];for(let t of this.things)e.scene.add(t.mesh);this.from=new F,this.to=new F}word(e,t="gold",n={}){return new Ql(this.stage.letters,e,{front:this.metals[t],side:this.metals[`${t}Side`],...n})}colors(...e){for(let t of[this.paper,this.rain])t.uniforms.colors.value.forEach((n,s)=>n.set(e[s%e.length]));this.smoke.uniforms.color.value.set(e[0])}clear(){for(let e of this.things)e.mesh.visible=!1}destroy(){for(let{mesh:e}of this.things)e.removeFromParent(),e.geometry.dispose(),e.material.dispose();this.metals.destroy()}};var M_=i=>{let e=i.filter(t=>t.x!==null&&t.x!==void 0);return e.length?[e.reduce((t,n)=>t+n.x,0)/e.length,e.reduce((t,n)=>t+n.y,0)/e.length]:[0,.606]};function Yd(i,{darts:e,name:t,color:n,count:s=1,version:r=0,record:o=null}){let{stage:a,set:l,desk:c}=i,{view:h,board:f}=a,u=r%3,p=i.wide,d=It(p/1.55,.5,1),v=l.word("180","gold",{deep:.42,edge:.045,space:.02}),m=Math.min(2.3,6.4*d/v.width);v.group.scale.setScalar(m),a.props.add(v.group),f.group.position.set(0,1.02,-.6),f.group.scale.setScalar(1.22);let[g,_]=M_(e),y=[g*1.22,1.02+_*1.22,-.6];i.pose(e,n,2),c.colors("#ffa51f",i.theme.second,!0),l.colors("#ffb52e","#fff4d6",n,"#ffd98a"),f.glow({T20:[3.2,1.5,.3,1]}),jn(a.wall,o??"180","#ffb63d");let b=[.98,1.52,1.78][u],M=[[b,b+.012,b+.024],[.56,1.04,b],[b,b,b]][u],S=13.6/d;return l.fire.set([[-4.6,-1.6,b],[4.6,-1.6,b+.03],[-3.1,-3.2,b+.13],[3.1,-3.2,b+.16],...s>1?[[-6,.4,b+.55],[6,.4,b+.6]]:[],...s>2?[[-4.6,-1.6,b+1.5],[4.6,-1.6,b+1.5]]:[]]),{long:6.4+(s-1)*.8,sounds:[[.1,"dart1"],[b-.86,"rise"],...u===1?M.slice(0,2).map(x=>[x,"boom"]):[],[b,`max${["",2,3][u]}`]],at(x){i.fly(2,e[2]??{bed:"T20",x:.03,y:.6},{part:It(x/.13),after:Math.max(0,x-.13),near:!0});let w=u===0?Lt(x,.3,b,2.2):u===1?x<.32?0:1:Lt(x,b-.3,b,2),C=x-b,E=C>0?C:0,R=[y[0]+.62-x*.35,y[1]-.42+x*.1,1.15-x*.12],N=[Math.sin(E*.24+.12)*3.1*(C>0?$e(C,0,1.4,2):0),.35+E*.17,S-1.4+1.4*$e(C,0,.7)-E*.18],I=C>1.75&&C<3.5;if(h.from.set(Q(R[0],N[0],w),Q(R[1],N[1],w),Q(R[2],N[2],w)),h.to.set(Q(y[0]-.05,0,w),Q(y[1]-.02,.62+E*.02,w),Q(y[2],0,w)),h.fov=Q(34,27,w)+5*pe(x,b,5),h.roll=Q(-.12,0,w)+Math.sin(E*.4)*.012,u===1&&x>.32&&C<0){let B=x<M[0]+.24?0:x<M[1]+.24?1:2,L=x-(B?M[B-1]+.24:.32),q=(B-1)*m*.78;h.from.set(q+(B-1)*1.6+L*.5,-1.2,7.4/d),h.to.set(q*.7,-.5,1.6),h.fov=34,h.roll=(B-1)*-.06}else if(u===2&&w<1){let B=Q(-.95,.95,Ke(x,.1,b)),L=[y[0]+Math.sin(B)*1.35,y[1]-.12+x*.08,y[2]+.28+Math.cos(B)*1.25];h.from.set(Q(L[0],N[0],w),Q(L[1],N[1],w),Q(L[2],N[2],w)),h.to.set(Q(y[0],0,w),Q(y[1],.62,w),Q(y[2]+.3,0,w)),h.fov=Q(36,27,w),h.roll=B*.12*(1-w)}if(I){let B=C-1.75,L=i.wide<1;h.from.set(1.5-B*.5,L?1.3+B*.1:-1.3+B*.06,(L?N[2]:16.4/d)-B*.3),h.to.set(.1,L?.35:.75,0),h.fov=27}else if(C>=3.5){let B=C-3.5,L=.62-B*.2;h.from.set(Math.sin(L)*10.5/d,-.7+B*.12,2.1+Math.cos(L)*9.2/d),h.to.set(0,-.15,1.6),h.fov=24,h.roll=-.03+B*.01}h.shake=.5*pe(x,.13,9)+2.6*pe(x,b,4.2)+(u===1?1.4*(pe(x,M[0],6)+pe(x,M[1],6)):0),v.letters.forEach((B,L)=>{let q=M[L]-.35+(u===1?.06:L*.03),W=Lt(x,q,M[L],2.4),j=pe(x,M[L],7)*Math.sin(Math.max(0,x-M[L])*34+L);B.position.y=Q(9,0,W)/m+j*.012,B.rotation.set((1-W)*-.9+j*.018,(1-W)*(L-1)*.5,0),B.visible=x>q-.05}),v.group.position.set(0,Y,2.1),l.metals.shine(1.1+E*.42+w),c.cue(x<b-.1?"leg":"party",{pace:x<b?7:16,more:x<b-.1?{key:7,keyWide:.4,close:.6,dark:.75,spot:0,exposure:1,env:.5,split:.004}:{exposure:1,env:.4,key:6,keyWide:.5,split:.0022,words:.6,wild:1},mode:C<1.75?"up":C<3.5?"people":"cross"}),c.kick=pe(x,b,5);let{set:U}=a.film;a.tubes.uniforms.kick.value=2.4*pe(x,b,1.7),U.shock.value=[.5,.36,.05+$e(C,0,.62,2)*1.3,C>0&&C<.62?.055*(1-C/.62):0],U.shock2.value=x>.13&&x<.5?[.5,.52,(x-.13)*2.2,.03*(1-(x-.13)/.37)]:[0,0,0,0],a.floor.uniforms.wave.value=[0,1.6,Math.max(0,C)*9,C>0?2.6*Math.exp(-C*2):0],f.crown.uniforms.hit.value=[0,x<b?x-.13:(x-b)%.95,1.6,.12*Ke(x,b,b+.2)],c.white=.32*pe(x,b,9),l.rays.uniforms.color.value.set("#7aa2ff"),l.rays.set(0,.9,-1.4,17,.2*Ke(x,b,b+.25)*(1-.45*In(x,2,4)),$e(C,0,.8));let z=u===1&&x<b?x>=M[1]?1:x>=M[0]?0:-1:-1;z>=0?l.sparks.burst((z-1)*m*.8,Y+.05,2.3,{fast:8,wide:1.4,fall:7,life:.8,way:[0,.7,.4],size:1.1}).at(x-M[z]):x<b?l.sparks.burst(y[0],y[1],y[2]+.06,{fast:3.6,wide:1.1,fall:u===2?.5:3,life:.7,size:.7}).at((x-.13)*(u===2?.2:1)):l.sparks.burst(0,Y+.1,2.3,{fast:11,wide:1.5,fall:7,life:1.5,way:[0,.8,.35],size:1.5}).at(C),l.smoke.uniforms.from.value.set(0,Y,2.2),l.smoke.at(C),l.fire.at(x),l.paper.at(C-.02),l.more.fountain([[-5.6,Y,.4],[5.6,Y,.4],[-7,Y,-2.4],[7,Y,-2.4]],{long:2.4+s,fast:9.5}).at(C-.28),(s>1||u===2||o)&&l.rain.at(C-.9),C>.7&&i.titles.third("max",t,n,[s>1?`${s} \xD7 180`:i.say.max],o)},end(){v.group.removeFromParent()}}}var tc=class{constructor(e,t){this.world=e,this.letters=t,this.paints=new Map,this.shapes=new Map}paint(e,{rough:t=.32,metal:n=0,light:s=.9,glow:r=0,double:o=!1,clear:a=0}={}){if(a){let l=this.paint2(e,t,n,s,r);return Object.assign(l,{transparent:!0,opacity:a,depthWrite:!1}),l}if(o){let l=this.paint2(this.golden?"#ffb03a":e,t,this.golden?1:n,s,r);return l.side=wt,l}return this.golden?this.paint2("#ffb03a",.16,1,1.25,0):this.paint2(e,t,n,s,r)}paint2(e,t,n,s,r){let o=[e,t,n,s,r].join();return this.paints.has(o)||this.paints.set(o,new Pt({color:e,roughness:t,metalness:n,envMap:this.world.texture,envMapIntensity:s,emissive:e,emissiveIntensity:r})),this.paints.get(o)}keep(e,t){return this.shapes.has(e)||this.shapes.set(e,t()),this.shapes.get(e)}mesh(e,t,[n,s,r]=[0,0,0],o=[0,0,0],a=1){let l=new Ve(e,t);return l.position.set(n,s,r),l.rotation.set(...o),Array.isArray(a)?l.scale.set(...a):l.scale.setScalar(a),l.castShadow=l.receiveShadow=!0,l}ball(e,t,n,s){return this.mesh(this.keep("ball",()=>new Pi(1,32,20)),t,n,void 0,Array.isArray(s)?s.map(r=>r*e):e*(s??1))}rod(e,t,n,s,r,o=e){return this.mesh(this.keep(`rod${(o/e).toFixed(2)}`,()=>new ln(o/e,1,1,24)),n,s,r,[e,t,e])}pill(e,t,n,s,r){return this.mesh(this.keep(`pill${(t/e).toFixed(1)}`,()=>new Ar(1,t/e,8,20)),n,s,r,e)}ring(e,t,n,s,r,o=Math.PI*2){return this.mesh(this.keep(`ring${(t/e).toFixed(2)}|${o}`,()=>new ji(1,t/e,14,48,o)),n,s,r,e)}box(e,t,n,s,r,o){return this.mesh(this.keep("box",()=>new mn(1,1,1)),s,r,o,[e,t,n])}slab(e,t,n,s,r,o,a){let l=this.keep(`slab${e}`,()=>{let c=new hi,h=[];s(c,()=>{let u=new Ji;return h.push(u),u}),c.holes.push(...h);let f=new Nr(c,{depth:Math.max(.001,t-n*2),bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:4,curveSegments:18,steps:1});return f.translate(0,0,-(t-n*2)/2),f});return this.mesh(l,r,o,a)}brick(e,t,n,s,r,o,a,l=Math.min(n,s)*.35){return this.slab(`${e}|${t}|${n}|${s}`,n,l,c=>fo(c,e-l*2,t-l*2,s-l),r,o,a)}turned(e,t,n,s,r){return this.mesh(this.keep(`turned${e}`,()=>new ui(t.map(([o,a])=>new ae(o,a)),36)),n,s,r)}eyes(e,t,{lid:n=null}={}){let s=new ne,r=this.paint2("#ffffff",.18,0,.7,.12),o=this.paint2("#08080a",.12,0,1,0);s.pupils=[],s.lids=[];for(let a of[-1,1]){let l=new ne;l.position.x=a*t*.5,l.add(this.ball(e,r,[0,0,0],[1,1.12,.62]));let c=new ne;if(c.add(this.ball(e*.46,o,[0,0,e*.5],[1,1.1,.5]),this.ball(e*.13,r,[e*.15,e*.2,e*.7],[1,1,.5])),l.add(c),n){let h=new Ve(this.keep("lid",()=>new Pi(1,28,12,0,Math.PI*2,0,Math.PI/2)),n);h.scale.set(e*1.08,e*1.2,e*.72),h.rotation.x=-1.2,l.add(h),s.lids.push(h)}s.pupils.push(c),s.add(l)}return s.look=(a,l)=>{for(let c of s.pupils)c.position.set(a*e*.42,l*e*.5,0)},s.shut=(a,l=0)=>s.lids.forEach((c,h)=>c.rotation.set(-1.35+a*1.5,0,(h?-1:1)*l)),s}sign(e,t,n,{deep:s=.06,edge:r=.012}={}){let o=new ne,{signs:a,width:l}=this.letters.line(e,.02);for(let{sign:c,x:h}of a){let f=this.letters.body(c,{deep:s,edge:r,steps:2});f&&o.add(this.mesh(f,n,[h-l/2,-.5,0]))}return o.scale.setScalar(t),o}destroy(){for(let e of[...this.paints.values(),...this.shapes.values()])e.dispose()}};function fo(i,e,t,n){let[s,r]=[e/2,t/2];i.moveTo(-s+n,-r),i.lineTo(s-n,-r),i.quadraticCurveTo(s,-r,s,-r+n),i.lineTo(s,r-n),i.quadraticCurveTo(s,r,s-n,r),i.lineTo(-s+n,r),i.quadraticCurveTo(-s,r,-s,r-n),i.lineTo(-s,-r+n),i.quadraticCurveTo(-s,-r,-s+n,-r)}function ki(i,{from:e,speed:t,floor:n,fall:s=9,bounce:r=.42,times:o=4}){let[a,l,c]=[e[1],t[1],Math.max(0,i)],[h,f]=[0,1];for(let u=0;;u+=1){let p=(l+Math.sqrt(Math.max(0,l*l+2*s*(a-n))))/s;if(c<=p||u>=o){let d=u>=o,v=d?n:a+l*c-.5*s*c*c;h+=d?0:c*f;let m=u===0?1:c/.12;return{x:e[0]+t[0]*h,y:v,z:e[2]+t[2]*h,press:u>0?Math.max(0,1-m)*Math.pow(r,u-1):0,rest:d,turn:h,bounced:u}}c-=p,h+=p*f,f*=.72,l=(s*p-l)*r,a=n}}var Tn=Math.PI*2,$d=(i,e,t=0)=>Math.sin(i*e+t);function S_(i,e,t="#ff3b3b"){let n=new ne,s=i.paint(t,{rough:.3}),r=i.paint("#17181d",{rough:.25}),o=i.paint("#ffb52e",{metal:1,rough:.14,light:1.4});if(e==="top"&&n.add(i.rod(.5,.06,r,[0,0,0]),i.rod(.3,.5,r,[0,.27,0]),i.rod(.31,.1,s,[0,.08,0])),e==="cap"&&n.add(i.ball(.32,s,[0,0,0],[1,.75,1]),i.brick(.42,.5,.05,.18,s,[0,0,.36],[Math.PI/2-.12,0,0])),e==="party"&&n.add(i.turned("cone",[[.28,0],[0,.72]],s),i.ball(.09,i.paint("#ffffff"),[0,.72,0])),e==="chef"&&n.add(i.rod(.27,.26,i.paint("#ffffff"),[0,.1,0]),i.ball(.36,i.paint("#ffffff"),[0,.36,0],[1,.62,1])),e==="crown"){n.add(i.turned("band",[[.3,0],[.33,0],[.36,.24],[.33,.24],[.3,0]],i.paint("#ffb52e",{metal:1,rough:.14,light:1.4,double:!0})));for(let a=0;a<6;a+=1){let l=a/6*Tn;n.add(i.turned("spike",[[.1,0],[0,.24]],o,[Math.sin(l)*.33,.2,Math.cos(l)*.33]),i.ball(.05,s,[Math.sin(l)*.35,.12,Math.cos(l)*.35]))}}return n}function Tt(i,{hair:e="#ff3b3b",glasses:t=!1,cheeks:n=!0,face:s="happy",hat:r=null}={}){let o=new ne,a=new ne;o.add(a);let l=i.paint("#f4f1ea",{rough:.24,light:.75}),c=i.paint("#17181d",{rough:.3}),h=i.paint("#c9ced8",{metal:1,rough:.18,light:1.2}),f=i.paint(e,{rough:.3});a.add(i.turned("tip",[[0,0],[.035,.1],[.05,.34],[.08,.36],[.08,.4],[0,.4]],h),i.turned("body",[[0,.36],[.12,.38],[.24,.5],[.33,.7],[.36,.92],[.32,1.12],[.2,1.26],[.1,1.31],[0,1.32]],l),i.rod(.075,.14,c,[0,1.36,0]));let u=_=>{_.moveTo(0,0),_.bezierCurveTo(.3,.06,.4,.28,.3,.56),_.bezierCurveTo(.2,.62,.06,.52,0,.4),_.lineTo(0,0)},p=new ne;p.position.y=1.38;for(let _ of[.35,Math.PI-.35,Math.PI/2+.2,-Math.PI/2-.2])p.add(i.slab("leaf",.05,.02,u,f,[0,0,0],[0,_,0]));a.add(p);let d=i.eyes(.115,.27,{lid:l});d.position.set(0,.98,.31),a.add(d);let v=i.ring(.1,.022,c,[0,.8,.335],[.1,0,Math.PI],Math.PI),m=i.ball(.07,c,[0,.76,.33],[1,1.25,.4]);if(m.visible=!1,a.add(v,m),s==="proud"&&v.scale.set(.13,.08,.1),r){let _=S_(i,r,e);_.position.y=r==="cap"?1.22:1.3,p.visible=r==="cap",a.add(_),o.hat=_}if(n)for(let _ of[-1,1])a.add(i.ball(.055,i.paint("#ff9d9d",{rough:.5}),[_*.225,.82,.27],[1,.7,.4]));if(t)for(let _ of[-1,1])a.add(i.ring(.14,.022,c,[_*.135,.98,.4]));let g=[-1,1].map(_=>{let y=new ne;return y.position.set(_*.31,.88,0),y.add(i.pill(.045,.24,l,[0,-.16,0]),i.ball(.075,l,[0,-.35,0])),y.side=_,a.add(y),y});return o.body=a,o.crest=p,o.eyes=d,o.arm=(_,y,b=0)=>g[_].rotation.set(-b,0,g[_].side*(.25+y*2.5)),o.both=(_,y)=>[0,1].forEach(b=>o.arm(b,_,y)),o.mouth=_=>{m.visible=_>.3,v.visible=!m.visible,m.scale.set(.07,.09*Math.max(.6,_),.03)},o.press=_=>a.scale.set(1+_*.45,1-_*.5,1+_*.45),o.both(0),o}var us=(i,e,t,n="#22242c")=>{let s=new ne;s.add(i.ring(e*.78,e*.24,i.paint(n,{rough:.55})),i.rod(e*.42,e*.3,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,0,0],[Math.PI/2,0,0]));for(let r=0;r<3;r+=1)s.add(i.box(e*1.3,e*.1,e*.1,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,0,0],[0,0,r*Math.PI/3]));return s.position.set(...t),s};function nc(i,e=1){let t=new ne,n=i.paint("#f4f6fb",{rough:.7,light:.6});for(let[s,r,o]of[[-.75,0,.42],[-.25,.2,.6],[.35,.12,.52],[.85,-.04,.36],[0,-.12,.5]])t.add(i.ball(o,n,[s,r,0]));return t.scale.setScalar(e),t}function ic(i,e,{w:t=1.6,h:n=.9,color:s="#ffffff",ink:r="#14151b",post:o=0,size:a=.56}={}){let l=new ne;o&&l.add(i.rod(.06,o,i.paint("#9aa1ad",{metal:1,rough:.3}),[0,o/2,-.06])),l.add(i.brick(t,n,.12,.14,i.paint(s,{rough:.35}),[0,o+n/2,0]));let c=i.sign(e,n*a,i.paint(r,{rough:.5}),{deep:.06,edge:.01});return c.position.set(0,o+n/2,.09),l.add(c),l}function sc(i,e,t,{w:n=1.7,h:s=3}={}){let r=new ne,o=i.paint("#f2ead9",{rough:.5});r.add(i.box(.18,s+.2,.3,o,[-n/2-.09,s/2,0]),i.box(.18,s+.2,.3,o,[n/2+.09,s/2,0]),i.box(n+.36,.2,.3,o,[0,s+.1,0])),r.add(i.box(n,s,.05,i.paint("#060608",{rough:.9}),[0,s/2,-.12]));let a=new ne;a.position.set(-n/2,0,.04),a.add(i.brick(n-.04,s-.04,.12,.06,i.paint(e,{rough:.3}),[n/2,s/2,0])),a.add(i.ball(.09,i.paint("#ffc94d",{metal:1,rough:.2}),[n-.22,s*.46,.12]));let l=i.sign(t,.5,i.paint("#ffffff",{rough:.4}));return l.position.set(n/2,s*.76,.1),a.add(l),r.add(a),r.leaf=a,r}function po(i,e,t){let n=new ne,s=i.paint(e,{rough:.12,light:1.1});if(n.skin=i.turned("balloon",[[0,-1.02],[.1,-.98],[.5,-.72],[.9,-.2],[.98,.25],[.8,.72],[.45,.96],[0,1.04]],s),n.add(n.skin,i.turned("knot",[[0,-1.2],[.14,-1.18],[.05,-1.04],[.06,-.98],[0,-.98]],s)),t){let r=i.sign(t,.7,i.paint("#ffffff",{rough:.4}));r.position.set(0,.2,.96),n.add(r)}return n}function rc(i){let e=i.paint("#dfe4ea",{metal:1,rough:.12,light:1.5}),t=i.paint("#17181d",{rough:.35}),n=i.paint("#e8332a",{rough:.22}),s=new ne;s.add(i.brick(2.5,1.55,1.3,.5,n,[0,.95,0]),i.brick(2.62,.3,1.42,.14,e,[0,.28,0]),i.brick(1.9,.2,.86,.1,e,[0,1.68,0]),i.box(1.7,.03,.2,t,[0,1.785,.2]),i.box(1.7,.03,.2,t,[0,1.785,-.2]),i.box(.08,.7,.12,t,[1.26,1.05,0]),i.rod(.1,.12,t,[-.9,.08,.45]),i.rod(.1,.12,t,[.9,.08,.45]));let r=i.brick(.34,.16,.3,.07,e,[1.42,.8,0]),o=i.eyes(.25,.62,{lid:n});return o.position.set(0,1.14,.68),s.add(r,o,i.ring(.22,.035,t,[0,.8,.67],[0,0,Math.PI],Math.PI)),{one:s,lever:r,eyes:o}}function mo(i,e){let t=new ne,n=i.paint("#d99a52",{rough:.5}),s=i.paint("#17181d",{rough:.3}),r=i.paint("#8a5526",{rough:.5}),o=new ne,a=i.eyes(.17,.46,{lid:n});a.position.set(0,.2,.52);let l=[-1,1].map(u=>{let p=i.pill(.17,.42,r,[u*.62,.02,0],[0,0,u*.35]);return o.add(p),p}),c=Tt(i,e);c.scale.setScalar(.62),c.position.set(-.55,-.28,.86),c.rotation.z=-Math.PI/2,o.add(i.ball(.66,n,[0,.08,0],[1,.95,.9]),i.ball(.36,i.paint("#f3dcb8",{rough:.5}),[0,-.18,.5],[1,.78,.9]),i.ball(.12,s,[0,-.02,.84],[1.2,.85,.8]),a,c),o.position.set(0,1.5,.75);let h=new ne;h.position.set(0,1.15,-.95),h.add(i.pill(.09,.6,n,[0,.35,0]));let f=[[-.36,.55],[.36,.55],[-.36,-.6],[.36,-.6]].map(([u,p])=>{let d=i.pill(.15,.4,n,[u,.36,p]);return t.add(d),d});return t.add(i.pill(.52,1,n,[0,.95,-.1],[Math.PI/2,0,0]),i.ring(.42,.07,i.paint("#ff3b3b"),[0,1.22,.5],[1.1,0,0]),o,h),{one:t,head:o,eyes:a,ears:l,hero:c,tail:h,legs:f}}function oc(i){let e=new ne,t=i.paint("#6b3b1f",{rough:.45}),n=i.paint("#f4ead2",{rough:.25}),s=i.paint("#ff9db0",{rough:.3}),r=i.paint("#17181d",{rough:.4}),o=new ne,a=i.eyes(.17,.52,{lid:t});a.position.set(0,.24,.6),o.add(i.ball(.72,t,[0,0,0],[1,1.05,.9]),i.ball(.46,s,[0,-.42,.42],[1.1,.72,.7]),i.ball(.09,r,[-.18,-.38,.72],[1,1.2,.6]),i.ball(.09,r,[.18,-.38,.72],[1,1.2,.6]),i.ring(.17,.035,i.paint("#ffc933",{metal:1,rough:.15}),[0,-.62,.7]),a);for(let c of[-1,1])o.add(i.turned("horn2",[[0,.95],[.07,.7],[.14,.3],[.16,0],[0,0]],n,[c*.56,.5,0],[.1,0,c*-.95])),o.add(i.ball(.2,t,[c*.82,.2,0],[1.5,.7,.6]));o.position.set(0,1.55,1.25);let l=[[-.5,.75],[.5,.75],[-.5,-.85],[.5,-.85]].map(([c,h])=>{let f=new ne;return f.position.set(c,.85,h),f.add(i.pill(.2,.55,t,[0,-.35,0]),i.rod(.21,.18,r,[0,-.76,0])),e.add(f),f});return e.add(i.ball(1,t,[0,1.45,-.1],[.92,.85,1.35]),o),{one:e,head:o,eyes:a,legs:l}}function go(i){let e=new ne,t=i.paint("#e2b070",{rough:.25}),n=i.paint("#a8552b",{rough:.2}),s=[-1,1].map(o=>{let a=new ne;return a.position.set(1.25,.85,o*.2),a.add(i.pill(.06,.6,t,[0,.3,0])),e.add(a),a}),r=s.map(o=>{let a=i.eyes(.17,.001,{lid:t});return a.children[1].visible=!1,a.position.set(0,.7,.05),a.rotation.y=.6,o.add(a),a});e.add(i.pill(.34,2,t,[0,.3,0],[0,0,Math.PI/2]),i.ball(.42,t,[1.15,.6,0],[.9,1.1,.8]),i.ball(.95,n,[-.25,1.15,0],[1,1,.62]));for(let o=0;o<3;o+=1)e.add(i.ring(.72-o*.24,.07,i.paint("#6e3216",{rough:.3}),[-.25,1.15,.42+o*.07]));return{one:e,stalks:s,eyes:r}}function vo(i){let e=i.paint("#ffd21f",{rough:.16,light:1}),t=new ne,n=i.eyes(.13,.36,{lid:e});return n.position.set(.08,1.12,.36),t.add(i.ball(.72,e,[-.1,.35,0],[1.2,.8,.95]),i.ball(.46,e,[.05,1,.1]),i.brick(.42,.14,.4,.07,i.paint("#ff7a1a",{rough:.25}),[.06,.92,.58]),n,i.ball(.26,e,[-.95,.62,0],[1,.7,.8])),{one:t,eyes:n}}function ac(i){let e=i.paint("#ff2412",{rough:.12,light:1.1}),t=new ne,n=i.eyes(.15,.36,{lid:e});n.position.set(0,1.45,.42);let s=new ne,r=i.paint("#101116",{rough:.05,light:1.8});return s.add(i.brick(.42,.26,.08,.1,r,[-.24,0,0]),i.brick(.42,.26,.08,.1,r,[.24,0,0]),i.box(.2,.05,.05,r,[0,.05,0])),s.position.set(0,1.45,.62),t.add(i.turned("chili",[[0,0],[.12,.16],[.3,.6],[.46,1.2],[.5,1.6],[.36,1.95],[0,2.02]],e),i.turned("stem",[[.3,0],[.12,.1],[.07,.4],[0,.42]],i.paint("#2fa34a"),[0,1.95,0],[0,0,.2]),n,s,i.ring(.14,.026,r,[0,1.12,.46],[0,0,Math.PI],Math.PI)),t.shades=s,t.eyes=n,t}function lc(i,e){let t=i.paint("#17181d",{rough:.35}),n=new ne,s=i.paint(e,{rough:.22}),r=new ne,o=i.sign("20",.92,i.paint("#17181d",{rough:.4}));o.position.set(0,.24,.26);let a=i.eyes(.13,.36,{lid:s});a.position.set(0,-.42,.24),r.add(i.rod(.98,.42,s,[0,0,0],[Math.PI/2,0,0]),o,a,i.ring(.13,.024,t,[0,-.6,.24],[0,0,Math.PI],Math.PI)),r.position.y=1.55;let l=[-1,1].map(h=>{let f=new ne;return f.position.set(h*.4,-.86,0),f.add(i.pill(.07,.42,t,[0,-.24,0]),i.ball(.17,t,[0,-.52,.07],[1,.62,1.5])),r.add(f),f}),c=[-1,1].map(h=>{let f=new ne;return f.position.set(h*.94,0,0),f.add(i.pill(.06,.4,t,[h*.26,0,0],[0,0,Math.PI/2]),i.ball(.13,i.paint("#ffffff"),[h*.56,0,0])),r.add(f),f});return n.add(r),{one:n,body:r,legs:l,arms:c,eyes:a}}function xo(i,{rocket:e=!1}={}){let t=new ne,n=i.paint("#5fae3f",{rough:.35}),s=i.paint("#2e7d4f",{rough:.2}),r=new ne,o=i.eyes(.15,.36,{lid:n});o.position.set(.2,.22,0),o.rotation.y=Math.PI/2-.5,r.add(i.ball(.34,n,[0,0,0],[1.1,.95,1]),o),r.position.set(1.35,.72,0);let a=[[-.7,.55],[.7,.55],[-.7,-.55],[.7,-.55]].map(([l,c])=>i.ball(.24,n,[l,.2,c],[1,.85,1]));return t.add(i.ball(1,s,[0,.42,0],[1.15,.85,.95]),i.ring(1.04,.1,n,[0,.42,0],[Math.PI/2,0,0]),r,...a),e&&t.add(i.pill(.28,1.4,i.paint("#e9edf4",{rough:.2}),[-.2,1.5,0],[0,0,Math.PI/2]),i.turned("nose",[[.28,0],[.2,.3],[0,.6]],i.paint("#ff3b3b"),[.72,1.5,0],[0,0,-Math.PI/2])),{one:t,move(l,c=0){a.forEach((h,f)=>h.position.x=(f%2?.7:-.7)+$d(l,6,f*1.6)*.12),r.position.y=.72+$d(l,3)*.04,r.rotation.y=c*.9,o.shut(.45-c*.45)}}}var En=(i,e,t=0)=>Math.sin(i*e+t),cc={breakfast:i=>{let{one:e,eyes:t,lever:n}=rc(i);return{one:e,size:.62,room:1.75,idle:s=>(t.look(0,.2),n.position.y=.8+.3*Math.max(0,En(s,5)))}},lonely_one:i=>{let{one:e,stalks:t,eyes:n}=go(i);return{one:e,size:.66,room:2,turn:-.9,idle:s=>(t.forEach((r,o)=>r.rotation.z=En(s,4,o*2)*.16),n.forEach(r=>r.look(.3,.2)))}},serial_bust:i=>{let{one:e,eyes:t}=vo(i),n=new ne().add(e);return e.position.y=.3,{one:n,size:.95,room:1.7,idle:s=>(t.look(0,0),e.rotation.z=En(s,6)*.1)}},cheer_up:i=>{let{one:e,tail:t,hero:n,eyes:s}=mo(i,{});return n.visible=!1,{one:e,size:.78,room:1.6,idle:r=>(s.look(0,.1),t.rotation.set(-.5,0,En(r,24)*.7))}},both_bulls:i=>{let{one:e,eyes:t}=oc(i);return{one:e,size:.62,room:1.6,idle:()=>t.shut(.3,.2)}},overtake:i=>{let{one:e,move:t}=xo(i);return{one:e,size:.72,room:1.9,turn:-.7,idle:n=>t(n*.5)}},all_red:i=>{let e=ac(i);return{one:e,size:.8,room:1.2,idle:t=>e.shades.rotation.z=En(t,3)*.05}},three_twenties:i=>{let{one:e,legs:t,arms:n,eyes:s}=lc(i,"#ff7ab8");return{one:e,size:.66,room:1.7,idle:r=>(t.forEach((o,a)=>o.rotation.z=Math.max(0,En(r,6,a*Math.PI))*.4),n.forEach((o,a)=>o.rotation.z=(a?1:-1)*(.3+.2*En(r,6))),s.shut(0))}},best_so_far:i=>{let e=po(i,"#ff3b52"),t=i.eyes(.17,.46);return t.position.set(0,.25,.93),e.add(t),e.position.y=1.6,{one:new ne().add(e),size:.78,room:1.5,idle:n=>e.position.y=1.6+En(n,2.4)*.12}}};Object.assign(cc,{comeback:cc.overtake,crash:cc.best_so_far,sandwich:null});var Zd=(i,e,t=1)=>{let n=Tt(i,e);return{one:n,size:t,room:1.15,hero:n,idle:(s,r)=>(n.both(.85+En(s,11,r)*.18),n.eyes.look(En(s,1.3,r)*.4,.1))}};function Jd(i,{guests:e=[],color:t,own:n}){let{toys:s,stage:r,theme:o}=i;s.golden=!1;let a=new Set,l=[];for(let _ of e){let y=cc[_];!y||a.has(y)||(a.add(y),l.push(y(s)))}for(let _ of o.seats){if(l.length>=4)break;_!==t&&l.push(Zd(s,{hair:_}))}let c=Zd(s,{...n,hair:t,hat:"crown"},1.32),h=i.wide>1.5?6:i.wide>.9?4:2,f=l.slice(0,h),u=Math.ceil(f.length/2),p=[...f.slice(0,u),c,...f.slice(u)],d=p.reduce((_,y)=>_+y.room,0),v=-d/2;p.forEach((_,y)=>{_.x=v+_.room/2,v+=_.room,_.side=_===c?0:y<u?-1:1,_.z=3.5-Math.abs(_.x)*.12+(_===c?.35:0),_.one.scale.setScalar(_.size),_.one.visible=!1,r.props.add(_.one)});let m=Math.max(.46,Math.min(1,i.wide/1.55)),g=Math.min(1,(11.4/m-3.5)*2*Math.tan(13*Math.PI/180)*i.wide*.97/d);return{at(_){return p.forEach((y,b)=>{let{one:M,side:S}=y,x=y===c?.9:.12*Math.abs(b-u)+.1,w=$e(_,x,x+1.15,1.5);M.visible=_>x;let C=w<1,E=C?Math.abs(En(_,13,b))*.28:Math.abs(En(_,5,b))*.04,R=Ke(_,2.3,2.55)-Ke(_,3,3.3)+Ke(_,3.95,4.2)-Ke(_,4.7,5);M.position.set(y.x*g+S*(1-w)*8,Y+E*(1-R)+(S?0:(1-w)*5),y.z),M.scale.setScalar(y.size*g),M.rotation.set(y.hero?0:R*.42,C?-S*1.1:(y.turn??0)+En(_,1.6,b)*.08,0),y.idle(_,b),y.hero&&(M.body.rotation.x=R*.8,R>.1&&M.both(.3,.5),M.eyes.shut(R*.8))}),It(_/1.2)},end(){for(let{one:_}of p)_.removeFromParent()}}}function Kd(i,{darts:e,names:t,color:n,line:s="",record:r=null,guests:o=[],own:a={}}){let{stage:l,set:c,desk:h}=i,{view:f,board:u}=l,p=i.wide,d=It(p/1.55,.46,1),v=t.length>1?t.slice(0,2):w_(t[0]),m=v.map(L=>c.word(L.toLocaleUpperCase(),"gold",{deep:.36,edge:.04})),g=8.6*d,_=Math.min(...m.map(L=>L.fit(g,v.length>1?1.45:2.25)));m.forEach((L,q)=>{L.group.scale.setScalar(_),L.group.position.set(0,Y+(m.length-1-q)*_*1.1,1.6-q*.12),l.props.add(L.group)});let y=Math.max(...m.map(L=>L.width*_)),b=Math.max(11.4/d,1.6+y*.54/(Math.tan(13*Math.PI/180)*p)),M=m.flatMap(L=>L.letters),S=_*(1+(m.length-1)*1.1);u.group.position.set(0,Math.max(1.35,Y+S+.95),-2.6),u.group.scale.setScalar(1.05),i.pose(e,n,3);let x=e.length-1;h.colors("#ffa51f",i.theme.second,!0),c.colors("#ffb52e","#fff4d6",n,"#ffd98a"),jn(l.wall,v.join(" "),"#ffb63d"),u.glow({});let w=.14,C=.95,E=Math.min(.2,1.5/M.length),R=C+E*M.length+.25,N=13.2/d;c.fire.set([[-5.4,-1,R],[5.4,-1,R+.04],[-3.8,-3.4,R+.16],[3.8,-3.4,R+.2],[-5.4,-1,R+2.4],[5.4,-1,R+2.44],[-3.8,-3.4,R+2.6],[3.8,-3.4,R+2.64]]);let I=u.group.position,U=e[x]?.x===null||!e[x]?[0,0]:[e[x].x,e[x].y],z=R+4.35,B=Jd(i,{guests:o,color:n,own:a});return{sounds:[[w,"dart2"],[w,"boom"],...M.map((L,q)=>[C+q*E,"boom",{volume:.4+.3*q/M.length}]),[R-.04,"win"]],long:R+11.8,done:R,letters:M.length,at(L){let q=L<C-.05,[W,j]=[I.x+U[0]*1.05,I.y+U[1]*1.05];e[x]&&i.fly(x,e[x],{part:It(L/w),after:Math.max(0,L-w),near:!0});let ie=L-R,Se=Math.max(0,ie);if(q)f.from.set(W+.5-L*.2,j-.35,I.z+1.35+.5*$e(L,w,C)),f.to.set(W,j,I.z),f.fov=34,f.roll=-.1+L*.05;else{let ce=Ke(L,C,R+.35),Ne=Q(-.75,0,ce)+Math.sin(Se*.2)*.3,at=Q(6.4/d,N,$e(L,R-.5,R+1.6,2.4))-Se*.1;f.from.set(Math.sin(Ne)*at,Q(-1.2,.25,ce)+Se*.13,1.6+Math.cos(Ne)*at),f.to.set(Q(-1.5*d,0,ce),Q(-.8,.12,ce),Q(1.6,0,ce)),f.fov=Q(34,27,ce)+4*pe(L,R,4),f.roll=Q(-.07,0,ce)+Math.sin(Se*.3)*.01}let ze=.6*pe(L,w,8)+1.8*pe(L,R,3.4);M.forEach((ce,Ne)=>{let at=C+Ne*E,Oe=Lt(L,at-.26,at,2.2),Qe=pe(L,at,7)*Math.sin(Math.max(0,L-at)*36);ce.visible=L>at-.26,ce.position.y=(1-Oe)*(6/_)+Qe*.02+.028*pe(L,R,5)*Math.sin(L*40+Ne),ce.rotation.set(-(1-Oe)*.8+Qe*.03,(1-Oe)*.7,0),ze+=.55*pe(L,at,9)}),f.shake=ze,c.metals.shine(.6+L*.34);let $=L>R-.05,ue=Ke(L,z,z+1.4),fe=Ke(L,R+9.6,R+11.6);ue>0&&(f.from.set(Q(f.from.x,.9-(L-z)*.12,ue),Q(f.from.y,-.75,ue),Q(f.from.z,b,ue)),f.to.set(0,Q(f.to.y,v.length>1?.1:-.45,ue),Q(f.to.z,2.4,ue)),f.fov=Q(f.fov,26,ue)),B.at(L-z),h.cue(q?"match":$?"party":"leg",{pace:$?fe>0?1.4:14:9,more:q?{spot:0,keyWide:.3,dark:.8,exposure:1}:$?{env:Q(.42,.3,fe),words:Q(.5,0,fe),beams:Q(.85,.12,fe),wall:Q(.55,.1,fe),tubes:Q(1.5,.15,fe),people:Q(1.3,.12,fe),wild:Q(1,.1,fe),fog:Q(.4,.2,fe),rings:Q(1.6,.5,fe)}:{key:5,keyWide:.4,close:0,env:.5,dark:.35,people:.3,wild:.4,beams:.3,tubes:.3},mode:ie<2?"up":ie<4.4?"people":"cross"}),h.white=.22*pe(L,w,10)+.3*pe(L,R,8),l.tubes.uniforms.kick.value=2.2*pe(L,R,1.6);let{set:Be}=l.film;if(Be.shock.value=[.5,.4,.05+$e(ie,0,.7,2)*1.3,ie>0&&ie<.7?.05*(1-ie/.7):0],Be.shock2.value=L>w&&L<.55?[.5,.5,(L-w)*2,.035*(1-(L-w)/.41)]:[0,0,0,0],l.floor.uniforms.wave.value=[0,1.6,Se*9,ie>0?2.6*Math.exp(-ie*2):0],u.crown.uniforms.hit.value=[0,L<R?Math.max(0,L-w):ie%.95,1.5,.1*Ke(L,R,R+.3)*(1-fe)],c.rays.uniforms.color.value.set("#7aa2ff"),c.rays.set(0,I.y-.5,-3.4,19,.2*Ke(L,R,R+.3)*(1-fe),$e(ie,0,.9)),q)c.sparks.burst(W,j,I.z+.06,{fast:4,wide:1.1,fall:3,life:.8,size:.7}).at(L-w);else{let ce=Math.min(M.length-1,Math.max(0,Math.floor((L-C)/E))),Ne=M[ce],at=m.find(Oe=>Oe.letters.includes(Ne));L<R?c.sparks.burst(Ne.position.x*_,at.group.position.y+.05,2,{fast:6,wide:1.2,fall:7,life:.7,way:[0,.7,.6]}).at(L-(C+ce*E)):c.sparks.burst(0,Y+.1,2.2,{fast:12,wide:1.6,fall:7,life:1.5,way:[0,.8,.3],size:1.4}).at(ie)}c.smoke.uniforms.from.value.set(0,Y,1.9),c.smoke.at(ie),c.fire.at(L),c.paper.at(ie-.03),c.rain.at(ie-1.1),c.more.fountain([[-6.4,Y,.6],[6.4,Y,.6],[-7.6,Y,-2.2],[7.6,Y,-2.2],[-4.6,Y,-4],[4.6,Y,-4]],{long:5.2,fast:10}).at(ie-.2),ie>4.2?i.titles.off():ie>1.2&&i.titles.third("winner",i.say.winner,"#ffb52e",[s],r)},end(){for(let L of m)L.group.removeFromParent();B.end()}}}function w_(i){let e=String(i).trim(),t=e.split(/[\s-]+/);if([...e].length<11||t.length<2)return[e];let n=[e,""],s=1/0;for(let r=1;r<t.length;r+=1){let[o,a]=[t.slice(0,r).join(" "),t.slice(r).join(" ")];Math.max(o.length,a.length)<s&&(s=Math.max(o.length,a.length),n=[o,a])}return n}var le=(i,e,t=0)=>Math.sin(i*e+t),vi=(i,e,t)=>{let n=i/e%1;return{y:t*4*n*(1-n),press:Math.max(0,1-Math.min(n,1-n)*9)*.5}};function A_({toys:i,board:e,on:t,all:n,own:s,times:r=1}){let{one:o,lever:a,eyes:l}=rc(i);o.position.set(-2.5,Y,2.2),o.rotation.y=.32,e.position.x=1.5;let c=["2","6"].map(g=>{let _=new ne,y=M=>S=>{S.moveTo(-.62*M,-.72*M),S.lineTo(.62*M,-.72*M),S.quadraticCurveTo(.7*M,-.72*M,.7*M,-.6*M),S.lineTo(.68*M,.24*M),S.bezierCurveTo(1.02*M,.42*M,.86*M,.92*M,.42*M,.86*M),S.quadraticCurveTo(0,.98*M,-.42*M,.86*M),S.bezierCurveTo(-.86*M,.92*M,-1.02*M,.42*M,-.68*M,.24*M),S.lineTo(-.7*M,-.6*M),S.quadraticCurveTo(-.7*M,-.72*M,-.62*M,-.72*M)},b=i.sign(g,.92,i.paint("#2b1206",{rough:.8,light:.3}),{deep:.04,edge:.01});return b.position.set(0,.04,.125),_.add(i.slab("crust",.24,.05,y(.94),i.paint("#a8611c",{rough:.62,light:.5})),i.slab("crumb",.25,.03,y(.86),i.paint("#e9b364",{rough:.78,light:.45})),b),n.add(_),_}),h=new ne,f=i.paint("#ff8a00",{rough:.1,light:1.1}),u=i.eyes(.115,.25,{lid:f});u.position.set(0,.07,.3),h.add(i.slab("egg",.12,.055,T_,i.paint("#e9e4d8",{rough:.16,light:.8})),i.ball(.4,f,[0,0,.08],[1,1,.62]),u),t(e,h),n.add(o);let p=[],d=(g,_,y,b)=>{g.at=[_,y,b],p.push(g),n.add(g)};if(r>1){let g=new ne,_=i.paint("#f3f5fa",{rough:.12}),y=i.eyes(.13,.34,{lid:_});y.position.set(0,.5,.52),g.add(i.turned("cup2",[[0,0],[.38,0],[.52,.2],[.56,.95],[.5,.95],[.46,.85],[0,.82]],_),i.ring(.24,.07,_,[.62,.5,0]),i.rod(.47,.02,i.paint("#4a2412",{rough:.1}),[0,.86,0]),i.rod(.85,.07,_,[0,0,0]),y),d(g,-.5,3.4,.5)}if(r>2){let g=new ne;for(let b=0;b<5;b+=1)g.add(i.rod(.72-b%2*.05,.17,i.paint("#e2a04a",{rough:.5}),[b%2*.05,.12+b*.17,0]));g.add(i.brick(.34,.34,.14,.05,i.paint("#ffe27a",{rough:.2}),[0,1,0],[Math.PI/2,0,.4]),i.rod(.95,.06,i.paint("#f3f5fa"),[0,0,0])),d(g,1.15,3.5,.72);let _=new ne;_.add(i.turned("juice",[[0,.12],[.56,.12],[.7,1.35],[0,1.4]],i.paint("#ff8a1f",{rough:.1})),i.rod(.05,2.1,i.paint("#ff3b3b"),[.25,1.5,-.2],[0,0,.3])),_.scale.setScalar(.8),d(_,2.75,2.9,.92);let y=Tt(i,{...s,hat:"chef"});y.scale.setScalar(1.15),d(y,4.1,2.4,.3),y.both(.9)}let v=.86,m=.62;return{sounds:[[.05,"ding"],[m,"splat"],[1.95,"thud"]],at(g){let _=pe(g,.06,5);for(let S of p){let[x,w,C]=S.at;S.position.set(x,Q(7,Y,hs(g,C,C+.4,.05)),w)}o.scale.set(v*(1+_*.12),v*(1-_*.2*Math.cos(g*26)),v*(1+_*.12)),a.position.y=Q(.62,1.3,$e(g,.03,.1)),c.forEach((S,x)=>{let w=x?1:-1,C=ki((g-.06)*.92,{from:[-2.5+w*.4,Y+1.3,2.2-w*.2],speed:[w*1.35+.35,4.9,-.3],floor:Y+.16,fall:5.2,bounce:.3,times:3}),E=C.bounced>0?Ke(g,1.75,2.05):0;S.position.set(C.x,Math.max(C.y+.55*(1-E),Y+.14),C.z),S.rotation.set(Q(le(g,2.2,x)*.22,-Math.PI/2,E),le(g,1.9,x*2)*.35*(1-E),w*-.16*(1-E)+w*.4*E)});let y=Lt(g,.18,m,1.4),b=Ke(g,.95,2.6)*.34,M=pe(g,m,7);return h.position.set(Q(6,0,y),Q(-1.5,0,y)+Math.sin(y*Math.PI)*1.6-b,Q(5,.06,y)),h.rotation.set(0,(1-y)*5,(1-y)*3),h.scale.set(1+M*.32,1+M*.32+b*.3,g<m?1.6:1-M*.45),u.look(le(g,3)*.5,g>1?-.5:.2),u.shut(g<m?0:.35+.5*pe(g,m,4)),l.look(g<1.4?.1:.7,g<1.4?.9:.35),l.shut(pe(g,.06,8)*.9+.95*(pe(g,1.55,9)+pe(g,1.85,9))),{shake:.5*pe(g,.06,9)+.9*pe(g,m,8),shock:m}}}}var T_=i=>{let t=s=>{let r=s/11*Tn,o=1+.11*Math.sin(r*2+.6)+.07*Math.cos(r*3)+.06*Math.sin(r*5+1);return[o*Math.cos(r),o*Math.sin(r)]},n=(s,r)=>[(s[0]+r[0])/2,(s[1]+r[1])/2];i.moveTo(...n(t(0),t(1)));for(let s=1;s<=11;s+=1)i.quadraticCurveTo(...t(s),...n(t(s),t(s+1)))};function E_({toys:i,all:e,color:t,title2:n,own:s}){let r=new ne,o=i.paint("#e8332a",{rough:.25}),a=i.paint("#ffc933",{rough:.3}),l=i.paint("#1b1c22",{rough:.4});r.add(i.pill(.42,1.9,o,[0,0,0],[0,0,Math.PI/2]),i.brick(.9,3.6,.1,.3,a,[.35,-.28,0],[Math.PI/2,0,0]),i.brick(.9,3.6,.1,.3,a,[.45,.72,0],[Math.PI/2,0,0]),i.brick(.5,1.3,.08,.18,a,[-1.35,.1,0],[Math.PI/2,0,0]),i.brick(.55,.75,.08,.2,o,[-1.35,.5,0]),i.rod(.05,.3,l,[1.5,0,0],[0,0,Math.PI/2]));for(let d of[-1.2,1.2])r.add(i.rod(.035,1,l,[.4,.22,d]));for(let d of[-.45,.45])r.add(us(i,.2,[.55,-.72,d]));let c=new ne;c.add(i.brick(.12,1.5,.06,.05,l,[0,0,0])),c.position.set(1.62,0,0),c.rotation.y=Math.PI/2;let h=Tt(i,{...s,glasses:!0});h.scale.setScalar(.86),h.position.set(-.3,.12,0),h.rotation.y=Math.PI/2,r.add(c,h);let f=ic(i,n,{w:Math.max(2.6,n.length*.62),h:.9,color:"#fff6dc",size:.6}),u=i.rod(.015,1.2,l,[0,0,0],[0,0,Math.PI/2]),p=Math.max(2.6,n.length*.62);return e.add(r,f,u),{sounds:[[0,"motor"],[.6,"whoosh"]],camera:{from:[.4,-.4,13],to:[0,.4,0],fov:29},at(d){let v=N=>{let I=-.9+N*2.6;return[Math.sin(I)*5.6,.7+Math.sin(I*1.7+.5)*1.1,1.2+Math.cos(I)*2.6]},m=d/2.6,[g,_,y]=v(m),[b,M,S]=v(m+.02);r.position.set(g,_,y),r.rotation.set(0,-Math.atan2(S-y,b-g),Math.atan2(M-_,Math.hypot(b-g,S-y)),"YZX"),r.rotation.x=-.35+(d>1.3?Lt(d,1.3,1.95,1)*Tn:0)+le(d,7)*.05,r.rotation.order="YZX",c.rotation.x=d*60;let[x,w,C]=v(m-.2-p*.022),[E,,R]=v(m-.16-p*.022);return f.position.set(x,w-.5+le(d,5)*.06,C),f.rotation.set(0,-Math.atan2(R-C,E-x),le(d,5.5)*.06),u.position.set((g+x+p*.3)/2-.4,(_+w)/2-.02,(y+C)/2),u.visible=!1,h.both(.75+le(d,12)*.2,.2),h.mouth(1),h.eyes.look(.4,.2),{shake:.12}}}}function C_({toys:i,all:e,v:t,own:n}){let s=new ne,r=i.paint("#ff3b3b",{rough:.25}),o=[us(i,.62,[-1.5,.62,0]),us(i,.62,[1.5,.62,0])];s.add(...o,i.rod(.07,3,r,[0,.62,0],[0,0,Math.PI/2]),i.rod(.07,1.8,r,[-.6,1.02,0],[0,0,-1.1]),i.rod(.07,1.8,r,[.75,1.02,0],[0,0,-1.1]),i.rod(.06,1.1,r,[1.42,1.1,0],[0,0,.14]),i.rod(.06,.7,r,[-.05,1.3,0],[0,0,.14]));let a=[Tt(i,{hair:"#ff3b3b"}),Tt(i,{hair:"#3b82ff"})];a.forEach((c,h)=>{c.position.set(h?.55:-.95,.86,0),c.scale.setScalar(1.05),c.rotation.y=.75,s.add(c)}),e.add(s);let l=t<.5?1:-1;return{sounds:[[0,"bell"],[1.35,"bell"]],at(c){let h=Q(-6.4,6.6,In(c,-.35,2.7));s.position.set(h*l,Y+Math.abs(le(c,13))*.05,2.4-Math.cos(h*.3)*.8),s.scale.set(l,1,1),s.rotation.z=pe(c,1.1,2.5)*-.32*l*(c>1.1?1:0);for(let f of o)f.rotation.z=-h*1.6;return a.forEach((f,u)=>{f.body.rotation.z=le(c,13,u*Math.PI)*.12,f.both(u?.35:.95+le(c,10)*.2,u?.9:0),f.eyes.look(.2,.1),f.mouth(c>.9?1:0)}),{}}}}function R_({toys:i,board:e,on:t,d:n,own:s}){let r=new ne,o=i.paint("#ff1f1f",{rough:.1,light:1.2,glow:1.4}),a=i.paint("#c6ccd6",{metal:1,rough:.25});r.add(i.rod(.34,.16,a,[0,0,0]),i.pill(.27,.3,o,[0,.3,0])),r.position.set(0,1.76,.05);let l=new ne,c=i.eyes(.24,.58);c.position.set(0,.22,.1);let h=i.ball(.2,i.paint("#17181d"),[0,-.38,.06],[1,1.2,.3]);l.add(c,h);let f=[-1,1].map(p=>i.turned("horn",[[.1,0],[.13,.3],[.2,.55],[.46,.85],[.5,.9],[.4,.86],[.1,.5],[0,.4]],i.paint("#ffc933",{metal:1,rough:.2}),[p*1.72,.2,.1],[0,0,p*-Math.PI*.5]));t(e,r,l,...f);let u=[e.position.x,e.position.y];return{sounds:[[0,"siren"]],camera:{from:[0,-.2,11],to:[0,.55,0],fov:28},light:{cool:0,key:4,beams:1,tubes:1.2},colors:["#ff2418","#3a0508"],at(p){let d=Math.sin(p*46)*(.5+.5*Math.sin(p*8.4)**2);return e.rotation.z=d*.045,e.position.set(u[0]+d*.03,u[1]+Math.abs(le(p,8.4))*.16,-.8),f.forEach((v,m)=>v.scale.setScalar(1+.18*Math.max(0,le(p,24,m)))),h.scale.set(.2,.24*(.7+.5*Math.abs(le(p,17))),.06),c.look(Math.sin(p*9)*.8,.1),r.children[1].rotation.y=p*8,n.stage.tubes.uniforms.power.value*=.8+.4*le(p,8.4),{shake:.35}},end(){e.rotation.z=0}}}function P_({toys:i,all:e,own:t}){let n=["#ffc933","#ff7ab8","#59c1ff"].map(r=>{let{one:o,body:a,legs:l,arms:c,eyes:h}=lc(i,r);return e.add(o),{one:o,body:a,legs:l,arms:c,eyes:h}}),s=new ne;return s.add(i.ball(.62,i.paint("#e8edf5",{metal:1,rough:.05,light:2.4}),[0,0,0]),i.rod(.03,3,i.paint("#9aa1ad"),[0,2,0])),s.position.set(0,2.1,1.4),e.add(s),{sounds:[[0,"charleston"]],camera:{from:[0,-.5,12.6],to:[0,.2,0],fov:28},at(r){let o=r*5.2;return n.forEach(({one:a,body:l,legs:c,arms:h,eyes:f},u)=>{let p=le(o,1,u===2?-.35:0);a.position.set((u-1)*2.55+p*.2,Y+Math.abs(le(o,1))*.22,2.3),l.rotation.z=p*.2,c.forEach((d,v)=>d.rotation.set(0,0,(v?-1:1)*-.1+Math.max(0,le(o,1,v*Math.PI))*(v?.9:-.9))),h.forEach((d,v)=>d.rotation.z=le(o,1,u+v)*.55*(v?1:-1)),f.shut(le(o,.5)>.2?.9:.1)}),s.rotation.y=r*1.6,s.position.y=Q(4,1.95,$e(r,0,.5)),{}}}}function I_({toys:i,all:e,value:t,own:n}){let s=new ne,r=i.paint("#ff8fc4",{rough:.3}),o=[us(i,.42,[-.95,.42,.5]),us(i,.42,[.95,.42,.5])],a=i.sign(String(t??3),.72,i.paint("#ffffff",{rough:.4}));a.position.set(0,1.25,.86),s.add(...o,i.slab("pram",1.5,.1,c=>{c.moveTo(-1.55,.7),c.lineTo(1.55,.7),c.bezierCurveTo(1.5,-.45,.8,-.7,0,-.7),c.bezierCurveTo(-.8,-.7,-1.5,-.45,-1.55,.7)},r,[0,1.35,0]),i.rod(.05,1.5,i.paint("#e8ebf0",{metal:1,rough:.2}),[1.95,2.2,0],[0,0,-.75]),i.rod(.07,1.2,i.paint("#e8ebf0",{metal:1,rough:.2}),[2.45,2.75,0],[Math.PI/2,0,0]),a);let l=["#ff3b3b","#ffc933","#3b82ff"].map((c,h)=>{let f=Tt(i,{hair:c});return f.scale.setScalar(1.05),f.position.set((h-1)*.86,1.2,.1),s.add(f),f});return e.add(s),{sounds:[[.12,"pop"],[.3,"pop"],[1.05,"pop"],[1.2,"tada"]],at(c){s.position.set(Q(-1.1,.2,$e(c,0,.7)),Y,2.4),s.rotation.set(0,-.25,le(c,8)*.035*(1-In(c,.5,1.4)));for(let h of o)h.rotation.z=-$e(c,0,.7)*3;return l.forEach((h,f)=>{let u=[.08,.26,1.02][f],p=It((c-u)/.3);h.position.y=.5+1*hs(p,0,1,.2),h.press(p>0&&p<1?-.2:0),h.both(c>1.25?.9+le(c,12,f)*.15:.1,0),h.mouth(f===2&&c>.9&&c<1.6?1:0),h.eyes.look(f<2&&c>.55&&c<1.15?f?.8:.9:0,.1),h.eyes.shut(f===2&&c>1.5?.6:0)}),{shake:.4*pe(c,1.1,8)}}}}function L_({toys:i,board:e,all:t,darts:n,own:s}){let r=new ne,o=i.paint("#23252e",{rough:.4}),a=i.paint("#f4f1ea",{rough:.4}),l=new ne,c=i.eyes(.12,.42);c.position.set(.06,.12,0),c.rotation.y=.2,l.add(i.ball(.4,o,[0,0,0],[1.05,1,.95]),i.ball(.3,i.paint("#ff3b3b",{rough:.35}),[.08,.3,0],[1.1,.7,.7]),i.turned("beak",[[0,.85],[.05,.5],[.13,.05],[.14,0],[0,0]],i.paint("#ffc933",{rough:.25}),[-.3,0,0],[0,0,Math.PI/2]));let h=i.eyes(.13,.01);h.position.set(-.12,.12,.32),h.children[0].visible=!1,l.add(h),c.visible=!1,l.position.set(0,.95,0),r.add(i.ball(.62,o,[.12,0,0],[.9,1.3,.85]),i.ball(.46,a,[-.14,-.05,.06],[.8,1.15,.85]),i.brick(.4,1.2,.14,.12,o,[.5,-.85,0],[0,0,.35]),l),t.add(r),e.position.x=-.9;let f=n.at(-1),[u,p]=f&&f.x!==null?[f.x,f.y]:[0,.6],d=.3;return{sounds:[[.14,"knock"],[1.25,"knock"]],camera:{from:[1.2,-.1,11.6],to:[0,.4,0],fov:28},at(v){let m=[e.position.x+u*1.16+1.25,1+p*1.16-.9,.4],g=$e(v,0,.14);r.position.set(Q(6,m[0],g),Q(2,m[1],g),m[2]);let _=v>.12&&v<.72||v>1.2&&v<1.8,y=_?Math.max(0,Math.sin((v-.12)/.2*Tn)):0;return l.rotation.z=_?.45-y*.75:-.1,l.position.x=_?.18-y*.42:.1,l.rotation.y=v>.8&&v<1.15?Ke(v,.8,.9)*.9:0,h.look(-.4,.2),r.rotation.z=le(v,3)*.03,{shake:y*.35}}}}function D_({toys:i,all:e,own:t}){let n=["#ff3b3b","#ffc933","#3b82ff"].map(o=>Tt(i,{hair:o})),s=i.paint("#ff5c9d",{rough:.2}),r=Array.from({length:6},()=>{let o=i.slab("heart",.22,.09,ep,s);return e.add(o),o});return e.add(...n),{sounds:[[.22,"squeak"],[.35,"aww"]],camera:{from:[0,-.6,9.6],to:[0,.1,0],fov:28},at(o){let a=$e(o,0,.3,2),l=.6*pe(o,.26,4)*Math.cos((o-.26)*16)+.12*(.5+.5*le(o,6));return n.forEach((c,h)=>{let f=h-1;c.scale.setScalar(1.35),c.position.set(Q(f*5,f*.72,a),Y,2.6-Math.abs(f)*.15),c.rotation.set(0,f*-.35,f*.13*a+le(o,3,0)*.05),c.press(l*.6),c.arm(0,h===0?.35:.3,1.2*a),c.arm(1,h===2?.35:.3,1.2*a),c.eyes.shut(o>.34?.92:0)}),r.forEach((c,h)=>{let f=o-.35-h*.24;c.visible=f>0,c.position.set(le(h*2.4,1)*1.2+le(f,3,h)*.2,Y+2.4+f*1.5,2.4-h%2*.5),c.scale.setScalar(.55*$e(f,0,.25)*(1-Ke(f,1.1,1.7))),c.rotation.set(0,le(f,3)*.6,le(f,4)*.2)}),{}}}}var ep=i=>{i.moveTo(0,-.75),i.bezierCurveTo(-1.15,0,-.85,.75,-.4,.72),i.bezierCurveTo(-.15,.7,0,.55,0,.4),i.bezierCurveTo(0,.55,.15,.7,.4,.72),i.bezierCurveTo(.85,.75,1.15,0,0,-.75)};function jd({toys:i,all:e,color:t,darts:n,slow:s=!1,own:r}){let o=new ne,a=i.paint(s?"#ffc933":t,{rough:.16,light:1.1}),l=[[-1.05,.62],[1.1,.62],[-1.05,-.62],[1.1,-.62]].map(([u,p])=>us(i,.4,[u,.4,p]));o.add(...l,i.brick(3.5,.72,1.4,.3,a,[0,.72,0],void 0,.16),i.brick(.12,.6,1.2,.05,i.paint("#bfe3ff",{rough:.05,light:1.6}),[.72,1.3,0],[0,0,.35]),i.ball(.17,i.paint("#fff7d6",{glow:1.6}),[1.72,.8,.45],[.5,1,1]),i.ball(.17,i.paint("#fff7d6",{glow:1.6}),[1.72,.8,-.45],[.5,1,1]));let c=Tt(i,{...r,glasses:!0});c.position.set(-.15,.62,0),c.rotation.y=.7,o.add(c),e.add(o);let h=s?[]:n.map((u,p)=>{let d=ic(i,String(u.number||"?"),{post:1.1,w:1.2,h:1,color:["#2fb344","#ffc933","#ff3b3b"][p]});return d.position.set((p-1)*3,Y,.7),e.add(d),d}),f=null;return s&&(f=xo(i),e.add(f.one)),{sounds:[[0,"motor"],[.75,"honk"]],camera:{from:[.8,-.7,12],to:[0,.1,0],fov:28},at(u){let p=Q(-7.4,8.5,Math.pow(In(u,-.1,2.3),.9));o.position.set(p,Y+Math.abs(le(u,31))*.025,2.5),o.rotation.z=.05+le(u,9)*.015;for(let d of l)d.rotation.z=-p*2.4;return c.crest.rotation.x=0,c.body.rotation.z=.12,c.arm(0,.3,1.2),c.arm(1,.85+le(u,11)*.2,0),c.mouth(1),c.eyes.look(.5,0),h.forEach((d,v)=>{let m=u-(.42+v*.42);d.rotation.set(0,-.1,m>0?-.7*pe(m,0,2.4)*Math.cos(m*12):0)}),f&&(f.one.position.set(Q(.4,1.3,u/2.6),Y,1.1),f.move(u,u>.9&&u<1.6?1:0)),{shake:.25*pe(u,.95,4)}}}}function N_({toys:i,board:e,all:t,d:n,own:s}){let{one:r,head:o,eyes:a,legs:l}=oc(i),c=r.clone();return t.add(r,c),{sounds:[[0,"gallop"],[.62,"moo"],[1.75,"squeak"]],camera:{from:[.6,-.7,12],to:[0,.25,0],fov:30},at(h){let f=Lt(h,0,1.9,1.5),u=Q(-1.2,12.5,f);r.position.set(Q(0,-1.7,f),Y+Math.abs(le(h,15))*.22,u),r.rotation.set(le(h,15)*.07,-.1,0);let p=$e(h,0,.35);r.scale.setScalar(.55+.75*p),o.rotation.x=.35+le(h,15,1)*.12,l.forEach((g,_)=>g.rotation.x=le(h,15,_%2?0:Math.PI)*.8),a.shut(.35,.5);let d=h-1.35,{y:v,press:m}=vi(Math.max(0,d),.24,.35);return c.visible=d>0,c.position.set(Q(-.6,1.5,It(d/1.3)),Y+v,Q(-1,4.4,It(d/1.3))),c.scale.set(.42*(1+m*.2),.42*(1-m*.2),.42),c.rotation.y=.3,e.position.z=-.8-.5*pe(h,.02,4),e.rotation.x=-.25*pe(h,.02,3)*Math.cos(h*14),n.set.smoke.uniforms.from.value.set(r.position.x,Y,u-1.4),n.set.smoke.at(h*1.6%1.4),{shake:.9*f*(1-Ke(h,1.8,2.2))+.2}},end(){e.rotation.x=0}}}function U_({toys:i,all:e,d:t,own:n}){let s=[0,1,2].map(r=>{let o=ac(i);return o.position.set((r-1)*2.05,Y,2.3-Math.abs(r-1)*.3),e.add(o),o});return t.set.fire.set([[-3.6,.6,.12],[-1.2,.2,.2],[1.2,.2,.28],[3.6,.6,.36],[-2.4,0,1.2],[2.4,0,1.3],[0,-.4,1.4]]),{sounds:[[0,"fire"],[.3,"sting"]],light:{cool:0,wall:.8},colors:["#ff4a18","#7a0a05"],at(r){return s.forEach((o,a)=>{let{y:l,press:c}=vi(r+a*.12,.42,.35);o.position.y=Y+l,o.scale.set(1+c*.2,1-c*.25,1+c*.2),o.rotation.set(0,le(r,5,a)*.25,le(r,7.5,a)*.1),o.shades.position.y=Q(3.6,1.45,hs(r,.35+a*.12,.65+a*.12,.05))}),t.set.fire.mesh.material.uniforms.tall.value=3.2,t.set.fire.at(r),{}}}}function F_({toys:i,all:e,own:t}){let n=new ne,s=i.paint("#23262f",{rough:.35}),r=[0,1,2].map(a=>{let l=new ne,c=i.paint("#24e05a",{rough:.2,glow:.9}),h=i.eyes(.12,.34,{lid:c});return h.position.set(0,.08,.2),l.add(i.ball(.52,c,[0,0,0],[1,1,.4]),h,i.ring(.17,.03,s,[0,-.1,.2],[0,0,Math.PI],Math.PI)),l.position.set(0,(1-a)*1.2,.36),n.add(l),{face:l,eyes:h}});n.add(i.brick(1.5,3.9,.7,.4,s,[0,0,0]),i.rod(.12,2,i.paint("#9aa1ad",{metal:1,rough:.3}),[0,-2.8,-.1])),n.position.set(-1.9,.55,2.2),n.scale.setScalar(.86),e.add(n);let o=Tt(i,{hair:"#24e05a"});return e.add(o),{sounds:[[.05,"ding"],[.35,"ding"],[.65,"ding"],[.9,"motor"]],colors:["#24e05a","#0a5a3a"],light:{cool:0},at(a){n.rotation.z=le(a,5.2)*.07,r.forEach(({face:h,eyes:f},u)=>{let p=$e(a,.05+u*.3,.2+u*.3);h.scale.setScalar(.6+.4*p+.1*pe(a,.1+u*.3,7)),f.shut(p>.5?0:.95),f.look(.7,-.2)});let l=a-.85,{y:c}=vi(Math.max(0,l),.3,.5);return o.scale.setScalar(1.3),o.position.set(l<0?.8:.8+l*l*3.4,Y+(l>0?c:0),2.8),o.rotation.set(0,l>0?1.1:.1,l>0?-.2:le(a,24)*.04),o.both(l>0?.5+le(a,22)*.5:.1,l>0?le(a,22):0),o.eyes.look(l>0?.3:-.9,l>0?0:.5),o.mouth(l>0?1:0),{}}}}function O_({toys:i,all:e,own:t,times:n=1}){let s=i.paint("#d98a35",{rough:.35}),r=[[i.rod(1.5,.5,s,[0,0,0]),.3],[i.rod(1.6,.2,i.paint("#5a2f18",{rough:.6}),[0,0,0]),.66],[i.brick(2.7,2.7,.1,.08,i.paint("#ffc933",{rough:.25}),[0,0,0],[Math.PI/2,0,.5]),.83],[i.rod(1.55,.14,i.paint("#ff3f2e",{rough:.15}),[0,0,0]),.98],[Qd(i),1.13]],o=Tt(i,t);o.scale.setScalar(.74);let a=new ne;a.add(i.ball(1.55,s,[0,0,0],[1,.62,1]),i.rod(1.52,.12,s,[0,.02,0]));let l=i.paint("#fff2cf",{rough:.5});for(let u=0;u<16;u+=1){let[p,d]=[u*2.4,.3+u%4*.28];a.add(i.ball(.06,l,[Math.cos(p)*d,.94*Math.sqrt(Math.max(0,1-(d/1.56)**2))+.02,Math.sin(p)*d],[1,.6,1.5]))}let c=Math.min(4,n)-1,h=c*.62;for(let u=0;u<c;u+=1)r.push([i.rod(1.6,.2,i.paint("#5a2f18",{rough:.6}),[0,0,0]),1.32+u*.62]),r.push([i.brick(2.7,2.7,.1,.08,i.paint("#ffc933",{rough:.25}),[0,0,0],[Math.PI/2,0,.3+u]),1.5+u*.62]),r.push([Qd(i),1.68+u*.62]);let f=new ne;return f.scale.setScalar(1-c*.12),f.add(...r.map(([u])=>u),o,a),f.position.set(0,Y,2.2),e.add(f),{sounds:[[.1,"thud"],[.3,"thud"],[.72,"boing"]],camera:{from:[-.8,.5,11.4],to:[0,.1,0],fov:28},at(u){r.forEach(([m,g],_)=>{let y=Lt(u,-.2+_*(.45/r.length),.05+_*(.45/r.length),2);m.position.y=Q(6,g,y),m.scale.y=Math.abs(m.scale.y)});let p=Lt(u,.18,.42,2),d=Lt(u,.45,.68,2),v=pe(u,.68,4)*Math.cos((u-.68)*15);return o.position.set(0,Q(6,1.05+h,p),1.25),o.body.rotation.x=-.1,o.press(u>.68?.35+v*.4:0),o.both(u>.68?.62+le(u,13)*.25:.9,0),o.mouth(u<1.3?1:0),o.eyes.look(le(u,5)*.7,u>.6?.5:0),a.position.y=Q(7,2.3+h,d)-v*.2,a.rotation.set(.04,0,le(u,3)*.05),f.rotation.y=Math.sin(u*.8)*.25,{shake:.8*pe(u,.68,7),shock:.68}}}}var Qd=i=>i.slab("salad",.12,.05,e=>{for(let t=0;t<=48;t+=1){let n=t/48*Tn,s=1.72+.14*Math.sin(n*11);t?e.lineTo(s*Math.cos(n),s*Math.sin(n)):e.moveTo(s*Math.cos(n),s*Math.sin(n))}},i.paint("#58c33a",{rough:.4}),[0,0,0],[Math.PI/2,0,0]);function k_({toys:i,all:e,own:t}){let n=i.paint("#ffc933",{rough:.18}),s=i.paint("#3b82ff",{rough:.3}),r=l=>[Q(-2.9,2.7,l),Y+Q(3.5,.35,Ke(l))+(l>.86?(l-.86)*1.2:0)],o=26;for(let l=0;l<o;l+=1){let[c,h]=[r(l/o),r((l+1)/o)],[f,u]=[h[0]-c[0],h[1]-c[1]],p=Math.hypot(f,u)*1.12;for(let[d,v,m]of[[0,.1,1.15],[.6,.36,.1],[-.6,.36,.1]])e.add(i.box(p,v,m,n,[(c[0]+h[0])/2,(c[1]+h[1])/2+(v>.2?.08:-.05),2.1+d],[0,0,Math.atan2(u,f)]))}for(let l of[1.6,2.6])e.add(i.rod(.07,3.7,s,[-3.15,Y+1.85,l]),i.rod(.07,3.7,s,[-2.75,Y+1.7,l]));for(let l=0;l<7;l+=1)e.add(i.rod(.05,1,s,[-3.15,Y+.4+l*.5,2.1],[Math.PI/2,0,0]));let a=Tt(i,t);return a.scale.setScalar(1.15),e.add(a),{sounds:[[0,"down"],[1.25,"boing"]],camera:{from:[.8,-.2,12.2],to:[0,.3,0],fov:28},at(l){let c=It(Math.pow(l/1.15,1.5)*.98+.02),[h,f]=r(c),[u,p]=r(Math.min(1,c+.02));if(l<1.15)a.position.set(h,f+.1,2.15),a.rotation.set(0,.5,Math.atan2(p-f,u-h)+.5);else{let d=ki(l-1.15,{from:[h,f+.2,2.15],speed:[3.1,4.6,.6],floor:Y,fall:11,bounce:.35,times:3});a.position.set(d.x,d.y,d.z),a.rotation.set(0,.4,d.bounced?0:-(l-1.15)*7.4),a.press(d.press)}return a.both(.95+le(l,14)*.12,0),a.mouth(1),{shake:.4*pe(l,2,8)}}}}function B_({toys:i,all:e,color:t,own:n}){let s=[0,1,2].map(a=>{let l=i.brick(1.7,.8*(a+1),1.5,.1,i.paint(["#3b6bff","#a14bff","#ffb02e"][a],{rough:.25}),[(a-1)*1.72-.3,Y+.4*(a+1),1.9]),c=i.sign(String(a+1),.62,i.paint("#ffffff"));return c.position.set((a-1)*1.72-.3,Y+.8*(a+1)-.42,2.68),e.add(l,c),l}),r=new ne;r.add(i.rod(.05,2,i.paint("#e8ebf0",{metal:1,rough:.2}),[0,1,0]),i.slab("flag",.06,.02,a=>{a.moveTo(0,0),a.lineTo(1.1,.35),a.lineTo(0,.7),a.lineTo(0,0)},i.paint(t,{rough:.3}),[.04,1.25,0])),r.position.set(2.05,Y+2.4,1.7);let o=Tt(i,n);return e.add(r,o),{sounds:[[.3,"ding"],[.65,"ding2"],[1,"ding3"],[1.05,"tada"]],camera:{from:[-1,.2,12.4],to:[0,.45,0],fov:29},at(a){let l=Math.min(2,Math.floor(a/.35)),c=It((a-l*.35)/.3),h=l-1,f=Q((h-1)*1.72-.3,(l-1)*1.72-.3,c),u=Q(.8*(h+1),.8*(l+1),Ke(c))+Math.sin(c*Math.PI)*.75,p=a>1.05,d=p?vi(a-1.05,.4,.4):{y:0,press:0};return o.position.set(p?1.42:f,Y+(p?2.4+d.y:u),2.1),o.press(p?d.press:c>.95?.3:0),o.both(p?1:.4,0),o.mouth(p?1:0),r.rotation.z=le(a,7)*.05,r.scale.y=$e(a,.95,1.25),{}}}}function z_({toys:i,all:e,value:t,d:n,own:s}){let r=(l,c)=>{let h=new ne,f=i.paint("#d8ecff",{rough:.04,light:1.9,clear:.3}),u=i.paint(l,{rough:.1,glow:.12}),p=i.eyes(.17,.42,{lid:u});return p.position.set(0,.95,.62),h.add(i.turned("juice",[[0,.12],[.56,.12],[.7,1.35],[0,1.4]],u),i.turned("glass",[[0,0],[.62,0],[.66,.06],[.86,1.8],[.8,1.82],[.6,.12],[0,.1]],f),i.rod(.05,2.1,i.paint("#ff3b3b"),[.25,1.5,-.2],[0,0,c*.3]),p,i.ring(.15,.028,i.paint("#17181d"),[0,.68,.64],[0,0,Math.PI],Math.PI)),h.eyes=p,e.add(h),h},o=[r("#ff8a1f",1),r("#ff4f86",-1)],a=i.sign(String(t??66),1.35,i.paint("#ffc94d",{metal:1,rough:.16,light:1.3}),{deep:.24,edge:.04});return e.add(a),{sounds:[[.26,"clink"],[1.1,"clink"]],at(l){let c=f=>pe(l,f,5);o.forEach((f,u)=>{let p=u?1:-1,d=Q(3.4,.98,Lt(l,0,.26,2))+.5*(l>.26?Math.sin(Math.min(1,(l-.26)/.84)*Math.PI):0);f.position.set(p*d,Y+.5+Math.abs(le(l,4))*.12,2.3),f.rotation.z=p*(-.16+.3*(c(.26)+c(1.1))*Math.cos(l*20)),f.scale.setScalar(1.12),f.eyes.look(-p*.8,.15),f.eyes.shut(c(.26)>.3||c(1.1)>.3?.95:0)}),a.position.set(0,Q(-1,1.75,$e(l,.24,.55,2)),1.8),a.scale.setScalar(1.35*$e(l,.24,.5)),a.rotation.y=le(l,2)*.35;let h=l<1.1?.26:1.1;return n.set.sparks.burst(0,Y+2.4,2.6,{fast:4.5,wide:1.5,fall:7,life:.8,way:[0,1,.3],heat:"#ffd98a",size:.8}).at(l-h),{shake:.4*(c(.26)+c(1.1))}}}}function G_({toys:i,all:e,value:t,d:n,own:s}){let r=new ne,o=i.paint("#ffb52e",{metal:1,rough:.16,light:1.4}),a=i.paint("#d98a14",{metal:1,rough:.3,light:1}),l=i.eyes(.17,.5,{lid:o});l.position.set(0,-.42,.22);let c=i.sign(String(t??100),.86,a,{deep:.12,edge:.03});return c.position.set(0,.3,.24),r.add(i.rod(1.6,.36,o,[0,0,0],[Math.PI/2,0,0]),i.ring(1.42,.07,a,[0,0,.18]),c,l,i.ring(.18,.03,a,[0,-.7,.22],[0,0,Math.PI],Math.PI)),e.add(r),{sounds:[[0,"coin"],[.95,"coin2"]],at(h){let{y:f,press:u}=vi(Math.min(h,1.88)+.47,.94,2.2*(h<.47?1:.7));return r.position.set(0,Y+1.6+(h<1.88?f:0),2.2),r.rotation.set(0,h<1.4?h*9:1.4*9+(Math.ceil(1.4*9/Tn)*Tn-1.4*9)*$e(h,1.4,1.9),0),r.scale.set(1+u*.1,1-u*.14,1),l.shut(h>1.95&&h<2.15?.95:0),n.set.sparks.burst(0,Y+.05,2.3,{fast:5,wide:1.7,fall:7,life:.7,way:[0,.7,.2],heat:"#ffd98a"}).at((h-.47)%.94),{shake:u*.5}}}}function V_({toys:i,all:e,value:t,board:n,own:s}){let r=new ne,o=i.paint("#ff2f2f",{rough:.12,light:1.1}),a=i.paint("#cfd5df",{metal:1,rough:.16,light:1.3}),l=new ne,c=i.sign(String(t??"!"),.72,i.paint("#ffffff"));c.position.set(.1,0,.94),l.add(i.ball(1,o,[0,0,0],[1.12,.98,.9]),i.ball(.45,o,[-.05,.72,.5],[1.4,.8,.9]),i.brick(.55,1.25,1.2,.2,i.paint("#ffffff",{rough:.35}),[-1.1,0,0]),c);let h=Array.from({length:9},()=>i.ring(.42,.07,a,[0,0,0],[0,Math.PI/2,0]));return r.add(l,...h),r.position.set(-6.2,.2,2),e.add(r),n.position.x=2.2,{sounds:[[.1,"boing"],[.24,"boom"],[.3,"bell"]],at(f){let u=f<.24?Lt(f,0,.24,2):1-.34*Ke(f,.3,1.2)+.2*pe(f,.24,3)*Math.sin((f-.24)*22),p=Q(1.6,6.9,u);return l.position.set(p,le(f,4)*.05,0),l.rotation.z=le(f,9)*.05,h.forEach((d,v)=>d.position.set((v+.5)/9*(p-1.35),le(v+f*5,1)*.06,0)),n.position.z=-.8-1.1*pe(f,.24,3),n.rotation.y=.55*pe(f,.24,2.6)*Math.cos((f-.24)*9)*(f>.24?1:0),{shake:1.5*pe(f,.24,6),shock:.24}},end(){n.rotation.y=0}}}function H_({toys:i,all:e,value:t,own:n}){let s=new ne,r=["#3b82ff","#ffffff","#ffc933","#ffffff"];for(let f=0;f<8;f+=1)s.add(i.mesh(i.keep("dome",()=>new Pi(1.75,10,14,0,Tn/8,0,1.35)),i.paint(r[f%4],{rough:.45,double:!0}),[0,2,0],[0,f*Tn/8,0]));let o=i.paint("#e8ebf0",{rough:.6});for(let f=0;f<6;f+=1){let u=f/6*Tn,[p,d]=[1.66*Math.sin(u),1.66*Math.cos(u)],v=Math.hypot(p,1.5,d),m=i.rod(.014,v,o,[p/2,1.62,d/2]);m.rotation.set(Math.atan2(d,1.5),0,-Math.atan2(p,Math.hypot(1.5,d))),s.add(m)}let a=Tt(i,{...n,glasses:!0});s.add(a),a.position.y=-.4;let l=new ne;for(let[f,u,p]of[[1.7,"#ff3b3b",.05],[1.25,"#ffffff",.08],[.75,"#ff3b3b",.11]])l.add(i.rod(f,.1,i.paint(u,{rough:.4}),[0,p,0]));let c=ic(i,String(t??""),{post:.9,w:1.3,h:.95,color:"#ffc933"});c.position.set(2.7,Y,1.8),l.position.set(0,Y,2.2),c.visible=t!=null,e.add(s,l,c);let h=1.05;return{sounds:[[0,"up"],[h,"ding"],[h+.1,"tada"]],camera:{from:[.6,.2,12.6],to:[0,.3,0],fov:29},at(f){let u=It(f/h),p=f>h;s.position.set(le(f,4)*.5*(1-u),Q(1.4,Y+.55,u),2.2),s.rotation.z=le(f,4,1)*.16*(1-u*.8);let d=Ke(f,h,h+.9);return s.children.forEach(v=>{v!==a&&(v.visible=d<1,v.scale.y=v.geometry===i.shapes.get("dome")?1-d*.8:v.scale.y,v.position.x=v.geometry===i.shapes.get("dome")?d*1.8:v.position.x),v!==a&&v.geometry!==i.shapes.get("dome")&&(v.visible=!p)}),a.press(.7*pe(f,h,6)),a.both(p?1:.95,0),a.mouth(p?1:0),a.eyes.look(0,p?.1:-.8),{shake:.4*pe(f,h,7)}}}}function W_({toys:i,all:e,value:t,own:n}){let s=new ne,r=po(i,"#ff3b3b",String(t??""));r.scale.setScalar(1.5),r.position.y=2.5;let o=new ne;o.add(i.brick(1.05,.75,1,.12,i.paint("#a8703a",{rough:.7}),[0,0,0]));for(let c of[-.45,.45])for(let h of[-.4,.4])o.add(i.rod(.02,.8,i.paint("#5a3a1c"),[c,.7,h]));let a=Tt(i,n);a.scale.setScalar(.8),a.position.set(0,-.25,.1),o.add(a),s.add(r,o);let l=[nc(i,.9),nc(i,.7),nc(i,.8)];return e.add(s,...l),{sounds:[[0,"up"],[.5,"tada"]],camera:{from:[0,-.4,12.4],to:[0,.6,0],fov:30},at(c){return s.position.set(le(c,1.6)*.35,Q(-3.4,-1.15,$e(c,0,.8,2))+c*.16,2),s.scale.setScalar(.86),s.rotation.z=le(c,1.8,1)*.07,a.both(.9+le(c,11)*.2,0),a.mouth(1),a.eyes.look(0,-.3),l.forEach((h,f)=>h.position.set([-3.6,3.5,-3][f]+le(c,1,f)*.2,[1.9,.6,-.5][f]-c*.8,[1,1.6,3][f])),{}}}}function X_({toys:i,all:e,own:t,times:n=1}){let{one:s,head:r,eyes:o,ears:a,hero:l,tail:c,legs:h}=mo(i,t),f=Array.from({length:Math.min(4,(n-1)*2)},(p,d)=>{let v=mo(i,t);return v.hero.visible=!1,v.one.scale.setScalar(.62),v.side=d%2?1:-1,v.far=2.5+(d>>1)*1.6,e.add(v.one),v}),u=[0,1,2].map(()=>{let p=i.slab("heart",.22,.09,ep,i.paint("#ff5c9d",{rough:.2}));return e.add(p),p});return e.add(s),{sounds:[[.75,"bark"],[1.05,"bark"],[1.3,"aww"]],camera:{from:[.3,-.7,10.6],to:[0,.05,0],fov:28},at(p){let d=$e(p,0,.75,1.7),v=p<.75;return s.scale.setScalar(1.25),s.position.set(Q(-7,0,d),Y+(v?Math.abs(le(p,20))*.25:0),2.4),s.rotation.y=v?Q(1.3,.2,Ke(p,.45,.75)):.2,h.forEach((m,g)=>m.rotation.x=v?le(p,20,g%2?0:Math.PI)*.7:0),c.rotation.set(-.5,0,le(p,26)*.7),r.rotation.set(0,0,p>1?.24*Ke(p,1,1.2):0),a.forEach((m,g)=>m.rotation.x=v?-.6:le(p,5,g)*.08),f.forEach((m,g)=>{let _=$e(p,.3+g*.12,1+g*.12),{y}=vi(p+g*.1,.34,.35);m.one.position.set(m.side*Q(8,m.far,_),Y+y,2.2+g%2*.4),m.one.rotation.y=-m.side*Q(1.3,.25,_),m.tail.rotation.set(-.5,0,le(p,24,g)*.7)}),o.look(0,.25),l.both(.9+le(p,13)*.3,0),l.mouth(1),u.forEach((m,g)=>{let _=p-.95-g*.28;m.visible=_>0,m.position.set(.9+le(_,4,g)*.25+g*.3,Y+2.9+_*1.2,2.4),m.scale.setScalar(.42*$e(_,0,.2))}),{}}}}function q_({toys:i,board:e,on:t,all:n,own:s}){let r=i.eyes(.26,.64,{lid:i.paint("#15161b",{rough:.6})});r.position.set(0,.4,.12),t(e,r);let o=i.paint("#e9b98a",{rough:.6}),a=i.paint("#f6dcc0",{rough:.7}),l=[[-3.1,1.7,.5],[2.9,1.2,-.4],[2.4,-.7,.9]].map(([h,f,u],p)=>{let d=new ne;return d.add(i.brick(1.5,.5,.08,.24,o,[0,0,0]),i.brick(.5,.42,.1,.04,a,[0,0,.02])),d.position.set(h,f,.5),d.rotation.z=u,d.at=.12+p*.16,n.add(d),d}),c=["?","?","?"].map(h=>{let f=i.sign(h,.7,i.paint("#ffffff",{rough:.3}),{deep:.16,edge:.03});return n.add(f),f});return{sounds:[[.1,"wall"],[.26,"wall"],[.42,"wall"],[.6,"down"],[1.7,"squeak"]],at(h){let f=Ke(h,.1,.5)-.62*Ke(h,1.25,1.55);e.position.y=1-f*3.1,e.rotation.z=le(h,30)*.04*pe(h,.1,2),l.forEach(p=>p.scale.setScalar(Math.max(.001,hs(h,p.at,p.at+.2,.2))*1.05));let u=h<1.5?.2:Math.sign(le(h-1.5,6))*.95;return r.look(u,h<1.2?.7:.1),r.shut(h>.12&&h<1.2?.7:0),c.forEach((p,d)=>{let v=h-.75-d*.14;p.visible=v>0,p.position.set((d-1)*1.1,.4+d*.14+v*.35,1.4),p.scale.setScalar(.8*$e(v,0,.25)),p.rotation.z=(d-1)*-.25+le(h,4,d)*.1}),{shake:.7*(pe(h,.12,10)+pe(h,.28,10)+pe(h,.44,10))}},end(){e.rotation.z=0}}}function Y_({toys:i,all:e,d:t,own:n,times:s=1}){let{one:r,stalks:o,eyes:a}=go(i),l=new ne,c=i.paint("#e8ebf0",{metal:1,rough:.2});l.add(i.rod(.07,2.4,c,[0,1.2,-1.2]),i.rod(.07,2.4,c,[0,1.2,1.2]));let h=i.brick(.06,.42,2.4,.02,i.paint("#ff3b3b",{rough:.4}),[0,1.2,0]);l.add(h),l.position.set(1.7,Y,2);let f=new ne,u=i.paint("#ffb52e",{metal:1,rough:.14,light:1.4});f.add(i.turned("cup",[[0,0],[.42,0],[.42,.12],[.1,.24],[.1,.5],[.5,.8],[.6,1.4],[.52,1.4],[.4,.85],[0,.6]],u),i.ring(.3,.06,u,[.62,1.05,0]),i.ring(.3,.06,u,[-.62,1.05,0])),e.add(r,l,f);let p=Array.from({length:Math.min(4,s-1)},(d,v)=>{let{one:m}=go(i);return m.scale.setScalar(.42),e.add(m),m});return{sounds:[[.4,"squeak"],[.85,"tada"]],camera:{from:[1.2,-.7,11],to:[.2,0,0],fov:28},at(d){let v=-1.5+d*.95+le(d,5)*.05;r.position.set(v,Y,2),r.rotation.y=-.35,r.scale.set(1.15+le(d,5)*.05,1.15,1.15),o.forEach((g,_)=>g.rotation.set(0,0,le(d,4,_*2)*.16-.1)),a.forEach(g=>{g.look(.3,d>1?.5:0),g.shut(d<.8?.45:0)}),p.forEach((g,_)=>{g.position.set(v-2.4-_*1.3+(_===1?Math.max(0,d-.6)**2*3:0),Y+(_===1&&d>.6?.2:0),2.7),g.rotation.y=-.35});let m=d-.85;return h.visible=m<.5,h.position.x=Math.max(0,m)*3,h.rotation.y=Math.max(0,m)*2,f.position.set(-1.6,Q(5,Y,hs(d,.8,1.2,.05)),3),f.scale.setScalar(.9),d>.85&&t.set.paper.at((d-.85)*1.1),{shake:.4*pe(d,1.1,8)}}}}function $_({toys:i,all:e,own:t}){let n=sc(i,"#ff3b3b","20"),s=sc(i,"#2fa34a","5");n.position.set(-1.6,Y,1.4),s.position.set(1.6,Y,1.4);let r=new ne,o=i.paint("#c08a4e",{rough:.7}),a=i.sign("20",.34,i.paint("#4a2c10",{rough:.7}));a.position.set(0,.45,.47),r.add(i.brick(1.05,.9,.9,.05,o,[0,.45,0]),i.box(.2,.92,.92,i.paint("#e8c48a",{rough:.5}),[0,.45,0]),a);let l=Tt(i,{hair:"#3b82ff"}),c=Tt(i,{hair:"#ff3b3b"});return e.add(n,s,r,l,c),{sounds:[[0,"ring"],[.5,"squeak"],[1.2,"ohh"]],camera:{from:[0,-.3,12.2],to:[0,.25,0],fov:28},at(h){s.leaf.rotation.y=-1.9*$e(h,.1,.4),n.leaf.rotation.y=-1.25*$e(h,.75,1.1);let f=ki(h,{from:[1.5,1.5,2.6],speed:[.05,1,0],floor:Y,fall:12,bounce:.25,times:2});r.position.set(f.x,f.y,f.z),r.rotation.y=.2;let u=vi(h,.42,.4);l.position.set(1.75,Y+(h>.5?u.y:0),1.75),l.scale.setScalar(1.12*$e(h,.2,.5)),l.both(h>.5?1:.3,0),l.mouth(h>.5?1:0),l.eyes.look(0,-.4),c.position.set(Q(-1.9,-1.3,$e(h,.9,1.2)),Y,1.7),c.rotation.y=.7*Ke(h,1,1.3),c.scale.setScalar(1.12);let p=Ke(h,1.45,1.6)-Ke(h,2.1,2.3);return c.both(.42*p,.3*p),c.eyes.look(h>1.45?0:.9,h>1.45?.2:-.3),c.mouth(h>1&&h<1.5?1:0),{shake:.3*pe(h,.62,8)}}}}function Z_({toys:i,all:e,own:t}){let n=po(i,"#ff3b52"),s=i.paint("#ff3b52",{rough:.12,light:1.1}),r=i.eyes(.17,.46,{lid:s});r.position.set(0,.25,.93);let o=i.ball(.12,i.paint("#17181d"),[0,-.18,.93],[1,1.2,.4]);return n.add(r,o),e.add(n),{sounds:[[.12,"pfff"],[2,"splat"]],camera:{from:[0,-.3,12.2],to:[0,.3,0],fov:29},at(a){let l=It((a-.1)/1.75),c=l*15,h=2.9*Math.sin(l*Math.PI)**.6,f=1-l,[u,p]=[Math.sin(c)*h,.5+Math.sin(c*1.6+1)*1.3*f+l*-.6],d=a>1.85,v=Lt(a,1.85,2.02,2);n.position.set(d?.2:u,d?Q(-.1,Y+.12,v):p,2.4+Math.cos(c)*.6*f),n.rotation.set(0,0,a<.1||d?d?.3:0:-c+Math.PI/2);let m=1.45*(.24+.76*f);return n.scale.set(m*(d?1.5:1),m*(d?.5:1+.12*Math.sin(a*50)),m),r.look(d?0:Math.sin(c),0),r.shut(d?.55:0),o.scale.set(.12,d?.03:.15,.05),{}}}}function J_({toys:i,all:e,d:t,own:n,times:s=1}){let r=new ne,o=i.paint("#f3f5fa",{rough:.1,light:.9}),a=i.paint("#ffc933",{metal:1,rough:.18}),l=i.paint("#3fb3ff",{rough:.06,light:1.4,glow:.1}),c=i.eyes(.17,.5,{lid:o});c.position.set(0,.95,1.02),r.add(i.slab("tub",1.9,.16,m=>fo(m,4,1.3,.55),o,[0,.95,0]),i.brick(4.3,2.1,.2,.3,o,[0,1.62,0],[Math.PI/2,0,0]),i.slab("sea",.2,.05,m=>fo(m,3.7,1.6,.3),l,[0,1.72,0],[Math.PI/2,0,0]),c,i.ring(.15,.03,i.paint("#17181d"),[0,.66,1],[0,0,Math.PI],Math.PI));for(let m of[-1.5,1.5])for(let g of[-.6,.6])r.add(i.ball(.22,a,[m,.2,g]));let h=new ne;h.add(i.rod(.1,1.2,a,[0,.5,0]),i.rod(.1,.7,a,[.3,1.05,0],[0,0,Math.PI/2]),i.rod(.1,.3,a,[.62,.92,0])),h.position.set(-1.9,1.6,0);let f=i.rod(.09,1.1,l,[-1.28,1.9,0]);r.add(h,f);let{one:u,eyes:p}=vo(i);r.add(u),r.position.set(0,Y,1.8);let d=Array.from({length:Math.min(8,(s-1)*3)},(m,g)=>{let{one:_}=vo(i);return _.scale.setScalar(.5),_.place=[(g%2?1:-1)*(2.7+(g>>1)*.75),2.6+g%3*.5],e.add(_),_}),v=Array.from({length:14},(m,g)=>{let _=i.ball(.13+g%3*.05,l);return e.add(_),_});return e.add(r),{sounds:[[0,"water"],[.5,"quack"],[1.4,"quack"]],camera:{from:[.8,.1,11.6],to:[0,.05,0],fov:29},at(m){let g=le(m,4);return r.rotation.z=g*.025,u.position.set(g*.7,1.82+le(m,5.4,1)*.12,.05),u.rotation.set(0,.3+g*.4,le(m,4,1)*.16),p.look(.2,.1),d.forEach((_,y)=>{let{y:b,press:M}=vi(m+y*.13,.36,.3);_.position.set(_.place[0],Y+.12+b,_.place[1]),_.rotation.y=-_.place[0]*.2+le(m,6,y)*.2,_.scale.set(.5*(1+M*.2),.5*(1-M*.3),.5)}),c.look(.1,.9),c.shut(.25),f.scale.x=.09*(1+le(m,40)*.15),v.forEach((_,y)=>{let b=y%2?1:-1,M=(m*1.1+y*.137)%1,S=ki(M*1.1,{from:[b*2,Y+1.7,2+y*7%5*.2-.4],speed:[b*(.6+y%4*.35),1.6+y%3*.7,.8],floor:Y+.08,fall:8,bounce:.2,times:1});_.position.set(S.x,S.y,S.z)}),{}}}}function K_({toys:i,all:e,value:t,own:n}){let s=sc(i,"#7a4a24",String(t??169));s.position.set(.7,Y,1.2);let r=Tt(i,n),o=new ne,a=i.paint("#ffc933",{metal:1,rough:.16,light:1.3});o.add(i.ring(.34,.09,a,[0,0,0]),i.rod(.075,1.3,a,[.95,0,0],[0,0,Math.PI/2]),i.box(.12,.34,.12,a,[1.45,-.18,0]),i.box(.12,.26,.12,a,[1.2,-.14,0]));let l=i.eyes(.2,.5,{lid:i.paint("#7a4a24",{rough:.3})});return l.position.set(.85,1.75,.12),s.leaf.add(l),e.add(s,r,o),{sounds:[[.15,"rattle"],[.75,"rattle"],[1.45,"ohh"]],camera:{from:[-.4,-.3,11.6],to:[0,.2,0],fov:28},at(c){let h=c>.12&&c<.6||c>.75&&c<1.25,f=Ke(c,1.35,1.5);return r.scale.setScalar(1.25),r.position.set(-1.6,Y,2.3),r.rotation.y=Q(.95,.05,f),r.arm(1,Q(.5,.45,f),Q(1.3,.2,f)),r.arm(0,.45*f,.2*f),r.eyes.look(f>.5?0:.7,.1),r.mouth(f>.5?1:0),o.position.set(Q(-1.15,-2.5,f),Q(Y+1.35,Y+.35,Lt(c,1.35,1.6)),2.6),o.rotation.set(h?le(c,34)*.7:0,.12,f*-.5),s.rotation.z=h?le(c,34)*.012:0,l.look(-.8,-.1),l.shut(c<.4?.9:h?.4:.15),{shake:h?.12:0}}}}function j_({toys:i,all:e,own:t}){let n=new ne,s=i.paint("#e9dcc6",{rough:.6});n.add(i.box(.5,3.4,.6,s,[-2.2,1.7,0]),i.box(.5,3.4,.6,s,[2.2,1.7,0]),i.box(4.9,.5,.6,s,[0,3.45,0]),i.box(4,3.2,.05,i.paint("#0b0c11",{rough:.9}),[0,1.6,-.2]));for(let h=0;h<7;h+=1)n.add(i.brick(.72,.95,.12,.3,i.paint(h%2?"#ffffff":"#ff3b3b",{rough:.4}),[(h-3)*.7,3.1,.62],[-.65,0,0]));let r=new ne,o=i.paint("#aab3c2",{metal:.7,rough:.35});for(let h=0;h<12;h+=1)r.add(i.box(3.9,.24,.1,o,[0,h*.262+.13,0],[.18,0,0]));let a=i.eyes(.26,.9,{lid:o});a.position.set(0,1.75,.12),r.add(a,i.ring(.24,.045,i.paint("#17181d"),[0,1.2,.12],[0,0,0],Math.PI)),n.add(r),n.position.set(0,Y,1.3);let l=["Z","Z","Z"].map(h=>{let f=i.sign(h,.6,i.paint("#ffffff"),{deep:.12,edge:.02});return e.add(f),f});e.add(n);let c=.42;return{sounds:[[0,"shutter"],[c,"boom"],[1.1,"snore"]],camera:{from:[.6,-.4,12],to:[0,.35,0],fov:28},at(h){return r.position.y=(1-Lt(h,0,c,1.8))*3.1+.12*pe(h,c,6)*Math.abs(Math.sin((h-c)*26)),a.look(0,0),a.shut(h<.75?.35:Q(.35,1,Ke(h,.75,1))),l.forEach((f,u)=>{let p=h-1.05-u*.3;f.visible=p>0,f.position.set(1.2+p*.6+u*.1,Y+2.7+p*.9,2),f.scale.setScalar(.35+p*.35),f.rotation.z=le(p,3)*.2-.1}),{shake:1.3*pe(h,c,7),shock:c}}}}function Q_({toys:i,all:e,d:t,color:n,own:s}){let r=i.paint("#c8102e",{rough:.55}),o=[-1,1].map(h=>{let f=new ne;for(let u=0;u<9;u+=1)f.add(i.rod(.36,6.4,r,[h*(.3+u*.62),.9,0],void 0,.36));return f.position.z=3,e.add(f),f}),a=Tt(i,s),l=new ne,c=i.paint("#17181d",{rough:.25});return l.add(i.rod(.5,.06,c,[0,0,0]),i.rod(.3,.5,c,[0,.27,0]),i.rod(.31,.1,i.paint("#ff3b3b"),[0,.08,0])),l.position.set(0,1.42,0),a.crest.visible=!1,a.body.add(l),a.scale.setScalar(1.55),e.add(a),{sounds:[[0,"drum"],[.62,"tada"]],camera:{from:[0,-.4,12],to:[0,.15,0],fov:28},at(h){let f=Ke(h,.12,.75);o.forEach((p,d)=>{let v=d?1:-1;p.position.x=v*f*3.3,p.children.forEach((m,g)=>{m.position.x=v*(.3+g*Q(.62,.32,f))+le(h,6,g)*.03,m.rotation.z=v*f*.05*g*.2})});let u=Ke(h,1,1.25)-Ke(h,1.7,1.95);return a.position.set(0,Y+vi(Math.max(0,.5-h),.5,.2).y,1.9),a.body.rotation.x=u*.7,l.position.set(u*.65,1.42+u*.2,u*.3),l.rotation.z=-u*.9,a.arm(1,.35+u*.4,u*.7),a.arm(0,h<.95?.95+le(h,13)*.15:.1,0),a.mouth(0),a.eyes.shut(u*.9),h>.6&&t.set.paper.at(h-.6),{}}}}function ey({toys:i,board:e,all:t,own:n}){let s=new ne,r=i.paint("#17181d",{rough:.25}),o=i.paint("#8a4a1f",{rough:.3}),a=i.eyes(.62,.001);a.children[1].visible=!1,a.position.z=-.15,s.add(i.ring(1.15,.13,i.paint("#d6dbe4",{metal:1,rough:.12,light:1.4}),[0,0,0]),i.pill(.17,1.3,o,[1.25,-1.25,0],[0,0,Math.PI/4]),a);let l=Tt(i,n);l.position.set(2.7,Y,2.4),l.scale.setScalar(1.2);let c=new ne,h=i.paint("#ffd21f",{rough:.3});c.add(i.brick(2.6,.34,.05,.03,h,[1.3,0,0]),i.brick(.8,.8,.4,.2,r,[-.1,0,0]));for(let f=0;f<9;f+=1)c.add(i.box(.025,f%2?.1:.18,.02,r,[.5+f*.24,.07,.04]));return c.position.set(-3.4,Y+.6,2.6),t.add(s,l,c),e.position.x=-.4,{sounds:[[.05,"whoosh"],[.55,"squeak"],[1.1,"ohh"]],at(f){let u=$e(f,0,.4);return s.position.set(Q(4,-.3,u)+le(f,2.4)*.45,Q(-1,.95,u)+le(f,3.1)*.25,1.9),s.rotation.z=le(f,2)*.08,a.look(le(f,2.4,1)*.9,le(f,3.1,1)*.6),c.scale.x=.2+.8*$e(f,.35,.75),l.both(.86+le(f,16)*.05,.25),l.mouth(1),l.rotation.set(0,-.5,le(f,8)*.06),l.eyes.look(-.6,.4),{}}}}function ty({toys:i,all:e,own:t}){let n=new ne,s=i.paint("#7a4424",{rough:.45}),r=i.paint("#4b2712",{rough:.45}),o=i.paint("#fff4da",{rough:.4}),a=i.paint("#17181d",{rough:.3}),l=[.5,.78].map(u=>{let p=new ne;return p.add(i.brick(.09,u,.05,.03,a,[0,u/2,0])),p.position.set(0,0,.62),n.add(p),p});n.add(i.brick(2.5,2.7,1,.1,s,[0,.2,0]),i.box(2.2,.2,1.3,r,[-.85,1.95,0],[0,0,.7]),i.box(2.2,.2,1.3,r,[.85,1.95,0],[0,0,-.7]),i.rod(.92,.1,o,[0,0,.52],[Math.PI/2,0,0]),i.box(.9,.9,.1,a,[0,1.3,.48]));let c=[-1,1].map(u=>{let p=new ne;return p.position.set(u*.46,1.3,.56),p.add(i.box(.46,.92,.06,r,[-u*.23,0,0])),n.add(p),p}),h=Tt(i,t);h.scale.setScalar(.72),n.add(h);let f=new ne;return f.add(i.rod(.04,1.5,a,[0,-.75,0]),i.rod(.32,.12,i.paint("#ffb52e",{metal:1,rough:.15}),[0,-1.5,0],[Math.PI/2,0,0])),f.position.set(0,-1.1,.2),n.add(f),n.position.set(0,.05,1.6),n.scale.setScalar(.84),e.add(n),{sounds:[[0,"tick"],[.3,"cuckoo"],[.95,"cuckoo"],[1.6,"cuckoo"]],camera:{from:[.8,0,11.4],to:[0,.35,0],fov:28},at(u){let p=(u-.25)%.65,d=u<.25||u>2.2?0:Ke(p,0,.1)-Ke(p,.42,.55);return c.forEach((v,m)=>v.rotation.y=(m?1:-1)*2*Math.min(1,$e(u,.2,.3))*-1*(m?-1:1)),h.position.set(0,.62,.1+d*.95),h.both(d,.4),h.mouth(d>.5?1:0),l[0].rotation.z=-u*2,l[1].rotation.z=-u*24,f.rotation.z=le(u,4.8)*.45,n.rotation.z=le(u,4.8,1.5)*.02,{}}}}function ny({toys:i,all:e,value:t,own:n}){let s=i.paint("#3f4c78",{rough:.6,light:.5}),r=i.paint("#f4f8ff",{rough:.5});[[-2.6,2.6,.6],[.4,3.6,-.6],[3.2,2.9,.2]].forEach(([l,c,h],f)=>{e.add(i.turned(`peak${f}`,[[c*.72,0],[c*.46,c*.36],[c*.3,c*.62],[c*.12,c*.9],[0,c]],s,[l,Y,h]),i.turned(`snow${f}`,[[c*.315,c*.6],[c*.22,c*.7],[c*.14,c*.9],[0,c*1.02]],r,[l,Y,h]))});let o=Tt(i,n);o.position.set(-3.1,Y+1.35,2.3),o.scale.setScalar(1.1),e.add(o,i.ball(1.2,s,[-3.1,Y+.25,2.1],[1.2,.95,1]));let a=[0,1,2].map(l=>{let c=i.sign(String(t??45),1,i.paint(["#ffb52e","#ff8a5c","#c76bff"][l],{rough:.25}),{deep:.2,edge:.03});return e.add(c),c});return{sounds:[[.05,"yodel"],[.7,"yodel",{volume:.5}],[1.35,"yodel",{volume:.22}]],camera:{from:[0,0,12.6],to:[0,.3,0],fov:29},at(l){let c=l<.55;return o.rotation.y=.8,o.both(c?.72:.2,c?.9:.4),o.mouth(c?1:0),o.eyes.look(.6,c?.4:.1),o.body.rotation.z=c?-.12:.05,a.forEach((h,f)=>{let u=l-.08-f*.65;h.visible=u>0;let p=$e(u,0,.6,2);h.position.set(Q(-2.2,-.4+f*2.1,p),Q(.3,1.2+f*.55,p),Q(2.4,1.2-f,p)),h.scale.setScalar((1.5-f*.42)*(.3+.7*p)),h.rotation.set(0,-.2,le(l,3,f)*.06)}),{}}}}function iy({toys:i,all:e,d:t,own:n}){let s=xo(i,{rocket:!0});e.add(s.one);let r=Tt(i,{...n,glasses:!0});return r.position.set(-.1,1.72,0),r.rotation.y=.8,s.one.add(r),{sounds:[[0,"tick"],[.68,"whoosh"],[.7,"boom",{volume:.5}]],camera:{from:[.6,-.6,12],to:[0,.1,0],fov:28},at(o){let a=-2.4+o*.7,l=Math.max(0,o-.7),c=a+l*l*3.6;return s.one.position.set(c,Y+(l>0?.25+le(o,40)*.03:0),2.4),s.one.rotation.z=l>0?.16*$e(l,0,.3):0,s.one.rotation.y=-.25,s.move(o*(1+l*6),l>0?.3:0),r.both(l>0?1:.2,0),r.mouth(l>0?1:0),r.body.rotation.z=l>0?.35:0,t.set.sparks.burst(c-1.4,Y+1.75,2.4,{fast:7,wide:.5,fall:3,life:.5,way:[-1,.1,0]}).at(l>0?l%.5+.02:-1),t.set.smoke.uniforms.from.value.set(c-2,Y,2.2),t.set.smoke.at(l),{shake:l>0?.3:0}}}}function sy({toys:i,all:e,d:t,color:n,own:s}){let r=new ne,o=i.paint("#ff3b52",{rough:.25}),a=i.paint("#ffc933",{metal:1,rough:.2,light:1.2});r.add(i.brick(2.5,1.8,2.2,.1,o,[0,.9,0]),i.box(.4,1.82,2.24,a,[0,.9,0]),i.box(2.54,1.82,.36,a,[0,.9,0]));let l=new ne;l.add(i.brick(2.8,.45,2.5,.08,o,[0,0,0]),i.box(.42,.47,2.54,a,[0,0,0]),i.ring(.36,.1,a,[-.34,.5,0],[0,.5,0]),i.ring(.36,.1,a,[.34,.5,0],[0,-.5,0]));let c=Tt(i,s);return c.scale.setScalar(1.35),e.add(r,l,c),r.position.set(0,Y,2),{sounds:[[.05,"rattle"],[.34,"pop"],[.4,"tada"]],at(h){r.rotation.z=h<.34?le(h,50)*.05:0;let f=ki(Math.max(0,h-.34),{from:[0,Y+1.95,2],speed:[2.3,7,-.6],floor:Y+.25,fall:10,bounce:.3,times:3});l.position.set(f.x,f.y,f.z),l.rotation.z=h<.34?le(h,50)*.05:-Math.min(Tn,(h-.34)*4.4);let u=hs(h,.34,.75,.14);return c.visible=h>.32,c.position.set(0,Y+.2+u*1.35,2),c.both(1,0),c.mouth(1),c.rotation.y=le(h,4)*.3,h>.34&&t.set.paper.at((h-.34)*1.2),{shake:.7*pe(h,.34,7)}}}}var tu={breakfast:A_,three_doubles:E_,two_doubles:C_,three_triples:R_,three_twenties:P_,three_of_a_kind:I_,same_bed:L_,tight_group:D_,straight:jd,overtake:i=>jd({...i,slow:!0}),both_bulls:N_,all_red:U_,all_green:F_,sandwich:O_,slide:k_,upstairs:B_,repdigit:z_,ton:G_,counter:V_,landing:H_,best_so_far:W_,cheer_up:X_,three_misses:q_,lonely_one:Y_,wrong_door:$_,crash:Z_,serial_bust:J_,bogey:K_,closed_shop:j_,premiere:Q_,wire:ey,steady:ty,echo:ny,comeback:iy,surprise:sy};var ry={cool:.5,key:3.6,keyWide:.55,env:.5,rim:1.1,beams:.5,burst:.2,wall:.6,tubes:.9,people:.9,wild:.6,edge:.65,exposure:1.05},oy={from:[-.6,-.2,12.4],to:[0,.12,0],fov:28};function tp(i,{trick:e,darts:t,color:n,title:s="",by:r="",golden:o=!1,value:a=null,dice:l=0,times:c=1,mood:h="cheer",own:f={hair:n}}){let{stage:u,set:p,desk:d,toys:v}=i,{view:m,board:g}=u;v.golden=o,g.group.position.set(0,1,-.8),g.group.rotation.set(0,0,0),g.group.scale.setScalar(1.16),g.glow({}),i.pose(t,n,3);let _=new ne,y=[],b=(U,...z)=>{U.add(...z),y.push(...z)},S=(tu[e]??tu.surprise)({d:i,toys:v,all:_,on:b,board:g.group,darts:t,color:n,value:a,times:c,own:f,v:l,title2:s.replace(/[!¡]/g,"").toLocaleUpperCase()});u.props.add(_),d.colors(...o?["#ffa51f","#6b3a00"]:S.colors??[n,i.theme.second],!0),p.colors(o?"#ffb52e":n,"#ffffff","#ffd23f",o?"#ff9d14":i.theme.second);let x=It(i.wide/1.4,.5,1),{from:w,to:C,fov:E}=S.camera??oy,R=l>=.5?-1:1,N={...ry,...S.light};d.cue("party",{pace:30,more:N,mode:"fan"}),d.jump();let I=[...S.sounds??[]];return I.some(([,U])=>["tada","aww","ohh","laugh","charleston"].includes(U))||I.push([1.15,h==="cheer"?"tada":"laugh",{volume:.75}]),o&&I.push([0,"leg"]),{long:o?3.4:2.7,sounds:I,at(U){d.cue("party",{pace:10,more:N,mode:"fan"});let z=U*.12;m.from.set((w[0]+z)*R,w[1]+z*.3,w[2]/x-z),m.to.set(C[0]*R,C[1]-.38,C[2]),m.fov=E,m.roll=0;let{shake:B=0,shock:L=null}=S.at(U)??{};m.shake=B,u.film.set.shock.value=L!==null&&U>L&&U<L+.4?[.5,.6,(U-L)*2,.03*(1-(U-L)/.4)]:[0,0,0,0],p.metals.shine(U*.5),o&&(p.rain.at(U),p.rays.uniforms.color.value.set("#ffb52e"),p.rays.set(0,.6,-2,17,.3,1),d.white=.12*pe(U,.02,9)),U>.3&&i.titles.loud("trick",s,o?"#ffc94d":n,r)},end(){_.removeFromParent();for(let U of y)U.removeFromParent();g.group.rotation.set(0,0,0),S.end?.(),v.golden=!1}}}function fs(i,{darts:e,color:t,colors:n,y:s=1.35,z:r=-2.4,size:o=1.08}){let{board:a}=i.stage;return a.group.position.set(0,s,r),a.group.scale.setScalar(o),a.glow({}),i.pose(e,t,3),i.desk.colors(...n,!0),Math.max(.46,Math.min(1,i.wide/1.55))}var ay=(i,e,t)=>e==="own"?i.set.metals.own(t):[i.set.metals[e],i.set.metals[`${e}Side`]];function ds(i,e,t,n,{room:s=8,high:r=2,z:o=1.8}={}){let[a,l]=ay(i,t,n),c=i.set.word(String(e).toLocaleUpperCase(),"gold",{front:a,side:l});return c.size=c.fit(s,r),c.group.scale.setScalar(c.size),c.group.position.set(0,Y,o),i.stage.props.add(c.group),c}var ps=(i,e,t,n=.4,s=.045)=>{let r=e-t;i.stage.film.set.shock.value=r>0&&r<.6?[.5,n,.05+$e(r,0,.6,2)*1.2,s*(1-r/.6)]:[0,0,0,0],i.stage.floor.uniforms.wave.value=[0,1.6,Math.max(0,r)*9,r>0?2.2*Math.exp(-r*2):0]};function np(i,{darts:e=[],text:t,metal:n="silver",color:s,name:r="",more:o=[],sound:a="sting",big:l=!1,record:c=null}){let{set:h,stage:f,desk:u}=i,p=fs(i,{darts:e,color:s,colors:[s,i.theme.second]}),d=ds(i,t,n,s,{room:8.4*p,high:l?2.2:1.8});h.colors(s,"#ffffff",i.theme.second,"#ffd98a");let v=.34;return{long:l?4.6:3.2,sounds:[[.05,"whoosh"],[v,a]],at(m){let{view:g}=f;d.letters.forEach((y,b)=>{let M=v+b*.03,S=Lt(m,M-.3,M,2);y.visible=m>M-.3,y.position.y=(1-S)*(5/d.size)+.014*pe(m,M,7)*Math.sin((m-M)*40),y.rotation.x=(1-S)*-.8});let _=Math.max(0,m-v);g.from.set(Math.sin(_*.25)*1.4,.1+_*.12,12.6/p-$e(m,0,1)*.8),g.to.set(0,.25,0),g.fov=27+4*pe(m,v,5),g.roll=0,g.shake=1.6*pe(m,v,5),h.metals.shine(.8+m*.6),u.cue("party",{pace:14,more:l?{}:{burst:.3,beams:.5,people:.8,wild:.5,cool:.6},mode:"up"}),ps(i,m,v),h.smoke.uniforms.from.value.set(0,Y,1.9),h.smoke.at(m-v),l&&h.paper.at(m-v),m>.6&&i.titles.third("word",r||o[0]||"",s,r?o:o.slice(1),c)},end:()=>d.group.removeFromParent()}}function ip(i,{darts:e,name:t,color:n,more:s=[],text:r,big:o,record:a=null}){let{set:l,stage:c,desk:h}=i,{board:f}=c,u=fs(i,{darts:e,color:n,colors:[n,i.theme.second]}),p=ds(i,t,"own",n,{room:8.2*u,high:o?2.1:1.7});l.colors(n,"#ffffff",n,"#ffd98a"),jn(c.wall,a??r,a?"#ffb63d":"#ffffff");let d=e.at(-1),v=d&&d.x!==null?[d.x,d.y]:[0,0],m=[v[0]*1.08,1.35+v[1]*1.08,-2.4],g=.62,_=.98;return l.fire.set(o?[[-5,-1.4,_],[5,-1.4,_+.05],[-3.5,-3.2,_+.2],[3.5,-3.2,_+.25]]:[]),{long:o?5:3.9,sounds:[[0,"dart1"],[.1,"whoosh",{volume:.7}],[_-.02,"leg"]],at(y){let{view:b}=c;d&&i.fly(e.length-1,d,{part:It(y/.11),after:Math.max(0,y-.11),near:!0});let M=Ke(y,.42,_+.1),S=Math.max(0,y-_);b.from.set(Q(m[0]+.5,-2.6+S*.9,M),Q(m[1]-.3,-.9+S*.25,M),Q(m[2]+1.7,12/u-S*.25,M)),b.to.set(Q(m[0],0,M),Q(m[1],.3,M),Q(m[2],0,M)),b.fov=Q(34,26,M)+3*pe(y,_,5),b.roll=Q(-.1,0,M),b.shake=.4*pe(y,.11,9)+1.4*pe(y,_,5),p.letters.forEach((x,w)=>{let C=g+w*Math.min(.05,.4/p.letters.length),E=$e(y,C,C+.42,3);x.visible=y>C,x.position.y=(1-E)*-1.1,x.rotation.set(0,(1-E)*2.6,0)}),l.metals.shine(.5+y*.8),h.cue(y<.45?"leg":"party",{pace:y<.45?8:9,more:{cool:.35,words:.5,burst:o?.7:.3,wild:o?1:.7,env:.5},mode:"up"}),f.crown.uniforms.hit.value=[0,y%.95,1.4,0],c.tubes.uniforms.kick.value=2*pe(y,_,1.8),ps(i,y,_),y<g?l.sparks.burst(m[0],m[1],m[2]+.06,{fast:3.4,wide:1.1,fall:3,life:.6,size:.7}).at(y-.11):l.sparks.burst(0,Y+.05,1.9,{fast:8,wide:1.8,fall:7,life:1.1,way:[0,.7,.3],heat:n}).at(y-_),l.fire.at(y),l.paper.uniforms.spread.value=1,l.paper.at(o?y-_:-1),l.more.fountain([[-5.6,Y,.2],[5.6,Y,.2]],{long:1.4,fast:8}).at(y-_),a&&l.rain.at(y-_),y>_+.15&&i.titles.third("leg",r,n,s,a)},end:()=>p.group.removeFromParent()}}function sp(i,{darts:e,name:t,color:n,text:s,more:r=[],record:o=null,metal:a="gold"}){let{set:l,stage:c,desk:h}=i,{board:f}=c,u=fs(i,{darts:e,color:n,colors:["#ffa51f",i.theme.second],y:1.2,z:-1.6,size:1.15}),p=ds(i,s,a,n,{room:7*u,high:2.3,z:1.9});l.colors("#ffb52e","#fff4d6",n,"#ffd98a"),jn(c.wall,o??s,o?"#ffb63d":"#ffffff");let d=e.filter(y=>y.x!==null&&y.x!==void 0),v=.52,m=d.length*v+.05,g=m+.5;l.fire.set([[-4.8,-1.4,g],[4.8,-1.4,g+.04],[-3.3,-3.2,g+.18],[3.3,-3.2,g+.22]]);let _=y=>[d[y].x*1.15,1.2+d[y].y*1.15,-1.6];return{long:g+4.4,sounds:[...d.map((y,b)=>[b*v+.08,`dart${1+b}`]),[Math.max(0,g-.86),"rise"],[g,"leg"],[g,"boom"]],at(y){let{view:b}=c,M=Math.min(d.length-1,Math.floor(y/v)),S=Math.max(0,y-g);if(y<m&&M>=0){let w=y-M*v;d.forEach((N,I)=>{let U=e.indexOf(N);I<M?i.fly(U,N,{part:1,after:9}):I>M?c.darts[U].group.visible=!1:i.fly(U,N,{part:It(w/.1),after:Math.max(0,w-.1),near:!0})});let[C,E,R]=_(M);b.from.set(C+(M%2?-.7:.7)+w*.2,E-.4,R+1.9-w*.3),b.to.set(C,E,R),b.fov=34,b.roll=M%2?.1:-.1,b.shake=.5*pe(w,.1,9),l.sparks.burst(C,E,R+.06,{fast:3.2,wide:1.1,fall:3,life:.5,size:.7}).at(w-.1),i.titles.third(`way ${M}`,i.ui.bed(d[M].bed),n)}else{y<g&&i.titles.off();let w=$e(y,m,g+.3,2);b.from.set(Q(1.6,-1.2+S*.5,w),Q(-1.1,.1+S*.1,w),Q(7.5,12.4,w)/u-S*.15),b.to.set(0,Q(-.4,.2,w),Q(1.6,0,w)),b.fov=27+4*pe(y,g,5),b.roll=0,b.shake=.5*Ke(y,m,g)*(y<g?1:0)+2*pe(y,g,5),l.sparks.burst(0,Y+.1,2.1,{fast:10,wide:1.6,fall:7,life:1.4,way:[0,.8,.3],size:1.4}).at(y-g)}let x=Lt(y,m,g,1.6);p.group.visible=y>m,p.group.position.y=Y-(1-x)*p.size*1.05+.04*pe(y,g,7)*Math.sin(y*40),l.metals.shine(.9+y*.4),h.cue(y<g?"leg":"party",{pace:y<g?10:15,more:y<g?{key:6,keyWide:.5,close:0,dark:.9}:{words:.55},mode:S<2?"up":"cross"}),h.white=.2*pe(y,g,9),f.crown.uniforms.hit.value=[0,y<m?y%v:S%.95,1.5,0],c.tubes.uniforms.kick.value=2.2*pe(y,g,1.8),ps(i,y,g),l.rays.uniforms.color.value.set("#7aa2ff"),l.rays.set(0,.6,-2.6,17,.2*Ke(y,g,g+.2),1),l.smoke.uniforms.from.value.set(0,Y,2),l.smoke.at(y-g),l.fire.at(y),l.paper.at(y-g),l.more.fountain([[-5.6,Y,.2],[5.6,Y,.2]],{long:2.4}).at(y-g-.2),o&&l.rain.at(y-g-.6),y>g+.5&&i.titles.third("finish",t,n,r,o)},end:()=>p.group.removeFromParent()}}function rp(i,{darts:e,name:t,color:n,text:s,hot:r,record:o=null}){let{set:a,stage:l,desk:c}=i,h=fs(i,{darts:e,color:n,colors:[n,i.theme.second],y:1.1,z:-1.8,size:1.12}),f=ds(i,s,"silver",n,{room:6.6*h,high:2.1,z:1.7}),u=.3;o&&jn(l.wall,o,"#ffb63d");let p=f.width*f.size/2;return r&&a.fire.set([-.8,-.4,0,.4,.8].map((d,v)=>[d*p,1.1,u+.05+Math.abs(v-2)*.05]).concat([[-p-.9,1.4,u+.35],[p+.9,1.4,u+.4]])),{long:o?3.4:r?2.9:2.3,sounds:[[0,"whoosh"],[u,r?"fire":"sting"],[u,"boom",{volume:r?.8:.45}]],at(d){let{view:v}=l,m=$e(d,0,u,1.6),g=.3*pe(d,u,5)*Math.cos((d-u)*16);f.group.position.x=-(1-m)*15,f.letters.forEach((y,b)=>y.rotation.set(0,0,d<u?.12:-g*(1+b*.2))),v.from.set(1.4-d*.5,-.5+d*.15,11.6/h),v.to.set(0,.15,0),v.fov=27+3*pe(d,u,5),v.roll=0,v.shake=1.5*pe(d,u,5),a.metals.shine(.4+d);let _=r?{cool:.25,people:1.1}:{burst:.2,beams:.5,people:.7,wild:.45,cool:.6};c.cue("party",{pace:14,more:o?{..._,words:.5}:_,mode:"fan"}),a.sparks.burst(p*.6,Y+.04,1.9,{fast:9,wide:.7,fall:6,life:.8,way:[1,.45,.4],size:1.1}).at(d-u+.08),ps(i,d,u),a.fire.mesh.material.uniforms.tall.value=3.4,a.fire.at(r?d:-1),o&&a.rain.at(d-u),d>.45&&i.titles.third("ton",t,n,[],o)},end:()=>{f.group.removeFromParent(),a.fire.mesh.material.uniforms.tall.value=4.2}}}function op(i,{darts:e,name:t,color:n,text:s}){let{set:r,stage:o,desk:a}=i,l=fs(i,{darts:e,color:n,colors:["#ff3b2e","#5a0d16"],y:1.15,z:-1.8,size:1.12}),c=ds(i,s,"red",n,{room:7.4*l,high:1.9,z:1.7}),h=.2,f=.95;return{long:2.1,sounds:[[0,"bust1"],[f,"bust2",{volume:.7}]],at(u){let{view:p}=o;c.letters.forEach((d,v)=>{let m=Lt(u,h-.2,h+v*.02,2),g=f+v*.1,_=It((u-g)/.34),y=_>=1?.09*pe(u,g+.34,6)*Math.abs(Math.sin((u-g)*20)):0;d.position.y=(1-m)*(5/c.size),d.rotation.set(Math.PI/2*(_*_-y)*(_>0?1:0),0,.05*(v%2?1:-1)*_),d.position.z=_*.3}),p.from.set(-1.8+u*.5,.5,11.4/l),p.to.set(0,0,0),p.fov=27,p.roll=-.03+.02*u,p.shake=1.1*pe(u,h,6)+.7*pe(u,f+.5,5),a.cue("night",{pace:u<.1?40:6,more:{key:2.4,keyWide:.6,env:.75,rim:1.6,ring:.6,crown:.5,rings:.6,people:.25,dark:.35,edge:.95}}),o.tubes.uniforms.kick.value=1.4*pe(u,.02,9),ps(i,u,h,.4,.03),u>.5&&i.titles.third("bust",t,n)},end:()=>c.group.removeFromParent()}}function ap(i,{name:e,color:t,by:n,killer:s,out:r}){let{set:o,stage:a,desk:l}=i,c=fs(i,{darts:[],color:t,colors:["#ff3b2e",i.theme.second],y:1.5,z:-3.4}),h=ds(i,e,"silver",t,{room:7.8*c,high:1.8,z:1.2}),f=.62,u=a.darts[0];u.tint(s),u.group.visible=!0;let{board:p}=a,d=h.width*h.size/2;return{long:3.7,sounds:[[0,"whoosh"],[f,"boom"],[f,"bust2"]],at(v){let{view:m}=a,g=v/f,_=Q(-d-7,d+7,g*.62);u.group.position.set(_/1.08,(-1-1.5)/1.08,(1.2+3.4)/1.08),u.group.rotation.set(0,-Math.PI/2,0),u.group.scale.setScalar(2.6),u.body.rotation.z=v*16;for(let y of u.trails)y.visible=!0,y.material.uniforms.power.value=1.4;h.letters.forEach((y,b)=>{let M=(y.home.x*h.size+d)/(2*d),S=f*(.52+.3*M);if(v<S)return;let x=ki(v-S,{from:[0,0,0],speed:[2.2+b%3,5+b%2*1.6,1.4-b*.6],floor:0,fall:11,bounce:.4,times:4});y.position.set(y.home.x+x.x/h.size,x.y/h.size,x.z/h.size);let w=Math.min(1.9,(v-S)*1.4);y.rotation.set(w*(b%2?2:-1.6),w*1.2,x.rest?-Math.PI/2:-w*2.2)}),m.from.set(2.6-v*.7,-.6+v*.2,11.2/c),m.to.set(0,-.1,0),m.fov=27+4*pe(v,f,4),m.roll=0,m.shake=1.9*pe(v,f,5),o.metals.shine(.5+v*.5),l.cue("party",{pace:14,more:{cool:.3,wall:.3,tubes:.7,people:.8},mode:"fan"}),o.sparks.burst(0,-.9,1.4,{fast:9,wide:1.2,fall:6,life:.9,way:[1,.5,.4],size:1.2}).at(v-f*.6),ps(i,v,f*.7),v>.9&&i.titles.third("out",n,s,[`\u25B6 ${e}`],r)},end:()=>{h.group.removeFromParent(),u.group.scale.setScalar(1)}}}function lp(i,{darts:e,name:t,color:n,from:s,to:r,more:o=[]}){let{set:a,stage:l,desk:c}=i,h=fs(i,{darts:e,color:n,colors:["#ff5a3c",i.theme.second],y:1.2,z:-2});l.renderer.localClippingEnabled=!0;let f=Y+1,u=new F(.24,1,0).normalize(),d=[new nn(u.clone(),0),new nn(u.clone().negate(),0)].map(g=>{let _=a.metals.silver.clone(),y=a.metals.silverSide.clone();_.onBeforeCompile=a.metals.silver.onBeforeCompile,_.clippingPlanes=y.clippingPlanes=[g];let[b]=[a.word(s,"gold",{front:_,side:y})],M=b.fit(6.6*h,2);return b.group.scale.setScalar(M),b.group.position.set(0,Y,1.7),l.props.add(b.group),{w:b,plane:g,front:_,side:y}}),v=ds(i,r,"red",n,{room:5*h,high:2,z:1.7}),m=.42;return{long:2.9,sounds:[[m-.1,"whoosh"],[m,"bust1"],[1.5,"boom",{volume:.6}]],at(g){let{view:_}=l,y=Math.max(0,g-m-.12),b=[y*y*5.5,y*y*-1.32-Math.max(0,y-.35)**2*8,0];d[0].w.group.position.set(b[0],Y+b[1],1.7),d[0].w.group.rotation.z=-y*y*.9,d[0].plane.normal.copy(u).applyAxisAngle(new F(0,0,1),d[0].w.group.rotation.z),d[0].plane.constant=-d[0].plane.normal.dot(new F(b[0],f+b[1],0)),d[1].plane.constant=u.y*f;let M=Lt(g,1.05,1.4,2);d[1].w.group.position.y=Y-M*2.4,d[0].w.group.visible=y<1.1;let S=Lt(g,1.2,1.5,2);v.group.visible=g>1.2,v.group.position.y=Y+(1-S)*6,_.from.set(-1.4+g*.4,0,11.6/h),_.to.set(0,.1,0),_.fov=27,_.roll=0,_.shake=.8*pe(g,m,6)+1.4*pe(g,1.5,6),a.metals.shine(.5+g*.7),c.cue("party",{pace:12,more:{cool:.3,burst:0,wall:.3,beams:.4,people:.6,wild:.3},mode:"fan"}),a.sparks.burst(Q(-3,3,It((g-m+.1)/.14)),f,2,{fast:6,wide:1.2,fall:7,life:.7,way:[.6,.5,.6]}).at(g-m+.1),ps(i,g,1.5,.4,.03),g>.6&&i.titles.third("half",t,n,o)},end:()=>{for(let{w:g,front:_,side:y}of d)g.group.removeFromParent(),_.dispose(),y.dispose();v.group.removeFromParent()}}}function hc(i,{sides:e,title:t}){let{stage:n,set:s,desk:r,home:o}=i,{view:a}=n,l=Math.max(.46,Math.min(1,i.wide/1.55)),c=e.slice(0,8),h=60/112,f=2*h,u=(c.length>4?1:c.length>2?2:3)*h,p=f+u*c.length,d=p+1.5,{places:v}=i;n.panel.group.visible=!0,n.board.group.position.set(v.board.x,v.board.y,0),jn(n.wall,t,"#ffffff");let m=c.map(g=>{let[_,y]=s.metals.own(g.color).map(S=>{let x=S.clone();return x.onBeforeCompile=S.onBeforeCompile,x}),b=s.word(g.name.toLocaleUpperCase(),"gold",{front:_,side:y,deep:.3}),M=b.fit(7.6*l,1.75);return b.group.scale.setScalar(M),b.group.position.set(0,Y,2.4),b.metals=[_,y],n.props.add(b.group),b});return{long:d,sounds:[[0,"walk"],...c.slice(1).map((g,_)=>[f+(_+1)*u,"boom",{volume:.35}]),[p+.15,"whoosh",{volume:.7}]],at(g){let _=Math.min(c.length-1,Math.max(0,Math.floor((g-f)/u))),y=g-f-_*u,b=g>f,M=Ke(g,p,d);m.forEach((R,N)=>{R.group.visible=b&&N===_&&M<.75,N===_&&R.letters.forEach((I,U)=>{let z=$e(y,U*.02,.22+U*.02);I.position.y=(1-z)*-1.15-(N<c.length-1?Ke(y,u-.14,u)*1.4:M*2),I.rotation.y=(1-z)*1.4})});let S=c[_];r.colors(b?S.color:i.theme.second,i.theme.second),M>0?r.cue("play",{pace:3,mode:"fan"}):r.cue(b?"party":"night",{pace:b?9:5,more:b?{wall:.35,words:.4,tubes:.6,burst:.2,beams:.9,people:.7,wild:.6,key:2.5,panel:.05,ring:.2,crown:.4,dark:.3}:{beams:.5,panel:.02,people:.14,phones:.5},mode:b?"board":"people"});let x=(_%2?1:-1)*Q(.5,.34,Math.min(1,y/u)),w=b?[Math.sin(x)*11/l,Q(-1.1,-.7,y),2.4+Math.cos(x)*10.4/l]:[Q(2.4,.6,g/f),Q(-1.3,-1,g/f),17/l],C=b?[0,-.65,2.2]:[0,Q(1.6,.4,g/f),0],E=M*M*(3-2*M);a.from.set(Q(w[0],o.from.x,E),Q(w[1],o.from.y,E),Q(w[2],o.from.z,E)),a.to.set(Q(C[0],o.to.x,E),Q(C[1],o.to.y,E),Q(C[2],o.to.z,E)),a.fov=Q(26,24,E),a.roll=b?x*.06*(1-E):0,a.shake=b?.9*pe(y,.02,6)*(1-E):0,s.metals.shine(g*.7);for(let R of m)for(let N of R.metals)N.envMapRotation.set(0,g*.9,0);b&&M===0?s.more.fountain([[-4.6,Y,1.2],[4.6,Y,1.2]],{long:u*.6,fast:7,heat:S.color}).at(y):s.more.at(-1),i.number.group.visible=M>.3},end(){for(let g of m){g.group.removeFromParent();for(let _ of g.metals)_.dispose()}i.number.group.visible=!0}}}var xi={key:5.6,keyWide:.4,spot:0,close:0,env:.42,rim:.7,dark:1,ring:1,crown:.9,fill:.28,panel:1,number:1,wall:.7,calm:1,burst:0,words:0,cool:0,tubes:.55,chase:.45,beams:.6,speed:1,haze:1,fog:.5,people:.5,wild:.03,phones:.1,flash:0,rings:.5,gloss:1,exposure:1,bloom:.13,streaks:.08,edge:.6,grain:.012,split:0,colorful:1.1,contrast:.35,black:0,white:0,tint:[1,1,1]},cp={play:xi,leg:{...xi,key:6,keyWide:.24,spot:.35,close:.6,wall:.1,tubes:.12,beams:.12,people:.16,phones:.16,rings:.2,panel:.8,crown:.4,dark:.5,edge:.85,fog:.3},match:{...xi,key:9,keyWide:.085,spot:.4,close:1,env:.12,rim:.25,dark:.32,ring:.16,crown:.12,fill:.05,panel:.62,number:.75,wall:.012,tubes:0,beams:0,haze:1.4,fog:.26,people:.05,wild:0,phones:.3,rings:.05,gloss:.9,bloom:.2,streaks:.16,edge:1,grain:.05,colorful:1},party:{...xi,cool:1,wall:.55,burst:.7,calm:.3,tubes:1.5,chase:1,beams:.8,speed:2.4,fog:.4,people:1.3,wild:1,phones:.2,flash:1,rings:1.6,crown:1.6,fill:.7,bloom:.12,streaks:.14,edge:.75,contrast:.5},night:{...xi,key:.6,env:.1,rim:.4,dark:.22,ring:.1,crown:.1,fill:.05,panel:.3,wall:.03,tubes:.04,beams:.05,people:.08,phones:.35,rings:.05,edge:.9},black:{...xi,key:0,env:.03,rim:.05,dark:.1,ring:0,crown:0,fill:0,panel:.05,number:.2,wall:0,tubes:0,beams:0,fog:.05,people:.02,phones:.15,rings:0}},uc=class{constructor(e){this.stage=e,this.now={...xi},this.goal=xi,this.pace=3,this.main=new Ee("#ffa51f"),this.second=new Ee("#4b2bff"),this.mainGoal=this.main.clone(),this.secondGoal=this.second.clone(),this.leaning=new Ee,this.wanted=new Ee,this.leans=0,this.leant=0,this.mode="fan",this.time=0,this.target=[0,0],this.white=0,this.beat=0}cue(e,{pace:t=3,more:n=null,mode:s=null}={}){this.goal=n?{...cp[e],...n}:cp[e],this.pace=t,s&&(this.mode=s)}colors(e,t,n=!1){this.mainGoal.set(e),this.secondGoal.set(t),n&&(this.main.copy(this.mainGoal),this.second.copy(this.secondGoal))}lean(e,t){this.leaning.set(e??this.secondGoal),this.leans=e?t*.8:0}jump(){Object.assign(this.now,this.goal),this.main.copy(this.mainGoal),this.second.copy(this.secondGoal)}move(e){let{now:t,goal:n,stage:s}=this,r=1-Math.exp(-e*this.pace);for(let o of Object.keys(xi))o==="tint"?t.tint=t.tint.map((a,l)=>a+(n.tint[l]-a)*r):t[o]+=(n[o]-t[o])*r;this.main.lerp(this.mainGoal,1-Math.exp(-e*4)),this.leant+=(this.leans-this.leant)*(1-Math.exp(-e*.5)),this.wanted.copy(this.secondGoal).lerp(this.leaning,this.stage.panel.group.visible?this.leant:0),this.second.lerp(this.wanted,1-Math.exp(-e*2.5)),this.time+=e*t.speed,this.apply()}apply(){let{now:e,stage:t,main:n,second:s,beat:r}=this,{board:o,wall:a,tubes:l,floor:c,crowd:h,haze:f,rig:u,panel:p,key:d,left:v,right:m,film:g,scene:_}=t;d.intensity=e.key*(1+r*.35),d.angle=e.keyWide;let{group:y}=o,[b,M]=this.target.map(C=>C*y.scale.x);d.target.position.set(y.position.x+b*e.close,y.position.y+M*e.close,0);let{follow:S,spot:x}=u;S.visible=e.spot>.01,S.position.set(y.position.x+b+2.6,y.position.y+M+5,3.4),S.lookAt(2*S.position.x-y.position.x-b,2*S.position.y-y.position.y-M,2*S.position.z),x.power.value=e.spot*(1+r*.5),x.reach.value=7.2,_.environmentIntensity=e.env,v.intensity=e.rim*1.6,m.intensity=e.rim*1.6,v.color.copy(s).lerp(nu,.25),m.color.copy(n).lerp(nu,.25),o.shared.uDark.value=e.dark,o.light.uniforms.color.value.copy(n),o.light.uniforms.power.value=e.ring*3.4*(1+r*1.2),o.crown.uniforms.color.value.copy(n),o.crown.uniforms.power.value=e.crown*2.2,o.crown.uniforms.fill.value=e.fill+r*.5,p.uniforms.color.value.copy(n),p.uniforms.power.value=e.panel,p.rim.uniforms.power.value=e.panel;for(let C of[a,l,c,h,f])C.uniforms.color.value.copy(n),C.uniforms.second.value.copy(s);for(let C of[a,f])C.uniforms.color.value.lerp(hp,e.cool);a.uniforms.power.value=e.wall,a.uniforms.burst.value=e.burst,a.uniforms.calm.value=e.calm,a.uniforms.show.value=e.words,l.uniforms.power.value=e.tubes,l.uniforms.chase.value=e.chase,c.uniforms.rings.value=e.rings,c.uniforms.gloss.value=e.gloss,h.uniforms.power.value=e.people,h.uniforms.wild.value=e.wild,h.uniforms.phones.value=e.phones,h.uniforms.flash.value=e.flash,f.uniforms.power.value=e.fog,u.shared.haze.value=e.haze,t.number&&(t.number.uniforms.power.value=e.number),u.heads.forEach((C,E)=>{let{uniforms:R,low:N,share:I}=C;R.color.value.copy(E%2?n:s).lerp(hp,E%2?e.cool*.75:0).lerp(nu,.12),R.power.value=e.beams*(N?.8:1);let[U,z,B]=ly[this.mode](C,E,I*2-1,this.time);u.aim(C,U,z,B)});let{set:w}=g;for(let C of["exposure","bloom","streaks","edge","grain","split","colorful","contrast","black","white"])w[C].value=e[C];w.white.value+=this.white,w.tint.value.set(...e.tint)}},nu=new Ee("#ffffff"),hp=new Ee("#3f7bff"),ly={fan:({low:i,place:e},t,n,s)=>i?[n*9+Math.sin(s*.31+t)*2.4,9,-7+Math.cos(s*.23+t)]:[n*9+Math.sin(s*.27+t*.8)*2.4,Y,Math.min(-2.6,e.z-.4+Math.cos(s*.21+t)*1.4)],cross:({low:i},e,t,n)=>i?[-t*5+Math.sin(n*.9+e)*2,10,-3]:[-t*7+Math.sin(n*.8+e*.7)*3,Y,2+Math.cos(n*.6+e)*2],up:({low:i,place:e},t,n,s)=>i?[e.x+n*3+Math.sin(s+t)*.8,12,e.z]:[n*16,7+Math.sin(s*1.1+t*1.3)*3,14],people:({low:i},e,t,n)=>i?[t*12+Math.sin(n*.7+e*2)*4,8,8]:[t*13+Math.sin(n*.9+e*1.7)*5,Y-.4,11+Math.cos(n*.8+e)*4],board:({low:i},e,t,n)=>i?[t*2,5,-1]:[Math.sin(n+e)*.6,.1,-.4]};var up=24,cy=yl.degToRad;function hy({game:i},{sides:e}){let t=e.filter(a=>typeof a.value=="number"&&!a.out);if(t.length<2)return[null,0];let n=i.mode==="x01"||i.lowestWins===!0,[s,r]=[...t].sort((a,l)=>n?a.value-l.value:l.value-a.value),o=i.mode==="x01"?i.start??501:Math.max(20,Math.abs(s.value),Math.abs(r.value));return[s.color,Math.min(1,Math.abs(s.value-r.value)/o*2.2)]}var fp={shown:null,third(){},loud(){},show(){},off(){}},uy=["max","winner","trick"],fc=class{static moments=Qs;constructor(e,t){this.stage=e,this.desk=new uc(e),this.set=new ec(e),this.later=[],this.played=new Map,this.waves=null,this.ui=null,this.toys=new tc(e.world,e.letters),this.moment=null,this.theme=t,this.pen=new cs(e.panel.pen),this.number=e.number=new $l(e.letters),e.panel.group.add(this.number.group),this.time=0,this.flat=!1,this.flights=[],this.kick=0,this.model=null,this.titles=fp,this.tense=null,this.zoom=0,this.rest=0,this.mark=e.board.mark,this.home={from:new F,to:new F},this.eye={from:new F,to:new F}}wear(e){this.theme!==e&&(this.theme=e,this.model=null,this.thrown=null,this.stage.darts.forEach(t=>t.group.visible=!1),this.flights=[])}quiet(){this.ui=null,this.titles=fp,this.later=[],this.played.clear(),this.crowd=this.heart=this.layers=null,this.moment?.own&&this.close()}get resting(){return!this.moment&&!this.tense&&this.rest>2.5}get still(){return!this.moment&&!this.flights.length&&this.rest>.2}colorOf(e){return this.theme.seats[(e.seat-1)%this.theme.seats.length]}play(e,t){this.played.get(e)?.stop(),this.played.set(e,this.ui?.play(e,t))}sound(e,t=0,n){this.later.push({at:this.time+t,run:()=>this.play(e,n)})}plate(e,t,n,s,r=null,o=2.6){let{titles:a}=this;a.third(e,t,n,s,r,this.clear()),this.later.push({at:this.time+o,run:()=>a.shown===e&&a.off()})}wave(e,t=1){this.waves={color:e,power:t,at:this.time},this.stage.board.crown.uniforms.hit.value=[0,0,t,0]}hush(){for(let e of[this.crowd,...this.layers??[]])e?.volume?.(0,.05);this.heart?.stop(),this.heart=null,this.sound("ohh",1.05),this.later.push({at:this.time+2.6,run:()=>this.listen()})}fell({bed:e,dart:t},{darts:n},s){let r=n[t-1];this.desk.cue("play",{pace:.9}),s.decides==="match"?this.hush():this.sound("ohh",.2);let o=r?.x===null||!r?null:Ud(s.beds,r.x,r.y);o!==null&&o>0&&o<30&&this.plate(`miss ${this.time}`,`${this.ui.number(o,1)} mm`,this.model.up.color,[`${this.say.missed} ${this.ui.bed(s.beds.find(a=>a!=="MISS")??e)}`],null,2.4)}async warm(e){let{stage:t}=this,{width:n,height:s}=this;t.size(320,180,1);for(let r of uy){await e(),this.held??={places:null,size:[320,180]},this.open(Qs[r],{darts:[{bed:"T20",x:0,y:.6},{bed:"T20",x:.01,y:.6},{bed:"T20",x:-.01,y:.6}],name:"A",names:["A1"],color:"#ffb02e",trick:"breakfast",count:3},{width:320,height:180,ratio:1});for(let o of[.2,1.4,3])await e(),this.move(o-this.moment.time),await t.renderer.compileAsync(t.scene,t.camera),t.draw(o);this.close()}n&&this.room(n,s,this.ratio)}clear(){let{board:e,high:t,tall:n}=this.places;return n?`${(.5-(e.y-this.home.to.y-1.17*e.scale)/t)*100}%`:""}room(e,t,n){Object.assign(this,{width:e,height:t,ratio:n}),this.stage.size(e,t,n),this.settle()}settle(){let{stage:e,width:t,height:n,ratio:s}=this,r=this.places=Fl(t,n,this.model?.sides.length,this.model?.shape),o=Math.max(0,Y+.1-(r.panel.y-r.panel.h/2));r.board.y+=o,r.panel.y+=o;let{board:a,panel:l,high:c}=r;this.far=c/2/Math.tan(cy(up/2)),e.view.fov=up,e.board.group.position.set(a.x,a.y,0),e.board.group.scale.setScalar(a.scale),e.key.position.set(a.x+1.5*a.scale,a.y+6.2,7.4),e.panel.size(l.w,l.h,n*s*1.08/c),e.panel.stand(l.x,l.y,l.z,l.turn),this.home.from.set(0,o+(r.tall?.1:.16),this.far),this.home.to.set(0,o,0),e.renderer.shadowMap.needsUpdate=!0,this.write()}write(e=!1){let{stage:t,model:n,pen:s,number:r}=this;if(!n)return;let{canvas:o}=t.panel,a=Zl(s,o.width,o.height,n,{solid:!0,blocks:this.places.blocks});if(t.panel.shown(),r.group.visible=a!==null,!a)return;let l=a.size/o.height*t.panel.height;r.set(a.text,e),r.group.scale.setScalar(l),r.group.position.set((a.x/o.width-.5)*t.panel.width+r.width*l/2,(.5-a.y/o.height)*t.panel.height,.1+l*.07),r.uniforms.color.value.set(a.color)}walkon(e){let{match:t,game:n}=e;if(!t?.fresh||e.darts.length||n.mode==="bull_off"||this.known===n.id)return;this.known=n.id;let{width:s,height:r,ratio:o}=this;this.open(hc,{sides:this.model.sides,title:n.name},{width:s,height:r,ratio:o}),this.moment.own=!0}listen(){let{ui:e,theme:t,tense:n}=this;if(!e)return;let s=t.crowd?n==="match"?.05:n?.4:1:0;if(t.music&&(this.layers=qd.map(([r,o])=>{let a=n==="match"||this.heat<o?0:n?.45:1,l=e.play(r,{loop:!0,volume:a});return l.volume?.(a,a?2:1.2),l})),t.crowd&&(this.crowd=e.play("crowd",{loop:!0,volume:s}),this.crowd.volume?.(s,n?1.6:2.5)),n){let r={leg:.5,set:.7,match:1}[n];this.heart=e.play("heart",{loop:!0,volume:r})}else this.heart?.stop(),this.heart=null}between(e,t){let n=e.match?.lastLeg;if(!n||n.leg===t)return;let{say:s,ui:r}=this,[o]=n.winners;if(!o)return;let a=[`${r.t("score_legs")} ${n.leg}`,n.checkout?`${s.checkout} ${n.checkout}`:"",n.darts?s.darts_in.replace("{count}",n.darts):""];this.later.push({at:this.time+.5,run:()=>this.plate(`leg ${n.leg}`,n.winners.map(l=>l.name).join(" & "),this.colorOf(o),a,null,4.5)})}chat(){let{model:e,say:t,ui:n}=this;if(!e||!n||this.height<300)return;let s=e.sides.flatMap(r=>r.average===null?[]:[[r.name,r.color,[`${t.average} ${n.number(r.average,1)}`]]]);e.next&&!e.paused&&s.push([e.next,this.theme.second,[t.next]]),s.push(["Big Show",this.theme.seats[0],[e.name]]),this.chats=((this.chats??-1)+1)%s.length,this.plate(`chat ${this.time}`,...s[this.chats],null,5)}show(e,t,n){this.moment?.own&&t.cause!=="first"&&t.cause!=="size"&&this.close();let s=this.model,r=this.lastLeg;this.lastLeg=e.match?.lastLeg?.leg??null,this.heat=Xd(e);let o=this.model=Kl(e,n,this.theme),{stage:a,desk:l}=this;(s?.sides.length!==o.sides.length||s.shape!==o.shape)&&this.settle(),this.say=o.say;let{animate:c}=t,h=o.stakes?.decides??null;o.tense=h,l.colors(o.up.color,this.theme.second),l.lean(...hy(e,o)),this.darts(e,t,o),this.aim(e,o),this.write(c),h!==this.tense&&(this.tense=h,l.cue(h===null?"play":h==="match"?"match":"leg",{pace:h===null?1.6:2.4})),this.rest=0,c||l.jump(),this.listen(),c&&this.between(e,r)}darts({darts:e,visit:t},{animate:n},s){let{stage:r}=this,o=this.thrown??[],a=e.map((l,c)=>`${t.id}.${c}.${l.bed}`);r.darts.forEach((l,c)=>{let h=e[c];if(!h){l.group.visible&&!(n&&o[c]&&!this.leave(c))&&(l.group.visible=!1);return}if(a[c]===o[c])return;let[f,u]=no(h,c);l.tint(s.up.color),l.group.visible=h.bed!==null;let p=Math.sin((t.id+c*7.3)*12.9898)*43758.5453%1,d={x:f,y:u,side:.36+(c-1)*.12+p*.1,lean:.36+Math.abs(p)*.1};n?this.flights.push({one:l,pose:d,at:this.time,long:.17,bed:h.bed,landed:!1}):l.fly(d)}),this.thrown=a}leave(e){let t=this.stage.darts[e];return this.flights.some(n=>n.one===t&&n.out)||this.flights.push({one:t,out:!0,at:this.time+e*.05,from:t.group.position.clone(),turn:t.group.rotation.x}),!0}open(e,t,{width:n,height:s,ratio:r=this.ratio}){this.close();let{stage:o}=this;this.held={places:this.places,size:[this.width,this.height]},this.resize({width:n,height:s,ratio:r}),o.panel.group.visible=!1,o.board.mark.visible=!1,this.desk.beat=0,this.say=Jl(this.ui?.language??"en"),this.moment={...e(this,t),time:0},this.moment.due=[...this.moment.sounds??[]].sort((a,l)=>a[0]-l[0]),this.heart?.stop(),this.heart=null;for(let a of this.layers??[])a.volume?.(0,.12);this.crowd?.volume?.(.35,.3);for(let[a,l]of this.moment.due)a>.25&&this.ui?.play(l,{volume:0})?.stop();return this.moment}resize({width:e,height:t,ratio:n}){this.now={width:e,height:t},this.stage.crowd.uniforms.over.value=e<t?1:0,this.stage.size(e,t,n,!0),this.wide=e/t}close(){if(!this.moment)return;let{stage:e,held:t}=this;this.moment.end?.(),this.moment=null,this.set.clear(),e.panel.group.visible=!0,e.film.set.shock.value=[0,0,0,0],e.film.set.shock2.value=[0,0,0,0],e.tubes.uniforms.kick.value=0,this.titles.off(),this.desk.white=0,this.desk.mode="fan",[this.width,this.height]=t.size,this.width&&(e.size(this.width,this.height,this.ratio),this.settle()),this.model&&this.desk.colors(this.model.up.color,this.theme.second),this.desk.cue(this.tense===null?"play":this.tense==="match"?"match":"leg",{pace:1.4})}pose(e,t,n=3){this.flights=[],this.stage.darts.forEach((s,r)=>{let o=e[r];s.group.visible=!!o&&o.bed!==null&&r<n,o&&(s.tint(t),s.fly(this.poseOf(o,r)))})}poseOf(e,t){let[n,s]=no(e,t);return{x:n,y:s,side:.3+(t-1)*.12,lean:.32+t*.035}}fly(e,t,{part:n,after:s,near:r=!1}){let o=this.stage.darts[e],a=this.poseOf(t,e);o.group.visible=!0,o.fly({...a,part:n,after:s,...r?{from:[a.x+.9,a.y-.9,4.2]}:{}})}aim(e,t){let n=as(e),s={},r=this.stage.board.light.uniforms.color.value.clone(),o=kl(e),a=n?n.decides==="match"?7:4:t.owners?2.6:1.1;for(let l of o??[])r.set(t.owners?.[l]??t.up.color),s[l]=[r.r*a,r.g*a,r.b*a,1];this.stage.board.glow(s),this.target=o?.length?js(o[0]):[0,0],this.desk.target=this.target,this.stage.board.mark.position.set(this.target[0],this.target[1],.03)}move(e){let{stage:t,desk:n}=this;this.time+=e,this.rest+=e,this.rest>18&&Math.floor((this.rest-18)/16)!==Math.floor((this.rest-e-18)/16)&&this.chat();let{crown:s}=t.board,{hit:r}=s.uniforms;if(r.value[1]+=e,this.later.length){let l=this.later.filter(c=>c.at<=this.time);this.later=this.later.filter(c=>c.at>this.time);for(let c of l)c.run()}let o=t.floor.uniforms.wave;if(this.waves){let l=this.time-this.waves.at;o.value=[this.places?.board.x??0,0,l*8,this.waves.power*Math.exp(-l*2.2)],l>2.5&&(this.waves=null,o.value=[0,0,-9,0])}if(this.moment){let{moment:l}=this;for(l.time+=e;l.due.length&&l.due[0][0]<=l.time+.008;){let[,c,h]=l.due.shift();this.play(c,h)}l.at(l.time,e),n.move(e),l.own&&l.time>=l.long&&(this.close(),this.desk.jump(),this.listen());return}if(this.flights=this.flights.filter(l=>{let{one:c,pose:h,at:f,long:u}=l,p=this.time-f;if(l.out){let v=Math.max(0,p)/.34;return c.group.position.set(l.from.x,l.from.y-v*v*1.6,l.from.z+v*2.2),c.group.rotation.x=l.turn-v*1.4,v<1?!0:(c.group.visible=!1,!1)}let d=p/u;if(c.fly({...h,part:d,after:Math.max(0,p-u)}),d>=1&&!l.landed){l.landed=!0;let v=Qn.indexOf(Number(l.bed?.slice(1)));r.value=[v<0?0:v*Math.PI/10,0,l.bed==="MISS"?.3:{T:1.3,D:1.1}[l.bed[0]]??.7,0],this.kick=1}return p<u+1.2}),this.number.move(e),this.kick*=Math.exp(-e*9),this.tense){let l=this.time%1.1/1.1,c=h=>Math.exp(-Math.max(0,l-h)*14)*(l>=h?1:0);n.beat=(c(0)+c(.24)*.7)*(this.tense==="match"?1:.5)}else n.beat*=Math.exp(-e*6);let{mark:a}=t.board;a.visible=!!this.tense,a.material.uniforms.time.value=this.time,a.material.uniforms.power.value=this.tense==="match"?1:.6,a.material.uniforms.color.value.copy(n.main),n.move(e),this.look(e)}look(e){let{stage:t,home:n,eye:s,time:r,places:o}=this,a=r,l=yl.smoothstep(this.rest,25,45),c=this.tense?this.tense==="match"?1:.45:0;this.zoom+=(c-this.zoom)*(1-Math.exp(-e*(c>this.zoom?.55:1.8)));let h=(.05+l*.4)*this.theme.camera;s.from.copy(n.from),s.to.copy(n.to),s.from.x+=Math.sin(a*.23)*h*1.6,s.from.y+=Math.sin(a*.31+1)*h*.6+l*.5,s.from.z+=l*1.6-this.kick*.03;let f=this.zoom*this.zoom*(3-2*this.zoom),{board:u}=o,p=[u.x+this.target?.[0]*u.scale,u.y+this.target?.[1]*u.scale],d=o.tall?.2:.26;s.from.x+=(p[0]-s.from.x)*d*.4*f,s.from.y+=(p[1]-s.from.y)*d*f,s.from.z*=1-d*.2*f,s.to.x+=(p[0]*.55-s.to.x)*d*.4*f,s.to.y+=(p[1]*.5-s.to.y)*d*f,t.view.from.copy(s.from),t.view.to.copy(s.to),t.view.roll=Math.sin(a*.17)*h*.02,t.view.shake=this.kick*.12*this.theme.camera}draw(){this.stage.bare=this.flat&&!this.moment,this.stage.still=this.still,this.stage.draw(this.time)}};var Bi=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t.append(n),n},er=class{constructor(e){this.root=Bi("div","titles",e),this.shown=null}size(e,t){this.root.classList.toggle("tall",e<t),this.root.classList.toggle("low",e>t*2)}show(e,t){this.shown!==e&&(this.shown=e,this.root.textContent="",t&&t(this.root))}third(e,t,n,s=[],r=null,o=null){this.show(e,a=>{let l=Bi("div","third",a);l.style.setProperty("--c",n),o!==null&&(l.className=o?"third aside tall":"third aside"),l.style.setProperty("--at",o||"auto"),Bi("b","",l).textContent=t;for(let c of s.filter(Boolean))Bi("i","",l).textContent=c;r&&(Bi("small","",l).textContent=r)})}loud(e,t,n,s){this.show(e,r=>{let o=Bi("div","loud",r);o.style.setProperty("--c",n),Bi("span","",o).textContent=t,s&&(Bi("small","",o).textContent=s)})}off(){this.show(null)}};var dc={w:13.4,h:6},fy=3.52,ms={size:.9,x:.1/.9,y:.1/.9};function dy(i,e,t){i.transform(.49,.2,.01,-.53,0,0);for(let n of e)i.drawImage(n,-t*ms.x,-t*(1-ms.y),t,t)}var ru=()=>Promise.all([900,600].map(i=>document.fonts.load(`${i} 20px "Big Show"`,"0A\xDF"))).catch(()=>{}),iu=new Map;function py(i){if(!iu.has(i)){let e=new Image;e.src=i,iu.set(i,{image:e,ready:e.decode().then(()=>!0,()=>!1)})}return iu.get(i)}var _o=i=>i.complete&&i.naturalWidth>0,gs=class{constructor(e,t,n,{glass:s=!1}={}){this.theme=n,this.kind=s?"hall glass":"hall",this.root=document.createElement("div"),this.root.className=this.kind,this.root.innerHTML='<div class="plate"></div><div class="tone"></div><div class="ray" style="left:12%"></div><div class="ray" style="left:46%"></div><div class="ray" style="left:76%"></div><canvas></canvas>',e.append(this.root),[this.plate,this.tone]=this.root.children,this.canvas=this.root.querySelector("canvas"),this.pen=new cs(this.canvas.getContext("2d")),this.screen=document.createElement("canvas"),this.screenPen=new cs(this.screen.getContext("2d")),this.plate.style.backgroundImage=`url("${t.file("hall.webp")}")`,this.images=Object.fromEntries(["board","dart-body","dart-flight"].map(r=>[r,py(t.file(`${r}.webp`))])),this.gone=!1;for(let{ready:r}of Object.values(this.images))r.then(()=>this.model&&!this.gone&&this.draw());ru().then(()=>{this.screenPen.widths.clear(),this.pen.widths.clear(),this.model&&!this.gone&&this.write()}),this.flights=[],this.time=0,this.ring=null}room(e,t){let n=Math.min(2,window.devicePixelRatio||1,2200/e);Object.assign(this,{width:e,height:t,ratio:n}),this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.model&&this.settle()}settle(){if(!this.width||!this.height)return;let e=this.places=Fl(this.width,this.height,this.model.sides.length,this.model.shape),t=this.unit=this.height/e.high,n=Math.max(1,this.width/(dc.w*t),this.height/(dc.h*t));Object.assign(this.plate.style,{width:`${dc.w*t*n}px`,height:`${dc.h*t*n}px`}),this.root.style.setProperty("--x",`${50+e.board.x/(e.high*(this.width/this.height))*100}%`);let{panel:s}=e;this.screen.width=Math.max(8,Math.round(s.w*t*this.ratio)),this.screen.height=Math.max(8,Math.round(s.h*t*this.ratio)),this.write()}show(e,t,n,s=null){let r=this.model,o=this.model=Kl(e,n,this.theme);o.tense=o.stakes?.decides??null,this.root.className=`${this.kind} ${o.tense??""}`,this.root.style.setProperty("--c",o.up.color),this.beds=kl(e);let{darts:a,visit:l}=e,c=this.thrown??[];return this.thrown=a.map((h,f)=>`${l.id}.${f}.${h.bed}`),this.darts=a.filter(h=>h.bed!==null).map((h,f)=>({at:no(h,f),since:t.animate&&this.thrown[f]!==c[f]?this.time:-9})),s?this.room(s.width,s.height):!this.places||r?.sides.length!==o.sides.length||r.shape!==o.shape?this.settle():this.write(),this.aim(),this.moves=t.animate&&this.darts.some(h=>h.since===this.time),this.moves}go(e){this.moves&&(this.moves=this.move(e))}aim(){if(this.ring?.remove(),this.ring=null,!this.model.tense||!this.beds.length)return;let{board:e}=this.places,[t,n]=js(this.beds[0]);this.ring=document.createElement("div"),this.ring.className="ring";let s=.3*e.scale*this.unit;Object.assign(this.ring.style,{width:`${s}px`,height:`${s}px`,left:`${this.width/2+(e.x+t*e.scale)*this.unit}px`,top:`${this.height/2-(e.y+n*e.scale)*this.unit}px`}),this.root.append(this.ring)}write(){Zl(this.screenPen,this.screen.width,this.screen.height,this.model,{blocks:this.places.blocks}),this.draw()}move(e){return this.time+=e/1e3,this.draw(),this.darts.some(t=>this.time-t.since<.7)}draw(){if(!this.places)return;let{pen:e,places:t,unit:n,ratio:s,width:r,height:o,model:a}=this,{c:l}=e,{board:c,panel:h}=t;l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,this.canvas.width,this.canvas.height),l.setTransform(s,0,0,s,r/2*s,o/2*s);let f=a.up.color;this.face(l,c.x*n,-c.y*n,c.scale*n,f,a.tense);let[u,p,d,v]=[(h.x-h.w/2)*n,-(h.y+h.h/2)*n,h.w*n,h.h*n],m=Math.max(1.5,n*.013);e.fill(u,p,d,v,e.down(u,p,v,"rgba(9,10,17,.93)","rgba(4,4,8,.95)")),e.fill(u,p,d,v,e.across(u,p,d,At(f,.09),At(f,0))),l.save(),l.shadowColor=f,l.shadowBlur=n*.16*s;for(let _ of[p-m,p+v])e.fill(u-m,_,d+m*2,m,An(f,"#ffffff",.55));l.restore(),l.drawImage(this.screen,u,p,d,v);let g=o/2-(p+v+m);g>6&&(l.save(),l.beginPath(),l.rect(u,p+v+m,d,g),l.clip(),l.globalAlpha=.16,l.translate(0,2*(p+v)+m*3),l.scale(1,-1),l.drawImage(this.screen,u,p,d,v),l.restore())}face(e,t,n,s,r,o){let{pen:a}=this;e.save(),e.translate(t,n);let l=e.createRadialGradient(0,0,s*1.2,0,0,s*2.3);l.addColorStop(0,At(r,o?.12:.4)),l.addColorStop(1,At(r,0)),e.fillStyle=l,e.fillRect(-s*2.4,-s*2.4,s*4.8,s*4.8);let{image:c}=this.images.board,h=fy*s;_o(c)?e.drawImage(c,-h/2,-h/2,h,h):this.plain(e,s);let f=An(r,"#ffffff",.4);if(o){let[u,p]=js(this.beds[0]),d=e.createRadialGradient(u*s,-p*s,s*.2,u*s,-p*s,s*1.15);d.addColorStop(0,"rgba(2,2,6,0)"),d.addColorStop(1,"rgba(2,2,6,.82)"),a.disc(0,0,s*1.76,d)}e.save(),e.shadowColor=r,e.shadowBlur=s*.14*this.ratio,a.ring(0,0,s*1.415,s*.026,o?At(f,.6):f),e.restore(),e.beginPath();for(let u=0;u<120;u+=1){let p=u/120*Math.PI*2,d=1.52+.035*(1+Math.sin(p*3+1)*Math.sin(p*5));e.moveTo(Math.sin(p)*s*1.485,-Math.cos(p)*s*1.485),e.lineTo(Math.sin(p)*s*d,-Math.cos(p)*s*d)}Object.assign(e,{lineWidth:s*.02,strokeStyle:At(r,o?.25:.95),lineCap:"butt"}),e.stroke();for(let u of this.beds)this.bed(e,s,u,this.model.owners?.[u]??r,o);this.darts.forEach((u,p)=>this.dart(e,s,u,p,r)),e.restore()}bed(e,t,n,s,r){let o=()=>{if(e.beginPath(),n==="BULL")e.arc(0,0,xt.bull*t,0,7);else if(n==="25")e.arc(0,0,xt.outer*t,0,7),e.arc(0,0,xt.bull*t,7,0,!0);else{let a=Qn.indexOf(Number(n.slice(1)))*Math.PI/10-Math.PI/2,[l,c]={D:xt.double,T:xt.treble,S:[xt.treble[1],xt.double[0]]}[n[0]];e.arc(0,0,c*t,a-Math.PI/20,a+Math.PI/20),e.arc(0,0,l*t,a+Math.PI/20,a-Math.PI/20,!0)}e.closePath()};e.save(),o(),e.globalCompositeOperation="lighter",e.fillStyle=At(s,r?.95:.34),e.shadowColor=s,e.shadowBlur=t*(r?.2:.08)*this.ratio,e.fill(),e.lineWidth=Math.max(1,t*.014),e.strokeStyle=An(s,"#ffffff",.6),e.stroke(),e.restore()}dart(e,t,{at:[n,s],since:r},o,a){let l=this.time-r,c=Math.min(1,l/.13),[h,f]=[this.images["dart-body"].image,this.images["dart-flight"].image],u=ms.size*t*(1+(1-c)*2.4),p=l>.13&&l<.7?Math.exp(-(l-.13)*8)*Math.sin((l-.13)*60)*.09:0;if(e.save(),e.translate(n*t+(1-c)*t*.9,-s*t+(1-c)*t*1.5),c>=1&&l<.45){let d=(l-.13)/.32;this.pen.ring(0,0,t*(.05+d*.3),t*.03*(1-d),At(An(a,"#ffffff",.5),1-d))}if(c>=1&&_o(h)&&_o(f)&&(e.save(),e.beginPath(),e.arc(-n*t,s*t,t*1.4,0,7),e.clip(),e.globalAlpha=.42,e.rotate((o-1)*.16),dy(e,[su(h,"#000000"),su(f,"#000000")],u),e.restore()),e.rotate((o-1)*.16+p),!_o(h)||!_o(f)){this.pen.disc(0,0,t*.035,a),e.restore();return}e.drawImage(h,-u*ms.x,-u*(1-ms.y),u,u),e.drawImage(su(f,a),-u*ms.x,-u*(1-ms.y),u,u),e.restore()}plain(e,t){this.pen.disc(0,0,t*1.34,"#0c0d12"),Qn.forEach((n,s)=>{let r=s*Math.PI/10-Math.PI/2,o=(a,l,c)=>{e.beginPath(),e.arc(0,0,l*t,r-Math.PI/20,r+Math.PI/20),e.arc(0,0,a*t,r+Math.PI/20,r-Math.PI/20,!0),e.fillStyle=c,e.fill()};o(.09,1,s%2?"#e6d6ae":"#15161b");for(let a of[xt.treble,xt.double])o(...a,s%2?"#0d8f4b":"#d3222f");this.pen.text(n,1.165*t*Math.sin(s*Math.PI/10),-1.165*t*Math.cos(s*Math.PI/10),t*.13,{align:"center"})}),this.pen.disc(0,0,xt.outer*t,"#0d8f4b"),this.pen.disc(0,0,xt.bull*t,"#d3222f")}destroy(){this.gone=!0,this.root.remove()}},yo=new Map;function su(i,e){let t=`${i.src}|${e}`;if(!yo.has(t)){let n=document.createElement("canvas");n.width=i.naturalWidth,n.height=i.naturalHeight;let s=n.getContext("2d");s.drawImage(i,0,0),s.globalCompositeOperation="multiply",s.fillStyle=e,s.fillRect(0,0,n.width,n.height),s.globalCompositeOperation="destination-in",s.drawImage(i,0,0),yo.size>24&&yo.clear(),yo.set(t,n)}return yo.get(t)}function ou(i,e,t){let n=new gs(i,e,t),s="",r=(o,a)=>n.move(a);return{update(o,a,l){let{width:c,height:h}=Ks(e,i),f=`${c}x${h}`,u=n.show(o,a,l,f===s?null:{width:c,height:h});s=f,u&&e.frame(r)},destroy:()=>n.destroy()}}function dp(i,e,t,n,s){let{say:r}=i,o=i.colorOf(e.player),a=(l,c,...h)=>i.plate(`${e.id}`,l,c,h);switch(e.type){case"dart":{i.sound(e.bed==="MISS"?"wall":`dart${1+e.id%3}`,.17);let l=n.before&&as(n.before);l&&!t.match?.result&&i.fell(e,t,l);break}case"number_closed":i.wave(o,1.3),i.sound("ping",.25),a(s.target(e.target),o,r.closed);break;case"number_shown":case"number_claimed":i.wave(o,1),i.sound("ping",.25),a(e.player.name,o,e.number?String(e.number):s.target(e.target));break;case"target_done":e.hits>0&&(i.wave(o,1.2),i.sound("ping",.25));break;case"killer_made":i.wave("#ff3b52",1.8),i.sound("sting",.2),a(e.player.name,o,r.killer);break;case"life_lost":i.wave("#ff3b52",1.5),i.sound("bust1",.2),a(e.player.name,o,r.life,"\u2665".repeat(e.lives));break;case"checkout_attempt":i.wave(e.success?o:"#ff3b52",1.4),i.sound(e.success?"sting":"bust2",.2);break;case"bull_off_won":i.wave(o,1.8),i.sound("sting",.2),a(e.player.name,o,r.throws);break;default:}}var tr=[],lu=null,bo={slow:!1,sharp:1},cu=class{constructor(e){this.canvas=Object.assign(document.createElement("canvas"),{className:"world"}),this.canvas.dataset.keep="",this.stage=new Yl(this.canvas,lu),this.theme=e,this.home=null,this.lent=!1,this.lost=!1,this.pace=new uu(this),this.ready=!1,this.canvas.addEventListener("webglcontextlost",()=>_y(this)),tr.push(this)}*steps(){yield*this.stage.steps(),this.director=new fc(this.stage,this.theme),yield}end(){this.lost=this.over=!0,this.canvas.remove(),this.ready&&this.stage.destroy()}ratio(e,t){let n=Math.min(2,window.devicePixelRatio||1);return Math.min(n,Math.sqrt(2560*1440/Math.max(1,e*t)))*bo.sharp}},zn=[{},{edges:2}];zn.push({...zn[1],haze:!1});zn.push({...zn[2],mirror:!1});zn.push({...zn[3],half:!0});zn.push({...zn[4],flat:!0,edges:0});zn.push({...zn[5],sharp:.7});var[my,pc]=[5,6],pp="homedarts-big-show quality",mp={get(){try{let i=localStorage.getItem(pp)??"";return{step:Math.max(0,Math.min(pc,Number.parseInt(i)||0)),thrift:i.endsWith("+")}}catch{return{step:0,thrift:!1}}},set({step:i,thrift:e}){try{localStorage.setItem(pp,`${i}${e?"+":""}`)}catch{}}},gy=9,hu=3e5,gp=16*hu,vp=60,uu=class{constructor(e){this.hall=e,this.beat=16.7,this.list=[],this.still=[],this.work=0,this.step=0,this.thrift=!1,this.slow=0,this.calm=vp,this.waits=0,this.rests=!1,this.next=!1,this.fine=0,this.patience=hu,this.tried=!1}due(e,t=!1){if(this.waits+=e,this.rests=t,(this.half||t)&&!this.next&&this.waits<28)return 0;let{waits:n}=this;return this.waits=0,this.next=!1,n}hurry(){this.next=!0}jolt(){this.calm=vp,this.list=[],this.work=0}frame(e,t=0){if(e<=0)return!0;if(this.calm>0)return this.calm-=1,!0;let{rests:n}=this,s=n?this.still:this.list;if(s.push(e),n||(this.work+=t,this.fine+=e),s.length<(e>45?20:45))return!0;let r=[...s].sort((a,l)=>a-l)[s.length>>1],o=this.work/this.list.length;return s.length=0,n||(this.work=0),r<Math.max(this.half||n?42:21,this.beat*1.26)?(this.slow=0,n?this.more():!0):(this.fine=0,this.slow+=1,this.slow<2?!0:(this.slow=0,this.less(r,o)))}less(e,t=0){if(this.patience=this.tried?Math.min(gp,this.patience*2):hu,this.tried=!1,t>gy&&!this.half)this.thrift=!0;else if(this.step<pc)this.step=Math.min(pc,Math.max(this.step+1,e>62?pc:e>45?my:0));else return bo.slow=!0,setTimeout(()=>bo.slow=!1,gp),!1;return this.apply(),!0}more(){return!this.step&&!this.thrift||this.fine<this.patience||(this.fine=0,this.tried=!0,this.thrift?this.thrift=!1:this.step-=1,this.apply()),!0}begin(){Object.assign(this,mp.get()),this.apply()}apply(){mp.set(this),this.jolt();let{half:e=!1,flat:t=!1,sharp:n=1,...s}=zn[this.step],{stage:r,director:o}=this.hall;r.beauty(s),this.half=e||this.thrift,o.flat=t,bo.sharp=n,o.width&&(o.ratio=this.hall.ratio(o.width,o.height));let{width:a,height:l}=o.moment?o.now:o;if(!a)return;let c=this.hall.ratio(a,l);o.moment?o.resize({width:a,height:l,ratio:c}):o.room(a,l,c)}},vy=()=>new Promise(i=>{let e=[],t=null,n=s=>{t!==null&&e.push(s-t),t=s,e.length<12?requestAnimationFrame(n):i(e.sort((r,o)=>r-o)[3])};requestAnimationFrame(n),setTimeout(i,2e3,16.7)}),mc=null,au=0;async function xy(i,e,t){if(mc=[i,e,t],!lu){let o=await fetch(i.file("big-show-900.ttf"));if(!o.ok)throw new Error("the font of the show didn't load");lu=await o.arrayBuffer()}if(await ru(),await t(),tr.length)return;let n=new cu(e);await t();for(let o of n.steps())await t();let{stage:s,director:r}=n;if(await s.warm(t),await r.warm(t),n.pace.beat=await vy(),n.over)return s.destroy();n.pace.begin(),n.ready=!n.lost}function _y(i){i.lost||(i.lost=!0,tr.splice(tr.indexOf(i),1),au+=1,au<=4&&setTimeout(()=>mc&&xy(...mc).catch(()=>{}),3e3*au))}function kw(){mc=null;for(let i of tr.splice(0))i.end()}var du=()=>tr.find(i=>i.ready&&!i.lost),Bw=()=>!bo.slow&&du()!==void 0,yp=i=>Math.min(.1,i/1e3),zw=i=>({mount(e,t,n){let{theme:s}=i,r=du();if(!r||r.home)return ou(e,n,s);let{director:o}=r,a=new er(e),l=r.home={root:e,ui:n,theme:s,titles:a,under:null,last:null};r.lent||gc(r);let c={width:0,height:0},h=null;n.after?.(1800,()=>{if(r.lent||h)return;fu(l),l.under.root.style.visibility="hidden";let p=new er(e);p.root.style.opacity="0.004",p.size(c.width,c.height),p.third("warm","Big Show",s.seats[0],["180"],"0"),n.after(260,()=>p.loud("warm2","Big Show",s.seats[1],"180")),n.after(520,()=>p.root.remove())});let f=()=>{let{width:p,height:d}=Ks(n,e);p===c.width&&d===c.height||(c={width:p,height:d},a.size(p,d),!r.lent&&p&&d&&o.room(p,d,r.ratio(p,d)))},u=(p,d)=>{if(r.lent)return!0;let v=r.pace.due(d,o.resting);if(d>0&&v===0)return!0;let m=performance.now();return Mp(r,l,v),o.move(yp(v)),o.draw(),n.motion==="reduced"?!1:!r.lost&&r.pace.frame(v,performance.now()-m)?!0:(xp(r,l),a.off(),h=ou(e,n,s),h.update(l.last[0],{cause:"first",events:[],before:null,animate:!1},n),!1)};return{update(p,d,v){if(h){h.update(p,d,v);return}if(l.last=[p,d],f(),l.glass?.show(p,d,v,bp(l,l.glass)),r.lent){fu(l),n.frame(u);return}if(r.pace.hurry(),o.show(p,d,v),d.animate)for(let m of d.events)dp(o,m,p,d,v);(d.cause==="first"||d.before?.game.id!==p.game.id)&&v.motion!=="reduced"&&!p.room.preview&&o.walkon(p),n.frame(u)},destroy(){h?.destroy(),xp(r,l)}}}});function fu(i){i.under||(i.under=new gs(i.root,i.ui,i.theme),i.root.prepend(i.under.root)),i.under.root.style.visibility="";let{clientWidth:e,clientHeight:t}=i.root;i.under.show(i.last[0],{animate:!1},i.ui,e===i.under.width&&t===i.under.height?null:{width:e,height:t})}function bp({root:i,ui:e},{width:t,height:n}){let s=Ks(e,i);return s.width===t&&s.height===n?null:s}function Mp({director:i},e,t){!i.flat&&e.glass&&(e.glass.root.style.visibility="hidden"),!(!i.flat||!e.last)&&(e.glass||(e.glass=new gs(e.root,e.ui,e.theme,{glass:!0}),e.titles.root.before(e.glass.root),e.glass.show(e.last[0],{animate:!1},e.ui,bp(e,e.glass))),e.glass.root.style.visibility=i.moment?"hidden":"",t>0&&e.glass.go(t))}function gc(i){let{director:e,canvas:t,home:n}=i;if(t.remove(),!n){e.quiet();return}if(e.wear(n.theme),e.titles=n.titles,e.ui=n.ui,(n.glass?.root??n.titles.root).before(t),n.under&&(n.under.root.style.visibility="hidden"),!n.last)return;Mp(i,n,0);let{clientWidth:s,clientHeight:r}=n.root;s&&r&&e.room(s,r,i.ratio(s,r)),e.show(n.last[0],{cause:"other",events:[],animate:!1},n.ui),e.draw()}function xp(i,e){i.home===e&&(i.home=null,e.under?.destroy(),e.glass?.destroy(),i.lent||gc(i))}var _p=i=>i.getRootNode().host?.getRootNode();function Gw(i,e,t,{over:n="screen",ms:s,best:r},o){return{over:n,ms:s,best:r,mount(a,l,c){let h=du();if(h?.lent&&h.card===_p(a)&&h.release(),!h||h.lent)return c.render(o.html),o.sound&&c.play(o.sound),{done:new Promise(S=>c.after(o.ms??3e3,S))};let{director:f,canvas:u,home:p}=h;p?.last&&fu(p),p?.glass&&(p.glass.root.style.visibility="hidden"),h.lent=!0,h.card=_p(a),f.moment&&f.close();let d=new er(a);f.wear(e),f.titles=d,f.ui=c,d.root.before(u);let v=()=>{let{width:S,height:x}=Ks(c,a);return d.size(S,x),{width:S,height:x,ratio:h.ratio(S,x)}},m;try{m=f.open(Qs[i],t(l,c),v())}catch(S){throw h.lent=!1,f.moment=null,gc(h),S}let g,_=new Promise(S=>g=S),y=!1,b=(S,x)=>{if(y)return!1;let w=h.pace.due(x);if(x>0&&w===0)return!0;let C=performance.now();return f.move(yp(w)),f.draw(),h.pace.frame(w,performance.now()-C),m.time<m.long&&!h.lost?!0:(g(),!1)};h.pace.jolt(),b(0,0),c.frame(b);let M=h.release=()=>{y||(y=!0,f.close(),h.pace.jolt(),h.lent=!1,gc(h))};return{done:_,update(S,x){x.cause==="size"&&f.resize(v())},destroy:M}}}}export{uu as Pace,vy as beatOf,kw as close,Bw as isOpen,xy as open,zw as scene,Gw as show,bo as state};
