(()=>{var zf=Object.defineProperty;var Hf=(i,t)=>{for(var e in t)zf(i,e,{get:t[e],enumerable:!0})};var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ru=0,bc=1,Cu=2;var Ji=1,Pu=2,Bs=3,jn=0,on=1,He=2,$i=0,ks=1,Mc=2,Sc=3,Ec=4,Iu=5;var ji=100,Lu=101,Du=102,Nu=103,Uu=104,Fu=200,Ou=201,Bu=202,ku=203,wc=204,Tc=205,zu=206,Hu=207,Gu=208,Vu=209,Wu=210,Xu=211,qu=212,Yu=213,Zu=214,Wo=0,Xo=1,qo=2,Ms=3,Yo=4,Zo=5,Ko=6,Jo=7,wa=0,Ku=1,Ju=2,Qn=0,Ac=1,Rc=2,Cc=3,Qi=4,Pc=5,Ic=6,Lc=7;var Dc=300,ts=301,zs=302,Ta=303,Aa=304,Ai=1e3,Kn=1001,$o=1002,nn=1003,$u=1004;var Kr=1005;var _n=1006,Ra=1007;var gi=1008;var Mn=1009,Nc=1010,Uc=1011,Hs=1012,Ca=1013,Hn=1014,Dn=1015,Gn=1016,Pa=1017,Ia=1018,es=1020,Fc=35902,Oc=35899,Bc=1021,kc=1022,Vn=1023,ui=1026,xi=1027,La=1028,Da=1029,Fi=1030,Na=1031;var Ua=1033,Jr=33776,$r=33777,jr=33778,Qr=33779,Fa=35840,Oa=35841,Ba=35842,ka=35843,za=36196,Ha=37492,Ga=37496,Va=37488,Wa=37489,to=37490,Xa=37491,qa=37808,Ya=37809,Za=37810,Ka=37811,Ja=37812,$a=37813,ja=37814,Qa=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,hl=36284,eo=36285,ul=36286;var mr=2300,jo=2301,Go=2302,ac=2303,lc=2400,cc=2401,hc=2402;var ju=3200;var no=0,Qu=1,Wn="",Pe="srgb",gr="srgb-linear",xr="linear",Te="srgb";var Vo=7680;var td=519,ed=512,nd=513,id=514,zc=515,sd=516,rd=517,Hc=518,Gc=519,od=35044;var Vc="300 es",In=2e3,Ss=2001;function Gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=_r("canvas");return i.style.display="block",i}var qh={},Es=null;function Wc(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=ld(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=ld(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wi(...i){let t=i.join(" ");t in qh||(qh[t]=!0,Jt(...i))}function cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hd={[Wo]:Wo,[qo]:Ko,[Yo]:Yo,[Ms]:Zo,[Xo]:Xo,[Ko]:qo,[Jo]:Jo,[Zo]:Ms},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,ur=Math.PI/180,ws=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function Wf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xf(i,t,e){return i!==t?(e-i)/(t-i):0}function dr(i,t,e){return(1-e)*i+e*t}function qf(i,t,e,n){return dr(i,t,1-Math.exp(-e*n))}function Yf(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $f(i,t){return i+Math.random()*(t-i)}function jf(i){return i*(.5-Math.random())}function Qf(i){i!==void 0&&(Yh=i);let t=Yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tp(i){return i*ur}function ep(i){return i*ws}function np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(i,t){if(t.constructor===Float32Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dd(i,t){if(t.constructor===Float32Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dl={DEG2RAD:ur,RAD2DEG:ws,generateUUID:ns,clamp:de,euclideanModulo:Xc,mapLinear:Wf,inverseLerp:Xf,lerp:dr,damp:qf,pingpong:Yf,smoothstep:Zf,smootherstep:Kf,randInt:Jf,randFloat:$f,randFloatSpread:jf,seededRandom:Qf,degToRad:tp,radToDeg:ep,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:qc,setQuaternionFromProperEuler:sp,normalize:dd,denormalize:ud},Qc=class Qc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qc.prototype.isVector2=!0;var ft=Qc,Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,a=Math.sin(a*y)/b,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},th=class th{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};th.prototype.isVector3=!0;var C=th,Bl=new C,Zh=new Ae,eh=class eh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],b=s[4],v=s[7],S=s[2],T=s[5],_=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*b+l*T,r[6]=o*m+a*v+l*_,r[1]=c*x+h*y+u*S,r[4]=c*g+h*b+u*T,r[7]=c*m+h*v+u*_,r[2]=d*x+f*y+p*S,r[5]=d*g+f*b+p*T,r[8]=d*m+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};eh.prototype.isMatrix3=!0;var re=eh,kl=new re,Kh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var ve=rp();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=_r("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zl(s[o].image)):r.push(zl(s[o]))}else r=zl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var ap=0,Hl=new C,yn=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=_n,o=gi,a=Vn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ns(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Dc;yn.DEFAULT_ANISOTROPY=1;var nh=class nh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,S=(m+1)/2,T=(h+d)/4,_=(u+x)/4,E=(p+g)/4;return b>v&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=_/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nh.prototype.isVector4=!0;var Oe=nh,ta=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ea=class Ea{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ea().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,cp)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),bi.crossVectors(n,En),bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),bi.crossVectors(n,En)),bi.normalize(),xo.crossVectors(En,bi),s[0]=bi.x,s[4]=xo.x,s[8]=En.x,s[1]=bi.y,s[5]=xo.y,s[9]=En.y,s[2]=bi.z,s[6]=xo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],b=n[7],v=n[11],S=n[15],T=s[0],_=s[4],E=s[8],I=s[12],P=s[1],D=s[5],L=s[9],G=s[13],N=s[2],V=s[6],K=s[10],W=s[14],pt=s[3],$=s[7],ct=s[11],ht=s[15];return r[0]=o*T+a*P+l*N+c*pt,r[4]=o*_+a*D+l*V+c*$,r[8]=o*E+a*L+l*K+c*ct,r[12]=o*I+a*G+l*W+c*ht,r[1]=h*T+u*P+d*N+f*pt,r[5]=h*_+u*D+d*V+f*$,r[9]=h*E+u*L+d*K+f*ct,r[13]=h*I+u*G+d*W+f*ht,r[2]=p*T+x*P+g*N+m*pt,r[6]=p*_+x*D+g*V+m*$,r[10]=p*E+x*L+g*K+m*ct,r[14]=p*I+x*G+g*W+m*ht,r[3]=y*T+b*P+v*N+S*pt,r[7]=y*_+b*D+v*V+S*$,r[11]=y*E+b*L+v*K+S*ct,r[15]=y*I+b*G+v*W+S*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*d,b=a*f-c*u,v=a*d-l*u,S=o*f-c*h,T=o*d-l*h,_=o*u-a*h;return e*(x*y-g*b+m*v)-n*(p*y-g*S+m*T)+s*(p*b-x*S+m*_)-r*(p*v-x*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,b=e*l-s*o,v=e*c-r*o,S=n*l-s*a,T=n*c-r*a,_=s*c-r*l,E=h*x-u*p,I=h*g-d*p,P=h*m-f*p,D=u*g-d*x,L=u*m-f*x,G=d*m-f*g,N=y*G-b*L+v*D+S*P-T*I+_*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return t[0]=(a*G-l*L+c*D)*V,t[1]=(s*L-n*G-r*D)*V,t[2]=(x*_-g*T+m*S)*V,t[3]=(d*T-u*_-f*S)*V,t[4]=(l*P-o*G-c*I)*V,t[5]=(e*G-s*P+r*I)*V,t[6]=(g*v-p*_-m*b)*V,t[7]=(h*_-d*v+f*b)*V,t[8]=(o*L-a*P+c*E)*V,t[9]=(n*P-e*L-r*E)*V,t[10]=(p*T-x*v+m*y)*V,t[11]=(u*v-h*T-f*y)*V,t[12]=(a*I-o*D-l*E)*V,t[13]=(e*D-n*I+s*E)*V,t[14]=(x*b-p*S-g*y)*V,t[15]=(h*S-u*b+d*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,b=l*h,v=l*u,S=n.x,T=n.y,_=n.z;return s[0]=(1-(x+m))*S,s[1]=(f+v)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+b)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,h=1/a,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===In)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ss)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===In)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ss)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ea.prototype.isMatrix4=!0;var $t=Ea,ls=new C,On=new $t,lp=new C(0,0,0),cp=new C(1,1,1),bi=new C,xo=new C,En=new C,$h=new $t,jh=new Ae,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hp=0,Qh=new C,cs=new Ae,ri=new $t,_o=new C,sr=new C,up=new C,dp=new Ae,tu=new C(1,0,0),eu=new C(0,1,0),nu=new C(0,0,1),iu={type:"added"},fp={type:"removed"},hs={type:"childadded",child:null},Gl={type:"childremoved",child:null},Ye=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new fn,n=new Ae,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new re}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_o.copy(t):_o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(sr,_o,this.up):ri.lookAt(_o,sr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ri),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),hs.child=t,this.dispatchEvent(hs),hs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new C(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ge=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Xc(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vl(o,r,t+1/3),this.g=Vl(o,r,t),this.b=Vl(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ve.workingToColorSpace(dn.copy(this),t),Math.round(de(dn.r*255,0,255))*65536+Math.round(de(dn.g*255,0,255))*256+Math.round(de(dn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Pe){ve.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(yo);let n=dr(Mi.h,yo.h,e),s=dr(Mi.s,yo.s,e),r=dr(Mi.l,yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Wt;Wt.NAMES=fd;var vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},di=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new C,oi=new C,Wl=new C,ai=new C,us=new C,ds=new C,su=new C,Xl=new C,ql=new C,Yl=new C,Zl=new Oe,Kl=new Oe,Jl=new Oe,Ti=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),oi.subVectors(n,e),Wl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(oi),l=Bn.dot(Wl),c=oi.dot(oi),h=oi.dot(Wl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zl.setScalar(0),Kl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),Jl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),oi.subVectors(t,e),Bn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),Xl.subVectors(t,n);let l=us.dot(Xl),c=ds.dot(Xl);if(l<=0&&c<=0)return e.copy(n);ql.subVectors(t,s);let h=us.dot(ql),u=ds.dot(ql);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(us,o);Yl.subVectors(t,r);let f=us.dot(Yl),p=ds.dot(Yl);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ds,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return su.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(su,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),bo.subVectors(this.max,rr),fs.subVectors(t.a,rr),ps.subVectors(t.b,rr),ms.subVectors(t.c,rr),Si.subVectors(ps,fs),Ei.subVectors(ms,ps),ki.subVectors(fs,ms);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-ki.z,ki.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,ki.z,0,-ki.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-ki.y,ki.x,0];return!$l(e,fs,ps,ms,bo)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,fs,ps,ms,bo))?!1:(Mo.crossVectors(Si,Ei),e=[Mo.x,Mo.y,Mo.z],$l(e,fs,ps,ms,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new C,new C,new C,new C,new C,new C,new C,new C],kn=new C,vo=new Jn,fs=new C,ps=new C,ms=new C,Si=new C,Ei=new C,ki=new C,rr=new C,bo=new C,Mo=new C,zi=new C;function $l(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new C,So=new ft,mp=0,ze=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dd(t,this.array)}};var br=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=new Jn,or=new C,jl=new C,fi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(jl)),this.expandByPoint(or.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xp=0,Pn=new $t,Ql=new Ye,gs=new C,wn=new Jn,ar=new Jn,tn=new C,Ie=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gf(t)?Mr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(wn.min,ar.min),wn.expandByPoint(tn),tn.addVectors(wn.max,ar.max),wn.expandByPoint(tn)):(wn.expandByPoint(ar.min),wn.expandByPoint(ar.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),tn.add(gs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new C,l[I]=new C;let h=new C,u=new C,d=new C,f=new ft,p=new ft,x=new ft,g=new C,m=new C;function y(I,P,D){c[I]=c[P]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),a[I].add(g),a[P].add(g),a[D].add(g),l[I].add(m),l[P].add(m),l[D].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,P=b.length;I<P;++I){let D=b[I],L=D.start,G=D.count;for(let N=L,V=L+G;N<V;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new C,S=new C,T=new C,_=new C;function E(I){T.fromBufferAttribute(s,I),_.copy(T);let P=a[I];v.copy(P),v.sub(T.multiplyScalar(T.dot(P))).normalize(),S.crossVectors(_,P);let L=S.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,L)}for(let I=0,P=n.count;I<P;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new ze(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new C,_p=new C,yp=new re,Tn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yp.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vp=0,$n=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ks,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new C,ec=new C,Eo=new C,wo=new C,Ri=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(ec);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=wo.dot(this.direction),l=-wo.dot(Eo),c=wo.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ec).addScaledVector(Eo,d),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,b=n.z-o.z,v=Math.abs(l),S=Math.abs(c),T=Math.abs(h),_,E,I,P,D,L,G,N,V,K,W,pt;if(v>=S&&v>=T?(I=l,L=u,V=p,pt=m,l>=0?(_=c,E=h,P=d,D=f,G=x,N=g,K=y,W=b):(_=h,E=c,P=f,D=d,G=g,N=x,K=b,W=y)):S>=T?(I=c,L=d,V=x,pt=y,c>=0?(_=h,E=l,P=f,D=u,G=g,N=p,K=b,W=m):(_=l,E=h,P=u,D=f,G=p,N=g,K=m,W=b)):(I=h,L=f,V=g,pt=b,h>=0?(_=l,E=c,P=u,D=d,G=p,N=x,K=m,W=y):(_=c,E=l,P=d,D=u,G=x,N=p,K=y,W=m)),I===0)return null;let $=_/I,ct=E/I,ht=1/I,Pt=P-$*L,xt=D-ct*L,et=G-$*V,bt=N-ct*V,Ut=K-$*pt,kt=W-ct*pt,_t=Ut*bt-kt*et,Ot=Pt*kt-xt*Ut,Re=et*xt-bt*Pt;if(s){if(_t<0||Ot<0||Re<0)return null}else if((_t<0||Ot<0||Re<0)&&(_t>0||Ot>0||Re>0))return null;let Kt=_t+Ot+Re;if(Kt===0)return null;let ue=ht*(_t*L+Ot*V+Re*pt);return(Kt>0?ue<0:ue>0)?null:this.at(ue/Kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new $t,Hi=new Ri,To=new fi,ou=new C,Ao=new C,Ro=new C,Co=new C,nc=new C,Po=new C,au=new C,Io=new C,Rt=class extends Ye{constructor(t=new Ie,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nc.fromBufferAttribute(u,t),o?Po.addScaledVector(nc,h):Po.addScaledVector(nc.sub(e),h))}e.add(Po)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(To.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(To,ou)===null||Hi.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(ru.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=b;v<S;v+=3){let T=a.getX(v),_=a.getX(v+1),E=a.getX(v+2);s=Lo(this,m,t,n,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=Lo(this,o,t,n,c,h,u,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=b;v<S;v+=3){let T=v,_=v+1,E=v+2;s=Lo(this,m,t,n,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,b=g+1,v=g+2;s=Lo(this,o,t,n,c,h,u,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bp(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===jn,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Co);let h=bp(i,t,e,n,Ao,Ro,Co,au);if(h){let u=new C;Ti.getBarycoord(au,Ao,Ro,Co,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,u,new ft)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};Ti.getNormal(Ao,Ro,Co,d.normal),h.face=d,h.barycoord=u}return h}var Sr=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new $t,lu=new $t,Do=[],cu=new Jn,Mp=new $t,lr=new Rt,cr=new fi,Xe=class extends Rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),cu.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),cr.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),lu.multiplyMatrices(n,xs),lr.matrixWorld=lu,lr.raycast(t,Do);for(let o=0,a=Do.length;o<a;o++){let l=Do[o];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,La,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new fi,Sp=new ft(.5,.5),No=new C,Ci=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],b=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,m-p,S-y).normalize(),s[1].setComponents(c+o,f+h,m+p,S+y).normalize(),s[2].setComponents(c+a,f+u,m+x,S+b).normalize(),s[3].setComponents(c-a,f-u,m-x,S-b).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,S-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-v).normalize(),e===In)s[5].setComponents(c+l,f+d,m+g,S+v).normalize();else if(e===Ss)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Sp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new $t,na=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ia=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new $t,uc=new Ri,Uo=new fi,Fo=new C,Er=class extends Ye{constructor(t=new Ie,e=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;uu.copy(s).invert(),uc.copy(t.ray).applyMatrix4(uu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Fo.fromBufferAttribute(u,g),du(Fo,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Fo.fromBufferAttribute(u,p),du(Fo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function du(i,t,e,n,s,r,o){let a=uc.distanceSqToPoint(i);if(a<e){let l=new C;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends yn{constructor(t=[],e=ts,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ze=class extends yn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends yn{constructor(t,e,n=Hn,s,r,o,a=nn,l=nn,c,h=ui,u=1){if(h!==ui&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends pi{constructor(t,e=Hn,n=ts,s,r,o=nn,a=nn,l,c=ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oe=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function p(x,g,m,y,b,v,S,T,_,E,I){let P=v/_,D=S/E,L=v/2,G=S/2,N=T/2,V=_+1,K=E+1,W=0,pt=0,$=new C;for(let ct=0;ct<K;ct++){let ht=ct*D-G;for(let Pt=0;Pt<V;Pt++){let xt=Pt*P-L;$[x]=xt*y,$[g]=ht*b,$[m]=N,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(Pt/_),u.push(1-ct/E),W+=1}}for(let ct=0;ct<E;ct++)for(let ht=0;ht<_;ht++){let Pt=d+ht+V*ct,xt=d+ht+V*(ct+1),et=d+(ht+1)+V*(ct+1),bt=d+(ht+1)+V*ct;l.push(Pt,xt,bt),l.push(xt,et,bt),pt+=6}a.addGroup(f,pt,I),f+=pt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rr=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function y(){let v=new C,S=new C,T=0,_=(e-t)/n;for(let E=0;E<=r;E++){let I=[],P=E/r,D=P*(e-t)+t;for(let L=0;L<=s;L++){let G=L/s,N=G*l+a,V=Math.sin(N),K=Math.cos(N);S.x=D*V,S.y=-P*n+g,S.z=D*K,u.push(S.x,S.y,S.z),v.set(V,_,K).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-P),I.push(p++)}x.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let P=x[I][E],D=x[I+1][E],L=x[I+1][E+1],G=x[I][E+1];(t>0||I!==0)&&(h.push(P,D,G),T+=3),(e>0||I!==r-1)&&(h.push(D,L,G),T+=3)}c.addGroup(m,T,0),m+=T}function b(v){let S=p,T=new ft,_=new C,E=0,I=v===!0?t:e,P=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let D=p;for(let L=0;L<=s;L++){let N=L/s*l+a,V=Math.cos(N),K=Math.sin(N);_.x=I*K,_.y=g*P,_.z=I*V,u.push(_.x,_.y,_.z),d.push(0,P,0),T.x=V*.5+.5,T.y=K*.5*P+.5,f.push(T.x,T.y),p++}for(let L=0;L<s;L++){let G=S+L,N=D+L;v===!0?h.push(N,N+1,G):h.push(N+1,N,G),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ps=class i extends Qt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new C,v=new C,S=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],v),f(e[T+2],S),l(b,v,S,y)}function l(y,b,v,S){let T=S+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let I=y.clone().lerp(v,E/T),P=b.clone().lerp(v,E/T),D=T-E;for(let L=0;L<=D;L++)L===0&&E===T?_[E][L]=I:_[E][L]=I.clone().lerp(P,L/D)}for(let E=0;E<T;E++)for(let I=0;I<2*(T-E)-1;I++){let P=Math.floor(I/2);I%2===0?(d(_[E][P+1]),d(_[E+1][P]),d(_[E][P])):(d(_[E][P+1]),d(_[E+1][P+1]),d(_[E+1][P]))}}function c(y){let b=new C;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new C;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],S=o[y+4],T=Math.max(b,v,S),_=Math.min(b,v,S);T>.9&&_<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let y=new C,b=new C,v=new C,S=new C,T=new ft,_=new ft,E=new ft;for(let I=0,P=0;I<r.length;I+=9,P+=6){y.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),T.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),E.set(o[P+4],o[P+5]),S.copy(y).add(b).add(v).divideScalar(3);let D=g(S);x(T,P+0,y,D),x(_,P+2,b,D),x(E,P+4,v,D)}}function x(y,b,v,S){S<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},qi=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new $t;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Is{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fu=new C,pu=new C,ic=new Zc,sc=new Zc,rc=new Zc,Ls=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),c=pu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ep(i,t){let e=1-i;return e*e*t}function wp(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function fr(i,t,e,n){return Ep(i,t)+wp(i,e)+Tp(i,n)}function Ap(i,t){let e=1-i;return e*e*e*t}function Rp(i,t){let e=1-i;return 3*e*e*i*t}function Cp(i,t){return 3*(1-i)*i*i*t}function Pp(i,t){return i*i*i*t}function pr(i,t,e,n,s){return Ap(i,t)+Rp(i,e)+Cp(i,n)+Pp(i,s)}var Cr=class extends Rn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Rn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y),pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pr=class extends Rn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Rn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Rn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Rn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,l.x,c.x,h.x,u.x),mu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:Ls,CubicBezierCurve:Cr,CubicBezierCurve3:oa,EllipseCurve:Is,LineCurve:Pr,LineCurve3:aa,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:la,SplineCurve:Lr}),ca=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Dr=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Pr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ir(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Cr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Is(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ds=class extends Dr{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Dr().fromJSON(s))}return this}};function Ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Nr(r,o,e,a,l,c,0),o}function pd(i,t,e,n,s){let r;if(s===Yp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gu(o/n|0,i[o],i[o+1],r);return r&&Ns(r,r.next)&&(Fr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ns(e,e.next)||ke(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dp(i,n,s,r):Lp(i)){t.push(l.i,i.i,c.i),Fr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Np(Yi(i),t),Nr(i,t,e,n,s,r,2)):o===2&&Up(i,t,e,n,s,r):Nr(Yi(i),t,e,n,s,r,1);break}}}function Lp(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&hr(s,a,r,l,o,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),m=fc(f,p,t,e,n),y=fc(x,g,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=m&&v&&v.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&hr(a,h,l,u,c,d,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&hr(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&hr(a,h,l,u,c,d,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&hr(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ns(n,s)&&gd(n,e,e.next,s)&&Ur(n,s)&&Ur(s,n)&&(t.push(n.i,e.i,s.i),Fr(e),Fr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function Up(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let l=xd(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Nr(o,t,e,n,s,r,0),Nr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=pd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vp(c))}s.sort(Op);for(let r=0;r<s.length;r++)e=Bp(s[r],e);return e}function Op(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bp(i,t){let e=kp(i,t);if(!e)return t;let n=xd(e,i);return Yi(n,n.next),Yi(e,e.next)}function kp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ns(i,e))return e;do{if(Ns(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&md(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ur(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&zp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function zp(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Hp(i,t,e,n){let s=i;do s.z===0&&(s.z=fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function md(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&md(i,t,e,n,s,r,o,a)}function Wp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xp(i,t)&&(Ur(i,t)&&Ur(t,i)&&qp(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Ns(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ns(i,t){return i.x===t.x&&i.y===t.y}function gd(i,t,e,n){let s=Bo(ke(i,t,e)),r=Bo(ke(i,t,n)),o=Bo(ke(e,n,i)),a=Bo(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||o===0&&Oo(e,i,n)||a===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xd(i,t){let e=pc(i.i,i.x,i.y),n=pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mc=class{static triangulate(t,e,n=2){return Ip(t,e,n)}},Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xu(t),_u(n,t);let o=t.length;e.forEach(xu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_u(n,e[l]);let a=mc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Or=class i extends Ie{constructor(t=new Ds([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Zp,b,v=!1,S,T,_,E;if(m){b=m.getSpacedPoints(h),v=!0,d=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,lt),T=new C,_=new C,E=new C}d||(g=0,f=0,p=0,x=0);let I=a.extractPoints(c),P=I.shape,D=I.holes;if(!Vi.isClockWise(P)){P=P.reverse();for(let lt=0,yt=D.length;lt<yt;lt++){let vt=D[lt];Vi.isClockWise(vt)&&(D[lt]=vt.reverse())}}function G(lt){let vt=10000000000000001e-36,Nt=lt[0];for(let Tt=1;Tt<=lt.length;Tt++){let ie=Tt%lt.length,Bt=lt[ie],pe=Bt.x-Nt.x,ae=Bt.y-Nt.y,xe=pe*pe+ae*ae,k=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Fe=vt*k*k;if(xe<=Fe){lt.splice(ie,1),Tt--;continue}Nt=Bt}}G(P),D.forEach(G);let N=D.length,V=P;for(let lt=0;lt<N;lt++){let yt=D[lt];P=P.concat(yt)}function K(lt,yt,vt){return yt||te("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(yt,vt)}let W=P.length;function pt(lt,yt,vt){let Nt,Tt,ie,Bt=lt.x-yt.x,pe=lt.y-yt.y,ae=vt.x-lt.x,xe=vt.y-lt.y,k=Bt*Bt+pe*pe,Fe=Bt*xe-pe*ae;if(Math.abs(Fe)>Number.EPSILON){let le=Math.sqrt(k),Se=Math.sqrt(ae*ae+xe*xe),St=yt.x-pe/le,Ne=yt.y+Bt/le,Yt=vt.x-xe/Se,jt=vt.y+ae/Se,R=((Yt-St)*xe-(jt-Ne)*ae)/(Bt*xe-pe*ae);Nt=St+Bt*R-lt.x,Tt=Ne+pe*R-lt.y;let M=Nt*Nt+Tt*Tt;if(M<=2)return new ft(Nt,Tt);ie=Math.sqrt(M/2)}else{let le=!1;Bt>Number.EPSILON?ae>Number.EPSILON&&(le=!0):Bt<-Number.EPSILON?ae<-Number.EPSILON&&(le=!0):Math.sign(pe)===Math.sign(xe)&&(le=!0),le?(Nt=-pe,Tt=Bt,ie=Math.sqrt(k)):(Nt=Bt,Tt=pe,ie=Math.sqrt(k/2))}return new ft(Nt/ie,Tt/ie)}let $=[];for(let lt=0,yt=V.length,vt=yt-1,Nt=lt+1;lt<yt;lt++,vt++,Nt++)vt===yt&&(vt=0),Nt===yt&&(Nt=0),$[lt]=pt(V[lt],V[vt],V[Nt]);let ct=[],ht,Pt=$.concat();for(let lt=0,yt=N;lt<yt;lt++){let vt=D[lt];ht=[];for(let Nt=0,Tt=vt.length,ie=Tt-1,Bt=Nt+1;Nt<Tt;Nt++,ie++,Bt++)ie===Tt&&(ie=0),Bt===Tt&&(Bt=0),ht[Nt]=pt(vt[Nt],vt[ie],vt[Bt]);ct.push(ht),Pt=Pt.concat(ht)}let xt;if(g===0)xt=Vi.triangulateShape(V,D);else{let lt=[],yt=[];for(let vt=0;vt<g;vt++){let Nt=vt/g,Tt=f*Math.cos(Nt*Math.PI/2),ie=p*Math.sin(Nt*Math.PI/2)+x;for(let Bt=0,pe=V.length;Bt<pe;Bt++){let ae=K(V[Bt],$[Bt],ie);Ot(ae.x,ae.y,-Tt),Nt===0&&lt.push(ae)}for(let Bt=0,pe=N;Bt<pe;Bt++){let ae=D[Bt];ht=ct[Bt];let xe=[];for(let k=0,Fe=ae.length;k<Fe;k++){let le=K(ae[k],ht[k],ie);Ot(le.x,le.y,-Tt),Nt===0&&xe.push(le)}Nt===0&&yt.push(xe)}}xt=Vi.triangulateShape(lt,yt)}let et=xt.length,bt=p+x;for(let lt=0;lt<W;lt++){let yt=d?K(P[lt],Pt[lt],bt):P[lt];v?(_.copy(S.normals[0]).multiplyScalar(yt.x),T.copy(S.binormals[0]).multiplyScalar(yt.y),E.copy(b[0]).add(_).add(T),Ot(E.x,E.y,E.z)):Ot(yt.x,yt.y,0)}for(let lt=1;lt<=h;lt++)for(let yt=0;yt<W;yt++){let vt=d?K(P[yt],Pt[yt],bt):P[yt];v?(_.copy(S.normals[lt]).multiplyScalar(vt.x),T.copy(S.binormals[lt]).multiplyScalar(vt.y),E.copy(b[lt]).add(_).add(T),Ot(E.x,E.y,E.z)):Ot(vt.x,vt.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){let yt=lt/g,vt=f*Math.cos(yt*Math.PI/2),Nt=p*Math.sin(yt*Math.PI/2)+x;for(let Tt=0,ie=V.length;Tt<ie;Tt++){let Bt=K(V[Tt],$[Tt],Nt);Ot(Bt.x,Bt.y,u+vt)}for(let Tt=0,ie=D.length;Tt<ie;Tt++){let Bt=D[Tt];ht=ct[Tt];for(let pe=0,ae=Bt.length;pe<ae;pe++){let xe=K(Bt[pe],ht[pe],Nt);v?Ot(xe.x,xe.y+b[h-1].y,b[h-1].x+vt):Ot(xe.x,xe.y,u+vt)}}}Ut(),kt();function Ut(){let lt=s.length/3;if(d){let yt=0,vt=W*yt;for(let Nt=0;Nt<et;Nt++){let Tt=xt[Nt];Re(Tt[2]+vt,Tt[1]+vt,Tt[0]+vt)}yt=h+g*2,vt=W*yt;for(let Nt=0;Nt<et;Nt++){let Tt=xt[Nt];Re(Tt[0]+vt,Tt[1]+vt,Tt[2]+vt)}}else{for(let yt=0;yt<et;yt++){let vt=xt[yt];Re(vt[2],vt[1],vt[0])}for(let yt=0;yt<et;yt++){let vt=xt[yt];Re(vt[0]+W*h,vt[1]+W*h,vt[2]+W*h)}}n.addGroup(lt,s.length/3-lt,0)}function kt(){let lt=s.length/3,yt=0;_t(V,yt),yt+=V.length;for(let vt=0,Nt=D.length;vt<Nt;vt++){let Tt=D[vt];_t(Tt,yt),yt+=Tt.length}n.addGroup(lt,s.length/3-lt,1)}function _t(lt,yt){let vt=lt.length;for(;--vt>=0;){let Nt=vt,Tt=vt-1;Tt<0&&(Tt=lt.length-1);for(let ie=0,Bt=h+g*2;ie<Bt;ie++){let pe=W*ie,ae=W*(ie+1),xe=yt+Nt+pe,k=yt+Tt+pe,Fe=yt+Tt+ae,le=yt+Nt+ae;Kt(xe,k,Fe,le)}}}function Ot(lt,yt,vt){l.push(lt),l.push(yt),l.push(vt)}function Re(lt,yt,vt){ue(lt),ue(yt),ue(vt);let Nt=s.length/3,Tt=y.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);Vt(Tt[0]),Vt(Tt[1]),Vt(Tt[2])}function Kt(lt,yt,vt,Nt){ue(lt),ue(yt),ue(Nt),ue(yt),ue(vt),ue(Nt);let Tt=s.length/3,ie=y.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);Vt(ie[0]),Vt(ie[1]),Vt(ie[3]),Vt(ie[1]),Vt(ie[2]),Vt(ie[3])}function ue(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Vt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dc[s.type]().fromJSON(s)),new i(n,t.options)}},Zp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-u),new ft(d,1-p),new ft(x,1-m)]:[new ft(a,1-l),new ft(h,1-u),new ft(f,1-p),new ft(g,1-m)]}};function Kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends Ie{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,d=new ft,f=new C,p=new C,x=new C,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let b=n+y*h*s,v=Math.sin(b),S=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*S,o.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);let _=l[3*T+0]*v,E=l[3*T+1],I=l[3*T+0]*S;c.push(_,E,I)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,S=v,T=v+t.length,_=v+t.length+1,E=v+1;r.push(S,T,E),r.push(_,E,T)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qe=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let b=0;b<c;b++){let v=b*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let b=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),T=y+1+c*m;f.push(b,v,T),f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zi=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new C,p=new ft;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,b=y,v=y+n+1,S=y+n+2,T=y+1;a.push(b,v,T),a.push(v,S,T)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ge=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],b=m/n,v=o+b*a,S=t*Math.cos(v),T=Math.sqrt(t*t-S*S),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let I=E/e,P=s+I*r;u.x=-T*Math.cos(P),u.y=S,u.z=T*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(I+_,1-b),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let b=h[m][y+1],v=h[m][y],S=h[m+1][y],T=h[m+1][y+1];(m!==0||o>0)&&f.push(b,v,T),(m!==n-1||l<Math.PI)&&f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mi=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yu(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var _d={clone:is,merge:pn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},he=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kr=class extends he{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zr=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ua=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:r=t,a=2*e-n;break;case hc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:o=t,l=2*n-e;break;case hc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+b*o[l+S]+v*o[u+S];return r}},pa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ma=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ga=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*d+p*2,y=u[m],b=u[m+1],v=t*d+p*2,S=h[v],T=h[v+1],_=tm(n,e,y,S,s);r[p]=yd(_,x,b,T,g)}return r}};function yd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=yd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Qp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ko(t.settings)&&(n.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ko(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ko(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=jo;var Ii=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=mr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="color";var _a=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="number";var ya=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Cn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=mr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="vector";var ba=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new ba,Ma=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ki=class extends Us{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},oc=new $t,Mu=new C,Su=new C,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new C,Ho=new Ae,Zn=new C,Vr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Ho,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(zo,Ho,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new C,Eu=new ft,wu=new ft,en=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,wu),e.subVectors(wu,Eu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gc=class extends Gr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Us{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Xr=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends Gr{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ys=-90,vs=1,Fs=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ys,vs,t,e);s.layers=this.layers,this.add(s);let r=new en(ys,vs,t,e);r.layers=this.layers,this.add(r);let o=new en(ys,vs,t,e);o.layers=this.layers,this.add(o);let a=new en(ys,vs,t,e);a.layers=this.layers,this.add(a);let l=new en(ys,vs,t,e);l.layers=this.layers,this.add(l);let c=new en(ys,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sa=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",em=new RegExp("["+Jc+"]","g"),$c="[^"+Jc+"]",nm="[^"+Jc.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",$c),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),am=new RegExp("^"+im+sm+rm+om+"$"),lm=["material","materials","bones","map"],_c=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=_c;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var Tu=new $t,qr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return yc(t,this,n,e),n.sort(Au),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yc(t[s],this,n,e);return n.sort(Au),n}};function Au(i,t){return i.distance-t.distance}function yc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],t,e,!0)}}var Yr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Jt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ih=class ih{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ih.prototype.isMatrix2=!0;var vc=ih;var Zr=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function jc(i,t,e,n){let s=cm(n);switch(e){case Bc:return i*t;case La:return i*t/s.components*s.byteLength;case Da:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Ua:return i*t*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:case ka:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case za:case Ha:case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case to:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case al:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eo:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(i){switch(i){case Mn:case Nc:return{byteLength:1,components:1};case Hs:case Uc:case Gn:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case Hn:case Ca:case Dn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`uniform sampler2D dfgLUT;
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform float backgroundBlurriness;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:bm,alphatest_pars_fragment:Mm,aomap_fragment:Sm,aomap_pars_fragment:Em,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:km,common:zm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Km,envmap_pars_fragment:Jm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:l0,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,lightprobes_pars_fragment:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:E0,map_particle_fragment:w0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:L0,morphtarget_vertex:D0,normal_fragment_begin:N0,normal_fragment_maps:U0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:K0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:vg,cube_frag:bg,depth_vert:Mg,depth_frag:Sg,distance_vert:Eg,distance_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:kg,meshphysical_vert:zg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Kg},Ct={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ei={basic:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:pn([Ct.points,Ct.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:pn([Ct.common,Ct.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:pn([Ct.sprite,Ct.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:pn([Ct.lights,Ct.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ei.physical={uniforms:pn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var fl={r:0,b:0,g:0},Jg=new $t,Vd=new re;Vd.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(y){let b=!1,v=f(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,b){let v=f(b);v&&v.isCubeTexture?(c===void 0&&(c=new Rt(new oe(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:is(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Rt(new qe(2,2),new Ln({name:"BackgroundMaterial",uniforms:is(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(fl,Kc(i)),e.buffers.color.setClear(fl.r,fl.g,fl.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,L,G,N,V){let K=!1,W=u(D,N,G,L);r!==W&&(r=W,c(r.object)),K=f(D,N,G,V),K&&p(D,N,G,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(D,L,G,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,L,G,N){let V=N.wireframe===!0,K=n[L.id];K===void 0&&(K={},n[L.id]=K);let W=D.isInstancedMesh===!0?D.id:0,pt=K[W];pt===void 0&&(pt={},K[W]=pt);let $=pt[G.id];$===void 0&&($={},pt[G.id]=$);let ct=$[V];return ct===void 0&&(ct=d(l()),$[V]=ct),ct}function d(D){let L=[],G=[],N=[];for(let V=0;V<e;V++)L[V]=0,G[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,L,G,N){let V=r.attributes,K=L.attributes,W=0,pt=G.getAttributes();for(let $ in pt)if(pt[$].location>=0){let ht=V[$],Pt=K[$];if(Pt===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Pt=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Pt=D.instanceColor)),ht===void 0||ht.attribute!==Pt||Pt&&ht.data!==Pt.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function p(D,L,G,N){let V={},K=L.attributes,W=0,pt=G.getAttributes();for(let $ in pt)if(pt[$].location>=0){let ht=K[$];ht===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));let Pt={};Pt.attribute=ht,ht&&ht.data&&(Pt.data=ht.data),V[$]=Pt,W++}r.attributes=V,r.attributesNum=W,r.index=N}function x(){let D=r.newAttributes;for(let L=0,G=D.length;L<G;L++)D[L]=0}function g(D){m(D,0)}function m(D,L){let G=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;G[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),V[D]!==L&&(i.vertexAttribDivisor(D,L),V[D]=L)}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let G=0,N=L.length;G<N;G++)L[G]!==D[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function b(D,L,G,N,V,K,W){W===!0?i.vertexAttribIPointer(D,L,G,V,K):i.vertexAttribPointer(D,L,G,N,V,K)}function v(D,L,G,N){x();let V=N.attributes,K=G.getAttributes(),W=L.defaultAttributeValues;for(let pt in K){let $=K[pt];if($.location>=0){let ct=V[pt];if(ct===void 0&&(pt==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),pt==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor)),ct!==void 0){let ht=ct.normalized,Pt=ct.itemSize,xt=t.get(ct);if(xt===void 0)continue;let et=xt.buffer,bt=xt.type,Ut=xt.bytesPerElement,kt=bt===i.INT||bt===i.UNSIGNED_INT||ct.gpuType===Ca;if(ct.isInterleavedBufferAttribute){let _t=ct.data,Ot=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Re=ct.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Kt=0;Kt<$.locationSize;Kt++)m($.location+Kt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Kt=0;Kt<$.locationSize;Kt++)g($.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Kt=0;Kt<$.locationSize;Kt++)b($.location+Kt,Pt/$.locationSize,bt,ht,Ot*Ut,(Re+Pt/$.locationSize*Kt)*Ut,kt)}else{if(ct.isInstancedBufferAttribute){for(let _t=0;_t<$.locationSize;_t++)m($.location+_t,ct.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let _t=0;_t<$.locationSize;_t++)g($.location+_t);i.bindBuffer(i.ARRAY_BUFFER,et);for(let _t=0;_t<$.locationSize;_t++)b($.location+_t,Pt/$.locationSize,bt,ht,Pt*Ut,Pt/$.locationSize*_t*Ut,kt)}}else if(W!==void 0){let ht=W[pt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv($.location,ht);break;case 3:i.vertexAttrib3fv($.location,ht);break;case 4:i.vertexAttrib4fv($.location,ht);break;default:i.vertexAttrib1fv($.location,ht)}}}}y()}function S(){I();for(let D in n){let L=n[D];for(let G in L){let N=L[G];for(let V in N){let K=N[V];for(let W in K)h(K[W].object),delete K[W];delete N[V]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let G in L){let N=L[G];for(let V in N){let K=N[V];for(let W in K)h(K[W].object),delete K[W];delete N[V]}}delete n[D.id]}function _(D){for(let L in n){let G=n[L];for(let N in G){let V=G[N];if(V[D.id]===void 0)continue;let K=V[D.id];for(let W in K)h(K[W].object),delete K[W];delete V[D.id]}}}function E(D){for(let L in n){let G=n[L],N=D.isInstancedMesh===!0?D.id:0,V=G[N];if(V!==void 0){for(let K in V){let W=V[K];for(let pt in W)h(W[pt].object),delete W[pt];delete V[K]}delete G[N],Object.keys(G).length===0&&delete n[L]}}}function I(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Qg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Vn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Dn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:T}}function ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,b=y*4,v=m.clippingState||null;l.value=v,v=h(p,d,b,f);for(let S=0;S!==b;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,v=f;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ro=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:$i});r.uniforms.tEquirect.value=e;let o=new Rt(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=_n),new Fs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bd=256,nx=3,ix=20,Wd=256,Xd=16,sx=3,rx=new C,ox=new Wt,Vs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Rt(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=rx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ox));let g=new Fs(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,qc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===zs?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Md(t,!1,!1),n=Math.log2(t)-nx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=lx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-sx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Md(i,t,e){return new ro(i,{minFilter:gi,generateMipmaps:t,type:Gn,colorSpace:gr,depthBuffer:e})}function oo(i,t,e){return new Ln({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:on,blending:$i,depthTest:!1,depthWrite:!1})}function ax(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function lx(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function cx(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function Sd(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ta||f===Aa)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ro(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ta||f===Aa,x=f===ts||f===zs;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Vs(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Vs(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Ta?d.mapping=ts:f===Aa&&(d.mapping=zs),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ux(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?Mr:br,v=new b(Math.ceil(y/3)*6,1),S=v.array;if(x!==null){let _=x.array;m=x.version;for(let E=0,I=0;E<y;E+=3){let P=_[E+0],D=_[E+1],L=_[E+2];S[I++]=P,S[I++]=D,S[I++]=D,S[I++]=L,S[I++]=L,S[I++]=P}}else{m=g.version;for(let _=0,E=0;_<y;_+=3){let I=_+0,P=_+1,D=_+2;S[E++]=I,S[E++]=P,S[E++]=P,S[E++]=D,S[E++]=D,S[E++]=I}}v.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function fx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*S*4*u),_=new yr(T,v,S,u);_.type=Dn,_.needsUpdate=!0;let E=b*4;for(let P=0;P<u;P++){let D=g[P],L=m[P],G=y[P],N=v*S*4*P;for(let V=0;V<D.count;V++){let K=V*E;f===!0&&(s.fromBufferAttribute(D,V),T[N+K+0]=s.x,T[N+K+1]=s.y,T[N+K+2]=s.z,T[N+K+3]=0),p===!0&&(s.fromBufferAttribute(L,V),T[N+K+4]=s.x,T[N+K+5]=s.y,T[N+K+6]=s.z,T[N+K+7]=0),x===!0&&(s.fromBufferAttribute(G,V),T[N+K+8]=s.x,T[N+K+9]=s.y,T[N+K+10]=s.z,T[N+K+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ft(v,S)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var xx={[Ac]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Qi]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function _x(i,t,e,n,s,r){let o=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ie;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(h,u),f=new Xr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,b=[],v=!1;this.setSize=function(S,T){o.setSize(S,T),a!==null&&a.setSize(S,T),l!==null&&l.setSize(S,T);for(let _=0;_<b.length;_++){let E=b[_];E.setSize&&E.setSize(S,T)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let T=o.width,_=o.height;b.length>0&&a===null&&(a=new An(T,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new An(T,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new pi(T,_),r===!0&&(c.format=xi,c.type=es)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<b.length;I++){let P=b[I];P.setSize&&P.setSize(T,_),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,T){if(g||S.toneMapping===Qn&&b.length===0)return!1;if(y=T,T!==null){let _=T.width,E=T.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return v===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=m,g=!0;let _=o,E=a;for(let I=0;I<b.length;I++){let P=b[I];P.enabled!==!1&&(P.render(S,E,_,T),P.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},ve.getTransfer(p)===Te&&(u.defines.SRGB_TRANSFER="");let I=xx[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var qd=new yn,Yd=new pi(1,1),Zd=new Tr(1),Kd=new yr,Jd=new ea,$d=new wr,wd=[],Td=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ml(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),Je(e,n)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),Je(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),Je(e,n)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function gl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gl(Yd):r=qd,e.setTexture2D(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jd,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gl(Zd):r=$d,e.setTextureCube(t||r,s)}function Ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kd,s)}function Bx(i){switch(i){case 5126:return yx;case 35664:return vx;case 35665:return bx;case 35666:return Mx;case 35674:return Sx;case 35675:return Ex;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(i,t){i.uniform1fv(this.addr,t)}function zx(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Hx(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Gx(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Vx(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wx(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xx(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function Zx(i,t){i.uniform3iv(this.addr,t)}function Kx(i,t){i.uniform4iv(this.addr,t)}function Jx(i,t){i.uniform1uiv(this.addr,t)}function $x(i,t){i.uniform2uiv(this.addr,t)}function jx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function t_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gl(Yd):o=qd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function e_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jd,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gl(Zd):o=$d;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function i_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kd,r[o])}function s_(i){switch(i){case 5126:return kx;case 35664:return zx;case 35665:return Hx;case 35666:return Gx;case 35674:return Vx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return $x;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Pd(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),o=sh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(e,c===void 0?new oh(a,i,t):new ah(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new lh(a),Pd(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);r_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Id(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o_=37297,a_=0;function l_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ld=new re;function c_(i){ve._getMatrix(Ld,ve.workingColorSpace,i);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+l_(i.getShaderSource(t),a)}else return r}function h_(i,t){let e=c_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u_={[Ac]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[Qi]:"ACESFilmic",[Ic]:"AgX",[Lc]:"Neutral",[Pc]:"Custom"};function d_(i,t){let e=u_[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new C;function f_(){ve.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function m_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function so(i){return i!==""}function Nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(x_,__)}function __(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ch(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(y_,v_)}function v_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var b_={[Ji]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function M_(i){return b_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[zs]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[wa]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function T_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function A_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=M_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(e),u=T_(e),d=p_(e),f=m_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),g.length>0&&(g+=`
`)):(x=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),g=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?fe.tonemapping_pars_fragment:"",e.toneMapping!==Qn?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),o=ch(o),o=Nd(o,e),o=Ud(o,e),a=ch(a),a=Nd(a,e),a=Ud(a,e),o=Fd(o),a=Fd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,b=m+g+a,v=Id(s,s.VERTEX_SHADER,y),S=Id(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(v)||"",G=s.getShaderInfoLog(S)||"",N=D.trim(),V=L.trim(),K=G.trim(),W=!0,pt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let $=Dd(s,v,"vertex"),ct=Dd(s,S,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+$+`
`+ct)}else N!==""?Jt("WebGLProgram: Program Info Log:",N):(V===""||K==="")&&(pt=!1);pt&&(P.diagnostics={runnable:W,programLog:N,vertexShader:{log:V,prefix:x},fragmentShader:{log:K,prefix:g}})}s.deleteShader(v),s.deleteShader(S),_=new Gs(s,p),E=g_(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,o_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var R_=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=R_++,this.code=t,this.usedTimes=0}};function C_(i){return i===Fi||i===to||i===eo}function P_(i,t,e,n,s,r){let o=new As,a=new hh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,I,P,D,L){let G=P.fog,N=D.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||V,K),pt=d[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let ct=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ht=ct!==void 0?ct.length:0,Pt=0;N.morphAttributes.position!==void 0&&(Pt=1),N.morphAttributes.normal!==void 0&&(Pt=2),N.morphAttributes.color!==void 0&&(Pt=3);let xt,et,bt,Ut;if(pt){let st=ei[pt];xt=st.vertexShader,et=st.fragmentShader}else{xt=_.vertexShader,et=_.fragmentShader;let st=a.getVertexShaderStage(_),It=a.getFragmentShaderStage(_);a.update(_,st,It),bt=st.id,Ut=It.id}let kt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,Kt=!!_.map,ue=!!_.matcap,Vt=!!W,lt=Vt&&W.isPMREMTexture===!0,yt=!!_.aoMap,vt=!!_.lightMap,Nt=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,ie=!!_.displacementMap,Bt=!!_.emissiveMap,pe=!!_.metalnessMap,ae=!!_.roughnessMap,xe=_.anisotropy>0,k=_.clearcoat>0,Fe=_.diffuseRoughness>0,le=_.dispersion>0,Se=_.retroreflectivity>0,St=_.iridescence>0,Ne=_.sheen>0,Yt=_.transmission>0,jt=xe&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,M=k&&!!_.clearcoatNormalMap,X=k&&!!_.clearcoatRoughnessMap,mt=Fe&&!!_.diffuseRoughnessMap,at=St&&!!_.iridescenceMap,Mt=St&&!!_.iridescenceThicknessMap,Et=Ne&&!!_.sheenColorMap,it=Ne&&!!_.sheenRoughnessMap,rt=!!_.specularMap,gt=!!_.specularColorMap,U=!!_.specularIntensityMap,ot=Yt&&!!_.transmissionMap,A=Yt&&!!_.thicknessMap,F=!!_.gradientMap,O=!!_.alphaMap,H=_.alphaTest>0,tt=!!_.alphaHash,nt=!!_.extensions,z=Qn;_.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(z=i.toneMapping);let Q=lt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ut={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:xt,fragmentShader:et,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Kt,matcap:ue,envMap:Vt,envMapMode:Vt&&W.mapping,envMapPMREM:lt,envMapMaxLod:lt?Q.length-1:null,envMapSize:lt?Q[0].width:null,aoMap:yt,lightMap:vt,bumpMap:Nt,normalMap:Tt,displacementMap:ie,emissiveMap:Bt,normalMapObjectSpace:Tt&&_.normalMapType===Qu,normalMapTangentSpace:Tt&&_.normalMapType===no,packedNormalMap:Tt&&_.normalMapType===no&&C_(_.normalMap.format),metalnessMap:pe,roughnessMap:ae,anisotropy:xe,anisotropyMap:jt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:Fe,diffuseRoughnessMap:mt,dispersion:le,retroreflection:Se,iridescence:St,iridescenceMap:at,iridescenceThicknessMap:Mt,sheen:Ne,sheenColorMap:Et,sheenRoughnessMap:it,specularMap:rt,specularColorMap:gt,specularIntensityMap:U,transmission:Yt,transmissionMap:ot,thicknessMap:A,gradientMap:F,opaque:_.transparent===!1&&_.blending===ks&&_.alphaToCoverage===!1,alphaMap:O,alphaTest:H,alphaHash:tt,combine:_.combine,mapUv:Kt&&f(_.map.channel),aoMapUv:yt&&f(_.aoMap.channel),lightMapUv:vt&&f(_.lightMap.channel),bumpMapUv:Nt&&f(_.bumpMap.channel),normalMapUv:Tt&&f(_.normalMap.channel),displacementMapUv:ie&&f(_.displacementMap.channel),emissiveMapUv:Bt&&f(_.emissiveMap.channel),metalnessMapUv:pe&&f(_.metalnessMap.channel),roughnessMapUv:ae&&f(_.roughnessMap.channel),anisotropyMapUv:jt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(_.sheenRoughnessMap.channel),specularMapUv:rt&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:ot&&f(_.transmissionMap.channel),thicknessMapUv:A&&f(_.thicknessMap.channel),alphaMapUv:O&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Tt||xe),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Kt||O),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(st=>st.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:Kt&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===He,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=d[_.type],I;if(E){let P=ei[E];I=_d.clone(P.uniforms)}else I=_.uniforms;return I}function b(_,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new A_(i,E,_,s),c.push(I),h.set(E,I)),I}function v(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:T}}function I_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let b=a(d,f,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,x,g,m){let y=a(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||L_),n.length>1&&n.sort(f||Bd),s.length>1&&s.sort(f||Bd)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function D_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Wt};break;case"SpotLight":e={position:new C,direction:new C,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F_=0;function O_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B_(i){let t=new N_,e=U_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new $t,o=new $t;function a(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,b=0,v=0,S=0,T=0,_=0,E=0,I=0,P=0;c.sort(O_);for(let L=0,G=c.length;L<G;L++){let N=c[L],V=N.color,K=N.intensity,W=N.distance,pt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fi?pt=N.shadow.map.texture:pt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*K,u+=V.g*K,d+=V.b*K;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],K);P++}else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ct=N.shadow,ht=e.get(N);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[p]=ht,n.sunShadowMap[p]=pt;let Pt=ct.getViewportCount();for(let xt=0;xt<Pt;xt++)n.sunShadowMatrix[x+xt]=ct.getMatrix(xt),n.sunShadowCascade[x+xt]=ct._cascadeData[xt];x+=Pt,p++}n.sun[f]=$,f++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ct=N.shadow,ht=e.get(N);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,n.directionalShadow[g]=ht,n.directionalShadowMap[g]=pt,n.directionalShadowMatrix[g]=N.shadow.matrix,S++}n.directional[g]=$,g++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(V).multiplyScalar(K),$.distance=W,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[y]=$;let ct=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,ct.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=ct.matrix,N.castShadow){let ht=e.get(N);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,n.spotShadow[y]=ht,n.spotShadowMap[y]=pt,_++}y++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(V).multiplyScalar(K),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=$,b++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let ct=N.shadow,ht=e.get(N);ht.shadowIntensity=ct.intensity,ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,ht.shadowCameraNear=ct.camera.near,ht.shadowCameraFar=ct.camera.far,n.pointShadow[m]=ht,n.pointShadowMap[m]=pt,n.pointShadowMatrix[m]=N.shadow.matrix,T++}n.point[m]=$,m++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(K),$.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[v]=$,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==b||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=y,D.rectAreaLength=b,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=P,n.version=F_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function zd(i){let t=new B_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function k_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zd(i),t.set(s,[a])):r>=o.length?(a=new zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,G_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],V_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Hd=new $t,io=new C,rh=new C;function W_(i,t,e){let n=new Ci,s=new ft,r=new ft,o=new Oe,a=new ua,l=new da,c={},h=e.maxTextureSize,u={[jn]:on,[on]:jn,[He]:He},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:z_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let m=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Pu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending($i),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=m!==this.type;G&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=T.length;N<V;N++){let K=T[N],W=K.shadow;if(W===void 0){Jt("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let pt=W.getFrameExtents();s.multiply(pt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,W.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||G===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Bs){if(K.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new An(s.x,s.y,{format:Fi,type:Gn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new pi(s.x,s.y,Dn),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=ui,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn}else K.isPointLight?(W.map=new ro(s.x),W.map.depthTexture=new Tr(s.x,Hn)):(W.map=new An(s.x,s.y),W.map.depthTexture=new pi(s.x,s.y,Hn)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=ui,this.type===Ji?(W.map.depthTexture.compareFunction=$?Hc:zc,W.map.depthTexture.minFilter=_n,W.map.depthTexture.magFilter=_n):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ct=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,E);let ht=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let Pt=0;Pt<ct;Pt++){let xt=W.getCamera(Pt);if(K.isPointLight){let et=W.camera,bt=W.matrix,Ut=K.distance||et.far;Ut!==et.far&&(et.far=Ut,et.updateProjectionMatrix()),io.setFromMatrixPosition(K.matrixWorld),et.position.copy(io),rh.copy(et.position),rh.add(G_[Pt]),et.up.copy(V_[Pt]),et.lookAt(rh),et.updateMatrixWorld(),bt.makeTranslation(-io.x,-io.y,-io.z),Hd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Hd,et.coordinateSystem,et.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(W.map),i.clear());let et=W.getViewport(Pt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),L.viewport(o)}n=W.getFrustum(Pt),v(_,E,xt,K,ht,this.type)}W.isPointLightShadow!==!0&&this.type===Bs&&y(W,E),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,P,D)};function y(T,_){let E=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new An(s.x,s.y,{format:Fi,type:Gn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,E,f,x,null)}function b(T,_,E,I){let P=null,D=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)P=D;else if(P=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=P.uuid,G=_.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let V=N[G];V===void 0&&(V=P.clone(),N[G]=V,_.addEventListener("dispose",S)),P=V}if(P.visible=_.visible,P.wireframe=_.wireframe,I===Bs?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let L=i.properties.get(P);L.light=E}return P}function v(T,_,E,I,P,D){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Bs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let N=t.update(T),V=T.material;if(Array.isArray(V)){let K=N.groups;for(let W=0,pt=K.length;W<pt;W++){let $=K[W],ct=V[$.materialIndex];if(ct&&ct.visible){let ht=b(T,ct,I,D);T.onBeforeShadow(i,T,_,E,N,ht,$),i.renderBufferDirect(E,null,N,ht,T,$),T.onAfterShadow(i,T,_,E,N,ht,$)}}}else if(V.visible){let K=b(T,V,I,D);T.onBeforeShadow(i,T,_,E,N,K,null),i.renderBufferDirect(E,null,N,K,T,null),T.onAfterShadow(i,T,_,E,N,K,null)}}let G=T.children;for(let N=0,V=G.length;N<V;N++)v(G[N],_,E,I,P,D)}function S(T){T.target.removeEventListener("dispose",S);for(let E in c){let I=c[E],P=T.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function X_(i,t){function e(){let U=!1,ot=new Oe,A=null,F=new Oe(0,0,0,0);return{setMask:function(O){A!==O&&!U&&(i.colorMask(O,O,O,O),A=O)},setLocked:function(O){U=O},setClear:function(O,H,tt,nt,z){z===!0&&(O*=nt,H*=nt,tt*=nt),ot.set(O,H,tt,nt),F.equals(ot)===!1&&(i.clearColor(O,H,tt,nt),F.copy(ot))},reset:function(){U=!1,A=null,F.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,A=null,F=null,O=null;return{setReversed:function(H){if(ot!==H){let tt=t.get("EXT_clip_control");H?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ot=H;let nt=O;O=null,this.setClear(nt)}},getReversed:function(){return ot},setTest:function(H){H?_t(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(H){A!==H&&!U&&(i.depthMask(H),A=H)},setFunc:function(H){if(ot&&(H=hd[H]),F!==H){switch(H){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=H}},setLocked:function(H){U=H},setClear:function(H){O!==H&&(O=H,ot&&(H=1-H),i.clearDepth(H))},reset:function(){U=!1,A=null,F=null,O=null,ot=!1}}}function s(){let U=!1,ot=null,A=null,F=null,O=null,H=null,tt=null,nt=null,z=null;return{setTest:function(Q){U||(Q?_t(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Q){ot!==Q&&!U&&(i.stencilMask(Q),ot=Q)},setFunc:function(Q,ut,st){(A!==Q||F!==ut||O!==st)&&(i.stencilFunc(Q,ut,st),A=Q,F=ut,O=st)},setOp:function(Q,ut,st){(H!==Q||tt!==ut||nt!==st)&&(i.stencilOp(Q,ut,st),H=Q,tt=ut,nt=st)},setLocked:function(Q){U=Q},setClear:function(Q){z!==Q&&(i.clearStencil(Q),z=Q)},reset:function(){U=!1,ot=null,A=null,F=null,O=null,H=null,tt=null,nt=null,z=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,b=null,v=null,S=null,T=null,_=null,E=new Wt(0,0,0),I=0,P=!1,D=null,L=null,G=null,N=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,pt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec($)[1]),W=pt>=1):$.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=pt>=2);let ct=null,ht={},Pt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),et=new Oe().fromArray(Pt),bt=new Oe().fromArray(xt);function Ut(U,ot,A,F){let O=new Uint8Array(4),H=i.createTexture();i.bindTexture(U,H),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<A;tt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(ot+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return H}let kt={};kt[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(Ms),Nt(!1),Tt(bc),_t(i.CULL_FACE),yt($i);function _t(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ot(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Re(U,ot){return d[U]!==ot?(i.bindFramebuffer(U,ot),d[U]=ot,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Kt(U,ot){let A=p,F=!1;if(U){A=f.get(ot),A===void 0&&(A=[],f.set(ot,A));let O=U.textures;if(A.length!==O.length||A[0]!==i.COLOR_ATTACHMENT0){for(let H=0,tt=O.length;H<tt;H++)A[H]=i.COLOR_ATTACHMENT0+H;A.length=O.length,F=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,F=!0);F&&i.drawBuffers(A)}function ue(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let Vt={[ji]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};Vt[Nu]=i.MIN,Vt[Uu]=i.MAX;let lt={[Fu]:i.ZERO,[Ou]:i.ONE,[Bu]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(U,ot,A,F,O,H,tt,nt,z,Q){if(U===$i){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),U!==Iu){if(U!==m||Q!==P){if((y!==ji||S!==ji)&&(i.blendEquation(i.FUNC_ADD),y=ji,S=ji),Q)switch(U){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}b=null,v=null,T=null,_=null,E.set(0,0,0),I=0,m=U,P=Q}return}O=O||ot,H=H||A,tt=tt||F,(ot!==y||O!==S)&&(i.blendEquationSeparate(Vt[ot],Vt[O]),y=ot,S=O),(A!==b||F!==v||H!==T||tt!==_)&&(i.blendFuncSeparate(lt[A],lt[F],lt[H],lt[tt]),b=A,v=F,T=H,_=tt),(nt.equals(E)===!1||z!==I)&&(i.blendColor(nt.r,nt.g,nt.b,z),E.copy(nt),I=z),m=U,P=!1}function vt(U,ot){U.side===He?Ot(i.CULL_FACE):_t(i.CULL_FACE);let A=U.side===on;ot&&(A=!A),Nt(A),U.blending===ks&&U.transparent===!1?yt($i):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let F=U.stencilWrite;a.setTest(F),F&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function Tt(U){U!==Ru?(_t(i.CULL_FACE),U!==L&&(U===bc?i.cullFace(i.BACK):U===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),L=U}function ie(U){U!==G&&(W&&i.lineWidth(U),G=U)}function Bt(U,ot,A){U?(_t(i.POLYGON_OFFSET_FILL),(N!==ot||V!==A)&&(N=ot,V=A,o.getReversed()&&(ot=-ot,A=-A),i.polygonOffset(ot,A))):Ot(i.POLYGON_OFFSET_FILL)}function pe(U){U?_t(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ae(U){U===void 0&&(U=i.TEXTURE0+K-1),ct!==U&&(i.activeTexture(U),ct=U)}function xe(U,ot,A){A===void 0&&(ct===null?A=i.TEXTURE0+K-1:A=ct);let F=ht[A];F===void 0&&(F={type:void 0,texture:void 0},ht[A]=F),(F.type!==U||F.texture!==ot)&&(ct!==A&&(i.activeTexture(A),ct=A),i.bindTexture(U,ot||kt[U]),F.type=U,F.texture=ot)}function k(){let U=ht[ct];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Se(){try{i.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function St(){try{i.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function jt(){try{i.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function M(){try{i.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function mt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function at(U,ot){u[U]!==ot&&(i.pixelStorei(U,ot),u[U]=ot)}function Mt(U){et.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function Et(U){bt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function it(U,ot){let A=c.get(ot);A===void 0&&(A=new WeakMap,c.set(ot,A));let F=A.get(U);F===void 0&&(F=i.getUniformBlockIndex(ot,U.name),i.uniformBlockBinding(ot,F,F),A.set(U,F))}function rt(U,ot,A){let O=c.get(ot).get(U);l[O]!==A&&(i.bindBufferBase(i.UNIFORM_BUFFER,O,A),l[O]=A)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ct=null,ht={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,b=null,v=null,S=null,T=null,_=null,E=new Wt(0,0,0),I=0,P=!1,D=null,L=null,G=null,N=null,V=null,et.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Ot,bindFramebuffer:Re,drawBuffers:Kt,useProgram:ue,setBlending:yt,setMaterial:vt,setFlipSided:Nt,setCullFace:Tt,setLineWidth:ie,setPolygonOffset:Bt,setScissorTest:pe,activeTexture:ae,bindTexture:xe,unbindTexture:k,compressedTexImage2D:Fe,compressedTexImage3D:le,texImage2D:M,texImage3D:X,pixelStorei:at,getParameter:mt,updateUBOMapping:it,uniformBlockBinding:rt,texStorage2D:jt,texStorage3D:R,texSubImage2D:Se,texSubImage3D:St,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Yt,scissor:Mt,viewport:Et,reset:gt}}function q_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):_r("canvas")}function y(R,M,X){let mt=1,at=jt(R);if((at.width>X||at.height>X)&&(mt=X/Math.max(at.width,at.height)),mt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Mt=Math.floor(mt*at.width),Et=Math.floor(mt*at.height);d===void 0&&(d=m(Mt,Et));let it=M?m(Mt,Et):d;return it.width=Mt,it.height=Et,it.getContext("2d").drawImage(R,0,0,Mt,Et),Jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Mt+"x"+Et+")."),it}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function b(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,M,X,mt,at,Mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=M;if(M===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8),X===i.UNSIGNED_SHORT&&Et&&(it=Et.R16_EXT),X===i.SHORT&&Et&&(it=Et.R16_SNORM_EXT)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),M===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8),X===i.UNSIGNED_SHORT&&Et&&(it=Et.RG16_EXT),X===i.SHORT&&Et&&(it=Et.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_SHORT&&Et&&(it=Et.RGB16_EXT),X===i.SHORT&&Et&&(it=Et.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),M===i.RGBA){let rt=Mt?xr:ve.getTransfer(at);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=rt===Te?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Et&&(it=Et.RGBA16_EXT),X===i.SHORT&&Et&&(it=Et.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(R,M){let X;return R?M===null||M===Hn||M===es?X=i.DEPTH24_STENCIL8:M===Dn?X=i.DEPTH32F_STENCIL8:M===Hs&&(X=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===es?X=i.DEPTH_COMPONENT24:M===Dn?X=i.DEPTH_COMPONENT32F:M===Hs&&(X=i.DEPTH_COMPONENT16),X}function E(R,M){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),x.register(R,M,M)}function P(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function D(R){G(R.target)}function L(R){N(R.target)}function G(R){R.removeEventListener("dispose",D),P(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function N(R){R.removeEventListener("dispose",L),P(R),pt(R)}function V(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):G(M))}p.clear(),u.clear()}function K(R){let M=n.get(R);if(M.__webglInit===void 0)return;let X=R.source,mt=f.get(X);if(mt){let at=mt[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&W(R),Object.keys(mt).length===0&&f.delete(X)}n.remove(R)}function W(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let X=R.source,mt=f.get(X);delete mt[M.__cacheKey],o.memory.textures--}function pt(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&G(X),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let Mt=0;Mt<M.__webglFramebuffer[at].length;Mt++)i.deleteFramebuffer(M.__webglFramebuffer[at][Mt]);else i.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)i.deleteFramebuffer(M.__webglFramebuffer[at]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let mt=R.textures;for(let at=0,Mt=mt.length;at<Mt;at++){let Et=n.get(mt[at]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(mt[at])}n.remove(R)}let $=0;function ct(){$=0}function ht(){return $}function Pt(R){$=R}function xt(){let R=$;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function et(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function bt(R,M){let X=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let mt=R.image;if(mt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(X,R,M);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function Ut(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){vt(X,R,M);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function kt(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){vt(X,R,M);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function _t(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Nt(X,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Ot={[Ai]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},Re={[nn]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Kt={[ed]:i.NEVER,[Gc]:i.ALWAYS,[nd]:i.LESS,[zc]:i.LEQUAL,[id]:i.EQUAL,[Hc]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function ue(R,M){if(M.type===Dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===Ra||M.magFilter===Kr||M.magFilter===gi||M.minFilter===_n||M.minFilter===Ra||M.minFilter===Kr||M.minFilter===gi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ot[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ot[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ot[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Re[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Re[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===nn||M.minFilter!==Kr&&M.minFilter!==gi||M.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Vt(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",D),I(M));let mt=M.source,at=f.get(mt);at===void 0&&(at={},f.set(mt,at));let Mt=et(M);if(Mt!==R.__cacheKey){at[Mt]===void 0&&(at[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[Mt].usedTimes++;let Et=at[R.__cacheKey];Et!==void 0&&(at[R.__cacheKey].usedTimes--,Et.usedTimes===0&&W(M)),R.__cacheKey=Mt,R.__webglTexture=at[Mt].texture}return X}function lt(R,M,X){return Math.floor(Math.floor(R/X)/M)}function yt(R,M,X,mt){let Mt=R.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,mt,M.data);else{Mt.sort((U,ot)=>U.start-ot.start);let Et=0;for(let U=1;U<Mt.length;U++){let ot=Mt[Et],A=Mt[U],F=ot.start+ot.count,O=lt(A.start,M.width,4),H=lt(ot.start,M.width,4);A.start<=F+1&&O===H&&lt(A.start+A.count-1,M.width,4)===O?ot.count=Math.max(ot.count,A.start+A.count-ot.start):(++Et,Mt[Et]=A)}Mt.length=Et+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let U=0,ot=Mt.length;U<ot;U++){let A=Mt[U],F=Math.floor(A.start/4),O=Math.ceil(A.count/4),H=F%M.width,tt=Math.floor(F/M.width),nt=O,z=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,H),e.pixelStorei(i.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(i.TEXTURE_2D,0,H,tt,nt,z,X,mt,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function vt(R,M,X){let mt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(mt=i.TEXTURE_3D);let at=Vt(R,M),Mt=M.source;e.bindTexture(mt,R.__webglTexture,i.TEXTURE0+X);let Et=n.get(Mt);if(Mt.version!==Et.__version||at===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let z=ve.getPrimaries(ve.workingColorSpace),Q=M.colorSpace===Wn?null:ve.getPrimaries(M.colorSpace),ut=M.colorSpace===Wn||z===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let rt=y(M.image,!1,s.maxTextureSize);rt=Yt(M,rt);let gt=r.convert(M.format,M.colorSpace),U=r.convert(M.type),ot=T(M.internalFormat,gt,U,M.normalized,M.colorSpace,M.isVideoTexture);ue(mt,M);let A,F=M.mipmaps,O=M.isVideoTexture!==!0,H=Et.__version===void 0||at===!0,tt=Mt.dataReady,nt=E(M,rt);if(M.isDepthTexture)ot=_(M.format===xi,M.type),H&&(O?e.texStorage2D(i.TEXTURE_2D,1,ot,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,gt,U,null));else if(M.isDataTexture)if(F.length>0){O&&H&&e.texStorage2D(i.TEXTURE_2D,nt,ot,F[0].width,F[0].height);for(let z=0,Q=F.length;z<Q;z++)A=F[z],O?tt&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,A.width,A.height,gt,U,A.data):e.texImage2D(i.TEXTURE_2D,z,ot,A.width,A.height,0,gt,U,A.data);M.generateMipmaps=!1}else O?(H&&e.texStorage2D(i.TEXTURE_2D,nt,ot,rt.width,rt.height),tt&&yt(M,rt,gt,U)):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,gt,U,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&H&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ot,F[0].width,F[0].height,rt.depth);for(let z=0,Q=F.length;z<Q;z++)if(A=F[z],M.format!==Vn)if(gt!==null)if(O){if(tt)if(M.layerUpdates.size>0){let ut=jc(A.width,A.height,M.format,M.type);for(let st of M.layerUpdates){let It=A.data.subarray(st*ut/A.data.BYTES_PER_ELEMENT,(st+1)*ut/A.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,st,A.width,A.height,1,gt,It)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,A.width,A.height,rt.depth,gt,A.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,ot,A.width,A.height,rt.depth,0,A.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,A.width,A.height,rt.depth,gt,U,A.data):e.texImage3D(i.TEXTURE_2D_ARRAY,z,ot,A.width,A.height,rt.depth,0,gt,U,A.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{O&&H&&e.texStorage2D(i.TEXTURE_2D,nt,ot,F[0].width,F[0].height);for(let z=0,Q=F.length;z<Q;z++)A=F[z],M.format!==Vn?gt!==null?O?tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,A.width,A.height,gt,A.data):e.compressedTexImage2D(i.TEXTURE_2D,z,ot,A.width,A.height,0,A.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?tt&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,A.width,A.height,gt,U,A.data):e.texImage2D(i.TEXTURE_2D,z,ot,A.width,A.height,0,gt,U,A.data)}else if(M.isDataArrayTexture)if(O){if(H&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ot,rt.width,rt.height,rt.depth),tt)if(M.layerUpdates.size>0){let z=jc(rt.width,rt.height,M.format,M.type);for(let Q of M.layerUpdates){let ut=rt.data.subarray(Q*z/rt.data.BYTES_PER_ELEMENT,(Q+1)*z/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,gt,U,ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,U,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,rt.width,rt.height,rt.depth,0,gt,U,rt.data);else if(M.isData3DTexture)O?(H&&e.texStorage3D(i.TEXTURE_3D,nt,ot,rt.width,rt.height,rt.depth),tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,U,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,rt.width,rt.height,rt.depth,0,gt,U,rt.data);else if(M.isFramebufferTexture){if(H)if(O)e.texStorage2D(i.TEXTURE_2D,nt,ot,rt.width,rt.height);else{let z=rt.width,Q=rt.height;for(let ut=0;ut<nt;ut++)e.texImage2D(i.TEXTURE_2D,ut,ot,z,Q,0,gt,U,null),z>>=1,Q>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let z=i.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),rt.parentNode!==z){z.appendChild(rt),u.add(M),z.onpaint=Q=>{let ut=Q.changedElements;for(let st of u)ut.includes(st.image)&&(st.needsUpdate=!0)},z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let ut=i.RGBA,st=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,st,It,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(F.length>0){if(O&&H){let z=jt(F[0]);e.texStorage2D(i.TEXTURE_2D,nt,ot,z.width,z.height)}for(let z=0,Q=F.length;z<Q;z++)A=F[z],O?tt&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,gt,U,A):e.texImage2D(i.TEXTURE_2D,z,ot,gt,U,A);M.generateMipmaps=!1}else if(O){if(H){let z=jt(rt);e.texStorage2D(i.TEXTURE_2D,nt,ot,z.width,z.height)}tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,U,rt)}else e.texImage2D(i.TEXTURE_2D,0,ot,gt,U,rt);b(M)&&M.mipmapsAutoUpdate===!0&&v(mt),Et.__version=Mt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Nt(R,M,X){if(M.image.length!==6)return;let mt=Vt(R,M),at=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let Mt=n.get(at);if(at.version!==Mt.__version||mt===!0){e.activeTexture(i.TEXTURE0+X);let Et=ve.getPrimaries(ve.workingColorSpace),it=M.colorSpace===Wn?null:ve.getPrimaries(M.colorSpace),rt=M.colorSpace===Wn||Et===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,ot=[];for(let st=0;st<6;st++)!gt&&!U?ot[st]=y(M.image[st],!0,s.maxCubemapSize):ot[st]=U?M.image[st].image:M.image[st],ot[st]=Yt(M,ot[st]);let A=ot[0],F=r.convert(M.format,M.colorSpace),O=r.convert(M.type),H=T(M.internalFormat,F,O,M.normalized,M.colorSpace),tt=M.isVideoTexture!==!0,nt=Mt.__version===void 0||mt===!0,z=at.dataReady,Q=E(M,A);ue(i.TEXTURE_CUBE_MAP,M);let ut;if(M.isDepthTexture){if(H=_(M.format===xi,M.type),nt)if(tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,H,A.width,A.height);else for(let st=0;st<6;st++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,H,A.width,A.height,0,F,O,null)}else if(gt){tt&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Q,H,A.width,A.height);for(let st=0;st<6;st++){ut=ot[st].mipmaps;for(let It=0;It<ut.length;It++){let ne=ut[It];M.format!==Vn?F!==null?tt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,0,0,ne.width,ne.height,F,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,H,ne.width,ne.height,0,ne.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,0,0,ne.width,ne.height,F,O,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It,H,ne.width,ne.height,0,F,O,ne.data)}}}else{if(ut=M.mipmaps,tt&&nt){ut.length>0&&Q++;let st=jt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Q,H,st.width,st.height)}for(let st=0;st<6;st++)if(U){tt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,ot[st].width,ot[st].height,F,O,ot[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,H,ot[st].width,ot[st].height,0,F,O,ot[st].data);for(let It=0;It<ut.length;It++){let gn=ut[It].image[st].image;tt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,0,0,gn.width,gn.height,F,O,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,H,gn.width,gn.height,0,F,O,gn.data)}}else{tt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,F,O,ot[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,H,F,O,ot[st]);for(let It=0;It<ut.length;It++){let ne=ut[It];tt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,0,0,F,O,ne.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,It+1,H,F,O,ne.image[st])}}}b(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Mt.__version=at.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Tt(R,M,X,mt,at,Mt){let Et=r.convert(X.format,X.colorSpace),it=r.convert(X.type),rt=T(X.internalFormat,Et,it,X.normalized,X.colorSpace),gt=n.get(M),U=n.get(X);if(U.__renderTarget=M,!gt.__hasExternalTextures){let ot=Math.max(1,M.width>>Mt),A=Math.max(1,M.height>>Mt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Mt,rt,ot,A,M.depth,0,Et,it,null):e.texImage2D(at,Mt,rt,ot,A,0,Et,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,at,U.__webglTexture,0,Se(M)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,at,U.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(R,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let mt=M.depthTexture,at=mt&&mt.isDepthTexture?mt.type:null,Mt=_(M.stencilBuffer,at),Et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),Mt,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let mt=M.textures;for(let at=0;at<mt.length;at++){let Mt=mt[at],Et=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),rt=T(Mt.internalFormat,Et,it,Mt.normalized,Mt.colorSpace);St(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),rt,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(R,M,X){let mt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(M.depthTexture);at.__renderTarget=M;let Mt=mt?M.depthTexture.image[0]:M.depthTexture.image;(!at.__webglTexture||Mt.width!==M.width||Mt.height!==M.height)&&(Mt.width=M.width,Mt.height=M.height,M.depthTexture.needsUpdate=!0),mt?_t(M.depthTexture,0):bt(M.depthTexture,0);let Et=at.__webglTexture,it=Se(M),rt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,gt=M.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ui)St(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,rt,Et,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,rt,Et,0);else if(M.depthTexture.format===xi)St(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,rt,Et,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,rt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(R){let M=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let mt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),mt){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,mt.removeEventListener("dispose",at)};mt.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=mt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let mt=0;mt<6;mt++)Bt(M.__webglFramebuffer[mt],R,mt);else R.texture.mipmaps.length>0?Bt(M.__webglFramebuffer[0],R,0):Bt(M.__webglFramebuffer,R,0);else if(X){M.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[mt]),M.__webglDepthbuffer[mt]===void 0)M.__webglDepthbuffer[mt]=i.createRenderbuffer(),ie(M.__webglDepthbuffer[mt],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ie(M.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,M,X){let mt=n.get(R);M!==void 0&&Tt(mt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&pe(R)}function xe(R){let M=R.texture,X=n.get(R),mt=n.get(M);R.addEventListener("dispose",L),I(R);let at=R.textures,Mt=R.isWebGLCubeRenderTarget===!0,Et=at.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=M.version,o.memory.textures++),Mt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(M.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let rt=0;rt<M.mipmaps.length;rt++)X.__webglFramebuffer[it][rt]=i.createFramebuffer()}else X.__webglFramebuffer[it]=i.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<M.mipmaps.length;it++)X.__webglFramebuffer[it]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Et)for(let it=0,rt=at.length;it<rt;it++){let gt=n.get(at[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&St(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let rt=at[it];X.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let gt=r.convert(rt.format,rt.colorSpace),U=r.convert(rt.type),ot=T(rt.internalFormat,gt,U,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),A=Se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,A,ot,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,X.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,M);for(let it=0;it<6;it++)if(M.mipmaps.length>0)for(let rt=0;rt<M.mipmaps.length;rt++)Tt(X.__webglFramebuffer[it][rt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else Tt(X.__webglFramebuffer[it],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let it=0,rt=at.length;it<rt;it++){let gt=at[it],U=n.get(gt),ot=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,U.__webglTexture),ue(ot,gt),Tt(X.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+it,ot,0),b(gt)&&v(ot)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,mt.__webglTexture),ue(it,M),M.mipmaps.length>0)for(let rt=0;rt<M.mipmaps.length;rt++)Tt(X.__webglFramebuffer[rt],R,M,i.COLOR_ATTACHMENT0,it,rt);else Tt(X.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,it,0);b(M)?v(it):M.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&pe(R)}function k(R){let M=R.textures;for(let X=0,mt=M.length;X<mt;X++){let at=M[X];if(b(at)&&at.mipmapsAutoUpdate===!0){let Mt=S(R),Et=n.get(at).__webglTexture;e.bindTexture(Mt,Et),v(Mt),e.unbindTexture()}}}let Fe=[];function le(R){if(R.samples>0){if(St(R)===!1){let M=R.textures,X=R.width,mt=R.height,at=i.COLOR_BUFFER_BIT,Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),it=M.length>1;if(it)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);let U=n.get(M[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,mt,0,0,X,mt,at,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Fe.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);let U=n.get(M[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(R){return Math.min(s.maxSamples,R.samples)}function St(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Yt(R,M){let X=R.colorSpace,mt=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==gr&&X!==Wn&&(ve.getTransfer(X)===Te?(mt!==Vn||at!==Mn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),M}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=ct,this.getTextureUnits=ht,this.setTextureUnits=Pt,this.setTexture2D=bt,this.setTexture2DArray=Ut,this.setTexture3D=kt,this.setTextureCube=_t,this.rebindTextures=ae,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=St,this.dispose=V}function Y_(i,t){function e(n,s=Wn){let r,o=ve.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===kc)return i.RGB;if(n===Vn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===La)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===Jr||n===$r||n===jr||n===Qr)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Ha||n===Ga||n===Va||n===Wa||n===to||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Ha)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===eo||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:Z_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new dh,m={},y=e.getContextAttributes(),b=null,v=null,S=[],T=[],_=new ft,E=null,I=null,P=new en;P.viewport=new Oe;let D=new en;D.viewport=new Oe;let L=[P,D],G=new Sa,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let bt=S[et];return bt===void 0&&(bt=new Rs,S[et]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(et){let bt=S[et];return bt===void 0&&(bt=new Rs,S[et]=bt),bt.getGripSpace()},this.getHand=function(et){let bt=S[et];return bt===void 0&&(bt=new Rs,S[et]=bt),bt.getHandSpace()};function K(et){let bt=T.indexOf(et.inputSource);if(bt===-1)return;let Ut=S[bt];Ut!==void 0&&(Ut.update(et.inputSource,et.frame,c||o),Ut.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",pt);for(let et=0;et<S.length;et++){let bt=T[et];bt!==null&&(T[et]=null,S[et].disconnect(bt))}N=null,V=null,g.reset();for(let et in m)delete m[et];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",pt),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,kt=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=y.stencil?xi:ui,kt=y.stencil?es:Hn);let Ot={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new An(d.textureWidth,d.textureHeight,{format:Vn,type:Mn,depthTexture:new pi(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new An(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(et){for(let bt=0;bt<et.removed.length;bt++){let Ut=et.removed[bt],kt=T.indexOf(Ut);kt>=0&&(T[kt]=null,S[kt].disconnect(Ut))}for(let bt=0;bt<et.added.length;bt++){let Ut=et.added[bt],kt=T.indexOf(Ut);if(kt===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=T.length){T.push(Ut),kt=Ot;break}else if(T[Ot]===null){T[Ot]=Ut,kt=Ot;break}if(kt===-1)break}let _t=S[kt];_t&&_t.connect(Ut)}}function $(et,bt){bt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(bt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let bt=et.near,Ut=et.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Ut=g.depthFar)),G.near=D.near=P.near=bt,G.far=D.far=P.far=Ut,(N!==G.near||V!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),N=G.near,V=G.far),G.layers.mask=et.layers.mask|6,P.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let kt=et.parent,_t=G.cameras;$(G,kt);for(let Ot=0;Ot<_t.length;Ot++)$(_t[Ot],kt);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),ct(et,G,kt)};function ct(et,bt,Ut){Ut===null?et.matrix.copy(bt.matrixWorld):(et.matrix.copy(Ut.matrixWorld),et.matrix.invert(),et.matrix.multiply(bt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(bt.projectionMatrix),et.projectionMatrixInverse.copy(bt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ws*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(et){return m[et]};let ht=null;function Pt(et,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){let Ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let kt=!1;Ut.length!==G.cameras.length&&(G.cameras.length=0,kt=!0);for(let Kt=0;Kt<Ut.length;Kt++){let ue=Ut[Kt],Vt=null;if(f!==null)Vt=f.getViewport(ue);else{let yt=u.getViewSubImage(d,ue);Vt=yt.viewport,Kt===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let lt=L[Kt];lt===void 0&&(lt=new en,lt.layers.enable(Kt),lt.viewport=new Oe,L[Kt]=lt),lt.matrix.fromArray(ue.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ue.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Kt===0&&(G.matrix.copy(lt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),kt===!0&&G.cameras.push(lt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Kt=u.getDepthInformation(Ut[0]);Kt&&Kt.isValid&&Kt.texture&&g.init(Kt,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Kt=0;Kt<Ut.length;Kt++){let ue=Ut[Kt].camera;if(ue){let Vt=m[ue];Vt||(Vt=new Ar,m[ue]=Vt);let lt=u.getCameraImage(ue);Vt.sourceTexture=lt}}}}for(let Ut=0;Ut<S.length;Ut++){let kt=T[Ut],_t=S[Ut];kt!==null&&_t!==void 0&&_t.update(kt,bt,c||o)}ht&&ht(et,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let xt=new Gd;xt.setAnimationLoop(Pt),this.setAnimationLoop=function(et){ht=et},this.dispose=function(){}}},J_=new $t,jd=new re;jd.set(-1,0,0,0,1,0,0,0,1);function $_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Kc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,t,e,n){let s={},r={};function o(y,b){let v=b.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,b){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,_=v.length;T<_;T++){let E=v[T];if(Array.isArray(E))for(let I=0,P=E.length;I<P;I++)h(E[I],T,I,S);else h(E,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,v,S){if(d(y,b,v,S)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let I=0;I<_.length;I++){let P=_[I],D=x(P,!0);u(P,y.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function d(y,b,v,S){let T=y.value,_=b+"_"+v;if(Array.isArray(T)){S[_]===void 0&&(S[_]=[]);let E=S[_],I=!1;for(let P=0;P<T.length;P++)f(T[P],E,P)===!0&&(I=!0);return I}return f(T,S,_)}function f(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let S=b[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,S=16;for(let _=0,E=b.length;_<E;_++){let I=Array.isArray(b[_])?b[_]:[b[_]];for(let P=0,D=I.length;P<D;P++){let L=I[P],G=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(b[_])||Array.isArray(L.value),V=v;for(let W=0,pt=G.length;W<pt;W++){let $=G[W],ct=x($,N),ht=v%S,Pt=ht%ct.boundary,xt=ht+Pt;v+=Pt,xt!==0&&S-xt<ct.storage&&(v+=S-xt),W===0&&(V=v),v+=ct.storage}let K=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new K((v-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let T=v%S;return T>0&&(v+=S-T),y.__size=v,y.__cache={},this}function x(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function ty(){return ti===null&&(ti=new Sr(Q_,16,16,Fi,Gn),ti.name="DFG_LUT",ti.minFilter=_n,ti.magFilter=_n,ti.wrapS=Kn,ti.wrapT=Kn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Ws=class{constructor(t={}){let{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([Ua,Na,Da]),m=new Set([Mn,Hn,Hs,es,Pa,Ia]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,_=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,L=null,G=null,N=null,V=null;this._outputColorSpace=Pe;let K=0,W=0,pt=null,$=-1,ct=null,ht=new Oe,Pt=new Oe,xt=null,et=new Wt(0),bt=0,Ut=e.width,kt=e.height,_t=1,Ot=null,Re=null,Kt=new Oe(0,0,Ut,kt),ue=new Oe(0,0,Ut,kt),Vt=!1,lt=new Ci,yt=new na,vt=!1,Nt=!1,Tt=new $t,ie=new C,Bt=new Oe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function xe(){return pt===null?_t:1}let k=n;function Fe(w,B){return e.getContext(w,B)}let le,Se,St,Ne,Yt,jt,R,M,X,mt,at,Mt,Et,it,rt,gt,U,ot,A,F,O,H,tt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",st,!1),k===null){let B="webgl2";if(k=Fe(B,w),k===null)throw Fe(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",st,!1),te("WebGLRenderer: "+w.message),w}function nt(){le=new ux(k),le.init(),O=new Y_(k,le),Se=new tx(k,le,t,O),St=new X_(k,le),Se.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),G=k.createFramebuffer(),N=k.createFramebuffer(),V=k.createFramebuffer(),Ne=new px(k),Yt=new I_,jt=new q_(k,le,St,Yt,Se,O,Ne),R=new hx(P),M=new gm(k),H=new jg(k,M),X=new dx(k,M,Ne,H),mt=new gx(k,X,M,H,Ne),ot=new mx(k,Se,jt),rt=new ex(Yt),at=new P_(P,R,le,Se,H,rt),Mt=new $_(P,Yt),Et=new D_,it=new k_(le),U=new $g(P,R,St,mt,p,l),gt=new W_(P,mt,Se),tt=new j_(k,Ne,Se,St),A=new Qg(k,le,Ne),F=new fx(k,le,Ne),Ne.programs=at.programs,P.capabilities=Se,P.extensions=le,P.properties=Yt,P.renderLists=Et,P.shadowMap=gt,P.state=St,P.info=Ne}x!==Mn&&(I=new _x(x,e.width,e.height,a,s,r));let z=new fh(P,k);this.xr=z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(w){w!==void 0&&(_t=w,this.setSize(Ut,kt,!1))},this.getSize=function(w){return w.set(Ut,kt)},this.setSize=function(w,B,J=!0){if(z.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=w,kt=B,e.width=Math.floor(w*_t),e.height=Math.floor(B*_t),J===!0&&(e.style.width=w+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Ut*_t,kt*_t).floor()},this.setDrawingBufferSize=function(w,B,J){Ut=w,kt=B,_t=J,e.width=Math.floor(w*J),e.height=Math.floor(B*J),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(x===Mn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ht)},this.getViewport=function(w){return w.copy(Kt)},this.setViewport=function(w,B,J,q){w.isVector4?Kt.set(w.x,w.y,w.z,w.w):Kt.set(w,B,J,q),St.viewport(ht.copy(Kt).multiplyScalar(xe()).round())},this.getScissor=function(w){return w.copy(ue)},this.setScissor=function(w,B,J,q){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,B,J,q),St.scissor(Pt.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(w){St.setScissorTest(Vt=w)},this.setOpaqueSort=function(w){Ot=w},this.setTransparentSort=function(w){Re=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let q=0;if(w){let Z=!1;if(pt!==null){let At=pt.texture.format;Z=g.has(At)}if(Z){let At=pt.texture.type,zt=m.has(At),wt=U.getClearColor(),Lt=U.getClearAlpha(),Xt=wt.r,ce=wt.g,_e=wt.b;zt?(y[0]=Xt,y[1]=ce,y[2]=_e,y[3]=Lt,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=Xt,b[1]=ce,b[2]=_e,b[3]=Lt,k.clearBufferiv(k.COLOR,0,b))}else q|=k.COLOR_BUFFER_BIT}B&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",st,!1),U.dispose(),Et.dispose(),it.dispose(),jt.dispose(),Yt.dispose(),R.dispose(),mt.dispose(),X.dispose(),H.dispose(),tt.dispose(),at.dispose(),z.dispose(),z.removeEventListener("sessionstart",fo),z.removeEventListener("sessionend",po),ii.stop()};function Q(w){w.preventDefault(),Wc("WebGLRenderer: Context Lost."),D=!0}function ut(){Wc("WebGLRenderer: Context Restored."),D=!1;let w=Ne.autoReset,B=gt.enabled,J=gt.autoUpdate,q=gt.needsUpdate,Z=gt.type;nt(),Ne.autoReset=w,gt.enabled=B,gt.autoUpdate=J,gt.needsUpdate=q,gt.type=Z}function st(w){te("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let B=w.target;B.removeEventListener("dispose",It),ne(B)}function ne(w){gn(w),Yt.remove(w)}function gn(w){let B=Yt.get(w).programs;B!==void 0&&(B.forEach(function(J){at.releaseProgram(J)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,J,q,Z,At){B===null&&(B=pe);let zt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,wt=Of(w,B,J,q,Z);St.setMaterial(q,zt);let Lt=J.index,Xt=1;if(q.wireframe===!0){if(Lt=X.getWireframeAttribute(J),Lt===void 0)return;Xt=2}let ce=J.drawRange,_e=J.attributes.position,Ht=ce.start*Xt,ye=(ce.start+ce.count)*Xt;At!==null&&(Ht=Math.max(Ht,At.start*Xt),ye=Math.min(ye,(At.start+At.count)*Xt)),Lt!==null?(Ht=Math.max(Ht,0),ye=Math.min(ye,Lt.count)):_e!=null&&(Ht=Math.max(Ht,0),ye=Math.min(ye,_e.count));let Ve=ye-Ht;if(Ve<0||Ve===1/0)return;H.setup(Z,q,wt,J,Lt);let Le,Ce=A;if(Lt!==null&&(Le=M.get(Lt),Ce=F,Ce.setIndex(Le)),Z.isMesh)q.wireframe===!0?(St.setLineWidth(q.wireframeLinewidth*xe()),Ce.setMode(k.LINES)):Ce.setMode(k.TRIANGLES);else if(Z.isLine){let cn=q.linewidth;cn===void 0&&(cn=1),St.setLineWidth(cn*xe()),Z.isLineSegments?Ce.setMode(k.LINES):Z.isLineLoop?Ce.setMode(k.LINE_LOOP):Ce.setMode(k.LINE_STRIP)}else Z.isPoints?Ce.setMode(k.POINTS):Z.isSprite&&Ce.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let cn=Z._multiDrawStarts,Gt=Z._multiDrawCounts,xn=Z._multiDrawCount,Ee=Lt?M.get(Lt).bytesPerElement:1,Oi=Yt.get(q).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)Oi.setValue(k,"_gl_DrawID",hn),Ce.render(cn[hn]/Ee,Gt[hn])}else if(Z.isInstancedMesh)Ce.renderInstances(Ht,Ve,Z.count);else if(J.isInstancedBufferGeometry){let cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,cn);Ce.renderInstances(Ht,Ve,Gt)}else Ce.render(Ht,Ve)};function bn(w,B,J,q){L!==null&&w.isNodeMaterial&&L.setObject(q,w),vt===!0&&rt.setState(w,J,!1),w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,ir(w,B,q),w.side=jn,w.needsUpdate=!0,ir(w,B,q),w.side=He):ir(w,B,q)}this.compile=function(w,B,J=null){J===null&&(J=w),L!==null&&L.renderStart(w,B,J),T=it.get(J),T.init(B),E.push(T),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),w!==J&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),Nt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Nt),vt===!0&&rt.setGlobalState(this.clippingPlanes,B),L!==null&&gt.render(T.state.shadowsArray,J,B);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let zt=0;zt<At.length;zt++){let wt=At[zt];bn(wt,J,B,Z),q.add(wt)}else bn(At,J,B,Z),q.add(At)}),T=E.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(w,B,J=null){let q=this.compile(w,B,J);return new Promise(Z=>{function At(){if(q.forEach(function(zt){let Lt=Yt.get(zt).currentProgram;(Lt===void 0||Lt.isReady())&&q.delete(zt)}),q.size===0){Z(w);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let uo=null;function Fl(w){uo&&uo(w)}function fo(){ii.stop()}function po(){ii.start()}let ii=new Gd;ii.setAnimationLoop(Fl),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(w){uo=w,z.setAnimationLoop(w),w===null?ii.stop():ii.start()},z.addEventListener("sessionstart",fo),z.addEventListener("sessionend",po),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(w,B);let J=z.enabled===!0&&z.isPresenting===!0,q=I!==null&&(pt===null||J)&&I.begin(P,pt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(B),B=z.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,B,pt),T=it.get(w,E.length),T.init(B),T.state.textureUnits=jt.getTextureUnits(),E.push(T),Tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?yt.setFromArrayCamera(B):lt.setFromProjectionMatrix(Tt,In,B.reversedDepth),Nt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Nt),S=Et.get(w,_.length),S.init(),_.push(S),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let zt=P.xr.getDepthSensingMesh();zt!==null&&Ol(zt,B,-1/0,P.sortObjects)}Ol(w,B,0,P.sortObjects),S.finish(),L!==null&&L.updateLights(T.state.lightsArray),P.sortObjects===!0&&S.sort(Ot,Re),ae=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,ae&&U.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&rt.beginShadows();let Z=T.state.shadowsArray;if(gt.render(Z,w,B),vt===!0&&rt.endShadows(),(q&&I.hasRenderPass())===!1){let zt=S.opaque,wt=S.transmissive;if(T.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(wt.length>0)for(let Xt=0,ce=Lt.length;Xt<ce;Xt++){let _e=Lt[Xt];kh(zt,wt,w,_e)}ae&&U.render(w);for(let Xt=0,ce=Lt.length;Xt<ce;Xt++){let _e=Lt[Xt];Bh(S,w,_e,_e.viewport)}}else wt.length>0&&kh(zt,wt,w,B),ae&&U.render(w),Bh(S,w,B)}pt!==null&&W===0&&(jt.updateMultisampleRenderTarget(pt),jt.updateRenderTargetMipmap(pt)),q&&I.end(P),w.isScene===!0&&w.onAfterRender(P,w,B),H.resetDefaultState(),$=-1,ct=null,E.pop(),E.length>0?(T=E[E.length-1],jt.setTextureUnits(T.state.textureUnits),vt===!0&&rt.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function Ol(w,B,J,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let zt=B.isArrayCamera?yt:lt;if(!w.frustumCulled||w.intersectsFrustum(zt)){q&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);let wt=mt.update(w),Lt=w.material;Lt.visible&&S.push(w,wt,Lt,J,Bt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let zt=B.isArrayCamera?yt:lt;if(!w.frustumCulled||w.intersectsFrustum(zt)){let wt=mt.update(w),Lt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Bt.copy(wt.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(Lt)){let Xt=wt.groups;for(let ce=0,_e=Xt.length;ce<_e;ce++){let Ht=Xt[ce],ye=Lt[Ht.materialIndex];ye&&ye.visible&&S.push(w,wt,ye,J,Bt.z,Ht,B)}}else Lt.visible&&S.push(w,wt,Lt,J,Bt.z,null,B)}}}let At=w.children;for(let zt=0,wt=At.length;zt<wt;zt++)Ol(At[zt],B,J,q)}function Bh(w,B,J,q){let{opaque:Z,transmissive:At,transparent:zt}=w;T.setupLightsView(J),vt===!0&&rt.setGlobalState(P.clippingPlanes,J),q&&St.viewport(ht.copy(q)),Z.length>0&&mo(Z,B,J),At.length>0&&mo(At,B,J),zt.length>0&&mo(zt,B,J),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function kh(w,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Ht=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new An(1,1,{generateMipmaps:!0,type:Ht?Gn:Mn,minFilter:gi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let At=T.state.transmissionRenderTarget[q.id],zt=q.viewport||ht;At.setSize(zt.z*P.transmissionResolutionScale,zt.w*P.transmissionResolutionScale);let wt=P.getRenderTarget(),Lt=P.getActiveCubeFace(),Xt=P.getActiveMipmapLevel();P.setRenderTarget(At),P.getClearColor(et),bt=P.getClearAlpha(),bt<1&&P.setClearColor(16777215,.5),P.clear(),ae&&U.render(J);let ce=P.toneMapping;P.toneMapping=Qn;let _e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),vt===!0&&rt.setGlobalState(P.clippingPlanes,q),mo(w,J,q),jt.updateMultisampleRenderTarget(At),jt.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ye=0,Ve=B.length;ye<Ve;ye++){let Le=B[ye],{object:Ce,geometry:cn,material:Gt,group:xn}=Le;if(Gt.side===He&&Ce.layers.test(q.layers)){let Ee=Gt.side;Gt.side=on,Gt.needsUpdate=!0,zh(Ce,J,q,cn,Gt,xn),Gt.side=Ee,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(jt.updateMultisampleRenderTarget(At),jt.updateRenderTargetMipmap(At))}P.setRenderTarget(wt,Lt,Xt),P.setClearColor(et,bt),_e!==void 0&&(q.viewport=_e),P.toneMapping=ce}function mo(w,B,J){let q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,At=w.length;Z<At;Z++){let zt=w[Z],{object:wt,geometry:Lt,group:Xt}=zt,ce=zt.material;ce.allowOverride===!0&&q!==null&&(ce=q),wt.layers.test(J.layers)&&zh(wt,B,J,Lt,ce,Xt)}}function zh(w,B,J,q,Z,At){L!==null&&Z.isNodeMaterial&&L.setObject(w,Z),w.onBeforeRender(P,B,J,q,Z,At),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(P,B,J,q,w,At),Z.transparent===!0&&Z.side===He&&Z.forceSinglePass===!1?(Z.side=on,Z.needsUpdate=!0,P.renderBufferDirect(J,B,q,Z,w,At),Z.side=jn,Z.needsUpdate=!0,P.renderBufferDirect(J,B,q,Z,w,At),Z.side=He):P.renderBufferDirect(J,B,q,Z,w,At),w.onAfterRender(P,B,J,q,Z,At)}function Hh(w){let B=0;for(let J of w)J.texture!==null&&B++;return B}function ir(w,B,J){B.isScene!==!0&&(B=pe);let q=Yt.get(w),Z=T.state.lights,At=T.state.shadowsArray,zt=Z.state.version,wt=at.getParameters(w,Z.state,At,B,J,T.state.lightProbeGridArray),Lt=at.getProgramCacheKey(wt),Xt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let ce=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=R.get(w.envMap||q.environment,ce),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",It),Xt=new Map,q.programs=Xt,q.programVariants=new Map);let _e=Xt.get(Lt);if(_e!==void 0){if(q.currentProgram===_e&&q.lightsStateVersion===zt)return Vh(w,wt),_e}else wt.uniforms=at.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,J,wt),w.onBeforeCompile(wt,P),_e=at.acquireProgram(wt,Lt),Xt.set(Lt,_e),q.uniforms=wt.uniforms;let Ht=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=rt.uniform),Vh(w,wt),q.needsLights=kf(w),q.lightsStateVersion=zt,q.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.lightProbe.value=Z.state.probe,Ht.sunLights.value=Z.state.sun,Ht.sunLightShadows.value=Z.state.sunShadow,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ht.sunShadowCascade.value=Z.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Hh(T.state.lightProbeGridArray),q.currentProgram=_e,q.uniformsList=null,_e}function Ff(w,B,J,q,Z){let At=Yt.get(w),zt=At.currentProgram.id+","+q+","+Z,wt=At.programVariants.get(zt);return wt===void 0?(wt=ir(w,B,J),At.programVariants.set(zt,wt)):(At.currentProgram=wt,At.uniformsList=null,At.outputColorSpace=q,At.toneMapping=Z),wt}function Gh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Gs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Vh(w,B){let J=Yt.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Of(w,B,J,q,Z){B.isScene!==!0&&(B=pe),jt.resetTextureUnits();let At=B.fog,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,wt=pt===null?P.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ve.workingColorSpace,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xt=R.get(q.envMap||zt,Lt),ce=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,_e=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!J.morphAttributes.position,ye=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color,Le=Qn;q.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Le=P.toneMapping);let Ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,cn=Ce!==void 0?Ce.length:0,Gt=Yt.get(q),xn=T.state.lights;if(vt===!0&&(Nt===!0||w!==ct)){let Be=w===ct&&q.id===$;rt.setState(q,w,Be)}let Ee=!1,Oi=!1;q.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==xn.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Xt||q.fog===!0&&Gt.fog!==At||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==ce||Gt.vertexTangents!==_e||Gt.morphTargets!==Ht||Gt.morphNormals!==ye||Gt.morphColors!==Ve||Gt.morphTargetsCount!==cn||Gt.numLightProbeGrids!==Hh(T.state.lightProbeGridArray)?Ee=!0:(Gt.outputColorSpace!==wt||Gt.toneMapping!==Le)&&(Oi=!0):(Ee=!0,Gt.__version=q.version);let hn=Gt.currentProgram;(Ee===!0||Oi===!0)&&(hn=Oi===!0?Ff(q,B,Z,wt,Le):ir(q,B,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,hn,Gt));let go=!1,vi=!1,Bi=!1,be=hn.getUniforms(),rn=Gt.uniforms;if(St.useProgram(hn.program)&&(go=!0,vi=!0,Bi=!0),q.id!==$&&($=q.id,vi=!0),go||ct!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),be.setValue(k,"projectionMatrix",w.projectionMatrix),be.setValue(k,"viewMatrix",w.matrixWorldInverse);let Qe=be.map.cameraPosition;Qe!==void 0&&Qe.setValue(k,ie.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&be.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),ct!==w&&(ct=w,vi=!0,Bi=!0)}if(Gt.needsLights&&(xn.state.sunShadowMap.length>0&&be.setValue(k,"sunShadowMap",xn.state.sunShadowMap,jt),xn.state.directionalShadowMap.length>0&&be.setValue(k,"directionalShadowMap",xn.state.directionalShadowMap,jt),xn.state.spotShadowMap.length>0&&be.setValue(k,"spotShadowMap",xn.state.spotShadowMap,jt),xn.state.pointShadowMap.length>0&&be.setValue(k,"pointShadowMap",xn.state.pointShadowMap,jt)),Z.isSkinnedMesh){be.setOptional(k,Z,"bindMatrix"),be.setOptional(k,Z,"bindMatrixInverse");let Be=Z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),be.setValue(k,"boneTexture",Be.boneTexture,jt))}Z.isBatchedMesh&&(be.setOptional(k,Z,"batchingTexture"),be.setValue(k,"batchingTexture",Z._matricesTexture,jt),be.setOptional(k,Z,"batchingIdTexture"),be.setValue(k,"batchingIdTexture",Z._indirectTexture,jt),be.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&be.setValue(k,"batchingColorTexture",Z._colorsTexture,jt));let Fn=J.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ot.update(Z,J,hn),(vi||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,be.setValue(k,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=ty()),vi){if(be.setValue(k,"toneMappingExposure",P.toneMappingExposure),Gt.needsLights&&Bf(rn,Bi),At&&q.fog===!0&&Mt.refreshFogUniforms(rn,At),Mt.refreshMaterialUniforms(rn,q,_t,kt,T.state.transmissionRenderTarget[w.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Be=v,Qe=0;for(let si of T.state.lightProbeGridArray)si.texture!==null&&(Be.textures[Qe]=si.texture,Be.min[Qe]=si.boundingBox.min,Be.max[Qe]=si.boundingBox.max,Be.resolution[Qe]=si.resolution,Qe++);for(let si in Be)Be[si].length=Qe;rn.probesSH.value=Be.textures,rn.probesMin.value=Be.min,rn.probesMax.value=Be.max,rn.probesResolution.value=Be.resolution}Gs.upload(k,Gh(Gt),rn,jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gs.upload(k,Gh(Gt),rn,jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&be.setValue(k,"center",Z.center),be.setValue(k,"modelViewMatrix",Z.modelViewMatrix),be.setValue(k,"normalMatrix",Z.normalMatrix),be.setValue(k,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Be=q.uniformsGroups;for(let Qe=0,si=Be.length;Qe<si;Qe++){let Xh=Be[Qe];tt.update(Xh,hn),tt.bind(Xh,hn)}}return hn}function Bf(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function kf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(w,B,J){let q=Yt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Yt.get(w.texture).__webglTexture=B,Yt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let J=Yt.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){pt=w,K=B,W=J;let q=null,Z=!1,At=!1;if(w){let wt=Yt.get(w);if(wt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(k.FRAMEBUFFER,wt.__webglFramebuffer),ht.copy(w.viewport),Pt.copy(w.scissor),xt=w.scissorTest,St.viewport(ht),St.scissor(Pt),St.setScissorTest(xt),$=-1;return}else if(wt.__webglFramebuffer===void 0)jt.setupRenderTarget(w);else if(wt.__hasExternalTextures)jt.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ce=w.depthTexture;if(wt.__boundDepthTexture!==ce){if(ce!==null&&Yt.has(ce)&&(w.width!==ce.image.width||w.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(At=!0);let Xt=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[B])?q=Xt[B][J]:q=Xt[B],Z=!0):w.samples>0&&jt.useMultisampledRTT(w)===!1?q=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[J]:q=Xt,ht.copy(w.viewport),Pt.copy(w.scissor),xt=w.scissorTest}else ht.copy(Kt).multiplyScalar(_t).floor(),Pt.copy(ue).multiplyScalar(_t).floor(),xt=Vt;if(J!==0&&(q=G),St.bindFramebuffer(k.FRAMEBUFFER,q)&&St.drawBuffers(w,q),St.viewport(ht),St.scissor(Pt),St.setScissorTest(xt),Z){let wt=Yt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,J)}else if(At){let wt=B;for(let Lt=0;Lt<w.textures.length;Lt++){let Xt=Yt.get(w.textures[Lt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Lt,Xt.__webglTexture,J,wt)}}else if(w!==null&&J!==0){let wt=Yt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wt.__webglTexture,J)}$=-1};function Wh(w){let B=Yt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Se.textureFormatReadable(w.format),B.__typeReadable=Se.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,J,q,Z,At,zt,wt=0){if(!(w&&w.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){St.bindFramebuffer(k.FRAMEBUFFER,Lt);try{let Xt=w.textures[wt],ce=Xt.format,_e=Xt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let Ht=Wh(Xt);if(Ht.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&J>=0&&J<=w.height-Z&&k.readPixels(B,J,q,Z,O.convert(ce),O.convert(_e),At)}finally{let Xt=pt!==null?Yt.get(pt).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,q,Z,At,zt,wt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(B>=0&&B<=w.width-q&&J>=0&&J<=w.height-Z){St.bindFramebuffer(k.FRAMEBUFFER,Lt);let Xt=w.textures[wt],ce=Xt.format,_e=Xt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let Ht=Wh(Xt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.bufferData(k.PIXEL_PACK_BUFFER,At.byteLength,k.STREAM_READ),k.readPixels(B,J,q,Z,O.convert(ce),O.convert(_e),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ve=pt!==null?Yt.get(pt).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,Ve);let Le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cd(k,Le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,At),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ye),k.deleteSync(Le),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(w.image.width*q),At=Math.floor(w.image.height*q),zt=B!==null?B.x:0,wt=B!==null?B.y:0;jt.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,zt,wt,Z,At),St.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,q=null,Z=0,At=0){let zt,wt,Lt,Xt,ce,_e,Ht,ye,Ve,Le=w.isCompressedTexture?w.mipmaps[At]:w.image;if(J!==null)zt=J.max.x-J.min.x,wt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,ce=J.min.y,_e=J.isBox3?J.min.z:0;else{let be=Math.pow(2,-Z);zt=Math.floor(Le.width*be),wt=Math.floor(Le.height*be),w.isDataArrayTexture?Lt=Le.depth:w.isData3DTexture?Lt=Math.floor(Le.depth*be):Lt=1,Xt=0,ce=0,_e=0}q!==null?(Ht=q.x,ye=q.y,Ve=q.z):(Ht=0,ye=0,Ve=0);let Ce=O.convert(B.format),cn=O.convert(B.type),Gt;B.isData3DTexture?(jt.setTexture3D(B,0),Gt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(jt.setTexture2DArray(B,0),Gt=k.TEXTURE_2D_ARRAY):(jt.setTexture2D(B,0),Gt=k.TEXTURE_2D),St.activeTexture(k.TEXTURE0),St.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),St.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),St.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let xn=St.getParameter(k.UNPACK_ROW_LENGTH),Ee=St.getParameter(k.UNPACK_IMAGE_HEIGHT),Oi=St.getParameter(k.UNPACK_SKIP_PIXELS),hn=St.getParameter(k.UNPACK_SKIP_ROWS),go=St.getParameter(k.UNPACK_SKIP_IMAGES);St.pixelStorei(k.UNPACK_ROW_LENGTH,Le.width),St.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Le.height),St.pixelStorei(k.UNPACK_SKIP_PIXELS,Xt),St.pixelStorei(k.UNPACK_SKIP_ROWS,ce),St.pixelStorei(k.UNPACK_SKIP_IMAGES,_e);let vi=w.isDataArrayTexture||w.isData3DTexture,Bi=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let be=Yt.get(w),rn=Yt.get(B),Fn=Yt.get(be.__renderTarget),Be=Yt.get(rn.__renderTarget);St.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Qe=0;Qe<Lt;Qe++)vi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,Z,_e+Qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,At,Ve+Qe)),k.blitFramebuffer(Xt,ce,Xt+zt,ce+wt,Ht,ye,Ht+zt,ye+wt,k.DEPTH_BUFFER_BIT,k.NEAREST);St.bindFramebuffer(k.READ_FRAMEBUFFER,null),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Yt.has(w)){let be=Yt.get(w),rn=Yt.get(B);St.bindFramebuffer(k.READ_FRAMEBUFFER,N),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let Fn=0;Fn<Lt;Fn++)vi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.__webglTexture,Z,_e+Fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Z),Bi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,At,Ve+Fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,At),Z!==0?k.blitFramebuffer(Xt,ce,Xt+zt,ce+wt,Ht,ye,Ht+zt,ye+wt,k.COLOR_BUFFER_BIT,k.NEAREST):Bi?k.copyTexSubImage3D(Gt,At,Ht,ye,Ve+Fn,Xt,ce,zt,wt):k.copyTexSubImage2D(Gt,At,Ht,ye,Xt,ce,zt,wt);St.bindFramebuffer(k.READ_FRAMEBUFFER,null),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Bi?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Gt,At,Ht,ye,Ve,zt,wt,Lt,Ce,cn,Le.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,At,Ht,ye,Ve,zt,wt,Lt,Ce,Le.data):k.texSubImage3D(Gt,At,Ht,ye,Ve,zt,wt,Lt,Ce,cn,Le):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,At,Ht,ye,zt,wt,Ce,cn,Le.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,At,Ht,ye,Le.width,Le.height,Ce,Le.data):k.texSubImage2D(k.TEXTURE_2D,At,Ht,ye,zt,wt,Ce,cn,Le);St.pixelStorei(k.UNPACK_ROW_LENGTH,xn),St.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee),St.pixelStorei(k.UNPACK_SKIP_PIXELS,Oi),St.pixelStorei(k.UNPACK_SKIP_ROWS,hn),St.pixelStorei(k.UNPACK_SKIP_IMAGES,go),At===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Gt),St.unbindTexture()},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?jt.setTextureCube(w,0):w.isData3DTexture?jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?jt.setTexture2DArray(w,0):jt.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){K=0,W=0,pt=null,St.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Qd={type:"change"},mh={type:"start"},ef={type:"end"},xl=new Ri,tf=new Tn,ey=Math.cos(70*dl.DEG2RAD),$e=new C,Sn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ph=1e-6,_l=class extends Zr{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ae,this._lastTargetPosition=new C,this._quat=new Ae().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new C,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new C,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iy.bind(this),this._onPointerDown=ny.bind(this),this._onPointerUp=sy.bind(this),this._onContextMenu=uy.bind(this),this._onMouseWheel=ay.bind(this),this._onKeyDown=ly.bind(this),this._onTouchStart=cy.bind(this),this._onTouchMove=hy.bind(this),this._onMouseDown=ry.bind(this),this._onMouseMove=oy.bind(this),this._interceptControlDown=dy.bind(this),this._interceptControlUp=fy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qd),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xl.origin.copy(this.object.position),xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xl.direction))<ey?this.object.lookAt(this.target):(tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),xl.intersectPlane(tf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ph||this._lastTargetPosition.distanceToSquared(this.target)>ph?(this.dispatchEvent(Qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ny(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ef),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ry(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(mh)}function oy(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ay(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(mh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ef))}function ly(i){this.enabled!==!1&&this._handleKeyDown(i)}function cy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(mh)}function hy(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function uy(i){this.enabled!==!1&&i.preventDefault()}function dy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yl=class extends di{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new oe;t.deleteAttribute("uv");let e=new he({side:on}),n=new he,s=new Wr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xe(t,n,6),a=new Ye;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Rt(t,qs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Rt(t,qs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Rt(t,qs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Rt(t,qs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Rt(t,qs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Rt(t,qs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function qs(i){return new zr({color:0,emissive:16777215,emissiveIntensity:i})}function ss(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=nf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=nf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function nf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ze(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var py=1,Ys=.92,_i=class{constructor(t,e,n={}){this.name=t,this.label=n.label||t,this.colour=n.colour||"#ffffff";let s=e,r=[0];for(let c=1;c<=s.length;c++){let h=s[c-1],u=s[c%s.length];r.push(r[c-1]+Math.hypot(u[0]-h[0],u[1]-h[1]))}let o=r[r.length-1],a=Math.round(o/py);this.n=a,this.length=o,this.x=new Float32Array(a),this.z=new Float32Array(a);let l=0;for(let c=0;c<a;c++){let h=c/a*o;for(;r[l+1]<h;)l++;let u=(h-r[l])/(r[l+1]-r[l]||1),d=s[l],f=s[(l+1)%s.length];this.x[c]=d[0]+(f[0]-d[0])*u,this.z[c]=d[1]+(f[1]-d[1])*u}this.ds=o/a}wrap(t){let e=this.length;return(t%e+e)%e}pos(t,e=new C){t=this.wrap(t)/this.ds;let n=Math.floor(t)%this.n,s=(n+1)%this.n,r=t-Math.floor(t);return e.set(this.x[n]+(this.x[s]-this.x[n])*r,Ys,this.z[n]+(this.z[s]-this.z[n])*r),e}tangent(t,e=new C){let n=this.pos(t-1.5,new C);return this.pos(t+1.5,e).sub(n).setY(0).normalize()}nearest(t,e){let n=1e9,s=0;for(let r=0;r<this.n;r+=2){let o=(this.x[r]-t)**2+(this.z[r]-e)**2;o<n&&(n=o,s=r)}return{s:s*this.ds,d:Math.sqrt(n)}}};function Zs(i,t,e,n,s,r=48){let o=[],a=[[i+e-s,t+n-s,0],[i-e+s,t+n-s,Math.PI/2],[i-e+s,t-n+s,Math.PI],[i+e-s,t-n+s,3*Math.PI/2]];for(let[l,c,h]of a)for(let u=0;u<=r;u++){let d=h+u/r*(Math.PI/2);o.push([l+Math.cos(d)*s,c+Math.sin(d)*s])}return o.reverse()}function gh(i){let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2}function Ks(i,t=900){let n=new Ls(i.map(([r,o])=>new C(r,0,o)),!0,"centripetal").getSpacedPoints(t).slice(0,-1).map(r=>[r.x,r.z]),s=gh(Zs(0,0,100,100,30));return Math.sign(gh(n))!==Math.sign(s)&&(n=n.reverse()),n}function sf(i,t){let e=i.length,n=Math.sign(gh(i)),s=[];for(let r=0;r<e;r++){let o=i[(r-1+e)%e],a=i[(r+1)%e],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let u=-c*n,d=l*n;s.push([i[r][0]+u*t,i[r][1]+d*t])}return s}var Ft={black:1513498,lining:11740702,brass:13214282,copper:11559994,nswGreen:2051374,streamGreen:1989178,indianRed:7217689,tuscan:5906711,russet:9194022,duckEgg:10470584,yellow:15909424,frBlue:1323115,nrGrey:9080724,nrOrange:14708778,xptSilver:13225683,tlBlue:1785743,alcoGreen:3103290,red:11020832},rs=[{id:"x10-1076",number:"1076",name:"X10 class tank engine",nickname:"Allan's engine",kind:"steam",type:"tank",wheels:"0-6-0T",built:1885,builder:"Vulcan Foundry, England (works no. 995)",story:"Built in 1885 to a design by Thomas Middleton of the NSW Government Railways. Earlier numbered 288 and 1804. Restored and running at the Goulburn Rail Heritage Centre (the Roundhouse). In 2026 it received an Institution of Mechanical Engineers Engineering Heritage Award. Its builder's plate says 1884. Its number was painted by Allan.",model:{maker:"No ready-to-run model made",scale:"-",price:null,note:"One of a kind. Only on this layout."},rarity:"One of a kind",colours:{body:Ft.black,lining:Ft.lining,dome:Ft.black,wheels:Ft.black,number:"cream"},dims:{length:8.4,driver:1.22,drivers:3,boilerR:.62},maxKmh:40,sound:{steam:{cyl:2,engines:1,bark:.9,rate:1.05},whistle:{f:740,chord:[1,1.5],breath:.25,sample:"whistle-p8",rate:1}},defaultTrain:"heritage",featured:!0},{id:"z12-1210",number:"1210",name:"Z12 class 4-4-0",nickname:"The Canberra engine",kind:"steam",type:"tender",wheels:"4-4-0",built:"1877\u201382 (class)",builder:"Beyer Peacock, D\xFCbs and Atlas built the class",story:"A Victorian-era express engine. 1210 stood on display outside Canberra railway station from 1962 to 1984, then was restored and returned to steam in 1988.",model:{maker:"Check at Hobbyco",scale:"HO",price:null,note:"Ask in store. Kit and small-run models have been made."},rarity:"Historic",colours:{body:Ft.black,lining:Ft.lining,smokebox:Ft.black,wheels:Ft.black,dome:Ft.black},dims:{length:15.5,driver:1.52,drivers:2,boilerR:.6,leading:2,trailing:0,tenderLen:6.2},maxKmh:70,sound:{steam:{cyl:2,engines:1,bark:.85,rate:1},whistle:{f:660,chord:[1],breath:.3,sample:"whistle-p8",rate:1.12}},defaultTrain:"heritage"},{id:"c38-3801",number:"3801",name:"C38 class streamliner",nickname:"The Newcastle Flyer",kind:"steam",type:"streamliner",wheels:"4-6-2 Pacific",built:1943,builder:"Clyde Engineering, Sydney",story:"The most famous engine in Australia. Hauled the Newcastle Flyer at up to 115 km/h and ran around Australia in 1988. Streamlined casing in green with yellow lines.",model:{maker:"Eureka Models",scale:"HO",price:1074.99,note:"3801 2021 green, with sound"},rarity:"Collector favourite",colours:{body:Ft.streamGreen,stripe:Ft.yellow,smokebox:Ft.black,wheels:Ft.black},dims:{length:23,driver:1.75,drivers:3,boilerR:.85,tenderLen:9.5},maxKmh:115,sound:{steam:{cyl:2,engines:1,bark:1,rate:.85},whistle:{f:330,chord:[1,1.26,1.5],breath:.15,sample:"whistle-hooter",rate:.85}},defaultTrain:"express"},{id:"c38-3813",number:"3813",name:"C38 class (non-streamlined)",nickname:"Big Pacific",kind:"steam",type:"tender",wheels:"4-6-2 Pacific",built:1949,builder:"Eveleigh Workshops, Sydney",story:"One of the later C38s, built without the streamlined casing. Worked the Western and Southern expresses.",model:{maker:"Eureka Models",scale:"HO",price:1074.99,note:"3813 1967 light green, with sound"},rarity:"Collector favourite",colours:{body:3042111,smokebox:Ft.black,lining:Ft.yellow,wheels:Ft.black,dome:3042111},dims:{length:23,driver:1.75,drivers:3,boilerR:.85,leading:2,trailing:1,tenderLen:9.5},maxKmh:115,sound:{steam:{cyl:2,engines:1,bark:1,rate:.85},whistle:{f:350,chord:[1,1.19,1.5],breath:.15,sample:"whistle-hooter",rate:.9}},defaultTrain:"express"},{id:"ad60-6029",number:"6029",name:"AD60 class Beyer-Garratt",nickname:"City of Canberra",kind:"steam",type:"garratt",wheels:"4-8-4+4-8-4",built:1954,builder:"Beyer, Peacock & Co, Manchester",story:'The biggest steam engine to run in Australia. Two engines under one boiler. 6029 is named "City of Canberra" and was the last NSW Garratt in service.',model:{maker:"Eureka Models",scale:"HO",price:1439.99,note:"Most expensive engine here. Sold out at Hobbyco."},rarity:"Rare \u2013 most expensive",colours:{body:Ft.black,lining:Ft.lining,smokebox:Ft.black,wheels:Ft.red},dims:{length:33.2,driver:1.397,drivers:4,boilerR:1},maxKmh:72,sound:{steam:{cyl:2,engines:2,bark:1.2,rate:.72},whistle:{f:245,chord:[1,1.25],breath:.2,sample:"whistle-hooter",rate:.72}},defaultTrain:"coal"},{id:"c36-3642",number:"3642",name:"C36 class",nickname:"The Pig",kind:"steam",type:"tender",wheels:"4-6-0",built:1928,builder:"Eveleigh Workshops / Clyde Engineering",story:'Nicknamed "Pigs" for their big round boilers. Worked expresses on the Southern line through Goulburn for decades.',model:{maker:"Trainorama (discontinued)",scale:"HO",price:null,note:"Rare. Secondhand only."},rarity:"Rare \u2013 secondhand only",colours:{body:Ft.black,lining:Ft.lining,smokebox:Ft.black,wheels:Ft.black,dome:Ft.black},dims:{length:20.3,driver:1.524,drivers:3,boilerR:.82,leading:2,trailing:0,tenderLen:8.5},maxKmh:100,sound:{steam:{cyl:2,engines:1,bark:1,rate:.88},whistle:{f:420,chord:[1,1.5],breath:.2,sample:"whistle-p8",rate:.75}},defaultTrain:"mail"},{id:"d59-5910",number:"5910",name:"D59 class Mikado",nickname:"The Yankee",kind:"steam",type:"tender",wheels:"2-8-2",built:1952,builder:"Baldwin Locomotive Works, USA",story:"American-built goods engines. Some were converted to burn oil. They ran until the end of NSW steam in 1971.",model:{maker:"Eureka Models",scale:"HO",price:660,note:"Release price; secondhand now"},rarity:"Hard to find",colours:{body:Ft.black,smokebox:2763306,wheels:Ft.black,dome:Ft.black},dims:{length:22,driver:1.295,drivers:4,boilerR:.85,leading:1,trailing:1,tenderLen:9},maxKmh:80,sound:{steam:{cyl:2,engines:1,bark:1.1,rate:.8},whistle:{f:300,chord:[1,1.26,1.5,1.68],breath:.15}},defaultTrain:"goods"},{id:"d50-5221",number:"5221",name:"D50 class Standard Goods",nickname:"Standard Goods",kind:"steam",type:"tender",wheels:"2-8-0",built:1896,builder:"Beyer, Peacock & Co and others",story:"The workhorse of NSW goods trains for over 60 years. 280 were built. Strong, slow and noisy.",model:{maker:"Eureka Models",scale:"HO",price:779.99,note:"5221 weathered, with sound"},rarity:"Popular",colours:{body:Ft.black,smokebox:2763306,wheels:Ft.black,dome:Ft.black},dims:{length:18.5,driver:1.295,drivers:4,boilerR:.75,leading:1,trailing:0,tenderLen:7},maxKmh:60,sound:{steam:{cyl:2,engines:1,bark:1.15,rate:.82},whistle:{f:520,chord:[1],breath:.3,sample:"whistle-p8",rate:.86}},defaultTrain:"goods"},{id:"cph-1",number:"CPH 1",name:"CPH rail motor",nickname:"Tin Hare",kind:"diesel",type:"railmotor",wheels:"1A-A",built:1923,builder:"Eveleigh Workshops",story:'Little rail motors that ran country branch lines for 60 years. Known as "Tin Hares".',model:{maker:"Eureka Models",scale:"HO",price:519.99,note:"CPH/CTH Tuscan and russet, with sound"},rarity:"Popular",colours:{body:Ft.tuscan,upper:14207395,roof:6052956},dims:{length:13},maxKmh:70,sound:{diesel:{kind:"petrol",idle:28,full:70},horn:{notes:[523,659],sample:"horn-railcar",rate:1}},defaultTrain:"solo"},{id:"c40-4004",number:"4004",name:"40 class",nickname:"First mainline diesel",kind:"diesel",type:"hood",wheels:"A1A-A1A",built:1951,builder:"Alco, USA",story:"The first mainline diesels in NSW. American Alco hood units in green with yellow stripes.",model:{maker:"Eureka Models",scale:"HO",price:329.99,note:"4004 green (sold out)"},rarity:"Popular",colours:{body:Ft.alcoGreen,stripe:Ft.yellow,roof:3815994},dims:{length:17,shortHood:3},maxKmh:105,sound:{diesel:{kind:"alco",idle:32,full:95},horn:{notes:[311,370],sample:"horn-leslie",rate:.9}},defaultTrain:"goods"},{id:"c44-4488",number:"4488",name:"44 class",nickname:"The Alco",kind:"diesel",type:"cab44",wheels:"Co-Co",built:1957,builder:"A. E. Goodwin, Sydney (Alco design)",story:"The classic NSW diesel. 100 were built. Indian red with yellow lines. The Alco engine chugs and smokes.",model:{maker:"Auscision Models",scale:"HO",price:484.99,note:"4488 Mk3 Indian red, with sound"},rarity:"Popular",colours:{body:Ft.indianRed,stripe:Ft.yellow,roof:4868682,logo:Ft.duckEgg},dims:{length:17.3},maxKmh:124,sound:{diesel:{kind:"alco",idle:35,full:100},horn:{notes:[277,349,415],sample:"horn-leslie",rate:1}},defaultTrain:"mail"},{id:"c45-4532",number:"4532",name:"45 class",nickname:"Hood Alco",kind:"diesel",type:"hood",wheels:"Co-Co",built:1962,builder:"A. E. Goodwin, Sydney",story:"A hood unit Alco for goods and passenger work. Indian red with yellow ends.",model:{maker:"Auscision Models",scale:"HO",price:349.99,note:"4532 Indian red 1980s"},rarity:"Popular",colours:{body:Ft.indianRed,stripe:Ft.yellow,roof:4868682},dims:{length:17,shortHood:2.5},maxKmh:124,sound:{diesel:{kind:"alco",idle:35,full:100},horn:{notes:[294,370],sample:"horn-leslie",rate:.95}},defaultTrain:"coal"},{id:"c421-42106",number:"42106",name:"421 class",nickname:"Double-ender",kind:"diesel",type:"hood2",wheels:"Co-Co",built:1965,builder:"Clyde Engineering (EMD design)",story:"Clyde-built EMD engines with a cab at each end. Indian red with red lining.",model:{maker:"Auscision Models",scale:"HO",price:349.99,note:"42106 Indian red, red lining (sold out)"},rarity:"Popular",colours:{body:Ft.indianRed,stripe:Ft.red,roof:4868682,logo:Ft.duckEgg},dims:{length:17.7},maxKmh:124,sound:{diesel:{kind:"emd",idle:37,full:110},horn:{notes:[311,392,466],sample:"horn-leslie",rate:1.05}},defaultTrain:"goods"},{id:"c81-8124",number:"8124",name:"81 class",nickname:"National Rail",kind:"diesel",type:"cab81",wheels:"Co-Co",built:1982,builder:"Clyde Engineering, Kelso",story:"Built for the heavy coal and freight trains. 8124 wears National Rail grey and orange.",model:{maker:"SDS Models",scale:"HO",price:484.99,note:"8124 National Rail, with sound"},rarity:"Popular",colours:{body:Ft.nrGrey,stripe:Ft.nrOrange,roof:5921370},dims:{length:19.6},maxKmh:115,sound:{diesel:{kind:"emdTurbo",idle:37,full:120},horn:{notes:[311,370,440,523],sample:"horn-leslie",rate:1.1}},defaultTrain:"container"},{id:"c82-8218",number:"8218",name:"82 class",nickname:"Pacific National",kind:"diesel",type:"cab81",wheels:"Co-Co",built:1994,builder:"Clyde Engineering (EMD design)",story:"Modern coal haulers from the Hunter Valley. Pacific National blue and yellow.",model:{maker:"On Track Models",scale:"HO",price:314.99,note:"8218 Pacific National"},rarity:"Popular",colours:{body:1916300,stripe:Ft.yellow,roof:5921370},dims:{length:19.6},maxKmh:115,sound:{diesel:{kind:"emdTurbo",idle:38,full:125},horn:{notes:[349,440,523],sample:"horn-leslie",rate:1.15}},defaultTrain:"coal"},{id:"c86-8650",number:"8650",name:"86 class electric",nickname:"Tri-bogie",kind:"electric",type:"electric",wheels:"Co-Co",built:1983,builder:"Comeng, Brisbane",story:"Electric engines for the coal lines to Lithgow and Port Kembla. 8650 has an unusual three-bogie design.",model:{maker:"Auscision Models",scale:"HO",price:334.99,note:"8650 Tri-Bogie Freight Rail blue"},rarity:"Unusual",colours:{body:Ft.frBlue,stripe:Ft.yellow,roof:6974058},dims:{length:19},maxKmh:110,sound:{electric:!0,horn:{notes:[392,494],sample:"horn-leslie",rate:1}},defaultTrain:"coal"},{id:"xpt-xp2000",number:"XP 2000",name:"XPT express",nickname:"Country express",kind:"diesel",type:"xpt",wheels:"Bo-Bo",built:1982,builder:"Comeng, Granville (British HST design)",story:"The fast country train. Runs Sydney to Melbourne through Goulburn every day.",model:{maker:"Gopher Models",scale:"N",price:712.49,note:"7 car set, Trainlink blue"},rarity:"Popular",colours:{body:Ft.xptSilver,stripe:Ft.tlBlue,roof:9080724},dims:{length:17.3},maxKmh:160,sound:{diesel:{kind:"emdTurbo",idle:45,full:140},horn:{notes:[440,554]}},defaultTrain:"xpt"},{id:"vr-s300",state:"vic",number:"S300",name:"S class streamliner",nickname:"Matthew Flinders",kind:"steam",type:"streamliner",wheels:"4-6-2 Pacific (3 cylinders)",built:"1928",builder:"Newport Workshops, Melbourne",story:"Streamlined in 1937 in royal blue and gold to haul the Spirit of Progress. All four of the class were scrapped in 1953\u201354, so you can only see one on a layout. S302 set an Australian speed record of 79.5 mph (128 km/h).",model:{maker:"Check at Hobbyco",scale:"HO",price:null,note:"Ask in store."},rarity:"Gone forever",railway:"V R",colours:{body:1915530,stripe:14266944,smokebox:1915530,wheels:Ft.black},dims:{length:25,driver:1.85,drivers:3,boilerR:.88,tenderLen:10},maxKmh:115,sound:{steam:{cyl:3,engines:1,bark:1,rate:.85},whistle:{f:330,chord:[1,1.26,1.5],breath:.15,sample:"whistle-hooter",rate:.9}},defaultTrain:"spirit"},{id:"vr-r707",state:"vic",number:"R707",name:"R class Hudson",nickname:"The R",kind:"steam",type:"tender",wheels:"4-6-4 Hudson",built:"1951",builder:"North British Locomotive Co, Glasgow",story:"Seventy were built in Scotland for the Victorian Railways. Seven survive, and R707 still runs on main-line tours.",model:{maker:"Check at Hobbyco",scale:"HO",price:null,note:"Ask in store."},rarity:"Collector favourite",railway:"V R",stockText:"V.R.",colours:{body:Ft.black,lining:Ft.lining,smokebox:Ft.black,wheels:Ft.black,dome:Ft.black},dims:{length:24,driver:1.85,drivers:3,boilerR:.88,leading:2,trailing:2,tenderLen:9.5},maxKmh:110,sound:{steam:{cyl:2,engines:1,bark:1,rate:.85},whistle:{f:340,chord:[1,1.26],breath:.15,sample:"whistle-hooter",rate:.95}},defaultTrain:"vrExpress"},{id:"vr-na6a",state:"vic",number:"6A",name:"NA class tank engine",nickname:"Puffing Billy",kind:"steam",type:"tank",wheels:"2-6-2T",built:"1898\u20131915 (class)",builder:"Baldwin (first two), then Newport Workshops",story:"The little narrow-gauge (2 ft 6 in) engines of the Dandenong Ranges. Five of them still run on the Puffing Billy Railway. 6A wears two-tone green. On this layout it runs on ordinary HO track.",model:{maker:"Check at Hobbyco",scale:"HOn30 / On30",price:null,note:"Narrow-gauge models are made; ask in store."},rarity:"Much loved",railway:"V R",stockText:"V.R.",colours:{body:2377006,lining:6986334,smokebox:Ft.black,wheels:Ft.black,dome:2377006},dims:{length:9,driver:.91,drivers:3,boilerR:.5,leading:1,trailing:1},maxKmh:30,sound:{steam:{cyl:2,engines:1,bark:.8,rate:1.2},whistle:{f:880,chord:[1],breath:.3,sample:"whistle-p8",rate:1.25}},defaultTrain:"heritage"},{id:"cr-nm25",state:"sa",number:"NM25",name:"NM class",nickname:"The Old Ghan engine",kind:"steam",type:"tender",wheels:"4-8-0",built:"1925\u201327 (class)",builder:"Thompson & Co, Castlemaine",story:"Built for the narrow-gauge Central Australia Railway, the Old Ghan. NM25 still runs on the Pichi Richi Railway at Quorn.",model:{maker:"Check at Hobbyco",scale:"HOn3\xBD",price:null,note:"Ask in store."},rarity:"Outback legend",railway:"C R",stockText:"C.R.",colours:{body:Ft.black,smokebox:Ft.black,wheels:Ft.black,dome:Ft.black},dims:{length:17.5,driver:1.14,drivers:4,boilerR:.72,leading:2,trailing:0,tenderLen:7.5},maxKmh:60,sound:{steam:{cyl:2,engines:1,bark:1.1,rate:.85},whistle:{f:500,chord:[1],breath:.3,sample:"whistle-p8",rate:.8}},defaultTrain:"goods"},{id:"sar-520",state:"sa",number:"520",name:"520 class streamliner",nickname:"Sir Malcolm Barclay-Harvey",kind:"steam",type:"streamliner",wheels:"4-8-4",built:"1943",builder:"Islington Workshops, Adelaide",story:"Twelve were built from 1943 to 1947, styled on an American streamliner. 520 is being restored to run by SteamRanger, and 523 is on show at the National Railway Museum, Port Adelaide.",model:{maker:"Check at Hobbyco",scale:"HO",price:null,note:"Ask in store."},rarity:"Rare",railway:"S A R",stockText:"S.A.R.",colours:{body:2902586,stripe:13214282,smokebox:2902586,wheels:Ft.black},dims:{length:26.5,driver:1.68,drivers:4,boilerR:.9,leading:2,trailing:2,tenderLen:10},maxKmh:110,sound:{steam:{cyl:2,engines:1,bark:1.1,rate:.78},whistle:{f:300,chord:[1,1.26,1.5],breath:.15,sample:"whistle-hooter",rate:.8}},defaultTrain:"sarExpress"},{id:"tgr-x1",state:"tas",number:"X1",name:"X class diesel",nickname:"Tassie's first diesel",kind:"diesel",type:"hood",wheels:"Bo-Bo",built:"1950\u201352 (class)",builder:"English Electric (Vulcan Foundry and Dick, Kerr)",story:"The first class of diesel to go into main-line service on a government railway in Australia. The first 20 came from the Vulcan Foundry \u2013 the same works that built 1076. Seven survive.",model:{maker:"Check at Hobbyco",scale:"HO",price:null,note:"Ask in store."},rarity:"Historic",railway:"TGR",stockText:"T.G.R.",colours:{body:2051374,stripe:15260848,roof:3815994},dims:{length:13.5,shortHood:2.4},maxKmh:80,sound:{diesel:{kind:"alco",idle:30,full:90},horn:{notes:[330,415],sample:"horn-leslie",rate:1.2}},defaultTrain:"goods"},{id:"tgr-x3",state:"tas",number:"X3",name:"X class diesel (red and cream)",nickname:"Red X",kind:"diesel",type:"hood",wheels:"Bo-Bo",built:"1950\u201352 (class)",builder:"English Electric (Vulcan Foundry and Dick, Kerr)",story:"An X class in the red and cream used from the mid-1950s. X3 is preserved at the Bellarine Railway in Victoria.",model:{maker:"Check at Hobbyco",scale:"HO",price:null,note:"Ask in store."},rarity:"Historic",railway:"TGR",stockText:"T.G.R.",colours:{body:9054752,stripe:15260848,roof:3815994},dims:{length:13.5,shortHood:2.4},maxKmh:80,sound:{diesel:{kind:"alco",idle:31,full:92},horn:{notes:[349,440],sample:"horn-leslie",rate:1.25}},defaultTrain:"tasMail"}],vl={heritage:{label:"Heritage carriages",cars:["carriageOld","carriageOld","brakeVan4"]},express:{label:"Express passenger",cars:["carriage","carriage","carriage","carriage","carriage"]},mail:{label:"Mail train",cars:["louvre","carriage","carriage","carriage"]},goods:{label:"Mixed goods",cars:["sTruck","louvre","sTruck","louvre","tanker","sTruck","brakeVan4"]},coal:{label:"Coal train",cars:["hopper","hopper","hopper","hopper","hopper","hopper","hopper","brakeVan"]},container:{label:"Container train",cars:["container","container","container","container","container"]},xpt:{label:"XPT carriages",cars:["xptCar","xptCar","xptCar","xptRear"]},solo:{label:"Engine only",cars:[]},spirit:{label:"Spirit of Progress (blue and gold)",cars:["carriageSpirit","carriageSpirit","carriageSpirit","carriageSpirit","carriageSpirit"]},vrExpress:{label:"Victorian express (red)",cars:["carriageVR","carriageVR","carriageVR","carriageVR"]},sarExpress:{label:"South Australian express",cars:["carriageSAR","carriageSAR","carriageSAR","carriageSAR"]},tasMail:{label:"Tasmanian mixed train",cars:["louvre","carriageTGR","carriageTGR","sTruck","brakeVan4"]}};function ao(i){return rs.find(t=>t.id===i)}var my=`
varying vec3 vGrimeP;
float gHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float gNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(gHash(i), gHash(i + vec3(1,0,0)), f.x), mix(gHash(i + vec3(0,1,0)), gHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(gHash(i + vec3(0,0,1)), gHash(i + vec3(1,0,1)), f.x), mix(gHash(i + vec3(0,1,1)), gHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`;function gy(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGrimeP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrimeP = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+my).replace("#include <color_fragment>",`#include <color_fragment>
      float gN = gNoise(vGrimeP * vec3(5.0, 1.2, 5.0)) * 0.6 + gNoise(vGrimeP * 23.0) * 0.4;
      float gLow = smoothstep(1.8, 0.25, vGrimeP.y);
      float gGrime = clamp(gLow * 0.5 + (gN - 0.5) * 0.3, 0.0, 0.65);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.115, 0.085, 0.06), gGrime * 0.55);
      diffuseColor.rgb = max(diffuseColor.rgb, vec3(0.014));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.95, gGrime);`)}var xh=new Map;function rf(i){if(xh.has(i))return xh.get(i);let t=i;return!(i.emissive&&i.emissive.getHex()!==0)&&i.isMeshStandardMaterial&&i.roughness>=.15&&(!i.map&&i.roughness<=.5&&i.metalness<=.2?t=new kr({color:i.color,roughness:.5,metalness:.05,clearcoat:.55,clearcoatRoughness:.28,side:i.side}):t=i.clone(),t.onBeforeCompile=gy,t.customProgramCacheKey=()=>"grime1"),xh.set(i,t),t}function of(i){i.inner.traverse(t=>{t.isMesh&&(t.material=Array.isArray(t.material)?t.material.map(rf):rf(t.material))})}var lo=new oe(.045,.045,.045);function Js(i,t,e,n,s,r=.14,o=dt.black()){for(let a=t;a<=e+1e-6;a+=r){let l=new Rt(lo,o);l.position.set(a,n,s),i.add(l)}}function yh(i,t=18){return new Br(i.map(([e,n])=>new ft(e,n)),t)}function os(i,t,e,n,s){let r=new Rt(i,t);return r.castShadow=r.receiveShadow=!0,r.position.set(e,n,s),r}function af(i,t,e,n,s,r){return os(yh([[t*1.6,0],[t*1.25,.1],[t*1.02,i*.25],[t,i*.85],[t*1.18,i*.93],[t*1.24,i],[t*.88,i],[t*.85,i*.8]]),e,n,s,r)}function lf(i,t,e,n,s,r){let o=[[t*1.2,0],[t*1.02,.06],[t,i*.45]];for(let a=1;a<=6;a++){let l=a/6*(Math.PI/2);o.push([t*Math.cos(l)+.001,i*.45+Math.sin(l)*i*.55])}return os(yh(o),e,n,s,r)}function xy(i,t,e,n,s,r=.12){i.add(ee(.022,e-t,dt.steel(),(t+e)/2,n,s,6));let o=Math.max(2,Math.round((e-t)/1)+1);for(let a=0;a<o;a++)i.add(De(.015,r,dt.steel(),t+(e-t)*a/(o-1),n-r,s,5))}function cf(i,t,e,n){let{by:s,R:r,foot:o,cabFront:a,boilerFront:l,smokeLen:c,front:h,rear:u}=e;for(let d of[1,-1])xy(i,a+.15,l-.15,s+r*.62,d*(r*.82+.1),.1),i.add(ee(.035,l-c-a,dt.brass(),(l-c+a)/2,s-r*.55,d*(r+.04),6)),Js(i,u+.4,h-.4,o-.07,d*1.405,.22);i.add(De(.05,.32,dt.brass(),a+.12,s+r*.9,-.25,8)),i.add(j(a-(h-1.6)+1.5,.05,.05,dt.black(),(a+h-1.6)/2-.4,o+.35,-1.25)),i.add(j(.06,.05,r*.9,dt.steel(),l+.1,s,0));for(let d of[.35,-.35])i.add(j(.04,.07,r*.9,dt.black(),l+.07,s+d*r,r*.35));for(let d of[.7,0,-.7])i.add(j(.04,.2,.08,dt.black(),h+.03,1.4,d));if(!n)for(let d of[1,-1])i.add(j(.5,.35,.3,Y(t.colours.body,{rough:.45,metal:.15}),h-2.6,o+.18,d*1.15))}function hf(i,t,e){for(let n of[1,-1]){let s=Math.max(3,Math.round((t-1.5)/1.4));for(let r=0;r<=s;r++)i.add(De(.02,.9,dt.steel(),-(t-1.5)/2+(t-1.5)*r/s,e,n*1.38,5));for(let r of[1,-1])i.add(De(.025,1.2,dt.steel(),r*(t/2-.25),e,n*1.2,5)),i.add(j(.5,.05,.3,dt.steel(),r*(t/2-.5),e-.5,n*1.3));Js(i,-t/2+.3,t/2-.3,e-.4,n*1.43,.3)}}var _h=new Map;function _y(i,t,e,n){let s=[i,t,e,n].join();if(_h.has(s))return _h.get(s);let r=[],o=[],a=.14,l=yh([[i*.88,-a/2],[i,-a/2],[i,a/2-.03],[i*1.07,a/2-.01],[i*1.07,a/2],[i*.88,a/2],[i*.88,-a/2]],28);l.rotateX(Math.PI/2),n>0&&l.rotateY(Math.PI),o.push(l);let c=new Qt(i*.2,i*.2,.16,14);c.rotateX(Math.PI/2),r.push(c);for(let x=0;x<t;x++){let g=x/t*Math.PI*2,m=new oe(i*.72,.07,.06);m.translate(i*.54,0,0),m.rotateZ(g),r.push(m)}let h=new Qt(i*.86,i*.86,.08,12,1,!1,0,1.5);h.rotateX(Math.PI/2),h.rotateZ(e+Math.PI-.75+Math.PI/2),r.push(h);let u=i*.8,d=new Qt(.1,.1,.12,10);d.rotateX(Math.PI/2),d.translate(Math.cos(e)*u*.5,Math.sin(e)*u*.5,n*.06),r.push(d);let f=new Qt(.055,.055,.22,8);f.rotateX(Math.PI/2),f.translate(Math.cos(e)*u*.5,Math.sin(e)*u*.5,n*.12),o.push(f);let p=[ss(r.map(x=>x.index?x.toNonIndexed():x)),ss(o.map(x=>x.index?x.toNonIndexed():x))];return _h.set(s,p),p}function uf(i,t,e,n,s){let r=n/2,o=new ge;o.userData.dynamic=!0,o.position.set(e,r,0);let a=Y(1447448,{rough:.55}),l=Y(10133154,{rough:.3,metal:.8,side:He});for(let h of[1,-1]){let[u,d]=_y(r,s,h>0?0:Math.PI/2,h),f=new ge;f.position.z=h*(yi/2+.07);for(let[p,x]of[[u,a],[d,l]]){let g=new Rt(p,x);g.castShadow=g.receiveShadow=!0,f.add(g)}o.add(f)}let c=ee(.08,yi,dt.steel());return c.rotation.y=Math.PI/2,o.add(c),i.add(o),t.wheels.push({mesh:o,r}),o}function df(i,t){let e=new ge;e.add(j(i,.11,.05,dt.rod())),e.add(j(i-.3,.04,.052,Y(9409174,{rough:.3,metal:.85}),0,0,.002));for(let n of t){let s=ee(.11,.07,dt.rod(),n,0,0,12);s.rotation.set(0,Math.PI/2,0),e.add(s)}return e}function ff(i,t,e,n){let s=i.inner,{by:r,R:o,foot:a,cabRear:l,cabFront:c,boilerFront:h,smokeLen:u,cabTop:d,front:f,rear:p}=e,x=Y(t.colours.body,{rough:.45,metal:.15}),g=dt.bufferRed(),m=h-u-.1,y=r+o*.3,b=o+.35;for(let D of[1,-1]){let L=D*(b+.36);Js(s,c+.08,m-.08,y-.06,L,.12,x),Js(s,c+.08,m-.08,a+.08,L,.12,x),Js(s,c+.08,m-.08,a+(y-a)*.28,L,.16,x);for(let G=a+.15;G<y-.1;G+=.13)s.add(os(lo,x,c+.06,G,L)),s.add(os(lo,x,m-.06,G,L));Js(s,l+.08,c-.08,d-.12,D*1.43,.13,x),s.add(De(.17,.08,x,m-.45,y,D*b,14)),s.add(De(.06,.05,dt.brass(),m-.45,y+.08,D*b,8)),s.add(De(.022,1.2,dt.brass(),l+.08,a+.2,D*1.46,6)),s.add(De(.022,1.2,dt.brass(),c-.08,a+.2,D*1.46,6));for(let[G,N]of[[-.35,0],[-.75,.05]])s.add(j(.5,.04,.32,dt.steel(),l+.4,a+G,D*(1.3+N)));s.add(j(.04,.8,.05,dt.black(),l+.17,a-.4,D*1.42)),s.add(j(.04,.8,.05,dt.black(),l+.63,a-.4,D*1.42));for(let G of n){s.add(j(.36,.34,.24,dt.black(),G,t.dims.driver/2,D*.62));for(let N=0;N<4;N++)s.add(j(.9-N*.15,.04,.16,Y(2829101,{rough:.5,metal:.4}),G,t.dims.driver/2+.24+N*.045,D*.62));s.add(j(.1,.35,.14,Y(3814188,{rough:.9}),G-t.dims.driver/2-.06,t.dims.driver*.45,D*(yi/2+.07)))}s.add(De(.02,a-.25,dt.black(),n[n.length-1]+t.dims.driver/2+.1,.25,D*(yi/2+.07),5))}let v=m+.25;s.add(De(.2,.55,dt.black(),v,a,1.08,14)),s.add(De(.16,.5,dt.black(),v,a+.55,1.08,14)),s.add(De(.2,.06,dt.black(),v,a+1.05,1.08,14)),s.add(ee(.03,m-c,dt.steel(),(m+c)/2,a+.9,1,6)),s.add(j(.45,.4,.35,x,v,a+.2,-1.05)),s.add(j(.47,.05,.37,x,v,a+.42,-1.05));for(let D=0;D<20;D++){let L=D/20*Math.PI*2;s.add(os(lo,dt.black(),h+.05,r+Math.sin(L)*o*.95,Math.cos(L)*o*.95))}for(let[D,L]of[[f,1],[p,-1]]){for(let G of[-1.1,-.4,.4,1.1])s.add(os(lo,dt.steel(),D+L*.005,1.05+(G>0?.12:-.12),G));s.add(j(.3,.1,.1,dt.steel(),D+L*.2,.92,0)),s.add(j(.2,.05,.05,dt.steel(),D+L*.36,.88,.04))}let S=new qi(.12,0),T=7,_=()=>(T=T*16807%2147483647)/2147483647,E=l-p-.5;for(let D=0;D<46;D++){let L=(l+p)/2+.1+(_()-.5)*E,G=(_()-.5)*2.1,N=os(S,dt.coal(),L,a+1.66+_()*.12-Math.abs(G)*.06,G);N.rotation.set(_()*3,_()*3,0),N.scale.setScalar(.7+_()*.7),s.add(N)}let I=c-.1,P=Y(2763306,{rough:.6,metal:.3});s.add(j(.06,d-a-.3,1.8,P,I,(d+a)/2-.1,0)),s.add(j(.05,.42,.55,dt.black(),I-.05,a+.75,0)),s.add(j(.03,.46,.06,dt.brass(),I-.08,a+.75,.3)),s.add(ee(.1,.04,dt.brass(),I-.05,d-.55,.38,14)),s.add(ee(.1,.04,dt.brass(),I-.05,d-.55,-.38,14));for(let D of[.6,-.6])s.add(De(.035,.38,dt.glass(),I-.07,a+1.15,D,8)),s.add(De(.05,.04,dt.brass(),I-.07,a+1.13,D,8)),s.add(De(.05,.04,dt.brass(),I-.07,a+1.53,D,8));s.add(j(.05,.05,.7,dt.rod(),I-.12,d-.9,.1)),s.add(j(.06,.9,.06,dt.rod(),c-.6,a+.45,-.95)),s.add(j(c-l-.1,.03,2.6,Y(7031342,{rough:.85}),(c+l)/2,a+.06,0));for(let D of[.95,-.95])s.add(j(.4,.06,.35,Y(7031342,{rough:.85}),l+.4,a+.75,D));for(let D of[1,-1]){let L=new Rt(new mi(.29,.035,6,20),dt.brass());L.rotation.y=Math.PI/2,L.position.set(c+.06,d-.6,D*.95),s.add(L)}}var vn=100/87,yi=1.435,vh=new Map;function Y(i,t={}){let e=i+JSON.stringify(t);if(vh.has(e))return vh.get(e);let n=new he({color:i,roughness:t.rough??.62,metalness:t.metal??.08,map:t.map||null,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,transparent:!!t.transparent,side:t.side??jn});return vh.set(e,n),n}var dt={black:()=>Y(1710620,{rough:.7}),steel:()=>Y(9080208,{rough:.35,metal:.7}),rod:()=>Y(12172480,{rough:.25,metal:.85}),brass:()=>Y(Ft.brass,{rough:.3,metal:.85}),glass:()=>Y(1778992,{rough:.1,metal:.3}),bufferRed:()=>Y(11019804,{rough:.55}),coal:()=>Y(1118481,{rough:.95}),lamp:()=>Y(16773824,{emissive:16773824,emissiveIntensity:1.4}),tail:()=>Y(16722458,{emissive:16722458,emissiveIntensity:1.2}),bogie:()=>Y(2236962,{rough:.8})};function qn(i){return i.castShadow=!0,i.receiveShadow=!0,i}function j(i,t,e,n,s=0,r=0,o=0){let a=qn(new Rt(new oe(i,t,e),n));return a.position.set(s,r,o),a}function ee(i,t,e,n=0,s=0,r=0,o=20){let a=new Qt(i,i,t,o);a.rotateZ(Math.PI/2);let l=qn(new Rt(a,e));return l.position.set(n,s,r),l}function De(i,t,e,n=0,s=0,r=0,o=16,a){let l=qn(new Rt(new Qt(a??i,i,t,o),e));return l.position.set(n,s+t/2,r),l}var js=new Map;function yy(i,t=14){let e="spoke"+i+t;if(js.has(e))return js.get(e);let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r="#"+new Wt(i).getHexString();s.fillStyle="#0c0c0c",s.fillRect(0,0,128,128),s.strokeStyle=r,s.lineWidth=7;for(let a=0;a<t;a++){let l=a/t*Math.PI*2;s.beginPath(),s.moveTo(64,64),s.lineTo(64+Math.cos(l)*58,64+Math.sin(l)*58),s.stroke()}s.lineWidth=9,s.beginPath(),s.arc(64,64,56,0,Math.PI*2),s.stroke(),s.fillStyle=r,s.beginPath(),s.arc(64,64,14,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(64,64,52,.4,1.6),s.lineTo(64,64),s.fill(),s.fillStyle="#ddd",s.beginPath(),s.arc(64,64,4,0,Math.PI*2),s.fill();let o=new Ze(n);return o.colorSpace=Pe,js.set(e,o),o}function sn(i,{w:t=256,h:e=64,bg:n="#c9a24a",fg:s="#1a1a1a",font:r="bold 44px Georgia",border:o=null,radius:a=8}={}){let l=[i,t,e,n,s,r,o].join("|");if(js.has(l))return js.get(l);let c=document.createElement("canvas");c.width=t,c.height=e;let h=c.getContext("2d");n&&(h.fillStyle=n,bl(h,0,0,t,e,a),h.fill()),o&&(h.strokeStyle=o,h.lineWidth=4,bl(h,4,4,t-8,e-8,a),h.stroke()),h.fillStyle=s,h.font=r,h.textAlign="center",h.textBaseline="middle",h.fillText(i,t/2,e/2+2);let u=new Ze(c);return u.colorSpace=Pe,u.anisotropy=4,js.set(l,u),u}function vy(i,t,e,n,s){i.save(),i.beginPath(),i.ellipse(t,e,n,s,0,0,Math.PI*2),i.fillStyle="#b8913e",i.fill(),i.beginPath(),i.ellipse(t,e,n-9,s-8,0,0,Math.PI*2),i.fillStyle="#2f5a3e",i.fill(),i.fillStyle="#e2c27a",i.textAlign="center",i.textBaseline="middle",i.font="bold 21px Arial",i.fillText("VULCAN FOUNDRY",t,e-31),i.font="bold 16px Arial",i.fillText("LIMITED ENGINEERS",t,e-11),i.font="bold 19px Arial",i.fillText("No 995  1884",t,e+9),i.font="bold 14px Arial",i.fillText("NEWTON-LE-WILLOWS",t,e+28),i.fillText("LANCASHIRE",t,e+44),i.restore()}function bl(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function mn(i,t,e,n,s,r,o){let a=new he({map:t,transparent:!0,roughness:.4,metalness:.2});for(let l of[1,-1]){let c=new Rt(new qe(e,n),a);c.position.set(s,r,o*l),l<0&&(c.rotation.y=Math.PI),i.add(c)}}function Yn(i,t,e,n,s=1710618,r=0){let o=n/2,a=Y(2763306,{rough:.5,metal:.5}),l=r?Y(16777215,{map:yy(s,r),rough:.6}):Y(s,{rough:.6}),c=new Qt(o,o,.14,r?24:14);c.rotateX(Math.PI/2);let h=new ge;h.userData.dynamic=!!r,h.position.set(e,o,0);for(let d of[1,-1]){let f=qn(new Rt(c,r?[a,l,l]:l));f.position.z=d*(yi/2+.07),h.add(f)}let u=ee(.08,yi,dt.steel());return u.rotation.y=Math.PI/2,h.add(u),i.add(h),r&&t.wheels.push({mesh:h,r:o}),h}function an(i,t,e,n=2,s=.95,r=2.4){let o=j(r+s*.9,.45,2.3,dt.bogie(),e,s/2+.05,0);i.add(o);for(let a=0;a<n;a++){let l=e-r/2+(n===1?r/2:a*r/(n-1));Yn(i,t,l,s)}}function co(i,t,e,n){i.add(j(.25,.45,2.7,dt.bufferRed(),t-n*.12,e,0));for(let s of[.85,-.85])i.add(ee(.1,.45,dt.steel(),t+n*.18,e,s,10)),i.add(ee(.22,.06,dt.steel(),t+n*.42,e,s,14));i.add(j(.4,.25,.3,dt.black(),t+n*.2,e-.25,0))}function ln(i,t,e){i.add(j(.6,.22,.3,dt.black(),t+e*.1,.85,0))}function Nn(i,t){let e=new ge,n=new ge;return n.scale.setScalar(vn),e.add(n),{group:e,inner:n,lengthM:i,length:i*vn,pivot:t*vn,wheels:[],rods:[],chimneys:[],cabEye:null,lights:[],isLoco:!1}}function vf(i,t,e,n,s,r){let o=n*.2,a=n/2,l=e[e.length-1]-e[0];for(let c of[1,-1]){let h=c*r,u=t.detailed?df(l,e.map(x=>x-e[0]-l/2)):j(l,.13,.06,dt.rod(),0,0,h);i.add(u);let d=j(1,.15,.06,dt.rod(),0,0,h+c*.07);i.add(d);let f=j(1,.07,.07,dt.rod(),0,0,h+c*.07);i.add(f);let p=j(.35,.28,.1,dt.steel(),0,0,h+c*.07);i.add(p);for(let x of[u,d,f,p])x.userData.dynamic=!0;t.rods.push({phase:c>0?0:Math.PI/2,update(x){let g=x+this.phase,m=Math.cos(g)*o,y=Math.sin(g)*o;u.position.set(e[0]+l/2+m,a+y,h);let b=e[Math.min(1,e.length-1)],v=b+m,S=a+y,T=Math.abs(s-b)-.6,_=Math.sign(s-b),E=v+_*Math.sqrt(Math.max(.01,T*T-(S-a)**2));d.scale.x=T,d.position.set((v+E)/2,(S+a)/2,h+c*.07),d.rotation.z=Math.atan2(S-a,v-E)+(_>0?Math.PI:0),p.position.set(E,a,h+c*.07);let I=Math.abs(s-E);f.scale.x=I,f.position.set((s+E)/2,a,h+c*.07)}})}}function bf(i,t,e){let n=Nn(t,t*.3);n.isLoco=!0,n.detailed=i.id==="x10-1076";let s=n.inner,r=i.colours,o=i.dims.driver,a=i.dims.boilerR,l=Y(r.body,{rough:.45,metal:.15}),c=Y(r.smokebox??1710618,{rough:.6}),h=t/2,u=-t/2,d=Math.max(o+.12,1.3),f=d+.25+a,p=e.tank?2:2.5,x=u+(e.tank?1.4:.2),g=x+p,m=1.3,y=h-.9;s.add(j(t-.4,.7,1.05,dt.black(),0,o/2+.25,0)),s.add(j(t-.2,.08,2.8,l,0,d,0)),s.add(ee(a,y-m-g+.2,l,(y-m+g)/2,f,0));for(let xt=g+.8;xt<y-m-.2;xt+=1.4)s.add(ee(a+.02,.07,dt.brass(),xt,f,0));s.add(ee(a*1.04,m,c,y-m/2,f,0)),s.add(ee(a*.85,.08,c,y+.02,f,0)),s.add(ee(.08,.12,dt.steel(),y+.08,f,0,8)),s.add(j(m*.8,f-d,1.2,c,y-m/2,(f+d)/2,0));let b=e.tank?1.15:.55,v=y-m/2;s.add(af(b,.27,c,v,f+a*.8,0)),n.chimneys.push(new C(v,f+a*.8+b+.1,0));let S=r.dome===Ft.brass?dt.brass():Y(r.dome??r.body,{rough:.45}),T=(g+y-m)/2+.3,_=e.tank?.62:.45;s.add(lf(_+.42,.42,S,T,f+a*.75,0)),s.add(De(.13,.35,dt.brass(),g+.5,f+a*.85,0,10));let E=ee(.17,.35,dt.black(),y-.25,f+a+.25,0,12);s.add(E);let I=ee(.13,.04,dt.lamp(),y-.06,f+a+.25,0,12);s.add(I),n.lights.push(I),e.tank||s.add(j(2,f-d+a*.6,2,l,g+1,(d+f+a*.6)/2,0));let P=f+a+.55,D=new ge;D.add(j(p,P-d,.08,l,0,(P+d)/2,1.38)),D.add(j(p,P-d,.08,l,0,(P+d)/2,-1.38)),D.add(j(.08,P-d,2.8,l,p/2,(P+d)/2,0));let L=j(p+.5,.1,3,Y(2236962),0,P+.05,0);D.add(L);for(let xt of[1,-1])if(e.tank||D.add(j(.9,.8,.02,dt.glass(),-.2,P-.75,xt*1.43)),e.tank){let et=ee(.27,.03,dt.glass(),p/2+.05,P-.6,xt*.95,18);D.add(et)}else D.add(j(.03,.5,.55,dt.glass(),p/2+.05,P-.6,xt*.95));if(D.position.x=x+p/2,s.add(D),n.cabEye=new C(x+p/2,P-.5,.9),r.lining){let xt=Y(r.lining,{rough:.5});for(let et of[1,-1])s.add(j(t-.4,.05,.02,xt,0,d-.12,et*1.41))}let G=h-1.6,N=o/2+.05;for(let xt of[1,-1])s.add(ee(.36,1.2,c,G,N+.05,xt*1.1,14)),s.add(j(1,.5,.35,c,G,N+.55,xt*1.05));co(s,h,1.05,1),e.tank?co(s,u,1.05,-1):ln(s,u,-1);let V=i.dims.drivers,K=o+.18,W=[],pt=e.tank?0:(g+G)/2-.6;for(let xt=0;xt<V;xt++)W.push(pt-(V-1)*K/2+xt*K);for(let xt of W)n.detailed?uf(s,n,xt,o,14):Yn(s,n,xt,o,r.wheels??1710618,16);let $=i.dims.leading??0;for(let xt=0;xt<$;xt++)Yn(s,n,G-.2+($===1?.3:xt*1-.5)+.6,.9,1710618,10);let ct=i.dims.trailing??0;for(let xt=0;xt<ct;xt++)Yn(s,n,x+.9-xt*1,1.1,1710618,12);vf(s,n,W,o,G,yi/2+.22);let ht=sn(i.number,{w:256,h:96,bg:"#c9a24a",fg:"#1a1a1a",font:"bold 64px Georgia",border:"#5c4310"});e.tank||mn(s,ht,1,.38,x+p/2,d+.9,1.43);let Pt=new Rt(new qe(.9,.3),new he({map:sn(i.number,{w:256,h:84,bg:null,fg:e.tank?"#efe6cc":"#f5e3a0",font:e.tank?"bold 64px Arial":"bold 64px Georgia"}),transparent:!0}));return Pt.position.set(h+.03,1.05,0),Pt.rotation.y=Math.PI/2,s.add(Pt),n.parts={by:f,R:a,foot:d,cabRear:x,cabFront:g,boilerFront:y,smokeLen:m,body:l,cabTop:P,front:h,rear:u,xs:W},cf(s,i,n.parts,!!e.tank),n}function by(i){let t=i.dims.length,e=bf(i,t,{tank:!0}),n=e.inner,{by:s,R:r,foot:o,cabRear:a,cabFront:l,boilerFront:c,smokeLen:h,body:u,rear:d}=e.parts,p=c-h-.1-l,x=s+r*.3;for(let I of[1,-1])n.add(j(p,x-o,.7,u,l+p/2,(x+o)/2,I*(r+.35)));n.add(j(a-d-.2,1.5,2.6,u,(a+d)/2+.1,o+.75,0)),n.add(j(a-d-.4,.25,2.3,dt.coal(),(a+d)/2+.1,o+1.55,0));let g=document.createElement("canvas");g.width=1024,g.height=512;let m=g.getContext("2d"),y="#"+new Wt(i.colours.body).getHexString(),b="#"+new Wt(i.colours.lining??11740702).getHexString();m.fillStyle=y,m.fillRect(0,0,1024,512),m.strokeStyle=b,m.lineWidth=12,bl(m,34,34,956,444,22),m.stroke(),m.fillStyle="rgba(255,255,255,.08)";for(let I=60;I<1e3;I+=34)m.beginPath(),m.arc(I,14,5,0,Math.PI*2),m.arc(I,330,5,0,Math.PI*2),m.fill();m.font="bold 230px Arial",m.textAlign="center",m.textBaseline="middle",m.fillStyle="#efe6cc",m.fillText(i.number,512,190),i.id==="x10-1076"&&vy(m,512,400,150,62);let v=new Ze(g);v.colorSpace=Pe,v.anisotropy=4,mn(n,v,p*.96,(x-o)*.92,l+p/2,(x+o)/2,r+.71);let S=document.createElement("canvas");S.width=256,S.height=256;let T=S.getContext("2d");T.fillStyle=y,T.fillRect(0,0,256,256),T.strokeStyle=b,T.lineWidth=9,bl(T,22,22,212,212,16),T.stroke();let _=new Ze(S);_.colorSpace=Pe;let E=l-a;return mn(n,_,E*.85,1,a+E/2,o+.6,1.43),mn(n,_,(a-d)*.8,1.2,(a+d)/2+.1,o+.75,1.32),e.detailed&&ff(e,i,e.parts,e.parts.xs),[e]}function My(i,t,e){let n=Nn(t,t*.3),s=n.inner,r=i.colours,o=Y(r.body,{rough:.45,metal:.15}),a=3.6;if(s.add(j(t-.4,.5,1.2,dt.black(),0,1,0)),s.add(j(t-.3,a-1.35,2.85,o,0,(a+1.35)/2,0)),e){let c=ee(1.42,t-.3,o,0,a,0,24);c.scale.set(1,.25,1),s.add(c)}else{s.add(j(t-1.2,.35,2.5,dt.coal(),.3,a+.1,0));for(let c=0;c<7;c++){let h=qn(new Rt(new qi(.35+Math.random()*.2),dt.coal()));h.position.set(-t/2+1.5+Math.random()*(t-3),a+.25,(Math.random()-.5)*1.8),s.add(h)}}if(r.stripe)for(let c of[1,-1])s.add(j(t-.3,.12,.02,Y(r.stripe),0,2.4,c*1.44));if(r.lining)for(let c of[1,-1])s.add(j(t-.6,.05,.02,Y(r.lining),0,a-.25,c*1.435));mn(s,sn(i.railway||"N S W G R",{w:512,h:96,bg:null,fg:r.stripe?"#f2c230":"#d8b25a",font:"bold 60px Georgia"}),2.6,.45,0,2.9,1.44);let l=t*.3;return an(s,n,l,2,.95,1.8),an(s,n,-l,2,.95,1.8),ln(s,t/2,1),ln(s,-t/2,-1),n}function pf(i,t){let e=i.dims.tenderLen,n=i.dims.length-e-.4,s=bf(i,n,{tank:!1});return t&&Sy(s,i),[s,My(i,e,t)]}function Sy(i,t){let e=i.inner,{by:n,R:s,foot:r,cabFront:o,boilerFront:a,front:l,body:c}=i.parts,h=t.colours,u=a-o+.3,d=ee(s*1.22,u,c,o+u/2-.1,n+.1,0,28);e.add(d);let f=qn(new Rt(new Ge(s*1.22,28,16,0,Math.PI*2,0,Math.PI/2),c));f.rotation.z=-Math.PI/2,f.scale.set(1,.9,1),f.position.set(a+.15,n+.1,0),e.add(f);for(let p of[1,-1])e.add(j(l-o-.2,.9,.08,c,(l+o)/2-.1,r-.25,p*1.42)),e.add(j(l-o+.8,.14,.03,Y(h.stripe),(l+o)/2,r+.15,p*1.45)),e.add(j(u,.1,.03,Y(h.stripe),o+u/2,n+.2,p*(s*1.22+.01)));for(let p of[-.25,.05]){let x=j(.04,.09,1.6,Y(h.stripe),a+.15+s*1.1*.9,n+p,0);e.add(x)}i.chimneys[0].set(a-.6,n+s*1.22+.2,0)}function Ey(i){let t=i.colours,e=Y(t.body,{rough:.45,metal:.15}),n=i.dims.driver,s=[],r=10.6,o=12.6;function a(u){let d=Nn(r,3.2);d.isLoco=!0;let f=d.inner;f.add(j(r-.4,.8,1.05,dt.black(),0,n/2+.3,0)),f.add(j(r-.3,.08,2.8,e,0,n+.15,0));let p=[];for(let v=0;v<4;v++)p.push(-2.3+v*(n+.12)-.6);for(let v of p)Yn(f,d,v,n,t.wheels,16);Yn(f,d,r/2-1,.85,1710618,10),Yn(f,d,-r/2+.8,.85,1710618,10);let x=u?r/2-1.9:-r/2+1.9;for(let v of[1,-1])f.add(ee(.38,1.2,dt.black(),x,n/2+.1,v*1.1,14));vf(f,d,u?p:[...p].reverse(),n,x,yi/2+.22);let g=3.7,m=r-2.6,y=u?.9:-.9;f.add(j(m,g-n-.2,2.6,e,y,(g+n+.2)/2,0));let b=ee(1.3,m,e,y,g,0,24);if(b.scale.set(1,.22,1),f.add(b),t.lining)for(let v of[1,-1])f.add(j(m-.4,.05,.02,Y(t.lining),y,g-.25,v*1.31));if(u||f.add(j(m-1,.3,2.2,dt.coal(),y,g+.25,0)),u){let v=ee(.16,.05,dt.lamp(),r/2-.3+.2,g+.15,0,12);f.add(ee(.2,.4,dt.black(),r/2-.4,g+.15,0,12)),f.add(v),d.lights.push(v),co(f,r/2,1.05,1),ln(f,-r/2,-1)}else co(f,-r/2,1.05,-1),ln(f,r/2,1);return d}let l=a(!0),c=Nn(o,o/2-.2);c.isLoco=!0;{let u=c.inner,d=i.dims.boilerR,f=2.75,p=o-3.4;u.add(j(o-.4,.5,2.2,dt.black(),0,1.6,0)),u.add(ee(d,p-1.3,e,o/2-1.3-(p-1.3)/2-.1,f,0,26)),u.add(ee(d*1.03,1.4,Y(1710618),o/2-.75,f,0,26)),u.add(De(.3,.5,Y(1710618),o/2-.75,f+d*.85,0)),c.chimneys.push(new C(o/2-.75,f+d+.5,0)),u.add(De(.45,.45,e,.5,f+d*.8,0)),u.add(j(2.2,1.9,2.2,e,-o/2+3.9,f+.1,0));let x=2.6,g=-o/2+1.5,m=4.15;u.add(j(x,m-1.8,2.9,e,g,(m+1.8)/2,0)),u.add(j(x+.3,.1,3.05,Y(2236962),g,m+.05,0));for(let b of[1,-1])u.add(j(1,.8,.02,dt.glass(),g,m-.8,b*1.46));if(t.lining)for(let b of[1,-1])u.add(j(x-.3,.05,.02,Y(t.lining),g,2.2,b*1.46));mn(u,sn(i.number,{w:256,h:96,bg:"#c9a24a",fg:"#1a1a1a",font:"bold 64px Georgia",border:"#5c4310"}),1,.38,g,2.9,1.47),mn(u,sn("CITY OF CANBERRA",{w:512,h:72,bg:"#1a1a1a",fg:"#e2c05a",font:"bold 40px Georgia",border:"#c9a24a"}),2.6,.36,1,f-d-.05,d+.06),c.cabEye=new C(g,m-.5,.9);let y=ee(.12,.05,dt.lamp(),o/2+.05,f+d+.1,0,10);u.add(y),c.lights.push(y)}let h=a(!1);return l.gapAfter=0,c.gapAfter=0,s.push(l,c,h),s}function Ml(i,t){let e=Nn(t,t*.33);e.isLoco=!0;let n=e.inner,s=i.colours,r=Y(s.body,{rough:.45,metal:.15}),o=Y(s.stripe??15909424,{rough:.5}),a=1.45;n.add(j(t-.2,.45,2.85,Y(2763306),0,a-.2,0)),n.add(j(t*.32,.8,2.2,Y(2763306),0,a-.75,0));let l=i.wheels.startsWith("Bo")?2:3,c=i.type==="electric"&&i.number.startsWith("8650"),h=t*.33;if(c)for(let u of[-h,0,h])an(n,e,u,2,1,2);else an(n,e,h,l,1,l===3?3.4:2.4),an(n,e,-h,l,1,l===3?3.4:2.4);ln(n,t/2,1),ln(n,-t/2,-1);for(let u of[1,-1])n.add(j(t-1.5,.04,.04,dt.steel(),0,a+.9,u*1.38));return hf(n,t,a),{v:e,g:n,body:r,stripe:o,deck:a,c:s}}function wy(i,t,e,n,s=1){let r=ee(.13,.05,dt.lamp(),e+s*.02,n,0,12);t.add(r),i.lights.push(r);for(let o of[.6,-.6]){let a=ee(.08,.05,s>0?dt.lamp():dt.tail(),e+s*.02,1.9,o,10);t.add(a)}}function mf(i,t,e,n,s,r,o,a,l){i.add(j(e,r-s,n,o,t,(r+s)/2,0)),i.add(j(e+.1,.12,n+.1,Y(3355443),t,r+.06,0));for(let c of[1,-1])i.add(j(e*.55,.7,.02,dt.glass(),t,r-.6,c*(n/2+.01)));i.add(j(.02,.7,n*.8,dt.glass(),t+a*(e/2+.01),r-.6,0)),l&&i.add(j(.03,.4,n*.95,l,t+a*(e/2+.02),s+.5,0))}function gf(i,t){let e=i.dims.length,{v:n,g:s,body:r,stripe:o,deck:a,c:l}=Ml(i,e),c=3.55,h=3.95,u=2.4,d=i.dims.shortHood??2.6,f=e/2-.4,p=f-d-u/2;s.add(j(d,c-.4-a,1.9,r,f-d/2,(c-.4+a)/2,0)),s.add(j(.03,.7,1.9,o,f+.01,a+.6,0)),mf(s,p,u,2.8,a,h,r,1,null);let x=p-u/2,g=-e/2+.4;if(t){let y=g+d+u/2;s.add(j(d,c-.4-a,1.9,r,g+d/2,(c-.4+a)/2,0)),s.add(j(.03,.7,1.9,o,g-.01,a+.6,0)),mf(s,y,u,2.8,a,h,r,-1,null),g=y+u/2}let m=x-g;s.add(j(m,c-a,2,r,(x+g)/2,(c+a)/2,0)),s.add(j(m,.08,2,Y(l.roof??4473924),(x+g)/2,c+.04,0)),t||s.add(j(.03,1,2,o,g-.01,a+.8,0));for(let y of[1,-1]){s.add(j(e-.8,.14,.03,o,0,a+.05,y*1.44));for(let b=g+1;b<x-.6;b+=1.1)s.add(j(.7,.5,.02,Y(2236962),b,c-.6,y*1.01))}return s.add(De(.15,.25,Y(1118481),(x+g)/2+1,c,0)),n.chimneys.push(new C((x+g)/2+1,c+.3,0)),wy(n,s,f,c-.6,1),mn(s,sn(i.number,{w:256,h:80,bg:null,fg:"#f2c230",font:"bold 60px Arial"}),1,.32,p,h-1.5,1.42),n.cabEye=new C(p+.6,h-.5,.8),[n]}function Ty(i){let t=i.dims.length,{v:e,g:n,body:s,stripe:r,deck:o,c:a}=Ml(i,t),l=3.9,c=2.2,u=t/2-.3-c,d=-t/2+.3,f=u-d;n.add(j(f,l-o,2.85,s,(u+d)/2,(l+o)/2,0));let p=ee(1.43,f,Y(a.roof??4473924),(u+d)/2,l-.05,0,24);p.scale.set(1,.22,1),n.add(p);let x=2.75,g=qn(new Rt(new Qt(1.425,1.425,x-o,28,1,!1,0,Math.PI),s));g.scale.set(c/1.425*.9,1,1),g.position.set(u,(x+o)/2,0),n.add(g);let m=qn(new Rt(new Ge(1.425,28,12,0,Math.PI,0,Math.PI/2),s));m.scale.set(c/1.425*.9,.5,1),m.position.set(u,x,0),n.add(m);let y=j(.08,1.15,2.6,dt.glass(),u+.25,l-.65,0);y.rotation.z=-.35,n.add(y);for(let v of[o+.45,o+.75]){let S=qn(new Rt(new Qt(1.44,1.44,.12,28,1,!1,0,Math.PI),r));S.scale.set(c/1.425*.9,1,1),S.position.set(u,v,0),n.add(S)}for(let v of[1,-1]){n.add(j(f,.1,.03,r,(u+d)/2,o+.45,v*1.44)),n.add(j(f,.1,.03,r,(u+d)/2,o+.75,v*1.44)),n.add(j(1.1,.6,.02,dt.glass(),u-.8,l-.7,v*1.435));for(let S=d+1.2;S<u-2.5;S+=1.6)n.add(j(1.1,.45,.02,Y(2757136),S,l-.6,v*1.435))}n.add(j(.03,.9,2.8,r,d-.01,o+.6,0));let b=ee(.15,.05,dt.lamp(),u+c*.88,x+.25,0,12);return n.add(b),e.lights.push(b),mn(n,sn(i.number,{w:256,h:80,bg:null,fg:"#f2c230",font:"bold 60px Arial"}),1,.32,u-2.2,l-1.4,1.44),a.logo&&mn(n,sn("",{w:128,h:128,bg:"#9fc4b8",fg:"#6e2219",font:"bold 52px Arial",radius:64}),.7,.7,(u+d)/2,l-1.5,1.44),n.add(De(.15,.2,Y(1118481),0,l+.1,0)),e.chimneys.push(new C(0,l+.35,0)),e.cabEye=new C(u-.3,l-.6,.7),[e]}function xf(i,t){let e=i.dims.length,{v:n,g:s,body:r,stripe:o,deck:a,c:l}=Ml(i,e),c=4,h=e/2-.3,u=-e/2+.3;s.add(j(h-u-2.6,c-a,2.85,r,(h+u)/2,(c+a)/2,0));for(let[f,p]of[[h-1.3,1],[u+1.3,-1]]){s.add(j(2.6,c-a,2.85,o,f,(c+a)/2,0)),s.add(j(.03,.85,2.5,dt.glass(),f+p*1.31,c-.65,0));for(let x of[1,-1])s.add(j(.9,.7,.02,dt.glass(),f,c-.65,x*1.435));for(let x of[.7,-.7])s.add(ee(.1,.05,p>0?dt.lamp():dt.tail(),f+p*1.31,a+.5,x,10))}s.add(j(h-u,.12,2.9,Y(l.roof??5592405),(h+u)/2,c+.06,0));for(let f of[1,-1]){s.add(j(h-u-2.6,.3,.03,o,(h+u)/2,a+.55,f*1.44));for(let p=u+3;p<h-3;p+=1.2)s.add(j(.8,.5,.02,Y(3355443),p,c-.7,f*1.435))}let d=ee(.14,.05,dt.lamp(),h+.03,c-.15,0,12);if(s.add(d),n.lights.push(d),mn(s,sn(i.number,{w:256,h:80,bg:null,fg:"#ffffff",font:"bold 60px Arial"}),1.1,.34,h-3.6,c-1.2,1.44),t){let f=dt.steel();for(let p of[e*.18,-e*.18]){s.add(j(1.2,.25,1.2,Y(3355443),p,c+.25,0));let x=j(.06,1.2,.06,f,p-.25,c+.9,0);x.rotation.z=.5;let g=j(.06,1.2,.06,f,p+.25,c+.9,0);g.rotation.z=-.5,s.add(x,g),s.add(j(.12,.06,1.8,f,p,c+1.45,0))}}else s.add(De(.15,.2,Y(1118481),0,c+.1,0)),n.chimneys.push(new C(0,c+.35,0));return n.cabEye=new C(h-1,c-.5,.7),[n]}function Mf(i,t){let e=i.dims.length,{v:n,g:s,body:r,stripe:o,deck:a,c:l}=Ml(i,e),c=3.85,h=3,u=e/2-.2,d=-e/2+.3,f=u-h;s.add(j(f-d,c-a,2.85,r,(f+d)/2,(c+a)/2,0));let p=ee(1.43,f-d,r,(f+d)/2,c-.05,0,24);p.scale.set(1,.18,1),s.add(p);let x=new Ds;x.moveTo(0,a),x.lineTo(h,a),x.lineTo(h,a+.9),x.quadraticCurveTo(h*.6,c-.2,0,c),x.lineTo(0,a);let g=new Or(x,{depth:2.85,bevelEnabled:!1});g.translate(0,0,-1.425);let m=qn(new Rt(g,o));m.position.x=f,s.add(m);let y=j(.06,.9,2.3,dt.glass(),f+h*.35,c-.55,0);y.rotation.z=-.9,s.add(y);for(let v of[1,-1])s.add(j(f-d,.55,.03,o,(f+d)/2,a+1,v*1.44));let b=ee(.12,.05,dt.lamp(),u+.02,a+.6,.5,10);return s.add(b),n.lights.push(b),mn(s,sn(i.number,{w:256,h:80,bg:null,fg:"#1b3f8f",font:"bold 54px Arial"}),1.2,.36,f-1.5,c-.9,1.44),n.cabEye=new C(f+.6,c-.5,.6),s.add(De(.12,.15,Y(1118481),d+3,c+.15,0)),n.chimneys.push(new C(d+3,c+.35,0)),t&&(n.inner.rotation.y=Math.PI,n.isLoco=!1,n.cabEye=null,n.chimneys=[]),n}function Ay(i){let t=i.dims.length,e=Nn(t,t*.32);e.isLoco=!0;let n=e.inner,s=i.colours,r=Y(s.body,{rough:.45}),o=Y(s.upper,{rough:.5}),a=1.3,l=3.5;n.add(j(t-.6,.4,2.5,Y(2236962),0,a-.2,0)),n.add(j(t-.4,1,2.75,r,0,a+.5,0)),n.add(j(t-.4,l-a-1,2.75,o,0,(l+a+1)/2,0));let c=ee(1.4,t-.3,Y(s.roof),0,l,0,24);c.scale.set(1,.3,1),n.add(c);for(let h of[1,-1])for(let u=-t/2+1;u<t/2-.8;u+=1.05)n.add(j(.75,.75,.02,dt.glass(),u,a+1.5,h*1.385));for(let h of[1,-1]){n.add(j(.02,.75,2.2,dt.glass(),h*(t/2-.19),a+1.5,0));let u=ee(.12,.05,h>0?dt.lamp():dt.tail(),h*(t/2-.15),l+.1,0,10);n.add(u),h>0&&e.lights.push(u),n.add(j(.15,.9,1.4,Y(3355443),h*(t/2-.15),a+.4,0))}return mn(n,sn(i.number,{w:256,h:80,bg:null,fg:"#e8d8a8",font:"bold 54px Georgia"}),1.2,.36,0,a+.5,1.39),an(n,e,t*.32,2,.9,2),an(n,e,-t*.32,2,.9,2),n.add(De(.08,.6,Y(1118481),-t/2+2,l,1)),e.chimneys.push(new C(-t/2+2,l+.6,1)),e.cabEye=new C(t/2-1.2,l-.9,.6),[e]}var Ry={indianRed:Ft.indianRed,roof:4934475};function $s(i,t={}){let e=i?14:20,n=Nn(e,e*.34),s=n.inner,r=Y(t.body??Ry.indianRed,{rough:.55}),o=1.3,a=3.55,l=i?e-1.6:e-.6;s.add(j(e-.4,.3,2.5,Y(1907997),0,o-.15,0)),s.add(j(l,a-o,2.8,r,0,(a+o)/2,0));let c=ee(1.45,l+.4,Y(3947580),0,a,0,24);c.scale.set(1,.28,1),s.add(c),s.add(j(l*.8,.35,1.3,Y(3947580),0,a+.45,0));let h=Y(t.lining??14267998);for(let u of[1,-1]){for(let d=-l/2+.8;d<l/2-.5;d+=i?.95:1.15)s.add(j(i?.6:.8,.7,.02,dt.glass(),d,a-.9,u*1.41));s.add(j(l,.04,.02,h,0,a-.45,u*1.415)),s.add(j(l,.04,.02,h,0,o+.9,u*1.415))}if(i)for(let u of[1,-1])s.add(j(.7,.08,2.6,Y(2236962),u*(e/2-.45),o+.05,0));return mn(s,sn(t.text??"N.S.W.G.R.",{w:512,h:72,bg:null,fg:"#"+new Wt(t.lining??14267998).getHexString(),font:"bold 44px Georgia"}),t.text&&t.text.length>12?4.4:2.2,.3,0,o+.45,1.42),i?(Yn(s,n,e*.3,1),Yn(s,n,-e*.3,1),n.pivot=e*.3*vn):(an(s,n,e*.34,2,.95,2.4),an(s,n,-e*.34,2,.95,2.4)),ln(s,e/2,1),ln(s,-e/2,-1),n}function Sl(i,t){let e=Nn(i,i*.3),n=e.inner;n.add(j(i-.2,.35,2.4,Y(1907997),0,1.05,0)),Yn(n,e,i*.3,.95),Yn(n,e,-i*.3,.95);for(let s of[1,-1])co(n,s*(i/2),1.05,s);return t(n,e),e}function Cy(){return Sl(8.5,i=>{let t=Y(7023132,{rough:.75});i.add(j(8,2.4,2.75,t,0,2.45,0));let e=ee(1.4,8.2,Y(5592405),0,3.6,0,20);e.scale.set(1,.2,1),i.add(e);for(let n of[1,-1]){for(let s=0;s<6;s++)i.add(j(1.6,.06,.04,Y(4856850),-2.5,2.4+s*.25,n*1.39));for(let s=0;s<6;s++)i.add(j(1.6,.06,.04,Y(4856850),2.5,2.4+s*.25,n*1.39));i.add(j(2.2,2,.04,Y(5907480),0,2.4,n*1.39))}mn(i,sn("LV 1234",{w:256,h:64,bg:null,fg:"#eee",font:"bold 40px Arial"}),1,.25,-2.5,1.65,1.4)})}function Py(){return Sl(7.5,i=>{let t=Y(2893346,{rough:.8});if(i.add(j(7,1.3,2.7,t,0,1.9,0)),Math.random()<.5){let n=ee(1.3,6.8,Y(2962214,{rough:.9}),0,2.6,0,16);n.scale.set(1,.5,1),i.add(n)}else i.add(j(6.6,.5,2.4,Y(8088138,{rough:1}),0,2.5,0))})}function Iy(){return Sl(8,i=>{let t=ee(1.1,7,Y(2763306,{rough:.4,metal:.4}),0,2.4,0,22);i.add(t),i.add(De(.4,.4,Y(2763306),0,3.4,0)),mn(i,sn("FUEL OIL",{w:512,h:72,bg:null,fg:"#e8c030",font:"bold 40px Arial"}),2.6,.35,0,2.4,1.11)})}function _f(i){if(i)return Sl(7.5,r=>{let o=Y(7023132,{rough:.75});r.add(j(5.6,2.3,2.7,o,-.6,2.4,0));let a=ee(1.4,7,Y(5592405),0,3.55,0,20);a.scale.set(1,.2,1),r.add(a);for(let l of[1,-1])r.add(j(.6,.6,.02,dt.glass(),1.2,2.9,l*1.36));r.add(De(.08,.6,Y(1118481),-1.5,3.6,.6));for(let l of[.9,-.9])r.add(ee(.1,.05,dt.tail(),-3.77,2,l,10))});let t=12,e=Nn(t,t*.33),n=e.inner;n.add(j(t-.4,.3,2.5,Y(1907997),0,1.15,0)),n.add(j(t-2,2.5,2.8,Y(7023132,{rough:.7}),0,2.55,0));let s=ee(1.45,t-1.6,Y(5592405),0,3.8,0,20);s.scale.set(1,.2,1),n.add(s);for(let r of[1,-1])for(let o of[-3,0,3])n.add(j(.7,.6,.02,dt.glass(),o,3,r*1.41));for(let r of[.9,-.9])n.add(ee(.1,.05,dt.tail(),-t/2+.95,2,r,10));return an(n,e,t*.33,2,.9,2),an(n,e,-t*.33,2,.9,2),ln(n,t/2,1),ln(n,-t/2,-1),e}function Ly(){let t=Nn(12.5,4.125),e=t.inner,n=[5988195,6975090,5198679][Math.floor(Math.random()*3)],s=Y(n,{rough:.6,metal:.3});e.add(j(12.5-.3,.3,2.4,Y(1907997),0,1.15,0)),e.add(j(12.5-.8,2.5,2.9,s,0,2.7,0));for(let o of[-3.5,0,3.5]){let a=qn(new Rt(new Qt(1.2,.4,1,4),s));a.rotation.y=Math.PI/4,a.position.set(o,1,0),e.add(a)}for(let o of[1,-1])for(let a=-12.5/2+1;a<12.5/2-.5;a+=1.4)e.add(j(.1,2.4,.06,s,a,2.7,o*1.47));let r=j(12.5-1.2,.35,2.6,dt.coal(),0,4,0);return e.add(r),an(e,t,12.5*.33,2,.95,1.9),an(e,t,-12.5*.33,2,.95,1.9),ln(e,12.5/2,1),ln(e,-12.5/2,-1),t}var yf=[9055007,2051978,2911034,12040112,13208094,7039851,9051994];function Dy(){let t=Nn(17.5,6.3),e=t.inner;e.add(j(17.5-.2,.45,2.7,Y(2763306),0,1.25,0));for(let n of[-4.4,4.4]){if(Math.random()<.15)continue;let s=yf[Math.floor(Math.random()*yf.length)];e.add(j(6.06,2.59,2.44,Y(s,{rough:.7}),n,1.5+1.3,0));for(let r of[1,-1])for(let o=-2.8;o<=2.8;o+=.35)e.add(j(.05,2.4,.03,Y(s,{rough:.9}),n+o,2.8,r*1.23))}return an(e,t,17.5*.36,2,.9,1.9),an(e,t,-17.5*.36,2,.9,1.9),ln(e,17.5/2,1),ln(e,-17.5/2,-1),t}function Ny(i){let e=Nn(24,8.399999999999999),n=e.inner,s=Y(Ft.xptSilver,{rough:.3,metal:.6}),r=Y(Ft.tlBlue,{rough:.4}),o=1.3,a=3.8;n.add(j(24-.4,a-o,2.85,s,0,(a+o)/2,0));let l=ee(1.43,24-.4,s,0,a-.05,0,24);l.scale.set(1,.18,1),n.add(l);for(let c of[1,-1])n.add(j(24-.6,.55,.03,r,0,o+1,c*1.44)),n.add(j(22,.7,.02,dt.glass(),0,a-.95,c*1.432));return an(n,e,24*.35,2,.9,2.5),an(n,e,-24*.35,2,.9,2.5),ln(n,24/2,1),ln(n,-24/2,-1),e}function Sf(i){let t=i.inner;t.updateMatrixWorld(!0);let e=new $t().copy(t.matrixWorld).invert(),n=new Map,s=[];t.traverse(r=>{if(r===t||!r.isMesh)return;let o=r;for(;o&&o!==t;){if(o.userData.dynamic)return;o=o.parent}if(Array.isArray(r.material))return;let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();a.applyMatrix4(new $t().multiplyMatrices(e,r.matrixWorld));for(let c of Object.keys(a.attributes))["position","normal","uv"].includes(c)||a.deleteAttribute(c);a.attributes.uv||a.setAttribute("uv",new ze(new Float32Array(a.attributes.position.count*2),2));let l=r.material;n.has(l)||n.set(l,[]),n.get(l).push(a),s.push(r)});for(let r of s)r.parent.remove(r);for(let r of[...t.children])r.isGroup&&!r.userData.dynamic&&r.children.length===0&&t.remove(r);for(let[r,o]of n){let a=new Rt(ss(o,!1),r);a.castShadow=!0,a.receiveShadow=!0,t.add(a);for(let l of o)l.dispose()}return of(i),i}function El(i){return Uy(i).map(Sf)}function Ef(i,t){return Sf(Fy(i,t))}function Uy(i){switch(i.type){case"tank":return by(i);case"tender":return pf(i,!1);case"streamliner":return pf(i,!0);case"garratt":return Ey(i);case"hood":return gf(i,!1);case"hood2":return gf(i,!0);case"cab44":return Ty(i);case"cab81":return xf(i,!1);case"electric":return xf(i,!0);case"xpt":return[Mf(i,!1)];case"railmotor":return Ay(i)}throw new Error("unknown type "+i.type)}function Fy(i,t){switch(i){case"carriage":return $s(!1,{text:t&&t.stockText});case"carriageOld":return $s(!0,{text:t&&t.stockText});case"carriageSpirit":return $s(!1,{body:1915530,lining:14266944,text:"SPIRIT OF PROGRESS"});case"carriageVR":return $s(!1,{body:7218201,lining:14267998,text:"V.R."});case"carriageSAR":return $s(!1,{body:5909024,lining:14267998,text:"S.A.R."});case"carriageTGR":return $s(!0,{body:8006176,lining:15260848,text:"T.G.R."});case"louvre":return Cy();case"sTruck":return Py();case"tanker":return Iy();case"brakeVan":return _f(!1);case"brakeVan4":return _f(!0);case"hopper":return Ly();case"container":return Dy();case"xptCar":return Ny(t);case"xptRear":return Mf(t,!0)}throw new Error("unknown car "+i)}var Mh={};Hf(Mh,{sa:()=>ky,tas:()=>zy,treeFerns:()=>bh,vic:()=>By});function Oy(i,t,e,n){let s=document.createElement("canvas");s.width=256,s.height=512;let r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,256,512);let o=256/i,a=512/t;for(let c=0;c<i;c++)for(let h=0;h<t;h++){let u=Math.random();r.fillStyle=u<.1?"#c8d2da":n,r.fillRect(c*o+2,h*a+3,o-4,a-6)}let l=new Ze(s);return l.colorSpace=Pe,l.anisotropy=8,new he({map:l,roughness:.35,metalness:.3})}function bh(i,t){let{layout:e,mat:n}=i,s=new Xe(new Qt(.45,.6,1,8).translate(0,.5,0),n(3811870,{rough:1}),t.length),r=new qe(1,.32,4,1),o=r.attributes.position;for(let d=0;d<o.count;d++){let f=o.getX(d)+.5;o.setXYZ(d,f,-.55*f*f+.35*f,o.getY(d)*(1-f*.7))}r.rotateX(-Math.PI/2),r.computeVertexNormals();let a=9,l=new Xe(r,new he({color:6258490,roughness:.9,side:He}),t.length*a),c=new $t,h=new Ae,u=new fn;t.forEach(([d,f,p],x)=>{s.setMatrixAt(x,c.compose(new C(d,0,f),h.identity(),new C(1,p,1)));for(let g=0;g<a;g++)u.set(0,g/a*Math.PI*2+x,-.25+Math.random()*.2,"YXZ"),l.setMatrixAt(x*a+g,c.compose(new C(d,p,f),h.setFromEuler(u),new C(4.2,4.2,4.2)))});for(let d of[s,l])d.castShadow=!0,d.receiveShadow=!0,e.add(d)}function By(i){let{layout:t,sc:e,free:n,block:s,mat:r,R:o,findSpot:a,brickMat:l}=i,c=Oy(8,20,"#7c8086","#2c3a46"),h=[[-215,-5,26,52,13],[-165,-45,26,52,13]];for(let[f,p,x,g,m]of h)e.box(x,g,m,c,f,g/2,p,.12),e.box(x+1,1,m+1,r(10133154,{rough:.5}),f,g+.5,p,.12),e.box(x+4,1.2,m+4,r(11052186,{rough:.9}),f,.6,p,.12),s(f,p,22);for(let[f,p,x,g,m,y]of[[-250,60,24,14,14,10111794],[-220,85,20,10,12,11565642],[-150,40,22,12,12,9062960],[-120,-95,18,9,12,10510394]])n(f,p,12)&&(e.box(x,g,m,l(y,!0),f,g/2,p),e.box(x+.6,.6,m+.6,r(14272928),f,g+.3,p),s(f,p,Math.max(x,m)*.7));let u=[];for(let f=0;f<900&&u.length<70;f++){let p=40+o()*300,x=-200+o()*260;n(p,x,9)&&u.push([p,x,1.5+o()*3.5])}for(let f=0;f<600&&u.length<100;f++){let p=-320+o()*280,x=-200+o()*60;n(p,x,9)&&u.push([p,x,1.5+o()*3])}bh(i,u);for(let[f,p]of u)s(f,p,3);let d=a(n,140,40,10);d&&(e.box(12,6,8,r(9067066,{rough:.9}),d[0],3,d[1]),e.box(13,.4,9,i.corrugatedMat(10133670,[4,1]),d[0],6.3,d[1]),s(d[0],d[1],9))}function ky(i){let{layout:t,sc:e,free:n,block:s,mat:r,R:o,findSpot:a}=i,l=r(13215610,{rough:.95}),c=r(11111010,{rough:.95}),h=[[-215,-20,.1],[-185,30,-.2],[-240,55,.3],[-160,-60,0]];for(let[m,y,b]of h){if(!n(m,y,14))continue;let v=14+o()*6,S=10+o()*4,T=(E,I)=>[m+Math.cos(b)*E+Math.sin(b)*I,y-Math.sin(b)*E+Math.cos(b)*I],_=(E,I,P,D,L)=>{let[G,N]=T(E,I);e.box(D?P:.8,L,D?.8:P,o()<.5?l:c,G,L/2,N,b)};_(0,-S/2,v,!0,4+o()*2),_(-v/2,0,S,!1,3+o()*3),_(v/2,0,S*.6,!1,2+o()*2),_(-v/4,S/2,v/2-1.5,!0,2.5+o()*2),_(v/3,S/2,v/3,!0,1.2+o());for(let E=0;E<6;E++){let[I,P]=T((o()-.5)*v,(o()-.5)*S);e.box(.8+o(),.5,.6+o()*.5,c,I,.25,P,o()*3)}s(m,y,14)}let u=a(n,230,100,12);if(u){let[m,y]=u,b=r(9080466,{rough:.5,metal:.6}),v=new ge;for(let[I,P]of[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]]){let D=new Rt(new oe(.25,21,.25),b);D.position.set(I*.55,10.5,P*.55),D.rotation.set(-P*.045,0,I*.045),v.add(D)}for(let I=4;I<20;I+=4){let P=new Rt(new oe(4.4-I*.12,.15,4.4-I*.12),b);P.position.y=I,v.add(P)}let S=new ge;S.position.set(0,21.5,0);let T=new Rt(new Qt(.5,.5,.8,10).rotateZ(Math.PI/2),b);S.add(T);let _=new ge;_.position.x=.6;for(let I=0;I<18;I++){let P=new Rt(new oe(.05,3.6,.7),b);P.position.y=2.4;let D=new ge;D.rotation.x=I/18*Math.PI*2,P.rotation.y=.5,D.add(P),_.add(D)}S.add(_);let E=new Rt(new oe(5,2.2,.08),r(14210248,{rough:.6}));E.position.set(-3.4,.4,0),S.add(E),v.add(S),v.traverse(I=>I.castShadow=!0),v.position.set(m,0,y),t.add(v),i.animate.push(I=>_.rotation.x+=I*1.6),e.geo(new Qt(4.5,4.5,5,24),i.corrugatedMat(10133668,[10,1]),m+10,8.5,y+4);for(let[I,P]of[[-3,-3],[3,-3],[-3,3],[3,3]])e.box(.6,6,.6,r(8020040),m+10+I,3,y+4+P);e.box(8,1,1.6,b,m-6,.5,y+6),s(m+4,y+2,14)}let d=r(12094040,{rough:.95}),f=r(9068600,{rough:.95});for(let m=0,y=0;m<200&&y<6;m++){let b=-290+o()*180,v=-110+o()*200;if(!n(b,v,8))continue;y++;let S=o()*6.28,T=(E,I)=>[b+Math.cos(S)*E+Math.sin(S)*I,v-Math.sin(S)*E+Math.cos(S)*I],_=new Ge(1,12,8);e.geo(_,d,b,2.4,v,S,1.6,.7,.6),e.geo(_,d,T(.1,0)[0],3.05,T(.1,0)[1],S,.7,.6,.45),e.geo(new Qt(.22,.3,1.9,8),d,T(1.9,0)[0],3,T(1.9,0)[1],S,1,1,1,0,-.6),e.geo(_,f,T(2.6,0)[0],3.8,T(2.6,0)[1],S,.55,.28,.25);for(let[E,I]of[[-1,-.35],[-1,.35],[1,-.35],[1,.35]])e.box(.22,1.9,.22,d,T(E,I)[0],.95,T(E,I)[1],S);s(b,v,4)}let p=[];for(let m=0;m<4e3&&p.length<650;m++){let y=(o()*2-1)*350,b=(o()*2-1)*215;n(y,b,6)&&p.push([y,b,.6+o()*1.1])}let x=new Xe(new Ge(1,8,6,0,Math.PI*2,0,Math.PI/2),new he({color:16777215,roughness:1,map:i.foliageTex()}),p.length),g=[9083514,10134666,8030826,11053194].map(m=>new Wt(m));p.forEach(([m,y,b],v)=>{x.setMatrixAt(v,new $t().compose(new C(m,0,y),new Ae,new C(b*1.3,b*.8,b*1.2))),x.setColorAt(v,g[Math.floor(o()*g.length)])}),x.castShadow=!0,x.receiveShadow=!0,t.add(x);for(let[m,y]of[[-110,110],[-140,120]])n(m,y,12)&&(e.box(12,5,9,l,m,2.5,y),e.box(13,.4,10,i.corrugatedMat(10527912,[4,1]),m,5.6,y,0,1,1,1),s(m,y,11))}function zy(i){let{layout:t,sc:e,free:n,block:s,mat:r,R:o,findSpot:a,brickMat:l}=i,c=a(n,-150,-140,8);c&&(e.geo(new Qt(1.6,2.6,46,16),l(9325104,!1,[1,6]),c[0],23,c[1]),e.geo(new Qt(1.8,1.8,1.2,16),r(3815994),c[0],46.3,c[1]),e.box(16,7,10,i.corrugatedMat(9080466,[4,1]),c[0]+12,3.5,c[1]+4),s(c[0]+5,c[1]+2,14));let h=[];for(let u=0;u<1200&&h.length<80;u++){let d=(o()*2-1)*340,f=(o()*2-1)*200;n(d,f,9)&&i.hillHeight(i.hill,d,f)<1&&h.push([d,f,1.2+o()*3])}bh(i,h);for(let[u,d]of h)s(u,d,3);for(let[u,d]of[[-250,100],[230,100]])n(u,d,14)&&(e.box(24,10,12,r(13153418,{rough:.95}),u,5,d),e.box(24.5,.6,12.5,r(11048042),u,10.3,d),s(u,d,16))}function Hy(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var me=Hy(1885);function Qs(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ze(s);return r.colorSpace=Pe,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Ai,r.repeat.set(n[0],n[1])),r}function Af(i,t){let r=i.hx+1,o=i.hz+1,a=[],l=(S,T,_,E)=>{for(let I=0;I<=16;I++){let P=_+(E-_)*I/16;a.push([S+Math.cos(P)*70,T+Math.sin(P)*70])}};a.push([-r,-o+150]),l(-r+70,-o+70,Math.PI,Math.PI*1.5),l(r-70,-o+70,Math.PI*1.5,Math.PI*2),a.push([r,-o+150]);let c=[0];for(let S=1;S<a.length;S++)c.push(c[S-1]+Math.hypot(a[S][0]-a[S-1][0],a[S][1]-a[S-1][1]));let h=c[c.length-1],u=[],d=[],f=[];a.forEach(([S,T],_)=>{u.push(S,-.5,T,S,78,T),d.push(c[_]/h,0,c[_]/h,1)});for(let S=0;S<a.length-1;S++){let T=S*2;f.push(T,T+2,T+1,T+1,T+2,T+3)}let p=new Ie;p.setAttribute("position",new se(u,3)),p.setAttribute("uv",new se(d,2)),p.setIndex(f),p.computeVertexNormals();let x=4096,g=512,m=Qs(x,g,S=>{let T=S.createLinearGradient(0,0,0,g);T.addColorStop(0,"#6f9fcf"),T.addColorStop(.55,"#a9c8e3"),T.addColorStop(.8,"#e3ecef"),T.addColorStop(1,"#efeee6"),S.fillStyle=T,S.fillRect(0,0,x,g);for(let I=0;I<26;I++){let P=me()*x,D=60+me()*170,L=40+me()*70;for(let G=0;G<9;G++){let N=P+(me()-.5)*L*3,V=D+(me()-.5)*L*.6,K=L*(.4+me()*.6),W=S.createRadialGradient(N,V-K*.2,K*.1,N,V,K);W.addColorStop(0,"rgba(255,255,255,0.85)"),W.addColorStop(.6,"rgba(240,243,247,0.5)"),W.addColorStop(1,"rgba(220,228,236,0)"),S.fillStyle=W,S.beginPath(),S.arc(N,V,K,0,Math.PI*2),S.fill()}S.fillStyle="rgba(150,160,175,0.12)",S.beginPath(),S.ellipse(P,D+L*.35,L*1.5,L*.18,0,0,Math.PI*2),S.fill()}let _=(I,P,D,L,G)=>{S.fillStyle=D,S.beginPath(),S.moveTo(0,g);for(let N=0;N<=x;N+=8){let V=I-P*(.5+.3*Math.sin(N*L+1.3)+.2*Math.sin(N*G+.4)+.08*Math.sin(N*.05));S.lineTo(N,V)}S.lineTo(x,g),S.fill()};_(350,90,t.ridges[0],.0021,.0063),_(392,70,t.ridges[1],.0034,.0091),_(430,40,t.ridges[2],.006,.017);for(let I=0;I<x;I+=5+me()*9){let P=440+me()*18,D=4+me()*9;S.fillStyle=t.trees[Math.floor(me()*t.trees.length)],S.beginPath(),S.ellipse(I,P-D,D*.8,D,0,0,Math.PI*2),S.fill()}let E=S.createLinearGradient(0,455,0,g);E.addColorStop(0,t.ground[0]),E.addColorStop(1,t.ground[1]),S.fillStyle=E,S.fillRect(0,455,x,g-455),S.strokeStyle="rgba(80,70,55,.5)",S.lineWidth=1,S.beginPath(),S.moveTo(0,470),S.lineTo(x,466),S.stroke()}),y=new Rt(p,new he({map:m,roughness:1,side:He}));y.receiveShadow=!0;let b=new ge;b.add(y);let v=new he({color:9071173,roughness:.9});for(let S=1;S<a.length-1;S+=6){let[T,_]=a[S],E=new Rt(new oe(2,78,2),v),I=Math.hypot(T,_)||1;E.position.set(T+T/I*1.6,78/2-.5,_+_/I*1.6),b.add(E)}return b}function Rf(i,t=60){let e=Qs(256,256,(n,s,r)=>{n.fillStyle="#9e9e9e",n.fillRect(0,0,s,r);for(let o=0;o<9e3;o++){let a=110+Math.floor(me()*110),l=me();n.fillStyle=l<.15?`rgb(${a+30},${a+22},${a-20})`:l<.3?`rgb(${a-30},${a-20},${a-40})`:`rgb(${a},${a},${a})`;let c=me()*s,h=me()*r;n.fillRect(c,h,1+me()*1.6,1+me()*1.6)}},[1,1]);e.colorSpace=Wn,i.onBeforeCompile=n=>{n.uniforms.flock={value:e},n.uniforms.flockScale={value:t},n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform sampler2D flock;
uniform float flockScale;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
  diffuseColor.rgb *= texture2D(flock, vMapUv * flockScale).rgb * 1.6;`)},i.customProgramCacheKey=()=>"flock"+t}function Eh(i){let t=[],e=[];for(let h=0;h<9;h++){let u=h/9*Math.PI*2+me()*.5,d=.25+me()*.35,f=.7+me()*.6,p=.09,x=Math.cos(u)*.12,g=Math.sin(u)*.12,m=x+Math.cos(u)*d,y=g+Math.sin(u)*d,b=-Math.sin(u)*p,v=Math.cos(u)*p;t.push(x-b,0,g-v,x+b,0,g+v,m,f,y),e.push(.22,.27,.12,.22,.27,.12,.72,.66,.38)}let s=new Ie;s.setAttribute("position",new se(t,3)),s.setAttribute("color",new se(e,3)),s.computeVertexNormals();let r=new Xe(s,new he({vertexColors:!0,side:He,roughness:1}),i.length),o=new $t,a=new Ae,l=new C(0,1,0),c=[16777215,15266e3,16773320,14213312].map(h=>new Wt(h));return i.forEach(([h,u,d,f],p)=>{a.setFromAxisAngle(l,me()*6.28),o.compose(new C(h,u,d),a,new C(f,f*(.8+me()*.5),f)),r.setMatrixAt(p,o),r.setColorAt(p,c[Math.floor(me()*c.length)])}),r.receiveShadow=!0,r}var wl=null;function wh(){return wl||(wl=Qs(256,256,(i,t,e)=>{i.fillStyle="#7f8a66",i.fillRect(0,0,t,e);for(let n=0;n<3500;n++){let s=me();i.fillStyle=s<.35?"rgba(40,48,28,.55)":s<.7?"rgba(160,170,120,.45)":"rgba(95,108,70,.6)",i.beginPath(),i.arc(me()*t,me()*e,.8+me()*3.2,0,Math.PI*2),i.fill()}},[2,2]),wl)}var Sh=new Map;function Th(i,t){return Sh.has(i)||Sh.set(i,t()),Sh.get(i)}var Gy=i=>"#"+i.toString(16).padStart(6,"0");function Ah(i,t="#f3efe2"){return Th("wb"+i+t,()=>{let e=Qs(256,128,(n,s,r)=>{n.fillStyle=Gy(i),n.fillRect(0,0,s,r);for(let l=4;l<r;l+=7)n.fillStyle="rgba(0,0,0,.16)",n.fillRect(0,l,s,1.5),n.fillStyle="rgba(255,255,255,.08)",n.fillRect(0,l+1.5,s,1);let o=l=>{n.fillStyle=t,n.fillRect(l-3,30,40,52);let c=n.createLinearGradient(l,34,l+34,78);c.addColorStop(0,"#2c3a48"),c.addColorStop(.55,"#55687a"),c.addColorStop(1,"#1f2932"),n.fillStyle=c,n.fillRect(l,34,34,44),n.fillStyle=t,n.fillRect(l,54,34,3),n.fillRect(l+15.5,34,3,44),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(l-4,82,42,3)};o(22),o(196),n.fillStyle=t,n.fillRect(110,40,36,88),n.fillStyle=["#7a2e22","#2f4d33","#28466e"][Math.floor(me()*3)],n.fillRect(114,44,28,84),n.fillStyle="#d4b35a",n.fillRect(136,88,3,3);let a=n.createLinearGradient(0,0,0,r);a.addColorStop(0,"rgba(0,0,0,.18)"),a.addColorStop(.15,"rgba(0,0,0,0)"),a.addColorStop(.9,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(60,40,20,.25)"),n.fillStyle=a,n.fillRect(0,0,s,r)});return new he({map:e,roughness:.85})})}function tr(i=10111794,t=!0,e=[1,1]){return Th("br"+i+t+e,()=>{let n=new Wt(i),s=Qs(256,128,(r,o,a)=>{r.fillStyle="#b9ab92",r.fillRect(0,0,o,a);for(let l=0,c=0;c<a;l++,c+=5)for(let h=l%2*-6;h<o;h+=12){let u=.82+me()*.3;r.fillStyle=`rgb(${Math.min(255,n.r*255*u)},${Math.min(255,n.g*255*u)},${Math.min(255,n.b*255*u)})`,r.fillRect(h+.6,c+.6,11,4)}if(t)for(let l of[24,92,160,220])r.fillStyle="#e2d3ac",r.beginPath(),r.moveTo(l-4,92),r.lineTo(l-4,50),r.arc(l+12,50,16,Math.PI,0),r.lineTo(l+28,92),r.fill(),r.fillStyle="#26323c",r.beginPath(),r.moveTo(l,90),r.lineTo(l,50),r.arc(l+12,50,12,Math.PI,0),r.lineTo(l+24,90),r.fill(),r.fillStyle="#e8e0c8",r.fillRect(l+11,40,2,50),r.fillRect(l,66,24,2),r.fillStyle="#d9c9a0",r.fillRect(l-6,92,36,5);r.fillStyle="rgba(40,30,20,.25)",r.fillRect(0,a-10,o,10)},e);return new he({map:s,roughness:.9})})}function Rh(i=9080982,t=[6,1]){return Th("ci"+i+t,()=>{let e=new Wt(i),n=Qs(64,64,(s,r,o)=>{for(let a=0;a<r;a++){let l=.88+.14*Math.sin(a/r*Math.PI*8);s.fillStyle=`rgb(${e.r*255*l},${e.g*255*l},${e.b*255*l})`,s.fillRect(a,0,1,o)}for(let a=0;a<40;a++)s.fillStyle="rgba(120,70,40,.18)",s.fillRect(me()*r,me()*o,1+me()*3,2+me()*8)},t);return new he({map:n,roughness:.6,metalness:.2})})}var wf=[3033722,8007202,3824186,9075290,3355448,13154442,5913194,13684936,10115626],Tf=[14726036,13144176,10119754,15780008];function Cf(i,t,e){let n=new Qt(.33,.38,.85,8),s=new Qt(.3,.26,.95,8),r=new Ge(.21,10,8),o=new Qt(.3,.3,.06,10),a=new Qt(.18,.2,.14,10);for(let[l,c,h,u=0]of e){let d=.92+me()*.16,f=t(wf[Math.floor(me()*wf.length)],{rough:.85}),p=t([2763312,3816008,5917242,3029582][Math.floor(me()*4)],{rough:.9}),x=t(Tf[Math.floor(me()*Tf.length)],{rough:.7});if(i.geo(s,p,l,u+.48*d,c,h,d,d,d),i.geo(n,f,l,u+1.36*d,c,h,d,d,d*.8),i.geo(r,x,l,u+1.98*d,c,h,d,d,d),me()<.55){let g=t([7035450,2763306,15261896][Math.floor(me()*3)],{rough:.8});i.geo(o,g,l,u+2.12*d,c,h,d,d,d),i.geo(a,g,l,u+2.22*d,c,h,d,d,d)}}}var Me={hx:360,hz:225};function Vy(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Dt=Vy(1076),Cl=class{constructor(){this.bins=new Map}add(t,e,n){let s=t.index?t.toNonIndexed():t.clone();s.applyMatrix4(n);for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.attributes.uv||s.setAttribute("uv",new ze(new Float32Array(s.attributes.position.count*2),2)),this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s)}box(t,e,n,s,r,o,a,l=0){let c=new $t().compose(new C(r,o,a),new Ae().setFromAxisAngle(new C(0,1,0),l),new C(1,1,1));this.add(new oe(t,e,n),s,c)}geo(t,e,n,s,r,o=0,a=1,l=1,c=1,h=0,u=0){let d=new Ae().setFromEuler(new fn(h,o,u,"YXZ")),f=new $t().compose(new C(n,s,r),d,new C(a,l,c));this.add(t,e,f)}build(t,e=!0){for(let[n,s]of this.bins){let r=ss(s,!1),o=new Rt(r,n);o.castShadow=e,o.receiveShadow=!0,t.add(o)}}};function Tl(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ze(s);return r.colorSpace=Pe,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Ai,r.repeat.set(n[0],n[1])),r}function Al(i,t,e,n,s,r,o,a=.25){for(let l=0;l<n;l++)i.globalAlpha=a*(.4+Dt()*.6),i.fillStyle=s[Math.floor(Dt()*s.length)],i.beginPath(),i.arc(Dt()*t,Dt()*e,r+Dt()*(o-r),0,Math.PI*2),i.fill();i.globalAlpha=1}function Pf(i,t){let e=t.loops(),n=[],s=new ge;i.add(s);let r=Tl(512,512,(A,F,O)=>{for(let H=0;H<8;H++)A.fillStyle=["#6b4a2e","#77553a","#5f4128","#704d31"][H%4],A.fillRect(0,H*64,F,64),A.fillStyle="rgba(0,0,0,.35)",A.fillRect(0,H*64,F,2),A.fillRect(H*197%400+50,H*64,2,64);Al(A,F,O,600,["#3a2614","#8a6a48"],1,6,.15)},[6,6]),o=new Rt(new qe(2400,2400),new he({map:r,roughness:.8}));o.rotation.x=-Math.PI/2,o.position.y=-85,o.receiveShadow=!0,s.add(o);let a=new he({color:14273972,roughness:.95}),l=[[0,500,0],[-1100,0,Math.PI/2],[1100,0,-Math.PI/2]];for(let[A,F,O]of l){let H=new Rt(new qe(2400,600),a);H.position.set(A,215,O===0?-700:F),H.rotation.y=O,s.add(H)}let c=Tl(256,128,(A,F,O)=>{let H=A.createLinearGradient(0,0,0,O);H.addColorStop(0,"#a8d4ff"),H.addColorStop(1,"#eaf6ff"),A.fillStyle=H,A.fillRect(0,0,F,O),A.fillStyle="#7a9b5a",A.fillRect(0,O*.78,F,O*.22),A.strokeStyle="#f2efe6",A.lineWidth=8,A.strokeRect(4,4,F-8,O-8),A.beginPath(),A.moveTo(F/2,0),A.lineTo(F/2,O),A.stroke()}),h=new Rt(new qe(420,210),new Xi({map:c}));h.position.set(-250,200,-699),s.add(h);let u=new Cl,d=Y(8017202,{rough:.7}),f=Y(2964010,{rough:.6});u.box(Me.hx*2+4,10,4,f,0,-5,Me.hz+2),u.box(Me.hx*2+4,10,4,f,0,-5,-Me.hz-2),u.box(4,10,Me.hz*2,f,Me.hx+2,-5,0),u.box(4,10,Me.hz*2,f,-Me.hx-2,-5,0),u.box(Me.hx*2,2,Me.hz*2,d,0,-1.2,0);for(let A of[-330,0,330])for(let F of[-200,200])u.box(7,75,7,d,A,-47,F);u.build(s);let p=new Rt(new qe(64,7),new he({map:sn("ALLAN'S RAILWAY  \xB7  "+t.plaque,{w:1024,h:112,bg:"#c9a24a",fg:"#2a1d05",font:"bold 64px Georgia",border:"#6b4e14"}),metalness:.6,roughness:.35}));p.position.set(0,-5,Me.hz+4.1),s.add(p);let x=2048,g=Math.round(2048*Me.hz/Me.hx),m=(A,F)=>[(A+Me.hx)/(Me.hx*2)*x,(F+Me.hz)/(Me.hz*2)*g],y=x/(Me.hx*2),b=Tl(x,g,(A,F,O)=>{A.fillStyle=t.ground.base,A.fillRect(0,0,F,O);for(let tt=0;tt<70;tt++){let nt=Dt()*F,z=Dt()*O,Q=60+Dt()*220,ut=40+Dt()*140,st=A.createRadialGradient(nt,z,0,nt,z,Q),It=t.ground.patches[Math.floor(Dt()*t.ground.patches.length)];st.addColorStop(0,`rgba(${It},0.5)`),st.addColorStop(1,`rgba(${It},0)`),A.fillStyle=st,A.beginPath(),A.ellipse(nt,z,Q,ut,Dt()*3,0,Math.PI*2),A.fill()}Al(A,F,O,4e3,t.ground.n1,4,26,.22),Al(A,F,O,9e3,t.ground.n2,1,4,.35);let H=[[9,tt=>{tt.moveTo(...m(-360,120)),tt.bezierCurveTo(...m(-250,110),...m(-200,70),...m(-120,80)),tt.lineTo(...m(-40,90))}],[7,tt=>{tt.moveTo(...m(360,-40)),tt.bezierCurveTo(...m(300,-40),...m(280,10),...m(250,30))}]];A.lineCap="round";for(let[tt,nt]of H)for(let[z,Q]of[["#a8997a",1.35],["#56534d",1],["rgba(120,116,108,.5)",.55],["#5a5751",.25]])A.strokeStyle=z,A.lineWidth=tt*Q*y,A.beginPath(),nt(A),A.stroke();for(let tt of Object.values(e)){A.strokeStyle="rgba(90,84,74,.55)",A.lineWidth=7.5*y,A.beginPath();for(let nt=0;nt<=tt.n;nt+=4){let[z,Q]=m(tt.x[nt%tt.n],tt.z[nt%tt.n]);nt?A.lineTo(z,Q):A.moveTo(z,Q)}A.stroke()}t.id==="nsw"&&(A.fillStyle="rgba(70,64,56,.55)",A.beginPath(),A.ellipse(...m(-190,-10),75*y,62*y,0,0,Math.PI*2),A.fill())}),v=new Rt(new qe(Me.hx*2,Me.hz*2),new he({map:b,roughness:.95}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,Rf(v.material,70),s.add(v),s.add(Af(Me,t.backscene));let S=Tl(128,128,(A,F,O)=>{A.fillStyle="#77716a",A.fillRect(0,0,F,O),Al(A,F,O,1500,["#5a554f","#9a948c","#6b5f52","#4a4540"],.6,2.2,.8)},[1,1]),T=new he({map:S,roughness:1}),_=new he({color:6177843,metalness:.25,roughness:.75}),E=new he({color:14211806,metalness:.9,roughness:.2}),I=new he({color:16777215,roughness:.9}),P=[4863526,4141092,5586990,5063224,3812902,5982778].map(A=>new Wt(A)),D=1.435*vn;for(let A of Object.values(e)){s.add(Ch(A,[[-2.6,.02],[-1.7,.55],[1.7,.55],[2.6,.02]],T,2,.08));for(let st of[-1,1]){let It=st*D/2;s.add(Ch(A,[[It-.12,.6],[It-.12,Ys-.02],[It+.12,Ys-.02],[It+.12,.6]],_,2,0)),s.add(Ch(A,[[It-.1,Ys],[It+.1,Ys]],E,2,0,!0))}let F=.69,O=Math.floor(A.length/F),H=new oe(.3,.17,3),tt=new Xe(H,I,O),nt=new $t,z=new C,Q=new C,ut=new Ae;for(let st=0;st<O;st++){let It=st*F;A.pos(It,z),A.tangent(It,Q),ut.setFromAxisAngle(new C(0,1,0),Math.atan2(-Q.z,Q.x)+(Dt()-.5)*.04),nt.compose(z.setY(.62),ut,new C(1,1,1)),tt.setMatrixAt(st,nt),tt.setColorAt(st,P[Math.floor(Dt()*P.length)])}tt.receiveShadow=!0,s.add(tt)}let L=new Cl,G=(A,F,O=12)=>{if(Math.abs(A)>Me.hx-6||Math.abs(F)>Me.hz-6)return!1;for(let H of Object.values(e))if(H.nearest(A,F).d<O)return!1;for(let H of N)if((A-H[0])**2+(F-H[1])**2<H[2]**2)return!1;return!0},N=[],V=(A,F,O)=>N.push([A,F,O]),K=Y(10393226,{rough:.9}),W=Y(15262416,{rough:.8}),pt=tr(t.stationWall??10111794,!0),$=tr(9325104,!1,[2,1]),ct=Y(14997429,{rough:.8}),ht=Rh(9080982,[8,1]),Pt=Y(8159880,{rough:.5,metal:.5}),xt=Y(3099955,{rough:.7});L.box(200,1.3,9,K,0,.65,182+6.6),L.box(200,.2,.8,W,0,1.35,182+2.5),L.box(200,1.3,12,K,0,.65,173-8.1),L.box(200,.2,.8,W,0,1.35,173-2.5),L.box(70,6,9,pt,0,4,160),L.box(24,8,10,pt,0,5,160);let et=new Ps(1,1,4).rotateY(Math.PI/4);L.geo(et,Pt,0,7+2.5,160,0,52,5,8),L.geo(et,Pt,0,9+2.5,160,0,18,5,8.5);for(let A=-32;A<=32;A+=6)L.box(2.2,3.5,.2,xt,A,3.2,173-8.4);L.box(140,.4,7,ht,0,9.5,166),L.box(80,.4,6,ht,0,8.5,189);for(let A=-66;A<=66;A+=12)L.box(.5,8.2,.5,xt,A,5.4,173-4.5);for(let A=-36;A<=36;A+=12)L.box(.5,7.2,.5,xt,A,4.9,191);V(0,160,75);for(let A=-90;A<=90;A+=30){let F=Y(9069112,{rough:.85}),O=Y(2832942,{rough:.6,metal:.3});for(let H=0;H<3;H++)L.box(4,.1,.22,F,A+10,1.75,182+8.6+H*.28);for(let H=0;H<2;H++)L.box(4,.22,.08,F,A+10,2.1+H*.32,182+9.45);for(let H of[-1.8,1.8])L.box(.12,1.1,.9,O,A+10+H,1.85,191);L.geo(new Qt(.15,.2,7,6),xt,A,4.8,182+10.5)}for(let[A,F]of[[-80,182+10.4],[80,182+10.4],[-80,173-13.4],[80,173-13.4]]){let O=new Rt(new qe(9,1.5),new he({map:sn(t.station,{w:512,h:86,bg:"#f4f1e6",fg:"#1a1a1a",font:"bold 58px Arial",border:"#1a1a1a",radius:4}),side:He}));O.position.set(A,3.6,F),O.rotation.z=(Dt()-.5)*.05,s.add(O),L.box(.3,3,.3,xt,A-3.8,2.6,F-.2),L.box(.3,3,.3,xt,A+3.8,2.6,F-.2)}let bt=66;L.box(90,1.3,8,K,60,.65,bt+6.1),L.box(90,.2,.8,W,60,1.35,bt+2.5),L.box(18,6,6,ct,60,4.3,bt+8),L.geo(et,Y(10697514,{rough:.6}),60,9.3,bt+8,0,14,3,6);let Ut=new Rt(new qe(11,1.4),new he({map:sn(t.halt,{w:640,h:82,bg:"#f4f1e6",fg:"#1a1a1a",font:"bold 48px Arial",border:"#1a1a1a",radius:4}),side:He}));Ut.position.set(30,3.6,bt+9.6),Ut.rotation.z=.025,L.box(.3,3,.3,xt,30-4.7,2.6,bt+9.4),L.box(.3,3,.3,xt,30+4.7,2.6,bt+9.4),s.add(Ut),V(60,bt+8,50);let kt=-195,_t=-12,Ot=t.hill,Re={layout:s,sc:L,free:G,block:V,mat:Y,R:Dt,findSpot:Ih,meshAt:je,brickMat:tr,weatherboardMat:Ah,corrugatedMat:Rh,foliageTex:wh,hill:Ot,hillHeight:ni,animate:n};if(t.id==="nsw"){let F=new Rt(new Qt(21,21,1.2,48),Y(4867392,{rough:1}));F.position.set(kt,.3,_t),F.receiveShadow=!0,s.add(F);let O=new ge;O.add(new Rt(new oe(42,1,4),Y(2829099)));for(let nt of[-.83,.83]){let z=new Rt(new oe(42,.3,.25),E);z.position.set(0,.6,nt),O.add(z)}O.position.set(kt,1,_t),s.add(O);let H=tr(9324080,!0),tt=11;for(let nt=0;nt<tt;nt++){let z=Math.PI*.55+nt/(tt-1)*Math.PI*.9,Q=kt+Math.cos(z)*47,ut=_t-Math.sin(z)*47,st=z;L.box(30,.8,12.5,ht,Q,13,ut,st);let It=kt+Math.cos(z)*62,ne=_t-Math.sin(z)*62;L.box(.9,12.5,12.5,H,It,6.3,ne,st);let gn=z+Math.PI*.9/(tt-1)/2;L.box(1.2,12.5,1.2,H,kt+Math.cos(gn)*33,6.3,_t-Math.sin(gn)*33);for(let bn of[-.83,.83]){let Fl=kt+Math.cos(z)*36,fo=_t-Math.sin(z)*36,po=-Math.sin(z)*bn,ii=-Math.cos(z)*bn;L.box(30,.3,.22,E,Fl+po,.4,fo+ii,st)}}V(kt,_t,75),L.geo(new Qt(6,6,7,20),Y(5909026,{rough:.7}),kt+50,15,_t+48);for(let[nt,z]of[[-4,-4],[4,-4],[-4,4],[4,4]])L.box(.8,11.5,.8,Y(4013373),kt+50+nt,5.75,_t+48+z);V(kt+50,_t+48,10)}else Mh[t.id](Re);s.add(Xy(Ot,e));let Kt=new he({color:1776152,roughness:1,side:He}),ue=[];for(let A of[e.outer,e.inner]){let F=null,O=null;for(let H=0;H<A.n;H++)ni(Ot,A.x[H],A.z[H])>14&&((F===null||H*A.ds<F)&&(F=H*A.ds),(O===null||H*A.ds>O)&&(O=H*A.ds));ue.push([A,F,O])}{let[A,F,O]=ue[0],H=Wy(A,F-2,O+2,-4.5,9.5,11);s.add(new Rt(H,Kt));for(let tt of[F-2,O+2]){let nt=A.pos(tt),z=A.tangent(tt),Q=new ge,ut=Y(9274744,{rough:.95}),st=30,It=16;Q.add(je(new oe(2,It,3),ut,0,It/2,-4.5-13)),Q.add(je(new oe(2,It,3),ut,0,It/2,-4.5+13)),Q.add(je(new oe(2,It-11,12),ut,0,11+(It-11)/2,-4.5-6)),Q.add(je(new oe(2,It-11,12),ut,0,11+(It-11)/2,-4.5+6)),Q.add(je(new oe(2,4,st),ut,0,It-1,-4.5));let ne=new Rt(new Zi(9.6,11.5,24,1,0,Math.PI),ut);ne.position.set(1.1,0,-4.5),ne.rotation.y=Math.PI/2,Q.add(ne),Q.position.set(nt.x,0,nt.z),Q.rotation.y=Math.atan2(-z.z,z.x),s.add(Q)}}let Vt=t.water,lt=new Rt(new Rr(1,40),new he({color:Vt.colour,roughness:Vt.dry?1:.15,metalness:Vt.dry?0:.3}));lt.rotation.x=-Math.PI/2,lt.scale.set(Vt.rx,Vt.rz,1),lt.position.set(Vt.x,.12,Vt.z),s.add(lt);let yt=new Rt(new Zi(.92,1.12,40),Y(5917234,{rough:1}));if(yt.rotation.x=-Math.PI/2,yt.scale.set(Vt.rx,Vt.rz,1),yt.position.set(Vt.x,.1,Vt.z),s.add(yt),V(Vt.x,Vt.z,36),Vt.bridge==="trestle"){let A=e.branch,F=Y(6968384,{rough:.95}),O=Y(4864556,{rough:1}),{s:H}=A.nearest(Vt.x,Vt.z),tt=Vt.rx*2+6;for(let nt=-tt/2;nt<=tt/2;nt+=4.6){let z=A.pos(H+nt),Q=A.tangent(H+nt),ut=-Q.z,st=Q.x,It=Math.atan2(-Q.z,Q.x);for(let ne of[-1.6,-.55,.55,1.6])L.geo(new Qt(.22,.26,1.4,6),O,z.x+ut*ne,-.1,z.z+st*ne);L.box(.5,.35,4.2,F,z.x,.5,z.z,It);for(let ne of[-2.3,2.3])L.box(.25,2.2,.25,F,z.x+ut*ne,1.5,z.z+st*ne,It),L.geo(new Qt(.18,.18,2.6,5),O,z.x+ut*ne*.75,.1,z.z+st*ne*.75,It,1,1,1,0,ne>0?.5:-.5)}for(let nt=-tt/2;nt<tt/2;nt+=2){let z=A.pos(H+nt+1),Q=A.tangent(H+nt+1),ut=Math.atan2(-Q.z,Q.x),st=-Q.z,It=Q.x;for(let ne of[-1.1,1.1])L.box(2.05,.3,.45,F,z.x+st*ne,.35,z.z+It*ne,ut);for(let ne of[-2.3,2.3])L.box(2.05,.18,.18,F,z.x+st*ne,2.5,z.z+It*ne,ut)}}else{let A=e.branch,F=Y(3951164,{rough:.6,metal:.4}),{s:O}=A.nearest(Vt.x,Vt.z),H=A.pos(O),tt=A.tangent(O),nt=Math.atan2(-tt.z,tt.x),z=44,Q=new ge;for(let ut of[-2.6,2.6]){Q.add(je(new oe(z,.6,.5),F,0,.5,ut)),Q.add(je(new oe(z-4,.5,.5),F,0,6.5,ut));for(let st=0;st<=8;st++){let It=-z/2+2+st*((z-4)/8);if(Q.add(je(new oe(.35,6,.35),F,It,3.5,ut)),st<8){let ne=je(new oe(.25,7.3,.25),F,It+(z-4)/16,3.5,ut);ne.rotation.z=(st%2?1:-1)*.6,Q.add(ne)}}}for(let ut=0;ut<=4;ut++)Q.add(je(new oe(.4,.4,5.6),F,-z/2+2+ut*((z-4)/4),6.7,0));Q.position.set(H.x,0,H.z),Q.rotation.y=nt,Q.traverse(ut=>ut.castShadow=!0),s.add(Q);for(let ut of[-z/2,z/2]){let st=je(new oe(3,1.4,8),Y(9274744),0,.3,0);st.position.set(H.x+Math.cos(nt)*ut,.3,H.z-Math.sin(nt)*ut),st.rotation.y=nt,s.add(st)}}let vt=[15327175,14207395,13088666,15787728,12099708],Nt=[Y(9055780,{rough:.6}),Pt,Y(4151866,{rough:.6})],Tt=[[-120,110],[-95,125],[-150,128],[-60,120],[-170,100],[250,40],[285,20],[270,70],[235,95],[300,100],[-300,-100],[-290,50]];for(let[A,F]of t.houses?Tt:[]){if(!G(A,F,16))continue;let O=11+Dt()*5,H=9+Dt()*3,tt=4.5+Dt()*1.5,nt=(Dt()-.5)*.3;L.box(O,tt,H,Ah(vt[Math.floor(Dt()*vt.length)]),A,tt/2,F,nt),L.geo(et,Nt[Math.floor(Dt()*Nt.length)],A,tt+2.2,F,nt,O*.78,4.4,H*.78),L.box(O,.25,3,ht,A,tt-.8,F+H/2+1.5,nt);for(let z=0;z<4;z++){let Q=-O/2+.4+z*(O-.8)/3;L.box(.25,tt-.9,.25,Y(15986658,{rough:.8}),A+Math.cos(nt)*Q+Math.sin(nt)*(H/2+2.8),(tt-.9)/2,F-Math.sin(nt)*Q+Math.cos(nt)*(H/2+2.8),nt)}L.box(O+.2,.5,H+.2,Y(6969928,{rough:1}),A,.25,F,nt),L.box(1.2,6,1.2,$,A+O*.3,tt+2.5,F-H*.2,nt),V(A,F,12)}t.houses&&G(-210,105,16)&&(L.box(22,9,12,tr(13215610,!0),-210,4.5,105),L.box(22,.4,4,ht,-210,4.5,113),L.box(22,.4,4,ht,-210,9.2,113),L.geo(et,Pt,-210,11.5,105,0,16,5,9),V(-210,105,16)),Zy(s,L,G,V,{rhx:kt,rhz:_t,T:t});let ie=Y(5982778,{rough:.9});{let A=e.outer;for(let F=0;F<A.length;F+=42){let O=A.pos(F),H=A.tangent(F),tt=-H.z,nt=H.x,z=O.x+tt*9,Q=O.z+nt*9;!G(z,Q,6)||ni(Ot,z,Q)>.5||(L.geo(new Qt(.22,.3,11,6),ie,z,5.5,Q),L.box(3.6,.3,.3,ie,z,10.2,Q,Math.atan2(-H.z,H.x)+Math.PI/2))}}if(t.id==="nsw"){let A=Y(9075298,{rough:.95}),F={x:230,z:-150,w:120,d:50},O=[];for(let z=0;z<26;z++){let Q=F.x-F.w/2+Dt()*F.w,ut=F.z-F.d/2+Dt()*F.d;G(Q,ut,10)&&O.push([Q,ut,Dt()*Math.PI*2])}for(let z=0;z<18;z++){let Q=-300+Dt()*90,ut=140+Dt()*70;G(Q,ut,10)&&O.push([Q,ut,Dt()*Math.PI*2])}let H=new Xe(new Ge(1,10,8),Y(15657695,{rough:1}),O.length),tt=new Xe(new Ge(.5,8,6),Y(2761762,{rough:1}),O.length);O.forEach(([z,Q,ut],st)=>{H.setMatrixAt(st,new $t().compose(new C(z,1,Q),new Ae().setFromAxisAngle(new C(0,1,0),ut),new C(1.3,.85,.85))),tt.setMatrixAt(st,new $t().makeTranslation(z+Math.cos(ut)*1.4,1.3,Q-Math.sin(ut)*1.4))});for(let z of[H,tt])z.castShadow=!0,s.add(z);let nt=Yy();nt.position.set(315,0,-185),nt.rotation.y=-2.4,s.add(nt),V(315,-185,26);for(let z=F.x-F.w/2;z<=F.x+F.w/2;z+=6)for(let Q of[F.z-F.d/2,F.z+F.d/2])G(z,Q,7)&&L.box(.4,2.4,.4,A,z,1.2,Q)}let Bt=[],pe=0,ae=t.trees;for(;Bt.length<ae.count&&pe++<6e3;){let A=(Dt()*2-1)*(Me.hx-8),F=(Dt()*2-1)*(Me.hz-8);G(A,F,13)&&(F>196&&Math.abs(A)<250||Ot.bare&&ni(Ot,A,F)>1.5||Bt.push([A,F,.7+Dt()*.7,ni(Ot,A,F)]))}let xe=new Qt(.35,.7,1,6);xe.translate(0,.5,0);let k=new Xe(xe,Y(ae.trunk,{rough:.9}),Bt.length),Fe=new Ge(1,9,7),le=Fe.attributes.position;for(let A=0;A<le.count;A++){let F=le.getX(A),O=le.getY(A),H=le.getZ(A),tt=Math.sin(Math.round(F*50)*12.99+Math.round(O*50)*78.23+Math.round(H*50)*37.72)*43758.5,nt=.82+.32*(tt-Math.floor(tt));le.setXYZ(A,F*nt,O*nt,H*nt)}Fe.computeVertexNormals();let Se=6,St=new Xe(Fe,new he({roughness:1,map:wh()}),Bt.length*Se),Ne=ae.greens.map(A=>new Wt(A));Bt.forEach(([A,F,O,H],tt)=>{let nt=ae.height*O;k.setMatrixAt(tt,new $t().compose(new C(A,H,F),new Ae,new C(O,nt,O)));let z=Ne[Math.floor(Dt()*Ne.length)];for(let Q=0;Q<Se;Q++){let ut=Dt()*6.28,st=(1.5+Dt()*4.5)*O*ae.spread,It=Math.cos(ut)*st,ne=Math.sin(ut)*st,gn=nt*(.62+Dt()*.45),bn=(1.7+Dt()*1.6)*O;St.setMatrixAt(tt*Se+Q,new $t().compose(new C(A+It,H+gn,F+ne),new Ae().setFromEuler(new fn(Dt(),Dt()*6,Dt())),new C(bn,bn*.6,bn))),St.setColorAt(tt*Se+Q,z.clone().offsetHSL((Dt()-.5)*.03,0,(Dt()-.5)*.08).multiplyScalar(1.5))}});let Yt=new Xe(xe,k.material,Bt.length*2);Bt.forEach(([A,F,O,H],tt)=>{for(let nt=0;nt<2;nt++){let z=Dt()*6.28;Yt.setMatrixAt(tt*2+nt,new $t().compose(new C(A,H+ae.height*O*.45,F),new Ae().setFromEuler(new fn(Math.cos(z)*.6,0,Math.sin(z)*.6)),new C(O*.5,ae.height*O*.5,O*.5)))}}),Yt.castShadow=!0,s.add(Yt);for(let A of[k,St])A.castShadow=!0,A.receiveShadow=!0,s.add(A);let jt=[11549230,3039152,15261896,3828538,14264366],R=Y(2240570,{rough:.15,metal:.4}),M=Y(13685976,{rough:.2,metal:.9}),X=Y(1447446,{rough:.9}),mt=new Qt(.42,.42,.3,14).rotateX(Math.PI/2);for(let[A,F,O]of[[-280,115,.1],[-150,84,-.1],[300,-38,0],[-228,112,.05],[-60,92,-.05]]){let H=Y(jt[Math.floor(Dt()*jt.length)],{rough:.3,metal:.35}),tt=(nt,z)=>[A+Math.cos(O)*nt+Math.sin(O)*z,F-Math.sin(O)*nt+Math.cos(O)*z];L.box(5.2,.8,2,H,tt(0,0)[0],.85,tt(0,0)[1],O),L.box(2.7,.75,1.75,R,tt(-.25,0)[0],1.6,tt(-.25,0)[1],O),L.box(2.4,.12,1.8,H,tt(-.25,0)[0],2,tt(-.25,0)[1],O);for(let nt of[-2.62,2.62])L.box(.12,.25,2.05,M,tt(nt,0)[0],.6,tt(nt,0)[1],O);for(let[nt,z]of[[-1.65,1],[1.65,1],[-1.65,-1],[1.65,-1]])L.geo(mt,X,tt(nt,z)[0],.42,tt(nt,z)[1],O)}{let A=e.outer,F=[],O=[],H=null;for(let z=0;z<A.length;z+=5){let Q=A.pos(z),ut=A.tangent(z),st=Q.x+ut.z*12,It=Q.z-ut.x*12;G(st,It,9)&&ni(Ot,st,It)<.3?(F.push([st,It]),H&&O.push([H,[st,It]]),H=[st,It]):H=null}let tt=new Xe(new oe(.25,1.5,.25),Y(6969926,{rough:1}),F.length);F.forEach(([z,Q],ut)=>tt.setMatrixAt(ut,new $t().makeTranslation(z,.75,Q)));let nt=new Xe(new oe(1,.04,.04),Y(10132120,{rough:.4,metal:.6}),O.length*3);O.forEach(([[z,Q],[ut,st]],It)=>{let ne=Math.hypot(ut-z,st-Q),gn=Math.atan2(-(st-Q),ut-z);for(let bn=0;bn<3;bn++)nt.setMatrixAt(It*3+bn,new $t().compose(new C((z+ut)/2,.45+bn*.42,(Q+st)/2),new Ae().setFromAxisAngle(new C(0,1,0),gn),new C(ne,1,1)))}),tt.castShadow=!0,s.add(tt,nt)}let at=[];for(let A=0,F=0;A<9e3&&F<2200;A++){let O=(Dt()*2-1)*(Me.hx-4),H=(Dt()*2-1)*(Me.hz-4);G(O,H,6)&&(at.push([O,ni(Ot,O,H),H,.8+Dt()*.9]),F++)}for(let A of Object.values(e))for(let F=Dt()*8;F<A.length;F+=3+Dt()*7){let O=A.pos(F),H=A.tangent(F),tt=Dt()<.5?1:-1,nt=tt*(4.6+Dt()*2),z=O.x-H.z*nt,Q=O.z+H.x*nt,ut=!0;for(let st of Object.values(e))st.nearest(z,Q).d<4.2&&(ut=!1);ut&&ni(Ot,z,Q)<.5&&at.push([z,0,Q,.6+Dt()*.6])}let Mt=(A,F)=>Object.values(e).every(O=>O.nearest(A,F).d>5);s.add(Eh(at));let Et=[];for(let A=0;A<Math.PI*2;A+=.09){if(Vt.dry||Dt()<.35)continue;let F=1.03+Dt()*.12,O=Vt.x+Math.cos(A)*Vt.rx*F,H=Vt.z+Math.sin(A)*Vt.rz*F;Mt(O,H)&&Et.push([O,0,H,1.3+Dt()*.9])}s.add(Eh(Et));let it=Y(5593436,{rough:.6,metal:.4}),rt=Y(8018490,{rough:.9});for(let[A,F]of[[-70,190.5],[55,191],[62,167]]){L.box(3.4,.25,1.6,rt,A,2.1,F),L.box(.2,2.2,1.6,it,A-1.8,2.4,F);for(let O of[-.7,.7])L.geo(new Qt(.35,.35,.2,10).rotateX(Math.PI/2),Y(2236962),A-1,1.65,F+O)}L.geo(new Qt(.28,.3,1.3,14),Y(11740702,{rough:.45}),-20,1.95,191.5),L.geo(new Ge(.3,14,8,0,Math.PI*2,0,Math.PI/2),Y(11740702,{rough:.45}),-20,2.6,191.5);for(let A=0;A<6;A++)L.geo(new Qt(.2,.24,.65,12),Y(13225168,{rough:.3,metal:.7}),72+A%3*.6,1.62,70+Math.floor(A/3)*.6);let gt=[];for(let A=-92;A<=92;A+=9+Dt()*14)Dt()<.75&&gt.push([A,182+5.5+Dt()*4,-Math.PI/2+(Dt()-.5)*1.5,1.3]);for(let A=-95;A<=95;A+=10+Dt()*14)Math.abs(A)>38&&Dt()<.7&&gt.push([A,173-5.5-Dt()*3,Math.PI/2+(Dt()-.5)*1.5,1.3]);for(let A=25;A<=100;A+=12+Dt()*14)gt.push([A,71+Dt()*3,-Math.PI/2+(Dt()-.5),1.3]);gt.push([-205,119,.4],[-213,120,-.3],[-198,121,2.5],[-140,92,1.2],[-60,104,.3],[262,112,-1.2]),gt.push([140,206,-Math.PI/2-.3],[146,207,-Math.PI/2+.2],[-160,206,-Math.PI/2]),Cf(L,Y,gt.filter(([A,F,,O])=>O||G(A,F,3))),L.build(s);let U=[],ot={outer:[0,1/3,2/3],inner:[0,1/3,2/3],branch:[0,.5]};for(let[A,F]of Object.entries(ot)){let O=e[A],H=A==="branch"?50:105;for(let tt of F){let nt=O.wrap(Lh(O)+H+tt*O.length);if(ni(Ot,O.pos(nt).x,O.pos(nt).z)>0)continue;let z=qy(),Q=O.pos(nt),ut=O.tangent(nt);z.group.position.set(Q.x-ut.z*4.2,0,Q.z+ut.x*4.2),z.group.rotation.y=Math.atan2(-ut.z,ut.x),s.add(z.group),U.push({loop:O,s:nt,...z,clear:!0,starter:tt===0})}}return{group:s,loops:e,signals:U,hill:Ot,tunnelBounds:ue,animate:n}}function Lh(i){return i.name==="branch"?i.nearest(60,66).s:i.nearest(0,i.name==="outer"?182:173).s}function je(i,t,e,n,s){let r=new Rt(i,t);return r.position.set(e,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function Ch(i,t,e,n=2,s=0,r=!1){let o=Math.floor(i.length/n),a=[],l=[],c=[],h=[],u=new C,d=new C,f=t.length;for(let g=0;g<=o;g++){let m=g%o*n;i.pos(m,u),i.tangent(m,d);let y=-d.z,b=d.x;for(let v=0;v<f;v++){let[S,T]=t[v];a.push(u.x+y*S,T-s,u.z+b*S),l.push(0,1,0),c.push(v/(f-1),g*n/6)}}for(let g=0;g<o;g++)for(let m=0;m<f-1;m++){let y=g*f+m,b=y+1,v=y+f,S=v+1;h.push(y,v,b,b,v,S)}let p=new Ie;p.setAttribute("position",new se(a,3)),p.setAttribute("uv",new se(c,2)),p.setIndex(h),p.computeVertexNormals();let x=new Rt(p,e);return x.receiveShadow=!0,x.castShadow=!r,x}function Wy(i,t,e,n,s,r){let o=[],a=[],c=Math.ceil((e-t)/2),h=new C,u=new C;for(let f=0;f<=c;f++){let p=t+(e-t)*f/c;i.pos(p,h),i.tangent(p,u);let x=-u.z,g=u.x;for(let m=0;m<=16;m++){let y=m/16*Math.PI,b=n+Math.cos(y)*s,v=Math.sin(y)*r;o.push(h.x+x*b,v,h.z+g*b)}}for(let f=0;f<c;f++)for(let p=0;p<16;p++){let x=f*17+p,g=x+1,m=x+16+1,y=m+1;a.push(x,g,m,g,y,m)}let d=new Ie;return d.setAttribute("position",new se(o,3)),d.setIndex(a),d.computeVertexNormals(),d}function ni(i,t,e){let n=(t-i.x)/i.rx,s=(e-i.z)/i.rz,r=Math.sqrt(n*n+s*s);if(r>=1)return 0;let o=1-r;return i.h*Math.min(1,o*o*(3-2*o)*1.6)}function Xy(i,t){let e=(a,l)=>Math.min(t.outer.nearest(a,l).d,t.inner.nearest(a,l).d),n=new qe(i.rx*2,i.rz*2,60,30);n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let a=0;a<s.count;a++){let l=s.getX(a)+i.x,c=s.getZ(a)+i.z,h=Math.sin(l*.11)*Math.cos(c*.13)*1.6,u=ni(i,l,c);u>0&&u<15&&e(l,c)<8.5&&(u=0),s.setXYZ(a,l,u>0?u+h*Math.min(1,u/6):-.5,c)}n.computeVertexNormals();let r=[];for(let a=0;a<s.count;a++){let l=s.getY(a),c=new Wt().setHSL(i.hue+Dt()*.04,i.sat,(i.bare?.27:.2)+l/260+Dt()*.04);r.push(c.r,c.g,c.b)}n.setAttribute("color",new se(r,3));let o=new Rt(n,new he({vertexColors:!0,roughness:1,flatShading:!1}));return o.receiveShadow=!0,o.castShadow=!0,o}function qy(){let i=new ge,t=new Rt(new Qt(.25,.35,14,8),Y(15658734,{rough:.6}));t.position.y=7,t.castShadow=!0,i.add(t);let e=new Rt(new Ps(.4,1,8),Y(2236962));e.position.y=14.4,i.add(e);let n=new ge;n.position.set(-.4,12,0);let s=new Rt(new oe(.12,.8,4.2),Y(13116187,{rough:.5}));s.position.z=2.1,s.castShadow=!0;let r=new Rt(new oe(.13,.8,.5),Y(16777215));r.position.z=1.1,s.add(r),n.add(s),i.add(n);let o=new Rt(new Ge(.35,8,6),new he({color:16722458,emissive:16722458,emissiveIntensity:1.5}));return o.position.set(-.5,11.3,.9),i.add(o),{group:i,pivot:n,lamp:o,angle:0}}function Yy(){let i=new ge,t=Y(15262416,{rough:1}),e=Y(14273973,{rough:.9}),n=(r,o,a,l,c,h=1,u=1,d=1)=>{let f=new Rt(r,o);return f.position.set(a,l,c),f.scale.set(h,u,d),f.castShadow=!0,f.receiveShadow=!0,i.add(f),f};n(new Ge(1,24,16),t,0,10,0,11,6.5,6.5);for(let[r,o]of[[-6,-3.5],[-6,3.5],[6,-3.5],[6,3.5]])n(new Qt(1.3,1.1,6,10),e,r,3,o);n(new Ge(1,20,14),e,11,13.5,0,3.8,3.4,3),n(new Ge(1,12,10),Y(2236962),14.2,13,0,.6,.6,1.2);for(let r of[1,-1]){let o=n(new mi(1.7,.55,8,20),Y(13483930,{rough:.6}),10.5,14.5,r*3);o.rotation.y=Math.PI/2}for(let r=-2;r<=2;r++)n(new mi(6.3,.5,6,24),t,r*3.2,10,0,1,1,1).rotation.y=Math.PI/2;let s=n(new oe(30,1,16),Y(9274744),0,.5,0);return s.castShadow=!1,i}var Ph='Noteworthy, "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive';function Ih(i,t,e,n){for(let s=0;s<60;s+=4)for(let r=0;r<6.28;r+=.5){let o=t+Math.cos(r)*s,a=e+Math.sin(r)*s;if(i(o,a,n))return[o,a]}return null}function Rl(i,t,e,n={}){let s=document.createElement("canvas");s.width=t,s.height=e;let r=s.getContext("2d");r.fillStyle=n.bg||"#f6f1e2",r.fillRect(0,0,t,e),r.fillStyle=n.fg||"#22303f",r.font=n.font||`bold ${Math.round(e/4)}px ${Ph}`,r.textAlign="center",r.textBaseline="middle";let o=i.split(`
`);o.forEach((l,c)=>{r.save(),r.translate(t/2,e*(c+1)/(o.length+1)),r.rotate((c%2?1:-1)*.012),r.fillText(l,0,0),r.restore()});let a=new Ze(s);return a.colorSpace=Pe,a}function er(i,t,e,n,s,r,o=0,a=0,l=0){let c=new Rt(new qe(t,e),new he({map:i,roughness:.9,side:He}));return c.position.set(n,s,r),c.rotation.set(o,a,l,"YXZ"),c.receiveShadow=!0,c}function Zy(i,t,e,n,{rhx:s,rhz:r,T:o}){let a=Ih(e,-322,-196,22);if(a){let[d,f]=a,p=document.createElement("canvas");p.width=256,p.height=256;let x=p.getContext("2d");x.fillStyle="#d9b98a",x.fillRect(0,0,256,256);for(let m=0;m<40;m++){x.strokeStyle=`rgba(150,110,60,${.1+Dt()*.15})`,x.lineWidth=1+Dt()*2,x.beginPath();let y=Dt()*256;x.moveTo(0,y),x.bezierCurveTo(80,y+(Dt()-.5)*30,170,y+(Dt()-.5)*30,256,y+(Dt()-.5)*20),x.stroke()}x.strokeStyle="rgba(60,60,70,.55)",x.lineWidth=1.5;for(let m=32;m<256;m+=64)x.beginPath(),x.moveTo(m,10),x.lineTo(m+3,246),x.moveTo(10,m),x.lineTo(246,m-2),x.stroke();x.fillStyle="rgba(60,60,70,.7)",x.font=`bold 22px ${Ph}`,x.fillText("creek here?",40,120),x.fillText("gums x6",150,200);let g=new Ze(p);g.colorSpace=Pe,i.add(er(g,40,34,d,.25,f,-Math.PI/2,.1)),t.geo(new Qt(2.2,2.2,3.2,20),Y(12567495,{rough:.35,metal:.6}),d+12,1.8,f+8),t.geo(new Qt(2,2,.2,20),Y(6122300,{rough:.6}),d+12,3.45,f+8),t.geo(new Qt(2.3,2.3,.15,20),Y(12567495,{rough:.35,metal:.6}),d+15.5,2.2,f+8,0,1,1,1,0,1.2),t.box(7,.35,.6,Y(11879982),d+6,.55,f+12,.5),t.box(1.6,.5,.9,Y(3812384),d+2.6,.55,f+14.2,.5),i.add(er(Rl(`TO DO:
grass + gums
(Sat arvo)`,256,192),7,5.2,d-8,.35,f+12,-Math.PI/2,-.25)),n(d,f,28)}let l=Ih(e,s+70,r-60,9);if(l){let[d,f]=l,p=document.createElement("canvas");p.width=256,p.height=128;let x=p.getContext("2d");x.fillStyle="#17181a",x.fillRect(0,0,256,128),x.strokeStyle="#b3261e",x.lineWidth=5,x.strokeRect(10,10,236,108),x.fillStyle="#efe6cc",x.font="bold 72px Arial",x.textBaseline="middle",x.fillText("107",34,66),x.fillRect(186,36,8,14);let g=new Ze(p);g.colorSpace=Pe;let m=new ge;m.add(er(g,6,3,0,3.4,0));for(let v of[-2.4,2.4])m.add(je(new oe(.25,4.8,.25),Y(7031338),v,2.4,-.2));let y=Y(3033722,{rough:.8});m.add(je(new Qt(.55,.6,2.2,10),y,4.2,1.1,1.6)),m.add(je(new Qt(.6,.55,1.3,10),Y(12597547,{rough:.8}),4.2,2.8,1.6)),m.add(je(new Ge(.48,12,10),Y(14726036),4.2,3.85,1.6)),m.add(je(new Qt(.75,.75,.12,14),Y(8022602),4.2,4.25,1.6));let b=je(new oe(.3,1.6,.3),Y(12597547),3.6,3.3,.9);b.rotation.set(.9,.6,0),m.add(b),m.add(je(new oe(.12,.9,.12),Y(11879982),3.1,3.7,.35)),m.position.set(d,0,f),m.rotation.y=.5,i.add(m),n(d,f,8)}let c=Me.hx-14,h=Me.hz-12;t.geo(new Qt(3.1,2.9,7.5,24),Y(15921126,{rough:.3}),c,3.75,h),t.geo(new mi(1.7,.45,8,16,Math.PI),Y(15921126,{rough:.3}),c+3.2,4,h,Math.PI/2,1,1,1,0,-Math.PI/2),t.geo(new Qt(2.8,2.8,.1,24),Y(4860952,{rough:.2}),c,7,h);let u=new Rt(new Zi(2.7,3.2,32),new Xi({color:5913118,transparent:!0,opacity:.35}));u.rotation.x=-Math.PI/2,u.position.set(c-8,.15,h+2),i.add(u),i.add(er(Rl("1076",128,64,{bg:"#f2efe6",fg:"#b3261e",font:"bold 40px Arial"}),3,1.5,c,4,h+3.05)),i.add(er(Rl(o.card,512,192),34,12.5,-Me.hx+60,-4.5,Me.hz+4.2,0,0,-.03)),t.box(90,10,4.2,Y(3951158,{rough:.7}),190,-5,Me.hz+2.1),i.add(er(Rl("paint me",256,64,{bg:"#e9dcae",fg:"#333",font:`bold 34px ${Ph}`}),12,3,190,-2.5,Me.hz+4.35,0,0,.04))}var Ky=.25,Pl=14,If=i=>i/3.6*(100/87),Dh=i=>i*3.6*87/100,Jy=15.7,$y=1,Il=class{constructor(t,e,n,s){this.id=$y++,this.engine=t,this.typeKey=e,this.loop=n,this.s=s,this.speed=0,this.throttle=0,this.dir=1,this.auto=!0,this.state="run",this.dwell=0,this.travel=0,this.vmax=If(t.maxKmh),this.cruise=Math.min(this.vmax*.7,If(80)),this.vehicles=[...El(t)];for(let o of vl[e].cars)this.vehicles.push(Ef(o,t));this.group=new ge;let r=0;for(let o of this.vehicles)o.offset=r,r+=o.length+(o.gapAfter===0?0:Ky),this.group.add(o.group);this.length=r,this.bogies=[];for(let o of this.vehicles){let a=o.offset+o.length/2;this.bogies.push(a-o.pivot,a+o.pivot)}this.bogieJoint=this.bogies.map(()=>0),this.wheelDist=0,this.chuffCount=0,this.whistleCooldown=0,this.notch=0,this._p=new C,this._a=new C,this._b=new C,this.events=[],this.place()}get tail(){return this.s-this.length}get kmh(){return Math.abs(Dh(this.speed))}get isSteam(){return this.engine.kind==="steam"}place(){let t=this.loop;for(let e of this.vehicles){let n=this.s-e.offset-e.length/2;t.pos(n+e.pivot,this._a),t.pos(n-e.pivot,this._b),e.group.position.copy(this._a).add(this._b).multiplyScalar(.5),e.group.rotation.y=Math.atan2(-(this._a.z-this._b.z),this._a.x-this._b.x)}}frontPos(t=new C){return this.loop.pos(this.s,t)}},Ll=class{constructor(t){this.layout=t,this.loops=t.loops,this.signals=t.signals,this.trains=[],this.group=new ge,this.stationS={};for(let e of Object.values(this.loops))this.stationS[e.name]=Lh(e)}findSpace(t,e){let n=this.trains.filter(r=>r.loop===t);if(!n.length)return t.wrap(this.stationS[t.name]+e/2);let s=null;for(let r of n){let o=1/0,a=null;for(let l of n){let c=t.wrap(l.tail-r.s);l!==r&&c<o&&(o=c,a=l)}n.length===1&&(o=t.length-r.length),(!s||o>s.gap)&&(s={gap:o,from:r.s})}return s.gap<e+Pl*2+20?null:t.wrap(s.from+s.gap/2+e/2)}add(t,e,n){let s=n?[this.loops[n]]:this.preferredLoops(t);for(let r of s){let o=this.estimateLength(t,e),a=this.findSpace(r,o);if(a===null)continue;let l=new Il(t,e,r,a);return this.trains.push(l),this.group.add(l.group),l}return null}estimateLength(t,e){this._lenCache=this._lenCache||{};let n=t.id+e;if(!this._lenCache[n]){let s=new Il(t,e,Object.values(this.loops)[0],0);this._lenCache[n]=s.length,s.group.traverse(r=>r.geometry&&r.geometry.dispose())}return this._lenCache[n]}preferredLoops(t){let e=this.loops,n=t.type==="tank"||t.type==="railmotor",s=o=>this.trains.filter(a=>a.loop===o).length,r=[e.outer,e.inner].sort((o,a)=>s(o)-s(a));return n?[e.branch,...r]:[...r,e.branch]}remove(t){this.trains=this.trains.filter(e=>e!==t),this.group.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose()})}occupied(t,e,n,s){let r=t.wrap(n-e);for(let o of this.trains){if(o.loop!==t||o===s)continue;let a=t.wrap(o.s-e),l=t.wrap(o.tail-e);if(a<=r||l<=r||l>a)return!0}return!1}update(t){let e={};for(let n of this.signals)(e[n.loop.name]=e[n.loop.name]||[]).push(n);for(let n in e)e[n].sort((s,r)=>s.s-r.s);for(let n in e){let s=e[n];s.forEach((r,o)=>{let a=s[(o+1)%s.length],l=s.length===1?r.s+r.loop.length*.5:a.s,c=!this.occupied(r.loop,r.s,l);if(r.starter)for(let u of this.trains)u.loop===r.loop&&u.auto&&u.state==="dwell"&&u.dwell>1&&u.dwell<(u.isSteam?14:10)&&(c=!1);r.clear=c;let h=c?.75:0;r.angle+=(h-r.angle)*Math.min(1,t*3),r.pivot.rotation.x=-r.angle,r.lamp.material=c?Qy:jy})}for(let n of this.trains){let s=n.loop;n.events.length=0;let r=n.auto?1:n.dir,o=1/0;for(let f of this.trains){if(f===n||f.loop!==s)continue;let p=r>0?s.wrap(f.tail-n.s):s.wrap(n.tail-f.s);o=Math.min(o,p)}let a;if(n.auto){a=n.cruise;let f=s.wrap(this.stationS[s.name]+Math.min(n.length/2,s.name==="branch"?40:95)),p=s.wrap(f-n.s);if(n.state==="run"&&p<400&&p>1&&n.travel>150&&(n.state="stopping"),n.state==="stopping"&&(a=Math.min(a,Math.sqrt(10*Math.max(0,p-.5))+.4),(p<1.2||p>s.length-5)&&(a=0,Math.abs(n.speed)<.3&&(n.state="dwell",n.dwell=0,n.travel=0))),n.state==="dwell"){a=0,n.dwell+=t;let x=(e[s.name]||[]).find(m=>m.starter),g=n.isSteam?14:10;n.dwell>g&&(!x||x.clear)&&(n.dwell>g&&!n.departWhistle&&(n.events.push("depart"),n.departWhistle=!0),n.dwell>g+1.5&&(n.state="run",n.departWhistle=!1))}for(let x of e[s.name]||[]){if(x.clear)continue;let g=s.wrap(x.s-4-n.s);g<200&&(a=Math.min(a,g<.8?0:Math.sqrt(12*g)))}n.dir=1}else a=n.throttle*n.vmax*n.dir;let l=Math.sqrt(28*Math.max(0,o-Pl));Math.abs(a)>l&&(a=Math.sign(a||r)*l),o<Pl*.9&&Math.sign(a)===r&&(a=0),n.blocked=o<Pl*2&&Math.abs(n.speed)<.5&&(n.auto||n.throttle>.05);let c=n.engine.kind==="steam"?4.5:6,h=a-n.speed,u=Math.abs(a)<Math.abs(n.speed)||Math.sign(a)!==Math.sign(n.speed)?12:c;n.speed+=Math.sign(h)*Math.min(Math.abs(h),u*t),n.working=Math.abs(a)>Math.abs(n.speed)+.5||Math.abs(a)>1&&Math.abs(n.speed)>1?Math.min(1,.35+Math.abs(h)/6):0,n.notch=Math.max(0,Math.min(1,Math.abs(a)/n.vmax+(h*Math.sign(n.speed||1)>.5?.3:0)));let d=n.speed*t;n.s=s.wrap(n.s+d),n.travel+=Math.abs(d),n.wheelDist+=d,n.place();for(let f of n.vehicles){for(let p of f.wheels)p.mesh.rotation.z=-n.wheelDist/(p.r*vn);if(f.rods.length){let p=f.wheels[0]?f.wheels[0].r:.7;for(let x of f.rods)x.update(-n.wheelDist/(p*vn))}}if(n.isSteam){let f=n.engine.sound.steam,p=Math.abs(n.wheelDist)/vn/(Math.PI*n.engine.dims.driver),x=Math.floor(p*f.cyl*2);x!==n.chuffCount&&(Math.abs(x-n.chuffCount)<4&&n.events.push("chuff"),n.chuffCount=x)}for(let f=0;f<n.bogies.length;f++){let p=Math.floor((n.wheelDist-n.bogies[f])/Jy);p!==n.bogieJoint[f]&&(Math.abs(n.speed)>.8&&n.events.push(f<2?"clackLoco":"clack"),n.bogieJoint[f]=p)}if(n.whistleCooldown-=t,n.auto&&n.whistleCooldown<0&&Math.abs(n.speed)>5)for(let[f,p,x]of this.layout.tunnelBounds){if(f!==s)continue;let g=s.wrap(p-n.s),m=s.wrap(x-n.s);Math.min(g,m)<30&&Math.min(g,m)>20&&(n.events.push("whistle"),n.whistleCooldown=12)}}}},jy=new he({color:16722458,emissive:16722458,emissiveIntensity:1.5}),Qy=new he({color:2817898,emissive:2817898,emissiveIntensity:1.5});var ho=(i,t,e)=>Math.max(t,Math.min(e,i)),Dl=class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.8,this.voices=new Map,this.samples={},this._v=new C,this._r=new C}async start(){if(this.ctx){this.ctx.state!=="running"&&await this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=10,n.ratio.value=4,this.master.connect(n).connect(e.destination),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(1.6,2.5),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.22,this.reverbSend.connect(this.reverb).connect(this.master),this.noise=this.makeNoise(3),this.brown=this.makeBrown(4),this.click=this.makeClick();let s=e.createBufferSource();s.buffer=e.createBuffer(1,1,22050),s.connect(e.destination),s.start(),e.state!=="running"&&await e.resume(),this.loadSamples();let r=e.createBufferSource();r.buffer=this.brown,r.loop=!0;let o=e.createGain();o.gain.value=.025;let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=300,r.connect(a).connect(o).connect(this.master),r.start()}async loadSamples(){try{let t=await fetch("sounds/manifest.json",{cache:"no-cache"});if(!t.ok)return;let e=await t.json();for(let n of e)try{let s=await(await fetch("sounds/"+n.file)).arrayBuffer();this.samples[n.id]={...n,buffer:await this.ctx.decodeAudioData(s)}}catch{}}catch{}}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(this.enabled?t:0,this.ctx.currentTime,.05)}setEnabled(t){this.enabled=t,this.setVolume(this.volume)}makeNoise(t){let e=this.ctx,n=e.createBuffer(1,e.sampleRate*t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;return n}makeBrown(t){let e=this.ctx,n=e.createBuffer(1,e.sampleRate*t,e.sampleRate),s=n.getChannelData(0),r=0;for(let o=0;o<s.length;o++)r=(r+.02*(Math.random()*2-1))/1.02,s[o]=r*3.5;return n}makeClick(){let t=this.ctx,e=Math.floor(t.sampleRate*.06),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++){let o=r/t.sampleRate;s[r]=(Math.random()*2-1)*Math.exp(-o*90)*.8+Math.sin(o*2*Math.PI*1900)*Math.exp(-o*60)*.5+Math.sin(o*2*Math.PI*3400)*Math.exp(-o*80)*.3}return n}impulse(t,e){let n=this.ctx,s=n.sampleRate*t,r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<s;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/s,e)}return r}voice(t){let e=this.voices.get(t.id);if(e)return e;let n=this.ctx;e={train:t},e.out=n.createGain(),e.out.gain.value=0,e.pan=n.createStereoPanner?n.createStereoPanner():null,e.pan?e.out.connect(e.pan).connect(this.master):e.out.connect(this.master),e.out.connect(this.reverbSend);let s=t.engine.sound;if(s.steam){e.hiss=n.createBufferSource(),e.hiss.buffer=this.noise,e.hiss.loop=!0;let r=n.createBiquadFilter();r.type="highpass",r.frequency.value=2500,e.hissGain=n.createGain(),e.hissGain.gain.value=0,e.hiss.connect(r).connect(e.hissGain).connect(e.out),e.hiss.start(0,Math.random()*2),e.pumpT=Math.random()*2,e.idleT=0}if(s.diesel||s.electric){let r=s.diesel||{kind:"electric",idle:50,full:100};e.osc1=n.createOscillator(),e.osc1.type="sawtooth",e.osc2=n.createOscillator(),e.osc2.type="square",e.lp=n.createBiquadFilter(),e.lp.type="lowpass",e.lp.frequency.value=300,e.lp.Q.value=3,e.engGain=n.createGain(),e.engGain.gain.value=0,e.trem=n.createGain(),e.trem.gain.value=1,e.lfo=n.createOscillator(),e.lfo.type="sine",e.lfoDepth=n.createGain(),e.lfoDepth.gain.value=r.kind==="alco"?.45:r.kind==="petrol"?.2:.12,e.lfo.connect(e.lfoDepth).connect(e.trem.gain),e.osc1.connect(e.lp);let o=n.createGain();o.gain.value=.5,e.osc2.connect(o).connect(e.lp),e.lp.connect(e.trem).connect(e.engGain).connect(e.out),e.turbo=n.createBufferSource(),e.turbo.buffer=this.noise,e.turbo.loop=!0,e.turboF=n.createBiquadFilter(),e.turboF.type="bandpass",e.turboF.Q.value=6,e.turboF.frequency.value=1200,e.turboGain=n.createGain(),e.turboGain.gain.value=0,e.turbo.connect(e.turboF).connect(e.turboGain).connect(e.out),r.kind==="electric"&&(e.osc1.type="sine",e.osc2.type="triangle",e.lp.frequency.value=2e3);for(let a of[e.osc1,e.osc2,e.lfo])a.start();e.turbo.start(0,Math.random()*2),e.d=r,e.rpm=0}return this.voices.set(t.id,e),e}dropVoice(t){let e=this.voices.get(t.id);e&&(e.out.gain.setTargetAtTime(0,this.ctx.currentTime,.05),setTimeout(()=>{for(let n of["hiss","osc1","osc2","lfo","turbo"])if(e[n])try{e[n].stop()}catch{}e.out.disconnect()},400),this.voices.delete(t.id))}spatial(t,e,n,s){let r=e.position.distanceTo(t),o=1/(1+Math.pow(r/140,1.6));n===s.id&&(o=Math.max(o,.55)),this._r.set(1,0,0).applyQuaternion(e.quaternion),this._v.copy(t).sub(e.position).normalize();let a=ho(this._v.dot(this._r)*.85,-.9,.9);return{g:ho(o,0,1),pan:a}}update(t,e,n,s){if(!this.ctx||this.ctx.state!=="running")return;let r=this.ctx.currentTime;for(let o of e){let a=this.voice(o),l=o.vehicles.find(u=>u.isLoco)||o.vehicles[0],c=this.spatial(l.group.position,n,s,o);a.out.gain.setTargetAtTime(c.g,r,.08),a.pan&&a.pan.pan.setTargetAtTime(c.pan,r,.08),a.level=c.g;let h=Math.abs(o.speed);if(a.hiss){let u=h<.5;a.hissGain.gain.setTargetAtTime(u?.035:.012,r,.3),u?(a.idleT+=t,a.pumpT-=t,a.pumpT<0&&(this.pump(a),a.pumpT=1.6+Math.random()*.8),a.idleT>20&&Math.random()<t/25&&this.blowOff(a)):a.idleT=0,o.working&&h>.3&&h<3&&Math.random()<t*6&&this.cocks(a)}if(a.osc1){let u=a.d,d=u.kind==="electric"?h/o.vmax:o.auto&&o.state==="dwell"?0:o.notch;if(a.rpm+=(d-a.rpm)*Math.min(1,t*(d>a.rpm?.6:.9)),u.kind==="electric"){let f=60+a.rpm*900;a.osc1.frequency.setTargetAtTime(f,r,.1),a.osc2.frequency.setTargetAtTime(f*1.5,r,.1),a.engGain.gain.setTargetAtTime(.03+a.rpm*.08,r,.1),a.turboF.frequency.setTargetAtTime(700,r,.2),a.turboGain.gain.setTargetAtTime(.08,r,.2),a.lfo.frequency.setTargetAtTime(3,r,.2)}else{let f=u.idle+(u.full-u.idle)*a.rpm;a.osc1.frequency.setTargetAtTime(f,r,.15),a.osc2.frequency.setTargetAtTime(f/2,r,.15),a.lp.frequency.setTargetAtTime(180+a.rpm*900,r,.15),a.lfo.frequency.setTargetAtTime(f/(u.kind==="alco"?2:4),r,.15),a.engGain.gain.setTargetAtTime(.16+a.rpm*.22,r,.15);let p=u.kind==="emdTurbo"||u.kind==="alco"?1:.3;a.turboF.frequency.setTargetAtTime(900+a.rpm*2800,r,.3),a.turboGain.gain.setTargetAtTime(p*(.02+a.rpm*a.rpm*.12),r,.3)}}for(let u of o.events)u==="chuff"?this.chuff(a,o):u==="clack"||u==="clackLoco"?this.clack(a,o,u==="clackLoco"):u==="whistle"?this.whistle(o,1.2):u==="depart"&&this.departSignal(o)}}chuff(t,e){if(t.level<.01)return;let n=this.ctx,s=n.currentTime,r=e.engine.sound.steam,o=Math.abs(e.speed),a=e.working||(o>1?.12:0);if(a<=.01&&o>3)return;let l=ho(.34-o*.009,.06,.34),c=(.25+a*.75)*r.bark*.9,h=this.samples["chuffs-tank"];if(h){let m=Math.floor(Math.random()*h.slots),y=n.createBufferSource();y.buffer=h.buffer,y.playbackRate.value=(r.rate??1)*(.96+Math.random()*.08);let b=n.createGain(),v=ho(l*1.1,.08,.3);if(b.gain.setValueAtTime(c*1.5,s),b.gain.setValueAtTime(c*1.5,s+v*.6),b.gain.exponentialRampToValueAtTime(1e-4,s+v/(r.rate??1)),y.connect(b).connect(t.out),y.start(s,m*h.slot,v/(r.rate??1)+.02),(r.rate??1)<.9){let S=n.createOscillator();S.frequency.setValueAtTime(80,s),S.frequency.exponentialRampToValueAtTime(40,s+.09);let T=n.createGain();T.gain.setValueAtTime(c*.45,s),T.gain.exponentialRampToValueAtTime(1e-4,s+.1),S.connect(T).connect(t.out),S.start(s),S.stop(s+.12)}e.lastChuff=performance.now();return}let u=n.createBufferSource();u.buffer=this.noise;let d=n.createBiquadFilter();d.type="bandpass",d.frequency.value=380+Math.random()*260+o*6,d.Q.value=.7;let f=n.createBiquadFilter();f.type="lowpass",f.frequency.value=2400;let p=n.createGain();p.gain.setValueAtTime(1e-4,s),p.gain.exponentialRampToValueAtTime(c,s+.008),p.gain.exponentialRampToValueAtTime(1e-4,s+l),u.connect(d).connect(f).connect(p).connect(t.out),u.start(s,Math.random()*2,l+.05);let x=n.createOscillator();x.frequency.setValueAtTime(90,s),x.frequency.exponentialRampToValueAtTime(45,s+.08);let g=n.createGain();g.gain.setValueAtTime(c*.5,s),g.gain.exponentialRampToValueAtTime(1e-4,s+.09),x.connect(g).connect(t.out),x.start(s),x.stop(s+.1),e.lastChuff=performance.now()}clack(t,e,n){if(t.level<.04)return;let s=this.ctx,r=s.currentTime,o=Math.abs(e.speed),a=s.createBufferSource();a.buffer=this.click,a.playbackRate.value=.85+Math.random()*.3;let l=s.createGain();l.gain.value=ho(.05+o*.006,0,.22)*(n?1.3:1),a.connect(l).connect(t.out),a.start(r)}pump(t){if(t.level<.03)return;let e=this.ctx,n=e.currentTime;for(let[s,r]of[[0,700],[.32,500]]){let o=e.createBufferSource();o.buffer=this.noise;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=r,a.Q.value=2;let l=e.createGain();l.gain.setValueAtTime(1e-4,n+s),l.gain.exponentialRampToValueAtTime(.12,n+s+.03),l.gain.exponentialRampToValueAtTime(1e-4,n+s+.2),o.connect(a).connect(l).connect(t.out),o.start(n+s,Math.random(),.25)}}blowOff(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noise;let r=e.createBiquadFilter();r.type="highpass",r.frequency.value=1800;let o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.4),o.gain.setValueAtTime(.22,n+3),o.gain.exponentialRampToValueAtTime(1e-4,n+4.2),s.connect(r).connect(o).connect(t.out),s.start(n,0,2.9),s.loop=!0,s.stop(n+4.3),t.train.blowOff=performance.now()}cocks(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noise;let r=e.createBiquadFilter();r.type="highpass",r.frequency.value=1200;let o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.18,n+.02),o.gain.exponentialRampToValueAtTime(1e-4,n+.5),s.connect(r).connect(o).connect(t.out),s.start(n,Math.random(),.55),t.train.cocksT=performance.now()}startHorn(t){if(!this.ctx)return;this.stopHorn(t);let e=this.voice(t),n=this.ctx,s=n.currentTime,r=t.engine.sound,o=[],a=n.createGain();a.gain.setValueAtTime(1e-4,s);let l=r.whistle||r.horn||{},c=l.sample?this.samples[l.sample]:null;if(r.whistle&&!c){let u=r.whistle,d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=u.f*6;for(let f of u.chord){let p=u.f*f,x=n.createOscillator();x.type="sine",x.frequency.setValueAtTime(p*.9,s),x.frequency.exponentialRampToValueAtTime(p,s+.12);let g=n.createGain();g.gain.value=.32/u.chord.length+.08,x.connect(g).connect(d);let m=n.createOscillator();m.type="sine",m.frequency.setValueAtTime(p*2*.9,s),m.frequency.exponentialRampToValueAtTime(p*2.003,s+.12);let y=n.createGain();y.gain.value=.05,m.connect(y).connect(d);let b=n.createBufferSource();b.buffer=this.noise,b.loop=!0;let v=n.createBiquadFilter();v.type="bandpass",v.frequency.value=p,v.Q.value=12;let S=n.createGain();S.gain.value=u.breath*1.6,b.connect(v).connect(S).connect(d);let T=n.createOscillator();T.frequency.value=5+Math.random();let _=n.createGain();_.gain.value=p*.004,T.connect(_).connect(x.frequency),o.push(x,m,b,T)}d.connect(a),a.gain.exponentialRampToValueAtTime(.5,s+.09)}else if(c){let u=n.createBufferSource();u.buffer=c.buffer,u.loop=!!c.loopStart,c.loopStart&&(u.loopStart=c.loopStart,u.loopEnd=c.loopEnd),u.playbackRate.value=l.rate??1,u.connect(a),o.push(u),a.gain.exponentialRampToValueAtTime(c.gain??.8,s+.04)}else if(r.horn){let u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=2200;for(let d of r.horn.notes){let f=n.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(d*.97,s),f.frequency.exponentialRampToValueAtTime(d,s+.08);let p=n.createGain();p.gain.value=.22/r.horn.notes.length+.05,f.connect(p).connect(u),o.push(f)}u.connect(a),a.gain.exponentialRampToValueAtTime(.38,s+.06)}let h=n.createGain();h.gain.value=1,a.connect(h).connect(e.out);for(let u of o)u.start(s);this.hornNodes=this.hornNodes||new Map,this.hornNodes.set(t.id,{g:a,nodes:o}),t.whistling=!0}stopHorn(t){if(!this.hornNodes)return;let e=this.hornNodes.get(t.id);if(!e)return;let n=this.ctx.currentTime;e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(Math.max(1e-4,e.g.gain.value),n),e.g.gain.exponentialRampToValueAtTime(1e-4,n+.22);for(let s of e.nodes)s.stop(n+.3);this.hornNodes.delete(t.id),t.whistling=!1}whistle(t,e){this.ctx&&(this.startHorn(t),setTimeout(()=>this.stopHorn(t),e*1e3))}departSignal(t){this.whistle(t,.35),setTimeout(()=>this.whistle(t,.5),600)}preview(t){let e={id:"preview-"+t.id,engine:t,vehicles:[],speed:0},n=this.voice(e);n.out.gain.value=.8,this.whistle(e,1.1),setTimeout(()=>this.dropVoice(e),2500)}};var Un=700,Nl=class{constructor(t){this.pos=new Float32Array(Un*3),this.vel=new Float32Array(Un*3),this.age=new Float32Array(Un).fill(1e9),this.life=new Float32Array(Un).fill(1),this.size=new Float32Array(Un),this.alpha=new Float32Array(Un),this.shade=new Float32Array(Un),this.grow=new Float32Array(Un),this.base=new Float32Array(Un),this.a0=new Float32Array(Un),this.next=0;let e=new Ie;e.setAttribute("position",new ze(this.pos,3)),e.setAttribute("size",new ze(this.size,1)),e.setAttribute("alpha",new ze(this.alpha,1)),e.setAttribute("shade",new ze(this.shade,1));let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new Ze(n);this.material=new Ln({uniforms:{map:{value:o},scale:{value:600}},vertexShader:`
        attribute float size; attribute float alpha; attribute float shade;
        varying float vA; varying float vS; uniform float scale;
        void main(){ vA=alpha; vS=shade; vec4 mv=modelViewMatrix*vec4(position,1.0);
          gl_PointSize = size*scale/max(1.0,-mv.z); gl_Position=projectionMatrix*mv; }`,fragmentShader:`
        uniform sampler2D map; varying float vA; varying float vS;
        void main(){ vec4 t=texture2D(map, gl_PointCoord); gl_FragColor=vec4(vec3(vS), t.a*vA); }`,transparent:!0,depthWrite:!1}),this.points=new Er(e,this.material),this.points.frustumCulled=!1,t.add(this.points)}setScale(t){this.material.uniforms.scale.value=t*.9}puff(t,e="coal",n=1,s=0,r=0){let o=this.next;this.next=(this.next+1)%Un,this.pos[o*3]=t.x+(Math.random()-.5)*.4,this.pos[o*3+1]=t.y,this.pos[o*3+2]=t.z+(Math.random()-.5)*.4;let a=e==="diesel"?4:9+n*9;this.vel[o*3]=s*.3+(Math.random()-.5)*2,this.vel[o*3+1]=a*(.7+Math.random()*.5),this.vel[o*3+2]=r*.3+(Math.random()-.5)*2,this.age[o]=0,this.life[o]=e==="steamWhite"?1.6:e==="diesel"?2:3.2+Math.random()*1.5,this.base[o]=e==="diesel"?1:1.4,this.grow[o]=e==="diesel"?2.5:5.5,this.a0[o]=(e==="diesel"?.25:.55)*Math.min(1,.4+n),this.shade[o]=e==="steamWhite"?.95:e==="diesel"?.18:.55+Math.random()*.2}update(t){for(let n=0;n<Un;n++){let s=this.age[n]+=t,r=this.life[n];if(s>r){this.alpha[n]=0,this.size[n]=0;continue}let o=s/r,a=Math.exp(-t*1.6);this.vel[n*3]*=a,this.vel[n*3+1]=this.vel[n*3+1]*a+1.2*t,this.vel[n*3+2]*=a,this.vel[n*3]+=1.5*t,this.pos[n*3]+=this.vel[n*3]*t,this.pos[n*3+1]+=this.vel[n*3+1]*t,this.pos[n*3+2]+=this.vel[n*3+2]*t,this.size[n]=this.base[n]+this.grow[n]*Math.sqrt(o),this.alpha[n]=this.a0[n]*(1-o)*Math.min(1,s*8)}let e=this.points.geometry.attributes;e.position.needsUpdate=e.size.needsUpdate=e.alpha.needsUpdate=e.shade.needsUpdate=!0}};var Nh=(i,t)=>({outer:new _i("outer",i,{label:"Main line (outer)",colour:"#e0b040"}),inner:new _i("inner",sf(i,9).reverse(),{label:"Main line (inner)",colour:"#6fb3e0"}),branch:new _i("branch",t,{label:"Branch line",colour:"#9ccc65"})}),Lf=[[0,66],[60,66],[110,66],[170,52],[200,0],[180,-62],[120,-90],[60,-90],[0,-90],[-60,-72],[-90,-20],[-72,38],[-35,62]],nr={nsw:{id:"nsw",state:"NSW",title:"Southern Tablelands",blurb:"Goulburn, the Roundhouse, merino country and the Big Merino.",emoji:"\u{1F411}",plaque:"NSW",card:`Allan's Railway
NSW \xB7 Southern Tablelands`,station:"GOULBURN",halt:"ROUNDHOUSE SIDING",loops:()=>({outer:new _i("outer",Zs(0,0,320,182,125),{label:"Main line (outer)",colour:"#e0b040"}),inner:new _i("inner",Zs(0,0,311,173,116).reverse(),{label:"Main line (inner)",colour:"#6fb3e0"}),branch:new _i("branch",Zs(55,-12,150,78,62),{label:"Branch line",colour:"#9ccc65"})}),ground:{base:"#878849",patches:["110,125,62","150,140,85","96,110,55","160,150,98","125,115,70"],n1:["#a39a5a","#6f7a3c","#9c8c50","#5e6b34","#b3a66a"],n2:["#4d5a2a","#c2b47a","#776a3e"]},hill:{x:-150,z:-195,rx:120,rz:48,h:24,hue:.15,sat:.32},water:{x:60,z:-90,rx:34,rz:14,colour:4087130,bridge:"truss"},trees:{count:140,greens:[6122300,7305800,5201462,8226384,6713418],trunk:13616564,height:14,spread:1},houses:!0,backscene:{ridges:["#9fb0c2","#8f9d86","#7d8a5a"],trees:["#4f5c37","#5d6b3c","#46522f","#66704a"],ground:["#9a9358","#8b8a4e"]},trains:[{id:"x10-1076",type:"heritage",loop:"branch"},{id:"c38-3801",type:"express",loop:"outer"},{id:"c44-4488",type:"goods",loop:"outer"},{id:"ad60-6029",type:"coal",loop:"inner"}]},vic:{id:"vic",state:"VIC",title:"Melbourne to the Dandenongs",blurb:"Princes Bridge station (long gone), the city towers, fern gullies and a timber trestle.",emoji:"\u{1F33F}",plaque:"VIC",card:`Allan's Railway
VIC \xB7 Princes Bridge to the hills`,station:"PRINCES BRIDGE",halt:"MENZIES CREEK",loops:()=>Nh(Ks([[-120,182],[0,182],[120,182],[240,176],[318,110],[330,0],[302,-118],[232,-178],[125,-192],[40,-152],[-40,-152],[-125,-192],[-232,-178],[-308,-112],[-326,0],[-302,110],[-232,176]]),Ks(Lf)),ground:{base:"#6f8445",patches:["90,120,55","120,140,70","70,95,45","135,145,80","100,110,60"],n1:["#7d9a4c","#5e7a38","#8a9a5a","#4e6a30","#9aaa6a"],n2:["#3d5a22","#a8b47a","#5a6a3a"]},hill:{x:-175,z:-196,rx:115,rz:46,h:26,hue:.22,sat:.35},water:{x:60,z:-90,rx:30,rz:10,colour:3821640,bridge:"trestle"},trees:{count:150,greens:[4284474,5008190,3822898,5665866],trunk:14209216,height:24,spread:.7},houses:!0,backscene:{ridges:["#7f95ad","#5f7a6a","#4a6444"],trees:["#2f4a2a","#3a5532","#2a4024","#45603a"],ground:["#76874a","#6f8445"]},trains:[{id:"vr-s300",type:"spirit",loop:"outer"},{id:"vr-r707",type:"vrExpress",loop:"inner"},{id:"vr-na6a",type:"heritage",loop:"branch"}]},sa:{id:"sa",state:"SA",title:"The Old Ghan",blurb:"Farina in the outback, red dirt, the Flinders Ranges, a windmill and camels.",emoji:"\u{1F42A}",plaque:"SA",card:`Allan's Railway
SA \xB7 The Old Ghan`,station:"FARINA",halt:"QUORN",loops:()=>Nh(Ks([[-120,182],[0,182],[120,182],[250,178],[328,120],[334,10],[312,-92],[250,-170],[120,-196],[0,-186],[-120,-196],[-250,-166],[-320,-80],[-334,40],[-300,140],[-222,180]]),Zs(55,-12,150,78,62)),ground:{base:"#b06a3e",patches:["190,110,60","160,90,50","200,130,80","150,80,45","175,120,75"],n1:["#c27a48","#9a5a32","#d08a58","#8a4a2a","#b88a5a"],n2:["#7a3a1a","#d8a070","#9a6a40"]},hill:{x:40,z:-205,rx:175,rz:44,h:30,hue:.03,sat:.55},stationWall:13215610,water:{x:60,z:-90,rx:36,rz:12,colour:12622442,bridge:"trestle",dry:!0},trees:{count:45,greens:[8029272,9079390,6976584],trunk:11575440,height:9,spread:1.2},houses:!1,backscene:{ridges:["#b8928a","#a5705a","#94583e"],trees:["#6a6a48","#7a7650","#5a5a3a","#807a58"],ground:["#bb7a4a","#b06a3e"]},trains:[{id:"cr-nm25",type:"goods",loop:"outer"},{id:"sar-520",type:"sarExpress",loop:"inner"}]},tas:{id:"tas",state:"TAS",title:"Hobart and the West Coast",blurb:"Old Hobart station, the bare Queenstown hills, rainforest and the King River.",emoji:"\u26F0\uFE0F",plaque:"TAS",card:`Allan's Railway
TAS \xB7 Hobart & the West Coast`,station:"HOBART",halt:"DUBBIL BARRIL",loops:()=>Nh(Ks([[-120,182],[0,182],[120,182],[232,172],[302,122],[296,52],[258,0],[298,-62],[318,-132],[258,-186],[150,-192],[60,-158],[-40,-186],[-150,-196],[-262,-170],[-322,-100],[-300,-20],[-252,40],[-308,112],[-246,176]]),Ks(Lf)),ground:{base:"#5d703e",patches:["70,95,50","110,115,70","60,80,45","130,120,80","90,100,55"],n1:["#6a7e44","#4e6232","#8a8a5a","#3e5228","#7a7a4a"],n2:["#2f4220","#9a9a6a","#4a5a32"]},hill:{x:-60,z:-205,rx:140,rz:46,h:30,hue:.02,sat:.22,bare:!0},stationWall:13153418,water:{x:60,z:-90,rx:40,rz:13,colour:3097664,bridge:"truss"},trees:{count:230,greens:[3099180,3822898,2506794,4282426,3361328],trunk:6969928,height:16,spread:.9},houses:!0,backscene:{ridges:["#6a7a86","#4a5a50","#3a4a3a"],trees:["#22361f","#2a4026","#1e301c","#33482c"],ground:["#5f7240","#5d703e"]},trains:[{id:"tgr-x1",type:"goods",loop:"outer"},{id:"tgr-x3",type:"tasMail",loop:"inner"}]}},Uh="allans-railway-layout";function Df(){let i="nsw";try{i=localStorage.getItem(Uh)||"nsw"}catch{}return nr[i]||nr.nsw}var Nf=i=>i.id==="nsw"?"allans-railway-v2":"allans-railway-v2:"+i.id;var Zt=(i,t=document)=>t.querySelector(i),qt=(i,t={},...e)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e.flat())s!=null&&n.append(s.nodeType?s:document.createTextNode(s));return n},tv=i=>i==null?"":"$"+i.toLocaleString("en-AU",{minimumFractionDigits:2,maximumFractionDigits:2}),Fh=i=>"#"+i.toString(16).padStart(6,"0"),Ul=class{constructor(t){this.app=t,this.thumbs={},this.build(),this.refresh()}build(){let t=this.app;Zt("#start").addEventListener("click",async()=>{Zt("#splash").classList.add("gone");try{await t.audio.start(),t.audio.setEnabled(t.audio.enabled)}catch{}t.helpSeen||setTimeout(()=>this.showHelp(),900)}),Zt("#version").textContent="v1.5",t.resumed&&(Zt("#start").innerHTML="\u25B6&nbsp; Carry on",document.querySelector("#splash .sub").textContent="Welcome back. Your trains are just where you left them.");let e=[["layout","\u{1F5FA}\uFE0F","Whole layout"],["follow","\u{1F3A5}","Follow train"],["trackside","\u{1F4F7}","Trackside"],["cab","\u{1F682}","Driver's view"]],n=Zt("#views");for(let[p,x,g]of e)n.append(qt("button",{class:"view-btn","data-view":p,onclick:()=>t.setView(p)},qt("span",{class:"ico"},x),qt("span",{},g)));Zt("#btn-help").addEventListener("click",()=>this.showHelp());let s=t.theme;Zt("#splash-layout").textContent=`Layout: ${s.state} \xB7 ${s.title}`;let r=Zt("#layout-cards");for(let p of Object.values(nr))r.append(qt("button",{class:"layout-card"+(p.id===s.id?" here":""),onclick:()=>p.id===s.id?this.hide("#layouts"):t.switchLayout(p.id)},qt("span",{class:"lc-emoji"},p.emoji),qt("span",{class:"lc-state"},p.state),qt("span",{class:"lc-title"},p.title),qt("span",{},p.blurb),qt("span",{class:"lc-here"},"\u2713 You are here")));Zt("#btn-layouts").addEventListener("click",()=>this.show("#layouts")),Zt("#layouts-close").addEventListener("click",()=>this.hide("#layouts")),Zt("#splash-layouts").addEventListener("click",p=>{p.stopPropagation(),this.show("#layouts")}),Zt("#btn-sound").addEventListener("click",()=>{t.audio.setEnabled(!t.audio.enabled),t.audio.enabled&&t.audio.start(),t.save(),this.refresh()}),Zt("#btn-auto-all").addEventListener("click",()=>{for(let p of t.railway.trains)p.auto=!0;t.save(),this.refresh(),this.toast("All trains are now driving themselves")});let o=Zt("#lever"),a=Zt("#lever-knob"),l=p=>{let x=o.getBoundingClientRect(),g=(p.touches?p.touches[0].clientY:p.clientY)-x.top,m=Math.max(0,Math.min(1,1-(g-22)/(x.height-44))),y=t.selected;y&&(y.auto&&(y.auto=!1,y.dir=1),y.throttle=m<.04?0:m,this.refresh())},c=!1;o.addEventListener("pointerdown",p=>{c=!0,o.setPointerCapture(p.pointerId),l(p)}),o.addEventListener("pointermove",p=>c&&l(p)),o.addEventListener("pointerup",()=>{c=!1,t.save()}),o.addEventListener("pointercancel",()=>c=!1),this.knob=a,Zt("#btn-stop").addEventListener("click",()=>{let p=t.selected;p&&(p.auto=!1,p.throttle=0,t.save(),this.refresh())}),Zt("#btn-fwd").addEventListener("click",()=>this.setDir(1)),Zt("#btn-rev").addEventListener("click",()=>this.setDir(-1)),Zt("#btn-me").addEventListener("click",()=>{let p=t.selected;p&&(p.auto=!1,p.throttle=Math.min(1,Math.abs(p.speed)/p.vmax),p.dir=p.speed<0?-1:1,t.save(),this.refresh())}),Zt("#btn-auto").addEventListener("click",()=>{let p=t.selected;p&&(p.auto=!0,p.state="run",p.travel=200,t.save(),this.refresh())});let h=Zt("#btn-whistle"),u=p=>{p.preventDefault(),t.selected&&(t.audio.start(),t.audio.startHorn(t.selected),h.classList.add("down"))},d=()=>{t.selected&&(t.audio.stopHorn(t.selected),h.classList.remove("down"))};h.addEventListener("pointerdown",u),h.addEventListener("pointerup",d),h.addEventListener("pointerleave",d),h.addEventListener("pointercancel",d),h.addEventListener("contextmenu",p=>p.preventDefault()),Zt("#btn-info").addEventListener("click",()=>t.selected&&this.showEngine(t.selected.engine,!1)),Zt("#btn-remove").addEventListener("click",()=>{let p=t.selected;p&&this.confirm(`Take ${p.engine.number} off the layout?`,"Yes, take it off",()=>{t.removeTrain(p),this.refresh()})}),Zt("#panel-close").addEventListener("click",()=>{Zt("#panel").classList.toggle("collapsed")}),Zt("#shed-close").addEventListener("click",()=>this.hide("#shed")),Zt("#detail-close").addEventListener("click",()=>this.hide("#detail")),Zt("#help-close").addEventListener("click",()=>{this.hide("#help"),t.helpSeen=!0,t.save()}),Zt("#btn-reset").addEventListener("click",()=>this.confirm("Put the layout back to how it started?","Yes, start fresh",()=>{t.resetLayout(),this.hide("#help")}));let f=Zt("#volume");f.value=String(Math.round(t.audio.volume*100)),f.addEventListener("input",()=>{t.audio.setVolume(Number(f.value)/100),t.save()})}setDir(t){let e=this.app.selected;e&&(e.auto&&(e.auto=!1,e.throttle=0),e.dir!==t&&Math.abs(e.speed)>.5?(this.toast("Stopping first, then changing direction"),e.pendingDir=t,e.throttleBefore=e.throttle,e.throttle=0):e.dir=t,this.app.save(),this.refresh())}show(t){Zt(t).classList.add("open")}hide(t){Zt(t).classList.remove("open")}toast(t){let e=Zt("#toast");e.textContent=t,e.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>e.classList.remove("show"),2600)}confirm(t,e,n){let s=Zt("#confirm");Zt("#confirm-msg").textContent=t;let r=Zt("#confirm-yes");r.textContent=e,r.onclick=()=>{this.hide("#confirm"),n()},Zt("#confirm-no").onclick=()=>this.hide("#confirm"),this.show("#confirm")}flash(t){this.toast(`${t.engine.number} selected`)}showHelp(){this.show("#help")}refresh(){let t=this.app,e=Zt("#strip");e.innerHTML="";let n=t.railway.trains.length>=9;e.append(qt("button",{class:"train-card add",onclick:()=>n?this.toast("The layout is full. Take a train off first."):this.openShed()},qt("span",{class:"plus"},"+"),qt("span",{class:"tc-text"},qt("b",{},"Add a train"),qt("small",{},"Visit the engine shed"))));for(let o of t.railway.trains){let a=o.engine,l=qt("button",{class:"train-card"+(t.selected===o?" sel":""),onclick:()=>t.select(o)},qt("span",{class:"swatch",style:`background:${Fh(a.colours.body)}`},qt("span",{class:"swatch-stripe",style:`background:${Fh(a.colours.stripe??a.colours.lining??a.colours.body)}`})),qt("span",{class:"tc-text"},qt("b",{},a.number),qt("small",{},a.nickname||a.name),qt("small",{class:"status","data-id":o.id},"")));e.append(l)}for(let o of document.querySelectorAll(".view-btn"))o.classList.toggle("on",o.dataset.view===t.view);Zt("#btn-sound").textContent=t.audio.enabled?"\u{1F50A}":"\u{1F507}";let s=t.selected;if(Zt("#panel").classList.toggle("empty",!s),!s)return;let r=s.engine;Zt("#p-number").textContent=r.number,Zt("#p-name").textContent=r.name,Zt("#p-swatch").style.background=Fh(r.colours.body),Zt("#btn-whistle").textContent=r.kind==="steam"?"Whistle":"Horn",Zt("#btn-me").classList.toggle("on",!s.auto),Zt("#btn-auto").classList.toggle("on",s.auto),Zt("#btn-fwd").classList.toggle("on",!s.auto&&s.dir>0),Zt("#btn-rev").classList.toggle("on",!s.auto&&s.dir<0),Zt("#panel").classList.toggle("is-auto",s.auto)}tick(t){let e=this.app,n=e.selected;for(let s of e.railway.trains)s.pendingDir&&Math.abs(s.speed)<.3&&(s.dir=s.pendingDir,s.throttle=s.throttleBefore||.3,s.pendingDir=0,s===n&&this.refresh());if(this._t=(this._t||0)+t,this._t<.2){n&&this.updateKnob(n);return}this._t=0;for(let s of document.querySelectorAll(".status")){let r=e.railway.trains.find(o=>String(o.id)===s.dataset.id);r&&(s.textContent=Uf(r))}n&&(Zt("#p-speed").textContent=Math.round(n.kmh),Zt("#p-status").textContent=Uf(n),this.updateKnob(n))}updateKnob(t){let n=Zt("#lever").clientHeight,s=t.auto?Math.abs(t.speed)/t.vmax:t.throttle;this.knob.style.transform=`translateY(${(1-s)*(n-44)}px)`,Zt("#lever-fill").style.height=`${s*100}%`}renderThumbs(){if(this.thumbsDone)return;this.thumbsDone=!0;let t=360,e=200,n=new Ws({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.setSize(t,e),n.setPixelRatio(1),n.toneMapping=Qi;let s=new di;s.add(new Ki(16777215,6710869,1.3));let r=new Di(16777215,2.2);r.position.set(30,50,60),s.add(r);let o=new en(30,t/e,1,1e3);for(let a of rs){let l=El(a),c=new ge,h=0;for(let f of l)f.group.position.x=-h-f.length/2,h+=f.length+.25,c.add(f.group);c.position.x=h/2;let u=new Rt(new oe(h+10,.4,4),new he({color:6971736}));u.position.y=-.2,c.add(u),s.add(c);let d=Math.max(h,18);o.position.set(d*.5,d*.33,d*1.3),o.lookAt(0,2.2,0),n.render(s,o),this.thumbs[a.id]=n.domElement.toDataURL("image/png"),s.remove(c),c.traverse(f=>f.geometry&&f.geometry.dispose())}n.dispose(),n.forceContextLoss()}openShed(){this.renderThumbs();let t=Zt("#shed-grid");t.innerHTML="";let e=this.app.theme.id,n=r=>(r.state||"nsw")===e,s=[[`${this.app.theme.state} engines \u2013 this layout`,rs.filter(n)],["Steam engines from other states",rs.filter(r=>!n(r)&&r.kind==="steam")],["Diesel and electric from other states",rs.filter(r=>!n(r)&&r.kind!=="steam")]];for(let[r,o]of s){t.append(qt("h3",{class:"shed-h"},r));for(let a of o){let l=this.app.railway.trains.some(c=>c.engine.id===a.id);t.append(qt("button",{class:"engine-card"+(a.featured?" featured":""),onclick:()=>this.showEngine(a,!0)},qt("img",{src:this.thumbs[a.id],alt:a.name}),qt("div",{class:"ec-num"},a.number),qt("div",{class:"ec-name"},a.name),qt("div",{class:"ec-meta"},`${a.wheels} \xB7 ${a.built}`),qt("div",{class:"ec-tag"},a.rarity),l?qt("div",{class:"ec-on"},"On the layout"):null))}}this.show("#shed")}showEngine(t,e){this.renderThumbs();let n=this.app,s=Zt("#detail-body");s.innerHTML="";let r=t.defaultTrain,a=ev(t).map(c=>qt("button",{class:"choice"+(c===r?" on":""),onclick:h=>{r=c;for(let u of s.querySelectorAll(".choice"))u.classList.remove("on");h.currentTarget.classList.add("on")}},vl[c].label)),l=t.model;s.append(qt("img",{class:"detail-img",src:this.thumbs[t.id],alt:t.name}),qt("div",{class:"detail-head"},qt("span",{class:"d-num"},t.number),qt("span",{class:"d-name"},t.name)),t.nickname?qt("div",{class:"d-nick"},"\u201C"+t.nickname+"\u201D"):null,qt("p",{class:"d-story"},t.story),qt("table",{class:"d-facts"},qt("tr",{},qt("th",{},"Wheels"),qt("td",{},t.wheels)),qt("tr",{},qt("th",{},"Built"),qt("td",{},`${t.built}, ${t.builder}`)),qt("tr",{},qt("th",{},"Top speed"),qt("td",{},`${t.maxKmh} km/h`)),qt("tr",{},qt("th",{},"Model"),qt("td",{},`${l.maker}${l.scale!=="-"?" ("+l.scale+" scale)":""}`)),l.price?qt("tr",{},qt("th",{},"Price"),qt("td",{},`${tv(l.price)} \u2013 ${l.note}`)):qt("tr",{},qt("th",{},"Note"),qt("td",{},l.note))),qt("button",{class:"big-btn ghost",onclick:()=>{n.audio.start(),n.audio.preview(t)}},t.kind==="steam"?"\u{1F50A} Hear the whistle":"\u{1F50A} Hear the horn")),e&&s.append(qt("div",{class:"d-label"},"Which train should it pull?"),qt("div",{class:"choices"},a),qt("button",{class:"big-btn go",onclick:()=>{let c=n.addTrain(t.id,r);if(!c){this.toast("No room on the tracks. Take a train off first.");return}this.hide("#detail"),this.hide("#shed"),n.setView("follow"),this.toast(`${t.number} is on the ${c.loop.label.toLowerCase()}`)}},"\u2705  Put it on the layout")),this.show("#detail")}};function ev(i){if(i.type==="xpt")return["xpt"];if(i.type==="railmotor")return["solo"];let t=["express","mail","goods","coal","heritage","solo"];return i.kind!=="steam"&&t.splice(4,0,"container"),[i.defaultTrain,...t.filter(n=>n!==i.defaultTrain)].slice(0,6)}function Uf(i){let t=Math.abs(i.speed);return i.blocked?"Waiting \u2013 train ahead":i.auto&&i.state==="dwell"?"At the station":t<.3?i.auto?"Waiting at signal":"Stopped":`${Math.round(Dh(t))} km/h${i.speed<0?" backwards":""}`}var nv="1.5",Oh=class{constructor(){let t=document.getElementById("scene");this.renderer=new Ws({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ji,this.renderer.toneMapping=Qi,this.renderer.toneMappingExposure=1.05,this.scene=new di;let e=new Vs(this.renderer);this.scene.environment=e.fromScene(new yl,.04).texture,this.scene.environmentIntensity=.32,e.dispose(),this.scene.background=new Wt(2828838),this.scene.fog=new vr(2828838,1400,2600),this.camera=new en(42,1,1,5e3),this.controls=new _l(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=18,this.controls.maxDistance=1100,this.controls.maxPolarAngle=Math.PI*.47,this.controls.rotateSpeed=.6,this.controls.zoomSpeed=.9,this.controls.screenSpacePanning=!1,this.addLights(),this.theme=Df(),this.SAVE_KEY=Nf(this.theme),this.layout=Pf(this.scene,this.theme),this.railway=new Ll(this.layout),this.scene.add(this.railway.group),this.smoke=new Nl(this.scene),this.audio=new Dl,this.view="layout",this.selected=null,this.camAnim=null,this.trackside=null,this.load(),this.ui=new Ul(this),this.setOverview(!0),this.applyRestore(),this.saveT=0;let n=()=>this.save();window.addEventListener("pagehide",n),document.addEventListener("visibilitychange",()=>document.hidden&&n()),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),200)),document.addEventListener("visibilitychange",()=>{!document.hidden&&this.audio.ctx&&this.audio.ctx.resume()}),this.setupPicking(t),this.clock=new Yr,this.fpsT=0,this.fpsN=0,this.perfChecked=!1,this.renderer.setAnimationLoop(()=>this.frame())}addLights(){let t=new Ki(16774886,5062704,.6);this.scene.add(t);let e=new Di(16773336,2.3);e.position.set(-380,700,320),e.castShadow=!0,e.shadow.mapSize.set(2048,2048);let n=e.shadow.camera;n.left=-430,n.right=430,n.top=300,n.bottom=-300,n.near=100,n.far=1600,e.shadow.bias=-6e-4,e.shadow.radius=2.5,e.shadow.normalBias=.6,this.scene.add(e),this.sun=e;let s=new Di(14674175,.45);s.position.set(500,300,-200),this.scene.add(s)}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.smoke.setScale(e*this.renderer.getPixelRatio())}addTrain(t,e,n){let s=ao(t),r=this.railway.add(s,e||s.defaultTrain,n);return r&&(this.select(r),this.save()),r}removeTrain(t){this.audio.stopHorn(t),this.audio.dropVoice(t),this.railway.remove(t),this.selected===t&&this.select(this.railway.trains[0]||null),this.save()}select(t){this.selected=t,(this.view==="follow"||this.view==="cab"||this.view==="trackside")&&this.setView(this.view),this.ui&&this.ui.refresh()}save(){try{let t={v:nv,trains:this.railway.trains.map(e=>({id:e.engine.id,type:e.typeKey,loop:e.loop.name,auto:e.auto,s:Math.round(e.s*10)/10,speed:Math.round(e.speed*10)/10,throttle:e.throttle,dir:e.dir,state:e.state,dwell:e.dwell})),selected:this.selected?this.railway.trains.indexOf(this.selected):0,view:this.view,cam:[this.camera.position.toArray().map(e=>Math.round(e)),this.controls.target.toArray().map(e=>Math.round(e))],savedAt:Date.now(),volume:this.audio.volume,sound:this.audio.enabled,helpSeen:this.helpSeen};localStorage.setItem(this.SAVE_KEY,JSON.stringify(t))}catch{}}load(){let t=null;try{t=JSON.parse(localStorage.getItem(this.SAVE_KEY)||"null")}catch{}let e=t&&t.trains&&t.trains.length?t.trains:this.theme.trains;for(let n of e){let s=ao(n.id);if(!s)continue;let r=this.railway.add(s,n.type||s.defaultTrain,n.loop);r&&(n.auto===!1&&(r.auto=!1),typeof n.s=="number"&&(r.s=r.loop.wrap(n.s),r.speed=n.speed||0,r.throttle=n.throttle||0,r.dir=n.dir||1,r.state=n.state||"run",r.dwell=n.dwell||0,r.place()))}this.resumed=!!(t&&t.trains&&t.trains.length),this.restore=t&&t.trains&&t.trains.length?{selected:t.selected,view:t.view,cam:t.cam}:null,t&&(this.audio.volume=t.volume??.8,this.audio.enabled=t.sound??!0,this.helpSeen=!!t.helpSeen),this.selected=this.railway.trains.find(n=>n.engine.id==="x10-1076")||this.railway.trains[0]||null,this.restore&&this.railway.trains[this.restore.selected]&&(this.selected=this.railway.trains[this.restore.selected])}applyRestore(){let t=this.restore;t&&(t.view==="layout"&&t.cam?(this.camera.position.fromArray(t.cam[0]),this.controls.target.fromArray(t.cam[1]),this.controls.update()):t.view&&t.view!=="layout"&&this.setView(t.view),this.restore=null)}switchLayout(t){if(!(!nr[t]||t===this.theme.id)){this.save();try{localStorage.setItem(Uh,t)}catch{}location.reload()}}resetLayout(){for(let t of[...this.railway.trains])this.removeTrain(t);for(let t of this.theme.trains)this.railway.add(ao(t.id),t.type,t.loop);this.select(this.railway.trains[0]),this.save()}setOverview(t){this.view="layout",this.controls.enabled=!0;let e=window.innerWidth<window.innerHeight;this.flyTo(e?new C(0,820,760):new C(0,430,560),new C(0,0,e?60:10),t)}setView(t){this.view=t;let e=t==="cab"?62:42;if(this.camera.fov!==e&&(this.camera.fov=e,this.camera.near=t==="cab"?.4:1,this.camera.updateProjectionMatrix()),t==="cab"&&(this.cabSnap=!0,this.cabDir=0,this.camAnim=null),this.controls.enabled=t==="layout"||t==="follow",t==="layout")return this.setOverview();if(this.selected){if(t==="follow"){let n=this.locoPos(this.selected),s=new C(60,45,75);this.flyTo(n.clone().add(s),n)}t==="trackside"&&(this.trackside=null),this.ui&&this.ui.refresh()}}flyTo(t,e,n){if(n){this.camera.position.copy(t),this.controls.target.copy(e),this.controls.update();return}this.camAnim={p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:t,t1:e,k:0}}locoPos(t,e=new C){let n=t.vehicles.find(s=>s.isLoco)||t.vehicles[0];return e.copy(n.group.position)}updateCamera(t){if(this.camAnim){let n=this.camAnim;n.k=Math.min(1,n.k+t/1.1);let s=n.k<.5?2*n.k*n.k:1-Math.pow(-2*n.k+2,2)/2;this.view==="follow"&&this.selected&&(n.t1=this.locoPos(this.selected)),this.camera.position.lerpVectors(n.p0,n.p1,s),this.controls.target.lerpVectors(n.t0,n.t1,s),n.k>=1&&(this.camAnim=null)}let e=this.selected;if(this.view==="follow"&&e&&!this.camAnim){let s=this.locoPos(e).clone().sub(this.controls.target);this.controls.target.add(s),this.camera.position.add(s)}if(this.view==="cab"&&e){let n=e.loop;Math.abs(e.speed)>.3&&(this.cabDir=e.speed<0?-1:1);let s=this.cabDir||1,r=new C,o=new C,a,l,c;if(s>0){let p=e.vehicles.find(x=>x.isLoco&&x.cabEye)||e.vehicles[0];a=e.s-p.offset-p.length/2+(p.cabEye?p.cabEye.x*vn:p.length*.3),l=2.15*vn,c=4.3*vn}else a=e.s-e.length-1.5,l=0,c=4.6*vn;n.pos(a,r),n.tangent(a,o);let h=new C(r.x-o.z*l,c,r.z+o.x*l),u=n.pos(a+s*70);u.y=window.innerWidth<window.innerHeight?-9:0,this.camera.position.copy(h);let d=new $t().lookAt(h,u,new C(0,1,0)),f=new Ae().setFromRotationMatrix(d);this.cabSnap?this.camera.quaternion.copy(f):this.camera.quaternion.slerp(f,Math.min(1,t*5)),this.cabSnap=!1,this.camAnim=null}if(this.view==="trackside"&&e){let n=e.loop,s=this.locoPos(e),r=e.speed<-.1?-1:1,o=!this.trackside;if(this.trackside&&(n.wrap((this.trackside.s-e.s)*r)>n.length/2&&this.trackside.pos.distanceTo(s)>110&&(this.trackside.passed+=t),o=this.trackside.passed>1.5||this.trackside.pos.distanceTo(s)>320),o){let c=n.wrap(e.s+r*140),h=n.pos(c),u=n.tangent(c),d=Math.random()<.5?1:-1;this.trackside={s:c,pos:new C(h.x-u.z*16*d,5.5,h.z+u.x*16*d),passed:0},this.camera.position.copy(this.trackside.pos)}let a=s.clone();a.y=3;let l=new $t().lookAt(this.camera.position,a,new C(0,1,0));this.camera.quaternion.slerp(new Ae().setFromRotationMatrix(l),o?1:Math.min(1,t*4))}this.controls.enabled&&this.controls.update()}setupPicking(t){let e=new qr,n=null;t.addEventListener("pointerdown",s=>n={x:s.clientX,y:s.clientY,t:performance.now()}),t.addEventListener("pointerup",s=>{if(!n||Math.hypot(s.clientX-n.x,s.clientY-n.y)>8||performance.now()-n.t>450)return;let o=new ft(s.clientX/window.innerWidth*2-1,-(s.clientY/window.innerHeight)*2+1);e.setFromCamera(o,this.camera);let a=null;for(let l of this.railway.trains){let c=e.intersectObject(l.group,!0)[0];c&&(!a||c.distance<a.d)&&(a={t:l,d:c.distance})}a&&(this.select(a.t),this.ui.flash(a.t))})}frame(){let t=Math.min(.05,this.clock.getDelta());for(let e of this.layout.animate)e(t);this.saveT+=t,this.saveT>5&&(this.saveT=0,this.save()),this.railway.update(t);for(let e of this.railway.trains){let n=e.engine.kind==="steam";for(let s of e.vehicles)for(let r of s.chimneys){let o=r.clone();if(s.inner.localToWorld(o),n){if(e.events.includes("chuff")?this.smoke.puff(o,"coal",e.working||.2,e.speed*Math.cos(s.group.rotation.y),-e.speed*Math.sin(s.group.rotation.y)):Math.random()<t*1.2&&this.smoke.puff(o,"coal",.05),e.cocksT&&performance.now()-e.cocksT<300&&Math.random()<.5){let a=o.clone();a.y=1.2,this.smoke.puff(a,"steamWhite",.2)}}else e.engine.kind==="diesel"&&e.notch>.2&&Math.random()<t*10*e.notch&&this.smoke.puff(o,"diesel",e.notch)}if(n&&e.whistling&&Math.random()<.6){let s=e.vehicles.find(r=>r.chimneys.length);if(s){let r=s.chimneys[0].clone();r.x-=1.2,s.inner.localToWorld(r),this.smoke.puff(r,"steamWhite",.3)}}}if(this.smoke.update(t),this.updateCamera(t),this.audio.update(t,this.railway.trains,this.camera,this.view==="cab"||this.view==="follow"?this.selected?.id:null),this.renderer.render(this.scene,this.camera),this.ui.tick(t),this.fpsT+=t,this.fpsN++,!this.perfChecked&&this.fpsT>4){let e=this.fpsN/this.fpsT;this.perfChecked=!0,e<40&&this.pixelRatio>1.2&&(this.pixelRatio=1.2,this.renderer.setPixelRatio(1.2),this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.resize())}}};window.addEventListener("DOMContentLoaded",()=>{try{window.app=new Oh}catch(i){document.getElementById("fatal").style.display="flex",document.getElementById("fatal-msg").textContent=String(i&&i.message?i.message:i),console.error(i)}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
