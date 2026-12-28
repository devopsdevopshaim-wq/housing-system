var ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ef=0,Ah=1,tf=2;var va=1,Sl=2,dr=3,is=0,Kt=1,Zt=2,an=0,fr=1,ss=2,Rh=3,Ch=4,bl=5;var Bn=100,nf=101,sf=102,rf=103,af=104,ws=200,of=201,lf=202,cf=203,Ph=204,Ih=205,ya=206,hf=207,Ma=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,Bo=0,zo=1,Ho=2,Ks=3,ko=4,Vo=5,Go=6,Wo=7,Dh=0,_f=1,xf=2,ci=0,Sa=1,ba=2,Ea=3,Ts=4,wa=5,Ta=6,Aa=7;var Lh=300,As=301,pr=302,mr=303,El=304,En=1e3,vn=1001,Xo=1002,Gt=1003,vf=1004;var Ra=1005;var Vt=1006,wl=1007;var hi=1008;var pn=1009,Nh=1010,Uh=1011,gr=1012,Tl=1013,Qn=1014,Mn=1015,Rt=1016,Al=1017,Rl=1018,Li=1020,Fh=35902,Oh=35899,Bh=1021,zh=1022,In=1023,Ci=1026,ei=1027,Cl=1028,Pl=1029,rs=1030,Il=1031;var Dl=1033,Ca=33776,Pa=33777,Ia=33778,Da=33779,Ll=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,Hl=37488,kl=37489,La=37490,Vl=37491,Gl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,$l=37814,jl=37815,Jl=37816,Kl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Na=36285,lc=36286;var kr=2300,qo=2301,Fo=2302,fh=2303,ph=2400,mh=2401,gh=2402;var yf=3200;var Ua=0,Mf=1,Ni="",qt="srgb",vs="srgb-linear",Vr="linear",mt="srgb";var Oo=7680;var Sf=519,bf=512,Ef=513,wf=514,Hh=515,Tf=516,Af=517,kh=518,Vh=519,Rf=35044;var Gh="300 es",Fn=2e3,Qs=2001;function Zm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=Gr("canvas");return n.style.display="block",n}var md={},er=null;function Wh(...n){let e="THREE."+n.shift();er?er("log",e,...n):console.log(e,...n)}function Pf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Pf(n);let e="THREE."+n.shift();if(er)er("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=Pf(n);let e="THREE."+n.shift();if(er)er("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Or(...n){let e=n.join(" ");e in md||(md[e]=!0,Ge(...n))}function If(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Df={[Bo]:Bo,[Ho]:Go,[ko]:ko,[Ks]:Vo,[zo]:zo,[Go]:Ho,[Wo]:Wo,[Vo]:Ks},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=1234567,js=Math.PI/180,tr=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Xh(n,e){return(n%e+e)%e}function jm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Jm(n,e,t){return n!==e?(t-n)/(e-n):0}function Br(n,e,t){return(1-t)*n+t*e}function Km(n,e,t,i){return Br(n,e,1-Math.exp(-t*i))}function Qm(n,e=1){return e-Math.abs(Xh(n,e*2)-e)}function e0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function t0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function n0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function i0(n,e){return n+Math.random()*(e-n)}function s0(n){return n*(.5-Math.random())}function r0(n){n!==void 0&&(gd=n);let e=gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a0(n){return n*js}function o0(n){return n*tr}function l0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function c0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function h0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(n,e){if(e.constructor===Float32Array)return n;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nf(n,e){if(e.constructor===Float32Array)return n;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ui={DEG2RAD:js,RAD2DEG:tr,generateUUID:Rs,clamp:nt,euclideanModulo:Xh,mapLinear:jm,inverseLerp:Jm,lerp:Br,damp:Km,pingpong:Qm,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:a0,radToDeg:o0,isPowerOfTwo:l0,ceilPowerOfTwo:c0,floorPowerOfTwo:qh,setQuaternionFromProperEuler:h0,normalize:Nf,denormalize:Lf},Qh=class Qh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;var le=Qh,Lt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);p=Math.sin(p*_)/M,o=Math.sin(o*_)/M,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eu=class eu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eu.prototype.isVector3=!0;var P=eu,Vc=new P,_d=new Lt,tu=class tu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],M=s[4],y=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*x+o*_+l*w,r[3]=a*g+o*M+l*b,r[6]=a*p+o*y+l*v,r[1]=c*x+h*_+u*w,r[4]=c*g+h*M+u*b,r[7]=c*p+h*y+u*v,r[2]=d*x+f*_+m*w,r[5]=d*g+f*M+m*b,r[8]=d*p+f*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var je=tu,Gc=new je,xd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){let n={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vs]:{primaries:e,whitePoint:i,transfer:Vr,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var ct=u0();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=Gr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var f0=0,Xc=new P,yn=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vn,s=vn,r=Vt,a=hi,o=In,l=pn,c=n.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Rs(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Lh;yn.DEFAULT_ANISOTROPY=1;var nu=class nu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(p+1)/2,b=(h+d)/4,v=(u+x)/4,S=(m+g)/4;return M>y&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=v/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nu.prototype.isVector4=!0;var Nt=nu,Zo=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wr=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ml=class Ml{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p0,e,m0)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Vi.crossVectors(i,Tn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Vi.crossVectors(i,Tn)),Vi.normalize(),oo.crossVectors(Tn,Vi),s[0]=Vi.x,s[4]=oo.x,s[8]=Tn.x,s[1]=Vi.y,s[5]=oo.y,s[9]=Tn.y,s[2]=Vi.z,s[6]=oo.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],M=i[7],y=i[11],w=i[15],b=s[0],v=s[4],S=s[8],C=s[12],R=s[1],I=s[5],F=s[9],U=s[13],A=s[2],N=s[6],B=s[10],z=s[14],te=s[3],L=s[7],k=s[11],q=s[15];return r[0]=a*b+o*R+l*A+c*te,r[4]=a*v+o*I+l*N+c*L,r[8]=a*S+o*F+l*B+c*k,r[12]=a*C+o*U+l*z+c*q,r[1]=h*b+u*R+d*A+f*te,r[5]=h*v+u*I+d*N+f*L,r[9]=h*S+u*F+d*B+f*k,r[13]=h*C+u*U+d*z+f*q,r[2]=m*b+x*R+g*A+p*te,r[6]=m*v+x*I+g*N+p*L,r[10]=m*S+x*F+g*B+p*k,r[14]=m*C+x*U+g*z+p*q,r[3]=_*b+M*R+y*A+w*te,r[7]=_*v+M*I+y*N+w*L,r[11]=_*S+M*F+y*B+w*k,r[15]=_*C+M*U+y*z+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],_=l*f-c*d,M=o*f-c*u,y=o*d-l*u,w=a*f-c*h,b=a*d-l*h,v=a*u-o*h;return t*(x*_-g*M+p*y)-i*(m*_-g*w+p*b)+s*(m*M-x*w+p*v)-r*(m*y-x*b+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=t*o-i*a,M=t*l-s*a,y=t*c-r*a,w=i*l-s*o,b=i*c-r*o,v=s*c-r*l,S=h*x-u*m,C=h*g-d*m,R=h*p-f*m,I=u*g-d*x,F=u*p-f*x,U=d*p-f*g,A=_*U-M*F+y*I+w*R-b*C+v*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return e[0]=(o*U-l*F+c*I)*N,e[1]=(s*F-i*U-r*I)*N,e[2]=(x*v-g*b+p*w)*N,e[3]=(d*b-u*v-f*w)*N,e[4]=(l*R-a*U-c*C)*N,e[5]=(t*U-s*R+r*C)*N,e[6]=(g*y-m*v-p*M)*N,e[7]=(h*v-d*y+f*M)*N,e[8]=(a*F-o*R+c*S)*N,e[9]=(i*R-t*F-r*S)*N,e[10]=(m*b-x*y+p*_)*N,e[11]=(u*y-h*b-f*_)*N,e[12]=(o*C-a*I-l*S)*N,e[13]=(t*I-i*C+s*S)*N,e[14]=(x*M-m*w-g*_)*N,e[15]=(h*w-u*M+d*_)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,_=l*c,M=l*h,y=l*u,w=i.x,b=i.y,v=i.z;return s[0]=(1-(x+p))*w,s[1]=(f+y)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+p))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(m+M)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/o,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Fn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Fn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ml.prototype.isMatrix4=!0;var Ke=Ml,Os=new P,Xn=new Ke,p0=new P(0,0,0),m0=new P(1,1,1),Vi=new P,oo=new P,Tn=new P,yd=new Ke,Md=new Lt,$n=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g0=0,Sd=new P,Bs=new Lt,yi=new Ke,lo=new P,Cr=new P,_0=new P,x0=new Lt,bd=new P(1,0,0),Ed=new P(0,1,0),wd=new P(0,0,1),Td={type:"added"},v0={type:"removed"},zs={type:"childadded",child:null},qc={type:"childremoved",child:null},ln=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new $n,i=new Lt,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lo.copy(e):lo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Cr,lo,this.up):yi.lookAt(lo,Cr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(yi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),zs.child=e,this.dispatchEvent(zs),zs.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new P(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},y0={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Xh(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Yc(a,r,e+1/3),this.g=Yc(a,r,e),this.b=Yc(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Uf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return ct.workingToColorSpace(fn.copy(this),e),Math.round(nt(fn.r*255,0,255))*65536+Math.round(nt(fn.g*255,0,255))*256+Math.round(nt(fn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=qt){ct.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(co);let i=Br(Gi.h,co.h,t),s=Br(Gi.s,co.s,t),r=Br(Gi.l,co.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Oe;Oe.NAMES=Uf;var Xr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new P,Mi=new P,Zc=new P,Si=new P,Hs=new P,ks=new P,Ad=new P,$c=new P,jc=new P,Jc=new P,Kc=new Nt,Qc=new Nt,eh=new Nt,Ti=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),Mi.subVectors(i,t),Zc.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(Mi),l=qn.dot(Zc),c=Mi.dot(Mi),h=Mi.dot(Zc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Kc.setScalar(0),Qc.setScalar(0),eh.setScalar(0),Kc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,i),eh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),Mi.subVectors(e,t),qn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),ks.subVectors(r,i),$c.subVectors(e,i);let l=Hs.dot($c),c=ks.dot($c);if(l<=0&&c<=0)return t.copy(i);jc.subVectors(e,s);let h=Hs.dot(jc),u=ks.dot(jc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Hs,a);Jc.subVectors(e,r);let f=Hs.dot(Jc),m=ks.dot(Jc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ks,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Ad.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Ad,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(Hs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),uo.subVectors(this.max,Pr),Vs.subVectors(e.a,Pr),Gs.subVectors(e.b,Pr),Ws.subVectors(e.c,Pr),Wi.subVectors(Gs,Vs),Xi.subVectors(Ws,Gs),ms.subVectors(Vs,Ws);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ms.z,ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ms.z,0,-ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ms.y,ms.x,0];return!th(t,Vs,Gs,Ws,uo)||(t=[1,0,0,0,1,0,0,0,1],!th(t,Vs,Gs,Ws,uo))?!1:(fo.crossVectors(Wi,Xi),t=[fo.x,fo.y,fo.z],th(t,Vs,Gs,Ws,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,ho=new oi,Vs=new P,Gs=new P,Ws=new P,Wi=new P,Xi=new P,ms=new P,Pr=new P,uo=new P,fo=new P,gs=new P;function th(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ai=M0();function M0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function S0(n){Math.abs(n)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),n=nt(n,-65504,65504),Ai.floatView[0]=n;let e=Ai.uint32View[0],t=e>>23&511;return Ai.baseTable[t]+((e&8388607)>>Ai.shiftTable[t])}function b0(n){let e=n>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[e]+(n&1023)]+Ai.exponentTable[e],Ai.floatView[0]}var Yi=class{static toHalfFloat(e){return S0(e)}static fromHalfFloat(e){return b0(e)}},Xt=new P,po=new le,E0=0,Jt=class extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}};var Yr=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zr=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ye=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},w0=new oi,Ir=new P,nh=new P,Pi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(nh)),this.expandByPoint(Ir.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},T0=0,Un=new Ke,ih=new ln,Xs=new P,An=new oi,Dr=new oi,rn=new P,xt=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zm(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(An.min,Dr.min),An.expandByPoint(rn),rn.addVectors(An.max,Dr.max),An.expandByPoint(rn)):(An.expandByPoint(Dr.min),An.expandByPoint(Dr.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),rn.add(Xs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new P,l[C]=new P;let h=new P,u=new P,d=new P,f=new le,m=new le,x=new le,g=new P,p=new P;function _(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(F),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[I].add(g),l[C].add(p),l[R].add(p),l[I].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,R=M.length;C<R;++C){let I=M[C],F=I.start,U=I.count;for(let A=F,N=F+U;A<N;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new P,w=new P,b=new P,v=new P;function S(C){b.fromBufferAttribute(s,C),v.copy(b);let R=o[C];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(v,R);let F=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,F)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new P,A0=new P,R0=new je,Rn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sh.subVectors(i,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||R0.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C0=0,li=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=fr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new P,rh=new P,mo=new P,go=new P,Zi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rh.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=i.x-a.x,_=i.y-a.y,M=i.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),v,S,C,R,I,F,U,A,N,B,z,te;if(y>=w&&y>=b?(C=l,F=u,N=m,te=p,l>=0?(v=c,S=h,R=d,I=f,U=x,A=g,B=_,z=M):(v=h,S=c,R=f,I=d,U=g,A=x,B=M,z=_)):w>=b?(C=c,F=d,N=x,te=_,c>=0?(v=h,S=l,R=f,I=u,U=g,A=m,B=M,z=p):(v=l,S=h,R=u,I=f,U=m,A=g,B=p,z=M)):(C=h,F=f,N=g,te=M,h>=0?(v=l,S=c,R=u,I=d,U=m,A=x,B=p,z=_):(v=c,S=l,R=d,I=u,U=x,A=m,B=_,z=p)),C===0)return null;let L=v/C,k=S/C,q=1/C,Y=R-L*F,W=I-k*F,O=U-L*N,X=A-k*N,Z=B-L*te,j=z-k*te,ee=Z*X-j*O,he=Y*j-W*Z,Pe=O*W-X*Y;if(s){if(ee<0||he<0||Pe<0)return null}else if((ee<0||he<0||Pe<0)&&(ee>0||he>0||Pe>0))return null;let Ee=ee+he+Pe;if(Ee===0)return null;let De=q*(ee*F+he*N+Pe*te);return(Ee>0?De<0:De>0)?null:this.at(De/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new Ke,_s=new Zi,_o=new Pi,Cd=new P,xo=new P,vo=new P,yo=new P,ah=new P,Mo=new P,Pd=new P,So=new P,ze=class extends ln{constructor(e=new xt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ah.fromBufferAttribute(u,e),a?Mo.addScaledVector(ah,h):Mo.addScaledVector(ah.sub(t),h))}t.add(Mo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(_o.containsPoint(_s.origin)===!1&&(_s.intersectSphere(_o,Cd)===null||_s.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=M;y<w;y+=3){let b=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=bo(this,p,e,i,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=bo(this,a,e,i,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=M;y<w;y+=3){let b=y,v=y+1,S=y+2;s=bo(this,p,e,i,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,M=g+1,y=g+2;s=bo(this,a,e,i,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function P0(n,e,t,i,s,r,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===is,o),l===null)return null;So.copy(o),So.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:n}}function bo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,xo),n.getVertexPosition(l,vo),n.getVertexPosition(c,yo);let h=P0(n,e,t,i,xo,vo,yo,Pd);if(h){let u=new P;Ti.getBarycoord(Pd,xo,vo,yo,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Ti.getNormal(xo,vo,yo,d.normal),h.face=d,h.barycoord=u}return h}var jn=class extends yn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Gt,h=Gt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new Ke,Id=new Ke,Eo=[],Dd=new oi,I0=new Ke,Lr=new ze,Nr=new Pi,Tt=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Dd.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Nr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Id.multiplyMatrices(i,qs),Lr.matrixWorld=Id,Lr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Cl,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Pi,D0=new le(.5,.5),wo=new P,$i=class{constructor(e=new Rn,t=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-m,w-_).normalize(),s[1].setComponents(c+a,f+h,p+m,w+_).normalize(),s[2].setComponents(c+o,f+u,p+x,w+M).normalize(),s[3].setComponents(c-o,f-u,p-x,w-M).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,w-y).normalize(),t===Fn)s[5].setComponents(c+l,f+d,p+g,w+y).normalize();else if(t===Qs)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=D0.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new Ke,jo=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ji=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new P,Ko=new P,Nd=new Ke,Ur=new Zi,To=new Pi,oh=new P,Ud=new P,Qo=class extends ln{constructor(e=new xt,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),Ko.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jo.distanceTo(Ko);e.setAttribute("lineDistance",new Ye(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Nd.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),_=h.getX(x+1),M=Ao(this,e,Ur,l,p,_,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Ao(this,e,Ur,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=Ao(this,e,Ur,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ao(this,e,Ur,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),Ko.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Ko,oh,Ud)>i)return;oh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(oh);if(!(c<e.near||c>e.far))return{distance:c,point:Ud.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Fd=new P,Od=new P,Ii=class extends Qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Od.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fd.distanceTo(Od);e.setAttribute("lineDistance",new Ye(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $r=class extends yn{constructor(e=[],t=As,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jn=class extends yn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends yn{constructor(e,t,i=Qn,s,r,a,o=Gt,l=Gt,c,h=Ci,u=1){if(h!==Ci&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jr=class extends Kn{constructor(e,t=Qn,i=As,s,r,a=Gt,o=Gt,l,c=Ci){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jr=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function m(x,g,p,_,M,y,w,b,v,S,C){let R=y/v,I=w/S,F=y/2,U=w/2,A=b/2,N=v+1,B=S+1,z=0,te=0,L=new P;for(let k=0;k<B;k++){let q=k*I-U;for(let Y=0;Y<N;Y++){let W=Y*R-F;L[x]=W*_,L[g]=q*M,L[p]=A,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[p]=b>0?1:-1,h.push(L.x,L.y,L.z),u.push(Y/v),u.push(1-k/S),z+=1}}for(let k=0;k<S;k++)for(let q=0;q<v;q++){let Y=d+q+N*k,W=d+q+N*(k+1),O=d+(q+1)+N*(k+1),X=d+(q+1)+N*k;l.push(Y,W,X),l.push(W,O,X),te+=6}o.addGroup(f,te,C),f+=te,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Kr=class n extends xt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=i*2+r,x=s+1,g=new P,p=new P;for(let _=0;_<=m;_++){let M=0,y=0,w=0,b=0;if(_<=i){let C=_/i,R=C*Math.PI/2;y=-h-e*Math.cos(R),w=e*Math.sin(R),b=-e*Math.cos(R),M=C*u}else if(_<=i+r){let C=(_-i)/r;y=-h+C*t,w=e,b=0,M=u+C*d}else{let C=(_-i-r)/i,R=C*Math.PI/2;y=h+e*Math.sin(R),w=e*Math.cos(R),b=e*Math.sin(R),M=u+d+C*u}let v=Math.max(0,Math.min(1,M/f)),S=0;_===0?S=.5/s:_===m&&(S=-.5/s);for(let C=0;C<=s;C++){let R=C/s,I=R*Math.PI*2,F=Math.sin(I),U=Math.cos(I);p.x=-w*U,p.y=y,p.z=w*F,o.push(p.x,p.y,p.z),g.set(-w*U,b,w*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,v)}if(_>0){let C=(_-1)*x;for(let R=0;R<s;R++){let I=C+R,F=C+R+1,U=_*x+R,A=_*x+R+1;a.push(I,F,U),a.push(F,A,U)}}}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var On=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function _(){let y=new P,w=new P,b=0,v=(t-e)/i;for(let S=0;S<=r;S++){let C=[],R=S/r,I=R*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,A=U*l+o,N=Math.sin(A),B=Math.cos(A);w.x=I*N,w.y=-R*i+g,w.z=I*B,u.push(w.x,w.y,w.z),y.set(N,v,B).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-R),C.push(m++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=x[C][S],I=x[C+1][S],F=x[C+1][S+1],U=x[C][S+1];(e>0||C!==0)&&(h.push(R,I,U),b+=3),(t>0||C!==r-1)&&(h.push(I,F,U),b+=3)}c.addGroup(p,b,0),p+=b}function M(y){let w=m,b=new le,v=new P,S=0,C=y===!0?e:t,R=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let I=m;for(let F=0;F<=s;F++){let A=F/s*l+o,N=Math.cos(A),B=Math.sin(A);v.x=C*B,v.y=g*R,v.z=C*N,u.push(v.x,v.y,v.z),d.push(0,R,0),b.x=N*.5+.5,b.y=B*.5*R+.5,f.push(b.x,b.y),m++}for(let F=0;F<s;F++){let U=w+F,A=I+F;y===!0?h.push(A,A+1,U):h.push(A+1,A,U),S+=3}c.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var el=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new P,y=new P,w=new P;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],w),l(M,y,w,_)}function l(_,M,y,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let C=_.clone().lerp(y,S/b),R=M.clone().lerp(y,S/b),I=b-S;for(let F=0;F<=I;F++)F===0&&S===b?v[S][F]=C:v[S][F]=C.clone().lerp(R,F/I)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function c(_){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(y,1-w)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],w=a[_+4],b=Math.max(M,y,w),v=Math.min(M,y,w);b>.9&&v<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let _=new P,M=new P,y=new P,w=new P,b=new le,v=new le,S=new le;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),b.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(_).add(M).add(y).divideScalar(3);let I=g(w);x(b,R+0,_,I),x(v,R+2,M,I),x(S,R+4,y,I)}}function x(_,M,y,w){w<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ro=new P,Co=new P,lh=new P,Po=new Ti,ys=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(js*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Po;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Po.getNormal(lh),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=u[_],w=u[M],b=Po[h[_]],v=Po[h[M]],S=`${y}_${w}`,C=`${w}_${y}`,R=d.get(C);R?(lh.dot(R.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(v.x,v.y,v.z)),d.set(C,null)):d.has(S)||d.set(S,{index0:c[_],index1:c[M],normal:lh.clone()})}}for(let m of d.values())if(m){let{index0:x,index1:g}=m;Ro.fromBufferAttribute(o,x),Co.fromBufferAttribute(o,g),f.push(Ro.x,Ro.y,Ro.z),f.push(Co.x,Co.y,Co.z)}this.setAttribute("position",new Ye(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Ke;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends Cn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends ar{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Bd=new P,zd=new P,ch=new Zh,hh=new Zh,uh=new Zh,nl=class extends Cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zd.subVectors(s[0],s[1]).add(s[0]),c=zd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ch.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),hh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),uh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ch.calc(l),hh.calc(l),uh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function L0(n,e){let t=1-n;return t*t*e}function N0(n,e){return 2*(1-n)*n*e}function U0(n,e){return n*n*e}function zr(n,e,t,i){return L0(n,e)+N0(n,t)+U0(n,i)}function F0(n,e){let t=1-n;return t*t*t*e}function O0(n,e){let t=1-n;return 3*t*t*n*e}function B0(n,e){return 3*(1-n)*n*n*e}function z0(n,e){return n*n*n*e}function Hr(n,e,t,i,s){return F0(n,e)+O0(n,t)+B0(n,i)+z0(n,s)}var Qr=class extends Cn{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends Cn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y),Hr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Cn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Cn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Cn{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Cn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Hd(o,l.x,c.x,h.x,u.x),Hd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:nl,CubicBezierCurve:Qr,CubicBezierCurve3:il,EllipseCurve:ar,LineCurve:ea,LineCurve3:sl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:rl,SplineCurve:na}),al=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _h[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ia=class extends al{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ea(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ta(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Qr(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ar(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ji=class extends ia{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ia().fromJSON(s))}return this}};function H0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ff(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=X0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sa(r,a,t,o,l,c,0),a}function Ff(n,e,t,i,s){let r;if(s===ng(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=kd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=kd(a/i|0,n[a],n[a+1],r);return r&&or(r,r.next)&&(aa(r),r=r.next),r}function Ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(or(t,t.next)||zt(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&j0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?V0(n,i,s,r):k0(n)){e.push(l.i,n.i,c.i),aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=G0(Ms(n),e),sa(n,e,t,i,s,r,2)):a===2&&W0(n,e,t,i,s,r):sa(Ms(n),e,t,i,s,r,1);break}}}function k0(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Fr(s,o,r,l,a,c,m.x,m.y)&&zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function V0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),p=xh(f,m,e,t,i),_=xh(x,g,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Fr(o,h,l,u,c,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Fr(o,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Fr(o,h,l,u,c,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Fr(o,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!or(i,s)&&Bf(i,t,t.next,s)&&ra(i,s)&&ra(s,i)&&(e.push(i.i,t.i,s.i),aa(t),aa(t.next),t=n=s),t=t.next}while(t!==n);return Ms(t)}function W0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q0(a,o)){let l=zf(a,o);a=Ms(a,a.next),l=Ms(l,l.next),sa(a,e,t,i,s,r,0),sa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function X0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ff(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(K0(c))}s.sort(q0);for(let r=0;r<s.length;r++)t=Y0(s[r],t);return t}function q0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Y0(n,e){let t=Z0(n,e);if(!t)return e;let i=zf(t,n);return Ms(i,i.next),Ms(t,t.next)}function Z0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(or(n,t))return t;do{if(or(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Of(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ra(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&$0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function $0(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function j0(n,e,t,i){let s=n;do s.z===0&&(s.z=xh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,J0(s)}function J0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function xh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function K0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Of(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Fr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Of(n,e,t,i,s,r,a,o)}function Q0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!eg(n,e)&&(ra(n,e)&&ra(e,n)&&tg(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||or(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function or(n,e){return n.x===e.x&&n.y===e.y}function Bf(n,e,t,i){let s=Do(zt(n,e,t)),r=Do(zt(n,e,i)),a=Do(zt(t,i,n)),o=Do(zt(t,i,e));return!!(s!==r&&a!==o||s===0&&Io(n,t,e)||r===0&&Io(n,i,e)||a===0&&Io(t,n,i)||o===0&&Io(t,e,i))}function Io(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Do(n){return n>0?1:n<0?-1:0}function eg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ra(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function tg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zf(n,e){let t=vh(n.i,n.x,n.y),i=vh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function kd(n,e,t,i){let s=vh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var yh=class{static triangulate(e,t,i=2){return H0(e,t,i)}},ai=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vd(e),Gd(i,e);let a=e.length;t.forEach(Vd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gd(i,t[l]);let o=yh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ss=class n extends xt{constructor(e=new Ji([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:ig,M,y=!1,w,b,v,S;if(p){M=p.getSpacedPoints(h),y=!0,d=!1;let re=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,re),b=new P,v=new P,S=new P}d||(g=0,f=0,m=0,x=0);let C=o.extractPoints(c),R=C.shape,I=C.holes;if(!ai.isClockWise(R)){R=R.reverse();for(let re=0,_e=I.length;re<_e;re++){let me=I[re];ai.isClockWise(me)&&(I[re]=me.reverse())}}function U(re){let me=10000000000000001e-36,Ie=re[0];for(let Me=1;Me<=re.length;Me++){let $e=Me%re.length,Fe=re[$e],et=Fe.x-Ie.x,it=Fe.y-Ie.y,ht=et*et+it*it,G=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ie.x),Math.abs(Ie.y)),Dt=me*G*G;if(ht<=Dt){re.splice($e,1),Me--;continue}Ie=Fe}}U(R),I.forEach(U);let A=I.length,N=R;for(let re=0;re<A;re++){let _e=I[re];R=R.concat(_e)}function B(re,_e,me){return _e||Ze("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(_e,me)}let z=R.length;function te(re,_e,me){let Ie,Me,$e,Fe=re.x-_e.x,et=re.y-_e.y,it=me.x-re.x,ht=me.y-re.y,G=Fe*Fe+et*et,Dt=Fe*ht-et*it;if(Math.abs(Dt)>Number.EPSILON){let Qe=Math.sqrt(G),gt=Math.sqrt(it*it+ht*ht),xe=_e.x-et/Qe,bt=_e.y+Fe/Qe,ke=me.x-ht/gt,Xe=me.y+it/gt,D=((ke-xe)*ht-(Xe-bt)*it)/(Fe*ht-et*it);Ie=xe+Fe*D-re.x,Me=bt+et*D-re.y;let E=Ie*Ie+Me*Me;if(E<=2)return new le(Ie,Me);$e=Math.sqrt(E/2)}else{let Qe=!1;Fe>Number.EPSILON?it>Number.EPSILON&&(Qe=!0):Fe<-Number.EPSILON?it<-Number.EPSILON&&(Qe=!0):Math.sign(et)===Math.sign(ht)&&(Qe=!0),Qe?(Ie=-et,Me=Fe,$e=Math.sqrt(G)):(Ie=Fe,Me=et,$e=Math.sqrt(G/2))}return new le(Ie/$e,Me/$e)}let L=[];for(let re=0,_e=N.length,me=_e-1,Ie=re+1;re<_e;re++,me++,Ie++)me===_e&&(me=0),Ie===_e&&(Ie=0),L[re]=te(N[re],N[me],N[Ie]);let k=[],q,Y=L.concat();for(let re=0,_e=A;re<_e;re++){let me=I[re];q=[];for(let Ie=0,Me=me.length,$e=Me-1,Fe=Ie+1;Ie<Me;Ie++,$e++,Fe++)$e===Me&&($e=0),Fe===Me&&(Fe=0),q[Ie]=te(me[Ie],me[$e],me[Fe]);k.push(q),Y=Y.concat(q)}let W;if(g===0)W=ai.triangulateShape(N,I);else{let re=[],_e=[];for(let me=0;me<g;me++){let Ie=me/g,Me=f*Math.cos(Ie*Math.PI/2),$e=m*Math.sin(Ie*Math.PI/2)+x;for(let Fe=0,et=N.length;Fe<et;Fe++){let it=B(N[Fe],L[Fe],$e);he(it.x,it.y,-Me),Ie===0&&re.push(it)}for(let Fe=0,et=A;Fe<et;Fe++){let it=I[Fe];q=k[Fe];let ht=[];for(let G=0,Dt=it.length;G<Dt;G++){let Qe=B(it[G],q[G],$e);he(Qe.x,Qe.y,-Me),Ie===0&&ht.push(Qe)}Ie===0&&_e.push(ht)}}W=ai.triangulateShape(re,_e)}let O=W.length,X=m+x;for(let re=0;re<z;re++){let _e=d?B(R[re],Y[re],X):R[re];y?(v.copy(w.normals[0]).multiplyScalar(_e.x),b.copy(w.binormals[0]).multiplyScalar(_e.y),S.copy(M[0]).add(v).add(b),he(S.x,S.y,S.z)):he(_e.x,_e.y,0)}for(let re=1;re<=h;re++)for(let _e=0;_e<z;_e++){let me=d?B(R[_e],Y[_e],X):R[_e];y?(v.copy(w.normals[re]).multiplyScalar(me.x),b.copy(w.binormals[re]).multiplyScalar(me.y),S.copy(M[re]).add(v).add(b),he(S.x,S.y,S.z)):he(me.x,me.y,u/h*re)}for(let re=g-1;re>=0;re--){let _e=re/g,me=f*Math.cos(_e*Math.PI/2),Ie=m*Math.sin(_e*Math.PI/2)+x;for(let Me=0,$e=N.length;Me<$e;Me++){let Fe=B(N[Me],L[Me],Ie);he(Fe.x,Fe.y,u+me)}for(let Me=0,$e=I.length;Me<$e;Me++){let Fe=I[Me];q=k[Me];for(let et=0,it=Fe.length;et<it;et++){let ht=B(Fe[et],q[et],Ie);y?he(ht.x,ht.y+M[h-1].y,M[h-1].x+me):he(ht.x,ht.y,u+me)}}}Z(),j();function Z(){let re=s.length/3;if(d){let _e=0,me=z*_e;for(let Ie=0;Ie<O;Ie++){let Me=W[Ie];Pe(Me[2]+me,Me[1]+me,Me[0]+me)}_e=h+g*2,me=z*_e;for(let Ie=0;Ie<O;Ie++){let Me=W[Ie];Pe(Me[0]+me,Me[1]+me,Me[2]+me)}}else{for(let _e=0;_e<O;_e++){let me=W[_e];Pe(me[2],me[1],me[0])}for(let _e=0;_e<O;_e++){let me=W[_e];Pe(me[0]+z*h,me[1]+z*h,me[2]+z*h)}}i.addGroup(re,s.length/3-re,0)}function j(){let re=s.length/3,_e=0;ee(N,_e),_e+=N.length;for(let me=0,Ie=I.length;me<Ie;me++){let Me=I[me];ee(Me,_e),_e+=Me.length}i.addGroup(re,s.length/3-re,1)}function ee(re,_e){let me=re.length;for(;--me>=0;){let Ie=me,Me=me-1;Me<0&&(Me=re.length-1);for(let $e=0,Fe=h+g*2;$e<Fe;$e++){let et=z*$e,it=z*($e+1),ht=_e+Ie+et,G=_e+Me+et,Dt=_e+Me+it,Qe=_e+Ie+it;Ee(ht,G,Dt,Qe)}}}function he(re,_e,me){l.push(re),l.push(_e),l.push(me)}function Pe(re,_e,me){De(re),De(_e),De(me);let Ie=s.length/3,Me=_.generateTopUV(i,s,Ie-3,Ie-2,Ie-1);He(Me[0]),He(Me[1]),He(Me[2])}function Ee(re,_e,me,Ie){De(re),De(_e),De(Ie),De(_e),De(me),De(Ie);let Me=s.length/3,$e=_.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);He($e[0]),He($e[1]),He($e[3]),He($e[1]),He($e[2]),He($e[3])}function De(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function He(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return sg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _h[s.type]().fromJSON(s)),new n(i,e.options)}},ig={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-m),new le(x,1-p)]:[new le(o,1-l),new le(h,1-u),new le(f,1-m),new le(g,1-p)]}};function sg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oa=class n extends el{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var At=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let M=_+c*p,y=_+c*(p+1),w=_+1+c*(p+1),b=_+1+c*p;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},la=class n extends xt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new P,m=new le;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,M=_,y=_+i+1,w=_+i+2,b=_+1;o.push(M,y,b),o.push(y,w,b)}}this.setIndex(o),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Di=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],M=p/i,y=a+M*o,w=e*Math.cos(y),b=Math.sqrt(e*e-w*w),v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let C=S/t,R=s+C*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-M),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],w=h[p+1][_],b=h[p+1][_+1];(p!==0||a>0)&&f.push(M,y,b),(p!==i-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Wd(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let s in i)e[s]=i[s]}return e}function Wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var cn={clone:Cs,merge:mn},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=rg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lr=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ca=class extends li{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var ol=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=e,o=2*t-i;break;case gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,l=2*i-t;break;case gh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[c+w]+M*a[l+w]+y*a[u+w];return r}},hl=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ul=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dl=class extends Ki{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=f*d+m*2,_=u[p],M=u[p+1],y=e*d+m*2,w=h[y],b=h[y+1],v=cg(i,t,_,w,s);r[m]=Hf(v,x,M,b,g)}return r}};function Hf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function lg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function cg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Hf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=lg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Lo(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Lo(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Lo(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$m(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function qd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=qo;var Qi=class extends Pn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="color";var pl=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};pl.prototype.ValueTypeName="number";var ml=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Lt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Pn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=kr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};gl.prototype.ValueTypeName="vector";var Mh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Yd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Yd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Yd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _l=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new _l,cr=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Sh=class extends Error{constructor(e,t){super(e),this.response=t}},xl=class extends cr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mh.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:i,onError:s});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=wi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,v=h.length;b<v;b++){let S=h[b];S.onProgress&&S.onProgress(w)}p.enqueue(y),_()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Mh.add(`file:${e}`,c);let h=wi[e];delete wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ua=class extends cr{constructor(e){super(e)}load(e,t,i,s){let r=this,a=new jn,o=new xl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Ze(h);return}r._applyTexData(a,c),t&&t(a,c)},i,s),a}createDataTexture(e){let t=new jn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:vn,e.wrapT=t.wrapT!==void 0?t.wrapT:vn,e.magFilter=t.magFilter!==void 0?t.magFilter:Vt,e.minFilter=t.minFilter!==void 0?t.minFilter:Vt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=hi),t.mipmapCount===1&&(e.minFilter=Vt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}};var da=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fa=class extends da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dh=new Ke,Zd=new P,$d=new P,vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(dh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},No=new P,Uo=new Lt,ri=new P,pa=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,Uo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(No,Uo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new P,jd=new le,Jd=new le,xn=class extends pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Jd),t.subVectors(Jd,jd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bs=class extends pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends vl{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=-90,$s=1,hr=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Zs,$s,e,t);s.layers=this.layers,this.add(s);let r=new xn(Zs,$s,e,t);r.layers=this.layers,this.add(r);let a=new xn(Zs,$s,e,t);a.layers=this.layers,this.add(a);let o=new xn(Zs,$s,e,t);o.layers=this.layers,this.add(o);let l=new xn(Zs,$s,e,t);l.layers=this.layers,this.add(l);let c=new xn(Zs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},yl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hg(){this._document.hidden===!1&&this.reset()}var jh="\\[\\]\\.:\\/",ug=new RegExp("["+jh+"]","g"),Jh="[^"+jh+"]",dg="[^"+jh.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Jh),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),_g=new RegExp("^"+fg+pg+mg+gg+"$"),xg=["material","materials","bones","map"],Eh=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Eh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zS=new Float32Array(1);var Kd=new Ke,Es=class{constructor(e,t,i=0,s=1/0){this.ray=new Zi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(e,t=!0,i=[]){return wh(e,this,i,t),i.sort(Qd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wh(e[s],this,i,t);return i.sort(Qd),i}};function Qd(n,e){return n.distance-e.distance}function wh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)wh(r[a],e,t,!0)}}var _a=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ur=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var iu=class iu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};iu.prototype.isMatrix2=!0;var Th=iu;var xa=class extends Zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Kh(n,e,t,i){let s=vg(i);switch(t){case Bh:return n*e;case Cl:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case rs:return n*e*2/s.components*s.byteLength;case Il:return n*e*2/s.components*s.byteLength;case zh:return n*e*3/s.components*s.byteLength;case In:return n*e*4/s.components*s.byteLength;case Dl:return n*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Fl:return Math.max(n,16)*Math.max(e,8)/4;case Ll:case Ul:return Math.max(n,8)*Math.max(e,8)/2;case Ol:case Bl:case Hl:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zl:case La:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ac:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Na:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vg(n){switch(n){case pn:case Nh:return{byteLength:1,components:1};case gr:case Uh:case Rt:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Qn:case Tl:case Mn:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Tg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,E_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H_=`#if defined( USE_MORPHCOLORS )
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
#endif`,k_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,j_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Dg,aomap_fragment:Lg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:zg,iridescence_fragment:Hg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:$g,common:jg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:a_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:x_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:d_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:__,lights_toon_fragment:v_,lights_toon_pars_fragment:y_,lights_phong_fragment:M_,lights_phong_pars_fragment:S_,lights_physical_fragment:b_,lights_physical_pars_fragment:E_,lights_fragment_begin:w_,lights_fragment_maps:T_,lights_fragment_end:A_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:D_,map_fragment:L_,map_pars_fragment:N_,map_particle_fragment:U_,map_particle_pars_fragment:F_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:B_,morphinstance_vertex:z_,morphcolor_vertex:H_,morphnormal_vertex:k_,morphtarget_pars_vertex:V_,morphtarget_vertex:G_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:Y_,normal_vertex:Z_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:j_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:Q_,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:_x,tonemapping_fragment:xx,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:Ex,worldpos_vertex:wx,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Dx,depth_frag:Lx,distance_vert:Nx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:zx,meshbasic_vert:Hx,meshbasic_frag:kx,meshlambert_vert:Vx,meshlambert_frag:Gx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:jx,meshphysical_frag:Jx,meshtoon_vert:Kx,meshtoon_frag:Qx,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},Ae={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},fi={basic:{uniforms:mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:mn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:mn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Oe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:mn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:mn([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:mn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:mn([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:mn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:mn([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:mn([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:mn([Ae.lights,Ae.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};fi.physical={uniforms:mn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var cc={r:0,b:0,g:0},av=new Ke,hp=new je;hp.set(-1,0,0,0,1,0,0,0,1);function ov(n,e,t,i,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(_){let M=!1,y=f(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new ze(new Ft(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Cs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==mt,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ze(new At(2,2),new Mt({name:"BackgroundMaterial",uniforms:Cs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(cc,$h(n)),t.buffers.color.setClear(cc.r,cc.g,cc.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:x,dispose:p}}function lv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(I,F,U,A,N){let B=!1,z=u(I,A,U,F);r!==z&&(r=z,c(r.object)),B=f(I,A,U,N),B&&m(I,A,U,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(I,F,U,A),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,F,U,A){let N=A.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let z=I.isInstancedMesh===!0?I.id:0,te=B[z];te===void 0&&(te={},B[z]=te);let L=te[U.id];L===void 0&&(L={},te[U.id]=L);let k=L[N];return k===void 0&&(k=d(l()),L[N]=k),k}function d(I){let F=[],U=[],A=[];for(let N=0;N<t;N++)F[N]=0,U[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:A,object:I,attributes:{},index:null}}function f(I,F,U,A){let N=r.attributes,B=F.attributes,z=0,te=U.getAttributes();for(let L in te)if(te[L].location>=0){let q=N[L],Y=B[L];if(Y===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),q===void 0||q.attribute!==Y||Y&&q.data!==Y.data)return!0;z++}return r.attributesNum!==z||r.index!==A}function m(I,F,U,A){let N={},B=F.attributes,z=0,te=U.getAttributes();for(let L in te)if(te[L].location>=0){let q=B[L];q===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let Y={};Y.attribute=q,q&&q.data&&(Y.data=q.data),N[L]=Y,z++}r.attributes=N,r.attributesNum=z,r.index=A}function x(){let I=r.newAttributes;for(let F=0,U=I.length;F<U;F++)I[F]=0}function g(I){p(I,0)}function p(I,F){let U=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;U[I]=1,A[I]===0&&(n.enableVertexAttribArray(I),A[I]=1),N[I]!==F&&(n.vertexAttribDivisor(I,F),N[I]=F)}function _(){let I=r.newAttributes,F=r.enabledAttributes;for(let U=0,A=F.length;U<A;U++)F[U]!==I[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function M(I,F,U,A,N,B,z){z===!0?n.vertexAttribIPointer(I,F,U,N,B):n.vertexAttribPointer(I,F,U,A,N,B)}function y(I,F,U,A){x();let N=A.attributes,B=U.getAttributes(),z=F.defaultAttributeValues;for(let te in B){let L=B[te];if(L.location>=0){let k=N[te];if(k===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let q=k.normalized,Y=k.itemSize,W=e.get(k);if(W===void 0)continue;let O=W.buffer,X=W.type,Z=W.bytesPerElement,j=X===n.INT||X===n.UNSIGNED_INT||k.gpuType===Tl;if(k.isInterleavedBufferAttribute){let ee=k.data,he=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Pe=k.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Ee=0;Ee<L.locationSize;Ee++)p(L.location+Ee,ee.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<L.locationSize;Ee++)g(L.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,O);for(let Ee=0;Ee<L.locationSize;Ee++)M(L.location+Ee,Y/L.locationSize,X,q,he*Z,(Pe+Y/L.locationSize*Ee)*Z,j)}else{if(k.isInstancedBufferAttribute){for(let ee=0;ee<L.locationSize;ee++)p(L.location+ee,k.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ee=0;ee<L.locationSize;ee++)g(L.location+ee);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ee=0;ee<L.locationSize;ee++)M(L.location+ee,Y/L.locationSize,X,q,Y*Z,Y/L.locationSize*ee*Z,j)}}else if(z!==void 0){let q=z[te];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(L.location,q);break;case 3:n.vertexAttrib3fv(L.location,q);break;case 4:n.vertexAttrib4fv(L.location,q);break;default:n.vertexAttrib1fv(L.location,q)}}}}_()}function w(){C();for(let I in i){let F=i[I];for(let U in F){let A=F[U];for(let N in A){let B=A[N];for(let z in B)h(B[z].object),delete B[z];delete A[N]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let U in F){let A=F[U];for(let N in A){let B=A[N];for(let z in B)h(B[z].object),delete B[z];delete A[N]}}delete i[I.id]}function v(I){for(let F in i){let U=i[F];for(let A in U){let N=U[A];if(N[I.id]===void 0)continue;let B=N[I.id];for(let z in B)h(B[z].object),delete B[z];delete N[I.id]}}}function S(I){for(let F in i){let U=i[F],A=I.isInstancedMesh===!0?I.id:0,N=U[A];if(N!==void 0){for(let B in N){let z=N[B];for(let te in z)h(z[te].object),delete z[te];delete N[B]}delete U[A],Object.keys(U).length===0&&delete i[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function cv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==In&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Rt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pn&&v!==Mn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function uv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Rn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,M=_*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,f);for(let w=0;w!==M;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ba=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:an});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=Vt),new hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Vf=256,dv=3,fv=20,up=256,dp=16,pv=3,mv=new P,gv=new Oe,xr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hr(1,10,null),this._boxMesh=new ze(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=mv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(gv));let g=new hr(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vf,qh(e))}_fromTexture(e,t){e.mapping===As||e.mapping===pr?this._setSize(e.image.length===0?Vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Gf(e,!1,!1),i=Math.log2(e)-dv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_v(),this._integrationMaterial=xv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-pv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Gf(n,e,t){return new Ba(n,{minFilter:hi,generateMipmaps:e,type:Rt,colorSpace:vs,depthBuffer:t})}function za(n,e,t){return new Mt({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Kt,blending:an,depthTest:!1,depthWrite:!1})}function _v(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${up}u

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
	`)}function xv(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dp}},`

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
	`)}function vv(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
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
	`)}function Wf(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===mr||f===El)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ba(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===mr||f===El,x=f===As||f===pr;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new xr(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new xr(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===mr?d.mapping=As:f===El&&(d.mapping=pr),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Or("WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Zr:Yr,y=new M(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let v=x.array;p=x.version;for(let S=0,C=0;S<_;S+=3){let R=v[S+0],I=v[S+1],F=v[S+2];w[C++]=R,w[C++]=I,w[C++]=I,w[C++]=F,w[C++]=F,w[C++]=R}}else{p=g.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,R=v+1,I=v+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=I,w[S++]=I,w[S++]=C}}y.version=p;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function bv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,e,t){let i=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),v=new Wr(b,y,w,u);v.type=Mn,v.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let I=g[R],F=p[R],U=_[R],A=y*w*4*R;for(let N=0;N<I.count;N++){let B=N*S;f===!0&&(s.fromBufferAttribute(I,N),b[A+B+0]=s.x,b[A+B+1]=s.y,b[A+B+2]=s.z,b[A+B+3]=0),m===!0&&(s.fromBufferAttribute(F,N),b[A+B+4]=s.x,b[A+B+5]=s.y,b[A+B+6]=s.z,b[A+B+7]=0),x===!0&&(s.fromBufferAttribute(U,N),b[A+B+8]=s.x,b[A+B+9]=s.y,b[A+B+10]=s.z,b[A+B+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new le(y,w)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Av={[Sa]:"LINEAR_TONE_MAPPING",[ba]:"REINHARD_TONE_MAPPING",[Ea]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[Ta]:"AGX_TONE_MAPPING",[Aa]:"NEUTRAL_TONE_MAPPING",[wa]:"CUSTOM_TONE_MAPPING"};function Rv(n,e,t,i,s,r){let a=new Ut(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xt;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),f=new bs(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,M=[],y=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let v=0;v<M.length;v++){let S=M[v];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,v=a.height;M.length>0&&o===null&&(o=new Ut(b,v,{type:Rt,depthBuffer:!1,stencilBuffer:!1}),l=new Ut(b,v,{type:Rt,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Kn(b,v),r===!0&&(c.format=ei,c.type=Li)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){let R=M[C];R.setSize&&R.setSize(b,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(g||w.toneMapping===ci&&M.length===0)return!1;if(_=b,b!==null){let v=b.width,S=b.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return y===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=ci,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=p,g=!0;let v=a,S=o;for(let C=0;C<M.length;C++){let R=M[C];R.enabled!==!1&&(R.render(w,S,v,b),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,u.defines={},ct.getTransfer(m)===mt&&(u.defines.SRGB_TRANSFER="");let C=Av[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(_),w.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var fp=new yn,pp=new Kn(1,1),mp=new jr(1),gp=new Wr,_p=new $o,xp=new $r,qf=[],Yf=[],Zf=new Float32Array(16),$f=new Float32Array(9),jf=new Float32Array(4);function vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dc(n,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;jf.set(i),n.uniformMatrix2fv(this.addr,!1,jf),en(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),en(t,i)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Zf.set(i),n.uniformMatrix4fv(this.addr,!1,Zf),en(t,i)}}function Fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function fc(n){return n.version===0&&(n.compareFunction=Vh,n.needsUpdate=!0),n}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fc(pp):r=fp,t.setTexture2D(e||r,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_p,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fc(mp):r=xp,t.setTextureCube(e||r,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gp,s)}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Dv;case 35674:return Lv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return kv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function $v(n,e){n.uniform1fv(this.addr,e)}function jv(n,e){let t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Jv(n,e){let t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Kv(n,e){let t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function Qv(n,e){let t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ey(n,e){let t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ty(n,e){let t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ny(n,e){n.uniform1iv(this.addr,e)}function iy(n,e){n.uniform2iv(this.addr,e)}function sy(n,e){n.uniform3iv(this.addr,e)}function ry(n,e){n.uniform4iv(this.addr,e)}function ay(n,e){n.uniform1uiv(this.addr,e)}function oy(n,e){n.uniform2uiv(this.addr,e)}function ly(n,e){n.uniform3uiv(this.addr,e)}function cy(n,e){n.uniform4uiv(this.addr,e)}function hy(n,e,t){let i=this.cache,s=e.length,r=dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fc(pp):a=fp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function uy(n,e,t){let i=this.cache,s=e.length,r=dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function dy(n,e,t){let i=this.cache,s=e.length,r=dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fc(mp):a=xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fy(n,e,t){let i=this.cache,s=e.length,r=dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gp,r[a])}function py(n){switch(n){case 5126:return $v;case 35664:return jv;case 35665:return Jv;case 35666:return Kv;case 35674:return Qv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function Jf(n,e){n.seq.push(e),n.map[e.id]=e}function my(n,e,t){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jf(t,c===void 0?new au(o,n,e):new ou(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new lu(o),Jf(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);my(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gy=37297,_y=0;function xy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Qf=new je;function vy(n){ct._getMatrix(Qf,ct.workingColorSpace,n);let e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Vr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xy(n.getShaderSource(e),o)}else return r}function yy(n,e){let t=vy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var My={[Sa]:"Linear",[ba]:"Reinhard",[Ea]:"Cineon",[Ts]:"ACESFilmic",[Ta]:"AgX",[Aa]:"Neutral",[wa]:"Custom"};function Sy(n,e){let t=My[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new P;function by(){ct.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function wy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ty(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Oa(n){return n!==""}function tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(n){return n.replace(Ay,Ry)}function Ry(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(Cy,Py)}function Py(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Iy={[va]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Dy(n){return Iy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[pr]:"ENVMAP_MODE_REFRACTION"};function Ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Fy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[n.combine]||"ENVMAP_BLENDING_NONE"}function Oy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(t),u=Fy(t),d=Ey(t),f=wy(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(x=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?at.tonemapping_pars_fragment:"",t.toneMapping!==ci?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),by(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=cu(a),a=tp(a,t),a=np(a,t),o=cu(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+a,M=p+g+o,y=Kf(s,s.VERTEX_SHADER,_),w=Kf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(w)||"",A=I.trim(),N=F.trim(),B=U.trim(),z=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,w);else{let L=ep(s,y,"vertex"),k=ep(s,w,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+A+`
`+L+`
`+k)}else A!==""?Ge("WebGLProgram: Program Info Log:",A):(N===""||B==="")&&(te=!1);te&&(R.diagnostics={runnable:z,programLog:A,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(w),v=new _r(s,m),S=Ty(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,gy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var By=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uu(e),t.set(e,i)),i}},uu=class{constructor(e){this.id=By++,this.code=e,this.usedTimes=0}};function zy(n){return n===rs||n===La||n===Na}function Hy(n,e,t,i,s,r){let a=new ir,o=new hu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,C,R,I,F){let U=R.fog,A=I.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||N,B),te=d[v.type],L=i.precision;v.precision!==null&&(L=i.getMaxPrecision(v.precision),L!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",L,"instead."));let k=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,q=k!==void 0?k.length:0,Y=0;A.morphAttributes.position!==void 0&&(Y=1),A.morphAttributes.normal!==void 0&&(Y=2),A.morphAttributes.color!==void 0&&(Y=3);let W,O,X,Z;if(te){let Te=fi[te];W=Te.vertexShader,O=Te.fragmentShader}else{W=v.vertexShader,O=v.fragmentShader;let Te=o.getVertexShaderStage(v),St=o.getFragmentShaderStage(v);o.update(v,Te,St),X=Te.id,Z=St.id}let j=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),he=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,Ee=!!v.map,De=!!v.matcap,He=!!z,re=He&&z.isPMREMTexture===!0,_e=!!v.aoMap,me=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,$e=!!v.displacementMap,Fe=!!v.emissiveMap,et=!!v.metalnessMap,it=!!v.roughnessMap,ht=v.anisotropy>0,G=v.clearcoat>0,Dt=v.diffuseRoughness>0,Qe=v.dispersion>0,gt=v.retroreflectivity>0,xe=v.iridescence>0,bt=v.sheen>0,ke=v.transmission>0,Xe=ht&&!!v.anisotropyMap,D=G&&!!v.clearcoatMap,E=G&&!!v.clearcoatNormalMap,J=G&&!!v.clearcoatRoughnessMap,ue=Dt&&!!v.diffuseRoughnessMap,ce=xe&&!!v.iridescenceMap,fe=xe&&!!v.iridescenceThicknessMap,ve=bt&&!!v.sheenColorMap,ie=bt&&!!v.sheenRoughnessMap,ae=!!v.specularMap,pe=!!v.specularColorMap,H=!!v.specularIntensityMap,oe=ke&&!!v.transmissionMap,se=ke&&!!v.thicknessMap,Se=!!v.gradientMap,ge=!!v.alphaMap,ye=v.alphaTest>0,Ve=!!v.alphaHash,st=!!v.extensions,de=ci;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=n.toneMapping);let We=re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,tt={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:O,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:L,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:he,instancingColor:he&&I.instanceColor!==null,instancingMorph:he&&I.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:De,envMap:He,envMapMode:He&&z.mapping,envMapPMREM:re,envMapMaxLod:re?We.length-1:null,envMapSize:re?We[0].width:null,aoMap:_e,lightMap:me,bumpMap:Ie,normalMap:Me,displacementMap:$e,emissiveMap:Fe,normalMapObjectSpace:Me&&v.normalMapType===Mf,normalMapTangentSpace:Me&&v.normalMapType===Ua,packedNormalMap:Me&&v.normalMapType===Ua&&zy(v.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:ht,anisotropyMap:Xe,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:Dt,diffuseRoughnessMap:ue,dispersion:Qe,retroreflection:gt,iridescence:xe,iridescenceMap:ce,iridescenceThicknessMap:fe,sheen:bt,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:pe,specularIntensityMap:H,transmission:ke,transmissionMap:oe,thicknessMap:se,gradientMap:Se,opaque:v.transparent===!1&&v.blending===fr&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:Ve,combine:v.combine,mapUv:Ee&&f(v.map.channel),aoMapUv:_e&&f(v.aoMap.channel),lightMapUv:me&&f(v.lightMap.channel),bumpMapUv:Ie&&f(v.bumpMap.channel),normalMapUv:Me&&f(v.normalMap.channel),displacementMapUv:$e&&f(v.displacementMap.channel),emissiveMapUv:Fe&&f(v.emissiveMap.channel),metalnessMapUv:et&&f(v.metalnessMap.channel),roughnessMapUv:it&&f(v.roughnessMap.channel),anisotropyMapUv:Xe&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(v.sheenRoughnessMap.channel),specularMapUv:ae&&f(v.specularMap.channel),specularColorMapUv:pe&&f(v.specularColorMap.channel),specularIntensityMapUv:H&&f(v.specularIntensityMap.channel),transmissionMapUv:oe&&f(v.transmissionMap.channel),thicknessMapUv:se&&f(v.thicknessMap.channel),alphaMapUv:ge&&f(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Me||ht),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(Ee||ge),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zt,flipSided:v.side===Kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(S,v),p(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=d[v.type],C;if(S){let R=fi[S];C=cn.clone(R.uniforms)}else C=v.uniforms;return C}function M(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Oy(n,S,v,s),c.push(C),h.set(S,C)),C}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function ky(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Vy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,g,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function l(d,f,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let M=o(d,f,m,x,g,p);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,f,m,x,g,p){let _=o(d,f,m,x,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Vy),i.length>1&&i.sort(f||rp),s.length>1&&s.sort(f||rp)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Gy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ap,n.set(i,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Oe};break;case"SpotLight":t={position:new P,direction:new P,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qy=0;function Yy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zy(n){let e=new Wy,t=Xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Ke,a=new Ke;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,M=0,y=0,w=0,b=0,v=0,S=0,C=0,R=0;c.sort(Yy);for(let F=0,U=c.length;F<U;F++){let A=c[F],N=A.color,B=A.intensity,z=A.distance,te=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===rs?te=A.shadow.map.texture:te=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=N.r*B,u+=N.g*B,d+=N.b*B;else if(A.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(A.sh.coefficients[L],B);R++}else if(A.isSunLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,q=t.get(A);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=te;let Y=k.getViewportCount();for(let W=0;W<Y;W++)i.sunShadowMatrix[x+W]=k.getMatrix(W),i.sunShadowCascade[x+W]=k._cascadeData[W];x+=Y,m++}i.sun[f]=L,f++}else if(A.isDirectionalLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,q=t.get(A);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=te,i.directionalShadowMatrix[g]=A.shadow.matrix,w++}i.directional[g]=L,g++}else if(A.isSpotLight){let L=e.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(N).multiplyScalar(B),L.distance=z,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,i.spot[_]=L;let k=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,k.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[_]=k.matrix,A.castShadow){let q=t.get(A);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=te,v++}_++}else if(A.isRectAreaLight){let L=e.get(A);L.color.copy(N).multiplyScalar(B),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),i.rectArea[M]=L,M++}else if(A.isPointLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let k=A.shadow,q=t.get(A);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=te,i.pointShadowMatrix[p]=A.shadow.matrix,b++}i.point[p]=L,p++}else if(A.isHemisphereLight){let L=e.get(A);L.skyColor.copy(A.color).multiplyScalar(B),L.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[y]=L,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=M,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=R,i.version=qy++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(y.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function op(n){let e=new Zy(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $y(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(n),e.set(s,[o])):r>=a.length?(o=new op(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Qy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],lp=new Ke,Fa=new P,ru=new P;function eM(n,e,t){let i=new $i,s=new le,r=new le,a=new Nt,o=new ol,l=new ll,c={},h=t.maxTextureSize,u={[is]:Kt,[Kt]:is,[Zt]:Zt},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:jy,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let p=this.type;this.render=function(b,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Sl&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(an),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==this.type;U&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=b.length;A<N;A++){let B=b[A],z=B.shadow;if(z===void 0){Ge("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let te=z.getFrameExtents();s.multiply(te),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,z.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=L,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===dr){if(B.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ut(s.x,s.y,{format:rs,type:Rt,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Kn(s.x,s.y,Mn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt}else B.isPointLight?(z.map=new Ba(s.x),z.map.depthTexture=new jr(s.x,Qn)):(z.map=new Ut(s.x,s.y),z.map.depthTexture=new Kn(s.x,s.y,Qn)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===va?(z.map.depthTexture.compareFunction=L?kh:Hh,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,S);let q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Y=0;Y<k;Y++){let W=z.getCamera(Y);if(B.isPointLight){let O=z.camera,X=z.matrix,Z=B.distance||O.far;Z!==O.far&&(O.far=Z,O.updateProjectionMatrix()),Fa.setFromMatrixPosition(B.matrixWorld),O.position.copy(Fa),ru.copy(O.position),ru.add(Ky[Y]),O.up.copy(Qy[Y]),O.lookAt(ru),O.updateMatrixWorld(),X.makeTranslation(-Fa.x,-Fa.y,-Fa.z),lp.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z._frustum.setFromProjectionMatrix(lp,O.coordinateSystem,O.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(z.map),n.clear());let O=z.getViewport(Y);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),F.viewport(a)}i=z.getFrustum(Y),y(v,S,W,B,q,this.type)}z.isPointLightShadow!==!0&&this.type===dr&&_(z,S),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,R,I)};function _(b,v){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ut(s.x,s.y,{format:rs,type:Rt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,f,x,null)}function M(b,v,S,C){let R=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,U=v.uuid,A=c[F];A===void 0&&(A={},c[F]=A);let N=A[U];N===void 0&&(N=R.clone(),A[U]=N,v.addEventListener("dispose",w)),R=N}if(R.visible=v.visible,R.wireframe=v.wireframe,C===dr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=S}return R}function y(b,v,S,C,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===dr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let A=e.update(b),N=b.material;if(Array.isArray(N)){let B=A.groups;for(let z=0,te=B.length;z<te;z++){let L=B[z],k=N[L.materialIndex];if(k&&k.visible){let q=M(b,k,C,I);b.onBeforeShadow(n,b,v,S,A,q,L),n.renderBufferDirect(S,null,A,q,b,L),b.onAfterShadow(n,b,v,S,A,q,L)}}}else if(N.visible){let B=M(b,N,C,I);b.onBeforeShadow(n,b,v,S,A,B,null),n.renderBufferDirect(S,null,A,B,b,null),b.onAfterShadow(n,b,v,S,A,B,null)}}let U=b.children;for(let A=0,N=U.length;A<N;A++)y(U[A],v,S,C,R,I)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function tM(n,e){function t(){let H=!1,oe=new Nt,se=null,Se=new Nt(0,0,0,0);return{setMask:function(ge){se!==ge&&!H&&(n.colorMask(ge,ge,ge,ge),se=ge)},setLocked:function(ge){H=ge},setClear:function(ge,ye,Ve,st,de){de===!0&&(ge*=st,ye*=st,Ve*=st),oe.set(ge,ye,Ve,st),Se.equals(oe)===!1&&(n.clearColor(ge,ye,Ve,st),Se.copy(oe))},reset:function(){H=!1,se=null,Se.set(-1,0,0,0)}}}function i(){let H=!1,oe=!1,se=null,Se=null,ge=null;return{setReversed:function(ye){if(oe!==ye){let Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),oe=ye;let st=ge;ge=null,this.setClear(st)}},getReversed:function(){return oe},setTest:function(ye){ye?ee(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(ye){se!==ye&&!H&&(n.depthMask(ye),se=ye)},setFunc:function(ye){if(oe&&(ye=Df[ye]),Se!==ye){switch(ye){case Bo:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case ko:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Go:n.depthFunc(n.GREATER);break;case Wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ye}},setLocked:function(ye){H=ye},setClear:function(ye){ge!==ye&&(ge=ye,oe&&(ye=1-ye),n.clearDepth(ye))},reset:function(){H=!1,se=null,Se=null,ge=null,oe=!1}}}function s(){let H=!1,oe=null,se=null,Se=null,ge=null,ye=null,Ve=null,st=null,de=null;return{setTest:function(We){H||(We?ee(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(We){oe!==We&&!H&&(n.stencilMask(We),oe=We)},setFunc:function(We,tt,Te){(se!==We||Se!==tt||ge!==Te)&&(n.stencilFunc(We,tt,Te),se=We,Se=tt,ge=Te)},setOp:function(We,tt,Te){(ye!==We||Ve!==tt||st!==Te)&&(n.stencilOp(We,tt,Te),ye=We,Ve=tt,st=Te)},setLocked:function(We){H=We},setClear:function(We){de!==We&&(n.clearStencil(We),de=We)},reset:function(){H=!1,oe=null,se=null,Se=null,ge=null,ye=null,Ve=null,st=null,de=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,M=null,y=null,w=null,b=null,v=null,S=new Oe(0,0,0),C=0,R=!1,I=null,F=null,U=null,A=null,N=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,te=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(L)[1]),z=te>=1):L.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),z=te>=2);let k=null,q={},Y=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),O=new Nt().fromArray(Y),X=new Nt().fromArray(W);function Z(H,oe,se,Se){let ge=new Uint8Array(4),ye=n.createTexture();n.bindTexture(H,ye),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<se;Ve++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(oe+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ye}let j={};j[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(n.DEPTH_TEST),a.setFunc(Ks),Ie(!1),Me(Ah),ee(n.CULL_FACE),_e(an);function ee(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function he(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Pe(H,oe){return d[H]!==oe?(n.bindFramebuffer(H,oe),d[H]=oe,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=oe),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ee(H,oe){let se=m,Se=!1;if(H){se=f.get(oe),se===void 0&&(se=[],f.set(oe,se));let ge=H.textures;if(se.length!==ge.length||se[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ve=ge.length;ye<Ve;ye++)se[ye]=n.COLOR_ATTACHMENT0+ye;se.length=ge.length,Se=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Se=!0);Se&&n.drawBuffers(se)}function De(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let He={[Bn]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[sf]:n.FUNC_REVERSE_SUBTRACT};He[rf]=n.MIN,He[af]=n.MAX;let re={[ws]:n.ZERO,[of]:n.ONE,[lf]:n.SRC_COLOR,[Ph]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[Ma]:n.DST_COLOR,[ya]:n.DST_ALPHA,[cf]:n.ONE_MINUS_SRC_COLOR,[Ih]:n.ONE_MINUS_SRC_ALPHA,[uf]:n.ONE_MINUS_DST_COLOR,[hf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(H,oe,se,Se,ge,ye,Ve,st,de,We){if(H===an){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(ee(n.BLEND),g=!0),H!==bl){if(H!==p||We!==R){if((_!==Bn||w!==Bn)&&(n.blendEquation(n.FUNC_ADD),_=Bn,w=Bn),We)switch(H){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",H);break}else switch(H){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",H);break}M=null,y=null,b=null,v=null,S.set(0,0,0),C=0,p=H,R=We}return}ge=ge||oe,ye=ye||se,Ve=Ve||Se,(oe!==_||ge!==w)&&(n.blendEquationSeparate(He[oe],He[ge]),_=oe,w=ge),(se!==M||Se!==y||ye!==b||Ve!==v)&&(n.blendFuncSeparate(re[se],re[Se],re[ye],re[Ve]),M=se,y=Se,b=ye,v=Ve),(st.equals(S)===!1||de!==C)&&(n.blendColor(st.r,st.g,st.b,de),S.copy(st),C=de),p=H,R=!1}function me(H,oe){H.side===Zt?he(n.CULL_FACE):ee(n.CULL_FACE);let se=H.side===Kt;oe&&(se=!se),Ie(se),H.blending===fr&&H.transparent===!1?_e(an):_e(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Se=H.stencilWrite;o.setTest(Se),Se&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(H){I!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),I=H)}function Me(H){H!==ef?(ee(n.CULL_FACE),H!==F&&(H===Ah?n.cullFace(n.BACK):H===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),F=H}function $e(H){H!==U&&(z&&n.lineWidth(H),U=H)}function Fe(H,oe,se){H?(ee(n.POLYGON_OFFSET_FILL),(A!==oe||N!==se)&&(A=oe,N=se,a.getReversed()&&(oe=-oe,se=-se),n.polygonOffset(oe,se))):he(n.POLYGON_OFFSET_FILL)}function et(H){H?ee(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function it(H){H===void 0&&(H=n.TEXTURE0+B-1),k!==H&&(n.activeTexture(H),k=H)}function ht(H,oe,se){se===void 0&&(k===null?se=n.TEXTURE0+B-1:se=k);let Se=q[se];Se===void 0&&(Se={type:void 0,texture:void 0},q[se]=Se),(Se.type!==H||Se.texture!==oe)&&(k!==se&&(n.activeTexture(se),k=se),n.bindTexture(H,oe||j[H]),Se.type=H,Se.texture=oe)}function G(){let H=q[k];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function gt(){try{n.texSubImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function xe(){try{n.texSubImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function bt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function Xe(){try{n.texStorage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function D(){try{n.texStorage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function E(){try{n.texImage2D(...arguments)}catch(H){Ze("WebGLState:",H)}}function J(){try{n.texImage3D(...arguments)}catch(H){Ze("WebGLState:",H)}}function ue(H){return u[H]!==void 0?u[H]:n.getParameter(H)}function ce(H,oe){u[H]!==oe&&(n.pixelStorei(H,oe),u[H]=oe)}function fe(H){O.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),O.copy(H))}function ve(H){X.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),X.copy(H))}function ie(H,oe){let se=c.get(oe);se===void 0&&(se=new WeakMap,c.set(oe,se));let Se=se.get(H);Se===void 0&&(Se=n.getUniformBlockIndex(oe,H.name),n.uniformBlockBinding(oe,Se,Se),se.set(H,Se))}function ae(H,oe,se){let ge=c.get(oe).get(H);l[ge]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,se),l[ge]=se)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,q={},d={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,M=null,y=null,w=null,b=null,v=null,S=new Oe(0,0,0),C=0,R=!1,I=null,F=null,U=null,A=null,N=null,O.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:he,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:De,setBlending:_e,setMaterial:me,setFlipSided:Ie,setCullFace:Me,setLineWidth:$e,setPolygonOffset:Fe,setScissorTest:et,activeTexture:it,bindTexture:ht,unbindTexture:G,compressedTexImage2D:Dt,compressedTexImage3D:Qe,texImage2D:E,texImage3D:J,pixelStorei:ce,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:ae,texStorage2D:Xe,texStorage3D:D,texSubImage2D:gt,texSubImage3D:xe,compressedTexSubImage2D:bt,compressedTexSubImage3D:ke,scissor:fe,viewport:ve,reset:pe}}function nM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,E){return g?new OffscreenCanvas(D,E):Gr("canvas")}function _(D,E,J){let ue=1,ce=Xe(D);if((ce.width>J||ce.height>J)&&(ue=J/Math.max(ce.width,ce.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let fe=Math.floor(ue*ce.width),ve=Math.floor(ue*ce.height);d===void 0&&(d=p(fe,ve));let ie=E?p(fe,ve):d;return ie.width=fe,ie.height=ve,ie.getContext("2d").drawImage(D,0,0,fe,ve),Ge("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+fe+"x"+ve+")."),ie}else return"data"in D&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,E,J,ue,ce,fe=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;ue&&(ve=e.get("EXT_texture_norm16"),ve||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===n.RED&&(J===n.FLOAT&&(ie=n.R32F),J===n.HALF_FLOAT&&(ie=n.R16F),J===n.UNSIGNED_BYTE&&(ie=n.R8),J===n.UNSIGNED_SHORT&&ve&&(ie=ve.R16_EXT),J===n.SHORT&&ve&&(ie=ve.R16_SNORM_EXT)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.R8UI),J===n.UNSIGNED_SHORT&&(ie=n.R16UI),J===n.UNSIGNED_INT&&(ie=n.R32UI),J===n.BYTE&&(ie=n.R8I),J===n.SHORT&&(ie=n.R16I),J===n.INT&&(ie=n.R32I)),E===n.RG&&(J===n.FLOAT&&(ie=n.RG32F),J===n.HALF_FLOAT&&(ie=n.RG16F),J===n.UNSIGNED_BYTE&&(ie=n.RG8),J===n.UNSIGNED_SHORT&&ve&&(ie=ve.RG16_EXT),J===n.SHORT&&ve&&(ie=ve.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RG8UI),J===n.UNSIGNED_SHORT&&(ie=n.RG16UI),J===n.UNSIGNED_INT&&(ie=n.RG32UI),J===n.BYTE&&(ie=n.RG8I),J===n.SHORT&&(ie=n.RG16I),J===n.INT&&(ie=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),J===n.UNSIGNED_INT&&(ie=n.RGB32UI),J===n.BYTE&&(ie=n.RGB8I),J===n.SHORT&&(ie=n.RGB16I),J===n.INT&&(ie=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),J===n.UNSIGNED_INT&&(ie=n.RGBA32UI),J===n.BYTE&&(ie=n.RGBA8I),J===n.SHORT&&(ie=n.RGBA16I),J===n.INT&&(ie=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_SHORT&&ve&&(ie=ve.RGB16_EXT),J===n.SHORT&&ve&&(ie=ve.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),E===n.RGBA){let ae=fe?Vr:ct.getTransfer(ce);J===n.FLOAT&&(ie=n.RGBA32F),J===n.HALF_FLOAT&&(ie=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ie=ae===mt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&ve&&(ie=ve.RGBA16_EXT),J===n.SHORT&&ve&&(ie=ve.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(D,E){let J;return D?E===null||E===Qn||E===Li?J=n.DEPTH24_STENCIL8:E===Mn?J=n.DEPTH32F_STENCIL8:E===gr&&(J=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qn||E===Li?J=n.DEPTH_COMPONENT24:E===Mn?J=n.DEPTH_COMPONENT32F:E===gr&&(J=n.DEPTH_COMPONENT16),J}function S(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Gt&&D.minFilter!==Vt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function C(D){let E=new WeakRef(D);i.get(D).__ref=E,m.add(E),x.register(D,E,E)}function R(D){let E=i.get(D).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function I(D){U(D.target)}function F(D){A(D.target)}function U(D){D.removeEventListener("dispose",I),R(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function A(D){D.removeEventListener("dispose",F),R(D),te(D)}function N(){for(let D of m){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?A(E):U(E))}m.clear(),u.clear()}function B(D){let E=i.get(D);if(E.__webglInit===void 0)return;let J=D.source,ue=f.get(J);if(ue){let ce=ue[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(D),Object.keys(ue).length===0&&f.delete(J)}i.remove(D)}function z(D){let E=i.get(D);n.deleteTexture(E.__webglTexture);let J=D.source,ue=f.get(J);delete ue[E.__cacheKey],a.memory.textures--}function te(D){let E=i.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&U(J),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let fe=0;fe<E.__webglFramebuffer[ce].length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[ce][fe]);else n.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[ce]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ue=D.textures;for(let ce=0,fe=ue.length;ce<fe;ce++){let ve=i.get(ue[ce]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(ue[ce])}i.remove(D)}let L=0;function k(){L=0}function q(){return L}function Y(D){L=D}function W(){let D=L;return D>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function O(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function X(D,E){let J=i.get(D);if(D.isVideoTexture&&bt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let ue=D.image;if(ue===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{me(J,D,E);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function Z(D,E){let J=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){me(J,D,E);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function j(D,E){let J=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){me(J,D,E);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function ee(D,E){let J=i.get(D);if(D.version>0&&J.__version!==D.version){Ie(J,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}let he={[En]:n.REPEAT,[vn]:n.CLAMP_TO_EDGE,[Xo]:n.MIRRORED_REPEAT},Pe={[Gt]:n.NEAREST,[vf]:n.NEAREST_MIPMAP_NEAREST,[Ra]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},Ee={[bf]:n.NEVER,[Vh]:n.ALWAYS,[Ef]:n.LESS,[Hh]:n.LEQUAL,[wf]:n.EQUAL,[kh]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function De(D,E){if(E.type===Mn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Vt||E.magFilter===wl||E.magFilter===Ra||E.magFilter===hi||E.minFilter===Vt||E.minFilter===wl||E.minFilter===Ra||E.minFilter===hi)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,he[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,he[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,he[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Pe[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Pe[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==Ra&&E.minFilter!==hi||E.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function He(D,E){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I),C(E));let ue=E.source,ce=f.get(ue);ce===void 0&&(ce={},f.set(ue,ce));let fe=O(E);if(fe!==D.__cacheKey){ce[fe]===void 0&&(ce[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ce[fe].usedTimes++;let ve=ce[D.__cacheKey];ve!==void 0&&(ce[D.__cacheKey].usedTimes--,ve.usedTimes===0&&z(E)),D.__cacheKey=fe,D.__webglTexture=ce[fe].texture}return J}function re(D,E,J){return Math.floor(Math.floor(D/J)/E)}function _e(D,E,J,ue){let fe=D.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,ue,E.data);else{fe.sort((H,oe)=>H.start-oe.start);let ve=0;for(let H=1;H<fe.length;H++){let oe=fe[ve],se=fe[H],Se=oe.start+oe.count,ge=re(se.start,E.width,4),ye=re(oe.start,E.width,4);se.start<=Se+1&&ge===ye&&re(se.start+se.count-1,E.width,4)===ge?oe.count=Math.max(oe.count,se.start+se.count-oe.start):(++ve,fe[ve]=se)}fe.length=ve+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let H=0,oe=fe.length;H<oe;H++){let se=fe[H],Se=Math.floor(se.start/4),ge=Math.ceil(se.count/4),ye=Se%E.width,Ve=Math.floor(Se/E.width),st=ge,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,ye,Ve,st,de,J,ue,E.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function me(D,E,J){let ue=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ue=n.TEXTURE_3D);let ce=He(D,E),fe=E.source;t.bindTexture(ue,D.__webglTexture,n.TEXTURE0+J);let ve=i.get(fe);if(fe.version!==ve.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let de=ct.getPrimaries(ct.workingColorSpace),We=E.colorSpace===Ni?null:ct.getPrimaries(E.colorSpace),tt=E.colorSpace===Ni||de===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ae=_(E.image,!1,s.maxTextureSize);ae=ke(E,ae);let pe=r.convert(E.format,E.colorSpace),H=r.convert(E.type),oe=b(E.internalFormat,pe,H,E.normalized,E.colorSpace,E.isVideoTexture);De(ue,E);let se,Se=E.mipmaps,ge=E.isVideoTexture!==!0,ye=ve.__version===void 0||ce===!0,Ve=fe.dataReady,st=S(E,ae);if(E.isDepthTexture)oe=v(E.format===ei,E.type),ye&&(ge?t.texStorage2D(n.TEXTURE_2D,1,oe,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,oe,ae.width,ae.height,0,pe,H,null));else if(E.isDataTexture)if(Se.length>0){ge&&ye&&t.texStorage2D(n.TEXTURE_2D,st,oe,Se[0].width,Se[0].height);for(let de=0,We=Se.length;de<We;de++)se=Se[de],ge?Ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,pe,H,se.data):t.texImage2D(n.TEXTURE_2D,de,oe,se.width,se.height,0,pe,H,se.data);E.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(n.TEXTURE_2D,st,oe,ae.width,ae.height),Ve&&_e(E,ae,pe,H)):t.texImage2D(n.TEXTURE_2D,0,oe,ae.width,ae.height,0,pe,H,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,oe,Se[0].width,Se[0].height,ae.depth);for(let de=0,We=Se.length;de<We;de++)if(se=Se[de],E.format!==In)if(pe!==null)if(ge){if(Ve)if(E.layerUpdates.size>0){let tt=Kh(se.width,se.height,E.format,E.type);for(let Te of E.layerUpdates){let St=se.data.subarray(Te*tt/se.data.BYTES_PER_ELEMENT,(Te+1)*tt/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Te,se.width,se.height,1,pe,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,ae.depth,pe,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,oe,se.width,se.height,ae.depth,0,se.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,ae.depth,pe,H,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,oe,se.width,se.height,ae.depth,0,pe,H,se.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&ye&&t.texStorage2D(n.TEXTURE_2D,st,oe,Se[0].width,Se[0].height);for(let de=0,We=Se.length;de<We;de++)se=Se[de],E.format!==In?pe!==null?ge?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,pe,se.data):t.compressedTexImage2D(n.TEXTURE_2D,de,oe,se.width,se.height,0,se.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,pe,H,se.data):t.texImage2D(n.TEXTURE_2D,de,oe,se.width,se.height,0,pe,H,se.data)}else if(E.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,oe,ae.width,ae.height,ae.depth),Ve)if(E.layerUpdates.size>0){let de=Kh(ae.width,ae.height,E.format,E.type);for(let We of E.layerUpdates){let tt=ae.data.subarray(We*de/ae.data.BYTES_PER_ELEMENT,(We+1)*de/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,ae.width,ae.height,1,pe,H,tt)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,pe,H,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,pe,H,ae.data);else if(E.isData3DTexture)ge?(ye&&t.texStorage3D(n.TEXTURE_3D,st,oe,ae.width,ae.height,ae.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,pe,H,ae.data)):t.texImage3D(n.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,pe,H,ae.data);else if(E.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(n.TEXTURE_2D,st,oe,ae.width,ae.height);else{let de=ae.width,We=ae.height;for(let tt=0;tt<st;tt++)t.texImage2D(n.TEXTURE_2D,tt,oe,de,We,0,pe,H,null),de>>=1,We>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ae.parentNode!==de){de.appendChild(ae),u.add(E),de.onpaint=We=>{let tt=We.changedElements;for(let Te of u)tt.includes(Te.image)&&(Te.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{let tt=n.RGBA,Te=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,Te,St,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ge&&ye){let de=Xe(Se[0]);t.texStorage2D(n.TEXTURE_2D,st,oe,de.width,de.height)}for(let de=0,We=Se.length;de<We;de++)se=Se[de],ge?Ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,pe,H,se):t.texImage2D(n.TEXTURE_2D,de,oe,pe,H,se);E.generateMipmaps=!1}else if(ge){if(ye){let de=Xe(ae);t.texStorage2D(n.TEXTURE_2D,st,oe,de.width,de.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,H,ae)}else t.texImage2D(n.TEXTURE_2D,0,oe,pe,H,ae);M(E)&&E.mipmapsAutoUpdate===!0&&y(ue),ve.__version=fe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ie(D,E,J){if(E.image.length!==6)return;let ue=He(D,E),ce=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+J);let fe=i.get(ce);if(ce.version!==fe.__version||ue===!0){t.activeTexture(n.TEXTURE0+J);let ve=ct.getPrimaries(ct.workingColorSpace),ie=E.colorSpace===Ni?null:ct.getPrimaries(E.colorSpace),ae=E.colorSpace===Ni||ve===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let pe=E.isCompressedTexture||E.image[0].isCompressedTexture,H=E.image[0]&&E.image[0].isDataTexture,oe=[];for(let Te=0;Te<6;Te++)!pe&&!H?oe[Te]=_(E.image[Te],!0,s.maxCubemapSize):oe[Te]=H?E.image[Te].image:E.image[Te],oe[Te]=ke(E,oe[Te]);let se=oe[0],Se=r.convert(E.format,E.colorSpace),ge=r.convert(E.type),ye=b(E.internalFormat,Se,ge,E.normalized,E.colorSpace),Ve=E.isVideoTexture!==!0,st=fe.__version===void 0||ue===!0,de=ce.dataReady,We=S(E,se);De(n.TEXTURE_CUBE_MAP,E);let tt;if(E.isDepthTexture){if(ye=v(E.format===ei,E.type),st)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,se.width,se.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,se.width,se.height,0,Se,ge,null)}else if(pe){Ve&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ye,se.width,se.height);for(let Te=0;Te<6;Te++){tt=oe[Te].mipmaps;for(let St=0;St<tt.length;St++){let nn=tt[St];E.format!==In?Se!==null?Ve?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St,0,0,nn.width,nn.height,Se,nn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St,ye,nn.width,nn.height,0,nn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St,0,0,nn.width,nn.height,Se,ge,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St,ye,nn.width,nn.height,0,Se,ge,nn.data)}}}else{if(tt=E.mipmaps,Ve&&st){tt.length>0&&We++;let Te=Xe(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ye,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(H){Ve?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,oe[Te].width,oe[Te].height,Se,ge,oe[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,oe[Te].width,oe[Te].height,0,Se,ge,oe[Te].data);for(let St=0;St<tt.length;St++){let Hi=tt[St].image[Te].image;Ve?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St+1,0,0,Hi.width,Hi.height,Se,ge,Hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St+1,ye,Hi.width,Hi.height,0,Se,ge,Hi.data)}}else{Ve?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Se,ge,oe[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,Se,ge,oe[Te]);for(let St=0;St<tt.length;St++){let nn=tt[St];Ve?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St+1,0,0,Se,ge,nn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,St+1,ye,Se,ge,nn.image[Te])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),fe.__version=ce.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Me(D,E,J,ue,ce,fe){let ve=r.convert(J.format,J.colorSpace),ie=r.convert(J.type),ae=b(J.internalFormat,ve,ie,J.normalized,J.colorSpace),pe=i.get(E),H=i.get(J);if(H.__renderTarget=E,!pe.__hasExternalTextures){let oe=Math.max(1,E.width>>fe),se=Math.max(1,E.height>>fe);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,fe,ae,oe,se,E.depth,0,ve,ie,null):t.texImage2D(ce,fe,ae,oe,se,0,ve,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ce,H.__webglTexture,0,gt(E)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ce,H.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(D,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let ue=E.depthTexture,ce=ue&&ue.isDepthTexture?ue.type:null,fe=v(E.stencilBuffer,ce),ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),fe,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),fe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,fe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,D)}else{let ue=E.textures;for(let ce=0;ce<ue.length;ce++){let fe=ue[ce],ve=r.convert(fe.format,fe.colorSpace),ie=r.convert(fe.type),ae=b(fe.internalFormat,ve,ie,fe.normalized,fe.colorSpace);xe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),ae,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(D,E,J){let ue=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(E.depthTexture);ce.__renderTarget=E;let fe=ue?E.depthTexture.image[0]:E.depthTexture.image;(!ce.__webglTexture||fe.width!==E.width||fe.height!==E.height)&&(fe.width=E.width,fe.height=E.height,E.depthTexture.needsUpdate=!0),ue?ee(E.depthTexture,0):X(E.depthTexture,0);let ve=ce.__webglTexture,ie=gt(E),ae=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,pe=E.depthTexture.format===ei?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ci)xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ae,ve,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ae,ve,0);else if(E.depthTexture.format===ei)xe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ae,ve,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ae,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(D){let E=i.get(D),J=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ue=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ue){let ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ue.removeEventListener("dispose",ce)};ue.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=ue}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)Fe(E.__webglFramebuffer[ue],D,ue);else D.texture.mipmaps.length>0?Fe(E.__webglFramebuffer[0],D,0):Fe(E.__webglFramebuffer,D,0);else if(J){E.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ue]),E.__webglDepthbuffer[ue]===void 0)E.__webglDepthbuffer[ue]=n.createRenderbuffer(),$e(E.__webglDepthbuffer[ue],D,!1);else{let ce=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,fe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),$e(E.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(D,E,J){let ue=i.get(D);E!==void 0&&Me(ue.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&et(D)}function ht(D){let E=D.texture,J=i.get(D),ue=i.get(E);D.addEventListener("dispose",F),C(D);let ce=D.textures,fe=D.isWebGLCubeRenderTarget===!0,ve=ce.length>1;if(ve||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=E.version,a.memory.textures++),fe){J.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){J.__webglFramebuffer[ie]=[];for(let ae=0;ae<E.mipmaps.length;ae++)J.__webglFramebuffer[ie][ae]=n.createFramebuffer()}else J.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)J.__webglFramebuffer[ie]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ie=0,ae=ce.length;ie<ae;ie++){let pe=i.get(ce[ie]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&xe(D)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let ae=ce[ie];J.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ie]);let pe=r.convert(ae.format,ae.colorSpace),H=r.convert(ae.type),oe=b(ae.internalFormat,pe,H,ae.normalized,ae.colorSpace,D.isXRRenderTarget===!0),se=gt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,oe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,J.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),De(n.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Me(J.__webglFramebuffer[ie][ae],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else Me(J.__webglFramebuffer[ie],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ie=0,ae=ce.length;ie<ae;ie++){let pe=ce[ie],H=i.get(pe),oe=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,H.__webglTexture),De(oe,pe),Me(J.__webglFramebuffer,D,pe,n.COLOR_ATTACHMENT0+ie,oe,0),M(pe)&&y(oe)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),De(ie,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Me(J.__webglFramebuffer[ae],D,E,n.COLOR_ATTACHMENT0,ie,ae);else Me(J.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,ie,0);M(E)?y(ie):E.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&et(D)}function G(D){let E=D.textures;for(let J=0,ue=E.length;J<ue;J++){let ce=E[J];if(M(ce)&&ce.mipmapsAutoUpdate===!0){let fe=w(D),ve=i.get(ce).__webglTexture;t.bindTexture(fe,ve),y(fe),t.unbindTexture()}}}let Dt=[];function Qe(D){if(D.samples>0){if(xe(D)===!1){let E=D.textures,J=D.width,ue=D.height,ce=n.COLOR_BUFFER_BIT,fe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(D),ie=E.length>1;if(ie)for(let pe=0;pe<E.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let H=i.get(E[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,J,ue,0,0,J,ue,ce,n.NEAREST),l===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+pe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Dt.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let pe=0;pe<E.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let H=i.get(E[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(D){return Math.min(s.maxSamples,D.samples)}function xe(D){let E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function bt(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ke(D,E){let J=D.colorSpace,ue=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==vs&&J!==Ni&&(ct.getTransfer(J)===mt?(ue!==In||ce!==pn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",J)),E}function Xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=Y,this.setTexture2D=X,this.setTexture2DArray=Z,this.setTexture3D=j,this.setTextureCube=ee,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xe,this.dispose=N}function iM(n,e){function t(i,s=Ni){let r,a=ct.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===Rt)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===zh)return n.RGB;if(i===In)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===ei)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===rs)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Ca||i===Pa||i===Ia||i===Da)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Nl||i===Ul||i===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===zl||i===Hl||i===kl||i===La||i===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===Bl)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hl)return r.COMPRESSED_R11_EAC;if(i===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===La)return r.COMPRESSED_RG11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===jl||i===Jl||i===Kl||i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===oc||i===Na||i===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Li?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rM=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:sM,fragmentShader:rM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new At(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Zn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new du,p={},_=t.getContextAttributes(),M=null,y=null,w=[],b=[],v=new le,S=null,C=null,R=new xn;R.viewport=new Nt;let I=new xn;I.viewport=new Nt;let F=[R,I],U=new yl,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=w[O];return X===void 0&&(X=new sr,w[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=w[O];return X===void 0&&(X=new sr,w[O]=X),X.getGripSpace()},this.getHand=function(O){let X=w[O];return X===void 0&&(X=new sr,w[O]=X),X.getHandSpace()};function B(O){let X=b.indexOf(O.inputSource);if(X===-1)return;let Z=w[X];Z!==void 0&&(Z.update(O.inputSource,O.frame,c||a),Z.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",te);for(let O=0;O<w.length;O++){let X=b[O];X!==null&&(b[O]=null,w[O].disconnect(X))}A=null,N=null,g.reset();for(let O in p)delete p[O];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){let O=C.camera;O.fov=C.fov,O.zoom=C.zoom,O.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,j=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?ei:Ci,j=_.stencil?Li:Qn);let he={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ut(d.textureWidth,d.textureHeight,{format:In,type:pn,depthTexture:new Kn(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ut(f.framebufferWidth,f.framebufferHeight,{format:In,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(O){for(let X=0;X<O.removed.length;X++){let Z=O.removed[X],j=b.indexOf(Z);j>=0&&(b[j]=null,w[j].disconnect(Z))}for(let X=0;X<O.added.length;X++){let Z=O.added[X],j=b.indexOf(Z);if(j===-1){for(let he=0;he<w.length;he++)if(he>=b.length){b.push(Z),j=he;break}else if(b[he]===null){b[he]=Z,j=he;break}if(j===-1)break}let ee=w[j];ee&&ee.connect(Z)}}function L(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,Z=O.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),U.near=I.near=R.near=X,U.far=I.far=R.far=Z,(A!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),A=U.near,N=U.far),U.layers.mask=O.layers.mask|6,R.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let j=O.parent,ee=U.cameras;L(U,j);for(let he=0;he<ee.length;he++)L(ee[he],j);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&O.isPerspectiveCamera&&(C={camera:O,fov:O.fov,zoom:O.zoom}),k(O,U,j)};function k(O,X,Z){Z===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(Z.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=tr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(O){return p[O]};let q=null;function Y(O,X){if(h=X.getViewerPose(c||a),m=X,h!==null){let Z=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let j=!1;Z.length!==U.cameras.length&&(U.cameras.length=0,j=!0);for(let Ee=0;Ee<Z.length;Ee++){let De=Z[Ee],He=null;if(f!==null)He=f.getViewport(De);else{let _e=u.getViewSubImage(d,De);He=_e.viewport,Ee===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let re=F[Ee];re===void 0&&(re=new xn,re.layers.enable(Ee),re.viewport=new Nt,F[Ee]=re),re.matrix.fromArray(De.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(De.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(He.x,He.y,He.width,He.height),Ee===0&&(U.matrix.copy(re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),j===!0&&U.cameras.push(re)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ee=u.getDepthInformation(Z[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,s.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Ee=0;Ee<Z.length;Ee++){let De=Z[Ee].camera;if(De){let He=p[De];He||(He=new Jr,p[De]=He);let re=u.getCameraImage(De);He.sourceTexture=re}}}}for(let Z=0;Z<w.length;Z++){let j=b[Z],ee=w[Z];j!==null&&ee!==void 0&&ee.update(j,X,c||a)}q&&q(O,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),m=null}let W=new cp;W.setAnimationLoop(Y),this.setAnimationLoop=function(O){q=O},this.dispose=function(){}}},aM=new Ke,vp=new je;vp.set(-1,0,0,0,1,0,0,0,1);function oM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$h(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lM(n,e,t,i){let s={},r={};function a(_,M){let y=M.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let w=M.program;i.updateUBOMapping(_,w);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=n.createBuffer(),y=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let S=y[b];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],b,C,w);else h(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,y,w){if(d(_,M,y,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let R=v[C],I=x(R,!0);u(R,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,w){let b=_.value,v=M+"_"+y;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],C=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(C=!0);return C}return f(b,w,v)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let w=M[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,w=16;for(let v=0,S=M.length;v<S;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,I=C.length;R<I;R++){let F=C[R],U=Array.isArray(F.value)?F.value:[F.value],A=Array.isArray(M[v])||Array.isArray(F.value),N=y;for(let z=0,te=U.length;z<te;z++){let L=U[z],k=x(L,A),q=y%w,Y=q%k.boundary,W=q+Y;y+=Y,W!==0&&w-W<k.storage&&(y+=w-W),z===0&&(N=y),y+=k.storage}let B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((y-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var cM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function hM(){return di===null&&(di=new jn(cM,16,16,rs,Rt),di.name="DFG_LUT",di.minFilter=Vt,di.magFilter=Vt,di.wrapS=vn,di.wrapT=vn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var uc=class{constructor(e={}){let{canvas:t=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,g=new Set([Dl,Il,Pl]),p=new Set([pn,Qn,gr,Li,Al,Rl]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,v=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,F=null,U=null,A=null,N=null;this._outputColorSpace=qt;let B=0,z=0,te=null,L=-1,k=null,q=new Nt,Y=new Nt,W=null,O=new Oe(0),X=0,Z=t.width,j=t.height,ee=1,he=null,Pe=null,Ee=new Nt(0,0,Z,j),De=new Nt(0,0,Z,j),He=!1,re=new $i,_e=new jo,me=!1,Ie=!1,Me=new Ke,$e=new P,Fe=new Nt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ht(){return te===null?ee:1}let G=i;function Dt(T,V){return t.getContext(T,V)}let Qe,gt,xe,bt,ke,Xe,D,E,J,ue,ce,fe,ve,ie,ae,pe,H,oe,se,Se,ge,ye,Ve;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Te,!1),G===null){let V="webgl2";if(G=Dt(V,T),G===null)throw Dt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ze("WebGLRenderer: "+T.message),T}function st(){Qe=new Mv(G),Qe.init(),ge=new iM(G,Qe),gt=new hv(G,Qe,e,ge),xe=new tM(G,Qe),gt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),U=G.createFramebuffer(),A=G.createFramebuffer(),N=G.createFramebuffer(),bt=new Ev(G),ke=new ky,Xe=new nM(G,Qe,xe,ke,gt,ge,bt),D=new yv(R),E=new Tg(G),ye=new lv(G,E),J=new Sv(G,E,bt,ye),ue=new Tv(G,J,E,ye,bt),oe=new wv(G,gt,Xe),ae=new uv(ke),ce=new Hy(R,D,Qe,gt,ye,ae),fe=new oM(R,ke),ve=new Gy,ie=new $y(Qe),H=new ov(R,D,xe,ue,m,l),pe=new eM(R,ue,gt),Ve=new lM(G,bt,gt,xe),se=new cv(G,Qe,bt),Se=new bv(G,Qe,bt),bt.programs=ce.programs,R.capabilities=gt,R.extensions=Qe,R.properties=ke,R.renderLists=ve,R.shadowMap=pe,R.state=xe,R.info=bt}x!==pn&&(C=new Rv(x,t.width,t.height,o,s,r));let de=new fu(R,G);this.xr=de,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(Z,j,!1))},this.getSize=function(T){return T.set(Z,j)},this.setSize=function(T,V,ne=!0){if(de.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,j=V,t.width=Math.floor(T*ee),t.height=Math.floor(V*ee),ne===!0&&(t.style.width=T+"px",t.style.height=V+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Z*ee,j*ee).floor()},this.setDrawingBufferSize=function(T,V,ne){Z=T,j=V,ee=ne,t.width=Math.floor(T*ne),t.height=Math.floor(V*ne),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(x===pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(q)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,V,ne,K){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,V,ne,K),xe.viewport(q.copy(Ee).multiplyScalar(ht()).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,V,ne,K){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,V,ne,K),xe.scissor(Y.copy(De).multiplyScalar(ht()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(T){xe.setScissorTest(He=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,ne=!0){let K=0;if(T){let Q=!1;if(te!==null){let we=te.texture.format;Q=g.has(we)}if(Q){let we=te.texture.type,Le=p.has(we),be=H.getClearColor(),Re=H.getClearAlpha(),Be=be.r,Je=be.g,ut=be.b;Le?(_[0]=Be,_[1]=Je,_[2]=ut,_[3]=Re,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=Be,M[1]=Je,M[2]=ut,M[3]=Re,G.clearBufferiv(G.COLOR,0,M))}else K|=G.COLOR_BUFFER_BIT}V&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),H.dispose(),ve.dispose(),ie.dispose(),Xe.dispose(),ke.dispose(),D.dispose(),ue.dispose(),J.dispose(),ye.dispose(),Ve.dispose(),ce.dispose(),de.dispose(),de.removeEventListener("sessionstart",rd),de.removeEventListener("sessionend",ad),ds.stop()};function We(T){T.preventDefault(),Wh("WebGLRenderer: Context Lost."),I=!0}function tt(){Wh("WebGLRenderer: Context Restored."),I=!1;let T=bt.autoReset,V=pe.enabled,ne=pe.autoUpdate,K=pe.needsUpdate,Q=pe.type;st(),bt.autoReset=T,pe.enabled=V,pe.autoUpdate=ne,pe.needsUpdate=K,pe.type=Q}function Te(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let V=T.target;V.removeEventListener("dispose",St),nn(V)}function nn(T){Hi(T),ke.remove(T)}function Hi(T){let V=ke.get(T).programs;V!==void 0&&(V.forEach(function(ne){ce.releaseProgram(ne)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,ne,K,Q,we){V===null&&(V=et);let Le=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,be=Xm(T,V,ne,K,Q);xe.setMaterial(K,Le);let Re=ne.index,Be=1;if(K.wireframe===!0){if(Re=J.getWireframeAttribute(ne),Re===void 0)return;Be=2}let Je=ne.drawRange,ut=ne.attributes.position,Ne=Je.start*Be,dt=(Je.start+Je.count)*Be;we!==null&&(Ne=Math.max(Ne,we.start*Be),dt=Math.min(dt,(we.start+we.count)*Be)),Re!==null?(Ne=Math.max(Ne,0),dt=Math.min(dt,Re.count)):ut!=null&&(Ne=Math.max(Ne,0),dt=Math.min(dt,ut.count));let Wt=dt-Ne;if(Wt<0||Wt===1/0)return;ye.setup(Q,K,be,ne,Re);let wt,Et=se;if(Re!==null&&(wt=E.get(Re),Et=Se,Et.setIndex(wt)),Q.isMesh)K.wireframe===!0?(xe.setLineWidth(K.wireframeLinewidth*ht()),Et.setMode(G.LINES)):Et.setMode(G.TRIANGLES);else if(Q.isLine){let hn=K.linewidth;hn===void 0&&(hn=1),xe.setLineWidth(hn*ht()),Q.isLineSegments?Et.setMode(G.LINES):Q.isLineLoop?Et.setMode(G.LINE_LOOP):Et.setMode(G.LINE_STRIP)}else Q.isPoints?Et.setMode(G.POINTS):Q.isSprite&&Et.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let hn=Q._multiDrawStarts,Ue=Q._multiDrawCounts,_n=Q._multiDrawCount,_t=Re?E.get(Re).bytesPerElement:1,fs=ke.get(K).currentProgram.getUniforms();for(let un=0;un<_n;un++)fs.setValue(G,"_gl_DrawID",un),Et.render(hn[un]/_t,Ue[un])}else if(Q.isInstancedMesh)Et.renderInstances(Ne,Wt,Q.count);else if(ne.isInstancedBufferGeometry){let hn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,hn);Et.renderInstances(Ne,Wt,Ue)}else Et.render(Ne,Wt)};function sd(T,V,ne,K){F!==null&&T.isNodeMaterial&&F.setObject(K,T),me===!0&&ae.setState(T,ne,!1),T.transparent===!0&&T.side===Zt&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Rr(T,V,K),T.side=is,T.needsUpdate=!0,Rr(T,V,K),T.side=Zt):Rr(T,V,K)}this.compile=function(T,V,ne=null){ne===null&&(ne=T),F!==null&&F.renderStart(T,V,ne),b=ie.get(ne),b.init(V),S.push(b),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),T!==ne&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ie=this.localClippingEnabled,me=ae.init(this.clippingPlanes,Ie),me===!0&&ae.setGlobalState(this.clippingPlanes,V),F!==null&&pe.render(b.state.shadowsArray,ne,V);let K=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let we=Q.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){let be=we[Le];sd(be,ne,V,Q),K.add(be)}else sd(we,ne,V,Q),K.add(we)}),b=S.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(T,V,ne=null){let K=this.compile(T,V,ne);return new Promise(Q=>{function we(){if(K.forEach(function(Le){let Re=ke.get(Le).currentProgram;(Re===void 0||Re.isReady())&&K.delete(Le)}),K.size===0){Q(T);return}setTimeout(we,10)}Qe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Hc=null;function Gm(T){Hc&&Hc(T)}function rd(){ds.stop()}function ad(){ds.start()}let ds=new cp;ds.setAnimationLoop(Gm),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(T){Hc=T,de.setAnimationLoop(T),T===null?ds.stop():ds.start()},de.addEventListener("sessionstart",rd),de.addEventListener("sessionend",ad),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(T,V);let ne=de.enabled===!0&&de.isPresenting===!0,K=C!==null&&(te===null||ne)&&C.begin(R,te);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,V,te),b=ie.get(T,S.length),b.init(V),b.state.textureUnits=Xe.getTextureUnits(),S.push(b),Me.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?_e.setFromArrayCamera(V):re.setFromProjectionMatrix(Me,Fn,V.reversedDepth),Ie=this.localClippingEnabled,me=ae.init(this.clippingPlanes,Ie),w=ve.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&kc(Le,V,-1/0,R.sortObjects)}kc(T,V,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(he,Pe),it=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,it&&H.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),me===!0&&ae.beginShadows();let Q=b.state.shadowsArray;if(pe.render(Q,T,V),me===!0&&ae.endShadows(),(K&&C.hasRenderPass())===!1){let Le=w.opaque,be=w.transmissive;if(b.setupLights(),V.isArrayCamera){let Re=V.cameras;if(be.length>0)for(let Be=0,Je=Re.length;Be<Je;Be++){let ut=Re[Be];ld(Le,be,T,ut)}it&&H.render(T);for(let Be=0,Je=Re.length;Be<Je;Be++){let ut=Re[Be];od(w,T,ut,ut.viewport)}}else be.length>0&&ld(Le,be,T,V),it&&H.render(T),od(w,T,V)}te!==null&&z===0&&(Xe.updateMultisampleRenderTarget(te),Xe.updateRenderTargetMipmap(te)),K&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,V),ye.resetDefaultState(),L=-1,k=null,S.pop(),S.length>0?(b=S[S.length-1],Xe.setTextureUnits(b.state.textureUnits),me===!0&&ae.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function kc(T,V,ne,K){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Le=V.isArrayCamera?_e:re;if(!T.frustumCulled||T.intersectsFrustum(Le)){K&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let be=ue.update(T),Re=T.material;Re.visible&&w.push(T,be,Re,ne,Fe.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=V.isArrayCamera?_e:re;if(!T.frustumCulled||T.intersectsFrustum(Le)){let be=ue.update(T),Re=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fe.copy(be.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(Re)){let Be=be.groups;for(let Je=0,ut=Be.length;Je<ut;Je++){let Ne=Be[Je],dt=Re[Ne.materialIndex];dt&&dt.visible&&w.push(T,be,dt,ne,Fe.z,Ne,V)}}else Re.visible&&w.push(T,be,Re,ne,Fe.z,null,V)}}}let we=T.children;for(let Le=0,be=we.length;Le<be;Le++)kc(we[Le],V,ne,K)}function od(T,V,ne,K){let{opaque:Q,transmissive:we,transparent:Le}=T;b.setupLightsView(ne),me===!0&&ae.setGlobalState(R.clippingPlanes,ne),K&&xe.viewport(q.copy(K)),Q.length>0&&ro(Q,V,ne),we.length>0&&ro(we,V,ne),Le.length>0&&ro(Le,V,ne),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ld(T,V,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Ne=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Ut(1,1,{generateMipmaps:!0,type:Ne?Rt:pn,minFilter:hi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let we=b.state.transmissionRenderTarget[K.id],Le=K.viewport||q;we.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Re=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(O),X=R.getClearAlpha(),X<1&&R.setClearColor(16777215,.5),R.clear(),it&&H.render(ne);let Je=R.toneMapping;R.toneMapping=ci;let ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),me===!0&&ae.setGlobalState(R.clippingPlanes,K),ro(T,ne,K),Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let dt=0,Wt=V.length;dt<Wt;dt++){let wt=V[dt],{object:Et,geometry:hn,material:Ue,group:_n}=wt;if(Ue.side===Zt&&Et.layers.test(K.layers)){let _t=Ue.side;Ue.side=Kt,Ue.needsUpdate=!0,cd(Et,ne,K,hn,Ue,_n),Ue.side=_t,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we))}R.setRenderTarget(be,Re,Be),R.setClearColor(O,X),ut!==void 0&&(K.viewport=ut),R.toneMapping=Je}function ro(T,V,ne){let K=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,we=T.length;Q<we;Q++){let Le=T[Q],{object:be,geometry:Re,group:Be}=Le,Je=Le.material;Je.allowOverride===!0&&K!==null&&(Je=K),be.layers.test(ne.layers)&&cd(be,V,ne,Re,Je,Be)}}function cd(T,V,ne,K,Q,we){F!==null&&Q.isNodeMaterial&&F.setObject(T,Q),T.onBeforeRender(R,V,ne,K,Q,we),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(R,V,ne,K,T,we),Q.transparent===!0&&Q.side===Zt&&Q.forceSinglePass===!1?(Q.side=Kt,Q.needsUpdate=!0,R.renderBufferDirect(ne,V,K,Q,T,we),Q.side=is,Q.needsUpdate=!0,R.renderBufferDirect(ne,V,K,Q,T,we),Q.side=Zt):R.renderBufferDirect(ne,V,K,Q,T,we),T.onAfterRender(R,V,ne,K,Q,we)}function hd(T){let V=0;for(let ne of T)ne.texture!==null&&V++;return V}function Rr(T,V,ne){V.isScene!==!0&&(V=et);let K=ke.get(T),Q=b.state.lights,we=b.state.shadowsArray,Le=Q.state.version,be=ce.getParameters(T,Q.state,we,V,ne,b.state.lightProbeGridArray),Re=ce.getProgramCacheKey(be),Be=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=D.get(T.envMap||K.environment,Je),K.envMapRotation=K.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",St),Be=new Map,K.programs=Be,K.programVariants=new Map);let ut=Be.get(Re);if(ut!==void 0){if(K.currentProgram===ut&&K.lightsStateVersion===Le)return dd(T,be),ut}else be.uniforms=ce.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,ne,be),T.onBeforeCompile(be,R),ut=ce.acquireProgram(be,Re),Be.set(Re,ut),K.uniforms=be.uniforms;let Ne=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=ae.uniform),dd(T,be),K.needsLights=Ym(T),K.lightsStateVersion=Le,K.needsLights&&(Ne.ambientLightColor.value=Q.state.ambient,Ne.lightProbe.value=Q.state.probe,Ne.sunLights.value=Q.state.sun,Ne.sunLightShadows.value=Q.state.sunShadow,Ne.directionalLights.value=Q.state.directional,Ne.directionalLightShadows.value=Q.state.directionalShadow,Ne.spotLights.value=Q.state.spot,Ne.spotLightShadows.value=Q.state.spotShadow,Ne.rectAreaLights.value=Q.state.rectArea,Ne.ltc_1.value=Q.state.rectAreaLTC1,Ne.ltc_2.value=Q.state.rectAreaLTC2,Ne.pointLights.value=Q.state.point,Ne.pointLightShadows.value=Q.state.pointShadow,Ne.hemisphereLights.value=Q.state.hemi,Ne.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ne.sunShadowCascade.value=Q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Q.state.spotLightMatrix,Ne.spotLightMap.value=Q.state.spotLightMap,Ne.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=hd(b.state.lightProbeGridArray),K.currentProgram=ut,K.uniformsList=null,ut}function Wm(T,V,ne,K,Q){let we=ke.get(T),Le=we.currentProgram.id+","+K+","+Q,be=we.programVariants.get(Le);return be===void 0?(be=Rr(T,V,ne),we.programVariants.set(Le,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=K,we.toneMapping=Q),be}function ud(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function dd(T,V){let ne=ke.get(T);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function Xm(T,V,ne,K,Q){V.isScene!==!0&&(V=et),Xe.resetTextureUnits();let we=V.fog,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,be=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ct.workingColorSpace,Re=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Be=D.get(K.envMap||Le,Re),Je=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ut=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ne=!!ne.morphAttributes.position,dt=!!ne.morphAttributes.normal,Wt=!!ne.morphAttributes.color,wt=ci;K.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(wt=R.toneMapping);let Et=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,hn=Et!==void 0?Et.length:0,Ue=ke.get(K),_n=b.state.lights;if(me===!0&&(Ie===!0||T!==k)){let Bt=T===k&&K.id===L;ae.setState(K,T,Bt)}let _t=!1,fs=!1;K.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==_n.state.version||Q.isBatchedMesh&&Ue.batching===!1||!Q.isBatchedMesh&&Ue.batching===!0||Q.isBatchedMesh&&Ue.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ue.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ue.instancing===!1||!Q.isInstancedMesh&&Ue.instancing===!0||Q.isSkinnedMesh&&Ue.skinning===!1||!Q.isSkinnedMesh&&Ue.skinning===!0||Q.isInstancedMesh&&Ue.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ue.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ue.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ue.instancingMorph===!1&&Q.morphTexture!==null||Ue.envMap!==Be||K.fog===!0&&Ue.fog!==we||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ae.numPlanes||Ue.numIntersection!==ae.numIntersection)||Ue.vertexAlphas!==Je||Ue.vertexTangents!==ut||Ue.morphTargets!==Ne||Ue.morphNormals!==dt||Ue.morphColors!==Wt||Ue.morphTargetsCount!==hn||Ue.numLightProbeGrids!==hd(b.state.lightProbeGridArray)?_t=!0:(Ue.outputColorSpace!==be||Ue.toneMapping!==wt)&&(fs=!0):(_t=!0,Ue.__version=K.version);let un=Ue.currentProgram;(_t===!0||fs===!0)&&(un=fs===!0?Wm(K,V,Q,be,wt):Rr(K,V,Q),F&&K.isNodeMaterial&&F.onUpdateProgram(K,un,Ue));let ao=!1,ki=!1,ps=!1,pt=un.getUniforms(),on=Ue.uniforms;if(xe.useProgram(un.program)&&(ao=!0,ki=!0,ps=!0),K.id!==L&&(L=K.id,ki=!0),ao||k!==T){xe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pt.setValue(G,"projectionMatrix",T.projectionMatrix),pt.setValue(G,"viewMatrix",T.matrixWorldInverse);let sn=pt.map.cameraPosition;sn!==void 0&&sn.setValue(G,$e.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&pt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,ki=!0,ps=!0)}if(Ue.needsLights&&(_n.state.sunShadowMap.length>0&&pt.setValue(G,"sunShadowMap",_n.state.sunShadowMap,Xe),_n.state.directionalShadowMap.length>0&&pt.setValue(G,"directionalShadowMap",_n.state.directionalShadowMap,Xe),_n.state.spotShadowMap.length>0&&pt.setValue(G,"spotShadowMap",_n.state.spotShadowMap,Xe),_n.state.pointShadowMap.length>0&&pt.setValue(G,"pointShadowMap",_n.state.pointShadowMap,Xe)),Q.isSkinnedMesh){pt.setOptional(G,Q,"bindMatrix"),pt.setOptional(G,Q,"bindMatrixInverse");let Bt=Q.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),pt.setValue(G,"boneTexture",Bt.boneTexture,Xe))}Q.isBatchedMesh&&(pt.setOptional(G,Q,"batchingTexture"),pt.setValue(G,"batchingTexture",Q._matricesTexture,Xe),pt.setOptional(G,Q,"batchingIdTexture"),pt.setValue(G,"batchingIdTexture",Q._indirectTexture,Xe),pt.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&pt.setValue(G,"batchingColorTexture",Q._colorsTexture,Xe));let Wn=ne.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&oe.update(Q,ne,un),(ki||Ue.receiveShadow!==Q.receiveShadow)&&(Ue.receiveShadow=Q.receiveShadow,pt.setValue(G,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=hM()),ki){if(pt.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&qm(on,ps),we&&K.fog===!0&&fe.refreshFogUniforms(on,we),fe.refreshMaterialUniforms(on,K,ee,j,b.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Bt=y,sn=0;for(let vi of b.state.lightProbeGridArray)vi.texture!==null&&(Bt.textures[sn]=vi.texture,Bt.min[sn]=vi.boundingBox.min,Bt.max[sn]=vi.boundingBox.max,Bt.resolution[sn]=vi.resolution,sn++);for(let vi in Bt)Bt[vi].length=sn;on.probesSH.value=Bt.textures,on.probesMin.value=Bt.min,on.probesMax.value=Bt.max,on.probesResolution.value=Bt.resolution}_r.upload(G,ud(Ue),on,Xe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_r.upload(G,ud(Ue),on,Xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pt.setValue(G,"center",Q.center),pt.setValue(G,"modelViewMatrix",Q.modelViewMatrix),pt.setValue(G,"normalMatrix",Q.normalMatrix),pt.setValue(G,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Bt=K.uniformsGroups;for(let sn=0,vi=Bt.length;sn<vi;sn++){let pd=Bt[sn];Ve.update(pd,un),Ve.bind(pd,un)}}return un}function qm(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Ym(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(T,V,ne){let K=ke.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ke.get(T.texture).__webglTexture=V,ke.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let ne=ke.get(T);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,ne=0){te=T,B=V,z=ne;let K=null,Q=!1,we=!1;if(T){let be=ke.get(T);if(be.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),q.copy(T.viewport),Y.copy(T.scissor),W=T.scissorTest,xe.viewport(q),xe.scissor(Y),xe.setScissorTest(W),L=-1;return}else if(be.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(be.__hasExternalTextures)Xe.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&ke.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);let Be=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?K=Be[V][ne]:K=Be[V],Q=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?K=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?K=Be[ne]:K=Be,q.copy(T.viewport),Y.copy(T.scissor),W=T.scissorTest}else q.copy(Ee).multiplyScalar(ee).floor(),Y.copy(De).multiplyScalar(ee).floor(),W=He;if(ne!==0&&(K=U),xe.bindFramebuffer(G.FRAMEBUFFER,K)&&xe.drawBuffers(T,K),xe.viewport(q),xe.scissor(Y),xe.setScissorTest(W),Q){let be=ke.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,ne)}else if(we){let be=V;for(let Re=0;Re<T.textures.length;Re++){let Be=ke.get(T.textures[Re]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Re,Be.__webglTexture,ne,be)}}else if(T!==null&&ne!==0){let be=ke.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,ne)}L=-1};function fd(T){let V=ke.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=gt.textureFormatReadable(T.format),V.__typeReadable=gt.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,ne,K,Q,we,Le,be=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re){xe.bindFramebuffer(G.FRAMEBUFFER,Re);try{let Be=T.textures[be],Je=Be.format,ut=Be.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Ne=fd(Be);if(Ne.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-K&&ne>=0&&ne<=T.height-Q&&G.readPixels(V,ne,K,Q,ge.convert(Je),ge.convert(ut),we)}finally{let Be=te!==null?ke.get(te).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,V,ne,K,Q,we,Le,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re)if(V>=0&&V<=T.width-K&&ne>=0&&ne<=T.height-Q){xe.bindFramebuffer(G.FRAMEBUFFER,Re);let Be=T.textures[be],Je=Be.format,ut=Be.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Ne=fd(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(V,ne,K,Q,ge.convert(Je),ge.convert(ut),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Wt=te!==null?ke.get(te).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Wt);let wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await If(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(dt),G.deleteSync(wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,ne=0){let K=Math.pow(2,-ne),Q=Math.floor(T.image.width*K),we=Math.floor(T.image.height*K),Le=V!==null?V.x:0,be=V!==null?V.y:0;Xe.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,ne,0,0,Le,be,Q,we),xe.unbindTexture()},this.copyTextureToTexture=function(T,V,ne=null,K=null,Q=0,we=0){let Le,be,Re,Be,Je,ut,Ne,dt,Wt,wt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(ne!==null)Le=ne.max.x-ne.min.x,be=ne.max.y-ne.min.y,Re=ne.isBox3?ne.max.z-ne.min.z:1,Be=ne.min.x,Je=ne.min.y,ut=ne.isBox3?ne.min.z:0;else{let pt=Math.pow(2,-Q);Le=Math.floor(wt.width*pt),be=Math.floor(wt.height*pt),T.isDataArrayTexture?Re=wt.depth:T.isData3DTexture?Re=Math.floor(wt.depth*pt):Re=1,Be=0,Je=0,ut=0}K!==null?(Ne=K.x,dt=K.y,Wt=K.z):(Ne=0,dt=0,Wt=0);let Et=ge.convert(V.format),hn=ge.convert(V.type),Ue;V.isData3DTexture?(Xe.setTexture3D(V,0),Ue=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),Ue=G.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),Ue=G.TEXTURE_2D),xe.activeTexture(G.TEXTURE0),xe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),xe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xe.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let _n=xe.getParameter(G.UNPACK_ROW_LENGTH),_t=xe.getParameter(G.UNPACK_IMAGE_HEIGHT),fs=xe.getParameter(G.UNPACK_SKIP_PIXELS),un=xe.getParameter(G.UNPACK_SKIP_ROWS),ao=xe.getParameter(G.UNPACK_SKIP_IMAGES);xe.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,Be),xe.pixelStorei(G.UNPACK_SKIP_ROWS,Je),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,ut);let ki=T.isDataArrayTexture||T.isData3DTexture,ps=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let pt=ke.get(T),on=ke.get(V),Wn=ke.get(pt.__renderTarget),Bt=ke.get(on.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,Wn.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let sn=0;sn<Re;sn++)ki&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,Q,ut+sn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(V).__webglTexture,we,Wt+sn)),G.blitFramebuffer(Be,Je,Be+Le,Je+be,Ne,dt,Ne+Le,dt+be,G.DEPTH_BUFFER_BIT,G.NEAREST);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||ke.has(T)){let pt=ke.get(T),on=ke.get(V);xe.bindFramebuffer(G.READ_FRAMEBUFFER,A),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let Wn=0;Wn<Re;Wn++)ki?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pt.__webglTexture,Q,ut+Wn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pt.__webglTexture,Q),ps?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,on.__webglTexture,we,Wt+Wn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,on.__webglTexture,we),Q!==0?G.blitFramebuffer(Be,Je,Be+Le,Je+be,Ne,dt,Ne+Le,dt+be,G.COLOR_BUFFER_BIT,G.NEAREST):ps?G.copyTexSubImage3D(Ue,we,Ne,dt,Wt+Wn,Be,Je,Le,be):G.copyTexSubImage2D(Ue,we,Ne,dt,Be,Je,Le,be);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ps?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Ue,we,Ne,dt,Wt,Le,be,Re,Et,hn,wt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Ue,we,Ne,dt,Wt,Le,be,Re,Et,wt.data):G.texSubImage3D(Ue,we,Ne,dt,Wt,Le,be,Re,Et,hn,wt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Ne,dt,Le,be,Et,hn,wt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Ne,dt,wt.width,wt.height,Et,wt.data):G.texSubImage2D(G.TEXTURE_2D,we,Ne,dt,Le,be,Et,hn,wt);xe.pixelStorei(G.UNPACK_ROW_LENGTH,_n),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,fs),xe.pixelStorei(G.UNPACK_SKIP_ROWS,un),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,ao),we===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Ue),xe.unbindTexture()},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),xe.unbindTexture()},this.resetState=function(){B=0,z=0,te=null,xe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var yp={type:"change"},mu={type:"start"},Sp={type:"end"},mc=new Zi,Mp=new Rn,uM=Math.cos(70*ui.DEG2RAD),tn=new P,wn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pu=1e-6,gc=class extends xa{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Lt,this._lastTargetPosition=new P,this._quat=new Lt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ur,this._sphericalDelta=new ur,this._scale=1,this._panOffset=new P,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new P,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fM.bind(this),this._onPointerDown=dM.bind(this),this._onPointerUp=pM.bind(this),this._onContextMenu=MM.bind(this),this._onMouseWheel=_M.bind(this),this._onKeyDown=xM.bind(this),this._onTouchStart=vM.bind(this),this._onTouchMove=yM.bind(this),this._onMouseDown=mM.bind(this),this._onMouseMove=gM.bind(this),this._interceptControlDown=SM.bind(this),this._interceptControlUp=bM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yp),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=tn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<uM?this.object.lookAt(this.target):(Mp.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(Mp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pu||this._lastTargetPosition.distanceToSquared(this.target)>pu?(this.dispatchEvent(yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function dM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function fM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sp),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function mM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case ts.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case ts.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(mu)}function gM(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _M(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(mu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Sp))}function xM(n){this.enabled!==!1&&this._handleKeyDown(n)}function vM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(mu)}function yM(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function MM(n){this.enabled!==!1&&n.preventDefault()}function SM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yr=class n extends ze{constructor(){let e=n.SkyShader,t=new Mt({name:e.name,uniforms:cn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Kt,depthWrite:!1});super(new Ft(1,1,1),t),this.isSky=!0}};yr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function $t(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=bp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function bp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Jt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var pi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},EM=new bs(-1,1,1,-1,0,1),gu=class extends xt{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},wM=new gu,mi=class{constructor(e){this._mesh=new ze(wM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,EM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mr=class extends Sn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cn.clone(e.uniforms),this.material=new Mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ha=class extends Sn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends Sn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new le);this._width=i.width,this._height=i.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mr(pi),this.copyPass.material.blending=an,this.timer=new ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ha!==void 0&&(a instanceof Ha?i=!0:a instanceof _c&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends Sn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ka={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Va={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},yc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ep(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=TM(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=t[a],l=2*Math.PI*o/i,c=new P(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new jn(s,e,e);return r.wrapS=En,r.wrapT=En,r.needsUpdate=!0,r}function TM(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=a++;r++,s--}return i}var Ga={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:_u(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function _u(n,e,t){let i=AM(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let a=i[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<n-1?",":")"}`}return s}function AM(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,a=Math.pow(s/(n-1),t);i.push(new P(Math.cos(r),Math.sin(r),a))}return i}var Mc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=e-d,x=t-f,g,p;m>x?(g=1,p=0):(g=0,p=1);let _=m-g+h,M=x-p+h,y=m-1+2*h,w=x-1+2*h,b=l&255,v=c&255,S=this.perm[b+this.perm[v]]%12,C=this.perm[b+g+this.perm[v+p]]%12,R=this.perm[b+1+this.perm[v+1]]%12,I=.5-m*m-x*x;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[S],m,x));let F=.5-_*_-M*M;F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[C],_,M));let U=.5-y*y-w*w;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[R],y,w)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),f=1/6,m=(h+u+d)*f,x=h-m,g=u-m,p=d-m,_=e-x,M=t-g,y=i-p,w,b,v,S,C,R;_>=M?M>=y?(w=1,b=0,v=0,S=1,C=1,R=0):_>=y?(w=1,b=0,v=0,S=1,C=0,R=1):(w=0,b=0,v=1,S=1,C=0,R=1):M<y?(w=0,b=0,v=1,S=0,C=1,R=1):_<y?(w=0,b=1,v=0,S=0,C=1,R=1):(w=0,b=1,v=0,S=1,C=1,R=0);let I=_-w+f,F=M-b+f,U=y-v+f,A=_-S+2*f,N=M-C+2*f,B=y-R+2*f,z=_-1+3*f,te=M-1+3*f,L=y-1+3*f,k=h&255,q=u&255,Y=d&255,W=this.perm[k+this.perm[q+this.perm[Y]]]%12,O=this.perm[k+w+this.perm[q+b+this.perm[Y+v]]]%12,X=this.perm[k+S+this.perm[q+C+this.perm[Y+R]]]%12,Z=this.perm[k+1+this.perm[q+1+this.perm[Y+1]]]%12,j=.6-_*_-M*M-y*y;j<0?s=0:(j*=j,s=j*j*this._dot3(this.grad3[W],_,M,y));let ee=.6-I*I-F*F-U*U;ee<0?r=0:(ee*=ee,r=ee*ee*this._dot3(this.grad3[O],I,F,U));let he=.6-A*A-N*N-B*B;he<0?a=0:(he*=he,a=he*he*this._dot3(this.grad3[X],A,N,B));let Pe=.6-z*z-te*te-L*L;return Pe<0?o=0:(Pe*=Pe,o=Pe*Pe*this._dot3(this.grad3[Z],z,te,L)),32*(s+r+a+o)}noise4d(e,t,i,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,m,x=(e+t+i+s)*l,g=Math.floor(e+x),p=Math.floor(t+x),_=Math.floor(i+x),M=Math.floor(s+x),y=(g+p+_+M)*c,w=g-y,b=p-y,v=_-y,S=M-y,C=e-w,R=t-b,I=i-v,F=s-S,U=C>R?32:0,A=C>I?16:0,N=R>I?8:0,B=C>F?4:0,z=R>F?2:0,te=I>F?1:0,L=U+A+N+B+z+te,k=a[L][0]>=3?1:0,q=a[L][1]>=3?1:0,Y=a[L][2]>=3?1:0,W=a[L][3]>=3?1:0,O=a[L][0]>=2?1:0,X=a[L][1]>=2?1:0,Z=a[L][2]>=2?1:0,j=a[L][3]>=2?1:0,ee=a[L][0]>=1?1:0,he=a[L][1]>=1?1:0,Pe=a[L][2]>=1?1:0,Ee=a[L][3]>=1?1:0,De=C-k+c,He=R-q+c,re=I-Y+c,_e=F-W+c,me=C-O+2*c,Ie=R-X+2*c,Me=I-Z+2*c,$e=F-j+2*c,Fe=C-ee+3*c,et=R-he+3*c,it=I-Pe+3*c,ht=F-Ee+3*c,G=C-1+4*c,Dt=R-1+4*c,Qe=I-1+4*c,gt=F-1+4*c,xe=g&255,bt=p&255,ke=_&255,Xe=M&255,D=o[xe+o[bt+o[ke+o[Xe]]]]%32,E=o[xe+k+o[bt+q+o[ke+Y+o[Xe+W]]]]%32,J=o[xe+O+o[bt+X+o[ke+Z+o[Xe+j]]]]%32,ue=o[xe+ee+o[bt+he+o[ke+Pe+o[Xe+Ee]]]]%32,ce=o[xe+1+o[bt+1+o[ke+1+o[Xe+1]]]]%32,fe=.6-C*C-R*R-I*I-F*F;fe<0?h=0:(fe*=fe,h=fe*fe*this._dot4(r[D],C,R,I,F));let ve=.6-De*De-He*He-re*re-_e*_e;ve<0?u=0:(ve*=ve,u=ve*ve*this._dot4(r[E],De,He,re,_e));let ie=.6-me*me-Ie*Ie-Me*Me-$e*$e;ie<0?d=0:(ie*=ie,d=ie*ie*this._dot4(r[J],me,Ie,Me,$e));let ae=.6-Fe*Fe-et*et-it*it-ht*ht;ae<0?f=0:(ae*=ae,f=ae*ae*this._dot4(r[ue],Fe,et,it,ht));let pe=.6-G*G-Dt*Dt-Qe*Qe-gt*gt;return pe<0?m=0:(pe*=pe,m=pe*pe*this._dot4(r[ce],G,Dt,Qe,gt)),27*(h+u+d+f+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var Wa=class n extends Sn{constructor(e,t,i=512,s=512,r,a,o){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ep(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ut(this.width,this.height,{type:Rt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Mt({defines:Object.assign({},ka.defines),uniforms:cn.clone(ka.uniforms),vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,blending:an,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ca,this.normalMaterial.blending=an,this.pdMaterial=new Mt({defines:Object.assign({},Ga.defines),uniforms:cn.clone(Ga.uniforms),vertexShader:Ga.vertexShader,fragmentShader:Ga.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Mt({defines:Object.assign({},Va.defines),uniforms:cn.clone(Va.uniforms),vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader,blending:an}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Mt({uniforms:cn.clone(pi.uniforms),vertexShader:pi.vertexShader,fragmentShader:pi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ma,blendDst:ws,blendEquation:Bn,blendSrcAlpha:ya,blendDstAlpha:ws,blendEquationAlpha:Bn}),this.blendMaterial=new Mt({uniforms:cn.clone(yc.uniforms),vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:bl,blendSrc:Ma,blendDst:ws,blendEquation:Bn,blendSrcAlpha:ya,blendDstAlpha:ws,blendEquationAlpha:Bn}),this._fsQuad=new mi(null),this._originalClearColor=new Oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Kn;s.format=ei,s.type=Li,this.normalRenderTarget=new Ut(this.width,this.height,{minFilter:Gt,magFilter:Gt,type:Rt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=_u(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Mc,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new jn(s,e,e,In,pn);return r.wrapS=En,r.wrapT=En,r.needsUpdate=!0,r}};Wa.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var wp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Sr=class n extends Sn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(r,a,{type:Rt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ut(r,a,{type:Rt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ut(r,a,{type:Rt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=wp;this.highPassUniforms=cn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cn.clone(pi.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:pi.vertexShader,fragmentShader:pi.fragmentShader,premultipliedAlpha:!0,blending:ss,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new mi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Mt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Sr.BlurDirectionX=new le(1,0);Sr.BlurDirectionY=new le(0,1);var Xa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sc=class extends Sn{constructor(){super(),this.isOutputPass=!0,this.uniforms=cn.clone(Xa.uniforms),this.material=new lr({name:Xa.name,uniforms:this.uniforms,vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader}),this._fsQuad=new mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ts?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bc=class extends ua{constructor(e){super(e),this.type=Rt}parse(e){let a=function(S,C){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},u=function(S,C,R){C=C||1024;let F=S.pos,U=-1,A=0,N="",B=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));for(;0>(U=B.indexOf(`
`))&&A<C&&F<S.byteLength;)N+=B,A+=B.length,F+=128,B=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));return-1<U?(R!==!1&&(S.pos+=A+U+1),N+B.slice(0,U)):!1},d=function(S){let C=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,A={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,B;for((S.pos>=S.byteLength||!(N=u(S)))&&a(1,"no header found"),(B=N.match(C))||a(3,"bad initial token"),A.valid|=1,A.programtype=B[1],A.string+=N+`
`;N=u(S),N!==!1;){if(A.string+=N+`
`,N.charAt(0)==="#"){A.comments+=N+`
`;continue}if((B=N.match(R))&&(A.gamma=parseFloat(B[1])),(B=N.match(I))&&(A.exposure=parseFloat(B[1])),(B=N.match(F))&&(A.valid|=2,A.format=B[1]),(B=N.match(U))&&(A.valid|=4,A.height=parseInt(B[1],10),A.width=parseInt(B[2],10)),A.valid&2&&A.valid&4)break}return A.valid&2||a(3,"missing format specifier"),A.valid&4||a(3,"missing image size specifier"),A},f=function(S,C,R){let I=C;if(I<8||I>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);I!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let F=new Uint8Array(4*C*R);F.length||a(4,"unable to allocate buffer space");let U=0,A=0,N=4*I,B=new Uint8Array(4),z=new Uint8Array(N),te=R;for(;te>0&&A<S.byteLength;){A+4>S.byteLength&&a(1),B[0]=S[A++],B[1]=S[A++],B[2]=S[A++],B[3]=S[A++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=I)&&a(3,"bad rgbe scanline format");let L=0,k;for(;L<N&&A<S.byteLength;){k=S[A++];let Y=k>128;if(Y&&(k-=128),(k===0||L+k>N)&&a(3,"bad scanline data"),Y){let W=S[A++];for(let O=0;O<k;O++)z[L++]=W}else z.set(S.subarray(A,A+k),L),L+=k,A+=k}let q=I;for(let Y=0;Y<q;Y++){let W=0;F[U]=z[Y+W],W+=I,F[U+1]=z[Y+W],W+=I,F[U+2]=z[Y+W],W+=I,F[U+3]=z[Y+W],U+=4}te--}return F},m=function(S,C,R,I){let F=S[C+3],U=Math.pow(2,F-128)/255;R[I+0]=S[C+0]*U,R[I+1]=S[C+1]*U,R[I+2]=S[C+2]*U,R[I+3]=1},x=function(S,C,R,I){let F=S[C+3],U=Math.pow(2,F-128)/255;R[I+0]=Yi.toHalfFloat(Math.min(S[C+0]*U,65504)),R[I+1]=Yi.toHalfFloat(Math.min(S[C+1]*U,65504)),R[I+2]=Yi.toHalfFloat(Math.min(S[C+2]*U,65504)),R[I+3]=Yi.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),_=p.width,M=p.height,y=f(g.subarray(g.pos),_,M),w,b,v;switch(this.type){case Mn:v=y.length/4;let S=new Float32Array(v*4);for(let R=0;R<v;R++)m(y,R*4,S,R*4);w=S,b=Mn;break;case Rt:v=y.length/4;let C=new Uint16Array(v*4);for(let R=0;R<v;R++)x(y,R*4,C,R*4);w=C,b=Rt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:M,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:b,colorSpace:vs,minFilter:Vt,magFilter:Vt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var qa=[{id:"hof",name:"\u05DE\u05D2\u05D3\u05DC \u05D4\u05D7\u05D5\u05E3",tag:"\u05DE\u05D2\u05D3\u05DC \u05DE\u05D2\u05D5\u05E8\u05D9\u05DD \u05DE\u05D5\u05DC \u05D4\u05D9\u05DD",city:"\u05D1\u05EA \u05D9\u05DD",hood:"\u05E8\u05DE\u05EA \u05D4\u05D9\u05DD",lat:32.0127,lon:34.7385,stage:"\u05D1\u05D1\u05E0\u05D9\u05D9\u05D4 \xB7 \u05D0\u05DB\u05DC\u05D5\u05E1 \u05DE\u05E9\u05D5\u05E2\u05E8 2029",ppm:33500,sea:"west",seaX:-230,about:"\u05DE\u05D2\u05D3\u05DC \u05E9\u05DC 30 \u05E7\u05D5\u05DE\u05D5\u05EA, \u05DB\u05BE340 \u05DE\u05D8\u05E8 \u05DE\u05E7\u05D5 \u05D4\u05DE\u05D9\u05DD. \u05D0\u05E8\u05D1\u05E2 \u05D3\u05D9\u05E8\u05D5\u05EA \u05D1\u05E7\u05D5\u05DE\u05D4, \u05DC\u05D5\u05D1\u05D9 \u05D1\u05D2\u05D5\u05D1\u05D4 \u05DB\u05E4\u05D5\u05DC, \u05D5\u05E9\u05EA\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E4\u05E0\u05D8\u05D4\u05D0\u05D5\u05D6 \u05E2\u05DD \u05DE\u05E8\u05E4\u05E1\u05D5\u05EA \u05D2\u05D2 \u05E4\u05EA\u05D5\u05D7\u05D5\u05EA \u05DC\u05D9\u05DD.",buildings:[{label:"\u05DE\u05D2\u05D3\u05DC",x:0,z:0,w:27,d:22,floors:30,units:4,lobby:6.5,setbacks:[{from:29,scale:.86,units:2}]}],spec:[["\u05E9\u05DC\u05D3 \u05D5\u05DE\u05E2\u05D8\u05E4\u05EA","\u05E9\u05DC\u05D3 \u05D1\u05D8\u05D5\u05DF, \u05D7\u05D6\u05D9\u05EA\u05D5\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05D1\u05D9\u05D3\u05D5\u05D3\u05D9\u05EA \u05D5\u05D7\u05D9\u05E4\u05D5\u05D9 \u05D0\u05D1\u05DF"],["\u05D3\u05D9\u05E8\u05D4","\u05DE\u05DE\u05F4\u05D3 \u05D1\u05DB\u05DC \u05D3\u05D9\u05E8\u05D4, \u05DE\u05D9\u05D6\u05D5\u05D2 VRF, \u05D4\u05DB\u05E0\u05D4 \u05DC\u05D1\u05D9\u05EA \u05D7\u05DB\u05DD, \u05E8\u05D9\u05E6\u05D5\u05E3 100\xD7100"],["\u05DE\u05E8\u05E4\u05E1\u05D5\u05EA","\u05DE\u05E8\u05E4\u05E1\u05EA \u05E9\u05DE\u05E9 \u05D1\u05DB\u05DC \u05D3\u05D9\u05E8\u05D4, 12 \u05E2\u05D3 16 \u05DE\u05F4\u05E8, \u05DE\u05E2\u05E7\u05D4 \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA"],["\u05D7\u05E0\u05D9\u05D4","\u05E9\u05E0\u05D9 \u05DE\u05E8\u05EA\u05E4\u05D9\u05DD, \u05D7\u05E0\u05D9\u05D4 \u05DC\u05DB\u05DC \u05D3\u05D9\u05E8\u05D4 \u05D5\u05E2\u05DE\u05D3\u05D5\u05EA \u05D8\u05E2\u05D9\u05E0\u05D4 \u05DC\u05E8\u05DB\u05D1 \u05D7\u05E9\u05DE\u05DC\u05D9"],["\u05DE\u05E2\u05DC\u05D9\u05D5\u05EA","4 \u05DE\u05E2\u05DC\u05D9\u05D5\u05EA, \u05D0\u05D7\u05EA \u05DE\u05D4\u05DF \u05DE\u05E2\u05DC\u05D9\u05EA \u05E9\u05D1\u05EA"]],amen:["\u05DC\u05D5\u05D1\u05D9 \u05D1\u05D2\u05D5\u05D1\u05D4 \u05DB\u05E4\u05D5\u05DC","\u05D7\u05D3\u05E8 \u05DB\u05D5\u05E9\u05E8","\u05DE\u05D5\u05E2\u05D3\u05D5\u05DF \u05D3\u05D9\u05D9\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8 \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD","\u05D2\u05D9\u05E0\u05D4 \u05E2\u05DC \u05D4\u05D2\u05D2"],pois:[{n:"\u05D7\u05D5\u05E3 \u05D4\u05D9\u05DD",d:"250 \u05DE\u05F3",x:-250,z:40,i:"\u2248"},{n:"\u05D4\u05E7\u05D5 \u05D4\u05E1\u05D2\u05D5\u05DC (\u05E8\u05E7\u05F4\u05DC)",d:"600 \u05DE\u05F3",x:230,z:-160,i:"M"},{n:"\u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05D9\u05E1\u05D5\u05D3\u05D9",d:"400 \u05DE\u05F3",x:150,z:190,i:"\u270E"},{n:"\u05E4\u05D0\u05E8\u05E7",d:"300 \u05DE\u05F3",x:-40,z:260,i:"\u2663"},{n:"\u05E7\u05E0\u05D9\u05D5\u05DF",d:"1.1 \u05E7\u05F4\u05DE",x:330,z:300,i:"\u25C6"}]},{id:"carmel",name:"\u05D1\u05D5\u05D8\u05D9\u05E7 \u05D4\u05DB\u05E8\u05DE\u05DC",tag:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05D1\u05D5\u05D8\u05D9\u05E7 \u05D1\u05E8\u05D7\u05D5\u05D1 \u05E9\u05E7\u05D8",city:"\u05D7\u05D9\u05E4\u05D4",hood:"\u05DB\u05E8\u05DE\u05DC \u05E6\u05E8\u05E4\u05EA\u05D9",lat:32.7914,lon:34.9874,stage:"\u05DE\u05DB\u05D9\u05E8\u05D4 \u05DE\u05D5\u05E7\u05D3\u05DE\u05EA \xB7 \u05EA\u05D7\u05D9\u05DC\u05EA \u05D1\u05E0\u05D9\u05D9\u05D4 2027",ppm:24500,about:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05D1\u05D5\u05D8\u05D9\u05E7 \u05D1\u05DF 8 \u05E7\u05D5\u05DE\u05D5\u05EA, 3 \u05D3\u05D9\u05E8\u05D5\u05EA \u05D1\u05E7\u05D5\u05DE\u05D4, \u05D3\u05D9\u05E8\u05D5\u05EA \u05D2\u05DF \u05E2\u05DD \u05D7\u05E6\u05E8 \u05E4\u05E8\u05D8\u05D9\u05EA, \u05D5\u05E9\u05EA\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E2\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA \u05D1\u05E0\u05E1\u05D9\u05D2\u05D4 \u05E2\u05DD \u05DE\u05E8\u05E4\u05E1\u05D5\u05EA \u05D2\u05D2.",buildings:[{label:"\u05D1\u05E0\u05D9\u05D9\u05DF",x:0,z:0,w:33,d:17,floors:8,units:3,lobby:4,setbacks:[{from:7,scale:.8,units:2},{from:8,scale:.62,units:1}],garden:!0}],spec:[["\u05E9\u05DC\u05D3 \u05D5\u05DE\u05E2\u05D8\u05E4\u05EA","\u05D7\u05D9\u05E4\u05D5\u05D9 \u05D0\u05D1\u05DF \u05D8\u05D1\u05E2\u05D9\u05EA, \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA \u05D0\u05DC\u05D5\u05DE\u05D9\u05E0\u05D9\u05D5\u05DD \u05E2\u05DD \u05EA\u05E8\u05D9\u05E1 \u05D7\u05E9\u05DE\u05DC\u05D9"],["\u05D3\u05D9\u05E8\u05D4","\u05DE\u05DE\u05F4\u05D3, \u05DE\u05D9\u05D6\u05D5\u05D2 \u05DE\u05D9\u05E0\u05D9 \u05DE\u05E8\u05DB\u05D6\u05D9, \u05D0\u05E8\u05D5\u05E0\u05D5\u05EA \u05DE\u05D8\u05D1\u05D7 \u05D1\u05D4\u05EA\u05D0\u05DE\u05D4 \u05D0\u05D9\u05E9\u05D9\u05EA"],["\u05D2\u05D9\u05E0\u05D5\u05EA","\u05D3\u05D9\u05E8\u05D5\u05EA \u05D4\u05D2\u05DF \u05E2\u05DD \u05D7\u05E6\u05E8 \u05E4\u05E8\u05D8\u05D9\u05EA \u05E9\u05DC 60 \u05E2\u05D3 110 \u05DE\u05F4\u05E8"],["\u05D7\u05E0\u05D9\u05D4","\u05D7\u05E0\u05D9\u05D4 \u05EA\u05EA\u05BE\u05E7\u05E8\u05E7\u05E2\u05D9\u05EA \u05D5\u05DE\u05D7\u05E1\u05DF \u05DC\u05DB\u05DC \u05D3\u05D9\u05E8\u05D4"],["\u05DE\u05E2\u05DC\u05D9\u05D5\u05EA","\u05DE\u05E2\u05DC\u05D9\u05EA \u05D0\u05D7\u05EA \u05D5\u05DE\u05E2\u05DC\u05D9\u05EA \u05E9\u05D1\u05EA"]],amen:["\u05DC\u05D5\u05D1\u05D9 \u05DE\u05E2\u05D5\u05E6\u05D1","\u05D2\u05D9\u05E0\u05D4 \u05DE\u05E9\u05D5\u05EA\u05E4\u05EA","\u05D7\u05D3\u05E8 \u05E2\u05D2\u05DC\u05D5\u05EA"],pois:[{n:"\u05DE\u05E8\u05DB\u05D6 \u05D4\u05DB\u05E8\u05DE\u05DC",d:"900 \u05DE\u05F3",x:260,z:-120,i:"\u25C6"},{n:"\u05D2\u05DF \u05D0\u05DD",d:"1 \u05E7\u05F4\u05DE",x:300,z:60,i:"\u2663"},{n:"\u05D1\u05D9\u05EA \u05E1\u05E4\u05E8",d:"350 \u05DE\u05F3",x:-120,z:170,i:"\u270E"},{n:"\u05D4\u05DB\u05E8\u05DE\u05DC\u05D9\u05EA",d:"1.2 \u05E7\u05F4\u05DE",x:340,z:-230,i:"M"}]},{id:"park",name:"\u05D2\u05E0\u05D9 \u05D4\u05E4\u05D0\u05E8\u05E7",tag:"\u05E9\u05DC\u05D5\u05E9\u05D4 \u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05E1\u05D1\u05D9\u05D1 \u05D7\u05E6\u05E8 \u05E4\u05E0\u05D9\u05DE\u05D9\u05EA",city:"\u05DE\u05D5\u05D3\u05D9\u05E2\u05D9\u05DF",hood:"\u05DE\u05D5\u05E8\u05D9\u05D4",lat:31.8955,lon:35.0105,stage:"\u05D1\u05E9\u05D9\u05D5\u05D5\u05E7 \xB7 \u05D0\u05DB\u05DC\u05D5\u05E1 \u05DE\u05E9\u05D5\u05E2\u05E8 2028",ppm:23500,about:"\u05E9\u05DC\u05D5\u05E9\u05D4 \u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05E9\u05DC 10 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05D7\u05E6\u05E8 \u05E4\u05E0\u05D9\u05DE\u05D9\u05EA \u05E2\u05DD \u05D1\u05E8\u05D9\u05DB\u05D4 \u05D5\u05D2\u05D9\u05E0\u05D4. \u05DB\u05DC \u05D3\u05D9\u05E8\u05D4 \u05E4\u05D5\u05E0\u05D4 \u05DC\u05D7\u05E6\u05E8 \u05D0\u05D5 \u05DC\u05E4\u05D0\u05E8\u05E7 \u05D4\u05E2\u05D9\u05E8\u05D5\u05E0\u05D9.",buildings:[{label:"\u05D1\u05E0\u05D9\u05D9\u05DF A",x:-40,z:4,w:21,d:30,floors:10,units:4,lobby:4.5},{label:"\u05D1\u05E0\u05D9\u05D9\u05DF B",x:0,z:-34,w:32,d:19,floors:10,units:4,lobby:4.5},{label:"\u05D1\u05E0\u05D9\u05D9\u05DF C",x:40,z:4,w:21,d:30,floors:10,units:4,lobby:4.5}],pool:{x:0,z:12,w:22,d:9},spec:[["\u05E9\u05DC\u05D3 \u05D5\u05DE\u05E2\u05D8\u05E4\u05EA","\u05D7\u05D9\u05E4\u05D5\u05D9 \u05D0\u05D1\u05DF \u05D5\u05D6\u05DB\u05D5\u05DB\u05D9\u05EA, \u05D1\u05D9\u05D3\u05D5\u05D3 \u05EA\u05E8\u05DE\u05D9 \u05DC\u05E4\u05D9 \u05EA\u05E7\u05DF \u05D9\u05E8\u05D5\u05E7"],["\u05D3\u05D9\u05E8\u05D4","\u05DE\u05DE\u05F4\u05D3, \u05DE\u05D9\u05D6\u05D5\u05D2 \u05DE\u05D9\u05E0\u05D9 \u05DE\u05E8\u05DB\u05D6\u05D9, \u05D4\u05DB\u05E0\u05D4 \u05DC\u05DE\u05D8\u05D1\u05D7 \u05DB\u05E4\u05D5\u05DC"],["\u05DE\u05E8\u05E4\u05E1\u05D5\u05EA","\u05DE\u05E8\u05E4\u05E1\u05EA \u05E9\u05DE\u05E9 12 \u05DE\u05F4\u05E8 \u05DC\u05DB\u05DC \u05D3\u05D9\u05E8\u05D4"],["\u05D7\u05E0\u05D9\u05D4","\u05D7\u05E0\u05D9\u05D5\u05DF \u05DE\u05E9\u05D5\u05EA\u05E3, \u05D7\u05E0\u05D9\u05D4 \u05D5\u05DE\u05D7\u05E1\u05DF \u05DC\u05DB\u05DC \u05D3\u05D9\u05E8\u05D4"],["\u05DE\u05E2\u05DC\u05D9\u05D5\u05EA","2 \u05DE\u05E2\u05DC\u05D9\u05D5\u05EA \u05D1\u05DB\u05DC \u05D1\u05E0\u05D9\u05D9\u05DF, \u05D0\u05D7\u05EA \u05DE\u05D4\u05DF \u05DE\u05E2\u05DC\u05D9\u05EA \u05E9\u05D1\u05EA"]],amen:["\u05D1\u05E8\u05D9\u05DB\u05D4","\u05D7\u05E6\u05E8 \u05E4\u05E0\u05D9\u05DE\u05D9\u05EA \u05DE\u05D2\u05D5\u05E0\u05E0\u05EA","\u05D7\u05D3\u05E8 \u05DB\u05D5\u05E9\u05E8","\u05DE\u05D5\u05E2\u05D3\u05D5\u05DF","\u05DE\u05EA\u05D7\u05DD \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD"],pois:[{n:"\u05E4\u05D0\u05E8\u05E7 \u05E2\u05E0\u05D1\u05D4",d:"200 \u05DE\u05F3",x:0,z:230,i:"\u2663"},{n:"\u05EA\u05D7\u05E0\u05EA \u05E8\u05DB\u05D1\u05EA",d:"2.4 \u05E7\u05F4\u05DE",x:380,z:-300,i:"M"},{n:"\u05D1\u05D9\u05EA \u05E1\u05E4\u05E8",d:"300 \u05DE\u05F3",x:-200,z:-150,i:"\u270E"},{n:"\u05DE\u05E8\u05DB\u05D6 \u05DE\u05E1\u05D7\u05E8\u05D9",d:"700 \u05DE\u05F3",x:260,z:150,i:"\u25C6"}]}];function as(n){let e=0;for(let t of String(n))e=e*31+t.charCodeAt(0)|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ui=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function Ya(n,e=!0){let t=new Jn(n);return t.wrapS=t.wrapT=En,e&&(t.colorSpace=qt),t.anisotropy=8,t}function yu(n,e,t,i,s){let r=n.getImageData(0,0,e,t),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*i;a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)}function Ip(n,e=2.2){let t=n.width,i=n.height,s=n.getContext("2d").getImageData(0,0,t,i).data,r=Ui(t,i),a=r.getContext("2d"),o=a.createImageData(t,i),l=o.data,c=(h,u)=>s[((u+i)%i*t+(h+t)%t)*4]/255;for(let h=0;h<i;h++)for(let u=0;u<t;u++){let d=c(u+1,h-1)+2*c(u+1,h)+c(u+1,h+1)-(c(u-1,h-1)+2*c(u-1,h)+c(u-1,h+1)),f=c(u-1,h+1)+2*c(u,h+1)+c(u+1,h+1)-(c(u-1,h-1)+2*c(u,h-1)+c(u+1,h-1)),m=-d*e,x=f*e,g=1,p=Math.hypot(m,x,g);m/=p,x/=p,g/=p;let _=(h*t+u)*4;l[_]=(m*.5+.5)*255,l[_+1]=(x*.5+.5)*255,l[_+2]=(g*.5+.5)*255,l[_+3]=255}return a.putImageData(o,0,0),Ya(r,!1)}var wc=9.6,Tp=6,Dp={stone:{wall:"#e2d4bb",joint:"rgba(120,100,70,.18)",glass:["#53687a","#27323d"],frame:"#e9ecee",shutter:"#d6d3cd",win:[.26,.3,.48,.47],ac:!0},plaster:{wall:"#efece5",joint:null,glass:["#5f7a8e","#2a3946"],frame:"#f6f6f4",shutter:"#dedcd6",win:[.12,.12,.76,.68],rail:!0},old:{wall:"#d9d6cf",joint:null,glass:["#4c5a66","#20282f"],frame:"#c9c7c1",shutter:"#c8c3b8",win:[.3,.32,.4,.4],ac:!0,streak:!0},glass:{wall:"#c9d3da",joint:null,glass:["#8fb2c9","#33536b"],frame:"#b5c0c8",shutter:null,win:[.04,.1,.92,.72]}};function RM(n,e){let t=Dp[n],i=as(e),s=192,r=128,a=Ui(s,r),o=a.getContext("2d"),l=Ui(s,r),c=l.getContext("2d");if(o.fillStyle=t.wall,o.fillRect(0,0,s,r),c.fillStyle="#808080",c.fillRect(0,0,s,r),t.joint){o.strokeStyle=t.joint,c.strokeStyle="#5a5a5a",o.lineWidth=c.lineWidth=1;for(let x=0;x<r;x+=10.67){o.beginPath(),o.moveTo(0,x),o.lineTo(s,x),o.stroke(),c.beginPath(),c.moveTo(0,x),c.lineTo(s,x),c.stroke();let g=Math.round(x/10.67)%2*12;for(let p=g;p<s;p+=24)o.beginPath(),o.moveTo(p,x),o.lineTo(p,x+10.67),o.stroke()}}yu(o,s,r,t.joint?22:12,i);let h=[];for(let x=0;x<2;x++)for(let g=0;g<3;g++){let p=g*64+t.win[0]*64,_=x*64+t.win[1]*64,M=t.win[2]*64,y=t.win[3]*64;if(h.push([p,_,M,y]),n==="glass"){let b=o.createLinearGradient(0,_,0,_+y);b.addColorStop(0,t.glass[0]),b.addColorStop(1,t.glass[1]),o.fillStyle=b,o.fillRect(p,_,M,y),o.fillStyle=t.frame,o.fillRect(p+M/2-1,_,2,y),c.fillStyle="#202020",c.fillRect(p,_,M,y),c.fillStyle="#c0c0c0",c.fillRect(p+M/2-1,_,2,y);continue}c.fillStyle="#1a1a1a",c.fillRect(p-2,_-2,M+4,y+4),o.fillStyle=t.frame,o.fillRect(p-2,_-2,M+4,y+4);let w=o.createLinearGradient(0,_,0,_+y);if(w.addColorStop(0,t.glass[0]),w.addColorStop(1,t.glass[1]),o.fillStyle=w,o.fillRect(p,_,M,y),o.fillStyle="rgba(255,255,255,.18)",o.fillRect(p,_,M*.45,y*.12),o.fillStyle=t.frame,o.fillRect(p+M/2-1,_,2,y),c.fillStyle="#e0e0e0",c.fillRect(p-2,_-2,M+4,2),c.fillRect(p-2,_+y,M+4,2),c.fillRect(p+M/2-1,_,2,y),t.shutter){let b=y*(i()<.45?i()*.85:.06);o.fillStyle=t.shutter,o.fillRect(p,_,M,b),o.fillStyle="rgba(0,0,0,.08)";for(let v=_+2;v<_+b;v+=3)o.fillRect(p,v,M,1);o.fillStyle="#cfcac0",o.fillRect(p-3,_-7,M+6,5),c.fillStyle="#c8c8c8",c.fillRect(p-3,_-7,M+6,5)}if(t.rail){let b=x*64+49.92;o.fillStyle="rgba(220,226,230,.88)",o.fillRect(g*64+3,b,58,12),o.fillStyle="#b9c1c7",o.fillRect(g*64+3,b,58,2),c.fillStyle="#f0f0f0",c.fillRect(g*64+3,b,58,12)}if(t.ac&&i()<.32){let b=p+M+4,v=_+y-10;b+12<(g+1)*64&&(o.fillStyle="#f2f2f0",o.fillRect(b,v,12,9),o.fillStyle="#9a9a9a",o.fillRect(b+2,v+2,6,5),c.fillStyle="#ffffff",c.fillRect(b,v,12,9))}}if(n==="glass"){o.fillStyle="#aeb9c1";for(let x=0;x<2;x++)o.fillRect(0,x*64+.82*64,s,.18*64)}if(t.streak){o.fillStyle="rgba(70,60,50,.06)";for(let x=0;x<6;x++){let g=i()*s;o.fillRect(g,0,2+i()*3,r)}}let u=Ui(s*4,r*4),d=u.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,s*4,r*4);for(let x=0;x<4;x++)for(let g=0;g<4;g++)h.forEach(([p,_,M,y])=>{let w=i();w<.38&&(d.fillStyle=w<.3?`hsl(${32+i()*14},85%,${55+i()*20}%)`:`hsl(210,35%,${50+i()*15}%)`,d.globalAlpha=.5+i()*.5,d.fillRect(x*s+p,g*r+_,M,y),d.globalAlpha=1)});let f=Ya(a),m=Ya(u);return m.repeat.set(.25,.25),{map:f,normalMap:Ip(l),lit:m}}function Lp(){let n={};for(let e of Object.keys(Dp)){let t=RM(e,"fac-"+e);n[e]=new rt({map:t.map,normalMap:t.normalMap,normalScale:new le(.8,.8),emissiveMap:t.lit,emissive:16767392,emissiveIntensity:0,roughness:e==="glass"?.25:.82,metalness:e==="glass"?.4:0,envMapIntensity:e==="glass"?1.1:.55,vertexColors:!0}),n[e].userData.night=1.25}return n}function Np(n,e){let t=n.terrain,i=t.n,s=t.step,r=(i-1)*s,a=r/2,o=t.h,l=(m,x)=>{let g=Math.min(i-1.001,Math.max(0,(m+a)/s)),p=Math.min(i-1.001,Math.max(0,(x+a)/s)),_=Math.floor(g),M=Math.floor(p),y=g-_,w=p-M,b=o[M*i+_],v=o[M*i+_+1],S=o[(M+1)*i+_],C=o[(M+1)*i+_+1];return(b*(1-y)+v*y)*(1-w)+(S*(1-y)+C*y)*w},c=(m,x)=>{let g=Math.max(e.x0-m,0,m-e.x1),p=Math.max(e.z0-x,0,x-e.z1),_=Math.hypot(g,p),M=Math.min(1,_/45);return M*M*(3-2*M)},h=(m,x)=>l(m,x)*c(m,x),u=i-1,d=new At(r,r,u*2,u*2);d.rotateX(-Math.PI/2);let f=d.attributes.position;for(let m=0;m<f.count;m++)f.setY(m,h(f.getX(m),f.getZ(m)));return d.computeVertexNormals(),{geo:d,hAt:h,E:r}}var Ap={residential:"#cdc6b6",commercial:"#c9c2b5",industrial:"#c2beb4",campus:"#d2cab8",construction:"#c6b394",parking:"#9c9b98",pitch:"#6f9a4f",grass:"#88ad62",wood:"#6a8c4b",sand:"#e4d0a2",water:"#3a7da3"},Rp=["footway","path","cycleway","steps","track","service","living_street","pedestrian","residential","unclassified","tertiary","secondary","primary","trunk","motorway"];function Up(n,e,t,i,s){let r=Ui(s,s),a=r.getContext("2d"),o=s/i,l=p=>(p+i/2)*o,c=p=>(p+i/2)*o,h=as("ground"+e.id);a.fillStyle="#cbc4b3",a.fillRect(0,0,s,s);let u=p=>{a.beginPath();for(let _=0;_<p.length;_+=2)a[_?"lineTo":"moveTo"](l(p[_]),c(p[_+1]));a.closePath()},d=p=>{a.beginPath();for(let _=0;_<p.length;_+=2)a[_?"lineTo":"moveTo"](l(p[_]),c(p[_+1]))};a.lineCap=a.lineJoin="round",n.coast.forEach(p=>{d(p),a.strokeStyle=Ap.sand,a.lineWidth=70*o,a.stroke()}),["residential","commercial","industrial","campus","construction","wood","grass","pitch","sand","parking","water"].forEach(p=>n.areas.filter(_=>_.k===p).forEach(_=>{u(_.p),a.fillStyle=Ap[p],a.fill(),p==="parking"&&(a.strokeStyle="rgba(255,255,255,.35)",a.lineWidth=Math.max(1,.15*o),a.stroke())})),a.fillStyle="#a9a293",n.buildings.forEach(p=>{u(p.p),a.fill()});let m=n.roads.slice().sort((p,_)=>Rp.indexOf(p.k)-Rp.indexOf(_.k));if(m.forEach(p=>{p.w<4||(d(p.p),a.strokeStyle="#dcd7cd",a.lineWidth=(p.w+4.5)*o,a.stroke())}),m.forEach(p=>{d(p.p);let _=p.w<4||p.k==="pedestrian";a.strokeStyle=_?"#d8cfbf":"#4e5158",a.lineWidth=p.w*o,a.stroke()}),a.setLineDash([3*o,6*o]),m.forEach(p=>{p.w<7.5||(d(p.p),a.strokeStyle="rgba(240,238,230,.75)",a.lineWidth=Math.max(1,.15*o),a.stroke())}),a.setLineDash([]),n.rail.forEach(p=>{d(p.p),a.strokeStyle="#7c7469",a.lineWidth=6*o,a.stroke(),a.strokeStyle="#5b5650",a.lineWidth=1.6*o,a.stroke()}),e.listing){yu(a,s,s,10,h);let p=Ya(r);return p.wrapS=p.wrapT=vn,p}a.fillStyle="#e7e1d5",a.fillRect(l(t.x0),c(t.z0),(t.x1-t.x0)*o,(t.z1-t.z0)*o),a.strokeStyle="rgba(150,140,120,.25)",a.lineWidth=1;for(let p=t.x0;p<t.x1;p+=1.2)a.beginPath(),a.moveTo(l(p),c(t.z0)),a.lineTo(l(p),c(t.z1)),a.stroke();for(let p=t.z0;p<t.z1;p+=1.2)a.beginPath(),a.moveTo(l(t.x0),c(p)),a.lineTo(l(t.x1),c(p)),a.stroke();let x=(p,_,M,y)=>{a.fillStyle="#86ad5f",a.beginPath(),a.roundRect(l(p-M/2),c(_-y/2),M*o,y*o,3*o),a.fill()};e.buildings.forEach(p=>{p.garden&&x(p.x,p.z,p.w+16,p.d+14)}),x((t.x0+t.x1)/2,t.z1-9,t.x1-t.x0-10,10),e.pool&&(a.fillStyle="#d8c7a4",a.fillRect(l(e.pool.x-e.pool.w/2-5),c(e.pool.z-e.pool.d/2-4),(e.pool.w+10)*o,(e.pool.d+8)*o),a.fillStyle="#2fa6cf",a.fillRect(l(e.pool.x-e.pool.w/2),c(e.pool.z-e.pool.d/2),e.pool.w*o,e.pool.d*o)),yu(a,s,s,10,h);let g=Ya(r);return g.wrapS=g.wrapT=vn,g}function Su(n){let e=0;for(let t=0;t<Math.min(n.length,8);t++)e=e*31+Math.round(n[t]*10)|0;return(e>>>0)/4294967296}function CM(n,e){if(n.h)return n.h;if(n.lv)return n.lv*3.05+(n.lv>3?1.2:0);let t=Su(n.p),i=n.t||"";return/^(house|detached|semidetached_house|bungalow)$/.test(i)?6+t*2:/^(garage|garages|shed|roof|kiosk|hut|carport)$/.test(i)?3:/^(retail|commercial|supermarket)$/.test(i)?6+t*6:/^(industrial|warehouse)$/.test(i)?8+t*4:/^(school|kindergarten|public|synagogue|civic)$/.test(i)?7+t*6:e<70?4+t*3:e<200?9+t*6:12+t*12}function PM(n,e){let t=n.t||"",i=Su(n.p.slice(2));return/^(office|commercial|retail)$/.test(t)||e>45?i<.6?"glass":"stone":/^(industrial|warehouse|garage|garages|shed)$/.test(t)?"old":i<.42?"stone":i<.78?"plaster":"old"}var Cp={stone:[[1,1,1],[.97,.94,.9],[1,.97,.92]],plaster:[[1,1,1],[.97,.97,.95],[1,.96,.9],[.94,.95,.97]],old:[[1,1,1],[.95,.93,.9],[.92,.92,.92]],glass:[[1,1,1],[.92,.97,1]]};function Fp(n,e,t,i){let s={stone:[],plaster:[],old:[],glass:[]},r=[],a=[];for(let l of n.buildings){let c=l.p,h=c.length/2;if(h<3)continue;let u=0;for(let A=0;A<h;A++){let N=(A+1)%h;u+=c[A*2]*c[N*2+1]-c[N*2]*c[A*2+1]}let d=Math.abs(u)/2;if(d<12)continue;let f=1e9,m=0,x=0;for(let A=0;A<h;A++)f=Math.min(f,e(c[A*2],c[A*2+1])),m+=c[A*2],x+=c[A*2+1];m/=h,x/=h;let g=CM(l,d),p=Math.max(f,e(m,x))+g,_=f-1.5+(l.mh||0),M=0;for(let A=0;A<h;A++)M=Math.max(M,Math.hypot(c[A*2]-m,c[A*2+1]-x));l._top=p,l._c=[m,x,M];let y=PM(l,g),w=Cp[y][Math.floor(Su(c.slice(4))*Cp[y].length)],b=[],v=[],S=[],C=0;for(let A=0;A<h;A++){let N=(A+1)%h,B=c[A*2],z=c[A*2+1],te=c[N*2],L=c[N*2+1],k=Math.hypot(te-B,L-z);if(k<.05)continue;let q=C/wc,Y=(C+k)/wc,W=(_-f)/Tp,O=(p-f)/Tp;C+=k;let X=[[B,_,z,q,W],[te,_,L,Y,W],[te,p,L,Y,O],[B,p,z,q,O]];(u>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]).forEach(j=>{b.push(X[j][0],X[j][1],X[j][2]),v.push(X[j][3],X[j][4]),S.push(...w)})}let R=new xt;R.setAttribute("position",new Ye(b,3)),R.setAttribute("uv",new Ye(v,2)),R.setAttribute("color",new Ye(S,3)),R.computeVertexNormals(),s[y].push(R);let I=[];for(let A=0;A<h;A++)I.push(new le(c[A*2],c[A*2+1]));let F=ai.triangulateShape(I,[]),U=[];if(F.forEach(([A,N,B])=>{let z=[I[A],I[N],I[B]];((z[1].y-z[0].y)*(z[2].x-z[0].x)-(z[1].x-z[0].x)*(z[2].y-z[0].y)<0?[z[0],z[2],z[1]]:z).forEach(L=>U.push(L.x,p,L.y))}),U.length){let A=new xt;A.setAttribute("position",new Ye(U,3)),A.computeVertexNormals(),r.push(A)}if(g<40&&y!=="glass"&&d>60){let A=as(c.join(",").slice(0,40)),N=Math.min(10,Math.floor(d/70)+1);for(let B=0;B<N;B++){let z=A(),te=A(),L=Math.floor(A()*h),k=(L+1+Math.floor(A()*(h-1)))%h,q=c[L*2]*(1-z)+c[k*2]*z,Y=c[L*2+1]*(1-z)+c[k*2+1]*z,W=q*(.7+.3*te)+m*(.3-.3*te),O=Y*(.7+.3*te)+x*(.3-.3*te);a.push(W,p,O,A()*Math.PI)}}}let o=[];for(let l of Object.keys(s))if(s[l].length){let c=new ze($t(s[l]),t[l]);c.castShadow=c.receiveShadow=!0,o.push(c)}if(r.length){let l=new ze($t(r),new rt({color:12433065,roughness:.95,envMapIntensity:.4}));l.castShadow=l.receiveShadow=!0,o.push(l)}if(a.length){let l=new On(.32,.32,1.5,10);l.rotateZ(Math.PI/2),l.translate(0,.75,-.6);let c=new Ft(1.1,.06,1.9);c.rotateX(-.55),c.translate(0,.65,.45);let h=new Ft(1.2,.6,.08);h.translate(0,.3,-.6);let u=$t([l,h]),d=new Tt(c,new rt({color:2042950,roughness:.25,metalness:.5}),a.length/4),f=new Tt(u,new rt({color:15658730,roughness:.5}),a.length/4),m=new Ke,x=new Lt,g=new P(0,1,0),p=new P(1,1,1);for(let _=0;_<a.length/4;_++)m.compose(new P(a[_*4],a[_*4+1],a[_*4+2]),x.setFromAxisAngle(g,a[_*4+3]),p),d.setMatrixAt(_,m),f.setMatrixAt(_,m);d.castShadow=f.castShadow=!0,o.push(d,f)}return o}function xu(n,e,t){let i=!1;for(let s=0,r=t.length-2;s<t.length;r=s,s+=2){let a=t[s+1],o=t[r+1];a>e!=o>e&&n<(t[r]-t[s])*(e-a)/(o-a)+t[s]&&(i=!i)}return i}function Op(n,e,t,i,s){let r=as("trees"+e.id),a=[],o=[],l=(L,k)=>e.subject&&(xu(L,k,e.subject.p)||e.subject.p.some((q,Y)=>Y%2===0&&Math.hypot(q-L,e.subject.p[Y+1]-k)<3));for(let L=0;L<n.trees.length;L+=2)a.push([n.trees[L],n.trees[L+1],.8+r()*.5]);let c=(L,k)=>e.listing?l(L,k):L>i.x0-3&&L<i.x1+3&&k>i.z0-3&&k<i.z1+3,h=(L,k)=>n.buildings.some(q=>Math.abs(q.p[0]-L)<60&&xu(L,k,q.p));if(n.roads.forEach(L=>{if(!/^(residential|tertiary|secondary|living_street|unclassified)$/.test(L.k))return;let k=L.p;for(let q=0;q+3<k.length;q+=2){let Y=k[q+2]-k[q],W=k[q+3]-k[q+1],O=Math.hypot(Y,W);for(let X=5;X<O-4;X+=11)for(let Z of[-1,1]){if(r()<.45)continue;let j=L.w/2+2.2,ee=k[q]+Y*X/O-W/O*j*Z,he=k[q+1]+W*X/O+Y/O*j*Z;Math.hypot(ee,he)>650||c(ee,he)||(r()<.12?o:a).push([ee,he,.75+r()*.45])}}}),n.areas.forEach(L=>{if(!/^(grass|wood)$/.test(L.k))return;let k=1e9,q=-1e9,Y=1e9,W=-1e9;for(let Z=0;Z<L.p.length;Z+=2)k=Math.min(k,L.p[Z]),q=Math.max(q,L.p[Z]),Y=Math.min(Y,L.p[Z+1]),W=Math.max(W,L.p[Z+1]);let O=L.k==="wood"?60:160,X=Math.min(140,(q-k)*(W-Y)/O);for(let Z=0;Z<X;Z++){let j=k+r()*(q-k),ee=Y+r()*(W-Y);Math.hypot(j,ee)<700&&xu(j,ee,L.p)&&!c(j,ee)&&a.push([j,ee,.8+r()*.7])}}),n.coast.forEach(L=>{for(let k=0;k+3<L.length;k+=2){let q=L[k+2]-L[k],Y=L[k+3]-L[k+1],W=Math.hypot(q,Y);for(let O=0;O<W;O+=16){let X=L[k]+q*O/W+60,Z=L[k+1]+Y*O/W;Math.hypot(X,Z)<650&&o.push([X,Z,.9+r()*.3])}}}),!e.listing)for(let L=0;L<34;L++){let k=r(),q=L%4,Y=q<2?i.x0+4+k*(i.x1-i.x0-8):q===2?i.x0+3:i.x1-3,W=q<2?q?i.z1-3:i.z0+3:i.z0+4+k*(i.z1-i.z0-8);(L%5===0?o:a).push([Y,W,.85+r()*.25])}let u=s?a.filter((L,k)=>k%2===0):a,d=Ui(256,256),f=d.getContext("2d");for(let L=0;L<520;L++){let k=r()*6.283,q=Math.pow(r(),.6)*112,Y=q/112;f.save(),f.translate(128+Math.cos(k)*q,128+Math.sin(k)*q),f.rotate(r()*6.283),f.fillStyle=`hsl(${76+r()*30},${20+r()*20}%,${32+r()*32+Y*6}%)`,f.beginPath(),f.ellipse(0,0,5+r()*6,2.4+r()*2.6,0,0,6.283),f.fill(),f.restore()}let m=new Jn(d);m.colorSpace=qt,m.anisotropy=4;let x=[],g=new Lt,p=new $n,_=s?20:32;for(let L=0;L<_;L++){let k=L/_*2-1+1/_,q=L*2.39996,Y=Math.sqrt(1-k*k),W=.62+r()*.35,O=Math.cos(q)*Y*2.35*W,X=5.1+k*1.75*W,Z=Math.sin(q)*Y*2.35*W,j=new At(2.5+r(),2.5+r());j.applyQuaternion(g.setFromEuler(p.set(r()*3.14,r()*6.28,r()*3.14))),j.translate(O,X,Z);let ee=j.attributes.position,he=j.attributes.normal;for(let Pe=0;Pe<4;Pe++){let Ee=new P(ee.getX(Pe),(ee.getY(Pe)-4.3)*1.25,ee.getZ(Pe)).normalize();he.setXYZ(Pe,Ee.x,Ee.y,Ee.z)}x.push(j)}let M=$t(x),y=new On(.16,.26,4.2,6);y.translate(0,2.1,0);let w=new Tt(M,new rt({map:m,alphaTest:.42,side:Zt,roughness:.9,envMapIntensity:.4}),u.length),b=new Tt(y,new rt({color:7034947,roughness:.95}),u.length),v=new Ke,S=new Lt,C=new P(0,1,0),R=new Oe;u.forEach(([L,k,q],Y)=>{v.compose(new P(L,t(L,k),k),S.setFromAxisAngle(C,r()*6.28),new P(q,q*(.9+r()*.25),q)),w.setMatrixAt(Y,v),b.setMatrixAt(Y,v),w.setColorAt(Y,R.setHSL(.2+r()*.1,.18+r()*.2,.62+r()*.2))});let I=Ui(64,256),F=I.getContext("2d");F.lineCap="round",F.strokeStyle="#7d8a4a",F.lineWidth=4,F.beginPath(),F.moveTo(32,256),F.lineTo(32,6),F.stroke();for(let L=8;L<236;L+=5)for(let k of[-1,1]){let q=28*Math.sin(Math.PI*Math.min(.98,(L+14)/262));F.strokeStyle=`hsl(${84+r()*16},${36+r()*14}%,${30+r()*16}%)`,F.lineWidth=3.4,F.beginPath(),F.moveTo(32,L+14),F.lineTo(32+k*q,L),F.stroke()}let U=new Jn(I);U.colorSpace=qt;let A=[];for(let L=0;L<15;L++){let k=new At(1.25,3.9,1,4),q=k.attributes.position,Y=.75-L%3*.55;for(let W=0;W<q.count;W++){let O=(q.getY(W)+1.95)/3.9;q.setXYZ(W,q.getX(W),Y*O*1.7-O*O*2.1,O*3.5)}k.computeVertexNormals(),k.rotateY(L*2.39996),k.translate(0,9,0),A.push(k)}let N=$t(A),B=new On(.2,.3,9,7);B.translate(0,4.5,0);let z=new Tt(N,new rt({map:U,alphaTest:.4,roughness:.85,side:Zt}),o.length),te=new Tt(B,new rt({color:9075298,roughness:.95}),o.length);return o.forEach(([L,k,q],Y)=>{v.compose(new P(L,t(L,k),k),S.setFromAxisAngle(C,r()*6.28),new P(q,q,q)),z.setMatrixAt(Y,v),te.setMatrixAt(Y,v)}),[w,b,z,te].forEach(L=>{L.castShadow=!0,L.receiveShadow=!0}),[w,b,z,te]}function Bp(n){if(!n.coast.length&&!n.areas.some(l=>l.k==="water"))return null;let e=Ui(256,256),t=e.getContext("2d"),i=Ui(256,256),s=i.getContext("2d"),r=as("waves");s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let l=0;l<900;l++){let c=r()*256,h=r()*256,u=4+r()*18,d=s.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,`rgba(255,255,255,${.08+r()*.12})`),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.fillRect(c-u,h-u,u*2,u*2)}let a=Ip(i,3);a.repeat.set(160,160),t.fillStyle="#fff",t.fillRect(0,0,1,1);let o=new ze(new At(9e3,9e3),new rt({color:1927823,roughness:.08,metalness:.15,normalMap:a,normalScale:new le(.35,.35),envMapIntensity:1.3}));return o.rotation.x=-Math.PI/2,o.position.y=n.sea+.25,o.receiveShadow=!0,o.userData.waves=a,o}function zp(n,e){let t=[];return n.roads.forEach(i=>{if(!/^(primary|secondary|tertiary|residential|unclassified|trunk)$/.test(i.k)||i.b)return;let s=i.p,r=[],a=0;for(let o=0;o+3<s.length;o+=2){let l=Math.hypot(s[o+2]-s[o],s[o+3]-s[o+1]);r.push([s[o],s[o+1],s[o+2],s[o+3],a,l]),a+=l}a>60&&t.push({seg:r,len:a,w:i.w,main:/^(primary|secondary|trunk)$/.test(i.k)})}),t}function bu(n,e,t){e=(e%n.len+n.len)%n.len;let i=n.seg[0];for(let l of n.seg)if(e>=l[4])i=l;else break;let s=(e-i[4])/(i[5]||1),r=(i[2]-i[0])/(i[5]||1),a=(i[3]-i[1])/(i[5]||1),o=Math.min(n.w/4,2.2)*t;return[i[0]+(i[2]-i[0])*s-a*o,i[1]+(i[3]-i[1])*s+r*o,Math.atan2(-a,r)+(t<0?Math.PI:0)]}var Mu=3.4,Ps=3.1,Pp=n=>n<=0?0:Mu+(n-1)*Ps;function vu(n,e,t,i,s,r){let a=[],o=n.length/2,l=(c,h)=>(c-e)*i+(h-t)*s>=r;for(let c=0;c<o;c++){let h=n[c*2],u=n[c*2+1],d=(c+1)%o,f=n[d*2],m=n[d*2+1],x=l(h,u),g=l(f,m);if(x&&a.push(h,u),x!==g){let p=(h-e)*i+(u-t)*s-r,_=(f-e)*i+(m-t)*s-r,M=p/(p-_);a.push(h+(f-h)*M,u+(m-u)*M)}}return a}function Ec(n,e,t,i,s,r){let a=0,o=n.length/2;for(let m=0;m<o;m++){let x=(m+1)%o;a+=n[m*2]*n[x*2+1]-n[x*2]*n[m*2+1]}let l=[],c=[],h=[],u=0;for(let m=0;m<o;m++){let x=(m+1)%o,g=n[m*2],p=n[m*2+1],_=n[x*2],M=n[x*2+1],y=Math.hypot(_-g,M-p);if(y<.05)continue;let w=u/wc,b=(u+y)/wc,v=(e-i)/s,S=(t-i)/s;u+=y;let C=[[g,e,p,w,v],[_,e,M,b,v],[_,t,M,b,S],[g,t,p,w,S]];(a>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]).forEach(R=>{l.push(C[R][0],C[R][1],C[R][2]),c.push(C[R][3],C[R][4]),h.push(...r)})}let d=[];for(let m=0;m<o;m++)d.push(new le(n[m*2],n[m*2+1]));ai.triangulateShape(d,[]).forEach(([m,x,g])=>{let p=[d[m],d[x],d[g]],_=(p[1].y-p[0].y)*(p[2].x-p[0].x)-(p[1].x-p[0].x)*(p[2].y-p[0].y),M=_<0?[p[0],p[2],p[1]]:p,y=_<0?p:[p[0],p[2],p[1]];M.forEach(w=>{l.push(w.x,t,w.y),c.push(0,0),h.push(...r)}),y.forEach(w=>{l.push(w.x,e,w.y),c.push(0,0),h.push(...r)})});let f=new xt;return f.setAttribute("position",new Ye(l,3)),f.setAttribute("uv",new Ye(c,2)),f.setAttribute("color",new Ye(h,3)),f.computeVertexNormals(),f}function Hp(n,e,t){let i=n.p,s=i.length/2,r=as("apt"+e.seed),a=0,o=0;for(let Y=0;Y<s;Y++)a+=i[Y*2],o+=i[Y*2+1];a/=s,o/=s;let l=0;for(let Y=0;Y<s;Y++){let W=(Y+1)%s;l+=i[Y*2]*i[W*2+1]-i[W*2]*i[Y*2+1]}l=Math.abs(l)/2;let c=Math.max(0,Math.round(e.floor||0)),h,u=!0;n.lv?h=Math.round(n.lv):n.h?h=Math.max(1,Math.round((n.h-.4)/Ps)):(u=!1,h=e.house?2:e.top?c+1:Math.max(c+2+Math.floor(r()*3),4)),h<c+1&&(h=c+1,u=!1);let d=Pp(h-1)+(h===1?Mu:Ps),f=e.house?"plaster":r()<.5?"stone":"plaster",m=[],x=Pp(c),g=e.house?d:x+(c===0?Mu:Ps),p=[[0,x],[g,d]].filter(([Y,W])=>W-Y>.05).map(([Y,W])=>Ec(i,Y,W,.3,2*Ps,[1,1,1])),_=0,M=0;for(let Y=0;Y<s;Y++){let W=(Y+1)%s,O=i[W*2]-i[Y*2],X=i[W*2+1]-i[Y*2+1],Z=Math.hypot(O,X);Z>_&&(_=Z,M=Math.atan2(X,O))}let y=[M+Math.PI/2,M-Math.PI/2,M,M+Math.PI].map(Y=>[Math.cos(Y),Math.sin(Y)]),w=y[Math.floor(r()*2)],b=e.house?i.slice():vu(i,a,o,w[0],w[1],.6),v=!e.house&&l>320&&(e.rooms||3)<=4;if(v){let Y=y[2+Math.floor(r()*2)],W=vu(b,a,o,Y[0],Y[1],.6);W.length>=6&&(b=W)}if(!e.house){let Y=vu(i,a,o,-w[0],-w[1],-.6);Y.length>=6&&p.push(Ec(Y,x,g,.3,2*Ps,[1,1,1]))}let S=new ze($t(p.filter(Boolean)),t[f]);S.castShadow=S.receiveShadow=!0,m.push(S);let C=0,R=0,I=b.length/2;for(let Y=0;Y<I;Y++)C+=b[Y*2],R+=b[Y*2+1];C/=I,R/=I;let F=b.map((Y,W)=>W%2===0?C+(Y-C)*1.02:R+(Y-R)*1.02),U=Ec(F,x+.05,g-.05,.3,2*Ps,[1,1,1]),A=new rt({map:t[f].map,color:12103679,emissive:6970613,emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:.92}),N=new ze(U,A);N.castShadow=!0,N.userData.pulse=A,m.push(N);let B=new Ii(new ys(U,30),new ji({color:16777215,transparent:!0,opacity:.9}));m.push(B);let z=Ec(i.map((Y,W)=>W%2===0?a+(Y-a)*.98:o+(Y-o)*.98),d,d+.15,0,1,[.86,.85,.82]),te=new ze(z,new rt({color:14210510,roughness:.95,vertexColors:!0}));te.receiveShadow=!0,m.push(te);let L=(Y,W)=>{for(let O=0;O<s;O++){let X=(O+1)%s,Z=i[O*2],j=i[O*2+1],ee=i[X*2],he=i[X*2+1],Pe=(ee-Z)**2+(he-j)**2;if(!Pe)continue;let Ee=Math.max(0,Math.min(1,((Y-Z)*(ee-Z)+(W-j)*(he-j))/Pe));if(Math.hypot(Y-Z-Ee*(ee-Z),W-j-Ee*(he-j))<.12)return!0}return!1},k=(Y,W)=>{let O=!1;for(let X=0,Z=i.length-2;X<i.length;Z=X,X+=2){let j=i[X+1],ee=i[Z+1];j>W!=ee>W&&Y<(i[Z]-i[X])*(W-j)/(ee-j)+i[X]&&(O=!O)}return O},q=[];for(let Y=0;Y<I;Y++){let W=(Y+1)%I,O=b[Y*2],X=b[Y*2+1],Z=b[W*2],j=b[W*2+1],ee=Math.hypot(Z-O,j-X);if(ee<1.5)continue;let he=(O+Z)/2,Pe=(X+j)/2;if(!L(he,Pe))continue;let Ee=-(j-X)/ee,De=(Z-O)/ee;k(he+Ee*.6,Pe+De*.6)&&(Ee=-Ee,De=-De),q.push({x1:O,z1:X,x2:Z,z2:j,mx:he,mz:Pe,nx:Ee,nz:De,len:ee})}return q.sort((Y,W)=>W.len-Y.len),{meshes:m,aptMesh:N,faces:q,top:d,nF:h,fromMap:u,aBot:x,aTop:g,ax:C,az:R,area:l,aptArea:Math.abs(IM(b)),center:[a,o]}}function IM(n){let e=0;for(let t=0,i=n.length-2;t<n.length;i=t,t+=2)e+=n[i]*n[t+1]-n[t]*n[i+1];return e/2}var qp=["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],Yp=(n,e,t)=>"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+n+"/"+e+"/"+t+".png";function Zp(n,e){let t=i=>`(around:${i},${n},${e})`;return`[out:json][timeout:60];
(
 way["building"]${t(820)};
 relation["building"]["type"="multipolygon"]${t(820)};
 way["highway"]${t(880)};
 way["landuse"]${t(880)};
 way["leisure"]${t(880)};
 relation["leisure"="park"]${t(880)};
 way["natural"]${t(1260)};
 relation["natural"="water"]${t(880)};
 way["amenity"~"parking|school|university|hospital"]${t(880)};
 way["railway"~"^(rail|light_rail|tram)$"]${t(880)};
 node["natural"="tree"]${t(820)};
);
out geom tags qt;`}function $p(n,e){return`[out:json][timeout:40];
(
 nwr["natural"="beach"](around:2500,${n},${e});
 nwr["railway"~"^(station|halt|tram_stop)$"](around:3500,${n},${e});
 nwr["amenity"~"^(school|kindergarten|clinic|doctors|hospital|pharmacy)$"](around:2000,${n},${e});
 nwr["amenity"="place_of_worship"]["religion"="jewish"](around:1500,${n},${e});
 nwr["leisure"="park"](around:2000,${n},${e});
 nwr["shop"~"^(supermarket|mall)$"](around:2500,${n},${e});
);
out center tags qt;`}var Dn=n=>Math.round(n*10)/10;function kp(n,e){let t=Math.cos(n*Math.PI/180)*111320,i=110540;return{to:(s,r)=>[(r-e)*t,-(s-n)*i],back:(s,r)=>[n-r/i,e+s/t]}}function Vp(n){return n.type==="way"&&n.geometry?[n.geometry.map(e=>[e.lat,e.lon])]:n.type==="relation"&&n.members?n.members.filter(e=>e.role!=="inner"&&e.geometry).map(e=>e.geometry.map(t=>[t.lat,t.lon])):[]}function Gp(n){let e=0;for(let t=0,i=n.length-2;t<n.length;i=t,t+=2)e+=n[i]*n[t+1]-n[t]*n[i+1];return e/2}function LM(n){let e=0,t=0,i=n.length/2;for(let s=0;s<n.length;s+=2)e+=n[s],t+=n[s+1];return[e/i,t/i]}function Eu(n,e,t){let i=!1;for(let s=0,r=t.length-2;s<t.length;r=s,s+=2){let a=t[s+1],o=t[r+1];a>e!=o>e&&n<(t[r]-t[s])*(e-a)/(o-a)+t[s]&&(i=!i)}return i}var Wp={motorway:16,trunk:14,primary:12,secondary:10,tertiary:8.5,unclassified:6.5,residential:6.5,living_street:5,service:4,pedestrian:5,footway:2.4,path:2,cycleway:2.2,steps:2.2,track:3};function NM(n){return n.natural==="water"||n.landuse==="reservoir"||n.leisure==="swimming_pool"?"water":n.natural==="beach"||n.natural==="sand"?"sand":/^(park|garden|playground|dog_park)$/.test(n.leisure||"")||/^(grass|village_green|recreation_ground|meadow|cemetery)$/.test(n.landuse||"")||n.natural==="grassland"?"grass":n.leisure==="pitch"||n.leisure==="stadium"||n.leisure==="sports_centre"?"pitch":n.natural==="wood"||n.landuse==="forest"||n.natural==="scrub"||n.landuse==="orchard"?"wood":n.amenity==="parking"?"parking":n.amenity==="school"||n.amenity==="university"||n.amenity==="hospital"?"campus":/^(commercial|retail)$/.test(n.landuse||"")?"commercial":n.landuse==="industrial"?"industrial":n.landuse==="construction"||n.landuse==="brownfield"?"construction":n.landuse==="residential"?"residential":null}function Xp(n){let e=r=>{let a=parseFloat(String(r||"").replace(",","."));return isFinite(a)?a:null},t=e(n.height)||e(n["building:height"]),i=e(n["building:levels"]),s=e(n.min_height)||(e(n["building:min_level"])||0)*3.1;return{h:t,lv:i,mh:s}}var UM=[["beach","\u05D7\u05D5\u05E3 \u05D4\u05D9\u05DD",n=>n.natural==="beach"],["rail","\u05EA\u05D7\u05E0\u05EA \u05E8\u05DB\u05D1\u05EA",n=>(n.railway==="station"||n.railway==="halt")&&n.station!=="light_rail"&&n.station!=="subway"],["lrt","\u05E8\u05DB\u05D1\u05EA \u05E7\u05DC\u05D4",n=>n.railway==="tram_stop"||n.station==="light_rail"||n.light_rail==="yes"],["school","\u05D1\u05D9\u05EA \u05E1\u05E4\u05E8",n=>n.amenity==="school"],["kinder","\u05D2\u05DF \u05D9\u05DC\u05D3\u05D9\u05DD",n=>n.amenity==="kindergarten"],["park","\u05E4\u05D0\u05E8\u05E7",n=>n.leisure==="park"],["super","\u05E1\u05D5\u05E4\u05E8\u05DE\u05E8\u05E7\u05D8",n=>n.shop==="supermarket"],["mall","\u05DE\u05E8\u05DB\u05D6 \u05E7\u05E0\u05D9\u05D5\u05EA",n=>n.shop==="mall"],["clinic","\u05E7\u05D5\u05E4\u05EA \u05D7\u05D5\u05DC\u05D9\u05DD / \u05DE\u05E8\u05E4\u05D0\u05D4",n=>n.amenity==="clinic"||n.amenity==="doctors"||n.healthcare==="clinic"],["hospital","\u05D1\u05D9\u05EA \u05D7\u05D5\u05DC\u05D9\u05DD",n=>n.amenity==="hospital"],["syn","\u05D1\u05D9\u05EA \u05DB\u05E0\u05E1\u05EA",n=>n.amenity==="place_of_worship"&&n.religion==="jewish"],["pharm","\u05D1\u05D9\u05EA \u05DE\u05E8\u05E7\u05D7\u05EA",n=>n.amenity==="pharmacy"]],FM={beach:"\u2248",rail:"M",lrt:"M",school:"\u270E",kinder:"\u270E",park:"\u2663",super:"\u25C6",mall:"\u25C6",clinic:"+",hospital:"+",syn:"\u2721",pharm:"+"},OM=/^(yes|apartments|residential|house|detached|semidetached_house|terrace|dormitory)$/;function BM(n){let e=0;for(let t of String(n))e=e*31+t.charCodeAt(0)|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zM(n,e){if(!n.length)return null;if(e.precise){let a=n.find(l=>Eu(0,0,l.p));if(a)return a;let o=null;if(n.forEach(l=>{l.d<70&&(!o||l.d<o.d)&&(o=l)}),o)return o}let t=BM("subj"+e.seed),i=!!e.house,s=(e.floor||0)+1,r=null;return n.forEach(a=>{if(a.d>320||!OM.test(a.t||"yes")||!(i?a.a>70&&a.a<450:a.a>160&&a.a<1800)||!i&&a.t&&/^(house|detached|semidetached_house|terrace)$/.test(a.t))return;let l=a.d+t()*140;a.lv&&(l+=a.lv<s?400:e.top?Math.abs(a.lv-s)*40:Math.abs(a.lv-Math.max(s+2,5))*6),(!r||l<r.s)&&(r={...a,s:l})}),r||n.reduce((a,o)=>o.a>60&&o.d<a.d?o:a,{d:1e9})}function jp(n,e){let t=kp(e.lat,e.lon),i=[];for(let h of n.elements){let u=h.tags||{};u.building&&Vp(h).forEach(d=>{let f=d.flatMap(([M,y])=>t.to(M,y));if(f.length<8)return;f[0]===f[f.length-2]&&f[1]===f[f.length-1]&&(f=f.slice(0,-2));let[m,x]=LM(f),g=Math.abs(Gp(f)),{lv:p,h:_}=Xp(u);i.push({el:h,p:f,cx:m,cz:x,a:g,d:Math.hypot(m,x),t:u.building,lv:p,h:_})})}let s=zM(i,e),[r,a]=s&&s.p?t.back(s.cx,s.cz):[e.lat,e.lon];t=kp(r,a);let o={id:"L"+e.seed,lat:+r.toFixed(6),lon:+a.toFixed(6),buildings:[],roads:[],areas:[],trees:[],rail:[],coast:[],pois:[],subject:null},l=h=>h.map(Dn),c=h=>h.some((u,d)=>d%2===0&&Math.hypot(u,h[d+1])<560);for(let h of n.elements){let u=h.tags||{},d=Vp(h).map(f=>f.flatMap(([m,x])=>t.to(m,x)));if(d.length)if(u.building||u["building:part"]){if(u["building:part"]&&!u.building)continue;d.forEach(f=>{if(f.length<8||!c(f))return;if(f[0]===f[f.length-2]&&f[1]===f[f.length-1]&&(f=f.slice(0,-2)),Gp(f)>0){let _=[];for(let M=f.length-2;M>=0;M-=2)_.push(f[M],f[M+1]);f=_}let{h:m,lv:x,mh:g}=Xp(u),p={p:l(f)};if(m&&(p.h=Dn(m)),x&&(p.lv=x),g&&(p.mh=Dn(g)),u.building&&u.building!=="yes"&&(p.t=u.building),s&&h===s.el&&!o.subject){p.name=u.name||"",p.addr=[u["addr:street"],u["addr:housenumber"]].filter(Boolean).join(" "),o.subject=p;return}o.buildings.push(p)})}else if(u.highway){let f=u.width&&parseFloat(u.width)||(u.lanes?Math.max(Wp[u.highway]||6,+u.lanes*3.2):Wp[u.highway]);if(!f||u.area==="yes")continue;d.forEach(m=>{c(m)&&o.roads.push({p:l(m),k:u.highway,w:Dn(f),b:u.bridge==="yes"?1:0,l:u.layer?+u.layer:0})})}else if(u.natural==="coastline")d.forEach(f=>o.coast.push(l(f)));else if(u.railway)d.forEach(f=>c(f)&&o.rail.push({p:l(f),k:u.railway}));else if(u.natural==="tree_row")d.forEach(f=>{for(let m=0;m+3<f.length;m+=2){let x=Math.hypot(f[m+2]-f[m],f[m+3]-f[m+1]);for(let g=0;g<x;g+=8){let p=f[m]+(f[m+2]-f[m])*g/x,_=f[m+1]+(f[m+3]-f[m+1])*g/x;Math.hypot(p,_)<560&&o.trees.push(Dn(p),Dn(_))}}});else{let f=NM(u);f&&d.forEach(m=>{m.length>=6&&c(m)&&o.areas.push({p:l(m),k:f})})}}for(let h of n.elements)if(h.type==="node"&&h.tags&&h.tags.natural==="tree"){let[u,d]=t.to(h.lat,h.lon);Math.hypot(u,d)<560&&o.trees.push(Dn(u),Dn(d))}return o.pr=t,o}function Jp(n,e){let t=n.pr;for(let[i,s,r]of UM){let a=null;for(let o of e.elements||[]){let l=o.tags||{};if(!r(l))continue;let c=o.center||(o.lat?{lat:o.lat,lon:o.lon}:null);if(!c)continue;let[h,u]=t.to(c.lat,c.lon),d=Math.hypot(h,u);(!a||d<a.d)&&(a={k:i,i:FM[i],c:s,n:l["name:he"]||l.name||s,d:Math.round(d),x:Dn(h),z:Dn(u)})}a&&n.pois.push(a)}n.pois.sort((i,s)=>i.d-s.d)}async function Kp(n,e,t=101,i=12){let a=new Map,o=(f,m)=>{let x=f+"/"+m;return a.has(x)||a.set(x,e(14,f,m)),a.get(x)},l=(f,m)=>{let x=f*Math.PI/180;return[(m+180)/360*16384*256,(1-Math.asinh(Math.tan(x))/Math.PI)/2*16384*256]},c=async(f,m)=>{let[x,g]=l(f,m),p=Math.floor(x-.5),_=Math.floor(g-.5),M=x-.5-p,y=g-.5-_,w=async(R,I)=>{let F=await o(Math.floor(R/256),Math.floor(I/256)),U=(I%256*256+R%256)*4;return F[U]*256+F[U+1]+F[U+2]/256-32768},b=await w(p,_),v=await w(p+1,_),S=await w(p,_+1),C=await w(p+1,_+1);return(b*(1-M)+v*M)*(1-y)+(S*(1-M)+C*M)*y},h=(t-1)*i/2,u=await c(n.lat,n.lon),d=[];for(let f=0;f<t;f++)for(let m=0;m<t;m++){let[x,g]=n.pr.back(m*i-h,f*i-h);d.push(Dn(await c(x,g)-u))}n.terrain={n:t,step:i,h:d},n.e0=Dn(u),n.sea=Dn(-u)}function Qp(n){n.terrain={n:2,step:1200,h:[0,0,0,0]},n.e0=0,n.sea=-4}var Fi={approved:{he:"\u05DE\u05D0\u05D5\u05E9\u05E8\u05EA",c:1874542},deposit:{he:"\u05D1\u05D4\u05E4\u05E7\u05D3\u05D4",c:14916122},planning:{he:"\u05D1\u05EA\u05DB\u05E0\u05D5\u05DF",c:4023280},renew:{he:"\u05D4\u05EA\u05D7\u05D3\u05E9\u05D5\u05EA \u05E2\u05D9\u05E8\u05D5\u05E0\u05D9\u05EA",c:10506198},site:{he:"\u05D1\u05D1\u05E0\u05D9\u05D9\u05D4",c:14698554}},wu=590,kM=(n,e)=>{let t=Math.hypot(n,e);return t>wu?[n*wu/t,e*wu/t]:[n,e]};function Tu(n,e){return n.map(([t,i])=>kM(...e.to(i,t)))}function Cu(n){let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=(n[i][0]+n[t][0])*(n[i][1]-n[t][1]);return Math.abs(e/2)}function Au(n,e,t,i,s){let r=[],a=[],o=new Oe(i).lerp(new Oe(16777215),.35),l=[];for(let u=0;u<n.length-1;u++){let[d,f]=n[u],[m,x]=n[u+1],g=Math.hypot(m-d,x-f),p=Math.max(1,Math.ceil(g/8));for(let _=0;_<p;_++){if(s&&_%2)continue;let M=_/p,y=(_+1)/p,w=d+(m-d)*M,b=f+(x-f)*M,v=d+(m-d)*y,S=f+(x-f)*y,C=e(w,b)+.3,R=e(v,S)+.3;r.push(w,C,b,v,R,S,v,R+t,S,w,C,b,v,R+t,S,w,C+t,b);for(let I of[1,1,0,1,0,0])a.push(o.r,o.g,o.b,I);l.push(w,C+.5,b,v,R+.5,S)}}let c=new xt;c.setAttribute("position",new Ye(r,3)),c.setAttribute("color",new Ye(a,4));let h=new ze(c,new Ht({vertexColors:!0,transparent:!0,opacity:.42,side:Zt,depthWrite:!1,fog:!0,toneMapped:!1}));return h.renderOrder=3,[h,VM(n,e,i,s)]}function VM(n,e,t,i,s=2.4){let r=[];for(let l=0;l<n.length-1;l++){let[c,h]=n[l],[u,d]=n[l+1],f=Math.hypot(u-c,d-h);if(f<.1)continue;let m=-(d-h)/f*s/2,x=(u-c)/f*s/2,g=Math.max(1,Math.ceil(f/6));for(let p=0;p<g;p++){if(i&&p%2)continue;let _=p/g,M=(p+1)/g,y=c+(u-c)*_,w=h+(d-h)*_,b=c+(u-c)*M,v=h+(d-h)*M,S=e(y,w)+.6,C=e(b,v)+.6;r.push(y+m,S,w+x,b+m,C,v+x,b-m,C,v-x,y+m,S,w+x,b-m,C,v-x,y-m,S,w-x)}}let a=new xt;a.setAttribute("position",new Ye(r,3));let o=new ze(a,new Ht({color:t,transparent:!0,opacity:.85,depthTest:!1,depthWrite:!1,side:Zt,fog:!1}));return o.renderOrder=6,o.userData.ribbon=!0,o}function GM(n,e,t,i){let s=Cu(n);if(s<300||!t)return[];let r=Math.max(4,Math.min(48,Math.round(t*115/(s*.35)/1))),a=r*3.1,o=new Ji(n.map(([d,f])=>new le(d,-f))),l=new Ss(o,{depth:a,bevelEnabled:!1});l.rotateX(-Math.PI/2);let c=1e9;n.forEach(([d,f])=>c=Math.min(c,e(d,f))),l.translate(0,c,0);let h=new ze(l,new Ht({color:i,transparent:!0,opacity:.13,depthWrite:!1,side:Zt})),u=new Ii(new ys(l,30),new ji({color:i,transparent:!0,opacity:.6}));return h.renderOrder=u.renderOrder=4,h.userData.floors=r,[h,u]}var Ru=n=>{let e=0,t=0;return n.forEach(i=>{e+=i[0],t+=i[1]}),[e/n.length,t/n.length]};function em(n,e){let t=[];return(n.sites||[]).concat(n.permits||[]).forEach(i=>{if(!/תחילת עבודות|עפר|יסודות|שלד|בבניה|OSM/.test(i.stage||"")||/גמר שלד|גמר בניה/.test(i.stage||""))return;let s=i.g[0].map(([c,h])=>e.to(h,c)),r=Cu(s),[a,o]=Ru(s),l=Math.hypot(a,o);r<350||r>6e4||l>520||t.some(c=>Math.hypot(c.x-a,c.z-o)<70)||t.push({x:a,z:o,A:r,d:l,h:Math.min(62,34+Math.sqrt(r)*.35)})}),t.sort((i,s)=>i.d-s.d).slice(0,9)}function tm(n,e,t){let i={plans:new Yt,renew:new Yt,sites:new Yt},s=[];return(n.plans||[]).forEach(r=>{let a=Fi[r.ph]||Fi.planning;r.g.forEach((o,l)=>{let c=Tu(o,e);if(!(c.length<4)&&!(Cu(c)>35e4)&&(Au(c,t,r.ph==="approved"?24:r.ph==="deposit"?20:16,a.c,r.ph==="planning").forEach(h=>i.plans.add(h)),!l&&r.du>0)){let[h,u]=Ru(c);s.push({layer:"plans",x:h,z:u,y:t(h,u)+30,cls:"pln ph-"+r.ph,html:"<b>"+r.du.toLocaleString("he-IL")+" \u05D9\u05D7\u05F4\u05D3</b><small>"+a.he+"</small>",w:r.du})}})}),(n.renewal||[]).forEach(r=>{r.g.forEach((a,o)=>{let l=Tu(a,e);if(!(l.length<4)&&(Au(l,t,26,Fi.renew.c).forEach(c=>i.renew.add(c)),!o)){let c=GM(l,t,r.total||r.add||0,Fi.renew.c);c.forEach(f=>i.renew.add(f));let[h,u]=Ru(l),d=c[0]?c[0].userData.floors:0;s.push({layer:"renew",x:h,z:u,y:t(h,u)+(d?d*3.1+6:16),cls:"rnw",html:"<b>"+WM(r.name)+"</b><small>+"+(r.add||0).toLocaleString("he-IL")+" \u05D9\u05D7\u05F4\u05D3"+(d?" \xB7 \u05E0\u05E4\u05D7 \u05DE\u05E9\u05D5\u05E2\u05E8 ~"+d+" \u05E7\u05D5\u05DE\u05D5\u05EA":"")+"</small>",w:1e6+(r.add||0)})}})}),(n.sites||[]).concat(n.permits||[]).forEach(r=>{r.g.forEach(a=>{let o=Tu(a,e);o.length<4||Au(o,t,9,r.t38?13208090:Fi.site.c,!0).forEach(l=>i.sites.add(l))})}),s.sort((r,a)=>a.w-r.w),{L:i,tags:s.slice(0,10)}}function WM(n){return String(n||"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var zn={time:{value:0},wind:{value:1},cloud:{value:.3},day:{value:1}},qM=`
float lfH(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float lfN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(lfH(i),lfH(i+vec2(1,0)),f.x), mix(lfH(i+vec2(0,1)),lfH(i+vec2(1,1)),f.x), f.y); }
float lfC(vec2 p){ return lfN(p)*.55 + lfN(p*2.1+7.)*.3 + lfN(p*4.3+3.)*.15; }`;function Ac(n){!n||n.userData.cloud||(n.userData.cloud=!0,n.onBeforeCompile=e=>{e.uniforms.lfT=zn.time,e.uniforms.lfK=zn.cloud,e.uniforms.lfD=zn.day,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 lfW;`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 lw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        lw = instanceMatrix * lw;
      #endif
      lfW = (modelMatrix * lw).xz; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 lfW; uniform float lfT, lfK, lfD;`+qM).replace("#include <color_fragment>",`#include <color_fragment>
      { float c = lfC(lfW / 260. + vec2(lfT * .021, lfT * .008)); float e = .68 - lfK * .34; diffuseColor.rgb *= 1. - .34 * lfD * smoothstep(e - .09, e + .11, c); }`)},n.customProgramCacheKey=()=>"lf-cloud",n.needsUpdate=!0)}function Pu(n,e){n.onBeforeCompile=t=>{t.uniforms.lfT=zn.time,t.uniforms.lfWd=zn.wind,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float lfT, lfWd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      { float ph = instanceMatrix[3].x * .13 + instanceMatrix[3].z * .11; float a = max(0., position.y - 2.) * ${e.toFixed(3)} * lfWd;
        transformed.x += (sin(lfT * 1.3 + ph) + .4 * sin(lfT * 3.1 + ph * 2. + position.y)) * a;
        transformed.z += (cos(lfT * 1.1 + ph) + .3 * sin(lfT * 2.7 + ph + position.x)) * a * .7; }
      #endif`)},n.customProgramCacheKey=()=>"lf-sway"+e,n.needsUpdate=!0}var Is=(n,e)=>{let t=n.attributes.position.count,i=new Float32Array(t*3),s=new Oe(e);for(let r=0;r<t;r++)i.set([s.r,s.g,s.b],r*3);return n.setAttribute("color",new Jt(i,3)),n},kt=(n,e,t,i,s,r,a)=>{let o=new Ft(n,e,t);return o.translate(i,s,r),a==null?o:Is(o,a)},Za=new P(0,1,0);function nm(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,0,32,32,32);return n.forEach(([s,r])=>i.addColorStop(s,`rgba(255,255,255,${r})`)),t.fillStyle=i,t.fillRect(0,0,64,64),new Jn(e)}function Iu(){let n=(t,i,s,r=0)=>{let a=new Ss(new Ji(t.map(o=>new le(o[0],o[1]))),{depth:i,bevelEnabled:!1});return a.translate(0,0,-i/2+r),a.deleteAttribute("uv"),Is(a,s)},e=[n([[-2.12,.32],[2.05,.32],[2.15,.52],[2.08,.74],[1.15,.9],[-1.7,.94],[-2.12,.86],[-2.18,.55]],1.78,16777215),n([[-1.75,.92],[1.2,.88],[.42,1.38],[-1.15,1.4]],1.56,1581098),n([[-1.18,1.39],[.44,1.37],[.3,1.45],[-1.02,1.47]],1.44,16777215),n([[-.42,.93],[-.32,.93],[-.36,1.4],[-.46,1.4]],1.6,16777215),n([[2.1,.58],[2.17,.58],[2.1,.72],[2.03,.72]],1.5,15921124),n([[-2.2,.62],[-2.14,.62],[-2.12,.8],[-2.18,.8]],1.6,8197394)];for(let t of[-1.35,1.35])for(let i of[-.82,.82]){let s=new On(.32,.32,.22,8);s.rotateX(Math.PI/2),s.translate(t,.32,i),e.push(Is(s,1382170))}return $t(e.map(t=>(t.deleteAttribute("uv"),t.index?t.toNonIndexed():t)))}var Tc=[16053492,16053492,2303533,10396845,10396845,8003364,2969482,14078406,4935509,3493994,12172998];function im({D:n,P:e,hAt:t,plot:i,lanes:s,along:r,cars:a,mobile:o,reduced:l,top:c}){let h=new Yt,u=as("life"+e.id),d=new Ke,f=new Lt,m=new P(1,1,1),x=new P,g=new Oe,p=(W,O)=>!e.listing&&W>i.x0-4&&W<i.x1+4&&O>i.z0-4&&O<i.z1+4,_=new Map,M=(W,O)=>Math.round(W/12)+":"+Math.round(O/12);s.forEach((W,O)=>W.seg.forEach(X=>{for(let Z=0;Z<=X[5];Z+=5){let j=X[0]+(X[2]-X[0])*Z/(X[5]||1),ee=X[1]+(X[3]-X[1])*Z/(X[5]||1),he=M(j,ee);_.has(he)||_.set(he,[]),_.get(he).push([j,ee,O,W.w])}}));let y=(W,O,X,Z)=>{for(let j=-1;j<=1;j++)for(let ee=-1;ee<=1;ee++)for(let he of _.get(M(W+j*12,O+ee*12))||[])if(he[2]!==X&&Math.hypot(he[0]-W,he[1]-O)<he[3]/2+Z)return!0;return!1},w=s.map((W,O)=>({l:W,i:O})).filter(({l:W})=>W.seg.some(O=>Math.hypot(O[0],O[1])<480)),b=o?200:330,v=[];if(w.forEach(({l:W,i:O})=>{if(!W.main)for(let X of[1,-1])for(let Z=9;Z<W.len-9;Z+=5.9){if(u()<.34)continue;let[j,ee,he]=r(W,Z,X),Pe=Math.cos(he),Ee=-Math.sin(he),De=Math.max(W.w/2-1,Math.min(W.w/4,2.2)+2)-Math.min(W.w/4,2.2),He=j-Ee*De,re=ee+Pe*De;Math.hypot(He,re)>b||p(He,re)||y(He,re,O,5)||v.push([He,re,he])}}),v.length){let W=new Tt(Iu(),new rt({vertexColors:!0,roughness:.32,metalness:.4}),v.length);v.forEach(([O,X,Z],j)=>{W.setMatrixAt(j,d.compose(x.set(O,t(O,X)+.02,X),f.setFromAxisAngle(Za,Z+(u()-.5)*.05),m)),W.setColorAt(j,g.set(Tc[Math.floor(u()*Tc.length)]))}),W.castShadow=W.receiveShadow=!0,h.add(W)}let S=[],C=w.filter(({l:W})=>W.seg.some(O=>Math.hypot(O[0],O[1])<300)),R=C.length?o?90:240:0,I=null;if(R){let W=ee=>kt(.17,.82,.16,0,.41,ee,3093568),O=new Kr(.21,.42,3,8);O.translate(0,1.13,0),Is(O,16777215);let X=new Di(.13,8,6);X.translate(0,1.62,0),Is(X,12159592);let Z=new Di(.138,8,4,0,6.3,0,1.5);Z.translate(-.015,1.64,0),Is(Z,2760730),I=new Tt($t([W(-.1),W(.1),O,X,Z].map(ee=>ee.toNonIndexed())),new rt({vertexColors:!0,roughness:.85}),R);let j=[14209992,3824256,11027260,5073746,14921803,2106412,9203614,15790318,6258581];for(let ee=0;ee<R;ee++){let{l:he}=C[Math.floor(u()*C.length)],Pe=u()<.5?1:-1;S.push({l:he,side:Pe,dir:u()<.5?1:-1,s:u()*he.len,v:1+u()*.6,o:he.w/2+1.2+u()*1.3-Math.min(he.w/4,2.2),h:.92+u()*.16,p:u()*6}),I.setColorAt(ee,g.set(j[Math.floor(u()*j.length)]))}I.castShadow=!0,I.frustumCulled=!1,h.add(I)}let F=[];if(a){let W=[kt(.08,.16,.34,2.16,.68,-.62,16773328),kt(.08,.16,.34,2.16,.68,.62,16773328),kt(.08,.14,.36,-2.16,.74,-.62,16722456),kt(.08,.14,.36,-2.16,.74,.62,16722456)],O=new Tt($t(W),new Ht({vertexColors:!0,toneMapped:!1}),a.count),X=new At(13,6);X.rotateX(-Math.PI/2),X.translate(8,.16,0);let Z=new Tt(X,new Ht({map:nm([[0,.9],[.4,.35],[1,0]]),color:16769712,transparent:!0,opacity:.34,blending:ss,depthWrite:!1}),a.count);[O,Z].forEach(j=>{j.instanceMatrix=a.instanceMatrix,j.frustumCulled=!1,j.visible=!1,h.add(j),F.push(j)})}let U=[];if(w.forEach(({l:W,i:O})=>{let X=1;for(let Z=12;Z<W.len-6;Z+=27){X=-X;let[j,ee,he]=r(W,Z,X),Pe=Math.cos(he),Ee=-Math.sin(he),De=W.w/2+.7-Math.min(W.w/4,2.2),He=j-Ee*De,re=ee+Pe*De;Math.hypot(He,re)>(o?260:460)||p(He,re)||y(He,re,O,1)||U.push([He,re,he])}}),U.length){let W=new On(.06,.1,7.2,6);W.translate(0,3.6,0);let O=kt(.09,.09,1.7,0,7.15,-.8),X=new Tt($t([W,O]),new rt({color:5593439,roughness:.6,metalness:.5}),U.length),Z=new Tt(kt(.26,.1,.7,0,7.06,-1.5),new Ht({color:16767392,toneMapped:!1}),U.length),j=new At(17,17);j.rotateX(-Math.PI/2),j.translate(0,.2,-2);let ee=new Tt(j,new Ht({map:nm([[0,.85],[.35,.4],[1,0]]),color:16758627,transparent:!0,opacity:.4,blending:ss,depthWrite:!1}),U.length);U.forEach(([he,Pe,Ee],De)=>{d.compose(x.set(he,t(he,Pe),Pe),f.setFromAxisAngle(Za,Ee),m),X.setMatrixAt(De,d),Z.setMatrixAt(De,d),ee.setMatrixAt(De,d)}),X.castShadow=!0,Z.visible=ee.visible=!1,h.add(X,Z,ee),F.push(Z,ee)}let A=null,N=[];if(!l){let W=new xt;W.setAttribute("position",new Ye([.5,0,0,-.35,0,0,0,0,1.15,.5,0,0,0,0,-1.15,-.35,0,0],3)),W.computeVertexNormals();let O=new Ht({color:15922164,side:Zt});O.onBeforeCompile=X=>{X.uniforms.lfT=zn.time,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform float lfT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(position.z) * sin(lfT * 7. + float(gl_InstanceID) * 1.7) * .55;`)},A=new Tt(W,O,16),A.frustumCulled=!1,h.add(A);for(let X=0;X<16;X++)N.push({f:X<9?0:1,r:60+u()*26,a:u()*.7,y:u()*9,w:.1+u()*.01})}let B=[];(n.coast||[]).forEach(W=>{for(let O=0;O+3<W.length;O+=2){let X=W[O+2]-W[O],Z=W[O+3]-W[O+1],j=Math.hypot(X,Z);if(j<12||B.length>8||u()<.55)continue;let ee=180+u()*420,he=W[O]-Z/j*ee,Pe=W[O+1]+X/j*ee;t(he,Pe)<(n.sea||0)+1.2&&B.push({x:he,z:Pe,a:u()*6.28,p:u()*6})}});let z=null;if(B.length){let W=kt(6.5,.9,2,0,.35,0,16777215),O=kt(.12,9,.12,.4,5,0,14211288),X=new xt;X.setAttribute("position",new Ye([.3,1.4,0,.3,9.2,0,-3,1.4,.5,.6,9,0,.6,1.4,0,3.2,1.3,.3],3)),X.setAttribute("uv",new Ye(new Array(12).fill(0),2)),X.computeVertexNormals(),Is(X,16513780),z=new Tt($t([W.toNonIndexed(),O.toNonIndexed(),X]),new rt({vertexColors:!0,roughness:.7,side:Zt}),B.length),z.frustumCulled=!1,h.add(z)}let te=null,L=0;w.forEach(({l:W})=>W.seg.forEach(O=>{if(O[5]<24)return;let X=Math.hypot((O[0]+O[2])/2,(O[1]+O[3])/2),Z=Math.min(W.len,300)/(60+X);if(Z<=L)return;L=Z;let j=(O[2]-O[0])/O[5],ee=(O[3]-O[1])/O[5],he=.4,Pe=O[0]-ee*he,Ee=O[1]+j*he,De=O[0]+j*45,He=O[1]+ee*45;te={x:Pe,z:Ee,y:t(Pe,Ee),tx:De,tz:He,ty:t(De,He)}}));let k=0,q=[],Y={group:h,spot:te,stats:{parked:v.length,people:R,lamps:U.length,boats:B.length,cranes:0},setNight(W){k=W;let O=W>.35;F.forEach(X=>{X.visible=O}),I&&(I.count=Math.round(R*(1-.65*W))),A&&(A.visible=W<.6),q.forEach(X=>{X.userData.lamp.visible=O})},addCranes(W){W.forEach(({x:O,z:X,h:Z})=>{let j=YM(Z,u);j.position.set(O,t(O,X),X),j.userData.jib.rotation.y=u()*6.28,h.add(j),q.push(j)}),Y.stats.cranes=q.length,Y.setNight(k)},update(W,O){let X=O/1e3;if(l||(zn.time.value+=W),I&&!l||I&&!I.userData.set){I.userData.set=!0;for(let Z=0;Z<I.count;Z++){let j=S[Z];j.s+=j.v*j.dir*W*j.side;let[ee,he,Pe]=r(j.l,j.s,j.side),Ee=Math.cos(Pe),De=-Math.sin(Pe),He=ee-De*j.o,re=he+Ee*j.o;d.compose(x.set(He,t(He,re)+Math.abs(Math.sin(X*j.v*4.4+j.p))*.05,re),f.setFromAxisAngle(Za,j.dir>0?Pe:Pe+Math.PI),m.set(j.h,j.h,j.h)),I.setMatrixAt(Z,d)}m.set(1,1,1),I.instanceMatrix.needsUpdate=!0}A&&A.visible&&(N.forEach((Z,j)=>{let ee=X*Z.w+Z.a+Z.f*2.4,he=Z.f?-70:30,Pe=Z.f?60:-40,Ee=Z.r+Z.f*40;d.compose(x.set(he+Math.cos(ee)*Ee,c+24+Z.f*14+Z.y+Math.sin(X*.5+j)*2.5,Pe+Math.sin(ee)*Ee),f.setFromAxisAngle(Za,-ee-Math.PI/2),m),A.setMatrixAt(j,d)}),A.instanceMatrix.needsUpdate=!0),z&&(B.forEach((Z,j)=>{l||(Z.x+=Math.cos(Z.a)*W*.9,Z.z-=Math.sin(Z.a)*W*.9,Z.a+=W*.004),f.setFromAxisAngle(Za,Z.a),d.compose(x.set(Z.x,(n.sea||0)+.25+Math.sin(X*.9+Z.p)*.16,Z.z),f,m),z.setMatrixAt(j,d)}),z.instanceMatrix.needsUpdate=!0),l||q.forEach((Z,j)=>{Z.userData.jib.rotation.y+=W*.05*Math.sin(X*.07+j*1.9),Z.userData.hook.position.x=14+9*Math.sin(X*.11+j),Z.userData.hook.scale.y=.5+.35*Math.sin(X*.17+j*2.3),Z.userData.lamp.material.opacity=.35+.65*(Math.sin(X*2.4+j)>0?1:0)})}};return Y}function YM(n,e){let t=new Yt,i=new rt({color:e()<.7?14853404:13191728,roughness:.6,metalness:.3}),s=new rt({color:6053990,roughness:.8}),r=[],a=.8;for(let g of[-a,a])for(let p of[-a,a])r.push(kt(.16,n,.16,g,n/2,p));for(let g=0;g<n-2;g+=3)for(let p of[-1,1]){let _=kt(.09,3.4,.09,0,0,0);_.rotateZ(.5*(g/3%2?1:-1)),_.translate(0,g+1.5,p*a),r.push(_);let M=kt(.09,3.4,.09,0,0,0);M.rotateX(.5*(g/3%2?1:-1)),M.translate(p*a,g+1.5,0),r.push(M)}let o=new ze($t(r),i);o.castShadow=!0;let l=new Yt;l.position.y=n;let c=[kt(34,.16,.16,15,0,-.6),kt(34,.16,.16,15,0,.6),kt(33,.14,.14,14.5,1.3,0),kt(11,.4,1.4,-6.5,0,0),kt(.4,6,.4,0,3,0)];for(let g=0;g<30;g+=2){let p=kt(.09,1.7,.09,0,0,0);p.rotateZ(g%4?.8:-.8),p.translate(g+1,.65,.3),c.push(p)}let h=(g,p,_,M)=>{let y=Math.hypot(_-g,M-p),w=kt(y,.08,.08,0,0,0);return w.rotateZ(Math.atan2(M-p,_-g)),w.translate((g+_)/2,(p+M)/2,0),w};c.push(h(0,6,22,1.3),h(0,6,-11,.2));let u=new ze($t(c),i);u.castShadow=!0;let d=new ze(kt(2.4,2.2,1.5,-10.5,-.9,0),s),f=new ze(kt(1.5,1.7,1.3,1.4,-1,1.1),s),m=new Yt;m.add(new ze(kt(.07,20,.07,0,-10,0),s),new ze(kt(1.6,.9,.9,0,-20.4,0),i));let x=new ze(new Di(.45,8,6),new Ht({color:16722458,transparent:!0,toneMapped:!1}));return x.position.y=6.4,l.add(u,d,f,m,x),t.add(o,l),t.userData={jib:l,hook:m,lamp:x},t}function sm(){let e=new Float32Array(15600),t=new Float32Array(2600*2);for(let a=0;a<2600;a++){let o=Math.random(),l=Math.random(),c=Math.random();e.set([o,l,c,o,l,c],a*6),t[a*2+1]=1}let i=new xt;i.setAttribute("position",new Jt(e,3)),i.setAttribute("e",new Jt(t,1));let s=new Mt({transparent:!0,depthWrite:!1,uniforms:{t:zn.time,c:{value:new P},a:{value:.3}},vertexShader:"attribute float e; uniform float t; uniform vec3 c; varying float o; void main(){ vec3 B=vec3(120.,70.,120.); vec3 q=position*B; q.y-=t*62.; q=mod(q-c,B)-B*.5+c; q.y+=e*1.7; q.x+=e*.2; o=e; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }",fragmentShader:"uniform float a; varying float o; void main(){ gl_FragColor=vec4(.78,.84,.9,a*(1.-o*.7)); }"}),r=new Ii(i,s);return r.frustumCulled=!1,r.renderOrder=9,r}function $a(){let n=new Date,e={};new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jerusalem",hour12:!1,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(n).forEach(o=>{e[o.type]=+o.value});let t=e.hour%24+e.minute/60,i=Math.round((Date.UTC(e.year,e.month-1,e.day,e.hour%24,e.minute)-Math.floor(n/6e4)*6e4)/36e5),s=Math.floor((Date.UTC(e.year,e.month-1,e.day)-Date.UTC(e.year,0,0))/864e5),r=2*Math.PI*(s-81)/364,a=9.87*Math.sin(2*r)-7.53*Math.cos(r)-1.5*Math.sin(r);return{hour:t,dec:23.45*Math.sin(2*Math.PI*(284+s)/365),noon:12-34.85/15+i-a/60}}var ZM=n=>n===0?"\u05D1\u05D4\u05D9\u05E8":n<=2?"\u05DE\u05E2\u05D5\u05E0\u05DF \u05D7\u05DC\u05E7\u05D9\u05EA":n===3?"\u05DE\u05E2\u05D5\u05E0\u05DF":n<=48?"\u05E2\u05E8\u05E4\u05DC":n<=57?"\u05D8\u05E4\u05D8\u05D5\u05E3":n<=67?"\u05D2\u05E9\u05DD":n<=77?"\u05E9\u05DC\u05D2":n<=82?"\u05DE\u05DE\u05D8\u05E8\u05D9\u05DD":n<=86?"\u05E9\u05DC\u05D2":"\u05E1\u05D5\u05E4\u05EA \u05E8\u05E2\u05DE\u05D9\u05DD";async function rm(n,e){let t=new AbortController;setTimeout(()=>t.abort(),7e3);let i=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${(+n).toFixed(2)}&longitude=${(+e).toFixed(2)}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation`,{signal:t.signal});if(!i.ok)throw new Error("wx");let s=(await i.json()).current;if(!s||typeof s.temperature_2m!="number")throw new Error("wx");return{t:Math.round(s.temperature_2m),txt:ZM(s.weather_code),cloud:(s.cloud_cover||0)/100,wind:s.wind_speed_10m||0,rain:s.precipitation>0||s.weather_code>=51&&s.weather_code<=67||s.weather_code>=80&&s.weather_code<=82||s.weather_code>=95,fog:s.weather_code===45||s.weather_code===48}}var Pt=null,os=null,Ds={},cm=0,ls={night:0,sea:!1,wind:8,rain:!1};function am(n,e){let t=Pt.createBuffer(1,Pt.sampleRate*n,Pt.sampleRate),i=t.getChannelData(0),s=0;for(let a=0;a<i.length;a++){let o=Math.random()*2-1;e?(s=(s+.02*o)/1.02,i[a]=s*3.4):i[a]=o}let r=Pt.createBufferSource();return r.buffer=t,r.loop=!0,r.start(),r}function Rc(n,e,t,i){let s=Pt.createBiquadFilter(),r=Pt.createGain();return s.type=e,s.frequency.value=t,s.Q.value=i||.7,r.gain.value=0,n.connect(s),s.connect(r),r.connect(os),r}function om(n,e,t){let i=Pt.createOscillator(),s=Pt.createGain();i.frequency.value=e,s.gain.value=t,i.connect(s),s.connect(n),i.start()}function lm(n,e,t,i,s){let r=Pt.createOscillator(),a=Pt.createGain(),o=Pt.createStereoPanner();r.frequency.setValueAtTime(n,t),r.frequency.exponentialRampToValueAtTime(e,t+i),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(s,t+i*.3),a.gain.linearRampToValueAtTime(0,t+i),o.pan.value=Math.random()*1.6-.8,r.connect(a),a.connect(o),o.connect(os),r.start(t),r.stop(t+i+.05)}function hm(){if(cm=setTimeout(hm,900+Math.random()*3200),!Pt||Pt.state!=="running"||ls.rain)return;let n=Pt.currentTime+.05;if(ls.night>.6)for(let e=0;e<4;e++)lm(4300,4350,n+e*.07,.045,.012);else if(ls.night<.35){let e=2300+Math.random()*1800,t=2+Math.floor(Math.random()*4);for(let i=0;i<t;i++)lm(e*(1+Math.random()*.2),e*(.75+Math.random()*.5),n+i*.13,.09,.02)}}function um(){if(!Pt)return;let n=Pt.currentTime,e=(t,i)=>t.gain.setTargetAtTime(i,n,.8);e(Ds.road,.34*(1-.6*ls.night)),e(Ds.wind,.02+Math.min(.09,ls.wind/400)),e(Ds.sea,ls.sea?.11:0),e(Ds.rain,ls.rain?.07:0)}function dm(n){Object.assign(ls,n),um()}function fm(n){if(n&&!Pt){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;Pt=new e,os=Pt.createGain(),os.gain.value=0,os.connect(Pt.destination);let t=am(6,!0),i=am(5,!1);Ds={road:Rc(t,"lowpass",260),wind:Rc(i,"bandpass",420,.6),sea:Rc(i,"lowpass",700),rain:Rc(i,"highpass",3200)},om(Ds.sea.gain,.11,.05),om(Ds.wind.gain,.07,.012)}return Pt?(clearTimeout(cm),n?(Pt.resume(),um(),hm(),os.gain.setTargetAtTime(.8,Pt.currentTime,.6)):(os.gain.setTargetAtTime(0,Pt.currentTime,.15),setTimeout(()=>{os.gain.value<.05&&Pt.suspend()},900)),!0):!1}var hs=3.25,Ln=1.5,Cc=32*Math.PI/180,gi={free:["\u05E4\u05E0\u05D5\u05D9\u05D4","#14b47a"],hold:["\u05D1\u05E9\u05E8\u05D9\u05D5\u05DF","#f2a516"],sold:["\u05E0\u05DE\u05DB\u05E8\u05D4","#9aa1b8"]},Ce=(n,e=document)=>e.querySelector(n),jt=(n,e=document)=>[...e.querySelectorAll(n)],ft=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),_i=n=>"\u20AA"+Math.round(n).toLocaleString("he-IL"),ii=matchMedia("(max-width: 820px)").matches,wr=matchMedia("(prefers-reduced-motion: reduce)").matches;function Oc(n){let e=0;for(let t of String(n))e=e*31+t.charCodeAt(0)|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function JM(n){return n===4?null:n===3?[.36,.3,.34]:n===2?[.5,.5]:[1]}function KM(n,e){let t=1,i=n.units;(n.setbacks||[]).forEach(o=>{e>=o.from&&(t=o.scale,i=o.units)});let s=n.w*t,r=n.d*t,a=[];if(i===4){let o=-s/2+.46*s,l=0;[[-s/2,o,-r/2,l],[o,s/2,-r/2,l],[o,s/2,l,r/2],[-s/2,o,l,r/2]].forEach(c=>a.push(c))}else{let o=-s/2;JM(i).forEach(l=>{a.push([o,o+l*s,-r/2,r/2]),o+=l*s})}return{W:s,D:r,scale:t,n:i,rects:a.map(([o,l,c,h])=>{let u=[];return Math.abs(c+r/2)<.01&&u.push("N"),Math.abs(h-r/2)<.01&&u.push("S"),Math.abs(l-s/2)<.01&&u.push("E"),Math.abs(o+s/2)<.01&&u.push("W"),{x:(o+l)/2,z:(c+h)/2,w:l-o,d:h-c,faces:u}})}}var Du={N:"\u05E6\u05E4\u05D5\u05DF",S:"\u05D3\u05E8\u05D5\u05DD",E:"\u05DE\u05D6\u05E8\u05D7",W:"\u05DE\u05E2\u05E8\u05D1"},Lu={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};function QM(n){let e=["N","S"].filter(t=>n.includes(t)).concat(["E","W"].filter(t=>n.includes(t)));return e.length===2&&(e[0]==="N"||e[0]==="S")&&(e[1]==="E"||e[1]==="W")?Du[e[0]]+"\u05BE"+Du[e[1]]:e.length===4?"\u05D0\u05E8\u05D1\u05E2\u05D4 \u05DB\u05D9\u05D5\u05D5\u05E0\u05D9 \u05D0\u05D5\u05D5\u05D9\u05E8":e.map(t=>Du[t]).join(" \u05D5")}function eS(n){let e=Oc(n.id),t=[];return n.buildings.forEach((i,s)=>{i.layouts=[];let r=0;for(let a=1;a<=i.floors;a++){let o=KM(i,a);i.layouts[a]=o;let l=(i.setbacks||[]).some(c=>a>=c.from)&&o.scale<1;o.rects.forEach((c,h)=>{r++;let u=Math.round(c.w*c.d*(o.n===1?.8:.72)),d=l&&a===i.floors,f=l&&!d,m=!!i.garden&&a===1,x=n.sea==="west"&&c.faces.includes("W"),g=u<75?3:u<105?4:u<140?5:6;d&&(g=Math.max(g,5));let p=m?0:Math.round(d||f?30+e()*50:11+e()*5),_=m?Math.round(60+e()*50):0,M=(u+p*.35+_*.25)*n.ppm*(1+.008*(a-1))*(x?1.09:1)*(d?1.12:f?1.06:1)*(.97+e()*.06);M=Math.round(M/5e3)*5e3;let y=e(),w=y<.33?"sold":y<.45?"hold":"free",b=c.faces.reduce((S,C)=>[S[0]+Lu[C][0],S[1]+Lu[C][1]],[0,0]);!b[0]&&!b[1]&&(b=c.faces.includes("W")&&n.sea==="west"?[-1,0]:c.faces.includes("S")?[0,1]:Lu[c.faces[0]||"S"]);let v=Math.hypot(b[0],b[1]);b=[b[0]/v,b[1]/v],t.push({id:n.id+"-"+(s+1)+"-"+r,num:r,b:s,floor:a,q:h,rect:c,sqm:u,bal:p,yard:_,rooms:g,price:M,status:w,sea:x,type:d?"\u05E4\u05E0\u05D8\u05D4\u05D0\u05D5\u05D6":f?"\u05DE\u05D9\u05E0\u05D9 \u05E4\u05E0\u05D8\u05D4\u05D0\u05D5\u05D6":m?"\u05D3\u05D9\u05E8\u05EA \u05D2\u05DF":"\u05D3\u05D9\u05E8\u05D4",dir:QM(c.faces),out:b})})}}),t}function Bc(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function zc(n,e){let t=new Jn(n);return t.wrapS=t.wrapT=En,t.colorSpace=qt,t.anisotropy=8,e&&t.repeat.set(e[0],e[1]),t}function tS(){return zc(Bc(256,256,(n,e,t)=>{n.fillStyle="#eceef1",n.fillRect(0,0,e,t);let i=n.createLinearGradient(0,18,0,200);i.addColorStop(0,"#9cc3dc"),i.addColorStop(.55,"#5d88a8"),i.addColorStop(1,"#3f6683"),n.fillStyle=i,n.fillRect(14,18,e-28,184),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(14,18,e-28,6),n.fillStyle="#d9dde3",n.fillRect(14,202,e-28,40),n.fillStyle="#c8ced6",n.fillRect(e/2-2,18,4,184)}))}function pm(n,e,t,i,s){let r=Oc(t);return zc(Bc(n*i,e*i,a=>{a.fillStyle="#000",a.fillRect(0,0,n*i,e*i);for(let o=0;o<n;o++)for(let l=0;l<e;l++){let c=r();if(c>.55)continue;let h=c<.42;a.fillStyle=h?`hsl(${34+r()*12},90%,${58+r()*18}%)`:`hsl(205,40%,${45+r()*20}%)`,a.globalAlpha=.55+r()*.45,a.fillRect(o*i+s[0]*i,l*i+s[1]*i,s[2]*i,s[3]*i)}a.globalAlpha=1}),[1/n,1/e])}function nS(){return zc(Bc(64,64,n=>{n.fillStyle="#ffffff",n.fillRect(0,0,64,64),n.fillStyle="#6f7f8e",n.fillRect(17,14,30,30),n.fillStyle="#a9b3bc",n.fillRect(17,14,30,8),n.fillStyle="#e9e6df",n.fillRect(14,44,36,3)}))}function iS(){return zc(Bc(128,64,n=>{n.fillStyle="#4a4e57",n.fillRect(0,0,128,64),n.fillStyle="#c9c7c0",n.fillRect(0,0,128,3),n.fillRect(0,61,128,3),n.fillStyle="#e9e7df",n.fillRect(8,31,56,2)}))}function Am(n,e,t,i,s){let r=new Ft(n,e,t),a=r.attributes.uv;for(let o=0;o<6;o++){let l=o<2?t/i:o<4?.02:n/i,c=o<2||o>3?e/s:.02;for(let h=0;h<4;h++){let u=o*4+h;a.setXY(u,a.getX(u)*l,a.getY(u)*c)}}return r}function ju(n,e){let t=e==="now"?$a():null,i=(t?t.dec:{winter:-23.4,spring:0,summer:23.4}[e])*Math.PI/180,s=(n-(t?t.noon:{winter:11.65,spring:11.82,summer:12.7}[e]))*15*Math.PI/180,r=Math.asin(Math.sin(Cc)*Math.sin(i)+Math.cos(Cc)*Math.cos(i)*Math.cos(s)),a=Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(Cc)-Math.tan(i)*Math.cos(Cc));return{v:new P(-Math.sin(a)*Math.cos(r),Math.sin(r),Math.cos(a)*Math.cos(r)).normalize(),el:r}}var $={P:null,units:[],sel:null,hover:null,floor:null,bld:0,mode:"aerial",avail:!0,pois:!0,rot:!wr,hour:16.5,season:"spring",filt:null,rates:null,live:!1,wx:null,play:!1,snd:!1},Ot,It,yt,lt,kn,br,qu,Pc,Hn,ja,Rm,Bi,Oi,Ja,Yu=null,Tr=null,Ls=null,ti=null,Nu={},bn=null,cs=null,Lc=null,Er=null,ot,Qa=[],Ju=[],Ns=[],gn=null,eo=[],Ku,Qu,Cm,mm=new Es,Pm=new le,ni={};function sS(){let n=Ce("#p3Stage");if(Ot=new uc({antialias:!0,powerPreference:"high-performance"}),Ot.setPixelRatio(Math.min(devicePixelRatio,ii?1.6:2)),Ot.setSize(n.clientWidth,n.clientHeight),Ot.toneMapping=Ts,Ot.outputColorSpace=qt,Ot.shadowMap.enabled=!0,Ot.shadowMap.type=Sl,n.appendChild(Ot.domElement),It=new qr,yt=new xn(38,n.clientWidth/n.clientHeight,.5,9e3),lt=new gc(yt,Ot.domElement),lt.enableDamping=!0,lt.dampingFactor=.07,lt.maxPolarAngle=Math.PI/2-.03,lt.minDistance=25,lt.maxDistance=1100,lt.autoRotateSpeed=.45,lt.addEventListener("start",()=>{io=performance.now(),Nn=null,$.street===1&&($.street=0,Object.assign(lt,ed())),lt.autoRotate=!1}),qu=new xr(Ot),Bi=new xc(Ot,new Ut(n.clientWidth,n.clientHeight,{type:Rt,samples:4})),Bi.addPass(new vc(It,yt)),!ii){Oi=new Wa(It,yt,n.clientWidth,n.clientHeight),Oi.updateGtaoMaterial({radius:2.2,distanceExponent:1.4,thickness:2,scale:1.1,samples:12}),Oi.blendIntensity=.85,Bi.addPass(Oi);let i=Oi.render.bind(Oi);Oi.render=(...s)=>{let r=[];ot&&ot.traverse(a=>{a.visible&&(a.userData.noAO||a.material&&a.material.transparent&&!a.material.depthWrite)&&(a.visible=!1,r.push(a))}),i(...s),r.forEach(a=>{a.visible=!0})}}Ja=new Sr(new le(n.clientWidth,n.clientHeight),0,.5,.82),Bi.addPass(Ja),Bi.addPass(new Sc),Lc=new Mr({uniforms:{tDiffuse:{value:null},sat:{value:1.2},con:{value:1.1},tint:{value:new P(1,1,1)}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float sat, con; uniform vec3 tint; varying vec2 u; void main(){ vec3 c=texture2D(tDiffuse,u).rgb*tint; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=clamp(c,0.,1.); vec3 k=c*c*(3.-2.*c); c=mix(c,k,con-1.); vec2 d=u-.5; c*=1.-dot(d,d)*.32; gl_FragColor=vec4(c,1.); }"}),Bi.addPass(Lc),new bc().load("assets/p3d/hdri/sky_1k.hdr",i=>{i.mapping=mr,Yu=qu.fromEquirectangular(i).texture,i.dispose(),xi()},void 0,()=>{}),Tr=Lp(),kn=new yr,kn.scale.setScalar(8e3),It.add(kn),br=new yr,br.scale.setScalar(8e3),[kn,br].forEach(i=>{let s=i.material.uniforms;s.turbidity.value=3.2,s.rayleigh.value=1.25,s.mieCoefficient.value=.004,s.mieDirectionalG.value=.82}),kn.material.uniforms.cloudCoverage&&(kn.material.uniforms.cloudCoverage.value=.32,kn.material.uniforms.cloudDensity.value=.35,br.material.uniforms.cloudCoverage.value=0),Er=new ze(new Di(3900,32,20),new Mt({side:Kt,transparent:!0,depthWrite:!1,fog:!1,uniforms:{hz:{value:new Oe},sd:{value:new P},a:{value:0},gl:{value:0},st:{value:1}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 d; uniform vec3 hz, sd; uniform float a, gl, st; float h(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); } void main(){ vec3 n=normalize(d); float y=max(n.y,0.); vec3 c=mix(hz,vec3(.012,.024,.07),smoothstep(0.,.5,y)); float s=pow(max(dot(normalize(n.xz+1e-4),normalize(sd.xz+1e-4)),0.),2.5); c+=gl*(vec3(1.1,.42,.14)*exp(-y*7.)*(.25+s)+vec3(.35,.14,.3)*exp(-y*3.)*.35); vec3 g=floor(n*230.); float r=h(g); c+=st*step(.9985,r)*smoothstep(.06,.3,y)*(1.-smoothstep(.1,.5,length(fract(n*230.)-.5)))*.9; float m=.92*exp(-y*16.)*(1.-a); gl_FragColor=vec4(mix(c,hz,m/(m+a+1e-4)*step(a,.999)),a+m); }"})),Er.renderOrder=-1,It.add(Er),ja=new fa(14214911,12364170,.7),It.add(ja),Hn=new ma(16773596,2.6),Hn.castShadow=!0,Hn.shadow.mapSize.set(ii?1024:2048,ii?1024:2048),Object.assign(Hn.shadow.camera,{left:-240,right:240,top:240,bottom:-240,near:10,far:2e3}),Hn.shadow.bias=-4e-4,Hn.shadow.normalBias=.5,It.add(Hn,Hn.target),It.fog=new Xr(13490406,1100,4200),Ku=new rt({map:tS(),emissiveMap:pm(12,6,"glass",64,[.06,.07,.88,.72]),emissive:16769712,emissiveIntensity:0,metalness:.35,roughness:.16,envMapIntensity:1.15}),Qu=new rt({map:nS(),emissiveMap:pm(16,16,"city",32,[.27,.22,.47,.47]),emissive:16766106,emissiveIntensity:0,vertexColors:!0,roughness:.85,envMapIntensity:.6}),Cm=new rt({color:2059670,roughness:.06,metalness:.25,envMapIntensity:1.3}),Object.entries(gi).forEach(([i,s])=>ni[i]=new Ht({color:s[1],transparent:!0,opacity:.42,depthWrite:!1})),ni.sel=new Ht({color:6970613,transparent:!0,opacity:.78,depthWrite:!1}),ni.hover=new Ht({color:16777215,transparent:!0,opacity:.42,depthWrite:!1}),ni.match=new Ht({color:5207295,transparent:!0,opacity:.62,depthWrite:!1}),ni.floor=new Ht({color:6970613,transparent:!0,opacity:.35,depthWrite:!1}),Rm=new _a,addEventListener("resize",rS);let e=Ot.domElement,t=null;e.addEventListener("pointermove",i=>{gm(i),mS(i)}),e.addEventListener("pointerdown",i=>{t=[i.clientX,i.clientY]}),e.addEventListener("pointerup",i=>{if(t&&Math.hypot(i.clientX-t[0],i.clientY-t[1])<6){gm(i);let s=Im();s&&so(s,!0)}t=null}),e.addEventListener("pointerleave",()=>{Fm(null)}),Ot.setAnimationLoop(pS)}function rS(){let n=Ce("#p3Stage");yt.aspect=n.clientWidth/n.clientHeight,yt.updateProjectionMatrix(),Ot.setSize(n.clientWidth,n.clientHeight),Bi.setSize(n.clientWidth,n.clientHeight)}function gm(n){let e=Ot.domElement.getBoundingClientRect();Pm.set((n.clientX-e.left)/e.width*2-1,-(n.clientY-e.top)/e.height*2+1)}function Im(){if($.mode!=="aerial")return null;mm.setFromCamera(Pm,yt);let n=mm.intersectObjects(Qa,!1)[0];return n?n.object.userData.u:null}function aS(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;n.buildings.forEach(a=>{e=Math.min(e,a.x-a.w/2),t=Math.max(t,a.x+a.w/2),i=Math.min(i,a.z-a.d/2),s=Math.max(s,a.z+a.d/2)});let r=26;return{x0:e-r,x1:t+r,z0:i-r,z1:s+r}}function oS(n){ot&&(It.remove(ot),ot.traverse(o=>{o.geometry&&o.geometry.dispose()})),ot=new Yt,It.add(ot),Qa=[],Ju=[],eo=[],us=[];let e=Oc(n.id+"city"),t=aS(n),i=n.sea==="west"?n.seaX:-1e9,s=o=>new rt({color:o,roughness:.95,envMapIntensity:.4}),r=new Ke,a=new Oe;if(Ls=null,Vn=()=>0,bn=null,gn=null,ti&&ti.id===n.id)Lm(n,ti,t,e,a);else{let o=n.sea==="west"?i+52:-3e3,l=new ze(new At(3e3-o,6e3),s(13486008));if(l.rotation.x=-Math.PI/2,l.position.x=(3e3+o)/2,l.receiveShadow=!0,ot.add(l),n.sea==="west"){let U=new ze(new At(4e3,6e3),Cm);U.rotation.x=-Math.PI/2,U.position.set(i-2e3,0,0),ot.add(U);let A=new ze(new At(52,6e3),s(15259309));A.rotation.x=-Math.PI/2,A.position.set(i+26,0,0),A.receiveShadow=!0,ot.add(A)}let c=new ze(new At(t.x1-t.x0,t.z1-t.z0),s(15723490));c.rotation.x=-Math.PI/2,c.position.set((t.x0+t.x1)/2,.06,(t.z0+t.z1)/2),c.receiveShadow=!0,ot.add(c);let h=86,u=72,d=7,f=[],m=[],x=[],g=[],p=(U,A,N,B,z=0)=>!(A<t.x0-z||U>t.x1+z||B<t.z0-z||N>t.z1+z),_=[[.93,.92,.9],[.92,.88,.8],[.86,.84,.8],[.82,.84,.87],[.9,.83,.74],[.8,.78,.74],[.95,.94,.92]];for(let U=-d;U<=d;U++)for(let A=-d;A<=d;A++){let N=U*h,B=A*h,z=N-u/2,te=N+u/2,L=B-u/2,k=B+u/2,q=N+h/2,Y=B+h/2;if(q>i+60&&!p(q-7,q+7,B-h/2,B+h/2,-2)&&m.push([q,B,14,h,1]),N-h/2>i+60&&!p(N-h/2,N+h/2,Y-7,Y+7,-2)&&m.push([N,Y,h,14,0]),z<i+64||p(z,te,L,k))continue;let W=Math.hypot(N,B);if(e()<.08||n.pois.some(X=>X.i==="\u2663"&&Math.hypot(X.x-N,X.z-B)<60)){x.push([N,B]);for(let X=0;X<26;X++)g.push([z+4+e()*(u-8),L+4+e()*(u-8),.9+e()*.7]);continue}[[z+2,N-1,L+2,B-1],[N+1,te-2,L+2,B-1],[z+2,N-1,B+1,k-2],[N+1,te-2,B+1,k-2]].forEach(([X,Z,j,ee])=>{if(e()<.12){g.push([(X+Z)/2,(j+ee)/2,1.2]);return}let he=14+e()*(Z-X-18),Pe=12+e()*(ee-j-16),He=(W>220&&e()<.07?14+Math.floor(e()*14):3+Math.floor(e()*(W<200?6:8)))*3+(e()<.3?2.5:0);f.push([(X+Z)/2+(e()-.5)*3,(j+ee)/2+(e()-.5)*3,he,He,Pe,_[Math.floor(e()*_.length)]])})}let M=f.map(([U,A,N,B,z,te])=>{let L=Am(N,B,z,3.4,3);L.translate(U,B/2,A);let k=new Float32Array(L.attributes.position.count*3);for(let q=0;q<k.length;q+=3)k[q]=te[0],k[q+1]=te[1],k[q+2]=te[2];return L.setAttribute("color",new Jt(k,3)),L});if(M.length){let U=new ze($t(M),Qu);U.castShadow=U.receiveShadow=!0,ot.add(U)}let y=new Tt(new Ft(1.6,1.2,1),s(9278620),f.length*3),w=0;f.forEach(([U,A,N,B,z])=>{for(let te=0;te<3;te++)e()<.7&&(r.makeTranslation(U+(e()-.5)*N*.7,B+.6,A+(e()-.5)*z*.7),y.setMatrixAt(w++,r))}),y.count=w,y.castShadow=!0,ot.add(y);let b=iS(),v=m.map(([U,A,N,B,z])=>{let te=new At(z?B:N,z?N:B),L=te.attributes.uv;for(let k=0;k<L.count;k++)L.setX(k,L.getX(k)*(z?B:N)/26);return te.rotateX(-Math.PI/2),z&&te.rotateY(Math.PI/2),te.translate(U,.08,A),te});if(v.length){let U=new ze($t(v),new rt({map:b,roughness:.9,envMapIntensity:.3}));U.receiveShadow=!0,ot.add(U)}if(n.sea==="west"){let U=new ze(new At(16,6e3),s(13616821));U.rotation.x=-Math.PI/2,U.position.set(i+58,.07,0),ot.add(U)}x.forEach(([U,A])=>{let N=new ze(new At(u,u),s(10337142));N.rotation.x=-Math.PI/2,N.position.set(U,.07,A),N.receiveShadow=!0,ot.add(N)}),m.forEach(([U,A,N,B,z])=>{let te=z?B:N;for(let L=-te/2+6;L<te/2-6;L+=15)for(let k of[-1,1])e()<.5&&Math.hypot(U,A)<560&&g.push(z?[U+k*8.5,A+L,.8+e()*.4]:[U+L,A+k*8.5,.8+e()*.4])});for(let U=0;U<30;U++){let A=e(),N=Math.floor(e()*4),B=N<2?t.x0+5+A*(t.x1-t.x0-10):N===2?t.x0+5:t.x1-5,z=N<2?N?t.z1-5:t.z0+5:t.z0+5+A*(t.z1-t.z0-10);g.push([B,z,1+e()*.3])}let S=new Tt(new oa(1,1),new rt({color:16777215,roughness:.9,flatShading:!0}),g.length),C=new Tt(new On(.18,.25,1,5),s(7232068),g.length);g.forEach(([U,A,N],B)=>{let z=2.4*N;r.compose(new P(U,2.6*N+z*.7,A),new Lt,new P(z,z*1.05,z)),S.setMatrixAt(B,r),S.setColorAt(B,a.setHSL(.24+e()*.08,.38+e()*.2,.3+e()*.1)),r.compose(new P(U,1.4*N,A),new Lt,new P(N,2.8*N,N)),C.setMatrixAt(B,r)}),S.castShadow=C.castShadow=!0,ot.add(S,C);let R=[];for(let U=-d;U<=d;U++){let A=U*h+h/2;(A<t.z0-8||A>t.z1+8)&&R.push(["x",A]);let N=U*h+h/2;(N<t.x0-8||N>t.x1+8)&&N>i+60&&R.push(["z",N])}let I=ii?50:90;gn=new Tt(new Ft(4.3,1.45,1.9),new rt({color:16777215,roughness:.35,metalness:.4}),I);let F=[16053492,2303533,10396845,8003364,2969482,14078406,4935509];for(let U=0;U<I;U++){let A=R[Math.floor(e()*R.length)],N=e()<.5?1:-1,B=A[0]==="x"?Math.max(-600,i+70):-600;eo.push({ax:A[0],c:A[1]+N*3,lo:B,s:B+e()*(600-B),v:N*(9+e()*7)}),gn.setColorAt(U,a.set(F[Math.floor(e()*F.length)]))}gn.castShadow=!0,ot.add(gn)}if(n.pool&&!(ti&&ti.id===n.id)){let o=new ze(new At(n.pool.w+10,n.pool.d+8),s(14469800));o.rotation.x=-Math.PI/2,o.position.set(n.pool.x,.1,n.pool.z),o.receiveShadow=!0,ot.add(o);let l=new ze(new At(n.pool.w,n.pool.d),new rt({color:4176092,roughness:.05,metalness:.1,emissive:741222,emissiveIntensity:.4}));l.rotation.x=-Math.PI/2,l.position.set(n.pool.x,.14,n.pool.z),ot.add(l);let c=new ze(new At(56,16),s(9418858));c.rotation.x=-Math.PI/2,c.position.set(0,.09,30),c.receiveShadow=!0,ot.add(c)}else if(n.pool){let o=new ze(new At(n.pool.w,n.pool.d),new rt({color:4176092,roughness:.05,metalness:.1,emissive:741222,emissiveIntensity:.4}));o.rotation.x=-Math.PI/2,o.position.set(n.pool.x,.08,n.pool.z),ot.add(o)}n.buildings.forEach((o,l)=>lS(n,o,l)),us=Qa.concat(us),Ce("#p3Labels").innerHTML="",Ns=[],n.pois.forEach(o=>to('<span class="i">'+ft(o.i)+"</span><b>"+ft(o.n)+"</b><small>"+ft(o.d)+"</small>",new P(o.x,Vn(o.x,o.z)+6,o.z),"poi")),n.buildings.forEach(o=>{n.buildings.length>1&&to("<b>"+ft(o.label)+"</b>",new P(o.x,o.lobby+o.floors*hs+8,o.z),"bld")})}var Vn=()=>0,us=[],Dm=[];function Lm(n,e,t,i,s){let r=Np(e,t);Vn=r.hAt;let a=Up(e,n,t,r.E,ii?2048:4096),o=new ze(r.geo,new rt({map:a,roughness:.93,envMapIntensity:.45,emissiveMap:a,emissive:16761466,emissiveIntensity:0}));o.userData.street=!0;let l=r.geo.attributes.position,c=r.geo.attributes.uv;for(let _=0;_<l.count;_++)c.setXY(_,l.getX(_)/r.E+.5,1-(l.getZ(_)/r.E+.5));o.receiveShadow=!0,ot.add(o);let h=1e9;for(let _ of e.terrain.h)h=Math.min(h,_);let u=Bp(e);u&&(ot.add(u),Ls=u.userData.waves);let d=new ze(new la(r.E*.5,9e3,4,1,Math.PI/4),new rt({color:12564387,roughness:1}));d.rotation.x=-Math.PI/2,d.scale.set(Math.SQRT2,Math.SQRT2,1),d.position.y=u?Math.max(h,e.sea)-1:h-1,ot.add(d);let f=Fp(e,Vn,Tr,t);f.forEach(_=>ot.add(_)),us=f.filter(_=>!_.isInstancedMesh).concat([o]);let m=Op(e,n,Vn,t,ii);m.forEach(_=>ot.add(_)),Pu(m[0].material,.02),Pu(m[2].material,.022),Ac(o.material),Object.values(Tr).forEach(Ac),f.forEach(_=>{_.isInstancedMesh||Ac(_.material)});let x=Dm=zp(e,t),g=x.length?ii?60:120:0;if(g){gn=new Tt(Iu(),new rt({color:16777215,vertexColors:!0,roughness:.3,metalness:.4}),g),gn.frustumCulled=!1;let _=Tc,M=x.reduce((y,w)=>y+w.len*(w.main?2:1),0);for(let y=0;y<g;y++){let w=i()*M,b=x[0];for(let S of x)if(w-=S.len*(S.main?2:1),w<=0){b=S;break}let v=i()<.5?1:-1;eo.push({lane:b,side:v,s:i()*b.len,v:v*(b.main?11+i()*6:6+i()*5)}),gn.setColorAt(y,s.set(_[Math.floor(i()*_.length)]))}gn.castShadow=!0,ot.add(gn)}let p=n.listing?34:Math.max(...n.buildings.map(_=>_.lobby+_.floors*hs));bn=im({D:e,P:n,hAt:Vn,plot:t,lanes:x,along:bu,cars:gn,mobile:ii,reduced:wr,top:p}),ot.add(bn.group)}function lS(n,e,t){let i=new rt({color:16052974,roughness:.6,envMapIntensity:.6}),s=new rt({color:13100786,transparent:!0,opacity:.26,roughness:.04,metalness:.2,depthWrite:!1}),r=new rt({color:15130578,roughness:.75}),a=new rt({color:2043711,roughness:.12,metalness:.6,emissive:16767136,emissiveIntensity:0}),o=new Yt;o.position.set(e.x,0,e.z),ot.add(o);let l=new ze(new Ft(e.w*.9,e.lobby-.3,e.d*.9),a);l.position.y=(e.lobby-.3)/2,l.castShadow=l.receiveShadow=!0,o.add(l),l.userData.night=!0;let c=[];if([[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([M,y])=>{let w=new ze(new Ft(1.4,e.lobby,1.4),r);w.position.set(M*(e.w/2-.7),e.lobby/2,y*(e.d/2-.7)),w.castShadow=!0,c.push(w)}),o.add(...c),e.garden){let M=new ze(new At(e.w+18,e.d+16),new rt({color:9615980,roughness:.95}));M.rotation.x=-Math.PI/2,M.position.y=.1,M.receiveShadow=!0,o.add(M)}let h=[],u=[],d=null;for(let M=1;M<=e.floors;M++){let y=e.layouts[M],w=e.lobby+(M-1)*hs,b=Math.max(y.W,d?d.W:0),v=Math.max(y.D,d?d.D:0),S=new Ft(b+2*Ln,.32,v+2*Ln);S.translate(0,w+.16,0),h.push(S);let C=M===1&&e.garden?0:1.05;C&&[[b+2*Ln,C,.06,0,-(v/2+Ln)],[b+2*Ln,C,.06,0,v/2+Ln],[.06,C,v+2*Ln,-(b/2+Ln),0],[.06,C,v+2*Ln,b/2+Ln,0]].forEach(([R,I,F,U,A])=>{let N=new Ft(R,I,F);N.translate(U,w+.32+I/2,A),u.push(N)}),y.rects.forEach((R,I)=>{let F=$.units.find(z=>z.b===t&&z.floor===M&&z.q===I),U=hs-.36,A=Am(R.w-.16,U,R.d-.16,1.7,U),N=new ze(A,Ku);N.position.set(R.x,w+.32+U/2,R.z),N.castShadow=N.receiveShadow=!0,N.userData.u=F,F.mesh=N,F.world=new P(e.x+R.x,w+.32+U/2,e.z+R.z),F.base=w;let B=new ze(A,ni[F.status]);B.position.copy(N.position),B.scale.setScalar(1.015),B.renderOrder=3,B.visible=!1,F.ov=B,o.add(N,B),Qa.push(N),Ju.push(B)}),d=y}let f=e.layouts[e.floors],m=e.lobby+e.floors*hs,x=new Ft(f.W+2*Ln,.4,f.D+2*Ln);x.translate(0,m+.2,0),h.push(x);let g=new ze($t(h),i);if(g.castShadow=g.receiveShadow=!0,o.add(g),u.length){let M=new ze($t(u),s);M.renderOrder=1,o.add(M)}let p=new ze(new Ft(f.W*.34,4.2,f.D*.34),r);p.position.y=m+2.5,p.castShadow=!0,o.add(p);let _=new ze(new Ft(f.W*.5,.5,f.D*.5),i);_.position.y=m+4.85,o.add(_),e.top=m}function to(n,e,t){let i=document.createElement("div");i.className="p3-lbl "+t,i.innerHTML=n,Ce("#p3Labels").appendChild(i),Ns.push({d:i,pos:e,cls:t})}var cS=new Oe(.58,.68,.8),hS=new Oe(.5,.33,.29),Uu=0,_m=0,xm=0;function Nc(n){if($.live=n,clearInterval(xm),Ce("#p3Now").setAttribute("aria-pressed",n),!n){Uc();return}$.play=!1,Ce("#p3Play").setAttribute("aria-pressed",!1);let e=()=>{$.season="now",$.hour=$a().hour,Ce("#p3Time").value=$.hour,xi(),Uc()};jt("#p3Season button").forEach(t=>t.setAttribute("aria-pressed",!1)),e(),xm=setInterval(e,3e4)}function Fu(){if($.live&&(Nc(!1),$.season==="now")){let n=$a().dec;$.season=n>12?"summer":n<-12?"winter":"spring",jt("#p3Season button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.s===$.season))}}function Uc(){Ce("#p3Now span").textContent="\u05E2\u05DB\u05E9\u05D9\u05D5"+($.wx?" "+$.wx.t+"\xB0":""),Ce("#p3Now").title=$.wx?"\u05D4\u05E9\u05E2\u05D4, \u05D4\u05E9\u05DE\u05E9 \u05D5\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05DB\u05E8\u05D2\u05E2: "+$.wx.txt+", "+$.wx.t+"\xB0 \xB7 Open-Meteo":"\u05D4\u05E9\u05E2\u05D4 \u05D5\u05D4\u05E9\u05DE\u05E9 \u05DB\u05E8\u05D2\u05E2 \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC",Ce("#p3Wx").textContent=$.live&&$.wx?$.wx.txt:""}function uS(n,e){$.wx=null,Uc(),rm(n,e).then(t=>{$.wx=t,Uc(),$.live&&xi()}).catch(()=>{})}function Nm(n,e){let t=$a();$.booted||($.booted=!0,ju(t.hour,"now").el>.03&&Nc(!0)),uS(n,e)}function xi(){let{v:n,el:e}=ju($.hour,$.season),t=ui.smoothstep(e,-.08,.12),i=1-ui.smoothstep(Math.abs(e-.06),0,.22);[kn,br].forEach(l=>l.material.uniforms.sunPosition.value.copy(n)),Hn.position.copy(n).multiplyScalar(900),Hn.target.position.set(0,0,0);let s=$.wx&&$.live?$.wx.cloud:.3,r=!!($.wx&&$.live&&$.wx.rain);Hn.intensity=3.1*t*(1-.6*i)*(1-.72*Math.max(0,s-.35)/.65),Hn.color.setHSL(.075,.8*i+.2,.62+.28*(1-i)),ja.intensity=1.5-.75*t,ja.color.setHSL(.61,.32,.42+.43*t),ja.groundColor.setHSL(.09,.3,.14+.45*t),Ot.toneMappingExposure=.62-.19*t-.07*Math.max(0,Math.sin(e)-.4)*t,Lc.uniforms.con.value=1+.28*t,Lc.uniforms.sat.value=1.12+.22*t*(1-i);let a=1-t;zn.day.value=t*(s>.85?.25:1),zn.cloud.value=Math.min(s,.8),zn.wind.value=$.wx&&$.live?.5+Math.min(2.2,$.wx.wind/14):1,kn.material.uniforms.cloudCoverage&&(kn.material.uniforms.cloudCoverage.value=.12+.68*s),bn&&bn.setNight(a),r&&!cs&&(cs=sm(),It.add(cs)),cs&&(cs.visible=r&&$.mode!=="tour"),dm({night:a,rain:r,sea:!!Ls,wind:$.wx&&$.live?$.wx.wind:9}),Ku.emissiveIntensity=a*1.6,Qu.emissiveIntensity=a*1.3,Tr&&Object.values(Tr).forEach(l=>l.emissiveIntensity=a*l.userData.night),Ja&&(Ja.strength=.06+.5*a*a,Ja.threshold=.95-.42*a*a),ot&&ot.traverse(l=>{l.userData.night&&(l.material.emissiveIntensity=a*.9),l.userData.street&&(l.material.emissiveIntensity=a*.14)}),It.fog.color.setRGB(.05,.062,.105).lerp(cS,t).lerp(hS,i*.75*t);{let l=Er.material.uniforms;l.a.value=1-ui.smoothstep(e,-.05,.1),l.gl.value=(1-ui.smoothstep(-e,.02,.24))*.75,l.st.value=ui.smoothstep(-e,.06,.2),l.hz.value.copy(It.fog.color),l.sd.value.copy(n),Er.visible=!0}Ce("#p3Clock").textContent=String(Math.floor($.hour)).padStart(2,"0")+":"+String(Math.round($.hour%1*60)%60).padStart(2,"0");let o=e<-.02?"\u05DC\u05D9\u05DC\u05D4":e<.12?$.hour<12?"\u05D6\u05E8\u05D9\u05D7\u05D4":"\u05E9\u05E7\u05D9\u05E2\u05D4":"\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9 "+Math.round(e*180/Math.PI)+"\xB0";if(Ce("#p3SunTxt").textContent=o,Yu&&e>.2){clearTimeout(Uu),It.environment=Yu,It.environmentIntensity=.5+.12*Math.min(1,e/.8);return}It.environmentIntensity=1-.68*t,clearTimeout(Uu),!($.play&&performance.now()-_m<450)&&(Uu=setTimeout(()=>{_m=performance.now(),Pc&&Pc.dispose(),Pc=qu.fromScene(br,0,.1,9e3),It.environment=Pc.texture},60))}var Nn=null,io=performance.now(),vm=0,Ou=new Es,ym=new P,dS=new P(0,1,0);function Um(n){let e=n.faces.length?n.faces:[{mx:0,mz:0,nx:0,nz:1}],t=Math.max(4,n.aBot+1),i=null,s=new Es,r=new P,a=(h,u,d)=>{let f=new P(h,Vn(h,u)+1.8,u),m=new P(d.mx,t,d.mz);r.subVectors(m,f);let x=r.length();return s.set(f,r.normalize()),s.far=x-1.5,{eye:f,look:new P(d.mx,f.y+(t-f.y)*.55,d.mz),open:!s.intersectObjects(us,!1).length,len:x}},o=[];Dm.forEach(h=>h.seg.forEach(u=>{let d=Math.max(1,Math.round(u[5]/9));for(let f=0;f<=d;f++){let m=u[0]+(u[2]-u[0])*f/d,x=u[1]+(u[3]-u[1])*f/d;e.forEach(g=>{let p=m-g.mx,_=x-g.mz,M=Math.hypot(p,_);if(M<12||M>110)return;let y=(p*g.nx+_*g.nz)/M;y>.3&&o.push({x:m,z:x,f:g,s:Math.abs(M-52)+(1-y)*26})})}})),o.sort((h,u)=>h.s-u.s);for(let h of o.slice(0,60)){let u=a(h.x,h.z,h.f);if(u.open)return u;i=i||u}if(i)return i;let l=e[0];return a(l.mx+l.nx*30,l.mz+l.nz*30,l)}var ed=()=>({enableZoom:!0,enablePan:!0,rotateSpeed:1,minDistance:qe?12:25,maxDistance:qe?520:ti?720:1100,maxPolarAngle:Math.PI/2-.03,minPolarAngle:0});function Bu(n,e){let t=n.clone().add(new P().subVectors(e,n).normalize().multiplyScalar(.6));Gn(n,t,1.8,()=>{$.street=2,Object.assign(lt,{enableZoom:!1,enablePan:!1,rotateSpeed:-.35,minDistance:.3,maxDistance:.8,minPolarAngle:.2})}),$.street=1,lt.maxPolarAngle=Math.PI*.86,lt.minDistance=.3}function Gn(n,e,t=1.6,i){$.street&&($.street=0,Object.assign(lt,ed())),wr&&(t=.01),Nn={p0:yt.position.clone(),t0:lt.target.clone(),p1:n,t1:e,s:performance.now(),d:t*1e3,done:i},lt.autoRotate=!1}function Fc(n){if(qe)return NS(n);let e=$.P,t=Math.max(...e.buildings.map(a=>a.lobby+a.floors*hs)),i=Math.max(...e.buildings.map(a=>Math.hypot(a.x,a.z)+a.w)),s=Math.max(170,t*2.3,i*3.2),r=e.sea==="west"?.55:.9;if(yt.aspect<1&&(s*=1.15/Math.max(.45,yt.aspect)*.75),ti){s=Math.max(250,t*2.6,i*3.4);let a=r;e.sea==="west"&&(a=Math.PI-.5,s=Math.max(s,t*4)),yt.aspect<1&&(s*=1.25),s=Math.min(s,640),Gn(new P(Math.cos(a)*s,Math.max(150,t*1.25+60),Math.sin(a)*s),new P(0,t*.35,0),n);return}Gn(new P(Math.cos(r)*s,t*.55+34,Math.sin(r)*s),new P(0,t*.4,0),n)}var Mm=0,zu=0,Ic=0,Hu=0;function fS(n){if(document.hidden||Nn||$.hq){zu=n,Ic=0;return}if(++Ic<45)return;let e=(n-zu)/Ic;if(zu=n,Ic=0,e<42||e>900||Hu>=3)return;if(Hu++,Hu===2&&Oi){Oi.enabled=!1;return}let t=Math.max(.8,Ot.getPixelRatio()*.75);Ot.setPixelRatio(t),Bi.setPixelRatio(t)}function pS(){let n=Math.min(Rm.getDelta(),.05),e=performance.now();if(Nn){let o=Math.min(1,(e-Nn.s)/Nn.d),l=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2;if(yt.position.lerpVectors(Nn.p0,Nn.p1,l),lt.target.lerpVectors(Nn.t0,Nn.t1,l),o>=1){let c=Nn.done;Nn=null,c&&c()}}if($.mode==="aerial"&&$.rot&&!$.street&&!Nn&&!$.sel&&e-io>9e3&&(lt.autoRotate=!0),lt.update(),Er.position.copy(yt.position),gn){let o=new Ke,l=new Lt,c=new Lt().setFromAxisAngle(new P(0,1,0),Math.PI/2),h=new P(1,1,1);eo.forEach((u,d)=>{if(u.lane){u.s+=u.v*n;let[m,x,g]=bu(u.lane,u.s,u.side);o.compose(ym.set(m,Vn(m,x),x),l.setFromAxisAngle(dS,g),h),gn.setMatrixAt(d,o);return}u.s+=u.v*n,u.s>600&&(u.s=u.lo),u.s<u.lo&&(u.s=600);let f=u.ax==="x"?new P(u.s,.9,u.c):new P(u.c,.9,u.s);o.compose(f,u.ax==="x"?l:c,h),gn.setMatrixAt(d,o)}),gn.instanceMatrix.needsUpdate=!0}if(kn.material.uniforms.time&&(kn.material.uniforms.time.value+=n),bn&&bn.update(n,e),qe&&qe.planG&&(vm&15)===0){let o=yt.position.y>45;o!==qe.ribOn&&(qe.ribOn=o,Object.values(qe.planG).forEach(l=>l.traverse(c=>{c.userData.ribbon&&(c.visible=o)})))}cs&&cs.visible&&cs.material.uniforms.c.value.copy(yt.position),$.play&&($.hour=($.hour+n*.9)%24,e-Mm>70&&(Mm=e,Ce("#p3Time").value=$.hour,xi())),fS(e),qe&&qe.sb&&qe.sb.aptMesh&&(qe.sb.aptMesh.userData.pulse.emissiveIntensity=.35+.3*(.5+.5*Math.sin(e/520))),Ls&&(Ls.offset.x+=n*.004,Ls.offset.y+=n*.0025),Bi.render(n);let t=Ot.domElement.clientWidth,i=Ot.domElement.clientHeight,s=new P,r=vm++%12===0;Ns.forEach(o=>{s.copy(o.pos).project(yt);let l=s.z<1&&Math.abs(s.x)<1.1&&Math.abs(s.y)<1.1&&(o.cls!=="poi"||$.pois)&&$.mode==="aerial";if(o.d.style.display=l?"":"none",!!l&&(o.d.style.transform=`translate(${(s.x+1)/2*t}px,${(1-s.y)/2*i}px)`,r&&o.cls==="poi")){let c=o.pos.distanceTo(yt.position);Ou.set(yt.position,ym.copy(o.pos).sub(yt.position).normalize()),Ou.far=c,o.d.classList.toggle("hid",Ou.intersectObjects(us,!1).length>0)}});let a=new P().subVectors(lt.target,yt.position);Ce("#p3Needle").style.transform=`rotate(${-Math.atan2(a.x,-a.z)*180/Math.PI}deg)`}function si(){$.units.forEach(n=>{let e=null;$.sel===n?e=ni.sel:$.hover===n?e=ni.hover:$.filt?e=$.filt(n)?ni.match:null:($.floor&&$.floor[0]===n.b&&$.floor[1]===n.floor||$.avail)&&(e=ni[n.status]),n.ov.visible=!!e&&$.mode==="aerial",e&&(n.ov.material=e)})}function Fm(n){if($.hover===n)return;$.hover=n,si();let e=Ce("#p3Tip");if(!n){e.hidden=!0,Ot.domElement.style.cursor="";return}Ot.domElement.style.cursor="pointer",e.hidden=!1,e.innerHTML=gS(n)}function mS(n){if(ii)return;let e=Im();if(Fm(e),e){let t=Ce("#p3Tip");t.style.left=n.clientX+"px",t.style.top=n.clientY+"px"}}function gS(n){return"<b>"+n.type+" "+n.rooms+" \u05D7\u05D3\u05F3 \xB7 \u05E7\u05D5\u05DE\u05D4 "+n.floor+"</b><span>"+n.sqm+" \u05DE\u05F4\u05E8 \xB7 "+n.dir+"</span><span class='st' style='--c:"+gi[n.status][1]+"'>"+gi[n.status][0]+(n.status!=="sold"?" \xB7 "+_i(n.price):"")+"</span>"}function so(n,e){$.mode!=="aerial"&&zi(!0),$.sel=n,$.floor=[n.b,n.floor],$.bld=n.b,si(),Ar(),Us(),nd();let t=new P(n.out[0],0,n.out[1]),i=70+n.rect.w;Gn(n.world.clone().add(t.multiplyScalar(i)).add(new P(0,22,0)),n.world.clone(),e?1.2:1.6)}function Om(n,e){$.floor=[n,e],$.sel=null,$.bld=n,si(),Ar(),Us(),no("floor");let t=$.P.buildings[n],i=t.lobby+(e-.5)*hs,s=new P().subVectors(yt.position,lt.target).setY(0).normalize(),r=Math.max(t.w,t.d)*3.2+40;Gn(new P(t.x+s.x*r,i+26,t.z+s.z*r),new P(t.x,i,t.z),1.2)}function Bm(){$.sel=null,si(),Us(),Ar(),nd()}var Ka=null;function zm(n){let e=$.P.buildings[n.b],t=new P(n.out[0],0,n.out[1]),i=Math.abs(n.out[0])*n.rect.w/2+Math.abs(n.out[1])*n.rect.d/2,s=n.world.clone().add(t.clone().multiplyScalar(i+Ln*.7));s.y=n.base+.32+1.6,Ka={p:yt.position.clone(),t:lt.target.clone()},$.mode="view",si(),document.body.classList.add("p3-viewing"),Ce("#p3ViewTxt").innerHTML="<b>\u05D4\u05E0\u05D5\u05E3 \u05DE\u05E7\u05D5\u05DE\u05D4 "+n.floor+"</b> \xB7 \u05DB\u05D9\u05D5\u05D5\u05DF "+n.dir+" \xB7 \u05D2\u05D5\u05D1\u05D4 "+Math.round(s.y)+" \u05DE\u05F3 \xB7 \u05D2\u05E8\u05E8\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC \u05E1\u05D1\u05D9\u05D1",Gn(s,s.clone().add(t.clone().multiplyScalar(.6)).add(new P(0,-.05,0)),1.8,()=>{Object.assign(lt,{enableZoom:!1,enablePan:!1,rotateSpeed:-.35,minDistance:.3,maxDistance:.8,maxPolarAngle:Math.PI*.86,minPolarAngle:.2})})}function zi(n){$.mode==="view"&&($.mode="aerial",document.body.classList.remove("p3-viewing"),Object.assign(lt,ed()),si(),Ka&&!n&&Gn(Ka.p,Ka.t,1.4))}function td(n){if(!$.rates)return"";let e=$.rates.mortgage||{},i=(($.rates.boi||{}).prime-.57+e.kalatz+e.v5tz)/3/100/12,s=300,r=n.price*.75;if(!(i>0))return"";let a=r*i/(1-Math.pow(1+i,-s));return'<div class="p3-pay"><b>'+_i(a)+"</b><span>\u05D4\u05D7\u05D6\u05E8 \u05D7\u05D5\u05D3\u05E9\u05D9 \u05DE\u05E9\u05D5\u05E2\u05E8 \xB7 75% \u05DE\u05D9\u05DE\u05D5\u05DF, 25 \u05E9\u05E0\u05D4, \u05E8\u05D9\u05D1\u05D9\u05EA \u05DE\u05DE\u05D5\u05E6\u05E2\u05EA "+(i*1200).toFixed(2)+"% \u05DC\u05E4\u05D9 \u05D1\u05E0\u05E7 \u05D9\u05E9\u05E8\u05D0\u05DC ("+ft(e.month||"")+")</span></div>"}function _S(n){let e=n.rect.w,t=n.rect.d;t>e&&([e,t]=[t,e]);let i=280/e,s=e*i,r=t*i,a=r*.46,o=n.bal?22:0,l=[],c=s*.34;l.push([0,0,s-c,a,"\u05E1\u05DC\u05D5\u05DF \u05D5\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC"],[s-c,0,c,a,"\u05DE\u05D8\u05D1\u05D7"]);let h=n.rooms-1,u=s*.17,d=(s-u)/(h+.3),f=0;for(let x=0;x<h;x++){let g=x===0?d*1.3:d;l.push([f,a,g,r-a,x===0?"\u05D4\u05D5\u05E8\u05D9\u05DD":x===h-1?"\u05DE\u05DE\u05F4\u05D3":"\u05D7\u05D3\u05E8 "+(x+1)]),f+=g}l.push([s-u,a,u,(r-a)/2,"\u05E8\u05D7\u05E6\u05D4"],[s-u,a+(r-a)/2,u,(r-a)/2,"\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD"]);let m=11;return'<svg class="p3-plan" viewBox="-8 -8 '+(s+16)+" "+(r+o+30)+'" role="img" aria-label="\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E1\u05DB\u05DE\u05D8\u05D9\u05EA">'+l.map(x=>'<rect x="'+x[0]+'" y="'+(o+x[1])+'" width="'+x[2]+'" height="'+x[3]+'"/><text x="'+(x[0]+x[2]/2)+'" y="'+(o+x[1]+x[3]/2+4)+'" font-size="'+m+'">'+x[4]+"</text>").join("")+(o?'<rect class="bal" x="'+s*.08+'" y="0" width="'+s*.84+'" height="'+(o-3)+'"/><text x="'+s/2+'" y="'+(o/2+3)+'" font-size="10">\u05DE\u05E8\u05E4\u05E1\u05EA '+n.bal+" \u05DE\u05F4\u05E8</text>":"")+'<text class="cap" x="'+s/2+'" y="'+(r+o+18)+'" font-size="10">\u05D7\u05D6\u05D9\u05EA: '+ft(n.dir)+" \xB7 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E1\u05DB\u05DE\u05D8\u05D9\u05EA \u05DC\u05D4\u05DE\u05D7\u05E9\u05D4</text></svg>"}function Us(){let n=Ce("#p3Card"),e=$.sel;if(!e){n.hidden=!0;return}n.hidden=!1;let t=$.P.buildings[e.b],i=Math.round(e.price/e.sqm);n.innerHTML='<button class="p3-x" type="button" aria-label="\u05E1\u05D2\u05D9\u05E8\u05D4" id="p3CardX">\xD7</button><p class="p3-eyebrow">'+ft($.P.name)+($.P.buildings.length>1?" \xB7 "+ft(t.label):"")+" \xB7 \u05D3\u05D9\u05E8\u05D4 "+e.num+"</p><h2>"+e.type+" "+e.rooms+' \u05D7\u05D3\u05E8\u05D9\u05DD</h2><p class="p3-st" style="--c:'+gi[e.status][1]+'">'+gi[e.status][0]+'</p><dl class="p3-facts"><div><dt>\u05E7\u05D5\u05DE\u05D4</dt><dd>'+e.floor+"/"+t.floors+"</dd></div><div><dt>\u05E9\u05D8\u05D7</dt><dd>"+e.sqm+" \u05DE\u05F4\u05E8</dd></div><div><dt>"+(e.yard?"\u05D7\u05E6\u05E8":"\u05DE\u05E8\u05E4\u05E1\u05EA")+"</dt><dd>"+(e.yard||e.bal)+" \u05DE\u05F4\u05E8</dd></div><div><dt>\u05DB\u05D9\u05D5\u05D5\u05E0\u05D9 \u05D0\u05D5\u05D5\u05D9\u05E8</dt><dd>"+ft(e.dir)+"</dd></div></dl>"+(e.status==="sold"?'<p class="p3-note">\u05D4\u05D3\u05D9\u05E8\u05D4 \u05E0\u05DE\u05DB\u05E8\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05E7\u05E9 \u05D3\u05D9\u05E8\u05D5\u05EA \u05D3\u05D5\u05DE\u05D5\u05EA \u05E9\u05E2\u05D3\u05D9\u05D9\u05DF \u05E4\u05E0\u05D5\u05D9\u05D5\u05EA.</p>':'<div class="p3-price"><b>'+_i(e.price)+"</b><span>"+_i(i)+" \u05DC\u05DE\u05F4\u05E8"+(e.sea?" \xB7 \u05DB\u05D5\u05DC\u05DC \u05E0\u05D5\u05E3 \u05DC\u05D9\u05DD":"")+"</span></div>"+td(e))+_S(e)+'<div class="p3-actions"><button class="p3-btn" type="button" id="p3View">\u25C9 \u05D4\u05E0\u05D5\u05E3 \u05DE\u05D4\u05D3\u05D9\u05E8\u05D4</button><button class="p3-btn ghost" type="button" id="p3Lead">'+(e.status==="sold"?"\u05D3\u05D9\u05E8\u05D5\u05EA \u05D3\u05D5\u05DE\u05D5\u05EA":"\u05D0\u05E0\u05D9 \u05E8\u05D5\u05E6\u05D4 \u05E4\u05E8\u05D8\u05D9\u05DD")+'</button></div><div id="p3LeadBox"></div>',Ce("#p3CardX").onclick=Bm,Ce("#p3View").onclick=()=>zm(e),Ce("#p3Lead").onclick=()=>xS(e)}function ku(){return window.DF_INBOX&&window.DF_INBOX.whatsapp||""}function xS(n){let e=Ce("#p3LeadBox");e.innerHTML='<form class="p3-lead" id="p3LeadF"><input name="n" required placeholder="\u05E9\u05DD" autocomplete="name"><input name="p" required type="tel" placeholder="\u05D8\u05DC\u05E4\u05D5\u05DF" autocomplete="tel"><button class="p3-btn">\u05E9\u05DC\u05D9\u05D7\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</button></form>'+(ku()?"":'<p class="p3-note">\u05D6\u05D4 \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D4\u05D3\u05D2\u05DE\u05D4, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D4\u05D5\u05D3\u05E2\u05D4 \u05EA\u05D9\u05E4\u05EA\u05D7 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4 \u05D1\u05DC\u05D9 \u05E0\u05DE\u05E2\u05DF. \u05D1\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D0\u05DE\u05D9\u05EA\u05D9 \u05D4\u05D9\u05D0 \u05EA\u05D2\u05D9\u05E2 \u05D9\u05E9\u05E8 \u05DC\u05E0\u05E6\u05D9\u05D2 \u05D4\u05DE\u05DB\u05D9\u05E8\u05D5\u05EA.</p>'),Ce("#p3LeadF").onsubmit=t=>{t.preventDefault();let i=t.target,s="\u05E9\u05DC\u05D5\u05DD, \u05D0\u05E0\u05D9 "+i.n.value+" ("+i.p.value+"). \u05DE\u05EA\u05E2\u05E0\u05D9\u05D9\u05DF/\u05EA \u05D1"+$.P.name+", "+$.P.city+": "+n.type+" "+n.rooms+" \u05D7\u05D3\u05F3, \u05E7\u05D5\u05DE\u05D4 "+n.floor+", \u05D3\u05D9\u05E8\u05D4 "+n.num+(n.status==="sold"?" (\u05E0\u05DE\u05DB\u05E8\u05D4, \u05D0\u05E9\u05DE\u05D7 \u05DC\u05D3\u05D5\u05DE\u05D5\u05EA)":", "+_i(n.price))+".";open("https://wa.me/"+(ku()?ku().replace(/\D/g,"").replace(/^0/,"972"):"")+"?text="+encodeURIComponent(s),"_blank","noopener")}}function Ar(){let n=$.P,e=n.buildings[$.bld],t=Ce("#p3Stack"),i=n.buildings.length>1?'<div class="p3-bsel">'+n.buildings.map((s,r)=>'<button type="button" data-b="'+r+'" aria-pressed="'+(r===$.bld)+'">'+ft(s.label.replace("\u05D1\u05E0\u05D9\u05D9\u05DF ",""))+"</button>").join("")+"</div>":"";i+='<ol class="p3-floors" aria-label="\u05E7\u05D5\u05DE\u05D5\u05EA">';for(let s=e.floors;s>=1;s--){let r=$.units.filter(l=>l.b===$.bld&&l.floor===s),a=r.filter(l=>l.status==="free").length,o=$.floor&&$.floor[0]===$.bld&&$.floor[1]===s;i+='<li><button type="button" data-f="'+s+'" aria-pressed="'+o+'" title="\u05E7\u05D5\u05DE\u05D4 '+s+": "+a+" \u05E4\u05E0\u05D5\u05D9\u05D5\u05EA \u05DE\u05EA\u05D5\u05DA "+r.length+'"><span class="n">'+s+'</span><span class="seg">'+r.map(l=>'<i style="--c:'+gi[l.status][1]+'" class="'+($.sel===l?"on":"")+'"></i>').join("")+"</span></button></li>"}t.innerHTML=i+'</ol><p class="p3-lobby">\u05DC\u05D5\u05D1\u05D9</p>',jt("[data-f]",t).forEach(s=>{s.onclick=()=>Om($.bld,+s.dataset.f),s.onmouseenter=()=>{if($.sel||$.filt)return;let r=$.floor;$.floor=[$.bld,+s.dataset.f],si(),$.floor=r},s.onmouseleave=()=>si()}),jt("[data-b]",t).forEach(s=>s.onclick=()=>{$.bld=+s.dataset.b,Ar();let r=n.buildings[$.bld];Gn(new P(r.x+90,r.top*.7+30,r.z+120),new P(r.x,r.top*.45,r.z),1.2)})}var vS=[["ov","\u05E1\u05E7\u05D9\u05E8\u05D4"],["units","\u05D3\u05D9\u05E8\u05D5\u05EA"],["floor","\u05E7\u05D5\u05DE\u05D4"],["loc","\u05DE\u05D9\u05E7\u05D5\u05DD"],["spec","\u05DE\u05E4\u05E8\u05D8"]];function no(n){jt("#p3Tabs button").forEach(e=>e.setAttribute("aria-selected",e.dataset.t===n)),jt(".p3-pane").forEach(e=>e.hidden=e.dataset.t!==n),n==="floor"&&MS(),ii&&document.body.classList.add("p3-sheet-open")}function yS(){let n=$.P,e=$.units,t=e.filter(o=>o.status==="free"),i=Math.min(...t.map(o=>o.price)),s=Math.max(...n.buildings.map(o=>o.floors));Ce("#p3Name").textContent=n.name,Ce("#p3Tag").textContent=n.tag+" \xB7 "+n.hood+", "+n.city,Ce("#p3Tabs").innerHTML=vS.map(([o,l])=>'<button type="button" role="tab" data-t="'+o+'">'+l+"</button>").join(""),jt("#p3Tabs button").forEach(o=>o.onclick=()=>no(o.dataset.t));let r=[...new Set(e.map(o=>o.rooms))].sort();Ce("#p3Panes").innerHTML='<section class="p3-pane" data-t="ov"><p class="p3-phase">'+ft(n.stage)+"</p><p>"+ft(n.about)+'</p><div class="p3-kpis"><div><b>'+e.length+"</b><span>\u05D3\u05D9\u05E8\u05D5\u05EA</span></div><div><b>"+t.length+"</b><span>\u05E4\u05E0\u05D5\u05D9\u05D5\u05EA</span></div><div><b>"+s+"</b><span>\u05E7\u05D5\u05DE\u05D5\u05EA</span></div><div><b>"+(t.length?_i(i).replace("\u20AA","\u20AA\u200F"):"\u2014")+'</b><span>\u05D4\u05D7\u05DC \u05DE\u05BE</span></div></div><div class="p3-legend">'+Object.values(gi).map(o=>'<span style="--c:'+o[1]+'">'+o[0]+"</span>").join("")+'</div><p class="p3-hint">\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D3\u05D9\u05E8\u05D4 \u05D1\u05D1\u05E0\u05D9\u05D9\u05DF \u05E4\u05D5\u05EA\u05D7\u05EA \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05E9\u05DC\u05D4. \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05E7\u05D5\u05DE\u05D4 \u05D1\u05E2\u05DE\u05D5\u05D3\u05D4 \u05DE\u05E6\u05D9\u05D2\u05D4 \u05D0\u05EA \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05E7\u05D5\u05DE\u05D4.</p><div class="p3-mix">'+r.map(o=>{let l=e.filter(h=>h.rooms===o),c=l.filter(h=>h.status==="free");return'<button type="button" data-rooms="'+o+'"><b>'+o+" \u05D7\u05D3\u05F3</b><span>"+c.length+" \u05E4\u05E0\u05D5\u05D9\u05D5\u05EA"+(c.length?" \xB7 \u05DE\u05BE"+_i(Math.min(...c.map(h=>h.price))):"")+"</span></button>"}).join("")+'</div><p class="p3-disc">\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D4\u05D3\u05D2\u05DE\u05D4: \u05D4\u05D1\u05E0\u05D9\u05D9\u05DF, \u05D4\u05D3\u05D9\u05E8\u05D5\u05EA, \u05D4\u05DE\u05D7\u05D9\u05E8\u05D9\u05DD \u05D5\u05D4\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D1\u05D3\u05D5\u05D9\u05D9\u05DD. \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD, \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4, \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E9\u05DE\u05E9 \u05D5\u05E8\u05D9\u05D1\u05D9\u05D5\u05EA \u05D4\u05DE\u05E9\u05DB\u05E0\u05EA\u05D0 \u05D0\u05DE\u05D9\u05EA\u05D9\u05D9\u05DD.</p></section><section class="p3-pane" data-t="units" hidden><form id="p3F" class="p3-filter"><fieldset><legend>\u05D7\u05D3\u05E8\u05D9\u05DD</legend>'+r.map(o=>'<label><input type="checkbox" name="r" value="'+o+'"><span>'+o+"</span></label>").join("")+'</fieldset><label class="rng"><span>\u05EA\u05E7\u05E6\u05D9\u05D1 \u05E2\u05D3 <output id="p3Bo"></output></span><input type="range" name="b" min="'+Math.floor(Math.min(...e.map(o=>o.price))/1e5)+'" max="'+Math.ceil(Math.max(...e.map(o=>o.price))/1e5)+'" step="1"></label><label class="rng"><span>\u05DE\u05E7\u05D5\u05DE\u05D4 <output id="p3Fo"></output></span><input type="range" name="f" min="1" max="'+s+'" value="1"></label><label class="chk"><input type="checkbox" name="free" checked> \u05E8\u05E7 \u05D3\u05D9\u05E8\u05D5\u05EA \u05E4\u05E0\u05D5\u05D9\u05D5\u05EA</label>'+(n.sea?'<label class="chk"><input type="checkbox" name="sea"> \u05E0\u05D5\u05E3 \u05DC\u05D9\u05DD</label>':"")+'</form><p class="p3-count" id="p3Count"></p><ol class="p3-list" id="p3List"></ol></section><section class="p3-pane" data-t="floor" hidden id="p3FloorPane"></section><section class="p3-pane" data-t="loc" hidden><iframe class="p3-map" title="\u05DE\u05E4\u05D4" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox='+(n.lon-.012)+"%2C"+(n.lat-.008)+"%2C"+(n.lon+.012)+"%2C"+(n.lat+.008)+"&layer=mapnik&marker="+n.lat+"%2C"+n.lon+'"></iframe><ul class="p3-pois">'+n.pois.map(o=>'<li><span class="i">'+ft(o.i)+"</span>"+(o.c&&o.c!==o.n?"<small>"+ft(o.c)+"</small> ":"")+ft(o.n)+"<b>"+ft(o.d)+"</b></li>").join("")+"</ul>"+(ti?'<p class="p3-hint">\u05D4\u05E1\u05D1\u05D9\u05D1\u05D4 \u05D1\u05E1\u05E6\u05E0\u05D4 \u05D1\u05E0\u05D5\u05D9\u05D4 \u05DE\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D0\u05DE\u05D9\u05EA\u05D9\u05D9\u05DD: \u05DB\u05DC \u05D1\u05E0\u05D9\u05D9\u05DF, \u05E8\u05D7\u05D5\u05D1, \u05E4\u05D0\u05E8\u05E7 \u05D5\u05D7\u05D5\u05E3 \u05DE\u05BEOpenStreetMap, \u05D5\u05D4\u05EA\u05D1\u05DC\u05D9\u05D8 \u05DE\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D2\u05D5\u05D1\u05D4 \u05DC\u05D5\u05D5\u05D9\u05E0\u05D9\u05D9\u05DD. \u05D4\u05DE\u05E8\u05D7\u05E7\u05D9\u05DD \u05E0\u05DE\u05D3\u05D3\u05D5 \u05D1\u05E7\u05D5 \u05D0\u05D5\u05D5\u05D9\u05E8\u05D9. \u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05E9\u05DC\u05D0 \u05E1\u05D5\u05DE\u05DF \u05DC\u05D4\u05DD \u05D2\u05D5\u05D1\u05D4 \u05D1\u05DE\u05E4\u05D4 \u05E7\u05D9\u05D1\u05DC\u05D5 \u05D2\u05D5\u05D1\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8 \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05D0\u05D5 \u05D4\u05E1\u05D5\u05D2. \u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05E9\u05DC \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05E2\u05E6\u05DE\u05D5 \u05D4\u05D5\u05D0 \u05D4\u05D3\u05DE\u05D9\u05D4.</p><p class="p3-attr">\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> \xB7 \u05EA\u05D1\u05DC\u05D9\u05D8: AWS Terrain Tiles \xB7 \u05E9\u05DE\u05D9\u05D9\u05DD: <a href="https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky" target="_blank" rel="noopener">Poly Haven</a> (CC0)</p>':'<p class="p3-hint">\u05D4\u05E9\u05DB\u05D5\u05E0\u05D4 \u05D5\u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05D0\u05DE\u05D9\u05EA\u05D9\u05D9\u05DD. \u05D4\u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1 \u05D1\u05E1\u05E6\u05E0\u05D4 \u05D4\u05DD \u05D4\u05DE\u05D7\u05E9\u05D4 \u05D5\u05DC\u05D0 \u05DE\u05D9\u05E4\u05D5\u05D9 \u05DE\u05D3\u05D5\u05D9\u05E7 \u05E9\u05DC \u05D4\u05E8\u05D7\u05D5\u05D1.</p>')+'<a class="p3-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+n.lat+","+n.lon+'">\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D1\u05BEGoogle Maps \u2190</a></section><section class="p3-pane" data-t="spec" hidden><dl class="p3-spec">'+n.spec.map(o=>"<div><dt>"+ft(o[0])+"</dt><dd>"+ft(o[1])+"</dd></div>").join("")+'</dl><h4>\u05D1\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8</h4><ul class="p3-amen">'+n.amen.map(o=>"<li>"+ft(o)+"</li>").join("")+'</ul><p class="p3-hint">\u05DC\u05E4\u05E0\u05D9 \u05D7\u05EA\u05D9\u05DE\u05D4 \u05D1\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D7\u05D3\u05E9: \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DC\u05D9\u05D5\u05D5\u05D9 \u05D1\u05E0\u05E7\u05D0\u05D9 \u05D5\u05E2\u05E8\u05D1\u05D5\u05EA \u05D7\u05D5\u05E7 \u05DE\u05DB\u05E8, \u05D4\u05D9\u05EA\u05E8 \u05D1\u05E0\u05D9\u05D9\u05D4, \u05D5\u05DE\u05E4\u05E8\u05D8 \u05D8\u05DB\u05E0\u05D9 \u05DE\u05E6\u05D5\u05E8\u05E3 \u05DC\u05D7\u05D5\u05D6\u05D4.</p><a class="p3-link" href="landing.html#guide">\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05E7\u05E0\u05D9\u05D9\u05EA \u05D3\u05D9\u05E8\u05D4 \u05DE\u05E7\u05D1\u05DC\u05DF \u2190</a></section>',jt("[data-rooms]").forEach(o=>o.onclick=()=>{no("units"),jt("#p3F [name=r]").forEach(l=>l.checked=+l.value==+o.dataset.rooms),Vu()});let a=Ce("#p3F");a.b.value=a.b.max,a.addEventListener("input",Vu),Vu(!0)}function Vu(n){let e=Ce("#p3F"),t=jt("[name=r]:checked",e).map(h=>+h.value),i=+e.b.value*1e5,s=+e.f.value,r=e.free.checked,a=e.sea&&e.sea.checked;Ce("#p3Bo").textContent=_i(i),Ce("#p3Fo").textContent=s;let o=h=>(!t.length||t.includes(h.rooms))&&h.price<=i&&h.floor>=s&&(!r||h.status==="free")&&(!a||h.sea),l=$.units.filter(o).sort((h,u)=>h.price-u.price),c=t.length||i<+e.b.max*1e5||s>1||a;$.filt=c&&!n?o:null,n||($.sel=null,Us()),si(),Ce("#p3Count").textContent=l.length+" \u05D3\u05D9\u05E8\u05D5\u05EA \u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA"+($.filt?" \xB7 \u05DE\u05E1\u05D5\u05DE\u05E0\u05D5\u05EA \u05D1\u05DB\u05D7\u05D5\u05DC \u05D1\u05D1\u05E0\u05D9\u05D9\u05DF":""),Ce("#p3List").innerHTML=l.slice(0,60).map(h=>'<li><button type="button" data-u="'+h.id+'"><span class="d" style="--c:'+gi[h.status][1]+'"></span><b>'+h.rooms+" \u05D7\u05D3\u05F3 \xB7 \u05E7\u05D5\u05DE\u05D4 "+h.floor+"</b><span>"+h.sqm+" \u05DE\u05F4\u05E8 \xB7 "+ft(h.dir)+"</span><em>"+_i(h.price)+"</em></button></li>").join(""),jt("#p3List [data-u]").forEach(h=>h.onclick=()=>so($.units.find(u=>u.id===h.dataset.u)))}function MS(){let n=Ce("#p3FloorPane");if(!n)return;if(!$.floor){n.innerHTML='<p class="p3-hint">\u05D1\u05D7\u05E8\u05D5 \u05E7\u05D5\u05DE\u05D4 \u05D1\u05E2\u05DE\u05D5\u05D3\u05EA \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA, \u05D0\u05D5 \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05D3\u05D9\u05E8\u05D4 \u05D1\u05D1\u05E0\u05D9\u05D9\u05DF.</p>';return}let[e,t]=$.floor,i=$.P.buildings[e],s=i.layouts[t],r=$.units.filter(u=>u.b===e&&u.floor===t),a=14,o=250/Math.max(s.W,s.D),l=s.W*o,c=s.D*o,h='<svg class="p3-plate" viewBox="'+(-l/2-a)+" "+(-c/2-a-16)+" "+(l+2*a)+" "+(c+2*a+22)+'"><rect class="bal" x="'+(-l/2-7)+'" y="'+(-c/2-7)+'" width="'+(l+14)+'" height="'+(c+14)+'" rx="3"/>'+r.map(u=>{let d=u.rect;return'<g data-u="'+u.id+'" class="'+($.sel===u?"on":"")+'"><rect x="'+((d.x-d.w/2)*o+1)+'" y="'+((d.z-d.d/2)*o+1)+'" width="'+(d.w*o-2)+'" height="'+(d.d*o-2)+'" style="--c:'+gi[u.status][1]+'"/><text x="'+d.x*o+'" y="'+(d.z*o-3)+'">'+u.rooms+" \u05D7\u05D3\u05F3</text><text class='s' x='"+d.x*o+"' y='"+(d.z*o+12)+"'>"+u.sqm+" \u05DE\u05F4\u05E8</text></g>"}).join("")+'<rect class="core" x="'+-l*.12+'" y="'+-c*.12+'" width="'+l*.24+'" height="'+c*.24+'"/><g class="north" transform="translate('+(l/2+2)+","+(-c/2-12)+')"><path d="M0 -7 L4 4 L0 2 L-4 4Z"/><text y="-9">\u05E6</text></g></svg>';n.innerHTML='<div class="p3-fhead"><button type="button" data-step="1" aria-label="\u05E7\u05D5\u05DE\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4">\u25B2</button><h3>'+($.P.buildings.length>1?ft(i.label)+" \xB7 ":"")+"\u05E7\u05D5\u05DE\u05D4 "+t+'</h3><button type="button" data-step="-1" aria-label="\u05E7\u05D5\u05DE\u05D4 \u05DC\u05DE\u05D8\u05D4">\u25BC</button></div>'+h+'<ul class="p3-funits">'+r.map(u=>'<li><button type="button" data-u="'+u.id+'"><span class="d" style="--c:'+gi[u.status][1]+'"></span><b>\u05D3\u05D9\u05E8\u05D4 '+u.num+" \xB7 "+u.rooms+" \u05D7\u05D3\u05F3</b><span>"+u.sqm+" \u05DE\u05F4\u05E8 \xB7 "+ft(u.dir)+"</span><em>"+(u.status==="sold"?"\u05E0\u05DE\u05DB\u05E8\u05D4":_i(u.price))+"</em></button></li>").join("")+"</ul>",jt("[data-u]",n).forEach(u=>u.onclick=()=>so($.units.find(d=>d.id===u.dataset.u))),jt("[data-step]",n).forEach(u=>u.onclick=()=>{let d=Math.min(i.floors,Math.max(1,t+ +u.dataset.step));Om(e,d)})}function SS(){let n=Ce("#p3Time");n.value=$.hour,n.oninput=()=>{$.play=!1,Ce("#p3Play").setAttribute("aria-pressed",!1),Fu(),$.hour=+n.value,xi()},Ce("#p3Now").onclick=()=>$.live?Fu():Nc(!0),Ce("#p3Play").onclick=()=>{Fu(),$.play=!$.play,Ce("#p3Play").setAttribute("aria-pressed",$.play)},Ce("#p3Snd").onclick=()=>{let t=!$.snd;fm(t)&&($.snd=t,Ce("#p3Snd").setAttribute("aria-pressed",t))},jt("#p3Season button").forEach(t=>t.onclick=()=>{$.live&&Nc(!1),$.season=t.dataset.s,jt("#p3Season button").forEach(i=>i.setAttribute("aria-pressed",i===t)),xi()});let e=(t,i,s)=>{let r=Ce(t);r.setAttribute("aria-pressed",$[i]),r.onclick=()=>{$[i]=!$[i],r.setAttribute("aria-pressed",$[i]),s&&s()}};e("#p3Avail","avail",si),e("#p3Pois","pois"),e("#p3Rot","rot",()=>{lt.autoRotate=$.rot&&!$.sel&&!$.street,io=0}),Ce("#p3Home").onclick=()=>{if(qe){zi(!0),Fc(1.4);return}zi(!0),$.sel=null,$.floor=null,$.filt=null,si(),Us(),Ar(),Fc(1.4)},Ce("#p3Street").onclick=()=>{if(zi(!0),qe&&qe.L.area&&bn&&bn.spot){let o=bn.spot;Bu(new P(o.x,o.y+1.9,o.z),new P(o.tx,o.ty+4.4,o.tz));return}if(qe){let o=Um(qe.sb);Bu(o.eye,o.look);return}let t=$.P.buildings[$.bld],i=new P().subVectors(yt.position,lt.target).setY(0).normalize(),s=Math.max(t.w,t.d)/2+34,r=t.x+i.x*s,a=t.z+i.z*s;Bu(new P(r,Vn(r,a)+1.8,a),new P(t.x,t.top*.3,t.z))},Ce("#p3ExitView").onclick=()=>zi(),Ce("#p3Compass").onclick=()=>{let t=yt.position.distanceTo(lt.target),i=lt.target.clone(),s=Math.asin((yt.position.y-i.y)/t);Gn(new P(i.x,i.y+Math.sin(s)*t,i.z+Math.cos(s)*t),i,1)},Ce("#p3Full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()},Ce("#p3Sheet").onclick=()=>document.body.classList.toggle("p3-sheet-open"),addEventListener("keydown",t=>{t.key==="Escape"&&($.mode==="view"?zi():$.sel&&Bm())})}function nd(){let n="#p="+$.P.id+($.sel?"&u="+$.sel.id:"");try{history.replaceState(null,"",n)}catch{}}function bS(n){return Nu[n]||(Nu[n]=fetch("assets/p3d/osm/"+n+".json").then(e=>e.ok?e.json():null).catch(()=>null)),Nu[n]}var id=n=>n<1e3?n+" \u05DE\u05F3":(n/1e3).toFixed(1)+" \u05E7\u05F4\u05DE";function ES(n,e){if(ti=e,!e){lt.maxDistance=1100,It.fog.near=1100,It.fog.far=4200;return}n.pois0||(n.pois0=n.pois),n.lat=e.lat,n.lon=e.lon,n.pois=e.pois.map(t=>({n:t.n===t.c?t.c:t.n,c:t.c,d:id(t.d),dm:t.d,x:t.x,z:t.z,i:t.i,k:t.k})),lt.maxDistance=720,It.fog.near=650,It.fog.far=2300}var Sm=0;async function Gu(n,e){let t=++Sm,i=qa.find(l=>l.id===n)||qa[0];document.body.classList.add("p3-busy");let s=await bS(i.id);if(t!==Sm)return;document.body.classList.remove("p3-busy"),ES(i,s);let r=i;$.P=r,$.sel=null,$.floor=null,$.filt=null,$.bld=0,zi(!0),$.units=eS(r),oS(r),Nm(r.lat,r.lon),xi(),yS(),Ar(),Us(),no("ov"),document.body.classList.remove("p3-sheet-open"),jt("#p3Projects button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.p===r.id)),document.title=r.name+" \xB7 DiraFinder 3D";let a=Math.max(...r.buildings.map(l=>l.lobby+l.floors*hs));yt.position.set(-520,a+380,620),lt.target.set(0,a*.4,0),Fc(wr?0:3.2),io=performance.now();let o=e&&$.units.find(l=>l.id===e);o&&setTimeout(()=>so(o),1400),nd()}var qe=null,wS=/וילה|קוטג|בית פרטי|דו.?משפחתי|נחלה|משק/;function TS(){let n=new URLSearchParams(location.hash.slice(1));if(!n.has("l")||!n.has("lat"))return null;let e=i=>{let s=parseFloat(n.get(i));return isFinite(s)?s:0},t=n.get("k")||"\u05D3\u05D9\u05E8\u05D4";return{id:n.get("l"),lid:n.get("lid")||"",lat:e("lat"),lon:e("lon"),kind:t,rooms:e("r"),sqm:e("s"),floor:Math.max(0,Math.round(e("f"))),price:e("p"),deal:n.get("d")||"sale",city:n.get("c")||"",hood:n.get("h")||"",street:n.get("st")||"",g:n.get("g")||"hood",cur:n.get("cur")||"\u20AA",real:n.get("real")==="1",area:n.get("area")==="1",pl:n.get("pl")||"",pk:n.get("pk")||"",top:/פנטהאוז/.test(t),house:wS.test(t)&&!/דירת גן/.test(t)}}async function bm(n){let e;for(let t of qp)try{let i=new AbortController,s=setTimeout(()=>i.abort(),45e3),r=await fetch(t,{method:"POST",body:"data="+encodeURIComponent(n),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:i.signal});if(clearTimeout(s),r.ok)return await r.json();e=new Error("HTTP "+r.status)}catch(i){e=i}throw e||new Error("overpass")}async function AS(n,e,t){let i=await fetch(Yp(n,e,t));if(!i.ok)throw new Error("tile "+i.status);let s=await createImageBitmap(await i.blob()),r=document.createElement("canvas");r.width=r.height=256;let a=r.getContext("2d",{willReadFrequently:!0});return a.drawImage(s,0,0),a.getImageData(0,0,256,256).data}async function RS(n){let e="https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=il&accept-language=he&q="+encodeURIComponent(n.street+", "+n.city);try{let t=await(await fetch(e)).json();if(t&&t[0])return[+t[0].lat,+t[0].lon]}catch{}return null}function Dc(n){let e=Ce("#p3Load p");e&&(e.textContent=n)}async function CS(n){document.body.classList.add("p3-listing"),Ce("#p3Load").classList.remove("done"),Dc("\u05DE\u05D0\u05EA\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E0\u05DB\u05E1 \u05D1\u05DE\u05E4\u05D4\u2026");let e=!1;if(n.street){let a=await RS(n);a&&(n.lat=a[0],n.lon=a[1],e=!0)}Dc("\u05D8\u05D5\u05E2\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05D5\u05D4\u05E8\u05D7\u05D5\u05D1\u05D5\u05EA \u05DE\u05BEOpenStreetMap\u2026");let t,i;try{[t,i]=await Promise.all([bm(Zp(n.lat,n.lon)),bm($p(n.lat,n.lon)).catch(()=>({elements:[]}))])}catch{Ce("#p3Load").innerHTML='<p>\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05DE\u05E4\u05D4 \u05DB\u05E8\u05D2\u05E2 (\u05E9\u05E8\u05EA OpenStreetMap \u05E2\u05DE\u05D5\u05E1). \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D1\u05E2\u05D5\u05D3 \u05D3\u05E7\u05D4.</p><a href="'+Zu(n)+'">\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05D5\u05D3\u05E2\u05D4</a>';return}let s=jp(t,{lat:n.lat,lon:n.lon,precise:e,seed:n.lid||n.id,floor:n.floor,house:n.house,rooms:n.rooms,top:n.top});Jp(s,i),Dc("\u05D1\u05D5\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D1\u05DC\u05D9\u05D8\u2026");try{await Kp(s,AS)}catch{Qp(s),s.flat=!0}s.subject||(s.subject={p:[-11,-8,11,-8,11,8,-11,8].map((a,o)=>(o%2,a)),synthetic:!0}),qe={L:n,D:s,precise:e,sb:null,sun:null},Dc("\u05DE\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05E6\u05E0\u05D4\u2026"),LS(n,s),Nm(n.lat,n.lon),xi(),OS();let r=qe.sb.top;yt.position.set(-420,r+300,520),lt.target.set(0,r*.4,0),n.area?(lt.maxDistance=900,Gn(new P(-330,380,420),new P(0,0,0),wr?0:3)):Fc(wr?0:3),io=performance.now(),requestAnimationFrame(()=>setTimeout(()=>Ce("#p3Load").classList.add("done"),300)),n.area||setTimeout(()=>{qe.sun=FS(),Vm()},900),IS(n,s)}var PS="https://raw.githubusercontent.com/devopsdevopshaim-wq/housing-system/plans-data/";async function Em(n){try{let t=await fetch(PS+n);if(t.ok)return await t.json()}catch{}let e=await fetch("assets/data/plans/"+n);if(!e.ok)throw new Error("plans");return e.json()}async function IS(n,e){if(n.pl===""){Wu(null);return}let t;try{t=await Em("geo/"+n.pl+".json")}catch{Wu(null);return}try{let a=(await Em("plans.json")).hoods.find(o=>String(o.i)===String(n.pl));a&&(t.sum=a.s)}catch{}if(!qe||qe.D!==e)return;let{L:i,tags:s}=tm(t,e.pr,Vn);qe.planG=i,qe.geo=t,bn&&bn.addCranes(em(t,e.pr)),Object.values(i).forEach(r=>ot.add(r)),s.forEach(r=>{to(r.html,new P(r.x,r.y,r.z),"pl "+r.cls),Ns[Ns.length-1].layer=r.layer}),Wu(t)}function DS(n,e){qe.planG&&(qe.planG[n].visible=e,Ns.forEach(t=>{t.layer===n&&t.d.classList.toggle("off",!e)}))}function Wu(n){let e=Ce("#p3PlanBox");if(!e)return;let t=qe.L,i="area.html?k="+encodeURIComponent(t.pk||t.city+"|"+t.hood);if(!n){e.innerHTML='<p class="p3-hint">\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05DC\u05E9\u05DB\u05D5\u05E0\u05D4 \u05D4\u05D6\u05D5 \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05DB\u05D0\u05DF. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05EA\u05D9\u05E7 \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4 \u05D4\u05DE\u05DC\u05D0.</p><a class="p3-btn" href="'+i+'">\u05EA\u05D9\u05E7 \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4 \u2190</a>';return}let s={plans:n.plans.length,renew:n.renewal.length,sites:n.sites.length+n.permits.length},r=o=>n.sum&&n.sum.u?n.sum.u[o]||0:n.plans.filter(l=>l.ph===o).reduce((l,c)=>l+Math.max(0,c.du||0),0),a=(o,l,c,h)=>'<label class="p3-plrow"><input type="checkbox" data-pl="'+o+'" checked'+(h?"":" disabled")+'><i style="background:#'+l.toString(16).padStart(6,"0")+'"></i><span>'+c+"</span><b>"+h+"</b></label>";e.innerHTML='<div class="p3-pls">'+a("plans",Fi.planning.c,"\u05E7\u05D5\u05D5\u05D9 \u05EA\u05DB\u05E0\u05D9\u05D5\u05EA (\u05EA\u05D1\u05F4\u05E2)",s.plans)+a("renew",Fi.renew.c,"\u05DE\u05EA\u05D7\u05DE\u05D9 \u05D4\u05EA\u05D7\u05D3\u05E9\u05D5\u05EA \u05E2\u05D9\u05E8\u05D5\u05E0\u05D9\u05EA",s.renew)+a("sites",Fi.site.c,"\u05D0\u05EA\u05E8\u05D9 \u05D1\u05E0\u05D9\u05D9\u05D4 \u05D5\u05D4\u05D9\u05EA\u05E8\u05D9\u05DD",s.sites)+'</div><dl class="p3-facts">'+[["\u05DE\u05D0\u05D5\u05E9\u05E8\u05D5\u05EA",r("approved")],["\u05D1\u05D4\u05E4\u05E7\u05D3\u05D4",r("deposit")],["\u05D1\u05EA\u05DB\u05E0\u05D5\u05DF",r("planning")]].map(o=>"<div><dt>\u05D9\u05D7\u05F4\u05D3 \xB7 "+o[0]+"</dt><dd>"+(o[1]?"+"+o[1].toLocaleString("he-IL"):"\u2014")+"</dd></div>").join("")+'</dl><p class="p3-hint">\u05E7\u05D5\u05D5\u05D9\u05DD \u05D9\u05E8\u05D5\u05E7\u05D9\u05DD: \u05EA\u05DB\u05E0\u05D9\u05D5\u05EA \u05DE\u05D0\u05D5\u05E9\u05E8\u05D5\u05EA \xB7 \u05DB\u05EA\u05D5\u05DE\u05D9\u05DD: \u05D1\u05D4\u05E4\u05E7\u05D3\u05D4 \xB7 \u05DB\u05D7\u05D5\u05DC\u05D9\u05DD \u05DE\u05E7\u05D5\u05D5\u05E7\u05D5\u05D5\u05D9\u05DD: \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF. \u05D4\u05E0\u05E4\u05D7 \u05D4\u05E1\u05D2\u05D5\u05DC \u05DE\u05E2\u05DC \u05DE\u05EA\u05D7\u05DD \u05D4\u05EA\u05D7\u05D3\u05E9\u05D5\u05EA \u05D4\u05D5\u05D0 <b>\u05D4\u05DE\u05D7\u05E9\u05D4 \u05E9\u05DC \u05D4\u05D9\u05E7\u05E3</b> \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D3\u05D9\u05E8\u05D5\u05EA \u05D1\u05EA\u05DB\u05E0\u05D9\u05EA (\u05DB\u05BE115 \u05DE\u05F4\u05E8 \u05D1\u05E8\u05D5\u05D8\u05D5 \u05DC\u05D3\u05D9\u05E8\u05D4 \u05E2\u05DC \u05DB\u05E9\u05DC\u05D9\u05E9 \u05DE\u05D4\u05E9\u05D8\u05D7), \u05DC\u05D0 \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D0\u05D3\u05E8\u05D9\u05DB\u05DC\u05D9. \u05DE\u05E7\u05D5\u05E8\u05D5\u05EA: \u05DE\u05E0\u05D4\u05DC \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF (XPLAN), \u05DE\u05E9\u05E8\u05D3 \u05D4\u05D1\u05D9\u05E0\u05D5\u05D9 \u05D5\u05D4\u05E9\u05D9\u05DB\u05D5\u05DF, \u05E2\u05D9\u05E8\u05D9\u05D9\u05EA \u05EA\u05DC \u05D0\u05D1\u05D9\u05D1-\u05D9\u05E4\u05D5, OpenStreetMap.</p><a class="p3-btn" href="'+i+'">\u05EA\u05D9\u05E7 \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4 \u05D4\u05DE\u05DC\u05D0: \u05E6\u05E4\u05D9, \u05EA\u05DE\u05F4\u05D0 38 \u05D5\u05DB\u05DC \u05D4\u05EA\u05DB\u05E0\u05D9\u05D5\u05EA \u2190</a>',jt("#p3PlanBox [data-pl]").forEach(o=>o.onchange=()=>DS(o.dataset.pl,o.checked))}function Zu(n){return n.area?"area.html?k="+encodeURIComponent(n.pk||n.city+"|"+n.hood):"landing.html?l="+encodeURIComponent(n.id)+(n.lid?"&lid="+encodeURIComponent(n.lid):"")+"#search"}function LS(n,e){ot&&(It.remove(ot),ot.traverse(u=>{u.geometry&&u.geometry.dispose()})),ot=new Yt,It.add(ot),Qa=[],Ju=[],eo=[],Ls=null,ti=e,bn=null,gn=null;let t=e.subject.p,i=1e9,s=-1e9,r=1e9,a=-1e9;for(let u=0;u<t.length;u+=2)i=Math.min(i,t[u]),s=Math.max(s,t[u]),r=Math.min(r,t[u+1]),a=Math.max(a,t[u+1]);let o={x0:i-4,x1:s+4,z0:r-4,z1:a+4},l={id:e.id,listing:!0,buildings:[],pois:[],subject:e.subject};if($.P=l,$.units=[],$.sel=null,Lm(l,e,o,Oc(e.id),new Oe),n.area)qe.sb={top:40,faces:[],aBot:0,aTop:0,ax:0,az:0,area:400,nF:0,meshes:[]};else{let u=Hp(e.subject,{seed:n.lid||n.id,floor:n.floor,house:n.house,rooms:n.rooms,top:n.top},Tr);u.meshes.forEach(d=>ot.add(d)),qe.sb=u,US(u),us=us.concat([u.meshes[0]])}let c=qe.sb;lt.maxDistance=520,lt.minDistance=12,It.fog.near=520,It.fog.far=1700,Ce("#p3Labels").innerHTML="",Ns=[];let h=n.floor===0?n.house?"\u05D4\u05D1\u05D9\u05EA":"\u05E7\u05D5\u05DE\u05EA \u05E7\u05E8\u05E7\u05E2":"\u05E7\u05D5\u05DE\u05D4 "+n.floor;n.area||to('<span class="i">\u2605</span><b>'+ft(n.house?"\u05D4\u05D1\u05D9\u05EA":"\u05D4\u05D3\u05D9\u05E8\u05D4")+"</b><small>"+ft(n.house?c.nF+" \u05E7\u05D5\u05DE\u05D5\u05EA":h)+"</small>",new P(c.ax,c.aTop+3,c.az),"apt"),e.pois.slice(0,9).forEach(u=>to('<span class="i">'+ft(u.i)+"</span><b>"+ft(u.n)+"</b><small>"+ft(id(u.d))+"</small>",new P(u.x,Vn(u.x,u.z)+6,u.z),"poi")),document.title=(n.area?"\u05EA\u05DB\u05E0\u05D5\u05DF \u05D5\u05D1\u05E0\u05D9\u05D9\u05D4 \u05D1"+n.hood:n.kind+" \u05D1"+n.hood)+" \xB7 \u05D4\u05D3\u05DE\u05D9\u05D4 \u05D1\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 \xB7 DiraFinder"}function NS(n){let e=qe.sb,t=e.faces[0]||{nx:.6,nz:.8,mx:0,mz:0},i=Math.min(420,Math.max(110,e.top*3,Math.sqrt(e.area)*4.5))*(yt.aspect<1?1.3:1),s=Math.max(60,e.top*1.35+35),r=Math.atan2(t.nz,t.nx),a=r+.45,o=new P(t.mx+t.nx*1.5,e.aBot+1.5,t.mz+t.nz*1.5),l=new P;e:for(let c of[s,s*1.5])for(let h of[.45,-.45,.9,-.9,0,1.4,-1.4,2,-2,2.6,-2.6,Math.PI])if(l.set(Math.cos(r+h)*i-o.x,c-o.y,Math.sin(r+h)*i-o.z).normalize(),!km(o.x,o.y,o.z,l)){a=r+h,s=c;break e}Gn(new P(Math.cos(a)*i,s,Math.sin(a)*i),new P(e.ax*.5,e.aBot*.7+2,e.az*.5),n)}function Hm(){let n=qe.sb,e=n.faces[0];if(!e)return;let t=new P(e.nx,0,e.nz),i=new P(e.x1+(e.x2-e.x1)*e.eyeT,n.aBot+1.6,e.z1+(e.z2-e.z1)*e.eyeT).add(t.clone().multiplyScalar(.9));Ka={p:yt.position.clone(),t:lt.target.clone()},$.mode="view",document.body.classList.add("p3-viewing"),Ce("#p3ViewTxt").innerHTML="<b>\u05D4\u05E0\u05D5\u05E3 \u05DE"+(qe.L.floor?"\u05E7\u05D5\u05DE\u05D4 "+qe.L.floor:"\u05E7\u05D5\u05DE\u05EA \u05D4\u05E7\u05E8\u05E7\u05E2")+"</b> \xB7 \u05DB\u05D9\u05D5\u05D5\u05DF "+$u(e.nx,e.nz)+" \xB7 \u05D2\u05D5\u05D1\u05D4 \u05E2\u05D9\u05E0\u05D9\u05D9\u05DD "+Math.round(i.y)+" \u05DE\u05F3 \xB7 \u05D2\u05E8\u05E8\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC \u05E1\u05D1\u05D9\u05D1",Gn(i,i.clone().add(t.multiplyScalar(.6)).add(new P(0,-.04,0)),1.8,()=>{Object.assign(lt,{enableZoom:!1,enablePan:!1,rotateSpeed:-.35,minDistance:.3,maxDistance:.8,maxPolarAngle:Math.PI*.86,minPolarAngle:.2})})}function $u(n,e){let t=(Math.atan2(n,-e)*180/Math.PI+360)%360;return["\u05E6\u05E4\u05D5\u05DF","\u05E6\u05E4\u05D5\u05DF\u05BE\u05DE\u05D6\u05E8\u05D7","\u05DE\u05D6\u05E8\u05D7","\u05D3\u05E8\u05D5\u05DD\u05BE\u05DE\u05D6\u05E8\u05D7","\u05D3\u05E8\u05D5\u05DD","\u05D3\u05E8\u05D5\u05DD\u05BE\u05DE\u05E2\u05E8\u05D1","\u05DE\u05E2\u05E8\u05D1","\u05E6\u05E4\u05D5\u05DF\u05BE\u05DE\u05E2\u05E8\u05D1"][Math.round(t/45)%8]}function Xu(n,e,t,i,s){let r=600;for(let a of qe.D.buildings){let o=a._c;if(!o||a._top<=e)continue;let l=o[0]-n,c=o[1]-t,h=l*i+c*s;if(h<-o[2]||h-o[2]>r||Math.abs(l*s-c*i)>o[2])continue;let u=a.p,d=u.length/2;for(let f=0;f<d;f++){let m=(f+1)%d,x=u[f*2]-n,g=u[f*2+1]-t,p=u[m*2]-u[f*2],_=u[m*2+1]-u[f*2+1],M=i*_-s*p;if(Math.abs(M)<1e-9)continue;let y=(x*_-g*p)/M,w=(x*s-g*i)/M;y>.05&&w>=0&&w<=1&&y<r&&(r=y)}}return r}function US(n){let e=n.aBot+1.6-4;n.faces.forEach(t=>{let i=Math.atan2(t.nz,t.nx),s=t.len>6?[.2,.4,.6,.8]:[.5];t.open=-1,t.eyeT=.5;for(let o of s){let l=t.x1+(t.x2-t.x1)*o+t.nx*.5,c=t.z1+(t.z2-t.z1)*o+t.nz*.5,h=Math.min(250,Xu(l,e,c,t.nx,t.nz)),u=(Math.min(250,Xu(l,e,c,Math.cos(i+.45),Math.sin(i+.45)))+Math.min(250,Xu(l,e,c,Math.cos(i-.45),Math.sin(i-.45))))/2;h*.8+u*.2>t.open*.8+(t.side||0)*.2&&(t.open=h,t.side=u,t.eyeT=o)}t.score=t.open*.8+t.side*.2+Math.min(t.len,12)*2;let r=t.x1+(t.x2-t.x1)*t.eyeT+t.nx*1.5,a=t.z1+(t.z2-t.z1)*t.eyeT+t.nz*1.5;qe.D.buildings.some(o=>o._c&&Math.hypot(o._c[0]-r,o._c[1]-a)<o._c[2]+1&&Eu(r,a,o.p))&&(t.score-=1e3,t.party=!0)}),n.faces.sort((t,i)=>i.score-t.score)}function km(n,e,t,i){let s=Math.hypot(i.x,i.z),r=i.x/s,a=i.z/s,o=i.y/s;for(let l=15;l<900;l+=15){let c=n+r*l,h=t+a*l;if(Math.hypot(c,h)>600)break;if(Vn(c,h)>e+o*l)return!0}for(let l of qe.D.buildings){let c=l._c;if(!c||l._top<=e)continue;let h=c[0]-n,u=c[1]-t,d=h*r+u*a;if(d<-c[2]||Math.abs(h*a-u*r)>c[2]||e+o*Math.max(0,d-c[2])>l._top)continue;let f=l.p,m=f.length/2,x=1/0;for(let g=0;g<m;g++){let p=(g+1)%m,_=f[g*2]-n,M=f[g*2+1]-t,y=f[p*2]-f[g*2],w=f[p*2+1]-f[g*2+1],b=r*w-a*y;if(Math.abs(b)<1e-9)continue;let v=(_*w-M*y)/b,S=(_*a-M*r)/b;v>.05&&S>=0&&S<=1&&v<x&&(x=v)}if(x<1/0&&e+o*x<l._top)return!0}return!1}function FS(){let n=qe.sb,e={},t=new P;for(let i of["winter","spring","summer"]){let s=0,r=null,a=null;for(let o=5;o<=20;o+=.25){let{v:l,el:c}=ju(o,i);if(c<.04)continue;let h=Math.hypot(l.x,l.z)||1,u=!1;for(let d of n.faces.slice(0,4))if(!((d.nx*l.x+d.nz*l.z)/h<.1)){for(let f of[.25,.5,.75])if(t.set(d.x1+(d.x2-d.x1)*f+d.nx*.4,n.aBot+1.5,d.z1+(d.z2-d.z1)*f+d.nz*.4),!km(t.x,t.y,t.z,l)){u=!0;break}if(u)break}u&&(s++,r===null&&(r=o),a=o+.25)}e[i]={h:s/4,first:r,last:a}}return e}var wm=n=>String(Math.floor(n)).padStart(2,"0")+":"+String(Math.round(n%1*60)).padStart(2,"0");function Vm(){let n=Ce("#p3SunBox");if(!n||!qe.sun)return;let e={winter:"\u05D7\u05D5\u05E8\u05E3",spring:"\u05D0\u05D1\u05D9\u05D1 / \u05E1\u05EA\u05D9\u05D5",summer:"\u05E7\u05D9\u05E5"};n.innerHTML=Object.entries(qe.sun).map(([s,r])=>'<div class="p3-sunrow"><span>'+e[s]+'</span><i><b style="width:'+Math.min(100,r.h/12*100)+'%"></b></i><strong>'+(r.h?r.h.toFixed(r.h%1?1:0)+" \u05E9\u05F3":"\u05D0\u05D9\u05DF")+"</strong>"+(r.first!==null?"<small>"+wm(r.first)+"\u2013"+wm(r.last)+"</small>":"<small>&nbsp;</small>")+"</div>").join("");let t=qe.sun.winter.h,i=t>=4?"\u05D4\u05E8\u05D1\u05D4 \u05E9\u05DE\u05E9 \u05D1\u05D7\u05D5\u05E8\u05E3: \u05D7\u05DD \u05D5\u05DE\u05D5\u05D0\u05E8 \u05D1\u05E2\u05D5\u05E0\u05D4 \u05D4\u05E7\u05E8\u05D4.":t>=2?"\u05E9\u05DE\u05E9 \u05D7\u05DC\u05E7\u05D9\u05EA \u05D1\u05D7\u05D5\u05E8\u05E3.":t>0?"\u05DE\u05E2\u05D8 \u05E9\u05DE\u05E9 \u05D9\u05E9\u05D9\u05E8\u05D4 \u05D1\u05D7\u05D5\u05E8\u05E3.":"\u05D1\u05DC\u05D9 \u05E9\u05DE\u05E9 \u05D9\u05E9\u05D9\u05E8\u05D4 \u05D1\u05D7\u05D5\u05E8\u05E3, \u05DC\u05E4\u05D9 \u05D4\u05E6\u05D3 \u05D5\u05D4\u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1.";Ce("#p3SunSum").textContent=i}function OS(){let n=qe.L,e=qe.D,t=qe.sb;Ce("#p3Projects").innerHTML='<a class="p3-backchip" href="'+Zu(n)+'"><b>\u2192 \u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05D5\u05D3\u05E2\u05D4</b><span>'+ft(n.hood)+"</span></a>",Ce("#p3Stack").hidden=!0,Ce(".p3-demo").textContent=n.real?"\u05DE\u05D5\u05D3\u05E2\u05D4 \u05DE\u05D4\u05D0\u05EA\u05E8":"\u05E0\u05DB\u05E1 \u05DC\u05D4\u05D3\u05D2\u05DE\u05D4",Ce("#p3Name").textContent=n.kind+(n.rooms?" \xB7 "+n.rooms+" \u05D7\u05D3\u05F3":""),Ce("#p3Tag").textContent=(n.street?n.street+", ":"")+n.hood+", "+n.city;let i=n.price?n.cur+Math.round(n.price).toLocaleString("he-IL")+(n.deal==="rent"?" \u05DC\u05D7\u05D5\u05D3\u05E9":""):"\u2014",s=n.house?"\u2014":(n.floor===0?"\u05E7\u05E8\u05E7\u05E2":n.floor)+" \u05DE\u05EA\u05D5\u05DA "+(t.nF-1||0),r=n.area?[["pl","\u05EA\u05DB\u05E0\u05D5\u05DF \u05D5\u05D1\u05E0\u05D9\u05D9\u05D4"],["loc","\u05DE\u05D9\u05E7\u05D5\u05DD"]]:[["ov","\u05E1\u05E7\u05D9\u05E8\u05D4"],["sun","\u05E9\u05DE\u05E9 \u05D5\u05E0\u05D5\u05E3"],["pl","\u05EA\u05DB\u05E0\u05D5\u05DF"],["loc","\u05DE\u05D9\u05E7\u05D5\u05DD"]];Ce("#p3Tabs").innerHTML=r.map(([c,h],u)=>'<button role="tab" type="button" data-t="'+c+'" aria-selected="'+!u+'">'+h+"</button>").join("");let a=c=>c?"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D0\u05D5\u05EA\u05E8 \u05D1\u05DE\u05E4\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05E9\u05D1\u05DE\u05D5\u05D3\u05E2\u05D4. \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DA \u05D4\u05E7\u05D5\u05DE\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8.":n.house?"\u05D4\u05DE\u05D5\u05D3\u05E2\u05D4 \u05DE\u05E6\u05D9\u05D9\u05E0\u05EA \u05E9\u05DB\u05D5\u05E0\u05D4 \u05D1\u05DC\u05D1\u05D3, \u05D5\u05DC\u05DB\u05DF \u05DE\u05D5\u05E6\u05D2 \u05D1\u05D9\u05EA \u05E6\u05DE\u05D5\u05D3 \u05E7\u05E8\u05E7\u05E2 \u05D0\u05DE\u05D9\u05EA\u05D9 \u05D5\u05DE\u05D9\u05D9\u05E6\u05D2 \u05D1\u05E9\u05DB\u05D5\u05E0\u05D4, \u05DC\u05D0 \u05D4\u05D1\u05D9\u05EA \u05E2\u05E6\u05DE\u05D5.":"\u05D4\u05DE\u05D5\u05D3\u05E2\u05D4 \u05DE\u05E6\u05D9\u05D9\u05E0\u05EA \u05E9\u05DB\u05D5\u05E0\u05D4 \u05D1\u05DC\u05D1\u05D3, \u05D5\u05DC\u05DB\u05DF \u05DE\u05D5\u05E6\u05D2 \u05D1\u05E0\u05D9\u05D9\u05DF \u05DE\u05D2\u05D5\u05E8\u05D9\u05DD \u05D0\u05DE\u05D9\u05EA\u05D9 \u05D5\u05DE\u05D9\u05D9\u05E6\u05D2 \u05D1\u05E9\u05DB\u05D5\u05E0\u05D4, \u05D1\u05D2\u05D5\u05D1\u05D4 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E7\u05D5\u05DE\u05D4, \u05D5\u05DC\u05D0 \u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05E2\u05E6\u05DE\u05D5.",o=[["\u05DE\u05D7\u05D9\u05E8",i],["\u05D7\u05D3\u05E8\u05D9\u05DD",n.rooms||"\u2014"],["\u05E9\u05D8\u05D7",n.sqm?n.sqm+" \u05DE\u05F4\u05E8":"\u2014"],["\u05E7\u05D5\u05DE\u05D4",s],["\u05D2\u05D5\u05D1\u05D4 \u05D4\u05D1\u05E0\u05D9\u05D9\u05DF","\u05DB\u05BE"+Math.round(t.top)+" \u05DE\u05F3 \xB7 "+t.nF+" \u05E7\u05D5\u05DE\u05D5\u05EA"],["\u05DB\u05D9\u05D5\u05D5\u05DF \u05E2\u05D9\u05E7\u05E8\u05D9",t.faces[0]?$u(t.faces[0].nx,t.faces[0].nz):"\u2014"]];n.area&&(Ce(".p3-demo").textContent="\u05EA\u05D9\u05E7 \u05E9\u05DB\u05D5\u05E0\u05D4",Ce("#p3Name").textContent="\u05EA\u05DB\u05E0\u05D5\u05DF \u05D5\u05D1\u05E0\u05D9\u05D9\u05D4 \xB7 "+n.hood,Ce("#p3Tag").textContent=n.city+" \xB7 \u05E1\u05D1\u05D9\u05D1 \u05DE\u05E8\u05DB\u05D6 \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4");let l='<section class="p3-pane" data-t="pl"'+(n.area?"":" hidden")+'><h3 class="p3-h">\u05DE\u05D4 \u05DE\u05EA\u05D5\u05DB\u05E0\u05DF \u05D5\u05E0\u05D1\u05E0\u05D4 \u05E1\u05D1\u05D9\u05D1</h3><div id="p3PlanBox"><p class="p3-hint">\u05D8\u05D5\u05E2\u05E0\u05D9\u05DD \u05EA\u05DB\u05E0\u05D9\u05D5\u05EA\u2026</p></div></section>';Ce("#p3Panes").innerHTML=(n.area?l:"")+(n.area?"":'<section class="p3-pane" data-t="ov"><dl class="p3-facts">'+o.map(c=>"<div><dt>"+c[0]+"</dt><dd>"+ft(String(c[1]))+"</dd></div>").join("")+'</dl><div id="p3Money">'+(n.deal==="sale"&&n.price&&n.cur==="\u20AA"?td({price:n.price}):"")+'</div><div class="p3-cta"><button type="button" id="p3AptView" class="p3-btn">\u05D4\u05E0\u05D5\u05E3 \u05DE\u05D4\u05D7\u05DC\u05D5\u05DF</button><a class="p3-btn ghost" href="'+Zu(n)+'">\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05D5\u05D3\u05E2\u05D4</a></div><p class="p3-hint">'+ft(a(qe.precise))+" "+(t.fromMap?"\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05E0\u05DC\u05E7\u05D7 \u05DE\u05D4\u05DE\u05E4\u05D4.":"\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05D0 \u05DE\u05E1\u05D5\u05DE\u05DF \u05D1\u05DE\u05E4\u05D4, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D5\u05D0 \u05DE\u05E9\u05D5\u05E2\u05E8.")+" \u05D4\u05E1\u05D1\u05D9\u05D1\u05D4 (\u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD, \u05E8\u05D7\u05D5\u05D1\u05D5\u05EA, \u05E4\u05D0\u05E8\u05E7\u05D9\u05DD \u05D5\u05EA\u05D1\u05DC\u05D9\u05D8) \u05D0\u05DE\u05D9\u05EA\u05D9\u05EA \u05D5\u05DE\u05D2\u05D9\u05E2\u05D4 \u05DE\u05BEOpenStreetMap \u05D5\u05DE\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D2\u05D5\u05D1\u05D4"+(e.flat?" (\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D2\u05D5\u05D1\u05D4 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05E0\u05D5, \u05D5\u05DC\u05DB\u05DF \u05D4\u05E7\u05E8\u05E7\u05E2 \u05DE\u05D5\u05E6\u05D2\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4)":"")+'.</p></section><section class="p3-pane" data-t="sun" hidden><h3 class="p3-h">\u05E9\u05E2\u05D5\u05EA \u05E9\u05DE\u05E9 \u05D9\u05E9\u05D9\u05E8\u05D4 \u05E2\u05DC \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA \u05D4\u05D3\u05D9\u05E8\u05D4</h3><div id="p3SunBox" class="p3-sunbox"><p class="p3-hint">\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD\u2026</p></div><p id="p3SunSum" class="p3-sunsum"></p>'+(t.faces[0]?'<p class="p3-viewsum"><b>\u05D4\u05E0\u05D5\u05E3:</b> '+(t.faces[0].open>=240?"\u05E4\u05EA\u05D5\u05D7 \u05DC\u05DE\u05E8\u05D7\u05E7 \u05E9\u05DC \u05D9\u05D5\u05EA\u05E8 \u05DE\u05BE250 \u05DE\u05F3":t.faces[0].open<25?"\u05E7\u05E8\u05D5\u05D1 \u05DC\u05D1\u05E0\u05D9\u05D9\u05DF \u05E9\u05DE\u05DE\u05D5\u05DC (\u05DB\u05BE"+Math.round(t.faces[0].open)+" \u05DE\u05F3)":"\u05E4\u05EA\u05D5\u05D7 \u05DC\u05DB\u05BE"+Math.round(t.faces[0].open)+" \u05DE\u05F3 \u05E2\u05D3 \u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E7\u05E8\u05D5\u05D1")+" \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF "+$u(t.faces[0].nx,t.faces[0].nz)+", \u05D1\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E7\u05D5\u05DE\u05D4.</p>":"")+'<p class="p3-hint">\u05D4\u05D7\u05D9\u05E9\u05D5\u05D1: \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E9\u05DE\u05E9 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9 \u05DC\u05E7\u05D5 \u05E8\u05D5\u05D7\u05D1 32\xB0 \u05DB\u05DC \u05E8\u05D1\u05E2 \u05E9\u05E2\u05D4, \u05D5\u05D4\u05E6\u05DC\u05DC\u05D4 \u05DE\u05D4\u05D1\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05E9\u05DE\u05E1\u05D1\u05D9\u05D1 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D1\u05D4\u05DD \u05D1\u05DE\u05E4\u05D4. \u05D6\u05D4 \u05D0\u05D5\u05DE\u05D3\u05DF: \u05E2\u05E6\u05D9\u05DD, \u05DE\u05E8\u05E4\u05E1\u05D5\u05EA \u05D5\u05DE\u05D9\u05E7\u05D5\u05DD \u05D4\u05D7\u05DC\u05D5\u05E0\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7 \u05DC\u05D0 \u05E0\u05DB\u05DC\u05DC\u05D9\u05DD. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05E6\u05DC \u05D1\u05DB\u05DC \u05E9\u05E2\u05D4 \u05E2\u05DD \u05D4\u05E1\u05E8\u05D2\u05DC \u05DC\u05DE\u05D8\u05D4.</p><div class="p3-cta"><button type="button" class="p3-btn" data-view>\u05D4\u05E0\u05D5\u05E3 \u05DE\u05D4\u05D7\u05DC\u05D5\u05DF</button></div></section>'+l)+'<section class="p3-pane" data-t="loc" hidden><iframe class="p3-map" title="\u05DE\u05E4\u05D4" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox='+(e.lon-.01)+"%2C"+(e.lat-.007)+"%2C"+(e.lon+.01)+"%2C"+(e.lat+.007)+"&layer=mapnik&marker="+e.lat+"%2C"+e.lon+'"></iframe><ul class="p3-pois">'+e.pois.map(c=>'<li><span class="i">'+ft(c.i)+"</span>"+(c.c!==c.n?"<small>"+ft(c.c)+"</small> ":"")+ft(c.n)+"<b>"+ft(id(c.d))+"</b></li>").join("")+'</ul><p class="p3-hint">\u05DE\u05E8\u05D7\u05E7\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D0\u05D5\u05D5\u05D9\u05E8\u05D9.</p><p class="p3-attr">\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> \xB7 \u05EA\u05D1\u05DC\u05D9\u05D8: AWS Terrain Tiles \xB7 \u05E9\u05DE\u05D9\u05D9\u05DD: <a href="https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky" target="_blank" rel="noopener">Poly Haven</a> (CC0)</p><a class="p3-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+e.lat+","+e.lon+'">\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D1\u05BEGoogle Maps \u2190</a></section>',jt("#p3Tabs button").forEach(c=>c.onclick=()=>no(c.dataset.t)),jt("#p3AptView, [data-view]").forEach(c=>c.onclick=()=>{document.body.classList.remove("p3-sheet-open"),Hm()}),Vm()}function BS(){if(!window.WebGLRenderingContext||!document.createElement("canvas").getContext("webgl2")){Ce("#p3Load").innerHTML='<p>\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05EA\u05D5\u05DE\u05DA \u05D1\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL2). \u05E0\u05E1\u05D5 Chrome, Safari \u05D0\u05D5 Edge \u05DE\u05E2\u05D5\u05D3\u05DB\u05E0\u05D9\u05DD.</p><a href="landing.html">\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D0\u05EA\u05E8</a>';return}Ce("#p3Projects").innerHTML=qa.map(t=>'<button type="button" data-p="'+t.id+'"><b>'+ft(t.name)+"</b><span>"+ft(t.city)+"</span></button>").join(""),jt("#p3Projects button").forEach(t=>t.onclick=()=>Gu(t.dataset.p)),sS(),SS();let n=TS();if(n){CS(n),Tm(),window.DF_P3D={streetView:()=>qe&&Um(qe.sb),S:$,camera:yt,controls:lt,setTime:xi,get life(){return bn},get L(){return qe},get renderer(){return Ot},aptView:Hm,exitView:zi};return}let e=new URLSearchParams(location.hash.slice(1));Gu(e.get("p")||qa[0].id,e.get("u")).then(()=>requestAnimationFrame(()=>setTimeout(()=>Ce("#p3Load").classList.add("done"),350))),Tm(),window.DF_P3D={S:$,selectUnit:so,enterView:zm,exitView:zi,loadProject:Gu,camera:yt,controls:lt,setTime:xi,get life(){return bn},get real(){return ti},get renderer(){return Ot}}}function Tm(){fetch("https://raw.githubusercontent.com/devopsdevopshaim-wq/housing-system/live-data/live.json",{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).catch(()=>fetch("assets/data/live.json").then(e=>e.json())).then(e=>{$.rates=e,$.sel&&Us(),qe&&qe.sb&&qe.L.deal==="sale"&&qe.L.cur==="\u20AA"&&Ce("#p3Money")&&(Ce("#p3Money").innerHTML=td({price:qe.L.price}))}).catch(()=>{})}BS();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
