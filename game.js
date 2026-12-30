var Gc=0,tl=1,Hc=2;var ks=1,Wc=2,hs=3,Li=0,Ce=1,Pe=2,Nn=0,us=1,Dn=2,el=3,il=4,cn=5;var Ni=100,qc=101,Xc=102,Yc=103,fa=104,zs=200,Mi=201,pa=202,Kc=203,Vs=204,Gs=205,Zc=206,Jc=207,$c=208,jc=209,Qc=210,th=211,eh=212,ih=213,nh=214,Or=0,Br=1,kr=2,es=3,zr=4,Vr=5,Gr=6,Hr=7,nl=0,sh=1,rh=2,Di=0,sl=1,rl=2,al=3,ol=4,ll=5,cl=6,hl=7;var ul=300,Ki=301,hn=302,Hs=303,Ws=304,is=1e3,Ai=1001,Wr=1002,ae=1003,ma=1004;var dl=1005;var Me=1006,ah=1007;var Zi=1008;var Je=1009,fl=1010,pl=1011,un=1012,ga=1013,ii=1014,$e=1015,ke=1016,va=1017,xa=1018,Fn=1020,ml=35902,qs=35899,gl=1021,Xs=1022,Te=1023,Ri=1026,Fi=1027,Un=1028,_a=1029,dn=1030,ya=1031;var ds=1033,Ys=33776,Ks=33777,Zs=33778,Js=33779,Ma=35840,ba=35841,Sa=35842,wa=35843,Ta=36196,Aa=37492,Ea=37496,Ra=37488,Ca=37489,$s=37490,Pa=37491,Ia=37808,La=37809,Na=37810,Da=37811,Fa=37812,Ua=37813,Oa=37814,Ba=37815,ka=37816,za=37817,Va=37818,Ga=37819,Ha=37820,Wa=37821,qa=36492,Xa=36494,Ya=36495,Ka=36283,Za=36284,js=36285,Ja=36286;var ws=2300,qr=2301,Fr=2302,Yo=2303,Ko=2400,Zo=2401,Jo=2402;var oh=3200;var vl=0,lh=1,Ji="",Ze="srgb",An="srgb-linear",Ts="linear",ne="srgb";var Ur=7680;var ch=519,hh=512,uh=513,dh=514,xl=515,fh=516,ph=517,_l=518,yl=519,mh=35044;var qe="300 es",li=2e3,As=2001;function Au(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eu.Float16Array=Float16Array);function Ru(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Es(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gh(){let n=Es("canvas");return n.style.display="block",n}var gc={},ns=null;function Ml(...n){let t="THREE."+n.shift();ns?ns("log",t,...n):console.log(t,...n)}function vh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Lt(...n){n=vh(n);let t="THREE."+n.shift();if(ns)ns("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function It(...n){n=vh(n);let t="THREE."+n.shift();if(ns)ns("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ei(...n){let t=n.join(" ");t in gc||(gc[t]=!0,Lt(...n))}function xh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _h={[Or]:Or,[kr]:Gr,[zr]:zr,[es]:Vr,[Br]:Br,[Gr]:kr,[Hr]:Hr,[Vr]:es},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,Xr=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Xt(n,t,e){return Math.max(t,Math.min(e,n))}function Cu(n,t){return(n%t+t)%t}function To(n,t,e){return(1-e)*n+e*t}function $a(n){return Math.pow(2,Math.floor(Math.log2(n)))}function bl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Iu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var El=class El{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};El.prototype.isVector2=!0;var kt=El,Re=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],g=r[a+1],v=r[a+2],x=r[a+3];if(d!==x||o!==u||c!==g||h!==v){let p=o*u+c*g+h*v+d*x;p<0&&(u=-u,g=-g,v=-v,x=-x,p=-p);let m=1-l;if(p<.9995){let T=Math.acos(p),R=Math.sin(T);m=Math.sin(m*T)/R,l=Math.sin(l*T)/R,o=o*m+u*l,c=c*m+g*l,h=h*m+v*l,d=d*m+x*l}else{o=o*m+u*l,c=c*m+g*l,h=h*m+v*l,d=d*m+x*l;let T=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=T,c*=T,h*=T,d*=T}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],g=r[a+2],v=r[a+3];return t[e]=l*v+h*d+o*g-c*u,t[e+1]=o*v+h*u+c*d-l*g,t[e+2]=c*v+h*g+l*u-o*d,t[e+3]=h*v-l*d-o*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),d=l(r/2),u=o(i/2),g=o(s/2),v=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*g*v,this._y=c*g*d-u*h*v,this._z=c*h*v+u*g*d,this._w=c*h*d-u*g*v;break;case"YXZ":this._x=u*h*d+c*g*v,this._y=c*g*d-u*h*v,this._z=c*h*v-u*g*d,this._w=c*h*d+u*g*v;break;case"ZXY":this._x=u*h*d-c*g*v,this._y=c*g*d+u*h*v,this._z=c*h*v+u*g*d,this._w=c*h*d-u*g*v;break;case"ZYX":this._x=u*h*d-c*g*v,this._y=c*g*d+u*h*v,this._z=c*h*v-u*g*d,this._w=c*h*d+u*g*v;break;case"YZX":this._x=u*h*d+c*g*v,this._y=c*g*d+u*h*v,this._z=c*h*v-u*g*d,this._w=c*h*d-u*g*v;break;case"XZY":this._x=u*h*d-c*g*v,this._y=c*g*d-u*h*v,this._z=c*h*v+u*g*d,this._w=c*h*d+u*g*v;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=i+l+d;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>l&&i>d){let g=2*Math.sqrt(1+i-l-d);this._w=(h-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>d){let g=2*Math.sqrt(1+l-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+h)/g}else{let g=2*Math.sqrt(1+d-i-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rl=class Rl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),d=2*(r*i-a*e);return this.x=e+o*c+a*d-l*h,this.y=i+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rl.prototype.isVector3=!0;var B=Rl,Ao=new B,vc=new Re,Cl=class Cl{constructor(t,e,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],d=i[7],u=i[2],g=i[5],v=i[8],x=s[0],p=s[3],m=s[6],T=s[1],R=s[4],b=s[7],_=s[2],y=s[5],f=s[8];return r[0]=a*x+l*T+o*_,r[3]=a*p+l*R+o*y,r[6]=a*m+l*b+o*f,r[1]=c*x+h*T+d*_,r[4]=c*p+h*R+d*y,r[7]=c*m+h*b+d*f,r[2]=u*x+g*T+v*_,r[5]=u*p+g*R+v*y,r[8]=u*m+g*b+v*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,g=c*r-a*o,v=e*d+i*u+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(l*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=g*x,t[7]=(i*o-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cl.prototype.isMatrix3=!0;var Nt=Cl,Eo=new Nt,xc=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let n={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[An]:{primaries:t,whitePoint:i,transfer:Ts,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),n}var Zt=Lu();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vn,Yr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vn===void 0&&(Vn=Es("canvas")),Vn.width=t.width,Vn.height=t.height;let s=Vn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Es("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Du=0,Co=new B,We=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=Me,a=Zi,l=Te,o=Je,c=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Qs(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=ul;We.DEFAULT_ANISOTROPY=1;var Pl=class Pl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],g=o[5],v=o[9],x=o[2],p=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(v+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(g+1)/2,_=(m+1)/2,y=(h+u)/4,f=(d+x)/4,w=(v+p)/4;return R>b&&R>_?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=y/i,r=f/i):b>_?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=y/s,r=w/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=f/r,s=w/r),this.set(i,s,r,e),this}let T=Math.sqrt((p-v)*(p-v)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(p-v)/T,this.y=(d-x)/T,this.z=(u-h)/T,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pl.prototype.isVector4=!0;var ee=Pl,Kr=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},me=class extends Kr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},En=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zr=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var da=class da{constructor(t,e,i,s,r,a,l,o,c,h,d,u,g,v,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,d,u,g,v,x,p)}set(t,e,i,s,r,a,l,o,c,h,d,u,g,v,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=g,m[7]=v,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new da().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gn.setFromMatrixColumn(t,0).length(),r=1/Gn.setFromMatrixColumn(t,1).length(),a=1/Gn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*d,v=l*h,x=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=g+v*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=v+g*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,g=o*d,v=c*h,x=c*d;e[0]=u+x*l,e[4]=v*l-g,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=g*l-v,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,g=o*d,v=c*h,x=c*d;e[0]=u-x*l,e[4]=-a*d,e[8]=v+g*l,e[1]=g+v*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,g=a*d,v=l*h,x=l*d;e[0]=o*h,e[4]=v*c-g,e[8]=u*c+x,e[1]=o*d,e[5]=x*c+u,e[9]=g*c-v,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,g=a*c,v=l*o,x=l*c;e[0]=o*h,e[4]=x-u*d,e[8]=v*d+g,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=g*d+v,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*o,g=a*c,v=l*o,x=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=g*d-v,e[2]=v*d-g,e[6]=l*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Uu)}lookAt(t,e,i){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ji.crossVectors(i,Qe),ji.lengthSq()===0&&(Math.abs(i.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ji.crossVectors(i,Qe)),ji.normalize(),lr.crossVectors(Qe,ji),s[0]=ji.x,s[4]=lr.x,s[8]=Qe.x,s[1]=ji.y,s[5]=lr.y,s[9]=Qe.y,s[2]=ji.z,s[6]=lr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],d=i[5],u=i[9],g=i[13],v=i[2],x=i[6],p=i[10],m=i[14],T=i[3],R=i[7],b=i[11],_=i[15],y=s[0],f=s[4],w=s[8],L=s[12],E=s[1],A=s[5],P=s[9],I=s[13],F=s[2],k=s[6],H=s[10],O=s[14],j=s[3],q=s[7],Q=s[11],xt=s[15];return r[0]=a*y+l*E+o*F+c*j,r[4]=a*f+l*A+o*k+c*q,r[8]=a*w+l*P+o*H+c*Q,r[12]=a*L+l*I+o*O+c*xt,r[1]=h*y+d*E+u*F+g*j,r[5]=h*f+d*A+u*k+g*q,r[9]=h*w+d*P+u*H+g*Q,r[13]=h*L+d*I+u*O+g*xt,r[2]=v*y+x*E+p*F+m*j,r[6]=v*f+x*A+p*k+m*q,r[10]=v*w+x*P+p*H+m*Q,r[14]=v*L+x*I+p*O+m*xt,r[3]=T*y+R*E+b*F+_*j,r[7]=T*f+R*A+b*k+_*q,r[11]=T*w+R*P+b*H+_*Q,r[15]=T*L+R*I+b*O+_*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],g=t[14],v=t[3],x=t[7],p=t[11],m=t[15],T=o*g-c*u,R=l*g-c*d,b=l*u-o*d,_=a*g-c*h,y=a*u-o*h,f=a*d-l*h;return e*(x*T-p*R+m*b)-i*(v*T-p*_+m*y)+s*(v*R-x*_+m*f)-r*(v*b-x*y+p*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],g=t[11],v=t[12],x=t[13],p=t[14],m=t[15],T=e*l-i*a,R=e*o-s*a,b=e*c-r*a,_=i*o-s*l,y=i*c-r*l,f=s*c-r*o,w=h*x-d*v,L=h*p-u*v,E=h*m-g*v,A=d*p-u*x,P=d*m-g*x,I=u*m-g*p,F=T*I-R*P+b*A+_*E-y*L+f*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(l*I-o*P+c*A)*k,t[1]=(s*P-i*I-r*A)*k,t[2]=(x*f-p*y+m*_)*k,t[3]=(u*y-d*f-g*_)*k,t[4]=(o*E-a*I-c*L)*k,t[5]=(e*I-s*E+r*L)*k,t[6]=(p*b-v*f-m*R)*k,t[7]=(h*f-u*b+g*R)*k,t[8]=(a*P-l*E+c*w)*k,t[9]=(i*E-e*P-r*w)*k,t[10]=(v*y-x*b+m*T)*k,t[11]=(d*b-h*y-g*T)*k,t[12]=(l*L-a*A-o*w)*k,t[13]=(e*A-i*L+s*w)*k,t[14]=(x*R-v*_-p*T)*k,t[15]=(h*_-d*R+u*T)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,g=r*h,v=r*d,x=a*h,p=a*d,m=l*d,T=o*c,R=o*h,b=o*d,_=i.x,y=i.y,f=i.z;return s[0]=(1-(x+m))*_,s[1]=(g+b)*_,s[2]=(v-R)*_,s[3]=0,s[4]=(g-b)*y,s[5]=(1-(u+m))*y,s[6]=(p+T)*y,s[7]=0,s[8]=(v+R)*f,s[9]=(p-T)*f,s[10]=(1-(u+x))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gn.set(s[0],s[1],s[2]).length(),l=Gn.set(s[4],s[5],s[6]).length(),o=Gn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/l,d=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,e.setFromRotationMatrix(fi),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=li,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),g=(i+s)/(i-s),v,x;if(o)v=r/(a-r),x=a*r/(a-r);else if(l===li)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===As)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=li,o=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),g=-(i+s)/(i-s),v,x;if(o)v=1/(a-r),x=a/(a-r);else if(l===li)v=-2/(a-r),x=-(a+r)/(a-r);else if(l===As)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};da.prototype.isMatrix4=!0;var Ot=da,Gn=new B,fi=new Ot,Fu=new B(0,0,0),Uu=new B(1,1,1),ji=new B,lr=new B,Qe=new B,yc=new Ot,Mc=new Re,Fe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,bc=new B,Hn=new Re,ki=new Ot,cr=new B,ys=new B,Bu=new B,ku=new Re,Sc=new B(1,0,0),wc=new B(0,1,0),Tc=new B(0,0,1),Ac={type:"added"},zu={type:"removed"},Wn={type:"childadded",child:null},Po={type:"childremoved",child:null},Io=!0,Lo=!0,_i=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Fe,i=new Re,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hn.setFromAxisAngle(t,e),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(t,e){return Hn.setFromAxisAngle(t,e),this.quaternion.premultiply(Hn),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(wc,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(wc,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?cr.copy(t):cr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ys,cr,this.up):ki.lookAt(cr,ys,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Hn.setFromRotationMatrix(ki),this.quaternion.premultiply(Hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),g=a(t.animations),v=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=t}};_i.DEFAULT_UP=new B(0,1,0);var xi=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,v=.005;c.inputState.pinching&&u>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function No(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=Cu(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let i=yh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Zt.workingToColorSpace(He.copy(this),t),Math.round(Xt(He.r*255,0,255))*65536+Math.round(Xt(He.g*255,0,255))*256+Math.round(Xt(He.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(He.copy(this),e);let i=He.r,s=He.g,r=He.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ze){Zt.workingToColorSpace(He.copy(this),t);let e=He.r,i=He.g,s=He.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Mn),pi.s===0&&(pi.h=Mn.h),Mn.s===0&&(Mn.h=pi.h);let i=To(pi.h,Mn.h,e),s=To(pi.s,Mn.s,e),r=To(pi.l,Mn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new jt;jt.NAMES=yh;var Xi=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new B,zi=new B,Do=new B,Vi=new B,qn=new B,Xn=new B,Ec=new B,Fo=new B,Uo=new B,Oo=new B,Bo=new ee,ko=new ee,zo=new ee,Cs=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mi.subVectors(s,e),zi.subVectors(i,e),Do.subVectors(t,e);let a=mi.dot(mi),l=mi.dot(zi),o=mi.dot(Do),c=zi.dot(zi),h=zi.dot(Do),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,g=(c*o-l*h)*u,v=(a*h-l*o)*u;return r.set(1-g-v,v,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,Vi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Vi.x),o.addScaledVector(a,Vi.y),o.addScaledVector(l,Vi.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Bo.setScalar(0),ko.setScalar(0),zo.setScalar(0),Bo.fromBufferAttribute(t,e),ko.fromBufferAttribute(t,i),zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(ko,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),zi.subVectors(t,e),mi.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),mi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;qn.subVectors(s,i),Xn.subVectors(r,i),Fo.subVectors(t,i);let o=qn.dot(Fo),c=Xn.dot(Fo);if(o<=0&&c<=0)return e.copy(i);Uo.subVectors(t,s);let h=qn.dot(Uo),d=Xn.dot(Uo);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(qn,a);Oo.subVectors(t,r);let g=qn.dot(Oo),v=Xn.dot(Oo);if(v>=0&&g<=v)return e.copy(r);let x=g*c-o*v;if(x<=0&&c>=0&&v<=0)return l=c/(c-v),e.copy(i).addScaledVector(Xn,l);let p=h*v-g*d;if(p<=0&&d-h>=0&&g-v>=0)return Ec.subVectors(r,s),l=(d-h)/(d-h+(g-v)),e.copy(s).addScaledVector(Ec,l);let m=1/(p+x+u);return a=x*m,l=u*m,e.copy(i).addScaledVector(qn,a).addScaledVector(Xn,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ms),ur.subVectors(this.max,Ms),Yn.subVectors(t.a,Ms),Kn.subVectors(t.b,Ms),Zn.subVectors(t.c,Ms),!Vo(Gu,Yn,Kn,Zn,ur)))return!1;Qi.subVectors(Kn,Yn),tn.subVectors(Zn,Kn),bn.subVectors(Yn,Zn);let e=[0,-Qi.z,Qi.y,0,-tn.z,tn.y,0,-bn.z,bn.y,Qi.z,0,-Qi.x,tn.z,0,-tn.x,bn.z,0,-bn.x,-Qi.y,Qi.x,0,-tn.y,tn.x,0,-bn.y,bn.x,0];return Vo(e,Yn,Kn,Zn,ur)?(dr.crossVectors(Qi,tn),e=[dr.x,dr.y,dr.z],Vo(e,Yn,Kn,Zn,ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new B,new B,new B,new B,new B,new B,new B,new B],gi=new B,hr=new nn,Yn=new B,Kn=new B,Zn=new B,Qi=new B,tn=new B,bn=new B,Ms=new B,ur=new B,dr=new B,Sn=new B,Gu=[1,0,0,0,1,0,0,0,1];function Vo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Sn.fromArray(n,r);let l=s.x*Math.abs(Sn.x)+s.y*Math.abs(Sn.y)+s.z*Math.abs(Sn.z),o=t.dot(Sn),c=e.dot(Sn),h=i.dot(Sn);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var we=new B,fr=new kt,Hu=0,$t=class extends Ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mh,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var Ps=class extends $t{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Is=class extends $t{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends $t{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wu=new nn,bs=new B,Go=new B,Rn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(bs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Go)),this.expandByPoint(bs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qu=0,oi=new Ot,Ho=new _i,Jn=new B,ti=new nn,Ss=new nn,wi=new B,pr=new B,mr=new B,ye=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Au(t)?Is:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,ti.min),mr.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ss.setFromBufferAttribute(l),this.morphTargetsRelative?(pr.addVectors(ti.min,Ss.min),mr.addVectors(ti.max,Ss.max),ti.expandByPoint(pr),ti.expandByPoint(mr)):(ti.expandByPoint(Ss.min),ti.expandByPoint(Ss.max))}ti.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)wi.fromBufferAttribute(l,c),o&&(Jn.fromBufferAttribute(t,c),wi.add(Jn)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)l[L]=new B,o[L]=new B;let h=new B,d=new B,u=new B,g=new kt,v=new kt,x=new kt,p=new B,m=new B;function T(L,E,A){c[L]=c[E]=c[A]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,A),g.fromBufferAttribute(r,L),v.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),d.sub(h),u.sub(h),v.sub(g),x.sub(g);let P=1/(v.x*x.y-x.x*v.y);isFinite(P)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(P),m.copy(u).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(P),l[L].add(p),l[E].add(p),l[A].add(p),o[L].add(m),o[E].add(m),o[A].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let L=0,E=R.length;L<E;++L){let A=R[L],P=A.start,I=A.count;for(let F=P,k=Math.min(t.count,P+I);F<k;F+=3)T(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new B,_=new B,y=new B,f=new B;function w(L){y.fromBufferAttribute(s,L),f.copy(y);let E=l[L];b.copy(E),b.sub(y.multiplyScalar(y.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),_.crossVectors(f,E);let P=_.dot(o[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,P)}for(let L=0,E=i.count;L<E;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,l=new B,o=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,g=t.count;u<g;u+=3){let v=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(i,v),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),l.add(h),o.add(h),c.add(h),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),g=0,v=0;for(let x=0,p=o.length;x<p;x++){l.isInterleavedBufferAttribute?g=o[x]*l.data.stride+l.offset:g=o[x]*h;for(let m=0;m<h;m++)u[v++]=c[g++]}return new $t(u,h,d)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],g=t(u,i);o.push(g)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=new B,Xu=new B,Yu=new Nt,vi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Wo.subVectors(i,e).cross(Xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ku=0,sn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=us,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vs,this.blendDst=Gs,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new B,qo=new B,gr=new B,vr=new B,Ls=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qo.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),vr.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gr),l=vr.dot(this.direction),o=-vr.dot(gr),c=vr.lengthSq(),h=Math.abs(1-a*a),d,u,g,v;if(h>0)if(d=a*o-l,u=a*l-o,v=r*h,d>=0)if(u>=-v)if(u<=v){let x=1/h;d*=x,u*=x,g=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),g=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),g=-d*d+u*(u+2*o)+c;else u<=-v?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),g=-d*d+u*(u+2*o)+c):u<=v?(d=0,u=Math.min(Math.max(-r,-o),r),g=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),g=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),g=-d*d+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qo).addScaledVector(gr,u),g}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,g=t.z-a.z,v=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,T=i.y-a.y,R=i.z-a.z,b=Math.abs(o),_=Math.abs(c),y=Math.abs(h),f,w,L,E,A,P,I,F,k,H,O,j;if(b>=_&&b>=y?(L=o,P=d,k=v,j=m,o>=0?(f=c,w=h,E=u,A=g,I=x,F=p,H=T,O=R):(f=h,w=c,E=g,A=u,I=p,F=x,H=R,O=T)):_>=y?(L=c,P=u,k=x,j=T,c>=0?(f=h,w=o,E=g,A=d,I=p,F=v,H=R,O=m):(f=o,w=h,E=d,A=g,I=v,F=p,H=m,O=R)):(L=h,P=g,k=p,j=R,h>=0?(f=o,w=c,E=d,A=u,I=v,F=x,H=m,O=T):(f=c,w=o,E=u,A=d,I=x,F=v,H=T,O=m)),L===0)return null;let q=f/L,Q=w/L,xt=1/L,_t=E-q*P,qt=A-Q*P,J=I-q*k,mt=F-Q*k,Mt=H-q*j,Et=O-Q*j,gt=Mt*mt-Et*J,Bt=_t*Et-qt*Mt,be=J*qt-mt*_t;if(s){if(gt<0||Bt<0||be<0)return null}else if((gt<0||Bt<0||be<0)&&(gt>0||Bt>0||be>0))return null;let Rt=gt+Bt+be;if(Rt===0)return null;let se=xt*(gt*P+Bt*k+be*j);return(Rt>0?se<0:se>0)?null:this.at(se/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rc=new Ot,wn=new Ls,xr=new Rn,Cc=new B,_r=new B,yr=new B,Mr=new B,Pc=new B,Ic=new B,Lc=new B,br=new kt,Sr=new kt,wr=new kt,Xo=new ee,Tr=new ee,Nc=new B,Ar=new B,oe=class extends _i{constructor(t=new ye,e=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Tr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(Xo.fromBufferAttribute(a[c],e),l?Tr.addScaledVector(Xo,d):Tr.addScaledVector(Xo.sub(i),d))}i.add(Tr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(r),wn.copy(t.ray).recast(t.near),!(xr.containsPoint(wn.origin)===!1&&(wn.intersectSphere(xr,Cc)===null||wn.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),wn.copy(t.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let p=u[v],m=a[p.materialIndex],T=Math.max(p.start,g.start),R=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let b=T,_=R;b<_;b+=3){let y=l.getX(b),f=l.getX(b+1),w=l.getX(b+2);s=Er(this,m,t,i,c,h,d,y,f,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let p=v,m=x;p<m;p+=3){let T=l.getX(p),R=l.getX(p+1),b=l.getX(p+2);s=Er(this,a,t,i,c,h,d,T,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let p=u[v],m=a[p.materialIndex],T=Math.max(p.start,g.start),R=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let b=T,_=R;b<_;b+=3){let y=b,f=b+1,w=b+2;s=Er(this,m,t,i,c,h,d,y,f,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let p=v,m=x;p<m;p+=3){let T=p,R=p+1,b=p+2;s=Er(this,a,t,i,c,h,d,T,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Zu(n,t,e,i,s,r,a,l){let o;if(t.side===Ce?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===Li,l),o===null)return null;Ar.copy(l),Ar.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:n}}function Er(n,t,e,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,_r),n.getVertexAttribute("position",o,yr),n.getVertexAttribute("position",c,Mr);let h=Zu(n,t,e,i,_r,yr,Mr,Nc);if(h){let d=new B;Cs.getBarycoord(Nc,_r,yr,Mr,d),s&&(n.getVertexAttribute("uv",l,br),n.getVertexAttribute("uv",o,Sr),n.getVertexAttribute("uv",c,wr),h.uv=new kt().addScaledVector(br,d.x).addScaledVector(Sr,d.y).addScaledVector(wr,d.z)),r&&(n.getVertexAttribute("uv1",l,br),n.getVertexAttribute("uv1",o,Sr),n.getVertexAttribute("uv1",c,wr),h.uv1=new kt().addScaledVector(br,d.x).addScaledVector(Sr,d.y).addScaledVector(wr,d.z)),a&&(n.getVertexAttribute("normal",l,Pc),n.getVertexAttribute("normal",o,Ic),n.getVertexAttribute("normal",c,Lc),h.normal=new B().addScaledVector(Pc,d.x).addScaledVector(Ic,d.y).addScaledVector(Lc,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new B,materialIndex:0};Cs.getNormal(_r,yr,Mr,u.normal),h.face=u,h.barycoord=d}return h}var Cn=class extends We{constructor(t=null,e=1,i=1,s,r,a,l,o,c=ae,h=ae,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class extends $t{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Tn=new Rn,Ju=new kt(.5,.5),Rr=new B,Pn=class{constructor(t=new vi,e=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],g=r[7],v=r[8],x=r[9],p=r[10],m=r[11],T=r[12],R=r[13],b=r[14],_=r[15];if(s[0].setComponents(c-a,g-h,m-v,_-T).normalize(),s[1].setComponents(c+a,g+h,m+v,_+T).normalize(),s[2].setComponents(c+l,g+d,m+x,_+R).normalize(),s[3].setComponents(c-l,g-d,m-x,_-R).normalize(),i)s[4].setComponents(o,u,p,b).normalize(),s[5].setComponents(c-o,g-u,m-p,_-b).normalize();else if(s[4].setComponents(c-o,g-u,m-p,_-b).normalize(),e===li)s[5].setComponents(c+o,g+u,m+p,_+b).normalize();else if(e===As)s[5].setComponents(o,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){Tn.center.set(0,0,0);let e=Ju.distanceTo(t.center);return Tn.radius=.7071067811865476+e,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dc=new Ot,$r=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pn),i[s].setFromProjectionMatrix(Dc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var jr=class extends sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fc=new Ot,$o=new Ls,Cr=new Rn,Pr=new B,as=class extends _i{constructor(t=new ye,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;Fc.copy(s).invert(),$o.copy(t.ray).applyMatrix4(Fc);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=u,x=g;v<x;v++){let p=c.getX(v);Pr.fromBufferAttribute(d,p),Uc(Pr,p,o,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=u,x=g;v<x;v++)Pr.fromBufferAttribute(d,v),Uc(Pr,v,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Uc(n,t,e,i,s,r,a){let l=$o.distanceSqToPoint(n);if(l<e){let o=new B;$o.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ns=class extends We{constructor(t=[],e=Ki,i,s,r,a,l,o,c,h){super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yi=class extends We{constructor(t,e,i=ii,s,r,a,l=ae,o=ae,c,h=Ri,d=1){if(h!==Ri&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ds=class extends yi{constructor(t,e=ii,i=Ki,s,r,a=ae,l=ae,o,c=Ri){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,g=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2));function v(x,p,m,T,R,b,_,y,f,w,L){let E=b/f,A=_/w,P=b/2,I=_/2,F=y/2,k=f+1,H=w+1,O=0,j=0,q=new B;for(let Q=0;Q<H;Q++){let xt=Q*A-I;for(let _t=0;_t<k;_t++){let qt=_t*E-P;q[x]=qt*T,q[p]=xt*R,q[m]=F,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[m]=y>0?1:-1,h.push(q.x,q.y,q.z),d.push(_t/f),d.push(1-Q/w),O+=1}}for(let Q=0;Q<w;Q++)for(let xt=0;xt<f;xt++){let _t=u+xt+k*Q,qt=u+xt+k*(Q+1),J=u+(xt+1)+k*(Q+1),mt=u+(xt+1)+k*Q;o.push(_t,qt,mt),o.push(qt,J,mt),j+=6}l.addGroup(g,j,L),g+=j,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ls=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],g=[],v=0,x=[],p=i/2,m=0;T(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(g,2));function T(){let b=new B,_=new B,y=0,f=(e-t)/i;for(let w=0;w<=r;w++){let L=[],E=w/r,A=E*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,F=I*o+l,k=Math.sin(F),H=Math.cos(F);_.x=A*k,_.y=-E*i+p,_.z=A*H,d.push(_.x,_.y,_.z),b.set(k,f,H).normalize(),u.push(b.x,b.y,b.z),g.push(I,1-E),L.push(v++)}x.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let E=x[L][w],A=x[L+1][w],P=x[L+1][w+1],I=x[L][w+1];(t>0||L!==0)&&(h.push(E,A,I),y+=3),(e>0||L!==r-1)&&(h.push(A,P,I),y+=3)}c.addGroup(m,y,0),m+=y}function R(b){let _=v,y=new kt,f=new B,w=0,L=b===!0?t:e,E=b===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,p*E,0),u.push(0,E,0),g.push(.5,.5),v++;let A=v;for(let P=0;P<=s;P++){let F=P/s*o+l,k=Math.cos(F),H=Math.sin(F);f.x=L*H,f.y=p*E,f.z=L*k,d.push(f.x,f.y,f.z),u.push(0,E,0),y.x=k*.5+.5,y.y=H*.5*E+.5,g.push(y.x,y.y),v++}for(let P=0;P<s;P++){let I=_+P,F=A+P;b===!0?h.push(F,F+1,I):h.push(F+1,F,I),w+=3}c.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pi=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,g=[],v=[],x=[],p=[];for(let m=0;m<h;m++){let T=m*u-a;for(let R=0;R<c;R++){let b=R*d-r;v.push(b,-T,0),x.push(0,0,1),p.push(R/l),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let T=0;T<l;T++){let R=T+c*m,b=T+c*(m+1),_=T+1+c*(m+1),y=T+1+c*m;g.push(R,b,y),g.push(b,_,y)}this.setIndex(g),this.setAttribute("position",new ve(v,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var In=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new B,u=new B,g=[],v=[],x=[],p=[];for(let m=0;m<=i;m++){let T=[],R=m/i,b=a+R*l,_=t*Math.cos(b),y=Math.sqrt(t*t-_*_),f=0;m===0&&a===0?f=.5/e:m===i&&o===Math.PI&&(f=-.5/e);for(let w=0;w<=e;w++){let L=w/e,E=s+L*r;d.x=-y*Math.cos(E),d.y=_,d.z=y*Math.sin(E),v.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(L+f,1-R),T.push(c++)}h.push(T)}for(let m=0;m<i;m++)for(let T=0;T<e;T++){let R=h[m][T+1],b=h[m][T],_=h[m+1][T],y=h[m+1][T+1];(m!==0||a>0)&&g.push(R,b,y),(m!==i-1||o<Math.PI)&&g.push(b,_,y)}this.setIndex(g),this.setAttribute("position",new ve(v,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function On(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Oc(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=On(n[e]);for(let s in i)t[s]=i[s]}return t}function Oc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $u(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Mh={clone:On,merge:Xe},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=On(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Be=class extends Ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qr=class extends sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $n(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ir(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends rn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ko,endingEnd:Ko}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Zo:r=t,l=2*e-i;break;case Jo:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Zo:a=t,o=2*i-e;break;case Jo:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,g=this._weightNext,v=(i-e)/(s-e),x=v*v,p=x*v,m=-u*p+2*u*x-u*v,T=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*v+1,R=(-1-g)*p+(1.5+g)*x+.5*v,b=g*p-g*x;for(let _=0;_!==l;++_)r[_]=m*a[h+_]+T*a[c+_]+R*a[o+_]+b*a[d+_];return r}},ia=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},na=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sa=class extends rn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(i-e)/(s-e),x=1-v;for(let p=0;p!==l;++p)r[p]=a[c+p]*x+a[o+p]*v;return r}let u=l*2,g=t-1;for(let v=0;v!==l;++v){let x=a[c+v],p=a[o+v],m=g*u+v*2,T=d[m],R=d[m+1],b=t*u+v*2,_=h[b],y=h[b+1],f=ed(i,e,T,_,s);r[v]=bh(f,x,R,y,p)}return r}};function bh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function td(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ed(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=bh(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=td(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$n(e,this.TimeBufferType),this.values=$n(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$n(t.times,Array),values:$n(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ir(t.settings)&&(i.settings={inTangents:$n(t.settings.inTangents,Array),outTangents:$n(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case qr:e=this.InterpolantFactoryMethodLinear;break;case Fr:e=this.InterpolantFactoryMethodSmooth;break;case Yo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Fr;case this.InterpolantFactoryMethodBezier:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ir(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ir(this.settings)&&(kc(this.settings.inTangents,t),kc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){It("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){It("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Ru(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fr,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*i,u=d-i,g=d+i;for(let v=0;v!==i;++v){let x=e[d+v];if(x!==e[u+v]||x!==e[g+v]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*i,u=a*i;for(let g=0;g!==i;++g)e[u+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function kc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=qr;var an=class extends ei{constructor(t,e,i){super(t,e,i)}};an.prototype.ValueTypeName="bool";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=ws;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};ra.prototype.ValueTypeName="color";var aa=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};aa.prototype.ValueTypeName="number";var oa=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Re.slerpFlat(r,0,a,c-l,a,c,o);return r}},Us=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;var on=class extends ei{constructor(t,e,i){super(t,e,i)}};on.prototype.ValueTypeName="string";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=ws;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let g=c[d],v=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sh=new ca,ha=class{constructor(t){this.manager=t!==void 0?t:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new B,Nr=new Re,Ti=new B,Os=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Nr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Nr,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Lr,Nr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Nr,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},en=new B,zc=new kt,Vc=new kt,De=class extends Os{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(en.x,en.y).multiplyScalar(-t/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(en.x,en.y).multiplyScalar(-t/en.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Vc),e.subVectors(Vc,zc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ln=class extends Os{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ln=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jn=-90,Qn=1,cs=class extends _i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(jn,Qn,t,e);s.layers=this.layers,this.add(s);let r=new De(jn,Qn,t,e);r.layers=this.layers,this.add(r);let a=new De(jn,Qn,t,e);a.layers=this.layers,this.add(a);let l=new De(jn,Qn,t,e);l.layers=this.layers,this.add(l);let o=new De(jn,Qn,t,e);o.layers=this.layers,this.add(o);let c=new De(jn,Qn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,g),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ua=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wl="\\[\\]\\.:\\/",id=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",nd="[^"+wl.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",Tl),rd=/(WCOD+)?/.source.replace("WCOD",nd),ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),ld=new RegExp("^"+sd+rd+ad+od+"$"),cd=["material","materials","bones","map"],Dr=["__proto__","constructor","prototype"],jo=class{constructor(t,e,i){let s=i||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},he=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(id,"")}static parseTrackName(t){let e=ld.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dr.includes(i)||Dr.includes(e.objectIndex)||Dr.includes(s)||Dr.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=jo;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bg=new Float32Array(1);var Il=class Il{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Il.prototype.isMatrix2=!0;var Qo=Il;var Wi=hd();function hd(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function ud(n){Math.abs(n)>65504&&Lt("DataUtils.toHalfFloat(): Value out of range."),n=Xt(n,-65504,65504),Wi.floatView[0]=n;let t=Wi.uint32View[0],e=t>>23&511;return Wi.baseTable[e]+((t&8388607)>>Wi.shiftTable[e])}function dd(n){let t=n>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[t]+(n&1023)]+Wi.exponentTable[t],Wi.floatView[0]}var Bs=class{static toHalfFloat(t){return ud(t)}static fromHalfFloat(t){return dd(t)}};function Al(n,t,e,i){let s=fd(i);switch(e){case gl:return n*t;case Un:return n*t/s.components*s.byteLength;case _a:return n*t/s.components*s.byteLength;case dn:return n*t*2/s.components*s.byteLength;case ya:return n*t*2/s.components*s.byteLength;case Xs:return n*t*3/s.components*s.byteLength;case Te:return n*t*4/s.components*s.byteLength;case ds:return n*t*4/s.components*s.byteLength;case Ys:case Ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zs:case Js:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ba:case wa:return Math.max(n,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(n,8)*Math.max(t,8)/2;case Ta:case Aa:case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case $s:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qa:case Xa:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ka:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*8;case js:case Ja:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fd(n){switch(n){case Je:case fl:return{byteLength:1,components:1};case un:case pl:case ke:return{byteLength:2,components:1};case va:case xa:return{byteLength:2,components:4};case ii:case ga:case $e:return{byteLength:4,components:1};case ml:case qs:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function md(n){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,h,d),o.onUploadCallback();let v;if(h instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=n.HALF_FLOAT;else if(h instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=n.SHORT;else if(h instanceof Uint32Array)v=n.UNSIGNED_INT;else if(h instanceof Int32Array)v=n.INT;else if(h instanceof Int8Array)v=n.BYTE;else if(h instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let v=1;v<u.length;v++){let x=u[g],p=u[v];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++g,u[g]=p)}u.length=g+1;for(let v=0,x=u.length;v<x;v++){let p=u[v];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,Sd=`#ifdef USE_AOMAP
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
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
#endif`,Pd=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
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
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lf=`#ifdef USE_ANISOTROPY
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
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
#endif`,pf=`uniform sampler2D dfgLUT;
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
}`,mf=`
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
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
#endif`,Af=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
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
#endif`,If=`#ifdef USE_MORPHNORMALS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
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
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
}`,vp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform float backgroundBlurriness;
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
}`,yp=`varying vec3 vWorldDirection;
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
}`,bp=`#include <common>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,Gp=`#define TOON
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
}`,Hp=`#define TOON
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
}`,qp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Kp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:gd,alphahash_pars_fragment:vd,alphamap_fragment:xd,alphamap_pars_fragment:_d,alphatest_fragment:yd,alphatest_pars_fragment:Md,aomap_fragment:bd,aomap_pars_fragment:Sd,batching_pars_vertex:wd,batching_vertex:Td,begin_vertex:Ad,beginnormal_vertex:Ed,bsdfs:Rd,iridescence_fragment:Cd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Dd,color_fragment:Fd,color_pars_fragment:Ud,color_pars_vertex:Od,color_vertex:Bd,common:kd,defaultnormal_vertex:zd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Hd,emissivemap_pars_fragment:Wd,colorspace_fragment:qd,colorspace_pars_fragment:Xd,envmap_fragment:Yd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Zd,envmap_pars_vertex:Jd,envmap_physical_pars_fragment:lf,envmap_vertex:$d,fog_vertex:jd,fog_pars_vertex:Qd,fog_fragment:tf,fog_pars_fragment:ef,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:rf,lights_lambert_pars_fragment:af,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:df,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:vf,lightprobes_pars_fragment:xf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:bf,map_fragment:Sf,map_pars_fragment:wf,map_particle_fragment:Tf,map_particle_pars_fragment:Af,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Cf,morphcolor_vertex:Pf,morphnormal_vertex:If,morphtarget_pars_vertex:Lf,morphtarget_vertex:Nf,normal_fragment_begin:Df,normal_fragment_maps:Ff,normal_pars_fragment:Uf,normal_pars_vertex:Of,normal_vertex:Bf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Hf,opaque_fragment:Wf,packing:qf,premultiplied_alpha_fragment:Xf,project_vertex:Yf,dithering_fragment:Kf,dithering_pars_fragment:Zf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:Qf,shadowmap_vertex:tp,shadowmask_pars_fragment:ep,skinbase_vertex:ip,skinning_pars_vertex:np,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:yp,cube_frag:Mp,depth_vert:bp,depth_frag:Sp,distance_vert:wp,distance_frag:Tp,equirect_vert:Ap,equirect_frag:Ep,linedashed_vert:Rp,linedashed_frag:Cp,meshbasic_vert:Pp,meshbasic_frag:Ip,meshlambert_vert:Lp,meshlambert_frag:Np,meshmatcap_vert:Dp,meshmatcap_frag:Fp,meshnormal_vert:Up,meshnormal_frag:Op,meshphong_vert:Bp,meshphong_frag:kp,meshphysical_vert:zp,meshphysical_frag:Vp,meshtoon_vert:Gp,meshtoon_frag:Hp,points_vert:Wp,points_frag:qp,shadow_vert:Xp,shadow_frag:Yp,sprite_vert:Kp,sprite_frag:Zp},ir=class extends me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:On(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ce,blending:Nn});r.uniforms.tEquirect.value=e;let a=new oe(s,r),l=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Me),new cs(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},to=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cs(1,10,null),this._boxMesh=new oe(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ki||t.mapping===hn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eo(n,t,e){return new ir(n,{minFilter:Zi,generateMipmaps:t,type:ke,colorSpace:An,depthBuffer:e})}function ps(n,t,e){return new Ii({name:n,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Ce,blending:Nn,depthTest:!1,depthWrite:!1})}function wh(n){return ps(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(n){return ps(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jp=256,Ah=256,$p=512,Dl=class{constructor(t){this._cubeMapGenerator=new to(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($a(6/r),16),Jp),l=Math.min(2*a,Ah),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=eo(a,!1,!1),i.texture.minFilter=Me);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jp());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ki||t.mapping===hn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),Ah),$p);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jp(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Oi={basic:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Xe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Xe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Xe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Xe([pt.points,pt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Xe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Xe([pt.common,pt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Xe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Xe([pt.sprite,pt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Xe([pt.common,pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Xe([pt.lights,pt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Oi.physical={uniforms:Xe([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ja={r:0,b:0,g:0},Qp=new Ot,Xh=new Nt;Xh.set(-1,0,0,0,1,0,0,0,1);function tm(n,t,e,i,s,r){let a=new jt(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,g=new WeakMap,v=null;function x(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let f=y.mapping;(f===Ki||f===hn||f===Hs||f===Ws)&&_.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(_):y=t.get(y)}return y}function p(_){let y=_.background,f=g.get(_);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(_,f));let w=_.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==w){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new Dl(n)),f.renderTarget=v.fromTexture(y,w,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function m(_){let y=!1,f=x(_);f===null?R(a,l):f&&f.isColor&&(R(f,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(_,y){let f=x(y);f&&f.isCubeTexture?(c===void 0&&(c=new oe(new os(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:On(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xh),c.material.toneMapped=Zt.getTransfer(f.colorSpace)!==ne,(h!==f||d!==f.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new oe(new Pi(2,2),new Ii({name:"BackgroundMaterial",uniforms:On(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=Zt.getTransfer(f.colorSpace)!==ne,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=f,d=f.version,u=n.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))}function R(_,y){_.getRGB(ja,Sl(n)),e.buffers.color.setClear(ja.r,ja.g,ja.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,R(a,l)},render:m,addToRenderList:T,dispose:b}}function em(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(A,P,I,F,k){let H=!1,O=d(A,F,I,P);r!==O&&(r=O,c(r.object)),H=g(A,F,I,k),H&&v(A,F,I,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(A,P,I,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function o(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function d(A,P,I,F){let k=F.wireframe===!0,H=i[P.id];H===void 0&&(H={},i[P.id]=H);let O=A.isInstancedMesh===!0?A.id:0,j=H[O];j===void 0&&(j={},H[O]=j);let q=j[I.id];q===void 0&&(q={},j[I.id]=q);let Q=q[k];return Q===void 0&&(Q=u(o()),q[k]=Q),Q}function u(A){let P=[],I=[],F=[];for(let k=0;k<e;k++)P[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:F,object:A,attributes:{},index:null}}function g(A,P,I,F){let k=r.attributes,H=P.attributes,O=0,j=I.getAttributes();for(let q in j)if(j[q].location>=0){let xt=k[q],_t=H[q];if(_t===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(_t=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(_t=A.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function v(A,P,I,F){let k={},H=P.attributes,O=0,j=I.getAttributes();for(let q in j)if(j[q].location>=0){let xt=H[q];xt===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(xt=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(xt=A.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),k[q]=_t,O++}r.attributes=k,r.attributesNum=O,r.index=F}function x(){let A=r.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function p(A){m(A,0)}function m(A,P){let I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[A]=1,F[A]===0&&(n.enableVertexAttribArray(A),F[A]=1),k[A]!==P&&(n.vertexAttribDivisor(A,P),k[A]=P)}function T(){let A=r.newAttributes,P=r.enabledAttributes;for(let I=0,F=P.length;I<F;I++)P[I]!==A[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function R(A,P,I,F,k,H,O){O===!0?n.vertexAttribIPointer(A,P,I,k,H):n.vertexAttribPointer(A,P,I,F,k,H)}function b(A,P,I,F){x();let k=F.attributes,H=I.getAttributes(),O=P.defaultAttributeValues;for(let j in H){let q=H[j];if(q.location>=0){let Q=k[j];if(Q===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let xt=Q.normalized,_t=Q.itemSize,qt=t.get(Q);if(qt===void 0)continue;let J=qt.buffer,mt=qt.type,Mt=qt.bytesPerElement,Et=mt===n.INT||mt===n.UNSIGNED_INT||Q.gpuType===ga;if(Q.isInterleavedBufferAttribute){let gt=Q.data,Bt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,be=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt,gt.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)p(q.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Rt=0;Rt<q.locationSize;Rt++)R(q.location+Rt,_t/q.locationSize,mt,xt,Bt*Mt,(be+_t/q.locationSize*Rt)*Mt,Et)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)m(q.location+gt,Q.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<q.locationSize;gt++)p(q.location+gt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let gt=0;gt<q.locationSize;gt++)R(q.location+gt,_t/q.locationSize,mt,xt,_t*Mt,_t/q.locationSize*gt*Mt,Et)}}else if(O!==void 0){let xt=O[j];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(q.location,xt);break;case 3:n.vertexAttrib3fv(q.location,xt);break;case 4:n.vertexAttrib4fv(q.location,xt);break;default:n.vertexAttrib1fv(q.location,xt)}}}}T()}function _(){L();for(let A in i){let P=i[A];for(let I in P){let F=P[I];for(let k in F){let H=F[k];for(let O in H)h(H[O].object),delete H[O];delete F[k]}}delete i[A]}}function y(A){if(i[A.id]===void 0)return;let P=i[A.id];for(let I in P){let F=P[I];for(let k in F){let H=F[k];for(let O in H)h(H[O].object),delete H[O];delete F[k]}}delete i[A.id]}function f(A){for(let P in i){let I=i[P];for(let F in I){let k=I[F];if(k[A.id]===void 0)continue;let H=k[A.id];for(let O in H)h(H[O].object),delete H[O];delete k[A.id]}}}function w(A){for(let P in i){let I=i[P],F=A.isInstancedMesh===!0?A.id:0,k=I[F];if(k!==void 0){for(let H in k){let O=k[H];for(let j in O)h(O[j].object),delete O[j];delete k[H]}delete I[F],Object.keys(I).length===0&&delete i[P]}}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:p,disableUnusedAttributes:T}}function im(n,t,e){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function nm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Te&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let w=f===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Je&&f!==$e&&!w&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:b,maxSamples:_,samples:y}}function sm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vi,l=new Nt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,g){let v=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let T=r?0:i,R=T*4,b=m.clippingState||null;o.value=b,b=h(v,u,R,g);for(let _=0;_!==R;++_)b[_]=e[_];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,g,v){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=o.value,v!==!0||p===null){let m=g+x*4,T=u.matrixWorldInverse;l.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,b=g;R!==x;++R,b+=4)a.copy(d[R]).applyMatrix4(T,l),a.normal.toArray(p,b),p[b+3]=a.constant}o.value=p,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Eh=256,rm=3,am=20,Yh=256,Kh=16,om=3,lm=new B,cm=new jt,io=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new to(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=lm}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,g=o.autoClearDepth,v=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(cm));let p=new cs(i,s,h);return p.position.copy(l),p.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=g,o.autoClearStencil=v,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eh,$a(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===hn?this._setSize(t.image.length===0?Eh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=eo(t,!1,!1),i=Math.log2(t)-rm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hm(),this._integrationMaterial=um());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kh);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-om)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Yh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function hm(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yh}u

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
	`)}function um(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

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
	`)}function dm(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${am}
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
	`)}function fm(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Hs||g===Ws)if(t.has(u)){let v=t.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let x=new ir(v.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,v=g===Hs||g===Ws,x=g===Ki||g===hn;if(v||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new io(n)),p=v?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let T=u.image;return v&&T&&T.height>0||x&&T&&o(T)?(i===null&&(i=new io(n)),p=v?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function l(u,g){return g===Hs?u.mapping=Ki:g===Ws&&(u.mapping=hn),u}function o(u){let g=0,v=6;for(let x=0;x<v;x++)u[x]!==void 0&&g++;return g===v}function c(u){let g=u.target;g.removeEventListener("dispose",c);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function pm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ei("WebGLRenderer: "+i+" extension not supported."),s}}}function mm(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){o(v.target)}function o(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(t.remove(x),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(v){let x=v.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(v){let x=v.index,p=v.attributes.position,m=0;if(p===void 0)return;let T=x!==null?x.count:p.count-1,R=p.count>=65535?Is:Ps,b=new R(Math.ceil(T/3)*6,1),_=b.array;if(x!==null){let f=x.array;m=x.version;for(let w=0,L=0;w<T;w+=3){let E=f[w+0],A=f[w+1],P=f[w+2];_[L++]=E,_[L++]=A,_[L++]=A,_[L++]=P,_[L++]=P,_[L++]=E}}else{m=p.version;for(let f=0,w=0;f<T;f+=3){let L=f+0,E=f+1,A=f+2;_[w++]=L,_[w++]=E,_[w++]=E,_[w++]=A,_[w++]=A,_[w++]=L}}b.version=m;let y=r.get(v);y&&t.remove(y),r.set(v,b)}function u(v){let x=r.get(v);if(x){let p=v.index;p!==null&&x.version<p.version&&d(v)}else d(v);return r.get(v)}function g(){for(let v in s){let x=s[v].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function gm(n,t,e){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*a,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function vm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xm(n,t,e){let i=new WeakMap,s=new ee;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==d){let L=function(){f.dispose(),i.delete(l),l.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let g=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],R=0;g===!0&&(R=1),v===!0&&(R=2),x===!0&&(R=3);let b=l.attributes.position.count*R,_=1;b>t.maxTextureSize&&(_=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*_*4*d),f=new En(y,b,_,d);f.type=$e,f.needsUpdate=!0;let w=R*4;for(let E=0;E<d;E++){let A=p[E],P=m[E],I=T[E],F=b*_*4*E;for(let k=0;k<A.count;k++){let H=k*w;g===!0&&(s.fromBufferAttribute(A,k),y[F+H+0]=s.x,y[F+H+1]=s.y,y[F+H+2]=s.z,y[F+H+3]=0),v===!0&&(s.fromBufferAttribute(P,k),y[F+H+4]=s.x,y[F+H+5]=s.y,y[F+H+6]=s.z,y[F+H+7]=0),x===!0&&(s.fromBufferAttribute(I,k),y[F+H+8]=s.x,y[F+H+9]=s.y,y[F+H+10]=s.z,y[F+H+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new kt(b,_)},i.set(l,u),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let v=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(n,"morphTargetBaseInfluence",v),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _m(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var ym={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[cl]:"AGX_TONE_MAPPING",[hl]:"NEUTRAL_TONE_MAPPING",[ll]:"CUSTOM_TONE_MAPPING"};function Mm(n,t,e,i,s,r){let a=new me(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ye;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let d=new Be({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,d),g=new ln(-1,1,1,-1,0,1),v=null,x=null,p=!1,m,T=null,R=[],b=!1,_=performance.now();this.setSize=function(y,f){a.setSize(y,f),l!==null&&l.setSize(y,f),o!==null&&o.setSize(y,f);for(let w=0;w<R.length;w++){let L=R[w];L.setSize&&L.setSize(y,f)}},this.setEffects=function(y){R=y,b=R.length>0&&R[0].isRenderPass===!0;let f=a.width,w=a.height;R.length>0&&l===null&&(l=new me(f,w,{type:ke,depthBuffer:!1,stencilBuffer:!1}),o=new me(f,w,{type:ke,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(E=>E.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new yi(f,w),r===!0&&(c.format=Fi,c.type=Fn)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let E=0;E<R.length;E++){let A=R[E];A.setSize&&A.setSize(f,w),L&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,f){if(p||y.toneMapping===Di&&R.length===0)return!1;if(T=f,f!==null){let w=f.width,L=f.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return b===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Di,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=m,p=!0;let f=performance.now(),w=(f-_)/1e3;_=f;let L=a,E=l;for(let A=0;A<R.length;A++){let P=R[A];P.enabled!==!1&&(P.render(y,E,L,w),P.needsSwap!==!1&&(L=E,E=E===l?o:l))}if(v!==y.outputColorSpace||x!==y.toneMapping){v=y.outputColorSpace,x=y.toneMapping,d.defines={},Zt.getTransfer(v)===ne&&(d.defines.SRGB_TRANSFER="");let A=ym[x];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(T),y.render(u,g),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Zh=new We,Jh=new yi(1,1),$h=new Ds(1),jh=new En,Qh=new Zr,tu=new Ns,Rh=[],Ch=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Lh=new Float32Array(4);function ms(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function so(n,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function Tm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function Am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Lh.set(i),n.uniformMatrix2fv(this.addr,!1,Lh),Le(e,i)}}function Em(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Ih.set(i),n.uniformMatrix3fv(this.addr,!1,Ih),Le(e,i)}}function Rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Ph.set(i),n.uniformMatrix4fv(this.addr,!1,Ph),Le(e,i)}}function Cm(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function Im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function Lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function Nm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function Fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function Um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function ro(n){return n.version===0&&(n.compareFunction=yl,n.needsUpdate=!0),n}function Om(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ro(Jh):r=Zh,e.setTexture2D(t||r,s)}function Bm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qh,s)}function km(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ro($h):r=tu,e.setTextureCube(t||r,s)}function zm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jh,s)}function Vm(n){switch(n){case 5126:return bm;case 35664:return Sm;case 35665:return wm;case 35666:return Tm;case 35674:return Am;case 35675:return Em;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Pm;case 35668:case 35672:return Im;case 35669:case 35673:return Lm;case 5125:return Nm;case 36294:return Dm;case 36295:return Fm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}function Gm(n,t){n.uniform1fv(this.addr,t)}function Hm(n,t){let e=ms(t,this.size,2);n.uniform2fv(this.addr,e)}function Wm(n,t){let e=ms(t,this.size,3);n.uniform3fv(this.addr,e)}function qm(n,t){let e=ms(t,this.size,4);n.uniform4fv(this.addr,e)}function Xm(n,t){let e=ms(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ym(n,t){let e=ms(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Km(n,t){let e=ms(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zm(n,t){n.uniform1iv(this.addr,t)}function Jm(n,t){n.uniform2iv(this.addr,t)}function $m(n,t){n.uniform3iv(this.addr,t)}function jm(n,t){n.uniform4iv(this.addr,t)}function Qm(n,t){n.uniform1uiv(this.addr,t)}function t0(n,t){n.uniform2uiv(this.addr,t)}function e0(n,t){n.uniform3uiv(this.addr,t)}function i0(n,t){n.uniform4uiv(this.addr,t)}function n0(n,t,e){let i=this.cache,s=t.length,r=so(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ro(Jh):a=Zh;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function s0(n,t,e){let i=this.cache,s=t.length,r=so(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qh,r[a])}function r0(n,t,e){let i=this.cache,s=t.length,r=so(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ro($h):a=tu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function a0(n,t,e){let i=this.cache,s=t.length,r=so(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jh,r[a])}function o0(n){switch(n){case 5126:return Gm;case 35664:return Hm;case 35665:return Wm;case 35666:return qm;case 35674:return Xm;case 35675:return Ym;case 35676:return Km;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return jm;case 5125:return Qm;case 36294:return t0;case 36295:return e0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}var Fl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vm(e.type)}},Ul=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o0(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Nh(n,t){n.seq.push(t),n.map[t.id]=t}function l0(n,t,e){let i=n.name,s=i.length;for(Ll.lastIndex=0;;){let r=Ll.exec(i),a=Ll.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Nh(e,c===void 0?new Fl(l,n,t):new Ul(l,n,t));break}else{let d=e.map[l];d===void 0&&(d=new Ol(l),Nh(e,d)),e=d}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);l0(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Dh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var c0=37297,h0=0;function u0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Fh=new Nt;function d0(n){Zt._getMatrix(Fh,Zt.workingColorSpace,n);let t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case Ts:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u0(n.getShaderSource(t),l)}else return r}function f0(n,t){let e=d0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p0={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[ol]:"ACESFilmic",[cl]:"AgX",[hl]:"Neutral",[ll]:"Custom"};function m0(n,t){let e=p0[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qa=new B;function g0(){Zt.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),t=Qa.y.toFixed(4),e=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function x0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function er(n){return n!==""}function Oh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(n){return n.replace(y0,M0)}function M0(n,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bl(e)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(n){return n.replace(b0,S0)}function S0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var w0={[ks]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function T0(n){return w0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A0={[hn]:"ENVMAP_MODE_REFRACTION"};function E0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":A0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R0={[nl]:"ENVMAP_BLENDING_MULTIPLY",[sh]:"ENVMAP_BLENDING_MIX",[rh]:"ENVMAP_BLENDING_ADD"};function C0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R0[n.combine]||"ENVMAP_BLENDING_NONE"}function P0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=T0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E0(e),d=C0(e),u=v0(e),g=x0(r),v=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`)):(x=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Di?m0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,f0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Bl(a),a=Oh(a,e),a=Bh(a,e),l=Bl(l),l=Oh(l,e),l=Bh(l,e),a=kh(a),l=kh(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===qe?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qe?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=m+x+a,R=m+p+l,b=Dh(s,s.VERTEX_SHADER,T),_=Dh(s,s.FRAGMENT_SHADER,R);s.attachShader(v,b),s.attachShader(v,_),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(E){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(_)||"",F=A.trim(),k=P.trim(),H=I.trim(),O=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,_);else{let q=Uh(s,b,"vertex"),Q=Uh(s,_,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+q+`
`+Q)}else F!==""?Lt("WebGLProgram: Program Info Log:",F):(k===""||H==="")&&(j=!1);j&&(E.diagnostics={runnable:O,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(_),f=new fs(s,v),w=_0(s,v)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,c0)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=_,this}var I0=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zl(t),e.set(t,i)),i}},zl=class{constructor(t){this.id=I0++,this.code=t,this.usedTimes=0}};function L0(n){return n===dn||n===$s||n===js}function N0(n,t,e,i,s,r){let a=new Rs,l=new kl,o=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return o.add(f),f===0?"uv":`uv${f}`}function v(f,w,L,E,A,P){let I=E.fog,F=A.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=t.get(f.envMap||k,H),j=u[f.type],q=i.precision;f.precision!==null&&(q=i.getMaxPrecision(f.precision),q!==f.precision&&Lt("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xt=Q!==void 0?Q.length:0,_t=0;F.morphAttributes.position!==void 0&&(_t=1),F.morphAttributes.normal!==void 0&&(_t=2),F.morphAttributes.color!==void 0&&(_t=3);let qt,J,mt,Mt;if(j){let ft=Oi[j];qt=ft.vertexShader,J=ft.fragmentShader}else{qt=f.vertexShader,J=f.fragmentShader;let ft=l.getVertexShaderStage(f),Gt=l.getFragmentShaderStage(f);l.update(f,ft,Gt),mt=ft.id,Mt=Gt.id}let Et=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Bt=A.isInstancedMesh===!0,be=A.isBatchedMesh===!0,Rt=!!f.map,se=!!f.matcap,ue=!!O,Yt=ue&&O.isPMREMTexture===!0,Ue=!!f.aoMap,xe=!!f.lightMap,ni=!!f.bumpMap&&f.wireframe===!1,de=!!f.normalMap,hi=!!f.displacementMap,Oe=!!f.emissiveMap,je=!!f.metalnessMap,si=!!f.roughnessMap,ri=f.anisotropy>0,U=f.clearcoat>0,ai=f.diffuseRoughness>0,fe=f.dispersion>0,pe=f.retroreflectivity>0,ot=f.iridescence>0,Ae=f.sheen>0,Ct=f.transmission>0,Ut=ri&&!!f.anisotropyMap,C=U&&!!f.clearcoatMap,M=U&&!!f.clearcoatNormalMap,z=U&&!!f.clearcoatRoughnessMap,tt=ai&&!!f.diffuseRoughnessMap,$=ot&&!!f.iridescenceMap,rt=ot&&!!f.iridescenceThicknessMap,lt=Ae&&!!f.sheenColorMap,K=Ae&&!!f.sheenRoughnessMap,Z=!!f.specularMap,at=!!f.specularColorMap,yt=!!f.specularIntensityMap,N=Ct&&!!f.transmissionMap,X=Ct&&!!f.thicknessMap,et=!!f.gradientMap,st=!!f.alphaMap,ut=f.alphaTest>0,dt=!!f.alphaHash,Pt=!!f.extensions,it=Di;f.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(it=n.toneMapping);let Vt=Yt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Tt={shaderID:j,shaderType:f.type,shaderName:f.name,vertexShader:qt,fragmentShader:J,defines:f.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:be,batchingColor:be&&A._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&A.instanceColor!==null,instancingMorph:Bt&&A.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Rt,matcap:se,envMap:ue,envMapMode:ue&&O.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Vt.length-1:null,envMapSize:Yt?Vt[0].width:null,aoMap:Ue,lightMap:xe,bumpMap:ni,normalMap:de,displacementMap:hi,emissiveMap:Oe,normalMapObjectSpace:de&&f.normalMapType===lh,normalMapTangentSpace:de&&f.normalMapType===vl,packedNormalMap:de&&f.normalMapType===vl&&L0(f.normalMap.format),metalnessMap:je,roughnessMap:si,anisotropy:ri,anisotropyMap:Ut,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:ai,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:pe,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:rt,sheen:Ae,sheenColorMap:lt,sheenRoughnessMap:K,specularMap:Z,specularColorMap:at,specularIntensityMap:yt,transmission:Ct,transmissionMap:N,thicknessMap:X,gradientMap:et,opaque:f.transparent===!1&&f.blending===us&&f.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:dt,combine:f.combine,mapUv:Rt&&g(f.map.channel),aoMapUv:Ue&&g(f.aoMap.channel),lightMapUv:xe&&g(f.lightMap.channel),bumpMapUv:ni&&g(f.bumpMap.channel),normalMapUv:de&&g(f.normalMap.channel),displacementMapUv:hi&&g(f.displacementMap.channel),emissiveMapUv:Oe&&g(f.emissiveMap.channel),metalnessMapUv:je&&g(f.metalnessMap.channel),roughnessMapUv:si&&g(f.roughnessMap.channel),anisotropyMapUv:Ut&&g(f.anisotropyMap.channel),clearcoatMapUv:C&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(f.sheenRoughnessMap.channel),specularMapUv:Z&&g(f.specularMap.channel),specularColorMapUv:at&&g(f.specularColorMap.channel),specularIntensityMapUv:yt&&g(f.specularIntensityMap.channel),transmissionMapUv:N&&g(f.transmissionMap.channel),thicknessMapUv:X&&g(f.thicknessMap.channel),alphaMapUv:st&&g(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(de||ri),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(Rt||st),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&de===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:_t,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&f.map.isVideoTexture===!0&&Zt.getTransfer(f.map.colorSpace)===ne,decodeVideoTextureEmissive:Oe&&f.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(f.emissiveMap.colorSpace)===ne,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Pe,flipSided:f.side===Ce,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Pt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&f.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Tt.vertexUv1s=o.has(1),Tt.vertexUv2s=o.has(2),Tt.vertexUv3s=o.has(3),o.clear(),Tt}function x(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let L in f.defines)w.push(L),w.push(f.defines[L]);return f.isRawShaderMaterial===!1&&(p(w,f),m(w,f)),w.push(f.customProgramCacheKey),w.join()}function p(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function m(f,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function T(f){let w=u[f.type],L;if(w){let E=Oi[w];L=Mh.clone(E.uniforms)}else L=f.uniforms;return L}function R(f,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new P0(n,w,f,s),c.push(L),h.set(w,L)),L}function b(f){if(--f.usedTimes===0){let w=c.indexOf(f);c[w]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function _(f){l.remove(f)}function y(){l.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:T,acquireProgram:R,releaseProgram:b,releaseShaderCache:_,programs:c,dispose:y}}function D0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function l(u,g,v,x,p,m){let T=n[t];return T===void 0?(T={id:u.id,object:u,geometry:g,material:v,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=T):(T.id=u.id,T.object=u,T.geometry=g,T.material=v,T.materialVariant=a(u),T.groupOrder=x,T.renderOrder=u.renderOrder,T.z=p,T.group=m),t++,T}function o(u,g,v,x,p,m,T){T.reversedDepth===!0&&(p=-p);let R=l(u,g,v,x,p,m);v.transmission>0?i.push(R):v.transparent===!0?s.push(R):e.push(R)}function c(u,g,v,x,p,m){let T=l(u,g,v,x,p,m);v.transmission>0?i.unshift(T):v.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,g){e.length>1&&e.sort(u||F0),i.length>1&&i.sort(g||Vh),s.length>1&&s.sort(g||Vh)}function d(){for(let u=t,g=n.length;u<g;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function U0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Gh,n.set(i,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function O0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new jt};break;case"SpotLight":e={position:new B,direction:new B,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function B0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var k0=0;function z0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V0(n){let t=new O0,e=B0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ot,a=new Ot;function l(c){let h=0,d=0,u=0,g=0,v=0,x=0,p=0,m=0,T=0,R=0,b=0,_=0,y=0,f=0,w=0,L=0;c.sort(z0);for(let A=0,P=c.length;A<P;A++){let I=c[A],F=I.color,k=I.intensity,H=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===dn?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*k,d+=F.g*k,u+=F.b*k;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[v]=Q,i.sunShadowMap[v]=O;let xt=q.getViewportCount();for(let _t=0;_t<xt;_t++)i.sunShadowMatrix[x+_t]=q.getMatrix(_t),i.sunShadowCascade[x+_t]=q._cascadeData[_t];x+=xt,v++}i.sun[g]=j,g++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=I.shadow.matrix,_++}i.directional[p]=j,p++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(F).multiplyScalar(k),j.distance=H,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[T]=j;let q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[T]=q.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[T]=Q,i.spotShadowMap[T]=O,f++}T++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(F).multiplyScalar(k),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[R]=j,R++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=I.shadow.matrix,y++}i.point[m]=j,m++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(k),j.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[b]=j,b++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.sunLength!==g||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==T||E.rectAreaLength!==R||E.hemiLength!==b||E.numSunShadows!==v||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==f||E.numSpotMaps!==w)&&(i.sun.length=g,i.directional.length=p,i.spot.length=T,i.rectArea.length=R,i.point.length=m,i.hemi.length=b,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,E.sunLength=g,E.directionalLength=p,E.pointLength=m,E.spotLength=T,E.rectAreaLength=R,E.hemiLength=b,E.numSunShadows=v,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=f,E.numSpotMaps=w,i.version=k0++)}function o(c,h){let d=0,u=0,g=0,v=0,x=0,p=0,m=h.matrixWorldInverse;for(let T=0,R=c.length;T<R;T++){let b=c[T];if(b.isSunLight){let _=i.sun[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=i.spot[v];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),v++}else if(b.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let _=i.point[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),g++}else if(b.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:l,setupView:o,state:i}}function Hh(n){let t=new V0(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){i.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function G0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Hh(n),t.set(s,[l])):r>=a.length?(l=new Hh(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W0=`uniform sampler2D shadow_pass;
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
}`,q0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],X0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wh=new Ot,tr=new B,Nl=new B;function Y0(n,t,e){let i=new Pn,s=new kt,r=new kt,a=new ee,l=new Qr,o=new ta,c={},h=e.maxTextureSize,d={[Li]:Ce,[Ce]:Li,[Pe]:Pe},u=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:H0,fragmentShader:W0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let v=new ye;v.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let m=this.type;this.render=function(y,f,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Wc&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let L=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Nn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&f.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=y.length;F<k;F++){let H=y[F],O=H.shadow;if(O===void 0){Lt("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===hs){if(H.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new me(s.x,s.y,{format:dn,type:ke,minFilter:Me,magFilter:Me,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new yi(s.x,s.y,$e),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Ri,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ae,O.map.depthTexture.magFilter=ae}else H.isPointLight?(O.map=new ir(s.x),O.map.depthTexture=new Ds(s.x,ii)):(O.map=new me(s.x,s.y),O.map.depthTexture=new yi(s.x,s.y,ii)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Ri,this.type===ks?(O.map.depthTexture.compareFunction=q?_l:xl,O.map.depthTexture.minFilter=Me,O.map.depthTexture.magFilter=Me):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ae,O.map.depthTexture.magFilter=ae);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,w);let xt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let _t=0;_t<Q;_t++){let qt=O.getCamera(_t);if(H.isPointLight){let J=O.camera,mt=O.matrix,Mt=H.distance||J.far;Mt!==J.far&&(J.far=Mt,J.updateProjectionMatrix()),tr.setFromMatrixPosition(H.matrixWorld),J.position.copy(tr),Nl.copy(J.position),Nl.add(q0[_t]),J.up.copy(X0[_t]),J.lookAt(Nl),J.updateMatrixWorld(),mt.makeTranslation(-tr.x,-tr.y,-tr.z),Wh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Wh,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(O.map),n.clear());let J=O.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(a)}i=O.getFrustum(_t),b(f,w,qt,H,xt,this.type)}O.isPointLightShadow!==!0&&this.type===hs&&T(O,w),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,E,A)};function T(y,f){let w=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new me(s.x,s.y,{format:dn,type:ke}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(f,null,w,u,x,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(f,null,w,g,x,null)}function R(y,f,w,L){let E=null,A=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)E=A;else if(E=w.isPointLight===!0?o:l,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let P=E.uuid,I=f.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let k=F[I];k===void 0&&(k=E.clone(),F[I]=k,f.addEventListener("dispose",_)),E=k}if(E.visible=f.visible,E.wireframe=f.wireframe,L===hs?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:d[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=n.properties.get(E);P.light=w}return E}function b(y,f,w,L,E,A){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===hs)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let F=t.update(y),k=y.material;if(Array.isArray(k)){let H=F.groups;for(let O=0,j=H.length;O<j;O++){let q=H[O],Q=k[q.materialIndex];if(Q&&Q.visible){let xt=R(y,Q,L,A);y.onBeforeShadow(n,y,f,w,F,xt,q),n.renderBufferDirect(w,null,F,xt,y,q),y.onAfterShadow(n,y,f,w,F,xt,q)}}}else if(k.visible){let H=R(y,k,L,A);y.onBeforeShadow(n,y,f,w,F,H,null),n.renderBufferDirect(w,null,F,H,y,null),y.onAfterShadow(n,y,f,w,F,H,null)}}let I=y.children;for(let F=0,k=I.length;F<k;F++)b(I[F],f,w,L,E,A)}function _(y){y.target.removeEventListener("dispose",_);for(let w in c){let L=c[w],E=y.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function K0(n,t){function e(){let N=!1,X=new ee,et=null,st=new ee(0,0,0,0);return{setMask:function(ut){et!==ut&&!N&&(n.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){N=ut},setClear:function(ut,dt,Pt,it,Vt){Vt===!0&&(ut*=it,dt*=it,Pt*=it),X.set(ut,dt,Pt,it),st.equals(X)===!1&&(n.clearColor(ut,dt,Pt,it),st.copy(X))},reset:function(){N=!1,et=null,st.set(-1,0,0,0)}}}function i(){let N=!1,X=!1,et=null,st=null,ut=null;return{setReversed:function(dt){if(X!==dt){let Pt=t.get("EXT_clip_control");dt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),X=dt;let it=ut;ut=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(dt){dt?gt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(dt){et!==dt&&!N&&(n.depthMask(dt),et=dt)},setFunc:function(dt){if(X&&(dt=_h[dt]),st!==dt){switch(dt){case Or:n.depthFunc(n.NEVER);break;case Br:n.depthFunc(n.ALWAYS);break;case kr:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case zr:n.depthFunc(n.EQUAL);break;case Vr:n.depthFunc(n.GEQUAL);break;case Gr:n.depthFunc(n.GREATER);break;case Hr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=dt}},setLocked:function(dt){N=dt},setClear:function(dt){ut!==dt&&(ut=dt,X&&(dt=1-dt),n.clearDepth(dt))},reset:function(){N=!1,et=null,st=null,ut=null,X=!1}}}function s(){let N=!1,X=null,et=null,st=null,ut=null,dt=null,Pt=null,it=null,Vt=null;return{setTest:function(Tt){N||(Tt?gt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Tt){X!==Tt&&!N&&(n.stencilMask(Tt),X=Tt)},setFunc:function(Tt,ft,Gt){(et!==Tt||st!==ft||ut!==Gt)&&(n.stencilFunc(Tt,ft,Gt),et=Tt,st=ft,ut=Gt)},setOp:function(Tt,ft,Gt){(dt!==Tt||Pt!==ft||it!==Gt)&&(n.stencilOp(Tt,ft,Gt),dt=Tt,Pt=ft,it=Gt)},setLocked:function(Tt){N=Tt},setClear:function(Tt){Vt!==Tt&&(n.clearStencil(Tt),Vt=Tt)},reset:function(){N=!1,X=null,et=null,st=null,ut=null,dt=null,Pt=null,it=null,Vt=null}}}let r=new e,a=new i,l=new s,o={},c=new WeakMap,h={},d={},u={},g=new WeakMap,v=[],x=null,p=!1,m=null,T=null,R=null,b=null,_=null,y=null,f=null,w=new jt(0,0,0),L=0,E=!1,A=null,P=null,I=null,F=null,k=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=j>=2);let Q=null,xt={},_t=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),J=new ee().fromArray(_t),mt=new ee().fromArray(qt);function Mt(N,X,et,st){let ut=new Uint8Array(4),dt=n.createTexture();n.bindTexture(N,dt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<et;Pt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(X+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return dt}let Et={};Et[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),gt(n.DEPTH_TEST),a.setFunc(es),de(!1),hi(tl),gt(n.CULL_FACE),xe(Nn);function gt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Bt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function be(N,X){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===X&&u[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),u[n.DRAW_FRAMEBUFFER]=X,u[n.READ_FRAMEBUFFER]=X,!0):u[N]===X?!1:(n.bindFramebuffer(N,X),u[N]=X,!0)}function Rt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function se(N,X){let et=v,st=!1;if(N){et=g.get(X),et===void 0&&(et=[],g.set(X,et));let ut=N.textures;if(et.length!==ut.length||et[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Pt=ut.length;dt<Pt;dt++)et[dt]=n.COLOR_ATTACHMENT0+dt;et.length=ut.length,st=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,st=!0);st&&n.drawBuffers(et)}function ue(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Yt={[Ni]:n.FUNC_ADD,[qc]:n.FUNC_SUBTRACT,[Xc]:n.FUNC_REVERSE_SUBTRACT};Yt[Yc]=n.MIN,Yt[fa]=n.MAX;let Ue={[zs]:n.ZERO,[Mi]:n.ONE,[pa]:n.SRC_COLOR,[Vs]:n.SRC_ALPHA,[Qc]:n.SRC_ALPHA_SATURATE,[$c]:n.DST_COLOR,[Zc]:n.DST_ALPHA,[Kc]:n.ONE_MINUS_SRC_COLOR,[Gs]:n.ONE_MINUS_SRC_ALPHA,[jc]:n.ONE_MINUS_DST_COLOR,[Jc]:n.ONE_MINUS_DST_ALPHA,[th]:n.CONSTANT_COLOR,[eh]:n.ONE_MINUS_CONSTANT_COLOR,[ih]:n.CONSTANT_ALPHA,[nh]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(N,X,et,st,ut,dt,Pt,it,Vt,Tt){if(N===Nn){p===!0&&(Bt(n.BLEND),p=!1);return}if(p===!1&&(gt(n.BLEND),p=!0),N!==cn){if(N!==m||Tt!==E){if((T!==Ni||_!==Ni)&&(n.blendEquation(n.FUNC_ADD),T=Ni,_=Ni),Tt)switch(N){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.ONE,n.ONE);break;case el:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case il:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:It("WebGLState: Invalid blending: ",N);break}else switch(N){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case el:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",N);break}R=null,b=null,y=null,f=null,w.set(0,0,0),L=0,m=N,E=Tt}return}ut=ut||X,dt=dt||et,Pt=Pt||st,(X!==T||ut!==_)&&(n.blendEquationSeparate(Yt[X],Yt[ut]),T=X,_=ut),(et!==R||st!==b||dt!==y||Pt!==f)&&(n.blendFuncSeparate(Ue[et],Ue[st],Ue[dt],Ue[Pt]),R=et,b=st,y=dt,f=Pt),(it.equals(w)===!1||Vt!==L)&&(n.blendColor(it.r,it.g,it.b,Vt),w.copy(it),L=Vt),m=N,E=!1}function ni(N,X){N.side===Pe?Bt(n.CULL_FACE):gt(n.CULL_FACE);let et=N.side===Ce;X&&(et=!et),de(et),N.blending===us&&N.transparent===!1?xe(Nn):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let st=N.stencilWrite;l.setTest(st),st&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),je(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){A!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),A=N)}function hi(N){N!==Gc?(gt(n.CULL_FACE),N!==P&&(N===tl?n.cullFace(n.BACK):N===Hc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),P=N}function Oe(N){N!==I&&(O&&n.lineWidth(N),I=N)}function je(N,X,et){N?(gt(n.POLYGON_OFFSET_FILL),(F!==X||k!==et)&&(F=X,k=et,a.getReversed()&&(X=-X,et=-et),n.polygonOffset(X,et))):Bt(n.POLYGON_OFFSET_FILL)}function si(N){N?gt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function ri(N){N===void 0&&(N=n.TEXTURE0+H-1),Q!==N&&(n.activeTexture(N),Q=N)}function U(N,X,et){et===void 0&&(Q===null?et=n.TEXTURE0+H-1:et=Q);let st=xt[et];st===void 0&&(st={type:void 0,texture:void 0},xt[et]=st),(st.type!==N||st.texture!==X)&&(Q!==et&&(n.activeTexture(et),Q=et),n.bindTexture(N,X||Et[N]),st.type=N,st.texture=X)}function ai(){let N=xt[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(N){It("WebGLState:",N)}}function pe(){try{n.compressedTexImage3D(...arguments)}catch(N){It("WebGLState:",N)}}function ot(){try{n.texSubImage2D(...arguments)}catch(N){It("WebGLState:",N)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(N){It("WebGLState:",N)}}function Ct(){try{n.compressedTexSubImage2D(...arguments)}catch(N){It("WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(N){It("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){It("WebGLState:",N)}}function M(){try{n.texStorage3D(...arguments)}catch(N){It("WebGLState:",N)}}function z(){try{n.texImage2D(...arguments)}catch(N){It("WebGLState:",N)}}function tt(){try{n.texImage3D(...arguments)}catch(N){It("WebGLState:",N)}}function $(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function rt(N,X){d[N]!==X&&(n.pixelStorei(N,X),d[N]=X)}function lt(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function K(N){mt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function Z(N,X){let et=c.get(X);et===void 0&&(et=new WeakMap,c.set(X,et));let st=et.get(N);st===void 0&&(st=n.getUniformBlockIndex(X,N.name),n.uniformBlockBinding(X,st,st),et.set(N,st))}function at(N,X,et){let ut=c.get(X).get(N);o[ut]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,et),o[ut]=et)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,xt={},u={},o={},g=new WeakMap,v=[],x=null,p=!1,m=null,T=null,R=null,b=null,_=null,y=null,f=null,w=new jt(0,0,0),L=0,E=!1,A=null,P=null,I=null,F=null,k=null,J.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:gt,disable:Bt,bindFramebuffer:be,getBoundFramebuffer:Rt,drawBuffers:se,useProgram:ue,setBlending:xe,setMaterial:ni,setFlipSided:de,setCullFace:hi,setLineWidth:Oe,setPolygonOffset:je,setScissorTest:si,activeTexture:ri,bindTexture:U,unbindTexture:ai,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:z,texImage3D:tt,pixelStorei:rt,getParameter:$,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:C,texStorage3D:M,texSubImage2D:ot,texSubImage3D:Ae,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:lt,viewport:K,reset:yt}}function Z0(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,u,g=new WeakMap,v=new Set,x=new FinalizationRegistry(C=>v.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return p?new OffscreenCanvas(C,M):Es("canvas")}function T(C,M,z){let tt=1,$=Ut(C);if(($.width>z||$.height>z)&&(tt=z/Math.max($.width,$.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let rt=Math.floor(tt*$.width),lt=Math.floor(tt*$.height);u===void 0&&(u=m(rt,lt));let K=M?m(rt,lt):u;return K.width=rt,K.height=lt,K.getContext("2d").drawImage(C,0,0,rt,lt),Lt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+rt+"x"+lt+")."),K}else return"data"in C&&Lt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function R(C){return C.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,M,z,tt,$,rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8),z===n.UNSIGNED_SHORT&&lt&&(K=lt.R16_EXT),z===n.SHORT&&lt&&(K=lt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),M===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8),z===n.UNSIGNED_SHORT&&lt&&(K=lt.RG16_EXT),z===n.SHORT&&lt&&(K=lt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(z===n.UNSIGNED_SHORT&&lt&&(K=lt.RGB16_EXT),z===n.SHORT&&lt&&(K=lt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let Z=rt?Ts:Zt.getTransfer($);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Z===ne?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&lt&&(K=lt.RGBA16_EXT),z===n.SHORT&&lt&&(K=lt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function f(C,M){let z;return C?M===null||M===ii||M===Fn?z=n.DEPTH24_STENCIL8:M===$e?z=n.DEPTH32F_STENCIL8:M===un&&(z=n.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ii||M===Fn?z=n.DEPTH_COMPONENT24:M===$e?z=n.DEPTH_COMPONENT32F:M===un&&(z=n.DEPTH_COMPONENT16),z}function w(C,M){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==ae&&C.minFilter!==Me?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function L(C){let M=new WeakRef(C);i.get(C).__ref=M,v.add(M),x.register(C,M,M)}function E(C){let M=i.get(C).__ref;M!==void 0&&(v.delete(M),x.unregister(M))}function A(C){I(C.target)}function P(C){F(C.target)}function I(C){C.removeEventListener("dispose",A),E(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",P),E(C),j(C)}function k(){for(let C of v){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):I(M))}v.clear(),d.clear()}function H(C){let M=i.get(C);if(M.__webglInit===void 0)return;let z=C.source,tt=g.get(z);if(tt){let $=tt[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(C),Object.keys(tt).length===0&&g.delete(z)}i.remove(C)}function O(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let z=C.source,tt=g.get(z);delete tt[M.__cacheKey],a.memory.textures--}function j(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&I(z),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let rt=0;rt<M.__webglFramebuffer[$].length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[$][rt]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let tt=C.textures;for(let $=0,rt=tt.length;$<rt;$++){let lt=i.get(tt[$]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[$])}i.remove(C)}let q=0;function Q(){q=0}function xt(){return q}function _t(C){q=C}function qt(){let C=q;return C>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function J(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function mt(C,M){let z=i.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let tt=C.image;if(tt===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(z,C,M);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function Mt(C,M){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){xe(z,C,M);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function Et(C,M){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){xe(z,C,M);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function gt(C,M){let z=i.get(C);if(C.version>0&&z.__version!==C.version){ni(z,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let Bt={[is]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Wr]:n.MIRRORED_REPEAT},be={[ae]:n.NEAREST,[ma]:n.NEAREST_MIPMAP_NEAREST,[dl]:n.NEAREST_MIPMAP_LINEAR,[Me]:n.LINEAR,[ah]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},Rt={[hh]:n.NEVER,[yl]:n.ALWAYS,[uh]:n.LESS,[xl]:n.LEQUAL,[dh]:n.EQUAL,[_l]:n.GEQUAL,[fh]:n.GREATER,[ph]:n.NOTEQUAL};function se(C,M){let z=M.magFilter,tt=M.minFilter;if(M.type===$e&&M.format!==Ri&&M.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((z!==ae||tt!==ae&&tt!==ma)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ae,tt=tt!==ae&&tt!==Me&&M.mipmaps.length>0?ma:ae),n.texParameteri(C,n.TEXTURE_WRAP_S,Bt[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Bt[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Bt[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,be[z]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,be[tt]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ae||M.minFilter!==dl&&M.minFilter!==Zi||M.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ue(C,M){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A),L(M));let tt=M.source,$=g.get(tt);$===void 0&&($={},g.set(tt,$));let rt=J(M);if(rt!==C.__cacheKey){$[rt]===void 0&&($[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[rt].usedTimes++;let lt=$[C.__cacheKey];lt!==void 0&&($[C.__cacheKey].usedTimes--,lt.usedTimes===0&&O(M)),C.__cacheKey=rt,C.__webglTexture=$[rt].texture}return z}function Yt(C,M,z){return Math.floor(Math.floor(C/z)/M)}function Ue(C,M,z,tt){let rt=C.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,z,tt,M.data);else{rt.sort((yt,N)=>yt.start-N.start);let lt=0;for(let yt=1;yt<rt.length;yt++){let N=rt[lt],X=rt[yt],et=N.start+N.count,st=Yt(X.start,M.width,4),ut=Yt(N.start,M.width,4);X.start<=et+1&&st===ut&&Yt(X.start+X.count-1,M.width,4)===st?N.count=Math.max(N.count,X.start+X.count-N.start):(++lt,rt[lt]=X)}rt.length=lt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let yt=0,N=rt.length;yt<N;yt++){let X=rt[yt],et=Math.floor(X.start/4),st=Math.ceil(X.count/4),ut=et%M.width,dt=Math.floor(et/M.width),Pt=st,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(n.TEXTURE_2D,0,ut,dt,Pt,it,z,tt,M.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function xe(C,M,z){let tt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=n.TEXTURE_3D);let $=ue(C,M),rt=M.source;e.bindTexture(tt,C.__webglTexture,n.TEXTURE0+z);let lt=i.get(rt);if(rt.version!==lt.__version||$===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=Zt.getPrimaries(Zt.workingColorSpace),Vt=M.colorSpace===Ji?null:Zt.getPrimaries(M.colorSpace),Tt=M.colorSpace===Ji||it===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=T(M.image,!1,s.maxTextureSize);Z=Ct(M,Z);let at=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),N=y(M.internalFormat,at,yt,M.normalized,M.colorSpace,M.isVideoTexture);se(tt,M);let X,et=M.mipmaps,st=M.isVideoTexture!==!0,ut=lt.__version===void 0||$===!0,dt=rt.dataReady,Pt=w(M,Z);if(M.isDepthTexture)N=f(M.format===Fi,M.type),ut&&(st?e.texStorage2D(n.TEXTURE_2D,1,N,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,N,Z.width,Z.height,0,at,yt,null));else if(M.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(n.TEXTURE_2D,Pt,N,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)X=et[it],st?dt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,X.width,X.height,at,yt,X.data):e.texImage2D(n.TEXTURE_2D,it,N,X.width,X.height,0,at,yt,X.data);M.generateMipmaps=!1}else st?(ut&&e.texStorage2D(n.TEXTURE_2D,Pt,N,Z.width,Z.height),dt&&Ue(M,Z,at,yt)):e.texImage2D(n.TEXTURE_2D,0,N,Z.width,Z.height,0,at,yt,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,N,et[0].width,et[0].height,Z.depth);for(let it=0,Vt=et.length;it<Vt;it++)if(X=et[it],M.format!==Te)if(at!==null)if(st){if(dt)if(M.layerUpdates.size>0){let Tt=Al(X.width,X.height,M.format,M.type);for(let ft of M.layerUpdates){let Gt=X.data.subarray(ft*Tt/X.data.BYTES_PER_ELEMENT,(ft+1)*Tt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,ft,X.width,X.height,1,at,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,Z.depth,at,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,N,X.width,X.height,Z.depth,0,X.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,Z.depth,at,yt,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,N,X.width,X.height,Z.depth,0,at,yt,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(n.TEXTURE_2D,Pt,N,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)X=et[it],M.format!==Te?at!==null?st?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,X.width,X.height,at,X.data):e.compressedTexImage2D(n.TEXTURE_2D,it,N,X.width,X.height,0,X.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,X.width,X.height,at,yt,X.data):e.texImage2D(n.TEXTURE_2D,it,N,X.width,X.height,0,at,yt,X.data)}else if(M.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,N,Z.width,Z.height,Z.depth),dt)if(M.layerUpdates.size>0){let it=Al(Z.width,Z.height,M.format,M.type);for(let Vt of M.layerUpdates){let Tt=Z.data.subarray(Vt*it/Z.data.BYTES_PER_ELEMENT,(Vt+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Vt,Z.width,Z.height,1,at,yt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,yt,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Z.width,Z.height,Z.depth,0,at,yt,Z.data);else if(M.isData3DTexture)st?(ut&&e.texStorage3D(n.TEXTURE_3D,Pt,N,Z.width,Z.height,Z.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,yt,Z.data)):e.texImage3D(n.TEXTURE_3D,0,N,Z.width,Z.height,Z.depth,0,at,yt,Z.data);else if(M.isFramebufferTexture){if(ut)if(st)e.texStorage2D(n.TEXTURE_2D,Pt,N,Z.width,Z.height);else{let it=Z.width,Vt=Z.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,N,it,Vt,0,at,yt,null),it>>=1,Vt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),d.add(M),it.onpaint=Gt=>{let Se=Gt.changedElements;for(let ui of d)Se.includes(ui.image)&&(ui.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(Z)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let Tt=Math.ceil(Vt.width),ft=Math.ceil(Vt.height);if(Tt===0||ft===0)return;(ut||C.__width!==Tt||C.__height!==ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,ft,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Tt,C.__height=ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Tt,height:ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){let it=Ut(et[0]);e.texStorage2D(n.TEXTURE_2D,Pt,N,it.width,it.height)}for(let it=0,Vt=et.length;it<Vt;it++)X=et[it],st?dt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,at,yt,X):e.texImage2D(n.TEXTURE_2D,it,N,at,yt,X);M.generateMipmaps=!1}else if(st){if(ut){let it=Ut(Z);e.texStorage2D(n.TEXTURE_2D,Pt,N,it.width,it.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,yt,Z)}else e.texImage2D(n.TEXTURE_2D,0,N,at,yt,Z);R(M)&&M.mipmapsAutoUpdate===!0&&b(tt),lt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ni(C,M,z){if(M.image.length!==6)return;let tt=ue(C,M),$=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let rt=i.get($);if($.version!==rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+z);let lt=Zt.getPrimaries(Zt.workingColorSpace),K=M.colorSpace===Ji?null:Zt.getPrimaries(M.colorSpace),Z=M.colorSpace===Ji||lt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=M.isCompressedTexture||M.image[0].isCompressedTexture,yt=M.image[0]&&M.image[0].isDataTexture,N=[];for(let ft=0;ft<6;ft++)!at&&!yt?N[ft]=T(M.image[ft],!0,s.maxCubemapSize):N[ft]=yt?M.image[ft].image:M.image[ft],N[ft]=Ct(M,N[ft]);let X=N[0],et=r.convert(M.format,M.colorSpace),st=r.convert(M.type),ut=y(M.internalFormat,et,st,M.normalized,M.colorSpace),dt=M.isVideoTexture!==!0,Pt=rt.__version===void 0||tt===!0,it=$.dataReady,Vt=w(M,X);se(n.TEXTURE_CUBE_MAP,M);let Tt;if(M.isDepthTexture){if(ut=f(M.format===Fi,M.type),Pt)if(dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,X.width,X.height);else for(let ft=0;ft<6;ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,X.width,X.height,0,et,st,null)}else if(at){dt&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,ut,X.width,X.height);for(let ft=0;ft<6;ft++){Tt=N[ft].mipmaps;for(let Gt=0;Gt<Tt.length;Gt++){let Se=Tt[Gt];M.format!==Te?et!==null?dt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,Se.width,Se.height,et,Se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ut,Se.width,Se.height,0,Se.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,Se.width,Se.height,et,st,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ut,Se.width,Se.height,0,et,st,Se.data)}}}else{if(Tt=M.mipmaps,dt&&Pt){Tt.length>0&&Vt++;let ft=Ut(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,N[ft].width,N[ft].height,et,st,N[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,N[ft].width,N[ft].height,0,et,st,N[ft].data);for(let Gt=0;Gt<Tt.length;Gt++){let ui=Tt[Gt].image[ft].image;dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,ui.width,ui.height,et,st,ui.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ut,ui.width,ui.height,0,et,st,ui.data)}}else{dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,et,st,N[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,et,st,N[ft]);for(let Gt=0;Gt<Tt.length;Gt++){let Se=Tt[Gt];dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,et,st,Se.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ut,et,st,Se.image[ft])}}}R(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),rt.__version=$.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function de(C,M,z,tt,$,rt){let lt=r.convert(z.format,z.colorSpace),K=r.convert(z.type),Z=y(z.internalFormat,lt,K,z.normalized,z.colorSpace),at=i.get(M),yt=i.get(z);if(yt.__renderTarget=M,!at.__hasExternalTextures){let N=Math.max(1,M.width>>rt),X=Math.max(1,M.height>>rt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,rt,Z,N,X,M.depth,0,lt,K,null):e.texImage2D($,rt,Z,N,X,0,lt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ot(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,$,yt.__webglTexture,0,pe(M)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,$,yt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function hi(C,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let tt=M.depthTexture,$=tt&&tt.isDepthTexture?tt.type:null,rt=f(M.stencilBuffer,$),lt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(M),rt,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(M),rt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,rt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,C)}else{let tt=M.textures;for(let $=0;$<tt.length;$++){let rt=tt[$],lt=r.convert(rt.format,rt.colorSpace),K=r.convert(rt.type),Z=y(rt.internalFormat,lt,K,rt.normalized,rt.colorSpace);ot(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(M),Z,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(C,M,z){let tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(M.depthTexture);$.__renderTarget=M;let rt=tt?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||rt.width!==M.width||rt.height!==M.height)&&(rt.width=M.width,rt.height=M.height,M.depthTexture.needsUpdate=!0),tt?gt(M.depthTexture,0):mt(M.depthTexture,0);let lt=$.__webglTexture,K=pe(M),Z=tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,at=M.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ri)ot(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Z,lt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,at,Z,lt,0);else if(M.depthTexture.format===Fi)ot(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Z,lt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(C){let M=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",$)};tt.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=tt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Oe(M.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?Oe(M.__webglFramebuffer[0],C,0):Oe(M.__webglFramebuffer,C,0);else if(z){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=n.createRenderbuffer(),hi(M.__webglDepthbuffer[tt],C,!1);else{let $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),hi(M.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function si(C,M,z){let tt=i.get(C);M!==void 0&&de(tt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&je(C)}function ri(C){let M=C.texture,z=i.get(C),tt=i.get(M);C.addEventListener("dispose",P),L(C);let $=C.textures,rt=C.isWebGLCubeRenderTarget===!0,lt=$.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=M.version,a.memory.textures++),rt){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Z=0;Z<M.mipmaps.length;Z++)z.__webglFramebuffer[K][Z]=n.createFramebuffer()}else z.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)z.__webglFramebuffer[K]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(lt)for(let K=0,Z=$.length;K<Z;K++){let at=i.get($[K]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let Z=$[K];z.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let at=r.convert(Z.format,Z.colorSpace),yt=r.convert(Z.type),N=y(Z.internalFormat,at,yt,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),X=pe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,z.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),hi(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),se(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)de(z.__webglFramebuffer[K][Z],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else de(z.__webglFramebuffer[K],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let K=0,Z=$.length;K<Z;K++){let at=$[K],yt=i.get(at),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,yt.__webglTexture),se(N,at),de(z.__webglFramebuffer,C,at,n.COLOR_ATTACHMENT0+K,N,0),R(at)&&b(N)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),se(K,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)de(z.__webglFramebuffer[Z],C,M,n.COLOR_ATTACHMENT0,K,Z);else de(z.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,K,0);R(M)?b(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&je(C)}function U(C){let M=C.textures;for(let z=0,tt=M.length;z<tt;z++){let $=M[z];if(R($)&&$.mipmapsAutoUpdate===!0){let rt=_(C),lt=i.get($).__webglTexture;e.bindTexture(rt,lt),b(rt),e.unbindTexture()}}}let ai=[];function fe(C){if(C.samples>0){if(ot(C)===!1){let M=C.textures,z=C.width,tt=C.height,$=n.COLOR_BUFFER_BIT,rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(C),K=M.length>1;if(K)for(let at=0;at<M.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<M.length;at++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(M[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,z,tt,0,0,z,tt,$,n.NEAREST),o===!0&&(ai.length=0,ai.push(n.COLOR_ATTACHMENT0+at),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ai.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ai))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let at=0;at<M.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(M[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function pe(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ct(C,M){let z=C.colorSpace,tt=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==An&&z!==Ji&&(Zt.getTransfer(z)===ne?(tt!==Te||$!==Je)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",z)),M}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=Q,this.getTextureUnits=xt,this.setTextureUnits=_t,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=Et,this.setTextureCube=gt,this.rebindTextures=si,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ot,this.dispose=k}function J0(n,t){function e(i,s=Ji){let r,a=Zt.getTransfer(s);if(i===Je)return n.UNSIGNED_BYTE;if(i===va)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ml)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qs)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fl)return n.BYTE;if(i===pl)return n.SHORT;if(i===un)return n.UNSIGNED_SHORT;if(i===ga)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===$e)return n.FLOAT;if(i===ke)return n.HALF_FLOAT;if(i===gl)return n.ALPHA;if(i===Xs)return n.RGB;if(i===Te)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Un)return n.RED;if(i===_a)return n.RED_INTEGER;if(i===dn)return n.RG;if(i===ya)return n.RG_INTEGER;if(i===ds)return n.RGBA_INTEGER;if(i===Ys||i===Ks||i===Zs||i===Js)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===ba||i===Sa||i===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Aa||i===Ea||i===Ra||i===Ca||i===$s||i===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===Aa)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ra)return r.COMPRESSED_R11_EAC;if(i===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$s)return r.COMPRESSED_RG11_EAC;if(i===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ia||i===La||i===Na||i===Da||i===Fa||i===Ua||i===Oa||i===Ba||i===ka||i===za||i===Va||i===Ga||i===Ha||i===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===La)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ka)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===za)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ga)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Xa||i===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ka||i===Za||i===js||i===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ii({vertexShader:$0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,g=null,v=null,x=typeof XRWebGLBinding<"u",p=new Vl,m={},T=e.getContextAttributes(),R=null,b=null,_=[],y=[],f=new kt,w=null,L=null,E=new De;E.viewport=new ee;let A=new De;A.viewport=new ee;let P=[E,A],I=new ua,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=_[J];return mt===void 0&&(mt=new rs,_[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=_[J];return mt===void 0&&(mt=new rs,_[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=_[J];return mt===void 0&&(mt=new rs,_[J]=mt),mt.getHandSpace()};function H(J){let mt=y.indexOf(J.inputSource);if(mt===-1)return;let Mt=_[mt];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||a),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",j);for(let J=0;J<_.length;J++){let mt=y[J];mt!==null&&(y[J]=null,_[J].disconnect(mt))}F=null,k=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(R),g=null,u=null,d=null,s=null,b=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(f.width,f.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Et=null,gt=null;T.depth&&(gt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=T.stencil?Fi:Ri,Et=T.stencil?Fn:ii);let Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new me(u.textureWidth,u.textureHeight,{format:Te,type:Je,depthTexture:new yi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new me(g.framebufferWidth,g.framebufferHeight,{format:Te,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(J){for(let mt=0;mt<J.removed.length;mt++){let Mt=J.removed[mt],Et=y.indexOf(Mt);Et>=0&&(y[Et]=null,_[Et].disconnect(Mt))}for(let mt=0;mt<J.added.length;mt++){let Mt=J.added[mt],Et=y.indexOf(Mt);if(Et===-1){for(let Bt=0;Bt<_.length;Bt++)if(Bt>=y.length){y.push(Mt),Et=Bt;break}else if(y[Bt]===null){y[Bt]=Mt,Et=Bt;break}if(Et===-1)break}let gt=_[Et];gt&&gt.connect(Mt)}}function q(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,Mt=J.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),I.near=A.near=E.near=mt,I.far=A.far=E.far=Mt,(F!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,k=I.far),I.layers.mask=J.layers.mask|6,E.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let Et=J.parent,gt=I.cameras;q(I,Et);for(let Bt=0;Bt<gt.length;Bt++)q(gt[Bt],Et);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,I,Et)};function Q(J,mt,Mt){Mt===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&g===null))return o},this.setFoveation=function(J){o=J,u!==null&&(u.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let xt=null;function _t(J,mt){if(h=mt.getViewerPose(c||a),v=mt,h!==null){let Mt=h.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let Et=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Et=!0);for(let Rt=0;Rt<Mt.length;Rt++){let se=Mt[Rt],ue=null;if(g!==null)ue=g.getViewport(se);else{let Ue=d.getViewSubImage(u,se);ue=Ue.viewport,Rt===0&&(t.setRenderTargetTextures(b,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(b))}let Yt=P[Rt];Yt===void 0&&(Yt=new De,Yt.layers.enable(Rt),Yt.viewport=new ee,P[Rt]=Yt),Yt.matrix.fromArray(se.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(se.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Rt===0&&(I.matrix.copy(Yt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Et===!0&&I.cameras.push(Yt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Rt=d.getDepthInformation(Mt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Rt=0;Rt<Mt.length;Rt++){let se=Mt[Rt].camera;if(se){let ue=m[se];ue||(ue=new Fs,m[se]=ue);let Yt=d.getCameraImage(se);ue.sourceTexture=Yt}}}}for(let Mt=0;Mt<_.length;Mt++){let Et=y[Mt],gt=_[Mt];Et!==null&&gt!==void 0&&gt.update(Et,mt,c||a)}xt&&xt(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),v=null}let qt=new qh;qt.setAnimationLoop(_t),this.setAnimationLoop=function(J){xt=J},this.dispose=function(){}}},Q0=new Ot,eu=new Nt;eu.set(-1,0,0,0,1,0,0,0,1);function tg(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Sl(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,R,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&g(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?o(p,m,T,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ce&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ce&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=t.get(m),R=T.envMap,b=T.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(eu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,T,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,T){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ce&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let T=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eg(n,t,e,i){let s={},r={};function a(T,R){let b=R.program;i.uniformBlockBinding(T,b,s[T.id])}function l(T,R){let b=s[T.id];b===void 0&&(v(T),b=o(T),s[T.id]=b,T.addEventListener("dispose",p));let _=R.program;i.updateUBOMapping(T,_);let y=t.render.frame;r[T.id]!==y&&(c(T),r[T.id]=y)}function o(T){let R=n.createBuffer(),b=T.__size,_=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(T){let R=s[T.id],b=T.uniforms,_=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let y=0,f=b.length;y<f;y++){let w=b[y];if(Array.isArray(w))for(let L=0,E=w.length;L<E;L++)h(w[L],y,L,_);else h(w,y,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(T,R,b,_){if(u(T,R,b,_)===!0){let y=T.__offset,f=T.value;if(Array.isArray(f)){let w=0;for(let L=0;L<f.length;L++){let E=f[L],A=x(E,!0);d(E,T.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,T.__data)}}function d(T,R,b){typeof T=="number"||typeof T=="boolean"?R[b]=T:T.isMatrix3?(R[b]=T.elements[0],R[b+1]=T.elements[1],R[b+2]=T.elements[2],R[b+3]=0,R[b+4]=T.elements[3],R[b+5]=T.elements[4],R[b+6]=T.elements[5],R[b+7]=0,R[b+8]=T.elements[6],R[b+9]=T.elements[7],R[b+10]=T.elements[8],R[b+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-b),b):T.toArray(R,b)}function u(T,R,b,_){let y=T.value,f=R+"_"+b;if(Array.isArray(y)){_[f]===void 0&&(_[f]=[]);let w=_[f],L=!1;for(let E=0;E<y.length;E++)g(y[E],w,E)===!0&&(L=!0);return L}return g(y,_,f)}function g(T,R,b){if(R[b]===void 0)return typeof T=="number"||typeof T=="boolean"?R[b]=T:ArrayBuffer.isView(T)?R[b]=T.slice():R[b]=T.clone(),!0;{let _=R[b];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return R[b]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(_.equals(T)===!1)return _.copy(T),!0}}return!1}function v(T){let R=T.uniforms,b=0,_=16;for(let f=0,w=R.length;f<w;f++){let L=Array.isArray(R[f])?R[f]:[R[f]];for(let E=0,A=L.length;E<A;E++){let P=L[E],I=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(R[f])||Array.isArray(P.value),k=b;for(let O=0,j=I.length;O<j;O++){let q=I[O],Q=x(q,F),xt=b%_,_t=xt%Q.boundary,qt=xt+_t;b+=_t,qt!==0&&_-qt<Q.storage&&(b+=_-qt),O===0&&(k=b),b+=Q.storage}let H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((b-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let y=b%_;return y>0&&(b+=_-y),T.__size=b,T.__cache={},this}function x(T,R){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=16,b.storage=48):T.isMatrix4?(b.boundary=16,b.storage=64):T.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(b.boundary=16,b.storage=T.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(T){let R=T.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let T in s)n.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:m}}var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function ng(){return Ui===null&&(Ui=new Cn(ig,16,16,dn,ke),Ui.name="DFG_LUT",Ui.minFilter=Me,Ui.magFilter=Me,Ui.wrapS=Ai,Ui.wrapT=Ai,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var no=class{constructor(t={}){let{canvas:e=gh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Je}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let x=g,p=new Set([ds,ya,_a]),m=new Set([Je,ii,un,Fn,va,xa]),T=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,y=null,f=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,P=null,I=null,F=null,k=null;this._outputColorSpace=Ze;let H=0,O=0,j=null,q=-1,Q=null,xt=new ee,_t=new ee,qt=null,J=new jt(0),mt=0,Mt=e.width,Et=e.height,gt=1,Bt=null,be=null,Rt=new ee(0,0,Mt,Et),se=new ee(0,0,Mt,Et),ue=!1,Yt=new Pn,Ue=new $r,xe=!1,ni=!1,de=new Ot,hi=new B,Oe=new ee,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},si=!1;function ri(){return j===null?gt:1}let U=i;function ai(S,D){return e.getContext(S,D)}let fe,pe,ot,Ae,Ct,Ut,C,M,z,tt,$,rt,lt,K,Z,at,yt,N,X,et,st,ut,dt;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let D="webgl2";if(U=ai(D,S),U===null)throw ai(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(S){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),It("WebGLRenderer: "+S.message),S}function Pt(){fe=new pm(U),fe.init(),st=new J0(U,fe),pe=new nm(U,fe,t,st),ot=new K0(U,fe),pe.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),I=U.createFramebuffer(),F=U.createFramebuffer(),k=U.createFramebuffer(),Ae=new vm(U),Ct=new D0,Ut=new Z0(U,fe,ot,Ct,pe,st,Ae),C=new fm(E),M=new md(U),ut=new em(U,M),z=new mm(U,M,Ae,ut),tt=new _m(U,z,M,ut,Ae),N=new xm(U,pe,Ut),Z=new sm(Ct),$=new N0(E,C,fe,pe,ut,Z),rt=new tg(E,Ct),lt=new U0,K=new G0(fe),yt=new tm(E,C,ot,tt,v,o),at=new Y0(E,tt,pe),dt=new eg(U,Ae,pe,ot),X=new im(U,fe,Ae),et=new gm(U,fe,Ae),Ae.programs=$.programs,E.capabilities=pe,E.extensions=fe,E.properties=Ct,E.renderLists=lt,E.shadowMap=at,E.state=ot,E.info=Ae}x!==Je&&(L=new Mm(x,e.width,e.height,l,s,r));let it=new Gl(E,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S===void 0||S===gt||(gt=S,this.setSize(Mt,Et,!1))},this.getSize=function(S){return S.set(Mt,Et)},this.setSize=function(S,D,W=!0){if(it.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=S,Et=D,e.width=Math.floor(S*gt),e.height=Math.floor(D*gt),W===!0&&(e.style.width=S+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Mt*gt,Et*gt).floor()},this.setDrawingBufferSize=function(S,D,W){Mt=S,Et=D,gt=W,e.width=Math.floor(S*W),e.height=Math.floor(D*W),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(x===Je){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(xt)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,D,W,V){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,D,W,V),ot.viewport(xt.copy(Rt).multiplyScalar(ri()).round())},this.getScissor=function(S){return S.copy(se)},this.setScissor=function(S,D,W,V){S.isVector4?se.set(S.x,S.y,S.z,S.w):se.set(S,D,W,V),ot.scissor(_t.copy(se).multiplyScalar(ri()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(S){ot.setScissorTest(ue=S)},this.setOpaqueSort=function(S){Bt=S},this.setTransparentSort=function(S){be=S},this.getClearColor=function(S){return S.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,W=!0){let V=0;if(S){let G=!1;if(j!==null){let ct=j.texture.format;G=p.has(ct)}if(G){let ct=j.texture.type,bt=m.has(ct),ht=yt.getClearColor(),vt=yt.getClearAlpha(),At=ht.r,Dt=ht.g,Kt=ht.b;bt?(T[0]=At,T[1]=Dt,T[2]=Kt,T[3]=vt,U.clearBufferuiv(U.COLOR,0,T)):(R[0]=At,R[1]=Dt,R[2]=Kt,R[3]=vt,U.clearBufferiv(U.COLOR,0,R))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),L!==null&&L.dispose(),yt.dispose(),lt.dispose(),K.dispose(),Ut.dispose(),Ct.dispose(),C.dispose(),tt.dispose(),z.dispose(),ut.dispose(),dt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",ac),it.removeEventListener("sessionend",oc),xn.stop()};function Vt(S){S.preventDefault(),Ml("WebGLRenderer: Context Lost."),A=!0}function Tt(){Ml("WebGLRenderer: Context Restored."),A=!1;let S=Ae.autoReset,D=at.enabled,W=at.autoUpdate,V=at.needsUpdate,G=at.type;Pt(),Ae.autoReset=S,at.enabled=D,at.autoUpdate=W,at.needsUpdate=V,at.type=G}function ft(S){It("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){let D=S.target;D.removeEventListener("dispose",Gt),Se(D)}function Se(S){ui(S),Ct.remove(S)}function ui(S){let D=Ct.get(S).programs;D!==void 0&&(D.forEach(function(W){$.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,W,V,G,ct){D===null&&(D=je);let bt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=Su(S,D,W,V,G);ot.setMaterial(V,bt);let vt=W.index,At=1;if(V.wireframe===!0){if(vt=z.getWireframeAttribute(W),vt===void 0)return;At=2}let Dt=W.drawRange,Kt=W.attributes.position,wt=Dt.start*At,Wt=(Dt.start+Dt.count)*At;ct!==null&&(wt=Math.max(wt,ct.start*At),Wt=Math.min(Wt,(ct.start+ct.count)*At)),vt!==null?(wt=Math.max(wt,0),Wt=Math.min(Wt,vt.count)):Kt!=null&&(wt=Math.max(wt,0),Wt=Math.min(Wt,Kt.count));let _e=Wt-wt;if(_e<0||_e===1/0)return;ut.setup(G,V,ht,W,vt);let le,re=X;if(vt!==null&&(le=M.get(vt),re=et,re.setIndex(le)),G.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*ri()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(G.isLine){let ze=V.linewidth;ze===void 0&&(ze=1),ot.setLineWidth(ze*ri()),G.isLineSegments?re.setMode(U.LINES):G.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else G.isPoints?re.setMode(U.POINTS):G.isSprite&&re.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ze=G._multiDrawStarts,St=G._multiDrawCounts,Ke=G._multiDrawCount,ie=vt?M.get(vt).bytesPerElement:1,_n=Ct.get(V).currentProgram.getUniforms();for(let Ve=0;Ve<Ke;Ve++)_n.setValue(U,"_gl_DrawID",Ve),re.render(ze[Ve]/ie,St[Ve])}else if(G.isInstancedMesh)re.renderInstances(wt,_e,G.count);else if(W.isInstancedBufferGeometry){let ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,St=Math.min(W.instanceCount,ze);re.renderInstances(wt,_e,St)}else re.render(wt,_e)};function rc(S,D,W,V){P!==null&&S.isNodeMaterial&&P.setObject(V,S),xe===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===Pe&&S.forceSinglePass===!1?(S.side=Ce,S.needsUpdate=!0,_s(S,D,V),S.side=Li,S.needsUpdate=!0,_s(S,D,V),S.side=Pe):_s(S,D,V)}this.compile=function(S,D,W=null){W===null&&(W=S),P!==null&&P.renderStart(S,D,W),y=K.get(W),y.init(D),w.push(y),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),ni=this.localClippingEnabled,xe=Z.init(this.clippingPlanes,ni),xe===!0&&Z.setGlobalState(this.clippingPlanes,D),P!==null&&at.render(y.state.shadowsArray,W,D);let V=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let ht=ct[bt];rc(ht,W,D,G),V.add(ht)}else rc(ct,W,D,G),V.add(ct)}),y=w.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(S,D,W=null){let V=this.compile(S,D,W);return new Promise(G=>{function ct(){if(V.forEach(function(bt){let vt=Ct.get(bt).currentProgram;(vt===void 0||vt.isReady())&&V.delete(bt)}),V.size===0){G(S);return}setTimeout(ct,10)}fe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let bo=null;function Mu(S){bo&&bo(S)}function ac(){xn.stop()}function oc(){xn.start()}let xn=new qh;xn.setAnimationLoop(Mu),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(S){bo=S,it.setAnimationLoop(S),S===null?xn.stop():xn.start()},it.addEventListener("sessionstart",ac),it.addEventListener("sessionend",oc),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(S,D);let W=it.enabled===!0&&it.isPresenting===!0,V=L!==null&&(j===null||W)&&L.begin(E,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,D,j),y=K.get(S,w.length),y.init(D),y.state.textureUnits=Ut.getTextureUnits(),w.push(y),de.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ue.setFromArrayCamera(D):Yt.setFromProjectionMatrix(de,li,D.reversedDepth),ni=this.localClippingEnabled,xe=Z.init(this.clippingPlanes,ni),_=lt.get(S,f.length),_.init(),f.push(_),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let bt=E.xr.getDepthSensingMesh();bt!==null&&So(bt,D,-1/0,E.sortObjects)}So(S,D,0,E.sortObjects),_.finish(),P!==null&&P.updateLights(y.state.lightsArray),E.sortObjects===!0&&_.sort(Bt,be),si=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,si&&yt.addToRenderList(_,S),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Z.beginShadows();let G=y.state.shadowsArray;if(at.render(G,S,D),xe===!0&&Z.endShadows(),(V&&L.hasRenderPass())===!1){let bt=_.opaque,ht=_.transmissive;if(y.setupLights(),D.isArrayCamera){let vt=D.cameras;if(ht.length>0)for(let At=0,Dt=vt.length;At<Dt;At++){let Kt=vt[At];cc(bt,ht,S,Kt)}si&&yt.render(S);for(let At=0,Dt=vt.length;At<Dt;At++){let Kt=vt[At];lc(_,S,Kt,Kt.viewport)}}else ht.length>0&&cc(bt,ht,S,D),si&&yt.render(S),lc(_,S,D)}j!==null&&O===0&&(Ut.updateMultisampleRenderTarget(j),Ut.updateRenderTargetMipmap(j)),V&&L.end(E),S.isScene===!0&&S.onAfterRender(E,S,D),ut.resetDefaultState(),q=-1,Q=null,w.pop(),w.length>0?(y=w[w.length-1],Ut.setTextureUnits(y.state.textureUnits),xe===!0&&Z.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?_=f[f.length-1]:_=null,P!==null&&P.renderEnd()};function So(S,D,W,V){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let bt=D.isArrayCamera?Ue:Yt;if(!S.frustumCulled||S.intersectsFrustum(bt)){V&&Oe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(de);let ht=tt.update(S),vt=S.material;vt.visible&&_.push(S,ht,vt,W,Oe.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let bt=D.isArrayCamera?Ue:Yt;if(!S.frustumCulled||S.intersectsFrustum(bt)){let ht=tt.update(S),vt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Oe.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Oe.copy(ht.boundingSphere.center)),Oe.applyMatrix4(S.matrixWorld).applyMatrix4(de)),Array.isArray(vt)){let At=ht.groups;for(let Dt=0,Kt=At.length;Dt<Kt;Dt++){let wt=At[Dt],Wt=vt[wt.materialIndex];Wt&&Wt.visible&&_.push(S,ht,Wt,W,Oe.z,wt,D)}}else vt.visible&&_.push(S,ht,vt,W,Oe.z,null,D)}}}let ct=S.children;for(let bt=0,ht=ct.length;bt<ht;bt++)So(ct[bt],D,W,V)}function lc(S,D,W,V){let{opaque:G,transmissive:ct,transparent:bt}=S;y.setupLightsView(W),xe===!0&&Z.setGlobalState(E.clippingPlanes,W),V&&ot.viewport(xt.copy(V)),G.length>0&&ar(G,D,W),ct.length>0&&ar(ct,D,W),bt.length>0&&ar(bt,D,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function cc(S,D,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let wt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new me(1,1,{generateMipmaps:!0,type:wt?ke:Je,minFilter:Zi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ct=y.state.transmissionRenderTarget[V.id],bt=V.viewport||xt;ct.setSize(bt.z*E.transmissionResolutionScale,bt.w*E.transmissionResolutionScale);let ht=E.getRenderTarget(),vt=E.getActiveCubeFace(),At=E.getActiveMipmapLevel();E.setRenderTarget(ct),E.getClearColor(J),mt=E.getClearAlpha(),mt<1&&E.setClearColor(16777215,.5),E.clear(),si&&yt.render(W);let Dt=E.toneMapping;E.toneMapping=Di;let Kt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),xe===!0&&Z.setGlobalState(E.clippingPlanes,V),ar(S,W,V),Ut.updateMultisampleRenderTarget(ct),Ut.updateRenderTargetMipmap(ct),fe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Wt=0,_e=D.length;Wt<_e;Wt++){let le=D[Wt],{object:re,geometry:ze,material:St,group:Ke}=le;if(St.side===Pe&&re.layers.test(V.layers)){let ie=St.side;St.side=Ce,St.needsUpdate=!0,hc(re,W,V,ze,St,Ke),St.side=ie,St.needsUpdate=!0,wt=!0}}wt===!0&&(Ut.updateMultisampleRenderTarget(ct),Ut.updateRenderTargetMipmap(ct))}E.setRenderTarget(ht,vt,At),E.setClearColor(J,mt),Kt!==void 0&&(V.viewport=Kt),E.toneMapping=Dt}function ar(S,D,W){let V=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ct=S.length;G<ct;G++){let bt=S[G],{object:ht,geometry:vt,group:At}=bt,Dt=bt.material;Dt.allowOverride===!0&&V!==null&&(Dt=V),ht.layers.test(W.layers)&&hc(ht,D,W,vt,Dt,At)}}function hc(S,D,W,V,G,ct){P!==null&&G.isNodeMaterial&&P.setObject(S,G),S.onBeforeRender(E,D,W,V,G,ct),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(E,D,W,V,S,ct),G.transparent===!0&&G.side===Pe&&G.forceSinglePass===!1?(G.side=Ce,G.needsUpdate=!0,E.renderBufferDirect(W,D,V,G,S,ct),G.side=Li,G.needsUpdate=!0,E.renderBufferDirect(W,D,V,G,S,ct),G.side=Pe):E.renderBufferDirect(W,D,V,G,S,ct),S.onAfterRender(E,D,W,V,G,ct)}function uc(S){let D=0;for(let W of S)W.texture!==null&&D++;return D}function _s(S,D,W){D.isScene!==!0&&(D=je);let V=Ct.get(S),G=y.state.lights,ct=y.state.shadowsArray,bt=G.state.version,ht=$.getParameters(S,G.state,ct,D,W,y.state.lightProbeGridArray),vt=$.getProgramCacheKey(ht),At=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=C.get(S.envMap||V.environment,Dt),V.envMapRotation=V.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,At===void 0&&(S.addEventListener("dispose",Gt),At=new Map,V.programs=At,V.programVariants=new Map);let Kt=At.get(vt);if(Kt!==void 0){if(V.currentProgram===Kt&&V.lightsStateVersion===bt)return fc(S,ht),Kt}else ht.uniforms=$.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,W,ht),S.onBeforeCompile(ht,E),Kt=$.acquireProgram(ht,vt),At.set(vt,Kt),V.uniforms=ht.uniforms;let wt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=Z.uniform),fc(S,ht),V.needsLights=Tu(S),V.lightsStateVersion=bt,V.needsLights&&(wt.ambientLightColor.value=G.state.ambient,wt.sunLights.value=G.state.sun,wt.sunLightShadows.value=G.state.sunShadow,wt.directionalLights.value=G.state.directional,wt.directionalLightShadows.value=G.state.directionalShadow,wt.spotLights.value=G.state.spot,wt.spotLightShadows.value=G.state.spotShadow,wt.rectAreaLights.value=G.state.rectArea,wt.ltc_1.value=G.state.rectAreaLTC1,wt.ltc_2.value=G.state.rectAreaLTC2,wt.pointLights.value=G.state.point,wt.pointLightShadows.value=G.state.pointShadow,wt.hemisphereLights.value=G.state.hemi,wt.sunShadowMatrix.value=G.state.sunShadowMatrix,wt.sunShadowCascade.value=G.state.sunShadowCascade,wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,wt.spotLightMatrix.value=G.state.spotLightMatrix,wt.spotLightMap.value=G.state.spotLightMap,wt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=uc(y.state.lightProbeGridArray),V.currentProgram=Kt,V.uniformsList=null,Kt}function bu(S,D,W,V,G){let ct=Ct.get(S),bt=ct.currentProgram.id+","+V+","+G,ht=ct.programVariants.get(bt);return ht===void 0?(ht=_s(S,D,W),ct.programVariants.set(bt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=V,ct.toneMapping=G),ht}function dc(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=fs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function fc(S,D){let W=Ct.get(S);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Su(S,D,W,V,G){D.isScene!==!0&&(D=je),Ut.resetTextureUnits();let ct=D.fog,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,ht=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Zt.workingColorSpace,vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,At=C.get(V.envMap||bt,vt),Dt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!W.morphAttributes.position,Wt=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color,le=Di;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(le=E.toneMapping);let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ze=re!==void 0?re.length:0,St=Ct.get(V),Ke=y.state.lights;if(xe===!0&&(ni===!0||S!==Q)){let ce=S===Q&&V.id===q;Z.setState(V,S,ce)}let ie=!1,_n=!1;V.version===St.__version?St.needsLights&&St.lightsStateVersion!==Ke.state.version||G.isBatchedMesh&&St.batching===!1||!G.isBatchedMesh&&St.batching===!0||G.isBatchedMesh&&St.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&St.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&St.instancing===!1||!G.isInstancedMesh&&St.instancing===!0||G.isSkinnedMesh&&St.skinning===!1||!G.isSkinnedMesh&&St.skinning===!0||G.isInstancedMesh&&St.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&St.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&St.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&St.instancingMorph===!1&&G.morphTexture!==null||St.envMap!==At||V.fog===!0&&St.fog!==ct||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Z.numPlanes||St.numIntersection!==Z.numIntersection)||St.vertexAlphas!==Dt||St.vertexTangents!==Kt||St.morphTargets!==wt||St.morphNormals!==Wt||St.morphColors!==_e||St.morphTargetsCount!==ze||St.numLightProbeGrids!==uc(y.state.lightProbeGridArray)?ie=!0:(St.outputColorSpace!==ht||St.toneMapping!==le)&&(_n=!0):(ie=!0,St.__version=V.version);let Ve=St.currentProgram;(ie===!0||_n===!0)&&(Ve=_n===!0?bu(V,D,G,ht,le):_s(V,D,G),P&&V.isNodeMaterial&&P.onUpdateProgram(V,Ve,St));let or=!1,$i=!1,yn=!1,Qt=Ve.getUniforms(),Ne=St.uniforms;if(ot.useProgram(Ve.program)&&(or=!0,$i=!0,yn=!0),V.id!==q&&(q=V.id,$i=!0),or||Q!==S){ot.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Qt.setValue(U,"projectionMatrix",S.projectionMatrix),Qt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Ee=Qt.map.cameraPosition;Ee!==void 0&&Ee.setValue(U,hi.setFromMatrixPosition(S.matrixWorld)),pe.logarithmicDepthBuffer&&Qt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Qt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,$i=!0,yn=!0)}if(St.needsLights&&(Ke.state.sunShadowMap.length>0&&Qt.setValue(U,"sunShadowMap",Ke.state.sunShadowMap,Ut),Ke.state.directionalShadowMap.length>0&&Qt.setValue(U,"directionalShadowMap",Ke.state.directionalShadowMap,Ut),Ke.state.spotShadowMap.length>0&&Qt.setValue(U,"spotShadowMap",Ke.state.spotShadowMap,Ut),Ke.state.pointShadowMap.length>0&&Qt.setValue(U,"pointShadowMap",Ke.state.pointShadowMap,Ut)),G.isSkinnedMesh){Qt.setOptional(U,G,"bindMatrix"),Qt.setOptional(U,G,"bindMatrixInverse");let ce=G.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Qt.setValue(U,"boneTexture",ce.boneTexture,Ut))}G.isBatchedMesh&&(Qt.setOptional(U,G,"batchingTexture"),Qt.setValue(U,"batchingTexture",G._matricesTexture,Ut),Qt.setOptional(U,G,"batchingIdTexture"),Qt.setValue(U,"batchingIdTexture",G._indirectTexture,Ut),Qt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Qt.setValue(U,"batchingColorTexture",G._colorsTexture,Ut));let di=W.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&N.update(G,W,Ve),($i||St.receiveShadow!==G.receiveShadow)&&(St.receiveShadow=G.receiveShadow,Qt.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Ne.envMapIntensity.value=D.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=ng()),$i){if(Qt.setValue(U,"toneMappingExposure",E.toneMappingExposure),St.needsLights&&wu(Ne,yn),ct&&V.fog===!0&&rt.refreshFogUniforms(Ne,ct),rt.refreshMaterialUniforms(Ne,V,gt,Et,y.state.transmissionRenderTarget[S.id]),St.needsLights&&St.numLightProbeGrids>0){let ce=b,Ee=0;for(let Si of y.state.lightProbeGridArray)Si.texture!==null&&(ce.textures[Ee]=Si.texture,ce.min[Ee]=Si.boundingBox.min,ce.max[Ee]=Si.boundingBox.max,ce.resolution[Ee]=Si.resolution,ce.intensity[Ee]=Si.intensity,Ee++);for(let Si in ce)ce[Si].length=Ee;Ne.probesSH.value=ce.textures,Ne.probesMin.value=ce.min,Ne.probesMax.value=ce.max,Ne.probesResolution.value=ce.resolution,Ne.probesIntensity.value=ce.intensity}fs.upload(U,dc(St),Ne,Ut)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fs.upload(U,dc(St),Ne,Ut),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Qt.setValue(U,"center",G.center),Qt.setValue(U,"modelViewMatrix",G.modelViewMatrix),Qt.setValue(U,"normalMatrix",G.normalMatrix),Qt.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let ce=V.uniformsGroups;for(let Ee=0,Si=ce.length;Ee<Si;Ee++){let mc=ce[Ee];dt.update(mc,Ve),dt.bind(mc,Ve)}}return Ve}function wu(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Tu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,D,W){let V=Ct.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ct.get(S.texture).__webglTexture=D,Ct.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let W=Ct.get(S);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,W=0){j=S,H=D,O=W;let V=null,G=!1,ct=!1;if(S){let ht=Ct.get(S);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),xt.copy(S.viewport),_t.copy(S.scissor),qt=S.scissorTest,ot.viewport(xt),ot.scissor(_t),ot.setScissorTest(qt),q=-1;return}else if(ht.__webglFramebuffer===void 0)Ut.setupRenderTarget(S);else if(ht.__hasExternalTextures)Ut.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(ht.__boundDepthTexture!==Dt){if(Dt!==null&&Ct.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ct=!0);let At=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(At[D])?V=At[D][W]:V=At[D],G=!0):S.samples>0&&Ut.useMultisampledRTT(S)===!1?V=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(At)?V=At[W]:V=At,xt.copy(S.viewport),_t.copy(S.scissor),qt=S.scissorTest}else xt.copy(Rt).multiplyScalar(gt).round(),_t.copy(se).multiplyScalar(gt).round(),qt=ue;if(W!==0&&(V=I),ot.bindFramebuffer(U.FRAMEBUFFER,V)&&ot.drawBuffers(S,V),ot.viewport(xt),ot.scissor(_t),ot.setScissorTest(qt),G){let ht=Ct.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,W)}else if(ct){let ht=D;for(let vt=0;vt<S.textures.length;vt++){let At=Ct.get(S.textures[vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+vt,At.__webglTexture,W,ht)}}else if(S!==null&&W!==0){let ht=Ct.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,W)}q=-1};function pc(S){let D=Ct.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=pe.textureFormatReadable(S.format),D.__typeReadable=pe.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,W,V,G,ct,bt,ht=0){if(!(S&&S.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),Array.isArray(vt)&&(vt=vt[0]),vt){let At=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,vt);try{let Dt=S.textures[ht],Kt=Dt.format,wt=Dt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Wt=pc(Dt);if(Wt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-V&&W>=0&&W<=S.height-G&&U.readPixels(D,W,V,G,st.convert(Kt),st.convert(wt),ct)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,D,W,V,G,ct,bt,ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(D>=0&&D<=S.width-V&&W>=0&&W<=S.height-G){let At=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,vt);let Dt=S.textures[ht],Kt=Dt.format,wt=Dt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Wt=pc(Dt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(D,W,V,G,st.convert(Kt),st.convert(wt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,At);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xh(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_e),U.deleteSync(le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,W=0){let V=Math.pow(2,-W),G=Math.floor(S.image.width*V),ct=Math.floor(S.image.height*V),bt=D!==null?D.x:0,ht=D!==null?D.y:0;Ut.setTexture2D(S,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,bt,ht,G,ct),ot.unbindTexture()},this.copyTextureToTexture=function(S,D,W=null,V=null,G=0,ct=0){let bt,ht,vt,At,Dt,Kt,wt,Wt,_e,le=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(W!==null)bt=W.max.x-W.min.x,ht=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,At=W.min.x,Dt=W.min.y,Kt=W.isBox3?W.min.z:0;else{let Qt=Math.pow(2,-G);bt=Math.floor(S.width*Qt),ht=Math.floor(S.height*Qt),S.isDataArrayTexture?vt=le.depth:S.isData3DTexture?vt=Math.floor(le.depth*Qt):vt=1,At=0,Dt=0,Kt=0}V!==null?(wt=V.x,Wt=V.y,_e=V.z):(wt=0,Wt=0,_e=0);let re=st.convert(D.format),ze=st.convert(D.type),St;D.isData3DTexture?(Ut.setTexture3D(D,0),St=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ut.setTexture2DArray(D,0),St=U.TEXTURE_2D_ARRAY):(Ut.setTexture2D(D,0),St=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Ke=ot.getParameter(U.UNPACK_ROW_LENGTH),ie=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),_n=ot.getParameter(U.UNPACK_SKIP_PIXELS),Ve=ot.getParameter(U.UNPACK_SKIP_ROWS),or=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,At),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Dt),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);let $i=S.isDataArrayTexture||S.isData3DTexture,yn=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Qt=Ct.get(S),Ne=Ct.get(D),di=Ct.get(Qt.__renderTarget),ce=Ct.get(Ne.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,di.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Ee=0;Ee<vt;Ee++)$i&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,G,Kt+Ee),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(D).__webglTexture,ct,_e+Ee)),U.blitFramebuffer(At,Dt,At+bt,Dt+ht,wt,Wt,wt+bt,Wt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Ct.has(S)){let Qt=Ct.get(S),Ne=Ct.get(D);ot.bindFramebuffer(U.READ_FRAMEBUFFER,F),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let di=0;di<vt;di++)$i?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,G,Kt+di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,G),yn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.__webglTexture,ct,_e+di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,ct),G!==0?U.blitFramebuffer(At,Dt,At+bt,Dt+ht,wt,Wt,wt+bt,Wt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):yn?U.copyTexSubImage3D(St,ct,wt,Wt,_e+di,At,Dt,bt,ht):U.copyTexSubImage2D(St,ct,wt,Wt,At,Dt,bt,ht);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yn?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(St,ct,wt,Wt,_e,bt,ht,vt,re,ze,le.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(St,ct,wt,Wt,_e,le.width,le.height,vt,re,le.data):U.texSubImage3D(St,ct,wt,Wt,_e,bt,ht,vt,re,ze,le):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,wt,Wt,bt,ht,re,ze,le.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,wt,Wt,le.width,le.height,re,le.data):U.texSubImage2D(U.TEXTURE_2D,ct,wt,Wt,bt,ht,re,ze,le);ot.pixelStorei(U.UNPACK_ROW_LENGTH,Ke),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,_n),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,or),ct===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(St),ot.unbindTexture()},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&Ut.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ut.setTextureCube(S,0):S.isData3DTexture?Ut.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ut.setTexture2DArray(S,0):Ut.setTexture2D(S,0),ot.unbindTexture()},this.resetState=function(){H=0,O=0,j=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var sg={i2:Int16Array,u2:Uint16Array,u1:Uint8Array,i1:Int8Array,u4:Uint32Array,i4:Int32Array,f4:Float32Array};async function Hl(n,t){let e=await Wl(n,t),i=e,s=new Uint8Array(e,0,2);s[0]===31&&s[1]===139&&(i=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let r=new DataView(i).getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),l={meta:a.meta};for(let[o,[c,h,d]]of Object.entries(a.a))l[o]=new sg[c](i,8+r+h,d);return l}async function Wl(n,t){for(let e=0;;e++)try{let i=await fetch(n);if(!i.ok)throw new Error(n+" "+i.status);if(!t||!i.body)return await i.arrayBuffer();let s=i.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,t(h.length)}let l=new Uint8Array(a),o=0;for(let c of r)l.set(c,o),o+=c.length;return l.buffer}catch(i){if(e>=3)throw i;await new Promise(s=>setTimeout(s,400*2**e))}}async function iu(n,t){let{instance:e}=await WebAssembly.instantiate(n,{}),i=e.exports,s=i.memory,r=_=>{let y=i.alloc(_.byteLength||4);return new Uint8Array(s.buffer,y,_.byteLength).set(new Uint8Array(_.buffer,_.byteOffset,_.byteLength)),y},a=(_,y)=>new Float32Array(s.buffer,_,y),{n0:l,n1:o}=t.meta,c=t.m.length,h=t.tet.length/4,d=t.K.length,u=t.esK.length,g=r(t.X),v=t.X.slice();i.init(c,h,d,g,r(t.m),r(t.kn),r(t.kt),r(t.yon),r(t.cene),r(t.skin),r(t.tet),r(t.mal),r(t.ken),r(t.L0),r(t.K)),i.seams(u,r(t.es),r(t.esB),r(t.esK));let x=r(new Float32Array(3*l)),p=r(new Float32Array(3*o)),m=i.skininit(l,o,t.l1q.length/4,r(t.node),x,r(t.cj),r(t.l1st),r(t.l1ci),r(t.l1cw),r(t.l1q),p),T=Math.ceil(2*o/128),R=new Float32Array(512*T),b={n:c,m:h,n1:o,H:T,out:R,alive:0,energy:0,sub:8,radius:.075,jawYaw:0,jawOpen:0,soft:.62,shape(_,y){let f=a(g,3*c);for(let w=0;w<c;w++){let L=t.root[w];for(let E=0;E<3;E++)f[3*w+E]=v[3*w+E]+(_[3*L+E]-b.cage58[3*L+E])}a(x,3*l).set(_),a(p,3*o).set(y),i.rest(),i.skinrest(),b.alive=0,b.jaw(0,0),i.step(1/60,1),b.pull()},jaw(_,y){b.jawOpen=_,b.jawYaw=y;let f=_*Math.PI/180,w=Math.cos(f),L=Math.sin(f),E=Math.cos(y),A=Math.sin(y),P=[0,-.003,.012],I=.014*_/34,F=a(i.jaw(),12),k=[E,A*L,A*w,0,w,-L,-A,E*L,E*w],H=[P[0],P[1]-I*.6,P[2]+I*.8];for(let O=0;O<3;O++)F[4*O]=k[3*O],F[4*O+1]=k[3*O+1],F[4*O+2]=k[3*O+2],F[4*O+3]=H[O]-(k[3*O]*P[0]+k[3*O+1]*P[1]+k[3*O+2]*P[2]);b.J=Array.from(F)},wake(_,y=!0){b.tets=i.wake(_[0],_[1],_[2],b.radius,y?1:0),b.alive=1},step(_,y,f,w){let L=a(i.spheres(y.length),64);y.forEach((P,I)=>L.set(P,8*I));let E=a(i.skull(),6);E.set(f),E.set(w,3),i.tune(b.soft,4),b.energy=i.step(_,b.sub);let A=a(i.hit(),4);b.contact=A[3]>0?[A[0],A[1],A[2],A[3]]:null,b.alive&&!y.length&&b.energy<.012?(b.rest_=(b.rest_||0)+_,b.rest_>.25&&(i.sleep(),b.alive=0,i.step(_,1))):b.rest_=0,b.pull()},pull(){i.skin(),R.set(a(m,8*o)),b.dirty=!0}};return b.jaw(0,0),b}var bi=`
uniform vec3 uKeyPos, uKeyCol, uKeyDir, uAmb, uAmbUp, uFlashPos, uFlashCol; uniform vec2 uKeyCone; uniform vec3 uRimPos[2], uRimCol[2];
uniform highp sampler2D uShadow; uniform mat4 uShadowM; uniform vec4 uShadowK; // texel, blur, taps, bias
uniform float uTime, uFog; uniform vec3 uCam;
#define cameraPosition uCam
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return .5*vnoise(p)+.25*vnoise(p*2.03+7.1)+.125*vnoise(p*4.1+3.7)+.0625*vnoise(p*8.2+1.3); }
float keyShadow(vec3 wp, vec3 n){
  vec4 q=uShadowM*vec4(wp+n*.0022,1.); q.xyz/=q.w; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.) return 1.;
  float a=h12(gl_FragCoord.xy+fract(uTime)*61.)*6.2832, z=q.z-uShadowK.w, s=0.; int N=int(uShadowK.z);
  float bz=0.,bn=0.; for(int i=0;i<4;i++){ float r=(float(i)+.5)*.25, t=a+float(i)*2.4; float d=texture(uShadow,q.xy+uShadowK.y*2.2*r*vec2(cos(t),sin(t))).r; if(d<z){bz+=d;bn+=1.;} }
  float w=uShadowK.y; if(bn>0.) w*=clamp((z-bz/bn)*90.,.35,2.6); else return 1.;
  for(int i=0;i<N;i++){ float r=sqrt((float(i)+.5)/float(N)), t=a+float(i)*2.39996; s+=step(z,texture(uShadow,q.xy+w*r*vec2(cos(t),sin(t))).r); }
  return s/float(N); }
float keyAtt(vec3 wp, out vec3 L){ vec3 d=uKeyPos-wp; float r=length(d); L=d/r; float c=dot(-L,uKeyDir); return smoothstep(uKeyCone.y,uKeyCone.x,c)/(r*r); }
float ggx(float nh, float a){ float a2=a*a, d=nh*nh*(a2-1.)+1.; return a2/(3.14159*d*d); }
float vis(float nl, float nv, float a){ float k=a*.5+.05; return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k)); }
float fres(float f0, float vh){ float x=1.-vh, x2=x*x; return f0+(1.-f0)*x2*x2*x; }
vec3 rimAt(int i, vec3 wp, out vec3 L){ vec3 d=uRimPos[i]-wp; float r2=dot(d,d); L=d*inversesqrt(r2); return uRimCol[i]/r2; }
`,ao=`
precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2D;
uniform sampler2D uDisp; uniform sampler2DArray uMorph; uniform float uW[MORPHS]; uniform int uDW, uN1, uMW; uniform mat4 uHead, uBody, uVP; uniform float uScale; uniform float uSwell[8]; uniform vec4 uZone[8]; uniform vec3 uNoseOff; uniform float uLidL, uLidR;
vec4 dtex(int i){ return texelFetch(uDisp,ivec2(i%uDW,i/uDW),0); }
void morph(int id, vec3 rest, inout vec3 p, inout vec3 n){ ivec2 c=ivec2(id%uMW,id/uMW); for(int m=0;m<MORPHS;m++){ float w=uW[m]; if(m==0) w=rest.x>0.?uLidL:uLidR; else if(m==1) w=(rest.x>0.?uLidL:uLidR)<0.?-(rest.x>0.?uLidL:uLidR):0.; if(m==0&&w<0.) w=0.; if(w==0.) continue; p+=w*texelFetch(uMorph,ivec3(c,2*m),0).xyz; n+=w*texelFetch(uMorph,ivec3(c,2*m+1),0).xyz; } }
float swell(vec3 rest, vec3 n, inout vec3 p){ float s=0.; for(int z=0;z<8;z++){ if(uSwell[z]<=0.) continue; vec3 d=rest-uZone[z].xyz; s+=uSwell[z]*exp(-dot(d,d)/(uZone[z].w*uZone[z].w)); } p+=n*s; vec3 e=rest-vec3(0.,-.014,.114); p+=uNoseOff*exp(-dot(e,e)/(.019*.019))*smoothstep(.092,.112,rest.z); return s; }
float headW(vec3 rest){ return smoothstep(-.178,-.092,rest.y+max(0.,-rest.z)*.25); }
vec3 place(vec3 p, vec3 rest){ float k=headW(rest); return mix((uBody*vec4(p,1.)).xyz,(uHead*vec4(p,1.)).xyz,k); }
vec3 turn(vec3 n, vec3 rest){ float k=headW(rest); return normalize(mix(mat3(uBody)*n,mat3(uHead)*n,k)); }
`;var rg={headW:n=>[[0,.03,-.02],[.3,.16,.3],[0,0,0],[n,0,0]],faceL:n=>[[0,.01,.02],[.4,.13,.4],[0,0,0],[0,n,0]],foreH:n=>[[0,.1,.06],[.14,.04,.12],[0,n,0],[0,0,0]],foreF:n=>[[0,.078,.09],[.07,.028,.05],[0,0,n],[0,0,0]],jawW:n=>[[0,-.07,.02],[.2,.042,.13],[0,0,0],[n,0,0]],jawA:n=>[[.058,-.062,.03],[.024,.022,.034],[n,-n*.25,0],[0,0,0]],chinL:n=>[[0,-.094,.085],[.06,.026,.07],[0,-n,0],[0,0,0]],chinF:n=>[[0,-.085,.102],[.026,.018,.03],[0,0,n],[0,0,0]],chinW:n=>[[.017,-.086,.092],[.016,.016,.03],[n,0,0],[0,0,0]],bone:n=>[[.057,-.008,.066],[.027,.024,.036],[n,0,n*.55],[0,0,0]],full:n=>[[.046,-.04,.072],[.022,.022,.032],[n*.8,0,n*.6],[0,0,0]],under:n=>[[.032,-.008,.09],[.018,.01,.02],[0,0,n],[0,0,0]],noseW:n=>[[0,-.022,.112],[.034,.013,.024],[0,0,0],[n,0,0]],bridgeW:n=>[[0,.008,.106],[.022,.016,.022],[0,0,0],[n,0,0]],noseL:n=>[[0,-.023,.121],[.02,.016,.022],[0,-n,0],[0,0,0]],noseP:n=>[[0,-.019,.122],[.019,.019,.022],[0,0,n],[0,0,0]],hump:n=>[[0,.006,.109],[.012,.01,.017],[0,0,n],[0,0,0]],root:n=>[[0,.024,.1],[.015,.012,.018],[0,0,n],[0,0,0]],bent:n=>[[0,-.006,.114],[.016,.018,.022],[n,0,0],[0,0,0]],brow:n=>[[.025,.042,.098],[.028,.011,.024],[0,-n*.35,n],[0,0,0]],eyeX:n=>[[.032,.016,.075],[.024,.022,.034],[n,0,0],[0,0,0]],eyeZ:n=>[[.032,.016,.075],[.026,.02,.036],[0,0,n],[0,0,0]],eyeY:n=>[[.032,.016,.075],[.028,.02,.036],[0,n,0],[0,0,0]],lipT:n=>[[0,-.055,.104],[.034,.0125,.022],[0,0,0],[0,n,0]],lipF:n=>[[0,-.0545,.106],[.027,.014,.02],[0,0,n],[0,0,0]],lipW:n=>[[0,-.055,.1],[.04,.014,.028],[0,0,0],[n,0,0]],philtrum:n=>[[0,-.06,.1],[.05,.024,.05],[0,-n,0],[0,0,0]],ear:n=>[[.09,-.002,0],[.02,.032,.034],[n,0,0],[0,n*9,0]],neck:n=>[[0,-.15,.005],[.12,.045,.12],[0,0,0],[n,0,n*.6]]};function nu(n,t){let e=[];for(let r in n){let a=rg[r](n[r]);e.push(a),a[0][0]!==0&&e.push([[-a[0][0],a[0][1],a[0][2]],a[1],[-a[2][0],a[2][1],a[2][2]],a[3]])}let i=(r,a,l)=>{let o=0,c=0,h=0;for(let[d,u,g,v]of e){let x=r-d[0],p=a-d[1],m=l-d[2],T=x/u[0],R=p/u[1],b=m/u[2],_=T*T+R*R+b*b;if(_>9)continue;let y=Math.exp(-_);o+=y*(g[0]+x*v[0]),c+=y*(g[1]+p*v[1]),h+=y*(g[2]+m*v[2])}return[o,c,h]},s=t.map(r=>[r,i(...r)]);return(r,a,l)=>{let o=i(r,a,l);for(let[c,h]of s){let d=Math.hypot(r-c[0],a-c[1],l-c[2]);if(d<.036){let u=Math.min(1,Math.max(0,(d-.0165)/.0195));u=1-u*u*(3-2*u);for(let g=0;g<3;g++)o[g]+=(h[g]-o[g])*u}}return[r+o[0],a+o[1],l+o[2]]}}var su={me:{geo:26,tex:26,iris:"g"},a:{geo:58,tex:58,iris:"b",eye:[.62,.44,.3],tint:[1.14,1,.98],hair:[0,1.7,1.2],mel:[.4,.1],grey:.55,scalp:.05,beard:.22,lid:.1,yellow:.7,spec:{headW:.045,faceL:-.075,jawW:.17,jawA:.005,full:.0085,noseW:.3,noseP:.0035,noseL:-.002,bridgeW:.15,neck:.22,chinF:-.002,lipT:-.12,ear:.003,under:.0025}},b:{geo:34,tex:34,iris:"b",eye:[.34,.2,.11],tint:[1.03,1.12,.9],hair:[2.1,.35,1],mel:[.5,3.2],scalp:.92,lid:.2,spec:{root:-.0062,hump:-.0045,noseP:-.0062,noseW:.14,bone:.0044,full:-8e-4,jawW:-.03,chinF:-.0015,brow:-.005,eyeZ:.003,eyeX:.0014,faceL:-.015,foreF:.002,lipT:.16,lipF:.0012,chinW:-.002}},c:{geo:45,tex:45,iris:"b",eye:[.26,.13,.07],tint:[.4,.305,.25],hair:[0,2.6,1.5],mel:[.3,4.2],scalp:0,beard:.85,lid:.06,sheen:1,spec:{headW:.065,faceL:.01,brow:.0085,root:-.0025,noseW:.46,noseP:-.003,bridgeW:.3,hump:-.002,lipT:.52,lipF:.0045,lipW:.12,jawW:.13,jawA:.005,chinF:.004,chinL:.004,bone:.004,neck:.3,eyeZ:-.0015,ear:-.002}},d:{geo:70,tex:70,iris:"g",eye:[.75,1,1.35],tint:[1.1,1.09,1.06],hair:[2.3,.8,1.9],mel:[1,0],grey:1,scalp:.08,lid:.12,yellow:.95,spec:{faceL:.095,headW:-.03,jawW:-.13,full:-.0074,bone:.0022,noseL:.0085,noseP:.0065,hump:.006,noseW:-.1,chinF:.006,chinL:.006,chinW:-.003,eyeZ:-.0025,brow:.003,ear:.007,lipT:-.28,neck:-.1,philtrum:.003}},e:{geo:45,tex:34,iris:"b",eye:[.95,1.25,1.55],tint:[1.2,1.17,1.16],hair:[.55,2.2,.7],mel:[.22,.35],hairC:[1.35,.92,.55],scalp:.18,beard:.28,lid:.05,spec:{jawW:.055,jawA:.0085,chinW:.0062,chinL:.0055,chinF:.0045,bone:.004,full:-.0046,brow:.0075,eyeZ:-.003,eyeX:-.0012,bent:.0052,hump:.0042,noseW:-.05,noseL:.002,faceL:.035,foreH:-.004,lipT:-.22,neck:.2}},doc:{geo:58,tex:70,iris:"b",eye:[.4,.28,.18],tint:[1,.97,.88],hair:[1.6,3.4,1.3],mel:[.4,1.6],grey:.7,scalp:.3,beard:.3,lid:.18,spec:{faceL:.03,headW:-.02,noseW:.1,noseP:.007,noseL:.004,hump:.003,jawW:-.05,bone:.002,eyeX:-.001,ear:.004,brow:.003}},new:{geo:34,tex:26,iris:"g",eye:[.8,.95,1.1],tint:[1.12,1.05,1.02],hair:[1.8,.3,.8],mel:[.45,.5],hairC:[1.7,.78,.36],scalp:.5,spec:{jawW:-.09,chinL:-.003,chinW:-.003,noseP:-.0035,noseL:-.004,noseW:-.04,full:.0035,eyeX:.0015,root:-.003,lipT:.18,faceL:-.02,ear:.005,brow:-.004,foreH:.003}}};var pn=["lid","wide","anger","pain","jaw","fear","slack","grit","smirk"],fn=256,dy=Object.fromEntries(pn.map((n,t)=>[n,t])),Bn={eyeL:[.036,.002,.092,.02],eyeR:[-.036,.002,.092,.02],cheekL:[.05,-.028,.078,.026],cheekR:[-.05,-.028,.078,.026],nose:[0,-.012,.118,.015],lip:[.008,-.055,.106,.017],jawL:[.044,-.07,.064,.024],jawR:[-.044,-.07,.064,.024]},ci=Object.keys(Bn);var ru=Bs.toHalfFloat,ag=`
precision highp float; precision highp int;
${bi}
uniform mat4 uHead; uniform sampler2D tA, tN, tM, tD; uniform float uLite, uBeardS, uSheen, uScalp, uWet, uSweat, uPale, uFlush, uDetail, uBlood, uSkinK; uniform vec3 uTint;
in vec3 vW, vN, vR; in vec2 vUv; in vec4 vK; in vec3 vS; out vec4 o;
vec2 slope(vec2 uv){ vec2 h=vec2(.5); float a=texture(tN,vec2(uv.x,uv.y*.5+.5)).r, b=texture(tN,vec2(uv.x,uv.y*.5)).r; vec2 s=vec2(a,b)*2.-1.; return sign(s)*s*s*1.5; }
vec3 soft(float nl, vec3 w){ vec3 x=clamp((nl+w)/(1.+w),0.,1.); return x*mix(x,vec3(1.),.55); }
void main(){
  vec3 V=normalize(cameraPosition-vW), Ng=normalize(vN);
  vec3 A=texture(tA,vUv).rgb; A=mix(A,vec3(.030,.021,.016),smoothstep(.25,.95,vK.w)*uScalp); if(uBeardS>0.){ vec2 lp=(vR.xy-vec2(0.,-.0565))/vec2(.030,.0115); float bz=smoothstep(-.036,-.052,vR.y+.012*smoothstep(.02,.05,abs(vR.x))-.016*smoothstep(.055,.075,abs(vR.x)))*smoothstep(-.125,-.100,vR.y)*smoothstep(-.005,.035,vR.z)*smoothstep(.85,1.35,length(lp)); bz*=.70+.30*vnoise(vUv*900.); A=mix(A,A*vec3(.20,.18,.17),bz*uBeardS); } vec3 M=texture(tM,vUv).rgb; vec4 D=texture(tD,vUv);
  float cav=M.r*1.6, al=clamp(M.g,.09,.7), F0=M.b*.06;
  // surface relief; squeezed flesh folds, stretched flesh goes smooth
  float str=clamp(vS.y,-.6,.8), fold=clamp(-str*2.2,0.,1.2); vec2 s=slope(vUv)*uDetail*(1.+2.4*fold-clamp(str,0.,.6));
  vec3 p1=dFdx(vW),p2=dFdy(vW); vec2 u1=dFdx(vUv),u2=dFdy(vUv); float det=u1.x*u2.y-u1.y*u2.x; vec3 Tt=(p1*u2.y-p2*u1.y)*sign(det), Bt=(p2*u1.x-p1*u2.x)*sign(det); float lt=max(length(Tt),1e-9), lb=max(length(Bt),1e-9); Tt/=lt; Bt/=lb;
  if(fold>.02){ float f=sin((vUv.x*.7+vUv.y)*900.+6.*vnoise(vUv*90.))*.5+.5; s+=vec2(.28,.4)*(f-.5)*fold*smoothstep(.0,.25,fold)*.55; }
  // wounds: r bruise, g open cut / blood, b fresh redness, a water & sweat
  float br=D.r, cut=D.g, red=D.b, wat=clamp(D.a+uWet,0.,1.);
  float press=clamp(vS.x,0.,1.); red=clamp(red+uFlush*.25,0.,1.)*(1.-.8*press);
  A*=mix(vec3(1.),vec3(1.16,.70,.66),red*.75); A=mix(A,A*vec3(.55,.30,.42)+vec3(.012,.0,.012),smoothstep(.05,1.,br)*.92); A=mix(A,A*vec3(1.05,.93,.62),smoothstep(.02,.22,br)*(1.-smoothstep(.22,.55,br))*.5);
  A=mix(A,A*1.22+vec3(.03,.028,.022),press*.55); A=mix(A,vec3(dot(A,vec3(.4,.4,.2)))*vec3(1.02,1.,.97),uPale*.55); A*=uTint; if(uTint.g<.7){ float rd=clamp((A.r-1.75*A.g)/max(A.r,1e-4),0.,1.); A=mix(A,vec3(A.g*1.9,A.g*1.05,A.g*.85),rd*.85); }
  float bl=smoothstep(.32,.62,cut)*uBlood, wound=smoothstep(.72,.95,cut)*uBlood; vec3 blc=mix(vec3(.20,.006,.004),vec3(.045,.001,.001),wound); A=mix(A,blc,bl*.94);
  // water: a film with drops that run down
  float wn=0.; if(wat>.02||(uSweat>.01&&uLite<.5)){ vec2 q=vUv*vec2(150.,120.); float drop=0.; vec2 g=vec2(0.); for(int k=0;k<2;k++){ vec2 c=q*(k==0?1.:2.3)+vec2(0.,uTime*(k==0?.35:.12)*wat); vec2 id=floor(c),f=fract(c)-.5; float r0=h12(id+float(k)*31.); vec2 of=(vec2(h12(id+3.1),h12(id+8.7))-.5)*.5; vec2 e=f-of; e.y*=.75; float rr=mix(.05,.20,r0*r0); float d=length(e)/rr; float on=step(1.-(k==0?wat*.62:max(wat*.8,uSweat)*.8)*smoothstep(.35,.75,vnoise(vUv*vec2(26.,18.)+float(k)*7.)),h12(id+17.3)); float m=on*(1.-smoothstep(.75,1.,d)); drop=max(drop,m); g+=m*e/rr*.9; }
    float film=clamp(wat*1.25-.2+.4*(vnoise(vUv*60.)-.5),0.,1.)+uSweat*.35*vnoise(vUv*240.); s=mix(s,s*.45,clamp(film,0.,1.)); s+=g; wn=clamp(max(film*.85,drop),0.,1.); A*=1.-.18*clamp(film,0.,1.); }
  vec3 n=normalize(Ng-s.x*Tt-s.y*Bt), nw=n;
  al=mix(al,.075,max(wn,bl*.8)); F0=mix(F0,.03,max(wn,bl)); al*=1.-.22*uSheen; F0*=1.+.35*uSheen; float al2=min(al+.17,.75), kc=clamp(cav,.35,1.15);
  float nv=max(dot(n,V),.04); vec3 col=vec3(0.);
  vec3 nR=normalize(mix(n,Ng,.72)),nG=normalize(mix(n,Ng,.38)),nB=normalize(mix(n,Ng,.22));
  // key
  vec3 L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,Ng); vec3 shc=mix(vec3(sh),vec3(sqrt(sh)),vec3(.30,.10,.07)); vec3 w=vec3(.24,.12,.09); vec3 df=vec3(soft(dot(nR,L),w).r,soft(dot(nG,L),w).g,soft(dot(nB,L),w).b);
    vec3 H=normalize(L+V); float nl=max(dot(n,L),0.),nh=max(dot(n,H),0.),vh=max(dot(V,H),0.); float sp=(.62*ggx(nh,al)*vis(nl,nv,al)+.38*ggx(nh,al2)*vis(nl,nv,al2))*fres(F0,vh)*nl;
    col+=uKeyCol*at*(A*df*shc*kc+vec3(sp*3.14159*sh*kc*kc)); }
  // rims (kept out of the mouth)
  vec3 Nh=transpose(mat3(uHead))*Ng; float mth=1.-(1.-smoothstep(.026,.034,abs(vR.x)))*smoothstep(-.085,-.076,vR.y)*(1.-smoothstep(-.046,-.038,vR.y))*(1.-smoothstep(-.1,.45,Nh.z));
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); float gz=smoothstep(-.10,.16,dot(Ng,Lr)); float nl=max(dot(n,Lr),0.); vec3 H=normalize(Lr+V); float nh=max(dot(n,H),0.),vh=max(dot(V,H),0.); float occ=(vK.y*.75+.25)*mth; col+=c*gz*occ*(A*soft(dot(nG,Lr),vec3(.12,.05,.03))+vec3(3.14159*fres(F0,vh)*nl*(.6*ggx(nh,al)*vis(nl,nv,al)+.4*ggx(nh,al2)*vis(nl,nv,al2))));
    float th=vK.x*.024; float tr=exp(-th*520.)*max(dot(-Ng,Lr)*.7+.3,0.); col+=c*tr*vec3(.55,.07,.025)*.8*min(uTint*uTint*vec3(.95,.82,.76),vec3(1.)); }
  // flash of the blow, the doctor's penlight
  { vec3 d=uFlashPos-vW; float r2=dot(d,d); vec3 Lf=d*inversesqrt(r2); float nl=max(dot(n,Lf),0.); vec3 H=normalize(Lf+V); float nh=max(dot(n,H),0.); col+=uFlashCol/r2*(A*soft(dot(nG,Lf),vec3(.25,.1,.06))+vec3(3.14*fres(F0,max(dot(V,H),0.))*nl*ggx(nh,al)*vis(nl,nv,al))); }
  // what little light the dark gives back
  vec3 amb=mix(uAmb,uAmbUp,n.y*.5+.5); col+=amb*vK.y*(A+.10*fres(.04,nv)*(1.+2.*wn));
  col*=smoothstep(-.158,-.100,vR.y+max(0.,-vR.z)*.25)*mix(1.,smoothstep(.080,.045,abs(vR.x)),smoothstep(-.095,-.125,vR.y));
  o=vec4(min(col,vec3(5.)),1.);
}`,au=`
${ao}
in vec3 aP, aNo; in vec2 aU; in vec4 aI, aK; in float aS; out vec3 vW, vN, vR; out vec2 vUv; out vec4 vK; out vec3 vS;
void main(){ vec3 rest=aP*uScale, p=rest, n=aNo; morph(int(aS+.5),rest,p,n); vec4 d=vec4(0.), e=vec4(0.); ivec4 id=ivec4(aI+.5); for(int k=0;k<4;k++){ d+=dtex(id[k]); e+=dtex(uN1+id[k]); } d*=.25; e*=.25; p+=d.xyz; n+=e.xyz; float sw=swell(rest,normalize(n),p);
  vW=place(p,rest); vN=turn(n,rest); vR=rest; vUv=aU; vK=aK; vS=vec3(d.w,e.w,sw); gl_Position=uVP*vec4(vW,1.); }`,og="precision highp float; out vec4 o; void main(){ o=vec4(1.); }",lg=`
precision highp float; uniform mat4 uHead, uVP, uEye; in vec3 position; out vec3 vW, vL;
void main(){ vec3 q=normalize(position); float a=acos(clamp(q.z,-1.,1.)); float r=.01165; if(a<.56){ float t=1.-smoothstep(.0,.56,a); r+=.00072*t; } vec3 p=q*r; vL=p; vW=(uHead*(uEye*vec4(p,1.))).xyz; gl_Position=uVP*vec4(vW,1.); }`,cg=`
precision highp float; precision highp int; ${bi}
uniform sampler2D tIris, tVein, tRefl; uniform mat4 uHead, uEye; uniform float uReflK; uniform vec3 uIris; uniform float uPupil, uRed, uLid, uHem, uSide, uGlow; uniform vec3 uReflCol; in vec3 vW, vL; out vec4 o;
void main(){ mat3 R=mat3(uHead)*mat3(uEye); vec3 n=normalize(vL), V=normalize(cameraPosition-vW), Vl=transpose(R)*V; float a=acos(clamp(n.z,-1.,1.)); vec3 A; float irisR=.00592; vec2 q=vL.xy; float k=0.; vec3 nl_=n;
  float limb=1.-smoothstep(.505,.545,a);
  if(limb>0.){ vec3 nc=normalize(mix(vec3(vL.xy/.0078,sqrt(max(0.,1.-dot(vL.xy,vL.xy)/6.08e-5))),n,smoothstep(.42,.54,a))); nl_=nc; vec3 rf=refract(-Vl,nc,1./1.336); float zI=.0100; float t=(vL.z-zI)/max(-rf.z,.2); q=vL.xy+rf.xy*max(t,0.); }
  float r=length(q), th=atan(q.y,q.x)/6.28318+.5; float rho=(r-uPupil)/(irisR-uPupil);
  vec2 iu=vec2(th,1.-clamp(rho,0.01,.99)); vec2 dx=dFdx(iu),dy=dFdy(iu); float t2=fract(th+.5); if(abs(dx.x)>.4||abs(dy.x)>.4||th<.02||th>.98){ dx.x=dFdx(t2); dy.x=dFdy(t2); } vec3 ir=textureGrad(tIris,iu,dx,dy).rgb*uIris; ir*=mix(1.,.25,smoothstep(.80,1.02,rho)); ir*=smoothstep(-.02,.06,rho); 
  float vein=textureGrad(tVein,vec2(th*1.+uSide*.37,1.-clamp((a-.5)/1.15,0.,1.)),dx,dy).r; vec3 sc=mix(vec3(.62,.55,.49),vec3(.55,.40,.34),smoothstep(.6,1.25,a)); sc=mix(sc,vec3(.52,.10,.07),clamp(vein*(.30+1.5*uRed),0.,.9)); sc=mix(sc,sc*vec3(1.,.70,.64),uRed*.6);
  float hem=smoothstep(.25,.75,uHem*1.3-.55+.5*fbm(n.xy*5.+uSide*9.)+.25*smoothstep(.2,-.6,n.x*uSide)); sc=mix(sc,vec3(.30,.012,.010),hem*step(.01,uHem)*.92);
  A=mix(sc,ir,limb*(1.-smoothstep(.94,1.05,rho)));
  vec3 N=normalize(R*n), Nc=normalize(R*nl_); float nv=max(dot(Nc,V),.05); vec3 col=vec3(0.); vec3 L; float at=keyAtt(vW,L); 
  // lids shade the ball
  float up=n.y*.0116; float lidS=smoothstep(uLid+.0002,uLid-.0042,up)*smoothstep(-.0078,-.0045,up); float ao=mix(.18,1.,lidS);
  float al=.035; if(at>0.){ float sh=keyShadow(vW,N); float nl=max(dot(N,L),0.); vec3 H=normalize(L+V); float nh=max(dot(Nc,H),0.); float wide=pow(max(dot(Nc,H),0.),900.)*9.; col+=uKeyCol*at*(A*(nl*.8+.2*max(dot(Nc,L),0.))*sh*ao+vec3(fres(.026,max(dot(V,H),0.))*(ggx(nh,.06)*.22+wide*.12))*mix(.25,1.,sh)*ao); }
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); vec3 H=normalize(Lr+V); float nh=max(dot(Nc,H),0.); col+=c*(A*max(dot(N,Lr),0.)*.5+vec3(ggx(nh,.07)*.05)); }
  { vec3 d=uFlashPos-vW; float r2=dot(d,d); vec3 Lf=d*inversesqrt(r2); vec3 H=normalize(Lf+V); col+=uFlashCol/r2*(A*max(dot(N,Lf),0.)*ao+vec3(ggx(max(dot(Nc,H),0.),.05)*.06)); }
  vec3 rr=reflect(-V,Nc); col+=(uAmb+uAmbUp)*.5*(A*ao*1.2)+uReflCol*pow(max(rr.y*.35+rr.z*.75,0.),6.)*fres(.026,nv)*ao;
  if(uReflK>0.){ vec3 l=transpose(R)*rr; vec2 q2=l.xy/max(l.z,.15)*.62; float ed=smoothstep(1.,.75,max(abs(q2.x),abs(q2.y)))*step(.15,l.z); col+=texture(tRefl,vec2(.5-.5*q2.x,.5+.5*q2.y)).rgb*uReflK*ed*limb; }
  o=vec4(col,1.); }`,hg=`
${ao}
in vec3 position; in vec3 iP, iM, iT; in vec4 iK; in float iV; uniform highp usampler2D uInf; uniform float uWide, uPx; uniform vec3 uCam; uniform float uWetH; uniform vec3 uHairL; out vec3 vW, vT, vNr; out vec4 vH; out float vA;
void main(){ int id=int(iV+.5); vec3 rest=iP*uScale, p=rest, n=normalize(rest-vec3(0.,.02,0.)); vec3 q0=p, dn=vec3(0.); morph(id,rest,p,dn); uvec4 inf=texelFetch(uInf,ivec2(id%uMW,id/uMW),0); vec4 d=vec4(0.); for(int k=0;k<4;k++) d+=dtex(int(inf[k])); p+=d.xyz*.25; swell(rest,n,p);
  float t=position.y; int ty=int(iK.x*255.+.5); float ln=ty==0?uHairL.x:ty==1?uHairL.y:1.; vec3 m=iM*.012*ln, e=iT*.022*ln; if(ty<2&&ln>1.3){ float g=(ln-1.)*.0030*(.4+iK.w); e.y-=g; m.y-=g*.25; } if(ty==0&&uWetH>0.){ e=mix(e,e*.75-n*.0015-vec3(0.,.002,0.),uWetH); }
  if(ty==3){ float l=clamp(rest.x>0.?uLidL:uLidR,0.,1.); float a=l*1.15; float c=cos(a),s=sin(a); m=vec3(m.x,c*m.y-s*m.z,s*m.y+c*m.z); e=vec3(e.x,c*e.y-s*e.z,s*e.y+c*e.z); }
  vec3 b=p+2.*t*(1.-t)*(2.*m-.5*e)+t*t*e, tg=normalize((2.-4.*t)*(2.*m-.5*e)+2.*t*e+1e-7); vec3 w=place(b,rest), W=turn(tg,rest); vec3 V=normalize(uCam-w); vec3 side=normalize(cross(W,V)); float dist=length(uCam-w); float rad=iK.y*255.e-6*(ty==2?max(uWide,1.7)*uHairL.z:ty>2?1.:uWide)*(ty==0?1.-.45*t*t:1.-.85*t*t); float px=uPx*dist; vA=ln<.05?0.:clamp(rad/(px*.55),0.,1.); rad=max(rad,px*.55); w+=side*position.x*rad; w+=V*.00025;
  vW=w; vT=W; vNr=turn(n,rest); vH=vec4(iK.z,iK.w,t,iK.x*255.); gl_Position=uVP*vec4(w,1.); }`,ug=`
precision highp float; precision highp int; ${bi}
uniform float uWetH, uGrey; uniform vec2 uMel; uniform vec3 uHairC; in vec3 vW, vT, vNr; in vec4 vH; in float vA; out vec4 o;
void main(){ if(vA<.02) discard; float ty=vH.w; vec3 T=normalize(vT), V=normalize(cameraPosition-vW), N=normalize(vNr); float mel=vH.x*4.2*uMel.x+uMel.y; bool gr=vH.y<uGrey&&ty<2.5; if(gr) mel=.05; vec3 A=exp(-vec3(.40,.58,.95)*(mel*2.1+1.5))*.42*(gr?vec3(1.):uHairC); if(gr) A=vec3(.40,.39,.375); if(ty>2.5) A=vec3(.012,.009,.008); float root=mix(ty<.5?.30:.75,1.,smoothstep(0.,.7,vH.z)); vec3 col=vec3(0.); float wet=uWetH;
  vec3 L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,N); float tl=dot(T,L), tv=dot(T,V); float sl=sqrt(max(0.,1.-tl*tl)), sv=sqrt(max(0.,1.-tv*tv)); float ca=sl*sv-tl*tv, cb=sl*sv-(tl-.12)*tv; float s1=pow(max(ca,0.),mix(38.,110.,wet))*.055*(1.+wet)*clamp(1.25-mel*.20,.35,1.), s2=pow(max(cb,0.),14.)*.35; float df=sl*(.25+.75*smoothstep(-.3,.6,dot(N,L))); col+=uKeyCol*at*sh*root*(A*df*.55+vec3(s1)*2.+A*s2); }
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); float tl=dot(T,Lr), tv=dot(T,V), sl=sqrt(max(0.,1.-tl*tl)), sv=sqrt(max(0.,1.-tv*tv)); float g=smoothstep(-.35,.3,dot(N,Lr)); float ca=sl*sv-tl*tv; col+=c*g*root*(A*sl*.7+vec3(pow(max(ca,0.),30.)*.10*clamp(1.25-mel*.20,.35,1.))+A*pow(max(-dot(V,Lr),0.),3.)*1.4); }
  { vec3 d=uFlashPos-vW; col+=uFlashCol/dot(d,d)*A*.6*root; } col+=mix(uAmb,uAmbUp,.5)*A*root; o=vec4(min(col,vec3(3.)),vA); }`,dg=`
${ao}
in vec3 aP, aNo; in vec3 aK; uniform mat4 uJaw; out vec3 vW, vN, vK, vR; void main(){ vec3 p=aP*uScale; float w=aK.y; vR=p; vec3 q=mix(p,(uJaw*vec4(p,1.)).xyz,w); vW=(uHead*vec4(q,1.)).xyz; vN=mat3(uHead)*mix(aNo,mat3(uJaw)*aNo,w); vK=aK; gl_Position=uVP*vec4(vW,1.); }`,fg=`
precision highp float; precision highp int; ${bi}
uniform float uOpen, uGumBlood, uYellow; in vec3 vW, vN, vK, vR; out vec4 o; void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); int ty=int(vK.x*255./40.+.5); vec3 A=ty==0?mix(vec3(.66,.60,.49),vec3(.58,.46,.29),uYellow+.4*smoothstep(.35,.9,vK.z)):ty==1?vec3(.36,.12,.11):vec3(.22,.07,.065); float bn=fbm(vR.xy*260.); A=mix(A,vec3(.17,.004,.004),smoothstep(.62-.55*uGumBlood,.80-.5*uGumBlood,bn+.12*float(ty==1))*step(.01,uGumBlood)); float in_=smoothstep(.052,.090,vR.z)*(.12+.88*uOpen); vec3 col=vec3(0.),L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,N); vec3 H=normalize(L+V); col+=uKeyCol*at*mix(.16,1.,sh)*(A*max(dot(N,L)*.8+.2,.12)+vec3(ggx(max(dot(N,H),0.),.14)*.018)); } { vec3 d=uFlashPos-vW; float r2=dot(d,d); vec3 Lf=d*inversesqrt(r2); col+=uFlashCol/r2*(A*max(dot(N,Lf),0.)+vec3(ggx(max(dot(N,normalize(Lf+V)),0.),.14)*.02)); } col+=(uAmb+uAmbUp)*A*1.6; o=vec4(col*in_,1.); }`,Xl=null;function pg(n,t,e){if(Xl)return Xl;let i=n.meta.nhi,s=Math.ceil(i/fn),r=pn.length,a=new Uint16Array(4*fn*s*2*r);t&&pn.forEach((h,d)=>{let u=t["d_"+h],g=t["n_"+h];if(!u)return;let v=t.meta.s[h];for(let x=0;x<i;x++){let p=4*(x+2*d*fn*s),m=4*(x+(2*d+1)*fn*s);for(let T=0;T<3;T++)a[p+T]=ru(u[3*x+T]/32767*v),a[m+T]=ru(g[3*x+T]/100)}});let l=new En(a,fn,s,2*r);l.format=Te,l.type=ke,l.internalFormat="RGBA16F",l.needsUpdate=!0;let o=new Uint16Array(4*fn*s);o.set(n.hi_inf);let c=new Cn(o,fn,s,ds,un);return c.internalFormat="RGBA16UI",c.needsUpdate=!0,Xl={mt:l,it:c,mh:s}}var oo=class{constructor(t,e,i,s,r){this.H=t,this.U=s,this.q=r;let a=pg(t,e,i);this.S=a,this.group=new xi,this.lidL=0,this.lidR=0,this.w=Object.fromEntries(pn.map(d=>[d,0])),this.jaw=0,this.disp=new Cn(new Float32Array(512*i.H),128,i.H,Te,$e),this.disp.needsUpdate=!0,this.head=new Ot,this.body=new Ot,this.eyeM=[new Ot,new Ot],this.jawM=new Ot,this.gaze=[0,0],this.pupil=.0021,this.damage=Object.fromEntries(ci.map(d=>[d,0])),this.u={...s,uDisp:{value:this.disp},uMorph:{value:a.mt},uInf:{value:a.it},uW:{value:new Float32Array(pn.length)},uDW:{value:128},uN1:{value:i.n1},uMW:{value:fn},uHead:{value:this.head},uBody:{value:this.body},uScale:{value:t.meta.scale},uSwell:{value:new Float32Array(8)},uZone:{value:ci.map(d=>new ee(...Bn[d]))},uNoseOff:{value:new B},uLidL:{value:0},uLidR:{value:0},tA:{value:null},tN:{value:null},tM:{value:null},tD:{value:null},uWet:{value:0},uSweat:{value:.12},uPale:{value:0},uFlush:{value:0},uDetail:{value:.72},uBlood:{value:1},uSkinK:{value:1},uTint:{value:new B(1.02,1.12,1.16)},uScalp:{value:.7},uBeardS:{value:0},uSheen:{value:0},uHairL:{value:new B(1,1,1)},uMel:{value:new kt(1,0)},uHairC:{value:new B(1,1,1)},uWide:{value:1},uWetH:{value:0},uGrey:{value:0},uJaw:{value:this.jawM},uOpen:{value:0},uGumBlood:{value:0},uYellow:{value:.35}};let l={MORPHS:pn.length},o=(d,u,g={})=>new Be({glslVersion:qe,uniforms:this.u,vertexShader:d,fragmentShader:u,defines:l,...g});this.mSkin=o(au,ag),this.mDepth=o(au,og,{side:Pe}),this.geo={},this.skin=new oe(new ye,this.mSkin),this.skin.frustumCulled=!1,this.group.add(this.skin);let c=new ye;c.setAttribute("aP",new $t(t.tp,3,!0)),c.setAttribute("aNo",new $t(t.tn,3,!0)),c.setAttribute("aK",new $t(t.tk,3,!0)),c.setIndex(new $t(t.tt,1)),this.teeth=new oe(c,o(dg,fg,{side:Pe})),this.teeth.frustumCulled=!1,this.group.add(this.teeth);let h=new In(1,48,32);h.rotateX(Math.PI/2),this.eyes=[0,1].map(d=>{let u=new Be({glslVersion:qe,uniforms:{...this.u,uEye:{value:this.eyeM[d]},uIris:{value:new B(1,1,1)},tIris:{value:null},tVein:{value:null},uPupil:{value:.0021},uRed:{value:.3},uLid:{value:.005},uHem:{value:0},uSide:{value:d?-1:1},uGlow:{value:0},tRefl:{value:null},uReflK:{value:0},uReflCol:{value:new B(.02,.022,.026)}},vertexShader:lg,fragmentShader:cg}),g=new oe(h,u);return g.frustumCulled=!1,this.group.add(g),g}),this.setMesh(r.mesh||"hi")}setMesh(t){if(!this.geo[t]){let e=this.H,i=new ye,s=e[t+"_s"].length;this.geo[t]=i,i.setIndex(new $t(e[t+"_t"],1)),i.setAttribute("aU",new $t(e[t+"_uv"],2,!0)),i.setAttribute("aI",new $t(e[t+"_inf"],4));let r=e[t+"_s"],a=new Uint8Array(4*s),l=new Float32Array(s);for(let o=0;o<s;o++){let c=r[o];a[4*o]=e.thick[c],a[4*o+1]=e.ao[c],a[4*o+2]=e.cene[c],a[4*o+3]=e.hairm[c],l[o]=c}i.setAttribute("aK",new $t(a,4,!0)),i.setAttribute("aS",new $t(l,1)),this.face&&this.fill(t)}this.mesh=t,this.skin.geometry=this.geo[t]}fill(t){let e=this.H,i=e[t+"_s"],s=i.length,r=this.P,a=this.N,l=new Int16Array(3*s),o=new Int16Array(3*s);for(let h=0;h<s;h++)for(let d=0;d<3;d++)l[3*h+d]=r[3*i[h]+d],o[3*h+d]=a[3*i[h]+d];let c=this.geo[t];c.setAttribute("aP",new $t(l,3,!0)),c.setAttribute("aNo",new $t(o,3,!0))}setFace(t){let e=this.H,i=t.geo;this.face=t;let s=e.meta.scale/32767,r=e.meta.eyes[i],a=t.built??=this.build(t,r);this.P=a.P,this.N=a.N,this.map=a.map,this.Z=a.Z,this.eyeC=a.eyes;for(let h of Object.keys(this.geo))this.fill(h);let l=this.u;l.tA.value=t.maps.a,l.tN.value=t.maps.n,l.tM.value=t.maps.m,l.uTint.value.set(...t.tint||[1.02,1.12,1.16]),l.uGrey.value=t.grey??0,l.uScalp.value=t.scalp??.7,l.uYellow.value=t.yellow??.35,l.uBeardS.value=t.beard??0,l.uSheen.value=t.sheen??0,l.uHairL.value.set(...t.hair||[1,1,1]),l.uMel.value.set(...t.mel||[1,0]),l.uHairC.value.set(...t.hairC||[1,1,1]),this.lidBase=t.lid??0,l.uZone.value.forEach((h,d)=>h.set(...a.Z[ci[d]],Bn[ci[d]][3])),this.teeth.geometry.setAttribute("aP",new $t(a.teeth,3,!0));for(let h of this.eyes)h.material.uniforms.tIris.value=t.irisT,h.material.uniforms.tVein.value=t.vein,h.material.uniforms.uIris.value.set(...t.eye||[1,1,1]);this.setHair(t.strands);let o=this.P,c=h=>{let d=new Float32Array(3*h.length);for(let u=0;u<h.length;u++)for(let g=0;g<3;g++)d[3*u+g]=o[3*h[u]+g]*s;return d};return{cage:c(e.cagehi),l1:c(e.l1hi)}}build(t,e){let i=this.H,s=i.meta.scale/32767,r=i["p"+t.geo],a=i["n"+t.geo];if(!t.spec)return{P:r,N:a,map:(...v)=>v,Z:Object.fromEntries(ci.map(v=>[v,Bn[v].slice(0,3)])),eyes:e,teeth:i.tp};let l=nu(t.spec,e),o=r.length/3,c=new Int16Array(3*o),h=new Int16Array(3*o),d=.0012,u=v=>Math.max(-32767,Math.min(32767,Math.round(v/s)));for(let v=0;v<o;v++){let x=r[3*v]*s,p=r[3*v+1]*s,m=r[3*v+2]*s,T=l(x,p,m),R=l(x+d,p,m),b=l(x,p+d,m),_=l(x,p,m+d),y=[R,b,_].map(H=>[(H[0]-T[0])/d,(H[1]-T[1])/d,(H[2]-T[2])/d]),f=(H,O)=>[H[1]*O[2]-H[2]*O[1],H[2]*O[0]-H[0]*O[2],H[0]*O[1]-H[1]*O[0]],w=f(y[1],y[2]),L=f(y[2],y[0]),E=f(y[0],y[1]),A=a[3*v],P=a[3*v+1],I=a[3*v+2],F=[0,1,2].map(H=>w[H]*A+L[H]*P+E[H]*I),k=32767/(Math.hypot(...F)||1);for(let H=0;H<3;H++)c[3*v+H]=u(T[H]),h[3*v+H]=Math.round(F[H]*k)}let g=new Int16Array(i.tp.length);for(let v=0;v<g.length;v+=3){let x=l(i.tp[v]*s,i.tp[v+1]*s,i.tp[v+2]*s);for(let p=0;p<3;p++)g[v+p]=u(x[p])}return{P:c,N:h,map:l,Z:Object.fromEntries(ci.map(v=>[v,l(...Bn[v].slice(0,3))])),eyes:e.map(v=>l(...v)),teeth:g}}setHair(t){for(let s of[this.hair,this.lash])s&&(this.group.remove(s),s.geometry.dispose());if(this.hair=this.lash=null,!t)return;this.hairD=t;let e=t.p;if(this.face.spec){let s=this.H.meta.scale/32767;e=this.face.roots??=(()=>{let r=new Int16Array(t.p.length);for(let a=0;a<r.length;a+=3){let l=this.map(t.p[a]*s,t.p[a+1]*s,t.p[a+2]*s);for(let o=0;o<3;o++)r[a+o]=Math.round(l[o]/s)}return r})()}this.mHair??=new Be({glslVersion:qe,uniforms:this.u,vertexShader:hg,fragmentShader:ug,defines:{MORPHS:pn.length},side:Pe,transparent:!0,depthWrite:!1});let i=(s,r,a)=>{let l=new Ln,o=[],c=[];for(let u=0;u<=a;u++)o.push(-1,u/a,0,1,u/a,0);for(let u=0;u<a;u++){let g=2*u;c.push(g,g+1,g+2,g+1,g+3,g+2)}l.setAttribute("position",new ve(o,3)),l.setIndex(c);let h=(u,g,v,x=!0)=>l.setAttribute(u,new Yi(g.subarray(s*v,r*v),v,x));h("iP",e,3),h("iM",t.m,3),h("iT",t.t,3),h("iK",t.k,4),h("iV",t.v,1,!1),l.instanceCount=r-s;let d=new oe(l,this.mHair);return d.frustumCulled=!1,this.group.add(d),d};this.lash=i(0,t.meta.lash,7),this.hair=i(t.meta.lash,t.meta.n,2),this.hairLOD(this.q.hair)}hairLOD(t){if(this.q={...this.q,hair:t},!this.hair)return;let e=this.hairD.meta,i=Math.round(e.fixed+(e.n-e.fixed)*t)-e.lash;this.hair.geometry.instanceCount=i,this.u.uWide.value=t<1?Math.min(2.1,1/Math.sqrt(Math.max(t,.12))):1}update(t){let e=this.u,i=e.uW.value;pn.forEach((f,w)=>{i[w]=this.w[f]});let s=this.damage;ci.forEach((f,w)=>{e.uSwell.value[w]=s[f]*[.0062,.0062,.0068,.0068,.0022,.004,.0046,.0046][w]});let r=Math.min(1,s.eyeL*.82),a=Math.min(1,s.eyeR*.82),l=(this.lidBase||0)*(1-Math.min(1,this.w.wide+this.w.fear*.6)),o=Math.max(this.lidL,r,l),c=Math.max(this.lidR,a,l);e.uLidL.value=o,e.uLidR.value=c,t&&t.dirty&&(this.disp.image.data.set(t.out),this.disp.needsUpdate=!0);let[h,d]=this.gaze;for(let f=0;f<2;f++){this.eyeM[f].makeRotationFromEuler(new Fe(-d,h,0,"YXZ")).setPosition(...this.eyeC[f]);let L=this.eyes[f].material.uniforms;L.uPupil.value=this.pupil,L.uLid.value=.0046*(1-1.9*Math.max(0,f?c:o))+d*.004,L.uHem.value=Math.min(1,(f?s.eyeR:s.eyeL)*.8),L.uRed.value=.3+.5*(f?s.eyeR:s.eyeL)+this.u.uFlush.value*.2}let u=11*this.w.jaw+6*this.w.slack+3*this.w.pain+(t?t.jawOpen:0),g=t?.J;this.openDeg=u;let v=u*Math.PI/180,x=Math.cos(v),p=Math.sin(v),m=t?t.jawYaw:0,T=Math.cos(m),R=Math.sin(m),b=[0,-.003,.012],_=[T,R*p,R*x,0,x,-p,-R,T*p,T*x],y=[0,1,2].map(f=>b[f]-(_[3*f]*b[0]+_[3*f+1]*b[1]+_[3*f+2]*b[2]));this.jawM.set(_[0],_[1],_[2],y[0],_[3],_[4],_[5],y[1],_[6],_[7],_[8],y[2],0,0,0,1),e.uOpen.value=Math.min(1,u/9+this.w.grit*.8)}};var ou=`
precision highp float; uniform mat4 uM, uVP; uniform float uMir; in vec3 position, normal; in vec2 uv; out vec3 vW, vN, vP; out vec2 vUv;
void main(){ vec3 p=position, n=normal; p.y*=uMir; n.y*=uMir; vP=p; vUv=uv; vW=(uM*vec4(p,1.)).xyz; vN=normalize(mat3(uM)*n); gl_Position=uVP*vec4(vW,1.); }`,mg=`
precision highp float; precision highp int; ${bi}
uniform sampler2D tA, tN, tM; uniform float uBloodH, uWetF, uMir; uniform vec3 uSkin; in vec3 vW, vN, vP; in vec2 vUv; out vec4 o;
void main(){ float fade=smoothstep(.262,.225,vP.z); if(fade*1.01<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))+.004) discard; vec3 A=texture(tA,vUv).rgb, M=texture(tM,vUv).rgb, nt=texture(tN,vUv).rgb*2.-1.; float cloth=smoothstep(.35,.65,texture(tA,vUv).a); { /* the wrap goes on up the arm */ float up=smoothstep(.088,.104,vP.z); if(up>0.){ float a=atan(vP.y+.004,vP.x-.018); float w=fract(vP.z*30.+a*.159+.35*sin(a+1.)); float ln=smoothstep(.0,.05,w)*(.86+.14*smoothstep(1.,.80,w)); vec3 C=vec3(.52,.47,.39)*(.80+.34*fbm(vP.yz*34.+vP.x*20.))*(.62+.38*ln); A=mix(A,C,up); cloth=mix(cloth,1.,up); nt=mix(nt,vec3(0.,0.,1.),up); M=mix(M,vec3(.75+.25*ln,1.,0.),up); } }
  vec3 N=normalize(vN),V=normalize(cameraPosition-vW); vec3 p1=dFdx(vW),p2=dFdy(vW); vec2 u1=dFdx(vUv),u2=dFdy(vUv); float det=u1.x*u2.y-u1.y*u2.x; vec3 Tt=(p1*u2.y-p2*u1.y)*sign(det),Bt=(p2*u1.x-p1*u2.x)*sign(det); float m=1./max(max(length(Tt),length(Bt)),1e-9); Tt*=m;Bt*=m;
  float wv=0.; if(cloth>.5){ vec2 q=vP.zy*3600.+vec2(vP.x*2100.,0.); float fw=max(fwidth(q.x),fwidth(q.y)); wv=(sin(q.x)*sin(q.y))*.5*smoothstep(2.4,.7,fw)+.5; }
  vec3 n=normalize(N*nt.z+(Tt*nt.x+Bt*nt.y)*1.15); n=normalize(n+(wv-.5)*.10*Tt);
  A=mix(A*uSkin,A*(.86+.22*wv)*vec3(.46,.425,.375),cloth); float bn=uBloodH>.01?fbm(vP.yz*70.+vP.x*40.):.4; float bl=smoothstep(1.62-uBloodH*1.25,1.80-uBloodH*1.05,M.b*1.05+bn*.75); A=mix(A,mix(vec3(.12,.006,.005),vec3(.055,.004,.003),bn),bl*.95);
  float rough=mix(.34,.75,cloth); rough=mix(rough,.24,bl*.6+uWetF*.5); float F0=.035; float nv=max(dot(n,V),.05); float ao=M.r; vec3 col=vec3(0.),L; float at=keyAtt(vW,L);
  if(at>0.){ float sh=keyShadow(vW,N); vec3 H=normalize(L+V); float nl=max(dot(n,L),0.),nh=max(dot(n,H),0.); vec3 w=mix(vec3(.28,.11,.07),vec3(.10,.09,.08),cloth); vec3 x=clamp((dot(n,L)+w)/(1.+w),0.,1.); col+=uKeyCol*at*sh*ao*(A*x*mix(x,vec3(1.),cloth*.4)+vec3(3.14*ggx(nh,rough)*vis(nl,nv,rough)*fres(F0,max(dot(V,H),0.))*nl)); }
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); vec3 H=normalize(Lr+V); float nl=max(dot(n,Lr),0.); col+=c*ao*(A*nl+vec3(3.14*ggx(max(dot(n,H),0.),rough)*vis(nl,nv,rough)*fres(F0,max(dot(V,H),0.))*nl)+cloth*A*pow(1.-nv,3.)*.25); }
  { vec3 d=uFlashPos-vW; col+=uFlashCol/dot(d,d)*A*max(dot(n,normalize(d)),0.); } col+=mix(uAmb,uAmbUp,n.y*.5+.5)*A*ao;
  col*=smoothstep(.240,.105,vP.z); o=vec4(min(col,vec3(4.)),1.); }`,gg="precision highp float; out vec4 o; void main(){ o=vec4(1.); }";function lu(n){let t=new ye;return t.setAttribute("position",new $t(n.p,3)),t.setAttribute("normal",new $t(n.n,3,!0)),t.setAttribute("uv",new $t(n.uv,2,!0)),t.setIndex(new $t(n.t,1)),t}var lo=class{constructor(t,e,i,s){this.M=new Ot,this.right=s,this.u={...i,uM:{value:this.M},uMir:{value:s?1:-1},tA:{value:e.a},tN:{value:e.n},tM:{value:e.m},uBloodH:{value:0},uWetF:{value:0},uSkin:{value:new B(.6,.55,.52)}};let r=s?Li:Ce;this.mat=new Be({glslVersion:qe,uniforms:this.u,vertexShader:ou,fragmentShader:mg,side:r}),this.mDepth=new Be({glslVersion:qe,uniforms:this.u,vertexShader:ou,fragmentShader:gg,side:Pe}),this.mesh=new oe(t,this.mat),this.mesh.frustumCulled=!1,this.pos=new B,this.q=new Re,this.s=new B(1,1,1)}set(t,e,i,s=0){let r=this._z??=new B,a=this._x??=new B,l=this._y??=new B;r.copy(e).normalize().negate(),a.copy(i).addScaledVector(r,-i.dot(r)).normalize(),s&&a.applyAxisAngle(r,s),l.crossVectors(r,a);let o=this._R??=new Ot;o.makeBasis(a,l,r);let c=this.k??=new B(.022,-.012,-.04),h=this._k??=new B;h.set(c.x,c.y*(this.right?1:-1),c.z).applyMatrix4(o),this.M.copy(o).setPosition(t.x-h.x,t.y-h.y,t.z-h.z),this.pos.copy(t)}};var Ye=B,co=class{constructor(t,e){this.r=new no({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=An,this.r.info.autoReset=!1,this.r.debug.checkShaderErrors=!!e.debug,this.gl=this.r.getContext(),this.gl.getExtension("EXT_color_buffer_float"),this.gl.getExtension("EXT_color_buffer_half_float"),this.gl.getExtension("OES_texture_float_linear"),this.scene=new Xi,this.scene.matrixWorldAutoUpdate=!1,this.cam=new De(42,1,.02,40),this.scale=1,this.q=e,this.vp=new Ot,this.U={uVP:{value:this.vp},uCam:{value:new Ye},uPx:{value:.001},uTime:{value:0},uLite:{value:0},uFog:{value:1},uKeyPos:{value:new Ye(0,1.25,.55)},uKeyDir:{value:new Ye(0,-1,0)},uKeyCol:{value:new Ye(1,.91,.79).multiplyScalar(15)},uKeyCone:{value:new kt(.965,.9)},uRimPos:{value:[new Ye(-1.05,.55,-1.15),new Ye(1.15,.35,-1.05)]},uRimCol:{value:[new Ye(.42,.62,1).multiplyScalar(1.9),new Ye(1,.42,.2).multiplyScalar(.9)]},uAmb:{value:new Ye(.01,.011,.014)},uAmbUp:{value:new Ye(.022,.024,.03)},uFlashPos:{value:new Ye(0,0,.6)},uFlashCol:{value:new Ye},uShadow:{value:null},uShadowM:{value:new Ot},uShadowK:{value:new ee(1/1024,.008,10,.0022)}},this.sCam=new De(27,1,1,3.2),this.casters=[],this.shadowRT=null,this.setShadow(e.shadow||1024),this.post=new Kl(this),this.fx=this.post.u,this.arena()}setShadow(t){if(this.shadowN===t)return;this.shadowN=t,this.shadowRT?.dispose();let e=this.shadowRT=new me(t,t,{depthBuffer:!0,minFilter:ae,magFilter:ae,format:Un});e.depthTexture=new yi(t,t,ii),e.depthTexture.minFilter=e.depthTexture.magFilter=ae,this.U.uShadow.value=e.depthTexture,this.U.uShadowK.value.x=1/t,this.U.uShadowK.value.z=t>=1536?16:t>=1024?10:7}mat(t,e,i={}){let{uniforms:s,...r}=i;return new Be({glslVersion:qe,uniforms:{...this.U,...s},vertexShader:t,fragmentShader:e,...r})}arena(){let t="precision highp float; uniform mat4 uVP, modelMatrix; in vec3 position, normal; in vec2 uv; out vec3 vW, vN; out vec2 vUv; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vUv=uv; gl_Position=uVP*w; }",e=new ls(.17,.17,15,40,220,!0);e.rotateX(Math.PI/2);let i=e.attributes.position;for(let x=0;x<i.count;x++){let p=i.getX(x),m=i.getY(x),T=i.getZ(x),R=Math.atan2(m,p),b=1+.05*Math.sin(T*2.1+R*2)+.03*Math.sin(T*5.3-R*3)+.018*Math.sin(R*11+T*.7);p*=b,m*=b,m>.105&&(m=.105+(m-.105)*.12),i.setXYZ(x,p,m,T)}e.computeVertexNormals(),this.log=new oe(e,this.mat(t,`precision highp float; precision highp int; ${bi} in vec3 vW, vN; in vec2 vUv; out vec4 o; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); float a=atan(vN.y,vN.x); vec2 q=vec2(vW.x*9.+a*1.2,vW.z*.55); float g=fbm(q*vec2(3.,1.))+.35*fbm(q*vec2(17.,2.2)); float cr=smoothstep(.50,.47,abs(fract(vW.x*7.+.35*fbm(vW.xz*vec2(2.,1.1)))-.5))*.0+smoothstep(.62,.70,fbm(vec2(vW.x*24.,vW.z*1.1))); vec3 A=mix(vec3(.050,.032,.020),vec3(.155,.105,.066),g)*(1.-.75*cr); float bl=smoothstep(.60,.72,fbm(vW.xz*vec2(9.,4.)+4.))*smoothstep(1.4,.0,abs(vW.z-.4)); A=mix(A,vec3(.040,.003,.003),bl*.8); float e=.02; float gx=fbm((q+vec2(e,0.))*vec2(17.,2.2))-fbm(q*vec2(17.,2.2)); N=normalize(N+vec3(gx*5.,0.,0.)); float wet=smoothstep(.42,.62,fbm(vW.xz*vec2(5.,1.7)+9.)); float r=mix(.62,.14,wet); vec3 col=vec3(0.),L; float at=keyAtt(vW,L); { vec3 H=normalize(L+V); float nl=max(dot(N,L),0.); col+=uKeyCol*at*nl*(A+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.)))); } for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); vec3 H=normalize(Lr+V); float nl=max(dot(N,Lr),0.); col+=c*(A*nl+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.))*nl)); } col+=uAmbUp*A*2.; float d=abs(vW.z); col*=exp(-max(0.,d-1.2)*.55); o=vec4(col,1.); }`)),this.log.position.set(0,-1.62,0),this.log.frustumCulled=!1,this.scene.add(this.log);let s=new ls(.05,1,3.1,48,1,!0);s.translate(0,-1.55,0),this.cone=new oe(s,this.mat(t,`precision highp float; ${bi} in vec3 vW, vN; in vec2 vUv; out vec4 o; void main(){ vec3 V=normalize(cameraPosition-vW); float f=pow(abs(dot(normalize(vN),V)),2.2); float n=.55+.85*vnoise(vW.xy*3.4+vec2(uTime*.07,-uTime*.12)+vW.z); float a=f*n*(vUv.y)*vUv.y*.10; o=vec4(uKeyCol*.05*a,1.); }`,{side:Ce,blending:Dn,depthWrite:!1,transparent:!0})),this.cone.frustumCulled=!1,this.scene.add(this.cone);let r=420,a=new Float32Array(3*r),l=new Float32Array(r);for(let x=0;x<r;x++)a[3*x]=Math.random(),a[3*x+1]=Math.random(),a[3*x+2]=Math.random(),l[x]=Math.random();let o=new ye;o.setAttribute("position",new $t(a,3)),o.setAttribute("aS",new $t(l,1)),this.dust=new as(o,this.mat("precision highp float; uniform mat4 uVP; uniform float uTime; uniform vec3 uKeyPos,uKeyDir,uCam; uniform vec2 uKeyCone; uniform float uPR; in vec3 position; in float aS; out float vA; void main(){ vec3 p=fract(position+vec3(sin(uTime*.05+aS*40.)*.04+uTime*.004,-uTime*(.004+.008*aS),uTime*.006*(aS-.3))); p=(p-.5)*vec3(2.2,2.2,2.6)+vec3(0.,-.1,.2); vec3 d=uKeyPos-p; float r=length(d); float c=dot(-d/r,uKeyDir); float z=length(p-uCam); vA=smoothstep(uKeyCone.y,uKeyCone.x,c)/(r*r)*.22*(.3+aS)*smoothstep(.12,.35,z); gl_Position=uVP*vec4(p,1.); gl_PointSize=clamp(uPR*(1.1+2.4*aS)/z,1.,9.*uPR); }","precision highp float; uniform vec3 uKeyCol; in float vA; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(uKeyCol*vA*.05*smoothstep(1.,.1,d),1.); }",{uniforms:{uPR:{value:1}},blending:Dn,depthWrite:!1,transparent:!0})),this.dust.frustumCulled=!1,this.scene.add(this.dust);let c=46,h=new Float32Array(3*c),d=new Float32Array(c);for(let x=0;x<c;x++){let p=Math.random()<.5?-1:1,m=(.35+Math.random()*1)*p,T=6+Math.random()*7;h[3*x]=Math.sin(m)*T,h[3*x+1]=-.9+Math.random()*1.5+(T-6)*.12,h[3*x+2]=-Math.cos(m)*T,d[x]=Math.random()}let u=new ye;u.setAttribute("position",new $t(h,3)),u.setAttribute("aS",new $t(d,1)),this.crowd=new as(u,this.mat("precision highp float; uniform mat4 uVP; uniform float uTime,uPR,uExc; in vec3 position; in float aS; out float vA; out float vS; void main(){ float t=uTime*(.12+.2*aS)+aS*50.; float puff=pow(max(sin(t),0.),18.); vA=(.10+puff*1.6+uExc*.35)*step(.0,aS); vS=aS; vec3 p=position+vec3(sin(uTime*.5+aS*30.)*.03,sin(uTime*(1.+2.*uExc)+aS*20.)*(.015+.05*uExc),0.); gl_Position=uVP*vec4(p,1.); gl_PointSize=uPR*(2.2+1.8*puff); }","precision highp float; in float vA,vS; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.27,.06)*vA*.9*smoothstep(1.,.0,d),1.); }",{uniforms:{uPR:{value:1},uExc:{value:0}},blending:Dn,depthWrite:!1,transparent:!0})),this.crowd.frustumCulled=!1,this.scene.add(this.crowd);let g=this.ward=new xi;g.visible=!1,this.scene.add(g);let v=this.mat(t,"precision highp float; uniform float uK; in vec2 vUv; out vec4 o; void main(){ vec2 q=abs(vUv-.5)*2.; float a=smoothstep(1.,.86,q.x)*smoothstep(1.,.7,q.y); o=vec4(vec3(.86,1.,.90)*7.*a*uK,1.); }",{uniforms:{uK:{value:1}},side:Pe});this.tubes=[];for(let x=0;x<7;x++){let p=new oe(new Pi(1.15,.13),v.clone());p.material.uniforms={...v.uniforms,uK:{value:1}},p.frustumCulled=!1,g.add(p),this.tubes.push(p)}this.ceil=new oe(new Pi(5,26),this.mat(t,"precision highp float; uniform float uTime,uOff; in vec3 vW; out vec4 o; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } void main(){ float z=mod(vW.z+uOff,2.2)-1.1; float d=length(vec2(max(abs(vW.x)-.5,0.),z)); vec2 g=abs(fract(vec2(vW.x,vW.z+uOff)*1.65)-.5); float s=smoothstep(.485,.47,max(g.x,g.y)); vec3 c=vec3(.10,.115,.10)*(.10+.55*exp(-d*3.2))*(.55+.45*s); c*=.8+.2*h(floor(vec2(vW.x,vW.z+uOff)*1.65)); o=vec4(c*exp(-abs(vW.z)*.35),1.); }",{uniforms:{uOff:{value:0}},side:Pe})),this.ceil.rotation.x=Math.PI/2,this.ceil.position.y=1.32,this.ceil.frustumCulled=!1,g.add(this.ceil),this.pen=new oe(new In(.0065,16,12),this.mat(t,"precision highp float; uniform float uK; out vec4 o; void main(){ o=vec4(vec3(1.,.97,.86)*uK,1.); }",{uniforms:{uK:{value:40}}})),this.pen.visible=!1,this.pen.frustumCulled=!1,this.scene.add(this.pen),this.drops=new Yl(this)}size(t,e,i){this.W=t,this.H=e,this.pr=i,this.r.setPixelRatio(1),this.r.setSize(t*i|0,e*i|0,!1),this.cam.aspect=t/e,this.apply()}apply(){let t=Math.max(16,this.W*this.pr*this.scale|0),e=Math.max(16,this.H*this.pr*this.scale|0);this.post.size(t,e,this.r.domElement.width,this.r.domElement.height,this.q),this.rw=t,this.rh=e}snap(t,e){let i=this.r,s=this.U;t.updateProjectionMatrix(),t.updateMatrixWorld(!0),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uCam.value.setFromMatrixPosition(t.matrixWorld),this.scene.traverse(r=>{r.matrixAutoUpdate&&r.updateMatrix(),r.matrixWorld.copy(r.matrix)}),i.setRenderTarget(e),i.setClearColor(0,1),i.clear(!0,!0,!1),i.render(this.scene,t)}arenaOn(t){for(let e of[this.log,this.cone,this.dust,this.crowd])e.visible=t}lampK(t){this.U.uKeyCol.value.set(1,.91,.79).multiplyScalar(15*t)}lamp(t,e=1){let i=Math.sin(t*.83)*.055*e+Math.sin(t*2.1)*.012*e,s=Math.cos(t*.61)*.035*e,r=this.U.uKeyPos.value;r.set(-.22+3*Math.sin(i),1.95,.98+3*Math.sin(s)),this.U.uKeyDir.value.set(.02-r.x*.85,-.1-r.y,.02-r.z*.8).normalize(),this.cone.position.copy(r),this.cone.quaternion.setFromUnitVectors(new Ye(0,-1,0),this.U.uKeyDir.value)}render(t){let e=this.U,i=this.cam,s=this.r;if(s.info.reset(),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),this.vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),e.uCam.value.setFromMatrixPosition(i.matrixWorld),e.uPx.value=2*Math.tan(i.fov*Math.PI/360)/this.rh,this.dust.material.uniforms.uPR.value=this.crowd.material.uniforms.uPR.value=this.rh/540,this.scene.traverse(r=>{r.matrixAutoUpdate&&r.updateMatrix(),r.matrixWorld.copy(r.matrix)}),this.q.shadow&&this.casters.length){let r=this.sCam;r.position.copy(e.uKeyPos.value),r.up.set(0,0,-1),r.lookAt(0,-.02,.18),r.updateMatrixWorld(!0),r.updateProjectionMatrix(),e.uShadowM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let l=this.vp.clone();this.vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),s.setRenderTarget(this.shadowRT),s.clear(!0,!0,!1),this.sScene??=new Xi;for(let o of this.casters)if(o.mesh.visible&&o.mesh.parent){let c=o.mesh.material;o.mesh.material=o.depth,s.render(o.mesh,r),o.mesh.material=c}this.vp.copy(l)}s.setRenderTarget(this.post.hdr),s.setClearColor(0,1),s.clear(!0,!0,!1),s.render(this.scene,i),this.post.run(t)}},Yl=class{constructor(t){let e=this.N=620;this.i=0;let i=this.g=new Ln;i.setAttribute("position",new ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.a=new Yi(new Float32Array(4*e),4),this.b=new Yi(new Float32Array(4*e),4),this.c=new Yi(new Float32Array(4*e),4),i.setAttribute("iA",this.a),i.setAttribute("iB",this.b),i.setAttribute("iC",this.c),i.instanceCount=e,this.m=new oe(i,t.mat("precision highp float; uniform mat4 uVP; uniform vec3 uCam; uniform float uClock; in vec3 position; in vec4 iA,iB,iC; out vec2 vQ; out vec4 vC; out vec3 vW; void main(){ float t=uClock-iA.w; vQ=position.xy; vC=iC; if(t<0.||t>iC.w){ gl_Position=vec4(2.,2.,2.,1.); return; } float dr=mix(1.6,.5,iC.y); vec3 v0=iB.xyz; float k=(1.-exp(-dr*t))/dr; vec3 p=iA.xyz+v0*k+vec3(0.,-4.6*t*t,0.); vec3 v=v0*exp(-dr*t)+vec3(0.,-9.2*t,0.); vec3 V=normalize(uCam-p); float sp=length(v); vec3 d=normalize(v-V*dot(v,V)+1e-5); vec3 s=normalize(cross(d,V)); float R=iB.w; float st=1.+min(sp*1.1*iC.z,9.); vW=p+(d*position.y*st+s*position.x)*R; gl_Position=uVP*vec4(vW,1.); }",`precision highp float; ${bi} in vec2 vQ; in vec4 vC; in vec3 vW; out vec4 o; void main(){ float r=length(vQ); if(r>1.) discard; vec3 V=normalize(cameraPosition-vW); vec3 L; float at=keyAtt(vW,L); vec3 n=normalize(vec3(vQ,sqrt(max(0.,1.-r*r)))); vec3 blood=vec3(.085,.0022,.0018), wat=vec3(.10,.115,.13); bool w=vC.x>.5; vec3 A=w?wat:blood; float a=w?.08+.42*smoothstep(.55,.98,r)*smoothstep(1.,.93,r)+.5*pow(max(n.y*.8+n.z*.4,0.),18.):.94; vec3 c=uKeyCol*at*(A*(.35+.5*n.y)+vec3(pow(max(n.y*.8+n.z*.4,0.),24.)*(w?1.1:.22))); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); c+=q*(A*.5+vec3(pow(max(dot(n,normalize(Lr*vec3(1.,1.,-1.))),0.),12.)*.7)); } vec3 d=uFlashPos-vW; c+=uFlashCol/dot(d,d)*(A*.6+vec3(.25*pow(n.z,20.))); o=vec4(c*a,a); }`,{uniforms:{uClock:{value:0}},transparent:!0,depthWrite:!1,blending:cn,blendSrc:Mi,blendDst:Gs})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.scene.add(this.m),this.t=0}add(t,e,i,s,r=.9,a=1){let l=this.i=(this.i+1)%this.N;this.a.array.set([t.x,t.y,t.z,this.t],4*l),this.b.array.set([e.x,e.y,e.z,i],4*l),this.c.array.set([s,Math.random(),a,r],4*l),this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}burst(t,e,i,s,r,a=.5,l=.0022,o=.9){let c=new Ye,h=new Ye;for(let d=0;d<i;d++)c.set((Math.random()-.5)*2,(Math.random()-.35)*2,(Math.random()-.5)*2).multiplyScalar(a).add(e).multiplyScalar(s*(.25+Math.random())),h.copy(t).add(new Ye((Math.random()-.5)*.03,(Math.random()-.5)*.025,(Math.random()-.5)*.015)),this.add(h,c,l*(.35+Math.random()*Math.random()*1.9),r,o*(.6+.6*Math.random()))}step(t){this.t+=t,this.m.material.uniforms.uClock.value=this.t}},vg="precision highp float; in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Kl=class{constructor(t){this.S=t,this.scene=new Xi,this.cam=new ln(-1,1,1,-1,0,1);let e=new ye;e.setAttribute("position",new ve([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new oe(e),this.q.frustumCulled=!1,this.scene.add(this.q);let i=(r,a)=>new Be({glslVersion:qe,uniforms:a,vertexShader:vg,fragmentShader:r,depthTest:!1,depthWrite:!1});this.down=i("precision highp float; uniform sampler2D t; uniform vec2 px; uniform float th; in vec2 vUv; out vec4 o; vec3 s(vec2 d){ return min(texture(t,vUv+d*px).rgb,vec3(24.)); } void main(){ vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625; if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th*.6,th*2.4,l); } o=vec4(c,1.); }",{t:{value:null},px:{value:new kt},th:{value:0}}),this.up=i("precision highp float; uniform sampler2D t,b; uniform vec2 px; in vec2 vUv; out vec4 o; void main(){ vec3 c=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=texture(t,vUv+px*1.6*vec2(cos(a),sin(a))).rgb; } o=vec4(c*.125*.75+texture(b,vUv).rgb,1.); }",{t:{value:null},b:{value:null},px:{value:new kt}});let s=()=>new kt;this.u={t:{value:null},b:{value:null},px:{value:s()},asp:{value:1},time:{value:0},expo:{value:1.5},bloom:{value:.55},vig:{value:1},grain:{value:.05},ab:{value:0},dbl:{value:0},blur:{value:0},dir:{value:s()},zoom:{value:0},lid:{value:0},hurt:{value:0},blood:{value:0},swL:{value:0},swR:{value:0},desat:{value:0},white:{value:0},black:{value:0},wet:{value:0},wob:{value:0},letter:{value:0},warm:{value:0},sharp:{value:.25},edge:{value:0},soft:{value:0},eyL:{value:0},eyR:{value:0},s1:{value:null},s2:{value:null}},this.fin=i(`precision highp float; uniform sampler2D t,b,s1,s2; uniform vec2 px,dir; uniform float soft,eyL,eyR; uniform float asp,time,expo,bloom,vig,grain,ab,dbl,blur,zoom,lid,hurt,blood,swL,swR,desat,white,black,wet,wob,letter,warm,sharp,edge; in vec2 vUv; out vec4 o;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec3 aces(vec3 v){ // AgX (minimal fit), slightly punched
  const mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); const mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
  v=I*max(v,1e-6); v=clamp((log2(v)+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.22)); v=l+1.18*(v-l); v=O*v; return clamp(v,0.,1.); }
vec3 S(vec2 u){ return texture(t,u).rgb; }
void main(){ vec2 u=vUv, c=u-.5; float shade=1.;
  if(wob>0.) u+=vec2(sin(time*2.3+u.y*5.),cos(time*1.9+u.x*4.))*.012*wob;
  // water on the eye
  vec3 dropL=vec3(0.); if(wet>0.){ for(int k=0;k<3;k++){ float sc=k==0?5.:k==1?10.:19.; vec2 q=vec2(vUv.x*asp,vUv.y)*sc; float col=floor(q.x); q.y+=time*(.25+.9*h(vec2(col,k)))*(k==0?1.7:.7)*(1.-.4*wet); vec2 id=floor(q),f=fract(q)-.5; float r=h(id+float(k)*7.); vec2 of=(vec2(h(id+1.7),h(id+5.3))-.5)*.55; vec2 e=f-of; e.y*=.62+.3*r; float R=mix(.10,.40,r*r); float on=step(1.-wet*(k==0?.62:.55),h(id+9.1)); float d=length(e); float m=on*smoothstep(R,R*.75,d); u+=m*e*(.42/sc)*2.2*(d/R); dropL+=m*pow(max(0.,dot(normalize(vec3(e/R,.6)),normalize(vec3(-.4,.7,.5)))),16.)*.22; } u+=(vec2(n(vUv*9.+time*.7),n(vUv*9.-time*.6+5.))-.5)*.035*wet; }
  vec3 col; vec2 dv=dir*blur; float z=zoom; int N=(blur>0.001||z>0.001)?9:1;
  if(N==1){ col=S(u); vec3 e1=S(u+vec2(px.x,0.)),e2=S(u-vec2(px.x,0.)),e3=S(u+vec2(0.,px.y)),e4=S(u-vec2(0.,px.y)); float k=0.; if(edge>0.){ vec4 q=vec4(e1.g+e1.r*.5,e2.g+e2.r*.5,e3.g+e3.r*.5,e4.g+e4.r*.5); q=q/(q+.12); vec2 g=vec2(q.x-q.y,q.z-q.w); float m=length(g); if(m>.10){ k=1.; vec2 t=vec2(-g.y,g.x)/m*px; col=(col+S(u+t*.75)+S(u-t*.75)+.5*(S(u+t*1.75)+S(u-t*1.75)))*.25; } } if(k==0.) col=max(col+(col-(e1+e2+e3+e4)*.25)*sharp,0.); } else { col=vec3(0.); float j=h(gl_FragCoord.xy+fract(time)*50.); for(int i=0;i<9;i++){ float k=(float(i)+j)/9.-.5; vec2 q=u+dv*k-c*z*(k+.5); col+=S(q); } col/=9.; }
  if(soft>.004){ float k=clamp(soft,0.,1.); vec2 o1=px*3.,o2=px*9.; vec3 a=(texture(s1,u+o1).rgb+texture(s1,u-o1).rgb+texture(s1,u+vec2(o1.x,-o1.y)).rgb+texture(s1,u+vec2(-o1.x,o1.y)).rgb)*.25; vec3 e=(texture(s2,u+o2).rgb+texture(s2,u-o2).rgb+texture(s2,u+vec2(o2.x,-o2.y)).rgb+texture(s2,u+vec2(-o2.x,o2.y)).rgb+texture(s2,u).rgb*2.)/6.; float rim=smoothstep(.10,.75,length(c)); float q=clamp(k*(.85+.55*rim),0.,1.); col=q<.5?mix(col,a,q*2.):mix(a,e,q*2.-1.); }
  if(ab>0.){ vec2 q=c*ab*(.4+dot(c,c)*3.); col.r=mix(col.r,S(u+q).r,.85); col.b=mix(col.b,S(u-q).b,.85); }
  if(dbl>0.){ float w=dbl*(.8+.2*sin(time*1.7)); vec2 q=vec2(.055*w,.012*w*sin(time*1.1)); col=mix(col,S(u+q)*.52+S(u-q)*.52,min(1.,dbl*1.4)); }
  col+=texture(b,u).rgb*bloom*(1.+1.5*wet); col+=dropL;
  col*=expo; col=mix(col,col*vec3(1.10,.96,.80),warm); col=aces(col);
  float l=dot(col,vec3(.3,.59,.11)); col=mix(col,vec3(l),desat); col=mix(col,col*col*(3.-2.*col),.22); col+=vec3(-.004,.0,.008)*(1.-l);
  float r=length(c*vec2(1.12,1.25)); col*=1.-vig*smoothstep(.30,.92,r)*.80;
  // pain: blood in the eye, the swelling closes in from its own side
  if(hurt>.004||blood>.004){ float e=n(vUv*4.+3.)*.5+n(vUv*11.)*.3; float ed=smoothstep(.30,.75,r+e*.22-.08); col=mix(col,vec3(l*.55,.0,.0)+vec3(.10,.0,.0)*ed,ed*hurt); if(blood>0.){ float bb=smoothstep(1.05-blood*.75,1.2-blood*.65,r*1.25+e*.6); col=mix(col,col*vec3(.55,.03,.03)+vec3(.045,.0,.0),bb*.92); } }
  if(swL>.01||swR>.01){ float w1=n(vUv*vec2(3.,5.)),w2=n(vUv*vec2(3.,5.)+7.),by=sin(vUv.y*3.14); float sl=smoothstep(.10+.44*swL,-.02,vUv.x-.06*w1-.10*swL*by)*min(1.,swL*2.2); float sr=smoothstep(.10+.44*swR,-.02,1.-vUv.x-.06*w2-.10*swR*by)*min(1.,swR*2.2); col=mix(col,vec3(.028,.006,.006),clamp(sl+sr,0.,1.)*.96); }
  // an eye that took the blow: its half of the world shuts
  if(eyL>.004||eyR>.004){ float bow=.045*cos(c.y*3.1416)+.02*(n(vUv*vec2(2.,7.))-.5); float hl=smoothstep(.55,.43,vUv.x-bow), hr=smoothstep(.55,.43,1.-vUv.x-bow); float y=abs(c.y)*1.7; float oL=(1.-eyL)*1.15,oR=(1.-eyR)*1.15; float m=max(hl*smoothstep(oL-.30,oL,y+.001),hr*smoothstep(oR-.30,oR,y+.001)); col=mix(col,col*.045+vec3(.045,.007,.006)*(.45+.55*n(vUv*vec2(5.,3.)+time*.15)),m*.98); }
  // eyelids
  if(lid>0.){ float yy=abs(c.y)+.30*c.x*c.x; float op=(1.-lid)*.70; float k=smoothstep(op-.12*(1.-lid)-.02,op+.02,yy); col=mix(col,vec3(.018,.004,.003),k); }
  col+=(h(gl_FragCoord.xy+fract(time*7.)*100.)-.5)*grain*(1.2-l); col=mix(col,vec3(1.,.97,.93),white); col*=1.-black; if(letter>0.) col*=step(letter,vUv.y)*step(letter,1.-vUv.y); o=vec4(max(col,0.),1.); }`,this.u)}size(t,e,i,s,r){if(this.w===t&&this.h===e&&this.ms===r.msaa&&this.lt===r.lite&&this.bl===r.bloom)return;this.w=t,this.h=e,this.ms=r.msaa,this.lt=r.lite,this.bl=r.bloom,this.u.edge.value=r.msaa?0:1;for(let c of[this.hdr,...this.b||[],...this.c||[],...this.sf||[]])c?.dispose();let l={...r.lite&&this.S.gl.getExtension("EXT_color_buffer_float")?{type:qs,format:Xs,internalFormat:"R11F_G11F_B10F"}:{type:ke,format:Te},depthBuffer:!1,minFilter:Me,magFilter:Me};this.hdr=new me(t,e,{...l,depthBuffer:!0,samples:r.msaa||0}),this.b=[],this.c=[],this.sf=[2,4,8,16].map(c=>new me(Math.max(4,t/c|0),Math.max(4,e/c|0),l));let o=r.bloom??4;for(let c=0;c<o;c++){let h=Math.max(4,t>>c+1),d=Math.max(4,e>>c+1);this.b.push(new me(h,d,l)),c<o-1&&this.c.push(new me(h,d,l))}}pass(t,e){this.q.material=t;let i=this.S.r;i.setRenderTarget(e),i.render(this.scene,this.cam)}run(){let t=this.hdr;this.b.forEach((i,s)=>{this.down.uniforms.t.value=t.texture,this.down.uniforms.px.value.set(1/t.width,1/t.height),this.down.uniforms.th.value=s?0:.55,this.down.uniformsNeedUpdate=!0,this.pass(this.down,i),t=i});for(let i=this.c.length-1;i>=0;i--)this.up.uniforms.t.value=t.texture,this.up.uniforms.b.value=this.b[i].texture,this.up.uniforms.px.value.set(1/t.width,1/t.height),this.up.uniformsNeedUpdate=!0,this.pass(this.up,this.c[i]),t=this.c[i];let e=this.u;if(e.soft.value>.004){let i=this.hdr;for(let s=0;s<4;s++){let r=this.sf[s];this.down.uniforms.t.value=i.texture,this.down.uniforms.px.value.set(1/i.width,1/i.height),this.down.uniforms.th.value=0,this.down.uniformsNeedUpdate=!0,this.pass(this.down,r),i=r}e.s1.value=this.sf[1].texture,e.s2.value=this.sf[3].texture}e.t.value=this.hdr.texture,e.b.value=t.texture,e.px.value.set(1/this.w,1/this.h),e.asp.value=this.w/this.h,this.pass(this.fin,null)}};var cu={jab:{w:.05,g:.08,r:.16,dmg:5,st:8,bal:.05},hook:{w:.1,g:.11,r:.23,dmg:11,st:15,bal:.16},upper:{w:.14,g:.11,r:.3,dmg:15,st:19,bal:.17}},ho={jab:{tele:.36,g:.12,r:.24,dmg:7},cross:{tele:.54,g:.13,r:.4,dmg:12},hook:{tele:.6,g:.15,r:.46,dmg:15},upper:{tele:.66,g:.14,r:.56,dmg:19},smash:{tele:1,g:.15,r:.8,dmg:27}},kn=[{id:"d",hp:230,speed:.78,pow:.6,read:.14,guard:.22,rest:[1.3,2.2],sets:[["jab"],["cross"],["jab","cross"],["hook"]],w:[4,3,2,1.4]},{id:"b",hp:350,speed:1.06,pow:.6,read:.32,guard:.34,rest:[.85,1.6],sets:[["jab","jab"],["jab","cross"],["jab","jab","hook"],["hook"],["feint","jab"]],w:[4,3,2,2,1.2]},{id:"a",hp:440,speed:.98,pow:.82,read:.32,guard:.42,rest:[.85,1.55],sets:[["hook","hook"],["cross","hook"],["jab","upper"],["smash"],["hook","upper"]],w:[3,3,2,1.2,1.8]},{id:"c",hp:520,speed:1.02,pow:.98,read:.4,guard:.4,rest:[.8,1.5],counter:.3,sets:[["cross"],["hook","hook"],["smash"],["feint","hook"],["cross","upper"],["feint","smash"]],w:[2.4,3,2,2.2,2,1.2]},{id:"e",hp:620,speed:1.22,pow:.8,read:.52,guard:.4,rest:[.6,1.25],counter:.45,sets:[["jab","jab","cross"],["jab","hook","upper"],["feint","smash"],["hook","hook","cross"],["cross","upper"],["jab","feint","hook"]],w:[3,3,1.5,2.4,2,2.4]}],nr=(n,t,e)=>Math.min(e,Math.max(t,n)),sr=(n,t,e)=>Math.abs(t-n)<=e?t:n+Math.sign(t-n)*e;function xg(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zl=()=>({pow:1,take:1,slow:1,wind:1,foot:1,sight:1}),uo=class{constructor(t,e=Zl(),i=1,s={}){this.f=t,this.k=e,this.r=xg(i),this.ev=[],this.t=0,this.over=null,this.hold=1.2,this.combo=0,this.comboT=0,this.stats={thrown:0,landed:0,taken:0,slips:0,best:0},this.me={hp:s.meHp??100,st:100,bal:1,lean:0,leanT:0,back:0,backT:0,guard:!1,p:null,next:null,leanAt:-9,backAt:-9,stun:0,wob:0,wobS:0,sw:{L:s.swL??0,R:s.swR??0},held:0},this.op={hp:s.opHp??t.hp,max:t.hp,bal:1,lean:0,leanT:0,back:0,backT:0,guard:0,guardT:0,state:"rest",t:0,dur:1.4,q:[],a:null,seen:{},last:"",eye:s.eye??{L:0,R:0},react:0,stag:0,daze:0,tough:0}}emit(t,e={}){this.ev.push({type:t,...e})}lean(t){let e=this.me;(Math.sign(t)!==Math.sign(e.leanT)||Math.abs(t)-Math.abs(e.leanT)>.35)&&Math.abs(t)>.4&&(e.leanAt=this.t),e.leanT=nr(t,-1,1)}step_(t){let e=this.me;t>.4&&e.backT<=.4&&(e.backAt=this.t),e.backT=nr(t,-.6,1)}punch(t,e){let i=this.me;return this.over||this.hold>0||i.stun>0||i.wob>0?!1:i.p&&!(i.p.hit&&i.p.hand!==t&&i.p.t>i.p.at+.045)?((!i.p||i.p.t>i.p.at*.55)&&(i.next={hand:t,kind:e,t:.22}),!1):this.start(t,e)}start(t,e){let i=this.me,s=cu[e],r=i.st<s.st*.8,a=r?1.5:1;return i.st=Math.max(0,i.st-s.st/this.k.wind),i.p={hand:t,kind:e,t:0,at:(s.w+s.g)*a,end:(s.w+s.g+s.r)*a,w:s.w*a,tired:r,hit:!1},i.next=null,i.guardLag=.12,this.stats.thrown++,this.emit("swing",{who:"me",hand:t,kind:e}),this.answer(t,e),!0}answer(t,e){let i=this.op,s=this.f;if(i.stag>0||i.state==="hurt")return;let r=t+e;i.seen[r]=(i.seen[r]||0)+1;for(let c in i.seen)c!==r&&(i.seen[c]*=.6);let a=Math.max(0,i.seen[r]-2)*.16,l=t>0?i.eye.L:i.eye.R,o=(s.read+a)*(1-.75*l)*(e==="jab"?.7:e==="hook"?1:1.15);i.state==="recover"?o*=.12:i.state==="tele"?o*=.25:i.state==="go"&&(o=0),this.r()<o&&(this.r()<.55||e==="jab"?(i.react=.42,i.how="guard",i.guardT=1,i.guard=Math.max(i.guard,.55)):(i.react=.4,i.how=e==="hook"?"back":"slip",i.how==="back"?i.backT=1:i.leanT=-t*.95),i.dodge=i.how!=="guard")}land(t){let e=this.me,i=this.op,s=cu[t.kind],r=t.hand,a,l=e.back>.45||i.back>.55||e.back+i.back>.7,o=t.kind==="jab"?Math.abs(i.lean)>.62:t.kind==="upper"?Math.abs(i.lean)>.5:i.lean*r<-.62,c=i.state==="recover"||i.stag>0||i.state==="hurt",h=i.state==="tele";if(l||o){this.combo=0,e.bal-=.07/this.k.foot,this.emit("miss",{who:"me",hand:r,kind:t.kind});return}let d=i.guard>.5&&i.stag<=0,u=1,g=!1;d&&(t.kind==="jab"?(u=.06,g=!0):t.kind==="hook"?(u=.32,g=!0):u=.85);let v=this.slipT>0&&!g,x=s.dmg*this.k.pow*u*(t.tired?.55:1);if(c&&(x*=1.3),v&&(x*=1.7),h&&!g&&t.kind!=="jab"&&(x*=1.15),this.combo=g?0:this.combo+1,this.comboT=1.1,g||(x*=1+Math.min(.4,.06*(this.combo-1))),this.stats.best=Math.max(this.stats.best,this.combo),t.kind==="jab"){let T=this.r();a=T<.42?"nose":T<.68?"lip":r>0?"eyeL":"eyeR"}else if(t.kind==="hook"){let T=this.r();a=(T<.4?"cheek":T<.72?"eye":"jaw")+(r>0?"L":"R")}else a=this.r()<.6?"lip":r>0?"jawL":"jawR";i.hp-=x,i.bal-=s.bal*(g?.35:1)*(v?1.7:1),g||(this.stats.landed++,a==="eyeL"&&(i.eye.L=Math.min(1,i.eye.L+x*.022)),a==="eyeR"&&(i.eye.R=Math.min(1,i.eye.R+x*.022)));let p=nr(x/24,.06,1),m=!1;if(!g&&h&&(t.kind!=="jab"||this.r()<.15)&&this.f.id!=="e"|v&&(m=!0),g||(i.daze=Math.min(1,i.daze+.1+.55*p)),!g&&(m||c&&x>9||x>9.5&&this.r()<(i.tough>0?.22:.62))&&(i.tough=1.6,this.set("hurt",.36+.36*p),i.q=[],i.a=null),this.emit("hit",{who:"op",hand:r,kind:t.kind,zone:a,power:p,dmg:x,blocked:g,counter:v,stop:m,combo:this.combo}),v&&(this.slipT=0),i.hp<=0){i.hp=0,this.over="win",this.emit("ko",{who:"op",hand:r,kind:t.kind,zone:a});return}i.bal<=0?(i.bal=1,i.daze=1,i.stag=2.1,i.q=[],i.a=null,i.guardT=0,this.set("stagger",2.1),this.emit("stagger",{who:"op",side:-r})):g&&this.f.counter&&this.r()<this.f.counter&&i.state==="rest"&&(i.q=[this.r()<.5?"cross":"jab"],this.next())}set(t,e){let i=this.op;i.state=t,i.t=0,i.dur=e}plan(){let t=this.f,e=this.op,i=this.r()*t.w.reduce((r,a)=>r+a),s=0;for(;(i-=t.w[s])>0;)s++;e.q=t.sets[s].slice(),this.next()}next(){let t=this.op,e=this.f;if(!t.q.length){let[h,d]=e.rest,u=1-.25*(1-t.hp/t.max);this.set("rest",(h+(d-h)*this.r())*u),t.guardT=this.r()<e.guard?1:0;return}let i=t.q.shift(),s=i==="feint",r=s?"cross":i,a=this.lastHand=r==="jab"?-1:this.r()<.5?1:-1,l=ho[r];t.a={kind:r,hand:a,feint:s},t.guardT=0;let o=t.state==="recover"||t.chain?.74:1;t.chain=t.q.length>0;let c=l.tele/e.speed*o*(s?.8:1);this.set("tele",c),this.emit("tele",{hand:a,kind:r,dur:c,feint:s})}strike(){let t=this.me,e=this.op,i=e.a,s=ho[i.kind],r=i.hand,a=!0,l=t.back,o=t.lean;if(i.kind==="jab"||i.kind==="cross"||i.kind==="smash"?a=Math.abs(o)<.46&&l<(i.kind==="smash"?.8:.62):i.kind==="hook"?a=o*r>-.42&&l<.5:a=Math.abs(o)<.36&&l<.66,!a){let g=this.t-Math.max(t.leanAt,t.backAt),v=g<.34;this.stats.slips++,this.slipT=v?1*this.k.slow:.55,this.emit("slip",{hand:r,kind:i.kind,perfect:v}),v&&(e.long=.35);return}let c=s.dmg*this.f.pow*this.k.take,h=t.guard&&!(t.p&&!t.p.hit),d=!1;h?(i.kind==="upper"?c*=.62:(c*=i.kind==="smash"?.42:.16,d=!0),t.bal-=(i.kind==="smash"?.42:i.kind==="hook"?.17:.09)/this.k.foot,t.st=Math.max(0,t.st-s.dmg*.8)):t.bal-={jab:.08,cross:.16,hook:.24,upper:.2,smash:.4}[i.kind]/this.k.foot*(Math.abs(o)>.5?1.5:1),t.p&&!t.p.hit&&(c*=1.2),t.hp-=c,this.combo=0,this.stats.taken++;let u=nr(c/24,.06,1);if(d||(t.stun=.1+.22*u,c>9&&(t.p=null,t.next=null),i.kind!=="upper"&&(t.sw[r>0?"R":"L"]=Math.min(1,t.sw[r>0?"R":"L"]+c*.011/this.k.sight))),this.emit("hit",{who:"me",hand:r,kind:i.kind,power:u,dmg:c,blocked:d}),t.hp<=0){t.hp=0,this.over="lose",this.emit("ko",{who:"me",hand:r,kind:i.kind});return}t.bal<=0&&(t.bal=.55,t.wob=1.5,t.wobS=r>0?-1:1,t.fix=0,t.guard=!1,t.p=null,this.emit("wobble",{side:t.wobS}))}step(t){this.t+=t;let e=this.me,i=this.op,s=this.k;if(this.hold>0){this.hold-=t,this.move(t);return}if(this.over){this.move(t);return}if(this.slipT=Math.max(0,(this.slipT||0)-t),(this.comboT-=t)<0&&(this.combo=0),e.stun=Math.max(0,e.stun-t),e.next&&(e.next.t-=t)<0&&(e.next=null),e.guardLag=Math.max(0,(e.guardLag||0)-t),e.wob>0){if(e.wob-=t,e.leanT*e.wobS<-.45&&(e.fix+=t),e.fix>.22)e.wob=0,e.bal=.8,this.emit("steady");else if(e.wob<=0){let r=16*s.take;if(e.hp-=r,e.bal=.8,e.stun=.6,this.emit("slipoff",{side:e.wobS,dmg:r}),e.hp<=0){e.hp=0,this.over="lose",this.emit("ko",{who:"me",hand:-e.wobS,kind:"fall"});return}}}if(e.st=Math.min(100,e.st+t*(e.p?4:e.guard?11:21)*s.wind),e.held=Math.abs(e.lean)>.7?e.held+t:0,e.bal=nr(e.bal+t*(e.held>.9?-.3:.1)*s.foot,e.held>.9?-.1:0,1),e.bal<=0&&e.wob<=0&&(e.bal=.55,e.wob=1.5,e.wobS=Math.sign(e.lean)||1,e.fix=0,this.emit("wobble",{side:e.wobS})),e.p){let r=e.p;if(r.t+=t,!r.hit&&r.t>=r.at&&(r.hit=!0,this.land(r),this.over))return;r.t>=r.end&&(e.p=null)}if(e.next&&(!e.p||e.p.hit&&e.p.hand!==e.next.hand&&e.p.t>e.p.at+.045)&&e.stun<=0&&e.wob<=0&&this.start(e.next.hand,e.next.kind),i.t+=t,i.stag=Math.max(0,i.stag-t),i.tough=Math.max(0,i.tough-t),i.daze=Math.max(0,i.daze-t*(.26+.5*i.daze)),i.bal=Math.min(1,i.bal+t*.06),i.react>0&&(i.react-=t)<=0&&(i.leanT=0,i.backT=0,i.how==="guard"&&(i.guardT=0)),i.state==="rest")i.t>i.dur?i.react>0||this.plan():i.react<=0&&(i.leanT=.22*Math.sin(this.t*1.1+2)+.1*Math.sin(this.t*2.7),i.backT=.12+.12*Math.sin(this.t*.8));else if(i.state==="tele")i.t>i.dur&&(i.a.feint?(this.emit("feint",{hand:i.a.hand}),this.next()):(this.set("go",ho[i.a.kind].g/Math.sqrt(this.f.speed)),this.emit("swing",{who:"op",hand:i.a.hand,kind:i.a.kind}),i.leanT=0,i.backT=-.3));else if(i.state==="go"){if(i.t>i.dur){if(i.long=0,this.strike(),this.over)return;let r=i.q.length>0;this.set("recover",ho[i.a.kind].r/Math.sqrt(this.f.speed)*(r?.45:1)+(i.long||0)),i.backT=0}}else if((i.state==="recover"||i.state==="hurt"||i.state==="stagger")&&i.t>i.dur){if(i.state==="recover")this.next();else if(i.q=[],this.next(),i.state==="rest"){let r=i.daze>.42;i.dur*=r?.85:.45,i.guardT=r?0:1}}this.move(t)}move(t){let e=this.me,i=this.op,s=this.k.foot,r=(e.stun>0?3.5:8.5)*(.6+.4*s);e.lean=sr(e.lean,e.wob>0?e.wobS*.9+e.leanT*.5:e.leanT*(e.sw,1),t*r),e.back=sr(e.back,e.backT,t*6.5),e.guardOn=e.guard&&!e.p&&e.guardLag<=0&&e.stun<=0,i.lean=sr(i.lean,i.stag>0?Math.sin(this.t*5)*.5:i.leanT,t*6.5),i.back=sr(i.back,i.backT,t*5),i.guard=sr(i.guard,i.stag>0?0:i.guardT,t*7)}};var Y=(n=0,t=0,e=0)=>new B(n,t,e),zt=(n,t,e)=>n+(t-n)*e,Jt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),nt=(n,t,e)=>{let i=Jt((e-n)/(t-n));return i*i*(3-2*i)},uu=n=>1-(1-n)**3,gn=n=>n*n,ge=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),Bi=Y(0,-.15,-.02),mn=class{constructor(t,e){this.k=t,this.c=2*Math.sqrt(t)*e,this.x=Y(),this.v=Y()}step(t,e){let i=Math.max(1,Math.ceil(t/.006)),s=t/i;for(let r=0;r<i;r++)for(let a of["x","y","z"])this.v[a]+=(-(this.x[a]-(e?e[a]:0))*this.k-this.v[a]*this.c)*s,this.x[a]+=this.v[a]*s}zero(){this.x.set(0,0,0),this.v.set(0,0,0)}},$l=class{constructor(t,e){this.r=t,this.H=e;let i={format:Te,type:Je,depthBuffer:!1,generateMipmaps:!1};this.rt=new me(1024,1024,i),this.cam=new ln(0,1,1,0,-1,1),this.sc=new Xi;let s=new Pi(1,1),r=a=>new Be({glslVersion:qe,depthTest:!1,depthWrite:!1,transparent:!0,...a,uniforms:{c:{value:new ee},p:{value:new ee},a:{value:0},s:{value:0},k:{value:0}},vertexShader:"precision highp float; in vec3 position; uniform vec4 p; uniform float a; out vec2 q; void main(){ q=position.xy*2.; vec2 d=vec2(cos(a)*position.x*p.z-sin(a)*position.y*p.w,sin(a)*position.x*p.z+cos(a)*position.y*p.w); gl_Position=vec4((p.xy+d)*2.-1.,0.,1.); }",fragmentShader:"precision highp float; uniform vec4 c; uniform float s,k; in vec2 q; out vec4 o; float h(vec2 p){ vec3 v=fract(vec3(p.xyx)*.1031); v+=dot(v,v.yzx+33.33); return fract((v.x+v.y)*v.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ if(k>2.5){ o=c; return; } float r=length(q); float a; if(k<.5){ r+=(n(q*2.2+s)-.5)*.75+(n(q*6.+s*2.)-.5)*.28; a=smoothstep(1.,.12,r)*(.55+.6*n(q*3.4+s*3.)); } else if(k<1.5){ float w=(n(vec2(q.x*4.+s,s))-.5)*.9; float e=abs(q.y-w)*(1.+2.2*q.x*q.x); a=smoothstep(.55,.12,e)*smoothstep(1.,.7,abs(q.x)); } else { r+=(n(q*3.+s)-.5)*.5; a=smoothstep(.9,.5,r); } o=c*a; }"});this.add=r({blending:cn,blendEquation:Ni,blendSrc:Mi,blendDst:Mi,blendSrcAlpha:Mi,blendDstAlpha:Mi}),this.max=r({blending:cn,blendEquation:fa,blendSrc:Mi,blendDst:Mi}),this.mul=r({blending:cn,blendEquation:Ni,blendSrc:zs,blendDst:pa,blendSrcAlpha:zs,blendDstAlpha:Vs}),this.q=new oe(s,this.add),this.q.frustumCulled=!1,this.sc.add(this.q),this.uvZ={};for(let a of ci)this.uvZ[a]=this.uvAt(Bn[a]);this.drips=[],this.fadeT=0,this.clear()}uvAt(t){let e=this.H,i=e.p58,s=e.meta.scale/32767,r=1e9,a=0,l=e.meta.nhi;for(let o=0;o<l;o++){let c=i[3*o]*s-t[0],h=i[3*o+1]*s-t[1],d=i[3*o+2]*s-t[2],u=c*c+h*h+d*d;u<r&&e.n58[3*o+2]>-6e3&&(r=u,a=o)}return[e.hi_uv[2*a]/65535,e.hi_uv[2*a+1]/65535]}clear(){let t=this.r,e=t.getRenderTarget();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),this.drips=[]}stamp(t,e,i,s,r,a=0,l=0){let o=t.uniforms;o.p.value.set(e[0],e[1],i/.4,s/.4),o.c.value.set(...r),o.k.value=a,o.a.value=l,o.s.value=Math.random()*40,t.uniformsNeedUpdate=!0,this.q.material=t;let c=this.r,h=c.getRenderTarget(),d=c.autoClear;c.autoClear=!1,c.setRenderTarget(this.rt),c.render(this.sc,this.cam),c.setRenderTarget(h),c.autoClear=d}copy(t){this.cp??=new Be({glslVersion:qe,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null}},vertexShader:"precision highp float; in vec3 position; out vec2 v; void main(){ v=position.xy+.5; gl_Position=vec4(position.xy*2.,0.,1.); }",fragmentShader:"precision highp float; uniform sampler2D t; in vec2 v; out vec4 o; void main(){ o=texture(t,v); }"}),this.cp.uniforms.t.value=t.rt.texture,this.q.material=this.cp;let e=this.r,i=e.getRenderTarget(),s=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.sc,this.cam),e.setRenderTarget(i),e.autoClear=s}blow(t,e,i){let s=()=>(Math.random()-.5)*.018,r=[t[0]+s(),t[1]+s()],a=.024+.03*e;this.stamp(this.add,r,a*1.5,a*1.3,[0,0,.3+.55*e,0]),this.stamp(this.add,r,a,a*.9,[.05+.22*e,0,0,0],0,Math.random()*6)}cut(t,e,i,s=1){this.stamp(this.max,t,e,.0052,[0,.74+.26*s,0,0],1,i),this.stamp(this.max,t,e*1.15,.011,[0,.5,0,0],0,i),this.stamp(this.add,t,e*1.6,.02,[.12,0,.25,0],0,i),this.bleed(t,.5+.5*s)}bleed(t,e=1,i=.0034){this.drips.length>9&&this.drips.shift(),this.drips.push({u:t[0],v:t[1]-.004,l:(.05+.1*Math.random())*e,w:i,s:.01+.022*Math.random(),p:Math.random()*9,t:0})}step(t){if(this.fadeT+=t,this.fadeT>.4&&(this.fadeT=0,this.stamp(this.mul,[.5,.5],.8,.8,[1,.9985,.955,.93],3)),this.acc=(this.acc||0)+t,this.acc<.05)return;let e=this.acc;this.acc=0;for(let i of this.drips){if(i.l<=0)continue;let s=i.s*e*(.4+1.2*Math.abs(Math.sin(i.t*2+i.p)));if(i.t+=e,i.v-=s,i.l-=s,i.u+=Math.sin(i.v*90+i.p)*35e-5+(i.u-.5)*.012*s*10,i.v<.3){i.l=0;continue}this.stamp(this.max,[i.u,i.v],i.w*(.8+.4*Math.random()),.0075,[0,.66,0,0],2)}this.drips=this.drips.filter(i=>i.l>0)}wet(t){for(let e=0;e<26;e++)this.stamp(this.max,[.32+.36*Math.random(),.42+.36*Math.random()],.03+.06*Math.random(),.04+.06*Math.random(),[0,0,0,t*(.6+.4*Math.random())]);this.stamp(this.mul,[.5,.5],.8,.8,[1,.84,1,1],3)}},xs=.3,jl=.345,Ql=xs+jl-.006;function rr(n,t,e){let i=t.clone().sub(n),s=Jt(i.length(),.12,Ql);i.normalize();let r=Jt((xs*xs+s*s-jl*jl)/(2*xs*s),-1,1),a=e.clone().addScaledVector(i,-e.dot(i));a.lengthSq()<1e-6&&a.set(0,-1,0),a.normalize();let l=n.clone().addScaledVector(i,xs*r).addScaledVector(a,xs*Math.sqrt(1-r*r));return t.clone().sub(l).normalize()}function hu(n,t){let e=t.clone().sub(n),i=e.length();return i>Ql?n.clone().addScaledVector(e,Ql/i):t}var vs={rest:n=>Y(n*.35,-1,.1),jab:n=>Y(n*.45,-1,.05),cross:n=>Y(n*.55,-1,.05),hook:n=>Y(n*1,.22,.1),upper:n=>Y(n*.22,-1,.1),smash:n=>Y(n*.9,.75,0)},Jl={jab:(n,t)=>Y(n*.25,1,0),cross:(n,t)=>Y(n*.25,1,0),hook:(n,t)=>Y(n*.15,1,-.1*t),upper:(n,t)=>Y(n*.15,.25,t),smash:(n,t)=>Y(0,1,.5*t)},_g={jab:.025,hook:.155,upper:.175},yg=[[-.031,.0128],[-.011,.0142],[.009,.0142],[.028,.0132]],fo=class{constructor(t,e,i,s,r,a){this.S=t,this.head=e,this.tis=i,this.H=r,this.au=a,this.hisF=[s[0],s[1]],this.myF=[s[2],s[3]],this.push=new mn(20,.24),this.lean2=new mn(26,.22),this.eye={L:0,R:0},this.rot=new mn(74,.33),this.pos=new mn(120,.55),this.jaw=new mn(170,.3),this.cam={p:Y(0,.012,.7),r:Y(),shake:0,sh:Y(),kick:new mn(150,.45),fov:35.5},this.slots={};for(let l of["foe","me"])this.slots[l]={w:new $l(t.r,r),d:Object.fromEntries(ci.map(o=>[o,0])),n:[0,0,0],g:0,c:0,wet:0,wh:0};this.slot="foe",this.w=this.slots.foe.w,e.damage=this.slots.foe.d,e.u.tD.value=this.w.rt.texture,this.t=0,this.con=null,this.ex={},this.blinkT=2,this.blink=0,this.base=new Ot,this.lastM=new Ot,this.hp=1,this.mode="fight",this.flash=0,this.fear=0,this.bright=1,this.heat=0,this.dizzy=0,this.look=Y(0,0,.7),this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.my=[{m:Y(),k:0},{m:Y(),k:0}],this.hf=[this.fp(),this.fp()],this.mf=[this.fp(),this.fp()],this.recoil=[0,0],this.fallT=0,this.bloodHis=0,this.bloodMy=0,this.trail=0,this.showMine=!0,this.showHis=!0}fp(){return{p:Y(),d:Y(0,0,1),u:Y(0,1,0),r:0}}use(t){let e=this.head.u,i=this.slots[this.slot];i.n=e.uNoseOff.value.toArray(),i.g=e.uGumBlood.value,i.c=this.cutN||0,i.wet=e.uWet.value,i.wh=e.uWetH.value;let s=this.slots[this.slot=t];this.w=s.w,this.head.damage=s.d,e.tD.value=s.w.rt.texture,e.uNoseOff.value.fromArray(s.n),e.uGumBlood.value=s.g,this.cutN=s.c,e.uWet.value=s.wet,e.uWetH.value=s.wh}still(){this.filmCon=null,this.push.zero(),this.lean2.zero(),this.soft=0,this.eye.L=this.eye.R=0,this.rot.zero(),this.pos.zero(),this.jaw.zero(),this.con=null,this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.placeHead(0,this.pose),this.recoil=[0,0]}clearMe(){let t=this.slots.me;t.w.clear();for(let e of ci)t.d[e]=0;t.n=[0,0,0],t.g=0,t.c=0,t.wet=0,t.wh=0}mine(t,e,i,s){let r=this.slots.me,a=t>0?"R":"L",l=e==="upper"?"lip":e==="hook"?(Math.random()<.5?"cheek":"eye")+a:Math.random()<.4?"nose":"eye"+a,o=[this.w,this.head.damage,this.cutN,this.bloodMy],c=this.head.u,h=c.uNoseOff.value.toArray(),d=c.uGumBlood.value;this.w=r.w,this.head.damage=r.d,this.cutN=r.c,c.uNoseOff.value.fromArray(r.n),c.uGumBlood.value=r.g,this.wound(l,i,e,-t,s*1.5,0),r.n=c.uNoseOff.value.toArray(),r.g=c.uGumBlood.value,r.c=this.cutN,[this.w,this.head.damage,this.cutN,this.bloodMy]=o,c.uNoseOff.value.fromArray(h),c.uGumBlood.value=d,this.lastMine=l}puppet(t,e,i,s){Object.assign(this.pose,e),this.placeHead(t,this.pose),this.face(t,i,s||this.gazeAt(this.S.cam.position)),this.body(t),this.placeHead(0,this.pose),this.w.step(t),this.head.update(this.tis);let r=this.filmFist;if(r){let a=this.con;a&&!a.done?(this.fistOnFace(r,a),r.mesh.visible=!0,this.filmCon=a):this.filmCon&&(this.fistOff(r,this.filmCon,t),this.filmCon.off>.2&&(r.mesh.visible=!1,this.filmFist=this.filmCon=null))}}shotCam(t,e,i,s=0){let r=this.S.cam;r.position.copy(t);let a=new Ot().lookAt(t,e,Y(0,1,0));r.quaternion.setFromRotationMatrix(a).multiply(new Re().setFromAxisAngle(Y(0,0,1),s)),r.fov=this.fovFor(i)}hideFists(){for(let t of[...this.hisF,...this.myF])t.mesh.visible=!1}reset(t,e){this.rot.zero(),this.pos.zero(),this.jaw.zero(),this.w.clear();for(let i of ci)this.head.damage[i]=0;this.con=null,this.head.u.uNoseOff.value.set(0,0,0),this.head.u.uGumBlood.value=0,this.head.u.uWet.value=0,this.head.u.uWetH.value=0,this.head.u.uFlush.value=0,this.push.zero(),this.lean2.zero(),this.soft=0,this.eye.L=this.eye.R=0,this.fallT=0,this.bloodHis=0,this.dizzy=0,this.hp=1,this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.ex={},this.hisF.forEach(i=>{i.u.uBloodH.value=0}),t?.marks&&t.marks(this),this.cutN=0}placeHead(t,e,i=1){let s=this.rot.x,r=this.pos.x,a=e,l=this.head.head,o=new Fe(a.pitch+s.x,a.yaw+s.y,a.roll+s.z,"YXZ"),c=new Ot().makeRotationFromEuler(o),h=new Ot().makeTranslation(-Bi.x,-Bi.y,-Bi.z),d=new Ot().makeTranslation(a.x+r.x+Bi.x,a.y+r.y+Bi.y,a.z+r.z+Bi.z);l.copy(d).multiply(c).multiply(h);let u=new Fe(a.pitch*.25,a.yaw*.35+s.y*.18,a.roll*.6+s.z*.1,"YXZ");this.head.body.makeTranslation(a.x*.92+r.x*.6+Bi.x,a.y+r.y*.5+Bi.y,a.z+r.z*.6+Bi.z).multiply(new Ot().makeRotationFromEuler(u)).multiply(h)}hit(t,e,i,s,r,a){let l=Y(...this.head.Z[s]),o,c=new Nt().setFromMatrix4(this.head.head).transpose();i==="jab"||i==="cross"?o=Y(-e*.16,.02,-1):i==="hook"?o=Y(-e,.05,-.55):i==="upper"?o=Y(-e*.1,1,-.34):o=Y(-e*.3,-.8,-.6),o.normalize(),i==="upper"&&l.set(...this.head.map(e*.012,-.088,.088)),i==="hook"&&s.startsWith("eye")&&(l.x*=1.25),i==="hook"&&(l.z-=.01);let h=o.clone().applyMatrix3(c).normalize(),d=.075+.03*r,u=(i==="jab"||i==="cross"?.013:.021)+.013*r;this.con={fist:t,side:e,kind:i,zone:s,power:r,P:l,dw:o.clone(),d:h,t:0,T:d,dep:u,last:Y(),first:!0},this.tis.wake([l.x,l.y,l.z]);let g=l.clone().sub(Y(0,-.075,-.005)),v=h.clone().multiplyScalar(r*(i==="hook"?2.4:i==="upper"?2.6:2.3)),x=g.clone().cross(v).multiplyScalar(72);x.x*=.75,x.z+=-e*r*(i==="hook"?2.4:.6),this.con.w=x;let p=o.clone().multiplyScalar(r*1.5+.15);p.y*=.5,this.con.v=p,/jaw|lip|cheek/.test(s)&&(this.con.jy=-e*r*(i==="hook"?3.4:1),this.con.jo=i==="upper"?-60:150*r)}wound(t,e,i,s,r,a){let l=this.head.damage,o=this.w.uvZ[t];if(this.w.blow(o,e,t),l[t]=Math.min(1,l[t]+r*(t.startsWith("eye")?.024:.017)),t.startsWith("cheek")){let h="eye"+t.slice(-1);l[h]=Math.min(1,l[h]+r*.008)}let c=l[t];if(t==="nose"&&c>.28&&Math.random()<.35+e){let h=Math.random()<.5?1:-1,d=this.w.uvAt([h*.007,-.029,.114]);this.w.stamp(this.w.max,d,.007,.007,[0,.8,0,0],2),this.w.bleed(d,.55,.004),c>.6&&this.head.u.uNoseOff.value.set(-s*.0042,-.001,-.0028)}if(t==="lip"&&c>.22&&(this.head.u.uGumBlood.value=Math.min(.85,this.head.u.uGumBlood.value+e*.5),Math.random()<e+.15)){let h=s*(.008+.01*Math.random());this.w.cut(this.w.uvAt([h,-.058,.105]),.011,1.4+Math.random()*.4,.6)}if(t.startsWith("eye")&&c>.4&&!(this.cutN>2)&&Math.random()<.3+e){this.cutN=(this.cutN||0)+1;let h=t.endsWith("L")?1:-1;this.w.cut(this.w.uvAt([h*(.034+.014*Math.random()),.034,.093]),.02,h*-.35,1)}if(t.startsWith("cheek")&&c>.55&&e>.5&&Math.random()<.4){let h=t.endsWith("L")?1:-1;this.w.cut(this.w.uvAt([h*.046,-.014,.084]),.015,h*.5,.8)}a>.1&&(this.bloodMy=Math.min(1,this.bloodMy+e*.1))}body(t){let e=this.rot.x.clone(),i=this.rot.v.clone(),s=this.pos.v.clone(),r=[],a=this.con;if(a){a.first&&(a.first=!1,this.rot.v.add(a.w),this.pos.v.add(a.v),a.jy&&(this.jaw.v.y+=a.jy,this.jaw.v.x+=a.jo)),a.t+=t;let v=Jt(a.t/a.T),x=a.dep*(1-(1-v)**2),p=a.P.clone().addScaledVector(a.d,x-.0145),m=p.clone().sub(a.last.lengthSq()?a.last:p.clone().addScaledVector(a.d,-.004)).divideScalar(Math.max(t,1e-4));m.length()>6&&m.setLength(6),a.last.copy(p);let T=a.kind==="hook"?Y(0,.25,1):Y(1,0,0),R=T.addScaledVector(a.d,-T.dot(a.d)).normalize();if(v<1){for(let[_,y]of yg)r.push([p.x+R.x*_*.95,p.y+R.y*_*.95,p.z+R.z*_*.95,y,m.x,m.y,m.z,.45]);let b=p.clone().addScaledVector(a.d,-.026);r.push([b.x,b.y,b.z,.031,m.x,m.y,m.z,.35])}a.pos=p,a.ax=R,v>=1&&(a.done=!0)}this.rot.step(t),this.pos.step(t),this.jaw.step(t),this.rot.x.clampLength(0,1);let l=new Nt().setFromMatrix4(this.head.head).transpose(),o=this.pos.v.clone().sub(s).applyMatrix3(l).multiplyScalar(.75),c=this.rot.v.clone().sub(i).multiplyScalar(.85);c.clampLength(0,26),o.clampLength(0,1.4);let h=Bi,d=c.x,u=c.y,g=c.z;o.x+=-(u*h.z-g*h.y),o.y+=-(g*h.x-d*h.z),o.z+=-(d*h.y-u*h.x),this.tis.jaw(Jt(this.jaw.x.x+this.jawBase(),-1.5,24),Jt(this.jaw.x.y,-.16,.16)),this.tis.alive||r.length?this.tis.step(t,r,[o.x,o.y,o.z],[c.x,c.y,c.z]):(Math.abs(this.jaw.x.x)+Math.abs(this.jaw.x.y)*60>.05||this.jawWas)&&(this.tis.step(t,[],[0,0,0],[0,0,0]),this.jawWas=Math.abs(this.jaw.x.x)>.05),a?.done&&a.t>a.T+.02&&(this.con=null)}jawBase(){return 0}fistOnFace(t,e){let i=this.head.head,s=e.pos.clone().addScaledVector(e.d,.0135).applyMatrix4(i),r=e.kind,a=e.side,l=e.S?e.S():Y(a*(r==="hook"?.2:.14),-.235,r==="hook"?.5:r==="upper"?.42:.6),o=rr(l,s,vs[r](a)),c=Jl[r](a,-1);t.set(s,o,c),e.pw=s,e.dl=o,e.bk=c}fistOff(t,e,i){e.off=(e.off||0)+i;let s=e.off;e.pw??=e.P.clone();let r=e.kind==="upper"?Y(e.side*.25,1.1,.9):e.kind==="hook"?Y(e.side*1.5,-.12,.35):Y(e.side*.5,-.1,1.8);e.pw.addScaledVector(r,i*(1+s*3)),e.dl&&t.set(e.pw,e.dl,e.bk)}face(t,e,i){let s=this.head.w;for(let c of["anger","pain","jaw","fear","slack","grit","smirk"])s[c]=ge(s[c],e[c]||0,e.k||11,t);this.blinkT-=t,this.blinkT<0&&(this.blinkT=1.6+Math.random()*3.4,this.blink=1),this.blink=Math.max(0,this.blink-t*6.5);let r=e.lid??0,a=Math.sin(Math.min(1,this.blink)*Math.PI)**.6,l=Math.max(r,this.blink>0?a:0);this.head.lidL=ge(this.head.lidL,Math.max(l,e.lidL??-9),30,t),this.head.lidR=ge(this.head.lidR,Math.max(l,e.lidR??-9),30,t);let o=this.head.gaze;o[0]=ge(o[0],i[0],14,t),o[1]=ge(o[1],i[1],14,t),this.head.pupil=ge(this.head.pupil,e.pupil??.0023,3,t)}gazeAt(t){let e=t.clone().applyMatrix4(this.head.head.clone().invert());return e.sub(Y(0,.016,.075)),[Jt(Math.atan2(e.x,e.z),-.55,.55),Jt(Math.atan2(e.y,Math.hypot(e.x,e.z)),-.4,.4)]}frame(t,e,i){this.t+=t;let s=this.S,r=i.op,a=i.me,l=this.t,o=this.cam,c=r.state,h=r.a;this.hp=r.hp/r.max;let d=this.pose,u=c==="tele"?Jt(r.t/r.dur):0,g=c==="go"?Jt(r.t/r.dur):0,v=c==="recover"?1-Jt(r.t/Math.min(r.dur,.3)):0,x=h?h.hand:1,p=r.lean*.155,m=-Math.abs(r.lean)*.045-.006*Math.sin(l*5.2),T=-r.back*.15,R=0,b=.05+.015*Math.sin(l*1.9),_=-r.lean*.26;if(h&&(u||g||v)){let I=u?nt(0,.7,u):0,F=g||v,k=h.kind==="smash"?1.5:h.kind==="jab"?.45:1;R+=(x*.34*I-x*.46*F)*k,T+=(-.035*I+.085*F)*k,p+=(x*.03*I-x*.05*F)*k,h.kind==="upper"&&(m+=-.055*I+.03*F,b+=.1*I),h.kind==="smash"&&(m+=.03*I-.04*F,b+=-.12*I+.16*F),h.kind==="hook"&&(_+=x*.1*I-x*.14*F)}this.push.step(t),this.lean2.step(t);let y=r.stag>0?1:r.daze||0,f=y*y*(3-2*y);if(this.D=f,p+=this.push.x.x,m+=this.push.x.y,T+=this.push.x.z,_+=this.lean2.x.z,R+=this.lean2.x.y,b+=this.lean2.x.x,f>.01){let I=r.stag>0?1.35:1;p+=(Math.sin(l*2.7)*.06+Math.sin(l*4.6+1)*.022)*f*I,T+=Math.sin(l*2.1+2)*.04*f*I,m-=(.018+.016*Math.sin(l*5.4))*f*I,_+=(Math.sin(l*2.7+.9)*.2+Math.sin(l*6.1)*.05)*f*I,b+=(.1+.11*Math.sin(l*3.3))*f*I,R+=Math.sin(l*1.8+.4)*.26*f*I}i.over;let w=1-this.hp;b+=w*.05+Math.sin(l*(2.2+w*2))*.012*w;let L=g?26:12;for(let[I,F]of[["x",p],["y",m],["z",T],["yaw",R],["pitch",b],["roll",_]])d[I]=ge(d[I],F,L,t);this.placeHead(t,d);let E=this.gazeAt(o.p),A=c==="hurt"||(this.con?1:0)||this.rot.v.length()>3,P={anger:.55+.2*Math.sin(l*.6),pupil:.0019};u&&(P.grit=.35+.5*u,P.anger=.9,h.kind==="smash"&&(P.jaw=.4*u)),g&&(P.grit=1,P.anger=1),A&&(P.pain=1,P.anger=.1,P.lid=.75,P.k=26),y>.12&&!g&&(P.slack=Math.max(P.slack||0,.95*f),P.anger*=1-f,P.lid=Math.max(P.lid||0,(.26+.16*Math.sin(l*2.4))*f+(A?.4:0)),P.pupil=.0019+.0014*f,E[0]+=.34*Math.sin(l*2.3)*f,E[1]+=(.16+.1*Math.sin(l*1.7))*f,P.jaw=Math.max(P.jaw||0,.22*f)),w>.6&&!A&&(P.fear=.35*(w-.6)/.4,P.jaw=.25*w*(.5+.5*Math.sin(l*4.4))),i.f.id==="e"&&c==="rest"&&!A&&y<.1&&(P.smirk=.5),h&&u&&!h.feint&&(E[1]+=.02),this.face(t,P,E),this.body(t),this.placeHead(0,d),this.head.u.uFlush.value=ge(this.head.u.uFlush.value,w*.7,1,t),this.head.u.uSweat.value=.12+.55*Jt(i.t/60)+.2*w,this.head.update(this.tis),this.myCam(t,e,i),this.hisFists(t,i,u,g,v),this.myFists(t,i),this.w.step(t),this.lens(t,e,i)}myCam(t,e,i){let s=i.me,r=this.cam,a=this.t;r.kick.step(t);let l=s.wob>0?1:0;this.wobK=ge(this.wobK||0,l?s.wobS*(1-Jt(s.fix/.22)):0,l?5:8,t);let o=Math.sin(a*1.7)*.004,c=s.lean*.175+this.wobK*.1+r.kick.x.x,h=.012+o-Math.abs(s.lean)*.05+r.kick.x.y-Math.abs(this.wobK)*.05,d=.7+s.back*.2+r.kick.x.z-this.step(s);r.p.set(c,h,d);let u=this.pose.x*.42,g=-.022+this.pose.y*.3-Math.abs(this.wobK)*.1,v=new Ot().lookAt(r.p,Y(u+c*.12+this.wobK*.1,g,0),Y(0,1,0)),x=new Re().setFromRotationMatrix(v),p=-s.lean*.2-this.wobK*.42+r.kick.x.x*.9;x.multiply(new Re().setFromEuler(new Fe(-r.kick.v.z*.006,0,p))),this.shake(e,x);let m=this.S.cam;m.position.copy(r.p),m.quaternion.copy(x),m.fov=this.fovFor(r.fov),this.camQ=x}step(t){let e=t.p;if(!e)return 0;let i=e.t<e.at?nt(.1,1,e.t/e.at):1-nt(.15,1,(e.t-e.at)/(e.end-e.at));return _g[e.kind]*i}fovFor(t){let e=this.S.cam.aspect;return e<1.5?2*Math.atan(Math.tan(t*Math.PI/360)*Math.min(1.45,1.5/e))*180/Math.PI:t}shake(t,e){let i=this.cam;if(i.shake=Math.max(0,i.shake-t*(1.4+i.shake*5)),i.shake>.001){let s=i.shake*(this.shakeK??1),r=performance.now()*.001;e.multiply(new Re().setFromEuler(new Fe(Math.sin(r*71)*.022*s,Math.sin(r*83+1)*.022*s,Math.sin(r*57+2)*.035*s)))}}lens(t,e,i){let s=this.S.fx,r=i.me,a=Jt(1-r.hp/38);this.dizzy=Math.max(0,this.dizzy-e*.55),s.hurt.value=ge(s.hurt.value,.12*Jt(1-r.hp/100)+.55*a*(.8+.2*Math.sin(this.t*5))+this.dizzy*.3,6,e),s.blood.value=ge(s.blood.value,.62*Jt((55-r.hp)/55),2,e),s.swL.value=ge(s.swL.value,r.sw.L**1.4*.95,3,e),s.swR.value=ge(s.swR.value,r.sw.R**1.4*.95,3,e),this.soft=Math.max(0,(this.soft||0)-e*(.2+.3*(this.soft||0))),this.blinkMe=Math.max(0,(this.blinkMe||0)-e*4.2);let l=Math.max(0,Math.sin(this.t*5.2))**3;s.soft.value=ge(s.soft.value,Jt(this.soft*(.8+.2*Math.sin(this.t*3.1))+a*(.2+.3*l)+.1*Jt((60-r.hp)/60)),this.soft>s.soft.value?22:7,e),s.dbl.value=this.dizzy*.9+a*.16;for(let c of["L","R"]){let h=this.eye[c]=Math.max(0,this.eye[c]-e*.4),d=s["ey"+c],u=h<.75?.22*Math.max(0,Math.sin(this.t*7+(c==="L"?1:0)))*Jt(h*3):0;d.value=ge(d.value,Jt(h*1.5-u),Jt(h*1.5)>d.value?26:9,e)}s.wob.value=this.dizzy*.8+a*.15,s.ab.value=ge(s.ab.value,0+this.dizzy*.02,9,e),s.white.value=Math.max(0,s.white.value-e*7),s.desat.value=ge(s.desat.value,.1+.45*a,3,e),s.zoom.value=ge(s.zoom.value,0,9,e),s.blur.value=ge(s.blur.value,0,12,e),s.wet.value=Math.max(0,s.wet.value-e*.06),s.lid.value=Math.max(ge(s.lid.value,0,6,e),.85*Math.sin(Math.min(1,this.blinkMe)*Math.PI)**2,a*.1+.1*Jt(this.soft-.5)),s.vig.value=1,s.expo.value=1.5*this.bright;let o=this.S.U.uFlashCol.value;this.flash=Math.max(0,this.flash-e*9),o.set(1,.93,.82).multiplyScalar(this.flash*.24),this.S.U.uFlashPos.value.set(this.cam.p.x,this.cam.p.y+.12,this.cam.p.z-.12)}hisFists(t,e,i,s,r){let a=e.op,l=this.t,o=a.a,c=this.head.body;for(let h=0;h<2;h++){let d=h?-1:1,u=this.hf[h],g=a.guard,v=this.hisF[h],x=h===0,p=Math.sin(l*5.2+h*1.3)*.007,m=Y(d*zt(x?.112:.106,.054,g),zt(x?-.094:-.1,-.036,g)+p,zt(x?.225:.175,x?.195:.175,g)+.01*Math.sin(l*2.6+h*2)),T=this.D||0;a.stag>0?(m.x=d*(.25+.07*Math.sin(l*4.4+h*2)),m.y=-.09+.12*Math.sin(l*3.7+h*2.6),m.z=.16+.05*Math.sin(l*3.1+h)):T>.02&&(m.x+=d*(.06+.03*Math.sin(l*3.9+h*2.2))*T,m.y-=(.05-.04*Math.sin(l*3.3+h*2))*T,m.z-=.035*T),this.recoil[h]>0&&(this.recoil[h]=Math.max(0,this.recoil[h]-t*5),m.z-=.06*this.recoil[h],m.x+=d*.03*this.recoil[h]);let R=m.clone().applyMatrix4(c),b=Y(d*.85,.3,.42),_=vs.rest(d),y=13,f=0;if(o&&o.hand>0==(h===0)&&(i||s||r)){let A=o.kind,P={jab:[.112,-.08,.2],cross:[.15,-.085,.07],hook:[.235,-.04,.13],upper:[.1,-.205,.15],smash:[.185,.17,.06]}[A],I=Y(d*P[0],P[1],P[2]).applyMatrix4(c),F=Jl[A](d,1),k=vs[A](d);if(i){let H=nt(.05,.75,i);R.lerp(I,H),_.lerp(k,H),(A==="hook"||A==="upper"||A==="smash")&&b.lerp(F,H),f=-.05*H,i>.8&&R.add(Y(Math.random()-.5,Math.random()-.5,0).multiplyScalar(.004)),y=16,this.aim=Y(e.me.lean*.175*.35,0,.7+e.me.back*.06),this.from=I}else if(s){let H=gn(s)*.75+s*.25,O=this.aim||Y(0,0,.7),j=O.clone();j.z-=.088,j.y-=A==="upper"?.006:.028,j.x+=d*(A==="hook"?.045:.012),R=this.from.clone().lerp(j,H);let q=Math.sin(H*Math.PI);A==="hook"?R.x+=d*.03*q:A==="upper"?R.y-=.03*q:A==="smash"&&(R.y+=.09*q),_=k,b.lerp(F,H),f=.15*H,y=90,this.lastP=R.clone()}else r&&a.t<.1&&this.lastP?(R=this.lastP.clone(),this.passed&&R.add(Y(-d*.05,0,.06)),b=F,_=k,f=.15,y=30):(y=10,f=.1*r)}u.p.lerp(R,1-Math.exp(-y*t)),u.u.lerp(b,1-Math.exp(-Math.min(y,40)*t)),(u.h??=_.clone()).lerp(_,1-Math.exp(-Math.min(y,30)*t)),u.turn=ge(u.turn||0,f,Math.min(y,40),t);let L=Y(d*(.185-.25*Math.max(0,u.turn)),-.235,-.045+u.turn).applyMatrix4(c),E=hu(L,u.p);u.d.copy(rr(L,E,u.h)),v.set(E,u.d,u.u),v.mesh.visible=this.showHis,v.u.uBloodH.value=this.bloodHis}}shoulder(t,e){let i=this.cam.p;return Y(i.x+t*(.185-.3*Math.max(0,e)),i.y-.225,i.z+.045-e)}myFists(t,e){let i=e.me,s=this.S.cam,r=s.quaternion,a=s.position,l=this.t;this.gk=ge(this.gk||0,i.guardOn?1:0,18,t);for(let o=0;o<2;o++){let c=o?1:-1,h=this.mf[o],d=this.myF[o],u=this.gk,g=o===0,v=Jt(1-i.st/40),x=this.con&&this.con.fist===o?this.con:null,p=i.p&&i.p.hand===c?i.p:null,m=Y(c*zt(g?.196:.18,.064,u),zt(g?-.094:-.088,-.046,u)-.025*v+Math.sin(l*5+o*1.6)*.004,zt(g?-.415:-.355,-.28,u));i.wob>0&&(m.x+=c*.07,m.y+=.03*Math.sin(l*9+o));let T=m.applyQuaternion(r).add(a),R=Y(c*.55,.62,.55),b=vs.rest(c),_=16,y=0;if(x&&!x.done){h.turn=ge(h.turn||0,.13,30,t),x.S=()=>this.shoulder(c,h.turn),this.fistOnFace(d,x),h.p.copy(x.pw),h.u.copy(x.bk),h.h=vs[x.kind](c),d.mesh.visible=this.showMine,d.u.uBloodH.value=this.bloodMy;continue}if(p&&!p.hit){let L=this.target(p,e),E=Jt(p.t/p.w),A=Jt((p.t-p.w)/(p.at-p.w)),P=gn(A)*.55+A*.45,I=Math.sin(P*Math.PI),F=p.kind,k={jab:Y(0,.012,.03),hook:Y(c*.085,.035,.05),upper:Y(-c*.025,-.115,.045)}[F].applyQuaternion(r).multiplyScalar(E);T=T.add(k).lerp(L,P),F==="hook"&&(T.x+=c*.075*I),F==="upper"&&(T.y-=.055*I),b.lerp(vs[F](c),Math.max(E*.8,P)),R.lerp(Jl[F](c,-1),F==="jab"?P:Math.max(E*.7,P)),y=-.03*E*(1-A)+.13*P,_=70}else p&&p.hit&&(_=p.t<p.at+.05&&this.whiff?4:11,y=.05);h.p.lerp(T,1-Math.exp(-_*t)),h.u.lerp(R,1-Math.exp(-Math.min(_,40)*t)),(h.h??=b.clone()).lerp(b,1-Math.exp(-Math.min(_,40)*t)),h.turn=ge(h.turn||0,y,Math.min(_,40),t);let f=this.shoulder(c,h.turn),w=hu(f,h.p);h.d.copy(rr(f,w,h.h)),d.set(w,h.d,h.u),d.mesh.visible=this.showMine,d.u.uBloodH.value=this.bloodMy}}target(t,e){let i=t.hand,s=this.head.head,r;return e.op.guard>.5&&t.kind!=="upper"?r=Y(i*.05,-.035,.245).applyMatrix4(this.head.body):r=Y(...this.head.map(...t.kind==="jab"?[i*.008,-.022,.125]:t.kind==="hook"?[i*.066,-.022,.07]:[i*.012,-.098,.092])).applyMatrix4(s),r}event(t,e,i){let s=this.au,r=this.cam,a=this.S;if(t.type==="swing")t.who==="me"?s.play(t.kind==="jab"?"whoosh":"whooshBig",{pan:t.hand*.4,g:.75,rate:.95+Math.random()*.15}):(s.play("whooshBig",{g:1,pan:t.hand*.5,rate:t.kind==="jab"?1.35:1}),s.play("grunt",{g:.55,wet:.3,rate:.9+Math.random()*.12}),this.passed=!1);else if(t.type==="tele")t.kind!=="jab"&&s.play("breathIn",{g:.8,pan:t.hand*.35,rate:1/Math.max(.6,t.dur+.4)+.2});else if(t.type==="hit"&&t.who==="op"){let l=t.hand>0?1:0;if(t.blocked&&t.kind==="jab"||t.blocked&&t.kind==="hook"){s.play("block",{pan:t.hand*.2,g:t.kind==="jab"?.7:1}),this.recoil[t.hand>0?0:1]=1,r.shake=Math.max(r.shake,.12),this.pos.v.add(Y(-t.hand*.1,0,-.25)),this.whiff=!1,i.stop(.03,.3),i.vib(8);return}this.whiff=!1;let o=Math.min(1,Math.max(.2,t.power**.62));this.hit(l,t.hand,t.kind,t.zone,o),s.play(t.kind,{pan:t.hand*.12,g:.62+.5*o,wet:.12+.22*o,rate:1.06-.14*o+Math.random()*.06}),o>.55&&s.play("crack",{g:.5*o,delay:.008}),o>.3&&s.play("grunt",{g:.7,delay:.05,wet:.3});{let u=(t.kind==="jab"?.62:1)*o*(t.counter?1.25:1),g=t.kind==="hook"?1:.35;this.push.v.add(Y(-t.hand*g*.95*u,t.kind==="upper"?.3*u:-.22*u,-(t.kind==="hook"?.42:.85)*u)),this.lean2.v.add(Y(t.kind==="upper"?-1.7*u:t.kind==="jab"?-.9*u:.3*u,-t.hand*(t.kind==="hook"?2:.5)*u,t.hand*(t.kind==="hook"?2.4:.9)*u)),o>.5&&s.play("step",{g:.5+.5*o,delay:.16,wet:.3}),o>.62&&s.play("creak",{g:.55,delay:.24,wet:.3})}this.wound(t.zone,o,t.kind,t.hand,t.dmg,1);let c=Y(...this.head.Z[t.zone]).applyMatrix4(this.head.head),h=this.con.d.clone().transformDirection(this.head.head),d=this.head.damage[t.zone];a.drops.burst(c,h.clone().multiplyScalar(.6).add(Y(0,.15,.25)),4+18*o|0,1.5+1.8*o,1,.55,.001),d>.18&&this.gore&&(a.drops.burst(c,h.clone().add(Y(0,.2,.3)),6+40*o*d*1.4|0,1.3+2.1*o,0,.5,.0013),o>.4&&s.play("blood",{g:.5,delay:.12})),r.shake=Math.max(r.shake,.22+.55*o),this.flash=.25+.9*o,r.kick.v.z-=.22*o,i.stop(.045+.115*o,.05,.03),o>.42&&i.slow(.16+.26*o,.24),a.fx.zoom.value=.02+.05*o,i.vib(10+40*o|0)}else if(t.type==="miss"&&t.who==="me")this.whiff=!0;else if(t.type==="hit"&&t.who==="me"){let l=t.power;s.play(t.blocked?"block":t.kind==="jab"?"jab":t.kind==="upper"||t.kind==="smash"?"upper":"hook",{g:t.blocked?.8:1,pan:t.hand*.35,rate:.84+Math.random()*.06,wet:.1});let o=t.blocked?.3:1;if(r.kick.v.add(Y(-t.hand*(t.kind==="hook"?1.5:.5),t.kind==="upper"?.9:-.12,.9).multiplyScalar((.35+l)*o)),r.shake=Math.max(r.shake,(.35+.75*l)*o),!t.blocked){if(a.fx.white.value=.2+.45*l,this.dizzy=Math.min(1,this.dizzy+.22+.62*l),this.soft=Math.min(1.15,(this.soft||0)+.42+.85*l),l>.45&&(this.blinkMe=1),a.fx.ab.value=.06*(.5+l),a.fx.blur.value=.05+.1*l,a.fx.dir.value.set(-t.hand*(t.kind==="hook"?1:.3),t.kind==="upper"?1:.15),s.muffle(.35+.5*l,.01),setTimeout(()=>s.muffle(0,.5),260+700*l),l>.5&&s.play("ring",{g:l*.9,wet:0}),this.bloodHis=Math.min(.9,this.bloodHis+.08*l),this.mine(t.hand,t.kind,l,t.dmg),/^eye/.test(this.lastMine)){let c=this.lastMine.slice(-1),h=this.eye[c==="L"?"R":"L"];this.eye[c]=Math.min(h>.35?.55:1.35,this.eye[c]+(.55+1.1*l)/e.k.sight)}i.stop(.05+.06*l,.08,0)}i.vib(t.blocked?25:[40,30,50+60*l|0])}else t.type==="slip"?(this.passed=!0,t.perfect&&(i.slow(.55,.28),s.muffle(.45,.02),setTimeout(()=>s.muffle(0,.2),420),s.play("heart",{g:.8,wet:0}),i.vib(12))):t.type==="stagger"?(s.play("creak",{g:1,wet:.3}),a.crowd.material.uniforms.uExc.value=1,s.play("roar",{g:.55,wet:.5})):t.type==="wobble"?(s.play("creak",{g:1.2,wet:.2}),i.vib([30,40,30,40,30])):t.type==="steady"?s.play("step",{g:.8}):t.type==="slipoff"&&(s.play("boom",{g:.5}),s.play("creak",{g:1}),r.shake=1,a.fx.black.value=.6,this.dizzy=.8,this.soft=1,i.vib(120))}};var po=class{constructor(t,e,i){this.el=t,this.on=e,this.opt=i,this.enabled=!1,this.h={[-1]:null,1:null},this.keys=new Set,this.tilt={has:!1,on:!1,l:0,b:0,z:null},this.sw={l:0,lt:0,b:0,bt:0},this.rot=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.pad=null,this.padB=[];let s=t;s.addEventListener("contextmenu",a=>a.preventDefault()),s.addEventListener("pointerdown",a=>{if(a.pointerType==="mouse"||(this.touch=!0,!this.enabled))return;a.preventDefault();let[l,o]=this.xy(a),c=l<this.w/2?-1:1;try{s.setPointerCapture(a.pointerId)}catch{}this.begin(c,l,o,a.pointerId,!0)}),s.addEventListener("pointermove",a=>{if(a.pointerType==="mouse")return;let[l,o]=this.xy(a);for(let c of[-1,1])this.h[c]?.id===a.pointerId&&this.drag(c,l,o)});let r=a=>{if(a.pointerType!=="mouse")for(let l of[-1,1])this.h[l]?.id===a.pointerId&&this.end(l,a.type==="pointercancel")};s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("mousedown",a=>{!this.enabled||this.touch&&a.sourceCapabilities?.firesTouchEvents||(a.preventDefault(),this.lock(),a.button===0||a.button===2?(this.mx=this.my=0,this.begin(a.button?1:-1,0,0,"m"+a.button,!1)):a.button===1&&this.on.guard(!0))}),addEventListener("mousemove",a=>{for(let l of[-1,1]){let o=this.h[l];o&&o.mouse&&(o.mx+=a.movementX,o.my+=a.movementY,this.drag(l,o.mx,o.my))}}),addEventListener("mouseup",a=>{let l=a.button===0?-1:a.button===2?1:0;l&&this.h[l]?.mouse&&this.end(l),a.button===1&&this.on.guard(this.guarding())}),addEventListener("keydown",a=>{if(a.repeat)return;let l=a.code;if(l==="Escape"||l==="KeyP")return this.on.pause();if(!this.enabled)return;/^(Key[ADWSQEZXCJKLUIO]|Arrow|Space|Shift)/.test(l)&&a.preventDefault(),this.keys.add(l);let o={KeyJ:[-1,"jab"],KeyK:[1,"jab"],KeyQ:[-1,"hook"],KeyE:[1,"hook"],KeyU:[-1,"hook"],KeyI:[1,"hook"],KeyZ:[-1,"upper"],KeyC:[1,"upper"],KeyL:[1,"upper"]}[l];o&&this.on.punch(...o),(l==="Space"||l.startsWith("Shift"))&&this.on.guard(!0)}),addEventListener("keyup",a=>{this.keys.delete(a.code),(a.code==="Space"||a.code.startsWith("Shift"))&&this.on.guard(this.guarding())}),addEventListener("blur",()=>this.clear()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.enabled&&this.locked?(this.locked=!1,this.on.pause(!0)):this.locked=!!document.pointerLockElement})}async frame(){try{let t=await window.claude?.use?.("permissions");t?.state&&(this.permS=await t.state("motion"),this.perm=t)}catch{}}get w(){return this.rot?innerHeight:innerWidth}get hgt(){return this.rot?innerWidth:innerHeight}xy(t){return this.rot?[t.clientY,innerWidth-t.clientX]:[t.clientX,t.clientY]}lock(){if(!this.touch&&!document.pointerLockElement&&this.el.requestPointerLock)try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}clear(){this.keys.clear(),this.h[-1]=this.h[1]=null,this.sw.l=this.sw.b=0,this.on.guard(!1)}begin(t,e,i,s,r){let a=this.h[t]={id:s,x0:e,y0:i,mx:0,my:0,t:performance.now(),done:!1,guard:!1,mouse:!r},l=r?Math.min(this.w,this.hgt):0;a.th=r?Math.max(20,l*.055):26,a.timer=setTimeout(()=>{this.h[t]===a&&!a.done&&(a.done=!0,this.on.punch(t,"jab"),a.late=!0)},r?130:115),this.on.press?.(t,!0)}drag(t,e,i){let s=this.h[t];if(!s)return;let r=e-s.x0,a=i-s.y0,l=Math.abs(r),o=Math.abs(a);if(s.guard){a<s.th*.3&&(s.guard=!1,this.on.guard(this.guarding()));return}if(!(s.done&&!s.late)&&!(Math.max(l,o)<s.th)){if(clearTimeout(s.timer),o>l*.9&&a>0){s.done=!0,s.late=!1,s.guard=!0,this.on.guard(!0);return}s.late&&performance.now()-s.t>330||(s.done=!0,s.late=!1,o>l&&a<0?this.on.punch(t,"upper"):s.mouse||r*t<0?this.on.punch(t,"hook"):(this.sw.l=t,this.sw.lt=.42,this.sw.hold=t,this.on.slip?.(t)))}}end(t,e){let i=this.h[t];this.h[t]=null,i&&(clearTimeout(i.timer),this.on.press?.(t,!1),this.sw.hold===t&&(this.sw.hold=0,this.sw.lt=Math.min(this.sw.lt,.12)),i.guard?this.on.guard(this.guarding()):!i.done&&!e&&this.on.punch(t,"jab"))}guarding(){return this.keys.has("Space")||[...this.keys].some(t=>t.startsWith("Shift"))||!!this.h[-1]?.guard||!!this.h[1]?.guard||(this.padB[1]??!1)}async askTilt(){try{let t=window.DeviceOrientationEvent;return!t||this.perm&&(/unavailable|denied/.test(this.permS)||this.permS!=="granted"&&(await this.perm.request(["motion"]),this.permS=await this.perm.state("motion"),this.permS!=="granted"))||t.requestPermission&&await t.requestPermission()!=="granted"?!1:(this.tilt.on||(this.tilt.on=!0,addEventListener("deviceorientation",e=>this.orient(e))),!0)}catch{return!1}}orient(t){if(t.beta==null)return;let e=Math.PI/180,i=t.beta*e,s=t.gamma*e,r=Math.cos(i)*Math.sin(s),a=-Math.sin(i),l=-Math.cos(i)*Math.cos(s),o=this.rot?90:screen.orientation?.angle??window.orientation??0,c=r,h=a;o===90?(c=a*-1,h=r,this.rot||(c=-a,h=r)):o===270||o===-90?(c=a,h=-r):o===180&&(c=-r,h=-a);let d=Math.atan2(c,Math.hypot(h,l))/e,u=Math.atan2(-l,-h)/e,g=this.tilt;g.has=!0,g.raw=[d,u],g.z||(g.z=[d,u])}center(){this.tilt.raw&&(this.tilt.z=[...this.tilt.raw])}poll(t){let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=(e.has("KeyS")||e.has("ArrowDown")?1:0)-(e.has("KeyW")||e.has("ArrowUp")?.5:0),r=this.tilt;if(r.has&&this.opt.tilt&&r.raw){let o=this.opt.sens??1,c=r.raw[0]-r.z[0],h=r.raw[1]-r.z[1];c>180&&(c-=360),c<-180&&(c+=360),h>180&&(h-=360),h<-180&&(h+=360);let d=(v,x,p)=>Math.abs(v)<x?0:Math.sign(v)*Math.min(1,(Math.abs(v)-x)/(p-x)),u=d(c,5/o,17/o),g=-d(h,8/o,22/o);Math.abs(u)>Math.abs(i)&&(i=u),Math.abs(g)>Math.abs(s)&&(s=g>0?g:g*.5),Math.abs(c)<7&&(r.z[0]+=c*Math.min(1,t*.25)),Math.abs(h)<10&&(r.z[1]+=h*Math.min(1,t*.25))}let a=this.sw;a.lt>0&&(a.hold||(a.lt-=t),i=a.l),a.bt>0&&(a.bt-=t,s=1);let l=navigator.getGamepads?[...navigator.getGamepads()].find(o=>o&&o.connected):null;if(l&&this.enabled){let o=l.buttons.map(g=>g.pressed),c=this.padB,h=g=>o[g]&&!c[g],d=l.axes[0]||0,u=l.axes[1]||0;Math.abs(d)>.25&&(i=d),Math.abs(u)>.3&&(s=u>0?u:u*.5),h(4)&&this.on.punch(-1,o[3]?"upper":"jab"),h(5)&&this.on.punch(1,o[3]?"upper":"jab"),h(6)&&this.on.punch(-1,"hook"),h(7)&&this.on.punch(1,"hook"),h(2)&&this.on.punch(-1,"upper"),h(3)&&this.on.punch(1,"upper"),o[1]!==!!c[1]&&(this.padB=o,this.on.guard(this.guarding())),h(9)&&this.on.pause(),this.padB=o}return{lean:i,back:s}}};var vn=[{name:4,pr:2,msaa:4,shadow:2048,hair:1,tex:2048,mesh:"hi",bloom:5,sub:8,R:.085},{name:3,pr:1.75,msaa:4,shadow:1536,hair:.7,tex:2048,mesh:"hi",bloom:5,sub:8,R:.078},{name:2,pr:1.4,msaa:2,shadow:1024,hair:.42,tex:1024,mesh:"hi",bloom:4,sub:6,R:.068},{name:1,pr:1.1,msaa:0,shadow:768,hair:.24,tex:1024,mesh:"lo",bloom:3,sub:5,R:.058},{name:0,pr:.85,msaa:0,shadow:512,hair:.13,tex:1024,mesh:"lo",bloom:3,sub:4,R:.05}],mo=[2.3,1.55,1,.42,.24],go=class{constructor(t,e){this.apply=t,this.i=2,this.scale=1,this.fixed=e??null,this.s=[],this.good=0,this.wait=0,this.log=[]}guess(t){let e=t.getExtension("WEBGL_debug_renderer_info"),i=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));this.gpu=i;let s=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),r=navigator.deviceMemory||4,a=2;return/RTX|Radeon RX|Arc|M[1-9]( |$)|Apple M/i.test(i)?a=0:/GTX|Radeon Pro|Iris Xe|Adreno \(TM\) (7[3-9]|8)|Apple GPU|Immortalis|Xclipse/i.test(i)?a=s?2:1:/Intel|UHD|HD Graphics|Adreno \(TM\) [3-5]|Mali-[TG][3-6]|PowerVR|SwiftShader|llvmpipe|Basic Render/i.test(i)&&(a=/SwiftShader|llvmpipe|Basic Render|HD Graphics [2-5]/i.test(i)?4:3),r<=3&&(a=Math.max(a,3)),this.mob=s,this.i=this.fixed??a}settle(t){if(this.fixed!=null)return this.i;let e=t/mo[this.i],i=this.mob?9.5:12,s=0;for(;s<4&&e*mo[s]>i;)s++;return this.mob&&(s=Math.max(s,1)),this.i=s,s===4&&e*mo[4]>i&&(this.scale=Math.max(.6,Math.sqrt(i/(e*mo[4])))),this.measured=t,s}watch(t){this.gl=t,this.f=[],this.owe=[]}pre(){let t=this.gl,e=this.f;for(;e.length&&t.getSyncParameter(e[0],t.SYNC_STATUS)===t.SIGNALED;)t.deleteSync(e.shift()),this.done=(this.done||0)+1;this.owe.push(e.length),this.owe.length>45&&this.owe.shift()}post(){if(this.f.length<12){let t=this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);t&&this.f.push(t)}}get late(){return this.owe.length?this.owe.reduce((t,e)=>t+e)/this.owe.length:0}set(t){this.fixed=t,t!=null&&(this.i=t,this.scale=1),this.apply(vn[this.i],this.scale)}tick(t,e){if(t>250||document.hidden||(this.s.push(t),this.s.length<45))return;let i=this.s.sort((o,c)=>o-c),s=i[22],r=i[38];this.s=[],this.now=s,this.wait--,this.hz??=s,this.hz=Math.min(this.hz,s);let a=Math.max(17.2,this.hz*1.08);if(this.fixed!=null&&this.scale<=.7)return;let l=this.late;if(s>a*1.13||r>a*1.7||l>3.2)this.bad=(this.bad||0)+1,this.good=0,this.bad>=2&&this.wait<=0&&(this.bad=0,this.wait=2,this.tried===this.i&&this.fixed==null?(this.cap=this.i,this.tried=-1,this.i++,this.scale=1):this.scale>.72?this.scale=Math.max(.7,this.scale*(s>a*1.6?.78:.88)):this.fixed==null&&this.i<4&&!e?(this.cap=this.i,this.i++,this.scale=1,this.wait=3,this.fell=(this.fell||0)+1):this.scale>.5&&(this.scale=Math.max(.5,this.scale*.9)),this.log.push([this.i,+this.scale.toFixed(2),+s.toFixed(1)]),this.apply(vn[this.i],this.scale,!0));else{if(this.bad=0,s>=a*1.05||l>2.2||this.wait>0)return;if(this.good++,this.scale<1){this.good>=4+4*(this.fell||0)&&(this.good=0,this.scale=Math.min(1,this.scale*1.12),this.wait=1,this.apply(vn[this.i],this.scale,!0));return}let o=this.i-1;if(e||this.fixed!=null||o<(this.mob?1:0)||o<=(this.cap??-1)||this.good<3)return;this.i=o,this.good=0,this.wait=1,this.tried=o,this.log.push(["up",o]),this.apply(vn[o],1)}}};function vo(n){return()=>(n=n*16807%2147483647,n/10737418235e-1-1)}var te=class{constructor(t,e=1){this.n=Math.ceil(t*32e3),this.d=new Float32Array(this.n),this.r=vo(e*7919+13)}tone(t,e,i,s,r,a,l=0){let o=0;for(let c=Math.floor(t*32e3);c<this.n;c++){let h=c/32e3-t,d=i+(e-i)*Math.exp(-h*Math.abs(s));o+=2*Math.PI*d/32e3;let u=Math.exp(-h/r)*Math.min(1,h*900);if(u<1e-4&&h>.02)break;let g=Math.sin(o);this.d[c]+=a*u*(l?Math.tanh(g*l)/Math.tanh(l):g)}return this}noise(t,e,i,s,r,a,l,o=12,c=1){let h=0,d=0;for(let u=Math.floor(t*32e3);u<this.n;u++){let g=u/32e3-t,v=i+(e-i)*Math.exp(-g*Math.abs(o)),x=Math.min(1.2,2*Math.sin(Math.PI*Math.min(v,32e3/5)/32e3)),p=this.r();h+=x*d;let m=p-h-d/s;d+=x*m;let T=g<r?g/r:Math.exp(-(g-r)/a);if(T<1e-4&&g>r)break;this.d[u]+=l*T*(c===1?d:c===0?h:m)}return this}grains(t,e,i,s,r,a,l){for(let o=0;o<i;o++){let c=t+(this.r()*.5+.5)**1.6*e,h=s*Math.pow(r/s,this.r()*.5+.5);this.tone(c,h*1.25,h,60,a*(.4+Math.abs(this.r())),l*Math.abs(this.r()))}return this}crush(t){for(let e=0;e<this.n;e++)this.d[e]=Math.tanh(this.d[e]*t)/Math.tanh(t);return this}fade(t){let e=Math.floor(t*32e3);for(let i=0;i<e;i++)this.d[this.n-1-i]*=i/e;return this}norm(t){let e=0;for(let i of this.d)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<this.n;i++)this.d[i]*=t/e;return this}loop(t){let e=Math.floor(t*32e3);for(let i=0;i<e;i++){let s=i/e,r=this.n-e+i;this.d[i]=this.d[i]*Math.sqrt(s)+this.d[r]*Math.sqrt(1-s)}return this.d=this.d.slice(0,this.n-e),this.n=this.d.length,this}},du={jab:n=>new te(.34,10+n).tone(0,170+14*n,62,46,.055,.9,1.2).noise(0,900+160*n,420,1.1,.001,.022,.85,40).noise(.001,3400+500*n,2600,.8,8e-4,.012,.55).crush(1.7).fade(.05).norm(.8),hook:n=>new te(.55,20+n).tone(0,150+10*n,44,30,.1,1.1,1.6).noise(0,620,260,1,.001,.042,1,30).noise(.002,2500+300*n,1500,.8,.001,.024,.7).noise(.03,1700,900,1.2,.004,.03,.28).crush(2.1).fade(.08).norm(.92),upper:n=>new te(.7,30+n).tone(0,140,38,24,.14,1.2,1.8).noise(0,700,220,.9,.001,.05,1,26).noise(.004,3100,1900,1,.001,.016,.6).tone(.012,1250+90*n,1130,30,.01,.35).tone(.016,2100,1980,30,.007,.22).crush(2.2).fade(.1).norm(.95),crack:()=>new te(.3,41).tone(0,1900,1500,50,.006,.8).tone(.011,2700,2300,50,.005,.7).tone(.026,1500,1200,50,.008,.6).noise(0,3800,2600,1.4,6e-4,.014,.8).crush(2).norm(.55),block:n=>new te(.3,50+n).tone(0,120,70,40,.045,.9,1).noise(0,420,240,.9,.002,.035,.9,30).noise(0,1300,800,.7,.002,.014,.25).crush(1.4).norm(.62),whoosh:n=>new te(.36,60+n).noise(0,420,1500+200*n,1.6,.1,.06,.9,-4).norm(.34).fade(.06),whooshBig:()=>new te(.6,66).noise(0,220,900,1.3,.2,.1,1,-2).noise(.06,700,1900,2,.14,.06,.35,-3).norm(.5).fade(.08),step:n=>new te(.4,70+n).tone(0,105+12*n,58,30,.06,.9,1).noise(0,520,260,1.2,.003,.05,.55,20).tone(.02,330+40*n,290,8,.05,.1).norm(.5),creak:n=>{let t=new te(.9,80+n),e=0;for(let i=0;i<t.n;i++){let s=i/32e3,r=62+26*Math.sin(s*5+n)+18*s;e+=r/32e3;let a=e%1;t.d[i]=Math.exp(-a*9)*Math.sin(2*Math.PI*(420+60*n)*a/r*1)*Math.sin(Math.PI*Math.min(1,s/.85))*(.5+.5*Math.sin(s*23))}return t.norm(.26).fade(.1)},heart:()=>new te(.8,90).tone(0,78,42,22,.07,1,1).tone(.22,66,38,22,.06,.7,1).norm(.75),ring:()=>{let n=new te(5,91);for(let t=0;t<n.n;t++){let e=t/32e3;n.d[t]=Math.exp(-e/1.6)*Math.min(1,e*30)*(.6*Math.sin(2*Math.PI*6120*e)+.3*Math.sin(2*Math.PI*6190*e)+.18*Math.sin(2*Math.PI*4075*e))}return n.norm(.16)},breathIn:()=>new te(.8,92).noise(0,900,1700,1.4,.42,.1,1,-1).norm(.15).fade(.1),breathOut:()=>new te(1,93).noise(0,1100,500,1.1,.12,.26,1,2).norm(.19).fade(.2),grunt:n=>{let t=new te(.34,95+n),e=0,i=[[540-40*n,.06],[1050+60*n,.05],[2400,.03]],s=i.map(()=>[0,0]);for(let r=0;r<t.n;r++){let a=r/32e3,l=(118-9*n)*(1+.18*Math.exp(-a*14)-.25*a);e+=l/32e3;let o=e%1,c=(o<.6?Math.sin(Math.PI*o/.6)**2:0)-.3+t.r()*.22,h=Math.min(1,a*60)*Math.exp(-a/.085),d=0;i.forEach(([u,g],v)=>{let x=2*Math.sin(Math.PI*u/32e3),p=s[v];p[0]+=x*p[1];let m=c-p[0]-p[1]*g*2.4;p[1]+=x*m,d+=p[1]*[1,.6,.25][v]}),t.d[r]=d*h}return t.crush(1.2).norm(.4)},gasp:()=>new te(1.3,99).noise(0,700,2300,1.5,.55,.1,1,-1.6).noise(.05,1800,3200,2,.5,.08,.4,-1).norm(.42).fade(.2),splash:()=>new te(1.9,100).noise(0,2600,700,.7,.012,.16,1,7).noise(.03,5200,2600,.8,.02,.28,.5,4,2).grains(.03,1.7,420,420,2600,.012,.32).noise(0,240,120,1,.01,.11,.9,9,0).crush(1.4).fade(.3).norm(.92),drip:n=>new te(.3,110+n).tone(0,900+260*n,1500+300*n,40,.03,1).norm(.22),blood:()=>new te(.35,114).grains(0,.26,46,380,1700,.008,.6).norm(.26),drag:()=>new te(3,115).noise(0,300,240,.8,.5,1.2,1,1,0).grains(.1,2.6,160,180,700,.02,.18).norm(.34).fade(.6),hatch:()=>new te(1.6,116).tone(0,92,48,14,.34,1.1,2).noise(0,500,160,.8,.002,.16,1,10).tone(.01,311,308,3,.5,.16).tone(.01,467,463,3,.36,.1).crush(1.8).norm(.95).fade(.3),click:()=>new te(.06,117).tone(0,1800,1200,60,.008,1).norm(.2),lamp:()=>new te(.7,118).noise(0,2200,1200,2,.001,.02,.8).tone(.01,100,100,1,.3,.5,3).tone(.01,1204,1200,1,.12,.06).norm(.6).fade(.2),boom:()=>new te(3.4,119).tone(0,74,30,5,1,1.2,1.6).noise(0,260,80,.8,.004,.5,.8,5,0).norm(.95).fade(.8),riser:()=>new te(2.6,120).noise(0,180,1700,2.2,2.3,.06,1,-1.05).tone(0,48,110,-.35,3,.25).norm(.5).fade(.05),hum:()=>{let n=new te(4.5,130);for(let t=0;t<n.n;t++){let e=t/32e3;n.d[t]=.35*Math.sin(2*Math.PI*60*e)+.22*Math.sin(2*Math.PI*120*e+.4)+.07*Math.sin(2*Math.PI*180*e)}return n.noise(0,160,160,.7,.01,99,.4,0,0).loop(.5).norm(.13)},room:()=>{let n=new te(9,131),t=[.8,.55,.35];return[[210,.8],[430,1.2],[90,.7]].forEach(([e,i],s)=>{let r=new te(9,132+s).noise(0,e,e,i,.01,999,1,0,0);for(let a=0;a<n.n;a++){let l=a/32e3;n.d[a]+=r.d[a]*t[s]*(.6+.4*Math.sin(l*(.5+s*.37)+s))}}),n.loop(1).norm(.22)},murmur:()=>{let n=new te(8,140);for(let t=0;t<14;t++){let e=vo(900+t*37),i=0,s=0,r=0,a=500,l=500,o=0,c=0,h=88+60*Math.abs(e());for(let d=0;d<n.n;d++){d%3200===0&&(r=e()>-.25?.4+.6*Math.abs(e()):0,l=350+550*Math.abs(e())),s+=(r-s)*.0012,a+=(l-a)*8e-4,i+=h*(1+.08*Math.sin(d/32e3*5+t))/32e3;let u=i%1,g=(u<.5?Math.sin(Math.PI*u*2):0)-.3,v=2*Math.sin(Math.PI*a/32e3);o+=v*c,c+=v*(g-o-c*.22),n.d[d]+=c*s*.1}}return n.loop(1).norm(.24)},roar:()=>{let n=new te(2.6,150);for(let t=0;t<12;t++){let e=vo(500+t*91),i=0,s=0,r=0,a=130+110*Math.abs(e()),l=.12*Math.abs(e());for(let o=0;o<n.n;o++){let c=o/32e3-l;if(c<0)continue;let h=Math.min(1,c*6)*Math.exp(-Math.max(0,c-.5)/.55);i+=a*(1+.25*Math.min(1,c*4))/32e3;let d=i%1,u=(d<.5?Math.sin(Math.PI*d*2):0)-.3+e()*.35,g=2*Math.sin(Math.PI*(620+40*t)/32e3);s+=g*r,r+=g*(u-s-r*.3),n.d[o]+=r*h*.1}}return n.norm(.42).fade(.4)},drone:()=>{let n=new te(17,160),t=[36.7,55,73.4,77.8];for(let e=0;e<n.n;e++){let i=e/32e3,s=0;t.forEach((r,a)=>{let l=.5+.5*Math.sin(2*Math.PI*i/16*(a+1)+a*1.7),o=2*Math.PI*Math.round(r*16)/16*i;s+=l*(.6*Math.sin(o)+.25*Math.sin(2*o+Math.sin(i*.7))+.12*Math.sin(3*o))*[1,.6,.34,.16][a]}),n.d[e]=s}return n.loop(1).crush(1.2).norm(.42)},pulse:()=>{let n=new te(16,170),t=60/90;for(let e=0;e<24;e++){let i=e*t;n.tone(i,96,46,26,.12,e%4===0?1:.55,1.6),e%2&&n.noise(i,380,190,1.4,.003,.05,.32,14),n.noise(i+t/2,5200,4200,1.2,.001,.018,.07),e%8===6&&n.tone(i,146.8,138.6,1,.5,.14,2),e%8===7&&n.tone(i,138.6,130.8,1,.4,.12,2)}return n.norm(.62)}},fu={jab:3,hook:3,upper:2,block:2,whoosh:3,step:3,creak:2,grunt:3,drip:3},xo=class{constructor(){this.B={},this.vol=1,this.mus=1,this.loops={},this.last={}}async init(){if(this.c)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.out=e.createGain(),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.Q.value=.4;let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=5,i.attack.value=.002,i.release.value=.16,this.lp.connect(i),i.connect(this.out),this.out.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.lp),this.music=e.createGain(),this.music.connect(this.lp);let s=Math.floor(e.sampleRate*1.9),r=e.createBuffer(2,s,e.sampleRate);for(let l=0;l<2;l++){let o=r.getChannelData(l),c=vo(77+l),h=0;for(let d=0;d<s;d++){let u=d/s;h+=(c()-h)*(.55-.4*u),o[d]=h*Math.pow(1-u,3.2)*(d<900?d/900:1)}}this.rev=e.createConvolver(),this.rev.buffer=r;let a=e.createGain();a.gain.value=.55,this.rev.connect(a),a.connect(this.lp),this.level()}level(){this.c&&(this.fx.gain.value=this.vol,this.music.gain.value=this.mus,this.out.gain.value=1)}async build(t){let e=Object.keys(du).flatMap(s=>Array.from({length:fu[s]||1},(r,a)=>[s,a])),i=performance.now();this.raw={};for(let[s,[r,a]]of e.entries())(this.raw[r]??=[]).push(du[r](a).d),performance.now()-i>14&&(t?.(s/e.length),await new Promise(l=>setTimeout(l,0)),i=performance.now());t?.(1)}buf(t,e){let i=t+e;if(!this.B[i]){let s=this.raw?.[t]?.[e];if(!s)return null;let r=this.c.createBuffer(1,s.length,32e3);r.copyToChannel(s,0),this.B[i]=r}return this.B[i]}play(t,{g:e=1,pan:i=0,rate:s=1,wet:r=.16,delay:a=0}={}){let l=this.c;if(!l||l.state!=="running")return;let o=fu[t]||1,c=Math.floor(Math.random()*o);o>1&&c===this.last[t]&&(c=(c+1)%o),this.last[t]=c;let h=this.buf(t,c);if(!h)return;let d=l.createBufferSource();d.buffer=h,d.playbackRate.value=s;let u=l.createGain();u.gain.value=e,d.connect(u);let g=u;if(i&&l.createStereoPanner){let v=l.createStereoPanner();v.pan.value=i,u.connect(v),g=v}if(g.connect(this.fx),r){let v=l.createGain();v.gain.value=r*this.vol,g.connect(v),v.connect(this.rev)}return d.start(l.currentTime+a),d}loop(t,e,i,s=.6){let r=this.c;if(!r)return;let a=this.loops[t];if(!a){if(!e)return;let l=this.buf(t,0);if(!l)return;let o=r.createBufferSource();o.buffer=l,o.loop=!0;let c=r.createGain();c.gain.value=0,o.connect(c),c.connect(i?this.music:this.fx),o.start(),a=this.loops[t]={a:c}}a.g!==e&&(a.g=e,a.a.gain.setTargetAtTime(e,r.currentTime,s))}muffle(t,e=.08){this.c&&this.lp.frequency.setTargetAtTime(18e3*Math.pow(.018,t),this.c.currentTime,e)}wake(){this.c&&this.c.state!=="running"&&this.c.resume().catch(()=>{})}sleep(){this.c?.suspend().catch(()=>{})}};var pu={ko:"\uD55C\uAD6D\uC5B4",en:"English",zh:"\u4E2D\u6587"},Mg={title:["\uC678\uB098\uBB34\uB2E4\uB9AC","One Plank","\u72EC\u6728\u6865"],tag:["\uB458 \uC911 \uD558\uB098\uB9CC \uAC74\uB10C\uB2E4","Only one of us walks off it","\u4E24\u4E2A\u4EBA\uFF0C\u53EA\u6709\u4E00\u4E2A\u80FD\u8D70\u8FC7\u53BB"],start:["\uB208\uC744 \uB72C\uB2E4","Open your eyes","\u7741\u5F00\u773C\u775B"],cont:["\uB2E4\uC2DC \uB2E4\uB9AC \uC704\uB85C","Back on the plank","\u56DE\u5230\u6865\u4E0A"],fresh:["\uCC98\uC74C\uBD80\uD130","From the beginning","\u4ECE\u5934\u5F00\u59CB"],opts:["\uC124\uC815","Settings","\u8BBE\u7F6E"],how:["\uC870\uC791","Controls","\u64CD\u4F5C"],cred:["\uB9CC\uB4E0 \uAC83\uB4E4","Credits","\u81F4\u8C22"],back:["\uB3CC\uC544\uAC00\uAE30","Back","\u8FD4\u56DE"],resume:["\uACC4\uC18D","Resume","\u7EE7\u7EED"],quit:["\uCC98\uC74C \uD654\uBA74","Title screen","\u8FD4\u56DE\u6807\u9898"],paused:["\uBA48\uCDA4","Paused","\u6682\u505C"],skip:["\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uB118\uC5B4\uAC11\uB2C8\uB2E4","Tap to skip","\u70B9\u6309\u8DF3\u8FC7"],load:["\uC5B4\uB460\uC5D0 \uB208\uC774 \uC775\uB294 \uC911","Your eyes are getting used to the dark","\u773C\u775B\u6B63\u5728\u9002\u5E94\u9ED1\u6697"],fail:["\uC774 \uAE30\uAE30\uC758 \uBE0C\uB77C\uC6B0\uC800\uB294 WebGL 2\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 \uAC8C\uC784\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","This browser has no WebGL 2, so the game cannot run here.","\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2\uFF0C\u65E0\u6CD5\u8FD0\u884C\u6E38\u620F\u3002"],p1:["\uD1F4\uADFC\uAE38\uC774\uC5C8\uB2E4.","I was on my way home from work.","\u90A3\u662F\u4E0B\u73ED\u56DE\u5BB6\u7684\u8DEF\u4E0A\u3002"],p2:["\uB204\uAC00 \uB0B4 \uC774\uB984\uC744 \uBD88\uB800\uACE0","Somebody said my name,","\u6709\u4EBA\u53EB\u4E86\u6211\u7684\u540D\u5B57\uFF0C"],p3:["\uB3CC\uC544\uBCF8 \uAC83\uAE4C\uC9C0 \uAE30\uC5B5\uB09C\uB2E4.","and I remember turning round.","\u6211\u53EA\u8BB0\u5F97\u81EA\u5DF1\u56DE\u4E86\u5934\u3002"],wake1:["\uC815\uC2E0 \uCC28\uB824","Wake up","\u9192\u9192"],wake2:["\uC815\uC2E0 \uCC28\uB824!","WAKE UP","\u9192\u9192\uFF01"],n0:["\uCCAB \uBC88\uC9F8","The first","\u7B2C\u4E00\u4E2A"],n1:["\uB450 \uBC88\uC9F8","The second","\u7B2C\u4E8C\u4E2A"],n2:["\uC138 \uBC88\uC9F8","The third","\u7B2C\u4E09\u4E2A"],n3:["\uB124 \uBC88\uC9F8","The fourth","\u7B2C\u56DB\u4E2A"],n4:["\uB9C8\uC9C0\uB9C9","The last","\u6700\u540E\u4E00\u4E2A"],a:["\uCC98\uC74C\uC5D4 \uB2E4 \uADF8\uB807\uAC8C \uB5A8\uC5B4.","Everybody shakes like that at first.","\u4E00\u5F00\u59CB\u8C01\u90FD\u8FD9\u4E48\u6296\u3002"],b:["\uBA87 \uBC88\uC9F8\uC57C, \uB10C?","Which number are you?","\u4F60\u662F\u7B2C\u51E0\u4E2A\uFF1F"],c:["\uAE08\uBC29 \uB05D\uB0B4 \uC904\uAC8C.","I\u2019ll make it quick.","\u6211\u4F1A\u5F88\u5FEB\u7ED3\u675F\u7684\u3002"],d:["\uBBF8\uC548\uD558\uB124. \uB098\uB3C4 \uC9D1\uC5D0 \uAC00\uC57C \uD574\uC11C.","I\u2019m sorry, son. I have to get home too.","\u5BF9\u4E0D\u4F4F\u3002\u6211\u4E5F\u5F97\u56DE\u5BB6\u3002"],e:["\uC774\uAE30\uBA74 \uB098\uAC04\uB2E4\uACE0? \uB098\uB3C4 \uADF8 \uB9D0\uC744 \uBBFF\uC5C8\uC9C0.","Win and you walk free? I believed that too.","\u8D62\u4E86\u5C31\u80FD\u51FA\u53BB\uFF1F\u6211\u5F53\u5E74\u4E5F\u4FE1\u8FC7\u3002"],w0:["\uADF8\uAC00 \uB5A8\uC5B4\uC9C0\uB294 \uC18C\uB9AC\uB294 \uB05D\uB0B4 \uB4E4\uB9AC\uC9C0 \uC54A\uC558\uB2E4.","I never heard him land.","\u59CB\u7EC8\u6CA1\u6709\u542C\u89C1\u4ED6\u843D\u5730\u7684\u58F0\u97F3\u3002"],w1:["\uADF8\uC758 \uC8FC\uBA38\uB2C8\uC5D0\uC11C \uC9D1 \uC5F4\uC1E0\uAC00 \uB5A8\uC5B4\uC84C\uB2E4.","A house key fell out of his pocket.","\u4ED6\u7684\u53E3\u888B\u91CC\u6389\u51FA\u4E86\u4E00\u628A\u5BB6\u95E8\u94A5\u5319\u3002"],w2:["\uADF8\uB294 \uACE0\uB9D9\uB2E4\uACE0 \uD588\uB2E4.","He said thank you.","\u4ED6\u8BF4\u4E86\u58F0\u8C22\u8C22\u3002"],w3:["\uBC15\uC218 \uC18C\uB9AC\uAC00 \uC870\uAE08 \uB354 \uCEE4\uC84C\uB2E4.","The clapping was a little louder this time.","\u638C\u58F0\u6BD4\u521A\u624D\u66F4\u54CD\u4E86\u4E00\u4E9B\u3002"],dr0:["\uB208 \uB5A0. \uBD88\uBE5B \uB530\uB77C\uC640 \uBD10.","Open your eyes. Follow the light.","\u7741\u773C\u3002\u8DDF\u7740\u5149\u770B\u3002"],dr1:["\uB610 \uC654\uB124. \uC774\uAC78\uB85C {n}\uBC88\uC9F8\uC57C.","You again. That makes {n}.","\u53C8\u662F\u4F60\u3002\u8FD9\u662F\u7B2C {n} \u6B21\u4E86\u3002"],dr2:["\uD558\uB098\uB9CC \uD574 \uC904 \uC218 \uC788\uC5B4. \uACE8\uB77C.","I can do one thing for you. Choose.","\u6211\u53EA\u80FD\u5E2E\u4F60\u4E00\u6837\u3002\u9009\u5427\u3002"],dr3:["\uB0B4\uBCF4\uB0B4.","Send him back out.","\u9001\u4ED6\u51FA\u53BB\u3002"],loot:["\uB5A8\uC5B4\uC9C4 \uC790\uB9AC\uC5D0 \uB0A8\uC740 \uAC83 \u2014 \uD558\uB098\uB9CC \uCC59\uAE34\uB2E4","What he left behind \u2014 take one","\u4ED6\u7559\u4E0B\u7684\u4E1C\u897F\u2014\u2014\u53EA\u80FD\u62FF\u4E00\u6837"],pk_pow:["\uC8FC\uBA39\uC5D0 \uBD95\uB300\uB97C \uB354 \uAC10\uB294\uB2E4","More wrap on the fists","\u62F3\u5934\u518D\u7F20\u4E00\u5C42\u7EF7\u5E26"],pk_take:["\uCF54\uC5D0 \uC19C\uC744 \uCC44\uC6B4\uB2E4","Cotton up the nose","\u9F3B\u5B50\u585E\u4E0A\u68C9\u82B1"],pk_slow:["\uB3D9\uACF5\uC5D0 \uC57D\uC744 \uB123\uB294\uB2E4","Drops in the pupils","\u5F80\u77B3\u5B54\u91CC\u6EF4\u836F"],pk_wind:["\uAC15\uC2EC\uC81C\uB97C \uB9DE\uB294\uB2E4","A shot for the heart","\u6253\u4E00\u9488\u5F3A\u5FC3\u5242"],pk_foot:["\uBC1C\uBC14\uB2E5\uC5D0 \uC1A1\uC9C4\uC744 \uBC14\uB978\uB2E4","Resin on the soles","\u811A\u5E95\u62B9\u4E0A\u677E\u8102"],pk_sight:["\uBD80\uC740 \uB208\uC744 \uC9F8\uC11C \uD53C\uB97C \uBE80\uB2E4","Lance the swollen eye","\u5212\u5F00\u80BF\u773C\u653E\u8840"],pd_pow:["\uC8FC\uBA39\uC774 15% \uC138\uC9C4\uB2E4","Punches 15% harder","\u62F3\u529B +15%"],pd_take:["\uB9DE\uB294 \uD53C\uD574 12% \uC904\uC5B4\uB4E0\uB2E4","Take 12% less damage","\u53D7\u5230\u4F24\u5BB3 \u221212%"],pd_slow:["\uD53C\uD55C \uB4A4 \uB418\uBC1B\uC544\uCE60 \uD2C8\uC774 35% \uAE38\uC5B4\uC9C4\uB2E4","Counter window 35% longer","\u95EA\u907F\u540E\u7684\u53CD\u51FB\u65F6\u95F4 +35%"],pd_wind:["\uC228\uC774 25% \uB35C \uCC2C\uB2E4","Tire 25% slower","\u4F53\u529B\u6D88\u8017 \u221225%"],pd_foot:["\uB2E4\uB9AC \uC704\uC5D0\uC11C 30% \uB35C \uD718\uCCAD\uC778\uB2E4","Balance 30% steadier","\u5E73\u8861 +30%"],pd_sight:["\uC2DC\uC57C\uAC00 \uB3CC\uC544\uC624\uACE0 40% \uB35C \uBD93\uB294\uB2E4","Sight returns, swells 40% less","\u6062\u590D\u89C6\u91CE\uFF0C\u80BF\u80C0 \u221240%"],cueL:["\uC67C\uCABD\uC73C\uB85C","Left","\u5411\u5DE6"],cueR:["\uC624\uB978\uCABD\uC73C\uB85C","Right","\u5411\u53F3"],cueA:["\uC606\uC73C\uB85C \uD53C\uD574","Slip it","\u4FA7\u8EAB\u8EB2\u5F00"],cueB:["\uBC18\uB300\uB85C \uAE30\uC6B8\uC5EC","Lean the other way","\u5F80\u53CD\u65B9\u5411\u503E"],cueHit:["\uC9C0\uAE08 \uCCD0","Now","\u51FA\u62F3"],t_pc1:["A \xB7 D \uB85C \uBAB8\uC744 \uAE30\uC6B8\uC5EC \uD53C\uD55C\uB2E4","A \xB7 D to weave","A \xB7 D \u5DE6\u53F3\u6446\u8EAB\u8EB2\u907F"],t_mb1:["\uD734\uB300\uD3F0\uC744 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC5EC \uD53C\uD55C\uB2E4","Tilt the phone to weave","\u5DE6\u53F3\u503E\u659C\u624B\u673A\u8EB2\u907F"],t_mb1b:["\uD654\uBA74 \uBC14\uAE65\uCABD\uC73C\uB85C \uBC00\uC5B4 \uD53C\uD55C\uB2E4","Swipe outward to weave","\u5411\u5C4F\u5E55\u5916\u4FA7\u6ED1\u52A8\u8EB2\u907F"],t_pc2:["\uB9C8\uC6B0\uC2A4 \uC67C\uCABD\xB7\uC624\uB978\uCABD \uBC84\uD2BC\uC774 \uC67C\uC190\xB7\uC624\uB978\uC190","Left / right mouse button = left / right hand","\u9F20\u6807\u5DE6\u952E\xB7\u53F3\u952E = \u5DE6\u624B\xB7\u53F3\u624B"],t_mb2:["\uD654\uBA74 \uC67C\uCABD\xB7\uC624\uB978\uCABD\uC774 \uC67C\uC190\xB7\uC624\uB978\uC190","Left / right half of the screen = left / right hand","\u5C4F\u5E55\u5DE6\u534A\xB7\u53F3\u534A = \u5DE6\u624B\xB7\u53F3\u624B"],t_3:["\uB204\uB974\uBA74 \uC7BD, \uC548\uCABD\uC73C\uB85C \uADF8\uC73C\uBA74 \uD6C5, \uC704\uB85C \uADF8\uC73C\uBA74 \uC5B4\uD37C","Press: jab \xB7 drag across: hook \xB7 drag up: uppercut","\u70B9\u6309\u523A\u62F3 \xB7 \u6A2A\u5212\u52FE\u62F3 \xB7 \u4E0A\u5212\u4E0A\u52FE\u62F3"],t_4:["\uC544\uB798\uB85C \uB2F9\uAE30\uACE0 \uC788\uC73C\uBA74 \uAC00\uB4DC","Pull down and hold to guard","\u5411\u4E0B\u62C9\u4F4F = \u9632\u5B88"],h_t:["","PC",""],h_mb:["\uD734\uB300\uD3F0","Phone","\u624B\u673A"],h_pc:["PC","PC","\u7535\u8111"],h_jab:["\uC7BD","Jab","\u523A\u62F3"],h_hook:["\uD6C5","Hook","\u52FE\u62F3"],h_up:["\uC5B4\uD37C\uCEF7","Uppercut","\u4E0A\u52FE\u62F3"],h_guard:["\uAC00\uB4DC","Guard","\u9632\u5B88"],h_weave:["\uC704\uBE59","Weave","\u6447\u95EA"],h_step:["\uC55E\uB4A4","Step","\u8FDB\u9000"],h_hand:["\uC67C\uC190 / \uC624\uB978\uC190","Left / right hand","\u5DE6\u624B / \u53F3\u624B"],m_jab:["\uD1A1 \uB204\uB974\uAE30","Tap","\u8F7B\u70B9"],m_hook:["\uC548\uCABD\uC73C\uB85C \uAE0B\uAE30","Swipe inward","\u5411\u5185\u4FA7\u5212"],m_up:["\uC704\uB85C \uAE0B\uAE30","Swipe up","\u5411\u4E0A\u5212"],m_guard:["\uC544\uB798\uB85C \uB2F9\uACA8 \uB204\uB974\uACE0 \uC788\uAE30","Pull down and hold","\u5411\u4E0B\u62C9\u4F4F\u4E0D\u653E"],m_weave:["\uC88C\uC6B0\uB85C \uAE30\uC6B8\uC774\uAE30 (\uB610\uB294 \uBC14\uAE65\uCABD\uC73C\uB85C \uAE0B\uAE30)","Tilt left / right (or swipe outward)","\u5DE6\u53F3\u503E\u659C\uFF08\u6216\u5411\u5916\u4FA7\u5212\uFF09"],m_step:["\uC717\uBCC0\uC744 \uBC00\uBA74 \uC55E\uC73C\uB85C, \uB2F9\uAE30\uBA74 \uB4A4\uB85C","Tip the top edge away: in \xB7 toward you: back","\u4E0A\u6CBF\u524D\u503E=\u524D\u8FDB\uFF0C\u62C9\u8FD1=\u540E\u9000"],m_hand:["\uD654\uBA74 \uC67C\uCABD \uC808\uBC18 / \uC624\uB978\uCABD \uC808\uBC18","Left half / right half","\u5C4F\u5E55\u5DE6\u534A / \u53F3\u534A"],c_jab:["\uD074\uB9AD","Click","\u5355\u51FB"],c_hook:["\uB204\uB978 \uCC44 \uC606\uC73C\uB85C","Hold and flick sideways","\u6309\u4F4F\u5411\u4FA7\u9762\u7529"],c_up:["\uB204\uB978 \uCC44 \uC704\uB85C","Hold and flick up","\u6309\u4F4F\u5411\u4E0A\u7529"],c_guard:["\uB204\uB978 \uCC44 \uB2F9\uAE30\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4","Hold and pull \xB7 Space","\u6309\u4F4F\u4E0B\u62C9 \xB7 \u7A7A\u683C"],c_weave:["A / D","A / D","A / D"],c_step:["W / S","W / S","W / S"],c_hand:["\uC67C\uCABD \uBC84\uD2BC / \uC624\uB978\uCABD \uBC84\uD2BC","Left button / right button","\u5DE6\u952E / \u53F3\u952E"],h_note:["\uACF5\uACA9\uC774 \uB2FF\uAE30 \uC9C1\uC804\uC5D0 \uD53C\uD558\uBA74 \uC2DC\uAC04\uC774 \uB290\uB824\uC9C0\uACE0, \uADF8\uB54C \uB418\uBC1B\uC544\uCE5C \uC8FC\uBA39\uC774 \uAC00\uC7A5 \uC544\uD504\uB2E4. \uD718\uCCAD\uC774\uBA74 \uD654\uC0B4\uD45C \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5EC \uBC84\uD2F4\uB2E4.","Slip a blow at the last moment and time slows: that counter hurts most. When you teeter, lean the way the arrow points.","\u5728\u6700\u540E\u4E00\u523B\u95EA\u5F00\uFF0C\u65F6\u95F4\u4F1A\u53D8\u6162\uFF0C\u6B64\u65F6\u53CD\u51FB\u6700\u75DB\u3002\u811A\u4E0B\u6253\u6643\u65F6\uFF0C\u671D\u7BAD\u5934\u65B9\u5411\u503E\u8EAB\u7A33\u4F4F\u3002"],o_now:["\uC9C0\uAE08 \uC18D\uB3C4","Current speed","\u5F53\u524D\u5E27\u7387"],o_fps:["\uCD08\uB2F9 {n}\uC7A5","{n} frames/s","\u6BCF\u79D2 {n} \u5E27"],o_notilt:["\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC13C\uC11C\uB97C \uC4F8 \uC218 \uC5C6\uC74C \u2014 \uBC14\uAE65\uCABD\uC73C\uB85C \uADF8\uC5B4\uC11C \uD53C\uD558\uAE30","No motion sensor here \u2014 swipe outward to weave","\u6B64\u5904\u65E0\u6CD5\u4F7F\u7528\u4F20\u611F\u5668\u2014\u2014\u5411\u5916\u4FA7\u5212\u52A8\u95EA\u907F"],o_q:["\uD654\uC9C8","Picture","\u753B\u8D28"],o_auto:["\uC790\uB3D9","Auto","\u81EA\u52A8"],o_q0:["\uCD5C\uACE0","Highest","\u6700\u9AD8"],o_q1:["\uB192\uC74C","High","\u9AD8"],o_q2:["\uBCF4\uD1B5","Medium","\u4E2D"],o_q3:["\uB0AE\uC74C","Low","\u4F4E"],o_q4:["\uCD5C\uC800","Lowest","\u6700\u4F4E"],o_tilt:["\uAE30\uC6B8\uC5EC\uC11C \uC6C0\uC9C1\uC774\uAE30","Tilt to move","\u503E\u659C\u79FB\u52A8"],o_sens:["\uAE30\uC6B8\uAE30 \uBBFC\uAC10\uB3C4","Tilt sensitivity","\u503E\u659C\u7075\u654F\u5EA6"],o_cen:["\uC9C0\uAE08 \uC790\uC138\uB97C \uAC00\uC6B4\uB370\uB85C","Set this angle as centre","\u4EE5\u5F53\u524D\u89D2\u5EA6\u4E3A\u4E2D\u5FC3"],o_gore:["\uD53C","Blood","\u8840"],o_shake:["\uD654\uBA74 \uD754\uB4E4\uB9BC","Screen shake","\u753B\u9762\u9707\u52A8"],o_vib:["\uC9C4\uB3D9","Vibration","\u632F\u52A8"],o_vol:["\uC18C\uB9AC","Sound","\u97F3\u6548"],o_mus:["\uC74C\uC545","Music","\u97F3\u4E50"],o_lang:["\uC5B8\uC5B4","Language","\u8BED\u8A00"],on:["\uCF2C","On","\u5F00"],off:["\uB054","Off","\u5173"],now:["\uC9C0\uAE08","now","\u5F53\u524D"],e1:["\uB2E4\uC12F\uC744 \uB5A8\uC5B4\uB728\uB838\uB2E4.","Five men went over.","\u6211\u6253\u843D\u4E86\u4E94\u4E2A\u4EBA\u3002"],e2:["\uC774\uC81C \uBB38\uC774 \uC5F4\uB9B4 \uC904 \uC54C\uC558\uB2E4.","I thought a door would open.","\u6211\u4EE5\u4E3A\u95E8\u4F1A\u6253\u5F00\u3002"],e3:["\uB300\uC2E0 \uB2E4\uC74C \uC0AC\uB78C\uC774 \uB04C\uB824\uC654\uB2E4.","Instead they dragged in the next one.","\u53EF\u4ED6\u4EEC\u62D6\u6765\u4E86\u4E0B\u4E00\u4E2A\u4EBA\u3002"],e4:["\uBBF8\uC548\uD558\uB2E4. \uB098\uB3C4 \uC9D1\uC5D0 \uAC00\uC57C \uD574.","I\u2019m sorry. I have to get home too.","\u5BF9\u4E0D\u8D77\u3002\u6211\u4E5F\u5F97\u56DE\u5BB6\u3002"],st_t:["\uAC78\uB9B0 \uC2DC\uAC04","Time","\u7528\u65F6"],st_d:["\uC2E4\uB824 \uAC04 \uD69F\uC218","Times carried off","\u88AB\u62AC\u8D70\u6B21\u6570"],st_s:["\uD53C\uD55C \uC8FC\uBA39","Blows slipped","\u95EA\u5F00\u7684\u62F3"],st_c:["\uCD5C\uACE0 \uC5F0\uD0C0","Best combo","\u6700\u9AD8\u8FDE\u51FB"],again:["\uB2E4\uC2DC \uB208\uC744 \uB72C\uB2E4","Open your eyes again","\u518D\u6B21\u7741\u5F00\u773C\u775B"],tiltAsk:["\uAE30\uC6B8\uAE30 \uC13C\uC11C\uB97C \uC4F0\uB824\uBA74 \uD5C8\uC6A9\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694. \uAC70\uC808\uD574\uB3C4 \uBC14\uAE65\uCABD\uC73C\uB85C \uADF8\uC5B4\uC11C \uD53C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Allow motion access to weave by tilting. Without it, swipe outward to weave.","\u8BF7\u5141\u8BB8\u4F7F\u7528\u52A8\u4F5C\u4F20\u611F\u5668\u6765\u503E\u659C\u95EA\u907F\u3002\u4E0D\u5141\u8BB8\u4E5F\u53EF\u4EE5\u5411\u5916\u4FA7\u5212\u52A8\u95EA\u907F\u3002"]},tc=0,ec=n=>{tc=Math.max(0,["ko","en","zh"].indexOf(n)),document.documentElement.lang=["ko","en","zh-Hans"][tc]};var mu=()=>{let n=(navigator.language||"ko").toLowerCase();return n.startsWith("ko")?"ko":n.startsWith("zh")?"zh":"en"},Ft=(n,t)=>{let e=Mg[n]?.[tc]??n;if(t)for(let i in t)e=e.replace(`{${i}}`,t[i]);return e},_o={pow:1.15,take:.88,slow:1.35,wind:1.25,foot:1.3,sight:1.4};var gu=n=>Y(...n.eyeC[0]),yo=class{constructor(t){this.G=t,this.rt=new me(384,384,{samples:4,type:ke,format:Te,depthBuffer:!0,minFilter:Me,magFilter:Me}),this.rcam=new De(52,1,.02,20);for(let e of t.head.eyes)e.material.uniforms.tRefl.value=this.rt.texture}clean(){let t=this.G.S.fx;for(let e of["ab","dbl","blur","zoom","lid","hurt","blood","swL","swR","desat","white","black","wet","wob","letter","warm","soft","eyL","eyR"])t[e].value=0;t.vig.value=1,t.expo.value=1.5,t.bloom.value=.55,this.G.S.U.uFlashCol.value.set(0,0,0),this.G.view.cam.shake=0,this.G.S.pen.visible=!1}refl(t){for(let e of this.G.head.eyes)e.material.uniforms.uReflK.value=t}async say(t,e,i){let s=this.G;s.ui.sub(Ft(t,i)),await s.run(e,(r,a,l)=>this.idle?.(r,a,l)),s.ui.sub("")}async black(t){let e=this.G;await e.run(t,()=>{e.S.fx.black.value=1})}async opening(){let t=this.G,{S:e,view:i,head:s,au:r,ui:a}=t,l=e.fx;this.clean(),l.black.value=1,e.arenaOn(!0),await t.setFace("me"),i.use("me"),i.clearMe(),i.still(),i.hideFists(),t.tis.jaw(0,0),r.loop("hum",.12),r.loop("room",.4),r.loop("murmur",0),r.loop("drone",0,1),r.loop("pulse",0,1),s.u.uSweat.value=.16,a.sub("");for(let[_,y]of["p1","p2","p3"].entries()){let f=a.big(Ft(y),!0);_===1&&r.play("step",{g:.8,wet:.6}),_===2&&r.play("step",{g:1,wet:.6,delay:.5}),await t.run([1.9,1.7,2.2][_],(w,L)=>{l.black.value=1,f&&(f.style.opacity=nt(0,.12,L)*(1-nt(.86,1,L)))})}a.big(""),r.play("hatch",{g:1,wet:.5}),await this.black(.55),r.play("lamp",{g:.9});let o=gu(s);i.placeHead(0,i.pose),s.lidL=s.lidR=1,e.lampK(1);let c=o.clone(),h=i.hisF[1],d=0;this.refl(0),await t.run(6.4,(_,y,f)=>{l.black.value=1-nt(0,.5,_),d-=f,d<0&&(d=zt(1.05,.62,y),r.play("heart",{g:.5+.5*y,wet:0}));let w=_<1?1-.55*nt(.35,.6,_)+.5*nt(.62,.85,_):1-nt(1,1.5,_)+.85*Math.max(0,1-Math.abs(_-2.25)/.12),L={lid:Jt(w),wide:.8*nt(2.6,3.6,_),fear:.7*nt(2.4,3.4,_),pupil:zt(.0036,.0018,nt(1.1,2.2,_))+.0012*nt(3.4,5.6,_),k:5};s.w.wide=L.wide,this.blink0();let E=nt(2.2,6.2,_),A=1/zt(1/2.2,1/.33,E**1.4);h.set(Y(zt(.22,.012,E),zt(-.14,.004,E),A).add(o),Y(-.12,.02,-1),Y(-.5,1,0)),h.mesh.visible=!0,s.group.visible=!1,this.rcam.position.copy(o),this.rcam.lookAt(o.x,o.y,o.z+1),e.snap(this.rcam,this.rt),s.group.visible=!0,h.mesh.visible=!1,this.refl(.55*nt(1.6,3,_));let P=zt(.27,.075,nt(.2,5.2,_)),I=zt(26,9,nt(.4,5,_))*zt(1,.035,gn(nt(5,6.4,_))),F=o.clone().add(Y(zt(.05,0,nt(0,4.6,_)),zt(.012,0,y),P));i.shotCam(F,Y(zt(o.x-.02,o.x,nt(.4,3,_)),o.y,o.z),I,.03*Math.sin(_)),e.cam.fov=I,l.vig.value=.8,l.black.value=Math.max(l.black.value,nt(6,6.35,_)),i.puppet(f,{},L,[0+.1*Math.sin(_*1.3)*(1-nt(3,4,_)),0])}),this.refl(0),s.group.visible=!1,r.play("riser",{g:.8,wet:.3}),r.muffle(.55,.2);let u=!1;await t.run(3.7,(_,y,f)=>{let w=_<3.25?.72*(_/3.25)**1.25:.72+.28*gn((_-3.25)/.45);_>3.2&&!u&&(u=!0,r.play("whooshBig",{g:1.2,wet:.1}),r.muffle(0,.05)),d-=f,d<0&&(d=.8,r.play("heart",{g:1,wet:0}));let L=Y(0,.012,.7),E=Y(zt(.34,.012,w**.8),zt(-.2,.002,w),0),A=1/zt(1/1.75,1/.135,_<3.25?.46*(_/3.25)**1.5:.46+.54*gn((_-3.25)/.45));E.z=.7-A,E.x=zt(.2,.01,Jt(1-(A-.13)/1.6)**1.6),E.y=zt(-.12,.004,Jt(1-(A-.13)/1.6)**1.6),t.tilt(f),e.U.uFlashPos.value.set(-.1,.16,.62),e.U.uFlashCol.value.set(1,.93,.84).multiplyScalar(.035*nt(.3,2.4,_)),h.set(E,Y(.16-.1*w,.3-.1*w,1),Y(-.45+.3*w,1,0)),h.mesh.visible=!0,i.shotCam(L.add(Y(.004*Math.sin(_*9),.004*Math.sin(_*7.3),0)),Y(E.x*.35,E.y*.3,0),zt(44,34,y)),l.black.value=1-nt(0,.7,_),l.zoom.value=.02+.14*gn(Jt((_-2.4)/1.3)),l.wob.value=.25,l.vig.value=1.1}),e.U.uFlashCol.value.set(0,0,0),s.group.visible=!0,h.mesh.visible=!1,l.white.value=1,r.play("hook",{g:1.3,wet:.3,rate:.86}),r.play("crack",{g:.7,delay:.01}),t.vib([60,30,90]),i.still(),i.filmFist=i.hisF[1],i.rot.k=80;let g=Y(...s.Z.cheekL);i.hit(0,1,"hook","cheekL",1,!1),i.con.T=.058;let v=0,x=0;await t.run(3,(_,y,f)=>{let w=_<1.9?.055+.05*nt(1.2,1.9,_):zt(.1,.5,nt(1.9,3,_)),L=f*w;if(t.world(L),l.white.value=Math.max(0,1-_*7),l.zoom.value=0,l.wob.value=0,!v&&_>.35){v=1;let A=g.clone().applyMatrix4(s.head);e.drops.burst(A,Y(-.7,.3,.5),46,1.7,1,.5,.0011,1.6),e.drops.burst(Y(-.01,-.06,.12).applyMatrix4(s.head),Y(-1,.25,.55),t.set.gore?46:0,1.7,0,.42,.0012,1.6),i.wound("cheekL",.8,"hook",1,10,0)}i.puppet(L,{},{pain:.55,slack:.5,lid:.35+.4*nt(0,.5,y),k:60},[-.3,.1]);let E=zt(.62,.34,nt(0,3,_));i.shotCam(Y(Math.sin(E)*.4,-.02+.01*y,Math.cos(E)*.4),Y(-.012-.03*y,-.028,.035),zt(32,27,y),-.06*y),i.cam.shake=Math.max(0,.5-_)*.9,this.quake(f),r.muffle(.6*(1-nt(1.6,3,_)),.1)}),i.hideFists(),i.filmFist=null,i.rot.k=105,r.play("ring",{g:.9,wet:0});let p=0,m=Ft("wake1"),T=Ft("wake2"),R=null,b=0;await t.run(5,(_,y,f)=>{let w=f*zt(.45,1,nt(0,1.2,_));t.world(w);let L=1-nt(3.9,5,_)*.3,E={slack:1,jaw:.35+.12*Math.sin(_*2.2),lid:.24+.13*Math.sin(_*2.9)+.06*Math.sin(_*7.1),pupil:.0036,k:7};if(i.puppet(w,{x:.03*Math.sin(_*1.9),y:-.012+.01*Math.sin(_*2.7),z:.012*Math.sin(_*1.3),yaw:-.16*Math.cos(_*1.15)*L,pitch:.1+.1*Math.sin(_*1.7+1),roll:.24*Math.sin(_*1.45+.5)*L},E,[.2*Math.sin(_*1.1),.3+.06*Math.sin(_*2.1)]),b-=w,b<0){b=.11;let P=Y(.004,-.07,.108).applyMatrix4(s.head);e.drops.add(P,Y(0,-.05,.05),.0011,1,1.1,2.4),t.set.gore&&Math.random()<.5&&e.drops.add(P,Y(.02,-.05,.06),.0013,0,1.1,2)}let A=1-nt(0,4.6,_);if(i.shotCam(Y(.03+.05*Math.sin(_*.8),-.01,zt(.5,.43,y)),Y(0,-.012,.02),34,.16*Math.sin(_*2.3)*A),i.cam.shake=Math.max(i.cam.shake,.16*A+(_<.3?.5:0)),this.quake(f),l.soft.value=Jt(.62-.5*nt(.3,2.2,_)+.28*Math.sin(_*2.3)*nt(.5,1.5,_))*(1-nt(3.6,4.6,_)*.4),l.dbl.value=.4*(.5+.5*Math.sin(_*2.1-.4))*(1-nt(3.6,4.6,_))+.06,l.wob.value=.8*A,l.ab.value=.02*A,l.desat.value=.25,!p&&_>1.15&&(p=1,R=a.big(m),R&&(R.style.opacity=0),r.play("heart",{g:1.2,wet:0})),p===1&&_>2.55&&(p=2,R=a.big(T),r.play("boom",{g:.55,wet:.1}),i.cam.shake=1,t.vib(60)),R){let P=p===1?(_-1.15)/1.3:(_-2.55)/1.7;R.style.opacity=p===1?.75*nt(0,.3,P)*(1-nt(.75,1,P)):1-nt(.62,1,P);let I=p===1?4:13*Math.max(0,1-P*2.2);R.style.transform=`translate(${(Math.random()-.5)*I}px,${(Math.random()-.5)*I}px) scale(${p===1?.62+.03*P:1.28-.16*uu(Jt(P*3))})`}l.lid.value=nt(4.55,4.95,_)}),a.big(""),i.still(),l.black.value=1}blink0(){this.G.view.blinkT=1,this.G.view.blink=0}quake(t){this.G.view.shake(t,this.G.S.cam.quaternion)}async meet(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,c=s.fx,h=i.foe;if(this.clean(),c.black.value=1,l.sub(""),s.arenaOn(!0),await i.setFace(h.id),r.use("foe"),r.reset(h),r.still(),r.placeHead(0,r.pose),i.mark(h),a.loop("hum",.1),a.loop("room",.5),a.loop("murmur",.2),a.loop("drone",.34,1),a.loop("pulse",0,1),!e){let v=l.big(Ft("n"+t));v&&(v.style.opacity=0),await i.run(1.7,(x,p)=>{c.black.value=1,v&&(v.style.opacity=nt(0,.25,p)*(1-nt(.8,1,p)))}),l.big("")}s.lampK(0),a.play("lamp",{g:1,wet:.5});let d=i.newFight();d.hold=9;let u=0,g=0;return await i.run(e?6:4.6,(v,x,p)=>{i.world(p),i.tilt(p);let m=e?1.5:.3;s.lampK(v<.1?v*8:v<.22?.15:v<.3?.8:v<.42?.3:nt(.42,.6,v)),c.black.value=e?0:1-nt(0,.1,v),c.lid.value=e?Jt(1-.55*nt(.1,.5,v)+.4*nt(.55,.8,v)-.95*nt(.9,1.5,v)):0;let T=e?1-nt(.9,3.4,v):0,R=1-nt(m+.2,m+1.6,v);!g&&v>m*.7&&(g=1,a.play("creak",{g:1,wet:.5})),d.step(p*.001),d.ev.length=0,r.frame(p,p,d),s.cam.quaternion.multiply(new Re().setFromEuler(new Fe(-.98*R,0,.1*R*Math.sin(v*2)))),c.dbl.value=T*.9,c.wob.value=T*.8,c.soft.value=T*(.85+.15*Math.sin(v*4));for(let b=0;b<2;b++)r.myF[b].mesh.visible=v>m+1;!u&&v>m+1.75&&(u=1,l.sub(Ft(h.id))),u&&(o.w.jaw=Math.max(o.w.jaw,.28*Math.abs(Math.sin(v*11))*(1-nt(m+2.6,m+3,v))))}),l.sub(""),s.lampK(1),c.lid.value=0,c.black.value=0,c.soft.value=0,d}async win(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,c=s.fx,h=i.save.foe,d=s.cam.position.clone(),u=e.hand||1,g=e.kind==="upper"?.95*u:.75*u;l.tog("hud",0),a.loop("pulse",0,1),a.muffle(.4,.05);let v=0,x=0;r.con&&(r.con.T*=.9);let p=r.myF[u>0?1:0];r.filmFist=p;let m={...r.pose},T=-u;if(await i.run(5.4,(R,b,_)=>{let y=R<1.7?.07:zt(.12,.72,nt(1.7,2.8,R)),f=_*y;i.world(f),x+=f;let w=nt(0,1.1,R),L=zt(0,g,w),E=zt(.7,.42,w);r.myF[u>0?0:1].mesh.visible=!1;for(let k of r.hisF)k.mesh.visible=!1;let A=Math.max(0,x-.26);!v&&A>.02&&(v=1,a.play("creak",{g:1,wet:.5}),a.play("roar",{g:1,wet:.4}),s.crowd.material.uniforms.uExc.value=1.6);let P={slack:nt(.02,.2,x),pain:1-nt(.1,.3,x),lid:.55+.3*nt(.1,.4,x),jaw:.3,k:24};r.puppet(f,{x:m.x+T*(.1*A+.3*A*A),y:m.y-1.9*A*A,z:m.z-.08*A,yaw:m.yaw,pitch:m.pitch+.5*A,roll:m.roll-T*1.1*A-T*1.2*A*A},P,[0,.35]),v&&r.bodyRoll?.();let I=Y(Math.sin(L)*E,.012*(1-w),Math.cos(L)*E).lerp(d,1-w),F=Y(0,-.02,.02).applyMatrix4(o.head);r.shotCam(I,Y(0,-.02,.02).lerp(F,.3+.6*nt(0,.3,A)),zt(40,33,w),.1*w*u),this.quake(_),c.white.value=Math.max(0,c.white.value-_*6),c.desat.value=.25,c.dbl.value*=.9,c.wob.value*=.9,c.zoom.value*=.9,c.soft.value*=.9,c.eyL.value*=.9,c.eyR.value*=.9,c.blur.value*=.8,c.black.value=nt(4.4,5.3,R),a.muffle(.4*(1-nt(1.5,2.6,R)),.1)}),r.filmFist=null,s.crowd.material.uniforms.uExc.value=0,a.loop("murmur",.1),c.black.value=1,h<4){let R=l.big(Ft("w"+h),!0);R&&(R.style.opacity=0),await i.run(3.2,(b,_)=>{c.black.value=1,R&&(R.style.opacity=nt(0,.2,_)*(1-nt(.85,1,_)))}),l.big("")}}async lose(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,c=s.fx,h=++i.save.downs;i.store(),l.tog("hud",0),l.cue(""),a.loop("pulse",0,1);let d={...i.view.slots.foe.d};c.white.value=1,a.muffle(.7,.02),await i.run(.12,()=>{c.white.value=1}),this.clean(),c.white.value=1,await i.setFace("me"),r.use("me"),r.hideFists(),r.still();let u=-(e.hand||1),g=e.kind==="fall",v=e.kind;v==="smash"&&(v="hook"),g&&(v="hook");let x=v==="upper"?"lip":v==="hook"?u>0?"cheekL":"cheekR":"nose";r.filmFist=r.hisF[u>0?1:0],g?r.filmFist=null:(r.hit(0,u,v,x,1,!1),r.con.T=.06);let p=0,m=0;a.play(v==="upper"?"upper":"hook",{g:1.1,rate:.72,wet:.5}),c.letter.value=.085,await i.run(4.6,(f,w,L)=>{let E=L*(f<2.1?.05+.03*nt(1,2,f):zt(.1,.75,nt(2.1,3.1,f)));if(i.world(E),m+=E,c.white.value=Math.max(0,1-f*5),c.desat.value=.55,!p&&f>.4){p=1;let F=Y(...o.Z[x]).applyMatrix4(o.head);s.drops.burst(F,Y(-u*.8,.3,.5),44,1.8,1,.5,.0011,1.5),i.set.gore&&s.drops.burst(Y(0,-.05,.11).applyMatrix4(o.head),Y(-u,.3,.5),56,1.7,0,.5,.0013,1.5),r.wound(x,1,v,u,12,0)}let A=Math.max(0,m-.22);r.puppet(E,{x:-u*(.08*A+.25*A*A),y:-2*A*A,z:-.1*A,yaw:0,pitch:-.35*A,roll:u*(1*A+1.3*A*A)},{pain:.7*(1-nt(.1,.25,m)),slack:nt(.03,.2,m),lid:.4+.55*nt(.1,.35,m),k:30},[0,.4]);let P=u*zt(zt(.34,.24,nt(0,1.8,f)),.55,nt(2.2,4,f)),I=Y(0,-.02,.02).applyMatrix4(o.head);r.shotCam(Y(Math.sin(P)*.42,-.02,Math.cos(P)*.42),Y(-u*.01,-.025,.03).lerp(I,.8*nt(.05,.4,A)),32,u*.05),c.black.value=nt(3.7,4.5,f),r.cam.shake=Math.max(r.cam.shake,f<.1?.5:0),this.quake(L)}),r.filmFist=null,r.hideFists(),c.letter.value=0,a.play("boom",{g:.5}),a.muffle(.75,.1),a.loop("murmur",.04),await this.black(1),r.still(),this.clean();let T=0,R=0,b={x:0,y:-.02,z:0,yaw:.1,pitch:.42,roll:.3};a.play("step",{g:.7,wet:.6}),await i.run(4.2,(f,w,L)=>{let E=f-.85,A=L*(E<0?1:E<1.2?.2:zt(.2,1,nt(1.2,1.7,E)));if(i.world(A),c.black.value=1-nt(0,.35,f)+nt(3.7,4.2,f),c.desat.value=.3,E>-.05&&T<26){for(let I=0;I<1+L*400&&T<26;I++,T++){let F=Y(.1+.02*Math.random(),.1+.06*Math.random(),.34),H=Y((Math.random()-.5)*.13,(Math.random()-.4)*.16,.08).sub(F).multiplyScalar(4.6+2*Math.random());for(let O=0;O<17;O++)s.drops.add(F.clone().add(Y((Math.random()-.5)*.05,(Math.random()-.5)*.05,(Math.random()-.5)*.08)),H.clone().multiplyScalar(.8+.4*Math.random()),8e-4+.0036*Math.random()**4,1,.5+.5*Math.random(),1.1)}T>=26&&(a.play("splash",{g:1.3,wet:.3}),i.vib(40))}if(E>.22&&!R){R=1,r.w.wet(1),o.u.uWetH.value=1,o.u.uWet.value=1,r.rot.v.add(Y(-7,2.4,1.5)),r.tis.wake([0,-.02,.1]);for(let I=0;I<120;I++){let F=Y((Math.random()-.5)*.15,-.09+.2*Math.random(),.1).applyMatrix4(o.head);s.drops.add(F,Y(F.x*9,1+Math.random()*1.2,.5+Math.random()),8e-4+.0024*Math.random()**3,1,.7+.5*Math.random(),1)}}if(R&&Math.random()<L*60){let I=Y((Math.random()-.5)*.07,-.105+.02*Math.random(),.09).applyMatrix4(o.head);s.drops.add(I,Y(0,-.1,0),.0018,1,.8,1.6)}let P=E>1.3?.22*Math.abs(Math.sin(f*9)):0;c.wet.value=E>.25?.22*Math.max(0,1-(E-.25)/2.6):0,r.puppet(A,b,{slack:.9-.3*nt(.3,.5,E),pain:.5*nt(.2,.35,E)*(1-nt(1.4,2.6,E)),lid:1-P,k:18},[0,.3]),r.shotCam(Y(-.1,-.02,.47),Y(.012,-.015,.02),zt(33,29,w),-.1),this.quake(L)}),c.black.value=1,r.still(),o.group.visible=!1,s.arenaOn(!1),s.ward.visible=!0,a.loop("room",.15),a.play("drag",{g:.8,wet:.4});let _=0,y=0;return await i.run(4.4,(f,w,L)=>{i.world(L);let E=f*1.75+.12*Math.sin(f*5);s.tubes.forEach((I,F)=>{let k=((F*2.2-E)%15.4+15.4)%15.4-6;I.position.set(.03,1.3,-k),I.rotation.set(Math.PI/2,0,0),I.material.uniforms.uK.value=F===3?Math.sin(f*47)>-.2?1:.1:1}),s.ceil.material.uniforms.uOff.value=-E;let A=Math.floor(E/2.2);A!==y&&(y=A,a.play("click",{g:.5,wet:.5})),_-=L,_<0&&(_=.52,a.play("step",{g:.5,wet:.5}));let P=s.cam;P.position.set(.02*Math.sin(f*6),0,0),P.quaternion.setFromEuler(new Fe(Math.PI/2-.3+.05*Math.sin(f*2.1),.1*Math.sin(f*1.3),.12*Math.sin(f*1.7),"YXZ")),P.fov=62,c.lid.value=Jt(.62+.34*Math.sin(f*2.3+.6)+.35*nt(3.4,4.2,f)),c.dbl.value=.9,c.wob.value=1,c.zoom.value=.05,c.desat.value=.35,c.wet.value=.55*(1-.5*w),c.soft.value=.45+.3*Math.sin(f*1.7),c.expo.value=1.15,c.black.value=1-nt(0,.4,f)+nt(3.9,4.4,f)}),s.ward.visible=!1,c.wet.value=0,c.soft.value=0,await this.doctor(h,"dr2",!0)}async doctor(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,c=s.fx,h=s.U;c.black.value=1,await i.setFace("doc"),r.use("foe");let d={...o.damage};for(let b in o.damage)o.damage[b]=0;let u=o.u.tD.value;o.u.tD.value=this.none??=new me(4,4).texture,this.clearNone(),o.group.visible=!0,r.still(),s.arenaOn(!1);let g=h.uKeyPos.value.clone();this.lampOff=!0,a.muffle(.35,.3),a.loop("hum",.2);let v=0,x=(b,_,y)=>{i.world(_),s.lampK(.42),h.uKeyPos.value.set(.16,1.05,-.5),h.uKeyDir.value.set(-.16,-1.05,.56).normalize();let f=.1*Math.sin(b*1.5),w=.02*Math.sin(b*2.3)-.015;s.pen.visible=y>0,s.pen.position.set(f,w,.4),s.pen.material.uniforms.uK.value=46*y;let L=Math.exp(-((f/.035)**2));c.white.value=.3*L*y,h.uFlashPos.value.set(f*.6,w-.02,.3),h.uFlashCol.value.set(1,.95,.84).multiplyScalar(.01*y+.0035),r.puppet(_,{x:.004*Math.sin(b*.9),y:.004*Math.sin(b*1.3),z:0,yaw:.05*Math.sin(b*.7),pitch:.1,roll:.07},{lid:.14,anger:.1,k:6},[-.02,-.02]),r.shotCam(Y(.012*Math.sin(b*.8),-.035,.64),Y(0,-.008,0),34,-.12+.02*Math.sin(b*.6)),c.vig.value=1.1},p=b=>{o.w.jaw=Math.max(o.w.jaw,.3*Math.abs(Math.sin(b*10.5))*Math.abs(Math.sin(b*3.1)))};a.play("click",{g:.8,wet:.2}),l.sub(Ft(t>1?"dr1":"dr0",{n:t})),await i.run(3.6,(b,_,y)=>{c.black.value=1-nt(0,.3,b),c.lid.value=Jt(1-.6*nt(.1,.6,b)+.5*nt(.7,.95,b)-.9*nt(1,1.6,b)),c.dbl.value=.9*(1-nt(1,3.4,b)),c.wob.value=.8*(1-nt(1,3.4,b)),c.soft.value=1-nt(1.2,3.5,b),c.desat.value=.2,x(b,y,1),p(b),v=b}),c.lid.value=0,c.dbl.value=0,c.wob.value=0,c.soft.value=0,a.muffle(0,.4),l.sub(Ft(e));let m=this.offer(),T=l.pick(m),R=null;for(T.then(b=>{R=b}),document.exitPointerLock?.(),i.noSkip=!0;!R;)await i.run(.25,(b,_,y)=>{v+=y,x(v,y,Math.max(0,1-(v-3.6)*2)),s.pen.visible=v<4.1});return i.noSkip=!1,l.sub(Ft("dr3")),a.play("click",{g:1}),await i.run(1.5,(b,_,y)=>{v+=y,x(v,y,0),b<.7&&p(b+.3),c.lid.value=nt(.7,1.3,b)}),l.sub(""),this.lampOff=!1,h.uKeyPos.value.copy(g),s.lampK(1),h.uFlashCol.value.set(0,0,0),s.pen.visible=!1,o.u.tD.value=u,Object.assign(o.damage,d),c.black.value=1,R}clearNone(){let t=this.G.S.r}offer(){let t=this.G.save.perks,e=this.G.save.got||(this.G.save.got={});return Object.keys(_o).map(s=>[s,Math.random()+(e[s]||0)*.35-(s==="sight"&&Math.max(...this.G.save.sw||[0])>.3?.6:0)]).sort((s,r)=>s[1]-r[1]).slice(0,3).map(s=>s[0])}async loot(){let t=this.G,e=t.S.fx,{ui:i,S:s,view:r}=t;this.clean(),r.hideFists(),t.head.group.visible=!1,s.arenaOn(!0),e.black.value=1,i.sub(Ft("loot"));let a=null;i.pick(this.offer()).then(c=>{a=c}),document.exitPointerLock?.(),t.noSkip=!0;let o=0;for(;!a;)await t.run(.25,(c,h,d)=>{o+=d,t.world(d),e.black.value=1-nt(0,1,o),r.shotCam(Y(.05*Math.sin(o*.5),-.35,.75),Y(0,-1.55,-.35),46,.03*Math.sin(o*.7))});return t.noSkip=!1,i.sub(""),await t.run(.5,(c,h)=>{e.black.value=h}),t.head.group.visible=!0,a}async ending(){let t=this.G,{S:e,view:i,head:s,au:r,ui:a}=t,l=e.fx;this.clean(),l.black.value=1,r.loop("drone",.2,1),r.loop("murmur",0);for(let u of["e1","e2","e3"]){let g=a.big(Ft(u),!0);u==="e3"&&r.play("hatch",{g:1,wet:.5}),await t.run(2.8,(v,x)=>{l.black.value=1,g&&(g.style.opacity=nt(0,.2,x)*(1-nt(.85,1,x)))})}a.big(""),await t.setFace("new"),i.use("foe"),i.reset(null),i.still(),i.hideFists(),e.arenaOn(!0),e.lampK(1),r.play("lamp",{g:1});let o=gu(s),c=i.myF[1],h=0;await t.run(5.6,(u,g,v)=>{t.world(v),l.black.value=1-nt(0,.5,u),h-=v,h<0&&(h=1,r.play("heart",{g:.8,wet:0}));let x=nt(1.2,5.2,u);c.set(Y(.14,-.1,zt(.95,.42,x)).add(o),Y(-.12,.06,-1),Y(.5,1,0)),c.mesh.visible=!0,s.group.visible=!1,this.rcam.position.copy(o),this.rcam.lookAt(o.x,o.y,o.z+1),e.snap(this.rcam,this.rt),s.group.visible=!0,c.mesh.visible=!1,this.refl(.6);let p=zt(.1,.3,nt(.3,5,u)),m=zt(7,27,nt(.2,4.6,u));i.shotCam(o.clone().add(Y(.02*g,.004,p)),Y(zt(o.x,0,nt(2.4,5.4,u)),zt(o.y,-.005,nt(2.4,5.4,u)),.06),m),e.cam.fov=m,s.w.wide=1,i.puppet(v,{},{fear:1,lid:0,wide:1,jaw:.12,pupil:.0032,k:9},[.03*Math.sin(u*5),.02*Math.sin(u*4)])}),this.refl(0),a.sub(Ft("e4"));let d=0;c.mesh.visible=!0,i.cam.p.set(0,.012,.7),await t.run(4.4,(u,g,v)=>{t.world(v),s.w.wide=1;let x=Jt((u-3.6)/.3);!d&&u>3.45&&(d=1,a.sub(""),r.play("whooshBig",{g:1.1})),i.puppet(v,{x:.01*Math.sin(u*2),y:0,z:-.02,yaw:0,pitch:.04,roll:.02*Math.sin(u*1.4)},{fear:1,jaw:.15+.05*Math.sin(u*6),pupil:.0032,k:9}),i.shotCam(Y(0,.012+.004*Math.sin(u*1.7),.7),Y(0,-.02,0),40);let p=nt(2.6,3.5,u);for(let m of[0,1]){let T=m?1:-1,R=Y(T*.16,-.07+.004*Math.sin(u*5+m),.31),b=Y(T*.35,-1,.1),_=Y(T*.55,.62,.55);m&&(R.add(Y(.02*p,.01*p,.05*p)),R.lerp(Y(0,-.022,.128),gn(x)),_.lerp(Y(.2,1,0),x)),i.myF[m].set(R,rr(i.shoulder(T,m?.13*x:0),R,b),_),i.myF[m].mesh.visible=!0}l.white.value=0,l.black.value=u>3.9?1:0,u>3.9&&d===1&&(d=2,r.play("hook",{g:1.4,wet:.5,rate:.84}),r.play("crack",{g:.7}),t.vib(90))}),a.sub(""),i.hideFists(),await this.black(1.4)}};var zn=n=>document.querySelector(n),Mo=class{constructor(t){this.on=t,this.e=Object.fromEntries(["stage","c","pads","padL","padR","hud","pause","cue","combo","big","sub","tip","skip","pick","menu","load"].map(e=>[e,zn("#"+e)])),this.h={me:zn("#hud .me"),hp:zn("#hud .me .hp b"),hpu:zn("#hud .me .hp u"),st:zn("#hud .me .st b"),op:zn("#hud .op .hp b"),opu:zn("#hud .op .hp u")},this.e.pause.onclick=e=>{e.stopPropagation(),t.pause()},this.lag=[1,1],this.seen={}}load(t){this.e.load.querySelector("p").textContent=Ft("load"),this.e.load.querySelector("b").style.width=(t*100|0)+"%"}loaded(){this.e.load.classList.add("off")}fail(){this.e.load.classList.remove("off"),this.e.load.querySelector("p").textContent=Ft("fail"),this.e.load.querySelector("i").style.display="none"}tog(t,e){this.e[t].classList.toggle("on",!!e)}sub(t){t&&(this.e.sub.textContent=t),this.tog("sub",!!t)}tip(t){t&&(this.e.tip.textContent=t),this.tog("tip",!!t)}big(t,e){let i=this.e.big;if(!t)return i.replaceChildren(),null;let s=document.createElement("span");return s.textContent=t,e&&(s.className="s"),i.replaceChildren(s),s.classList.add("on"),s}hud(t,e){let i=t.me,s=t.op,r=Math.max(0,i.hp/100),a=s.hp/s.max;this.lag[0]+=(r-this.lag[0])*Math.min(1,e*2.2),this.lag[1]+=(a-this.lag[1])*Math.min(1,e*2.2);let l=(o,c)=>{c=Math.max(0,Math.min(1,c));let h=c.toFixed(3);o._v!==h&&(o._v=h,o.style.transform=`scaleX(${h})`)};l(this.h.hp,r),l(this.h.hpu,this.lag[0]),l(this.h.st,i.st/100),l(this.h.op,a),l(this.h.opu,this.lag[1]),this.h.me.classList.toggle("low",r<.32)}cue(t,e){let i=t?t+e:"";if(this.cueK===i)return;if(this.cueK=i,!t){this.e.cue.replaceChildren();return}let s=document.createElement("div");s.className=e,s.textContent=t,this.e.cue.replaceChildren(s)}combo(t){t>2&&(this.e.combo.textContent=t,this.tog("combo",1),clearTimeout(this.ct),this.ct=setTimeout(()=>this.tog("combo",0),700))}pick(t,e){return new Promise(i=>{this.e.pick.replaceChildren(...t.map(r=>{let a=document.createElement("button"),l=document.createElement("b"),o=document.createElement("small");return l.textContent=Ft("pk_"+r),o.textContent=Ft("pd_"+r),a.append(l,o),a.dataset.k=r,a.onclick=c=>{c.stopPropagation(),this.tog("pick",0),this.on.click(),i(r)},a})),this.tog("pick",1)})}el(t,e,i){let s=document.createElement(t);return e&&(s.className=e),i!=null&&(s.textContent=i),s}btn(t,e,i){let s=this.el("button",i,Ft(t));return s.onclick=r=>{r.stopPropagation(),this.on.click(),e()},s}title(t){this.sheet="title";let e=this.el("div","t"),i=this.el("div","row");e.append(this.el("h1","",Ft("title")),this.el("div","log"),this.el("p","tag",Ft("tag"))),t.foe>0||t.downs>0?e.append(this.btn("cont",()=>this.on.start(!0)),this.btn("fresh",()=>this.on.start(!1),"m")):e.append(this.btn("start",()=>this.on.start(!1))),i.append(this.btn("how",()=>this.how(),"m"),this.btn("opts",()=>this.options(),"m"),this.btn("cred",()=>this.credits(),"m")),e.append(i),this.e.menu.replaceChildren(e),this.tog("menu",1),this.ret=()=>this.title(t)}pause(t){this.sheet="pause";let e=this.el("div","p"),i=this.el("div","acts");e.append(this.el("h2","",Ft("paused")),...this.opts()),i.append(this.btn("resume",()=>this.on.resume()),this.btn("how",()=>this.how()),this.btn("quit",()=>this.on.quit())),e.append(i),this.e.menu.replaceChildren(e),this.tog("menu",1),this.ret=()=>this.pause()}close(){this.sheet=null,this.tog("menu",0)}page(t,...e){let i=this.el("div","p"),s=this.el("div","acts");s.append(this.btn("back",()=>this.ret())),i.append(this.el("h2","",Ft(t)),...e,s),this.e.menu.replaceChildren(i)}options(){this.sheet="opts",this.page("opts",...this.opts())}opts(){let t=this.on.set,e=(l,...o)=>{let c=this.el("div","o"),h=this.el("span","v");return h.append(...o),c.append(this.el("span","",Ft(l)),h),c},i=(l,o)=>o.map(([c,h])=>{let d=this.el("button",t[l]===c?"on":"",h);return d.onclick=u=>{u.stopPropagation(),t[l]=c,this.on.click(),this.on.changed(l);for(let g of d.parentNode.children)g.classList.toggle("on",g===d)},d}),s=[[!0,Ft("on")],[!1,Ft("off")]],r=(l,o,c,h)=>{let d=document.createElement("input");return d.type="range",d.min=o,d.max=c,d.step=h,d.value=t[l],d.oninput=()=>{t[l]=+d.value,this.on.changed(l)},d},a=[e("o_q",...i("q",[[null,`${Ft("o_auto")} (${Ft("now")} ${Ft("o_q"+this.on.tier())})`],...[0,1,2,3,4].map(l=>[l,Ft("o_q"+l)])])),e("o_now",this.speed()),e("o_vol",r("vol",0,1,.05)),e("o_mus",r("mus",0,1,.05)),e("o_gore",...i("gore",s)),e("o_shake",...i("shake",s))];return this.on.touch()&&(a.splice(1,0,this.on.tiltOk()?e("o_tilt",...i("tilt",s),this.btn("o_cen",()=>this.on.center())):e("o_tilt",this.el("small","spd",Ft("o_notilt"))),e("o_sens",r("sens",.5,1.8,.1))),a.push(e("o_vib",...i("vib",s)))),a.push(e("o_lang",...i("lang",Object.entries(pu)))),a}speed(){let t=this.el("small","spd"),e=()=>{if(!t.isConnected&&t._on)return clearInterval(i);t._on=t.isConnected,t.textContent=this.on.speed()},i=setInterval(e,500);return e(),t}how(){let t=this.on.touch(),e=document.createElement("table"),i=this.el("tr");i.append(this.el("th"),this.el("th","",Ft(t?"h_mb":"h_pc")),this.el("th","",Ft(t?"h_pc":"h_mb"))),e.append(i);for(let s of["hand","jab","hook","up","guard","weave","step"]){let r=this.el("tr");r.append(this.el("td","",Ft("h_"+s)),this.el("td","",Ft((t?"m_":"c_")+s)),this.el("td","",Ft((t?"c_":"m_")+s))),e.append(r)}this.sheet="how",this.page("how",e,this.el("p","",Ft("h_note")))}async credits(){this.sheet="cred";let t=this.el("p"),e=this.el("pre","","");this.page("cred",t,e),t.textContent="nobody \u2014 realistic procedural head, skin, eyes, hair and flesh physics. \xA9 2026 Ediz Ege Mercan (MIT)",e.textContent=await fetch("assets/LICENSES.txt").then(i=>i.text()).catch(()=>"")}end(t){this.sheet="end";let e=this.el("div","end"),i=document.createElement("dl"),s=Math.floor(t.time/60),r=Math.floor(t.time%60);for(let[a,l]of[["st_t",`${s}:${String(r).padStart(2,"0")}`],["st_d",t.downs],["st_s",t.slips],["st_c",t.best]])i.append(this.el("dt","",Ft(a)),this.el("dd","",l));e.append(this.el("h1","",Ft("title")),i,this.btn("again",()=>this.on.quit())),this.e.menu.replaceChildren(e),this.tog("menu",1)}};var yu="one-plank",ic=Symbol("quit"),vu=(n,t)=>{try{return{...t,...JSON.parse(localStorage.getItem(yu+n)||"{}")}}catch{return{...t}}},xu=(n,t)=>{try{localStorage.setItem(yu+n,JSON.stringify(t))}catch{}},nc=()=>({foe:0,downs:0,perks:Zl(),got:{},time:0,slips:0,best:0,dealt:0,eye:{L:0,R:0},sw:[0,0],cues:0}),_u=su,sc={set:vu(".set",{q:null,tilt:!0,sens:1,gore:!0,shake:!0,vib:!0,vol:.9,mus:.7,lang:null}),save:{...nc(),...vu(".save",{})},mode:"load",cur:null,wt:0,tex:{},faces:{},store(){xu(".save",this.save)},vib(n){if(this.set.vib&&navigator.vibrate)try{navigator.vibrate(n)}catch{}},run(n,t){return new Promise((e,i)=>{if(this.quitting)return i(ic);if(this.skipping&&!this.noSkip)return e();this.cur={sec:n,f:t,x:0,res:e,rej:i}})},world(n){this.wt+=n,this.S.drops.step(n)},tilt(n){this.input.poll(n)},async boot(){ec(this.set.lang||=mu());let n=this.ui=new Mo({set:this.set,start:A=>this.start(A),pause:()=>this.pause(),resume:()=>this.resume(),quit:()=>this.quit(),click:()=>this.au.play("click",{g:.5}),changed:A=>this.changed(A),tier:()=>this.auto.i,speed:()=>{let A=this.auto,P=/ANGLE \([^,]*, ([^,(]*)/.exec(A.gpu||"");return`${Ft("o_fps",{n:A.now?Math.round(1e3/A.now):"\u2013"})} \xB7 ${this.S.rw}\xD7${this.S.rh} \xB7 ${(P?P[1]:A.gpu||"").trim().slice(0,40)} \xB7 ${A.late.toFixed(1)}`},touch:()=>this.input.touch,center:()=>this.input.center(),tiltOk:()=>this.input.tilt.has||!/unavailable|denied/.test(this.input.permS||"")});document.title=Ft("title"),n.load(.02);let t;try{if(t=this.S=new co(n.e.c,{mesh:"hi",hair:.4,shadow:1024,msaa:2,bloom:4,debug:!1}),!t.gl||!(t.gl instanceof WebGL2RenderingContext))throw 0}catch(A){console.error(A),n.fail();return}n.e.c.addEventListener("webglcontextlost",A=>{A.preventDefault(),this.lost=!0}),n.e.c.addEventListener("webglcontextrestored",()=>location.reload()),this.auto=new go((A,P,I)=>this.quality(A,P,I),this.set.q),this.auto.guess(t.gl),this.auto.watch(t.gl),this.au=new xo,this.au.vol=this.set.vol,this.au.mus=this.set.mus,this.input=new po(n.e.stage,{punch:(A,P)=>{this.F&&this.mode==="fight"&&this.F.punch(A,P)},guard:A=>{this.F&&(this.F.me.guard=A)},pause:A=>{this.mode==="fight"?this.pause():this.mode==="pause"&&!A&&this.resume()},press:(A,P)=>n.e[A<0?"padL":"padR"].classList.toggle("on",P)},this.set),this.input.frame(),this.fit(),addEventListener("resize",()=>this.fit()),addEventListener("orientationchange",()=>setTimeout(()=>this.fit(),250)),document.addEventListener("visibilitychange",()=>{document.hidden?(this.au.sleep(),this.mode==="fight"&&this.pause()):this.au.wake()});let e=0,i=13,s=A=>A.then(P=>(n.load(.05+.7*++e/i),P)),r=A=>s(Hl("assets/"+A)),[a,l,o,c,h,d,u,g,v,x,p]=await Promise.all([r("head.bin"),r("tissue.bin"),s(Wl("assets/tissue.wasm")),r("fist.bin"),r("morph.bin"),s(this.img("fist_a",{srgb:1})),s(this.img("fist_n")),s(this.img("fist_m")),s(this.img("iris_g",{srgb:1,wrap:1})),s(this.img("iris_b",{srgb:1,wrap:1})),s(this.img("veins",{wrap:1})),document.fonts?.load("900 40px P","\uC678\uB098\uBB34\uB2E4\uB9AC").catch(()=>{})]);this.iris={g:v,b:x},this.vein=p;let m=this.tis=await iu(o,l),T=a.meta.scale/32767,R=new Float32Array(3*a.cagehi.length);for(let A=0;A<a.cagehi.length;A++)for(let P=0;P<3;P++)R[3*A+P]=a.p58[3*a.cagehi[A]+P]*T;m.cage58=R;let b=this.head=new oo(a,h,m,t.U,t.q);t.scene.add(b.group),t.casters.push({mesh:b.skin,depth:b.mDepth});let _=lu(c),y=[0,1,2,3].map(A=>{let P=new lo(_,{a:d,n:u,m:g},t.U,!!(A%2));return P.mesh.visible=!1,t.scene.add(P.mesh),t.casters.push({mesh:P.mesh,depth:P.mDepth}),P}),f=this.view=new fo(t,b,m,y,a,this.au);f.gore=this.set.gore,f.shakeK=this.set.shake?1:0,this.film=new yo(this),this.api={stop:(A,P,I=.024)=>{this.st={d:I,t:A,s:P}},slow:(A,P)=>{this.sl={t:A,d:A,s:P}},vib:A=>this.vib(A)},this.quality(vn[this.auto.i],1);let w=this.save.foe<5?kn[this.save.foe].id:"e";this.titleFace=w,await this.setFace(w),n.load(.85),await this.bench(),n.load(.92),this.au.build(A=>n.load(.92+.08*A)).then(()=>{this.auReady=!0}),this.face("me").catch(()=>{}),addEventListener("pointerdown",A=>this.tap(A),!0),addEventListener("keydown",A=>{/Space|Enter|Escape/.test(A.code)&&this.tap(A)}),this.title(),n.loaded();let L=performance.now(),E=A=>{requestAnimationFrame(E);let P=A-L;if(L=A,!(this.lost||this.mode==="pause"||this.manual||document.hidden))try{this.frame(Math.min(.05,Math.max(.001,P/1e3)),P)}catch(I){this.err||(this.err=I,console.error(I))}};requestAnimationFrame(E)},async img(n,t={}){let e=await createImageBitmap(await(await fetch(`assets/tex/${n}.webp`)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=new We(e);return i.flipY=!1,i.generateMipmaps=!0,i.minFilter=Zi,i.anisotropy=4,t.srgb&&(i.colorSpace=Ze),t.red&&(i.format=Un),t.wrap&&(i.wrapS=is),i.needsUpdate=!0,i},face(n){let t=_u[n],e=vn[this.auto.i].tex,i=n+"_"+e;return this.faces[i]??=Promise.all([this.img(`a${t.tex}_${e}`,{srgb:1}),this.img(`n${t.tex}_${e}`,{red:1}),this.img(`m${t.tex}_1024`),Hl(`assets/hair/h${t.geo}.bin`).catch(()=>null)]).then(([s,r,a,l])=>({maps:{a:s,n:r,m:a},strands:l})).catch(s=>{throw delete this.faces[i],s})},async setFace(n){if(this.faceId===n){this.tis.jaw(0,0);return}this.wantFace=n;let t=_u[n],e;try{if(e=await this.face(n),this.wantFace!==n)return}catch(a){console.warn("face",n,a.message);return}this.faceId=n,Object.assign(t,e,{irisT:this.iris[t.iris||"g"],vein:this.vein});let i=this.head.setFace(t);this.tis.shape(i.cage,i.l1),this.view.jaw?.zero(),this.head.update(this.tis);let s=Math.min(4,this.save.foe),r=new Set(["me",n,kn[s].id,kn[Math.min(4,s+1)].id]);for(let a of Object.keys(this.faces)){let l=a.split("_")[0];if(!r.has(l)){let o=this.faces[a];delete this.faces[a],o.then(c=>{c.maps.a.dispose(),c.maps.n.dispose(),c.maps.m.dispose()}).catch(()=>{})}}},mark(n){let t=this.view.w,e=this.head.damage,i=(s,r,a)=>t.uvAt([s,r,a]);if(this.save.dealt>0){for(let s in e)e[s]=Math.max(e[s],.3*Math.random()*this.save.dealt/n.hp*2);t.blow(t&&this.view.w.uvZ.cheekL,.35),t.blow(this.view.w.uvZ.eyeR,.3)}n.id==="a"&&t.stamp(t.add,i(-.045,-.01,.085),.035,.028,[.22,0,0,0]),n.id==="b"&&(t.stamp(t.max,i(.034,.036,.093),.02,.005,[0,.62,0,0],1,-.3),t.stamp(t.add,i(.034,.03,.093),.034,.02,[.16,0,.1,0])),n.id==="c"&&(e.eyeR=Math.max(e.eyeR,.22),t.stamp(t.add,i(-.034,.004,.088),.04,.026,[.34,0,.1,0]),t.stamp(t.max,i(-.012,-.06,.103),.012,.005,[0,.6,0,0],1,1.4)),n.id==="d"&&t.stamp(t.max,i(-.04,-.03,.084),.026,.0042,[0,.4,0,0],1,1.1),n.id==="e"&&(t.stamp(t.max,i(.03,.04,.096),.03,.0052,[0,.45,0,0],1,1.35),t.stamp(t.max,i(.036,-.018,.092),.034,.0056,[0,.46,0,0],1,1.25),t.stamp(t.max,i(-.02,-.062,.102),.018,.0044,[0,.42,0,0],1,1.7),e.eyeR=Math.max(e.eyeR,.1))},newFight(){let n=this.save,t=this.foe;return this.F=new uo(t,n.perks,(Date.now()&16777215)+n.downs*7,{opHp:t.hp-Math.min(.45*t.hp,n.dealt),eye:{L:n.eye.L*.6,R:n.eye.R*.6},swL:n.sw[0],swR:n.sw[1]})},fit(){let n=this.ui.e.stage,t=innerHeight>innerWidth&&(this.input.touch||matchMedia("(pointer: coarse)").matches);this.input.rot=t,n.classList.toggle("rot",t);let e=t?innerHeight:innerWidth,i=t?innerWidth:innerHeight;this.W=e,this.H=i,this.qt?this.quality(this.qt,this.qs,!0):this.S.size(e,i,1)},quality(n,t,e){let i=this.S;this.qt=n,this.qs=t;let s=[52e5,32e5,17e5,1e6,5e5][4-n.name],r=Math.min(devicePixelRatio||1,n.pr,Math.sqrt(s/(this.W*this.H)));i.q={...i.q,msaa:n.msaa,bloom:n.bloom,shadow:n.shadow,lite:n.name<3},i.U.uLite.value=n.name<2?1:0,i.setShadow(n.shadow),i.scale=t,i.size(this.W,this.H,Math.max(.4,r)),this.head&&(this.head.setMesh(n.mesh),this.head.hairLOD(n.hair)),this.tis.sub=n.sub,this.tis.radius=n.R},async bench(){let n=this.S,t=this.view,e=n.gl,i=new Uint8Array(4);t.still(),t.hideFists(),t.shotCam(Y(0,0,.5),Y(0,0,0),40),this.head.update(this.tis);let s=()=>{n.render(1/60),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};n.lamp(0),s(),await new Promise(o=>setTimeout(o,0)),s();let r=[];for(let o=0;o<5;o++){let c=performance.now();if(s(),r.push(performance.now()-c),r.reduce((h,d)=>h+d)>700)break}r.sort((o,c)=>o-c);let a=r[r.length>>1],l=this.auto;a*=.5,l.settle(a),this.quality(vn[this.auto.i],this.auto.scale),s()},changed(n){let t=this.set;xu(".set",t),n==="q"&&this.auto.set(t.q),n==="lang"&&(ec(t.lang),document.title=Ft("title"),this.ui.sheet==="pause"?this.ui.pause():this.ui.options()),(n==="vol"||n==="mus")&&(this.au.vol=t.vol,this.au.mus=t.mus,this.au.level()),n==="gore"&&(this.view.gore=t.gore),n==="shake"&&(this.view.shakeK=t.shake?1:0),n==="tilt"&&t.tilt&&this.input.askTilt()},title(){this.mode="title",this.input.enabled=!1,this.F=null;let n=this.view;this.film.clean(),this.film.refl(0),this.film.lampOff=!1,this.S.ward.visible=!1,this.S.arenaOn(!0),this.head.group.visible=!0,this.S.lampK(1),n.use("foe"),n.reset(null),n.still(),n.hideFists();for(let e of["hud","pads","pause","pick","skip","tip","sub"])this.ui.tog(e,0);this.ui.big(""),this.ui.cue(""),this.ui.title(this.save),this.tt=0;let t=this.save.foe<5?kn[this.save.foe].id:"e";this.setFace(t).then(()=>{this.titleReady=!0});for(let e of["pulse","murmur"])this.au.loop(e,0,e==="pulse");this.au.c&&(this.au.loop("room",.4),this.au.loop("drone",.3,1),this.au.muffle(0))},async start(n){if(this.busy)return;this.busy=!0,this.quitting=!1,this.skipping=!1,this.noSkip=!1;let t=this.au;if(await t.init(),t.wake(),t.level?.(),this.input.touch){this.set.tilt&&await Promise.race([this.input.askTilt(),new Promise(i=>setTimeout(i,9e3))]);let e=document.documentElement;try{await(e.requestFullscreen?.({navigationUI:"hide"})??0),await screen.orientation?.lock?.("landscape")}catch{}this.fit()}this.ui.close(),this.mode="film",(!n||this.save.foe>4)&&(this.save=nc(),this.view.clearMe(),this.store());try{let e=!n;for(e&&(this.can(),await this.film.opening());this.save.foe<5;){let i=this.save;this.foe=kn[i.foe],this.can(),this.input.enabled=!0;let s=await this.film.meet(i.foe,e);e=!1,i.foe<4&&this.face(kn[i.foe+1].id).catch(()=>{});let r=await this.fight(s);i.slips+=s.stats.slips,i.best=Math.max(i.best,s.stats.best),i.time+=s.t,this.can(),r==="win"?(await this.film.win(s,this.last),i.foe++,i.dealt=0,i.eye={L:0,R:0},i.sw=[s.me.sw.L*.5,s.me.sw.R*.5],i.foe<5&&(this.store(),this.can(),this.perk(await this.film.loot()))):(i.dealt=Math.max(0,(s.op.max-s.op.hp)*.45),i.eye={...s.op.eye},i.sw=[s.me.sw.L*.45,s.me.sw.R*.45],this.perk(await this.film.lose(s,this.last))),this.store()}this.can(),await this.film.ending(),this.mode="title",this.film.clean(),this.S.fx.black.value=1,this.ui.end(this.save),this.save=nc(),this.store(),this.busy=!1}catch(e){e!==ic&&(console.error(e),this.err=e),this.busy=!1,this.quitting=!1,this.title()}},can(){this.skipping=!1,this.mode="film",this.F=null,this.input.enabled=!1;for(let n of["hud","pads","pause"])this.ui.tog(n,0);this.ui.cue(""),this.ui.tip("")},perk(n){let t=this.save.perks;t[n]=+(t[n]*_o[n]).toFixed(4),this.save.got[n]=(this.save.got[n]||0)+1,n==="sight"&&(this.save.sw=[0,0])},fight(n){this.F=n,this.mode="fight",this.st=this.sl=null,n.hold=.5,n.ev.length=0,n.me.guard=this.input.guarding();let t=this.ui;t.lag=[1,n.op.hp/n.op.max];for(let e of["hud","pause"])t.tog(e,1);return t.tog("pads",this.input.touch),this.input.enabled=!0,this.input.center(),this.input.lock(),this.tut=this.save.foe===0&&this.save.downs===0?{i:0,t:0}:null,this.au.loop("pulse",.25,1),new Promise((e,i)=>{this.endFight=e,this.rejFight=i})},pause(){this.mode==="fight"&&(this.mode="pause",this.input.clear(),this.input.enabled=!1,document.exitPointerLock?.(),this.ui.pause(),this.au.sleep())},resume(){this.mode==="pause"&&(this.ui.close(),this.mode="fight",this.au.wake(),this.input.enabled=!0,this.input.lock(),this.F&&(this.F.hold=Math.max(this.F.hold,.8)))},quit(){if(this.ui.close(),this.au.wake(),this.mode==="pause"&&this.rejFight){let n=this.rejFight;this.rejFight=null,this.mode="film",n(ic)}else this.title()},tap(n){if(!(this.mode!=="film"||this.noSkip||n.repeat))if(this.skipHint){this.skipping=!0,this.skipHint=0,this.ui.tog("skip",0);let t=this.cur;t&&(this.cur=null,t.res())}else this.ui.e.skip.textContent=Ft("skip"),this.ui.tog("skip",1),this.skipHint=2.6},frame(n,t){let e=this.S,i=this.view,s=this.ui;if(this.film.lampOff||e.lamp(this.wt),this.skipHint>0&&(this.skipHint-=n)<=0&&(this.skipHint=0,s.tog("skip",0)),this.mode==="title")this.titleFrame(n);else if(this.mode==="fight")this.fightFrame(n);else if(this.cur){let r=this.cur;r.x=Math.min(r.sec,r.x+n),r.f(r.x,r.x/r.sec,n),r.x>=r.sec&&this.cur===r&&(this.cur=null,r.res())}e.U.uTime.value=this.wt,e.fx.time.value=performance.now()/1e3%1e3,this.mode!=="pause"&&!this.dry&&(this.auto.pre(),e.render(n),this.auto.post()),this.auto.tick(t,this.mode==="fight")},titleFrame(n){let t=this.view,e=this.S.fx;if(this.ui.sheet==="end"){e.black.value=1;return}this.world(n);let i=this.tt+=n;e.black.value=this.titleReady?Math.max(0,1-i*.8):1,e.vig.value=.9;let s={anger:.35+.2*Math.sin(i*.4),pupil:.0021,k:4,grit:.15};t.puppet(n,{x:.006*Math.sin(i*.6),y:.004*Math.sin(i*1.5),z:0,yaw:-.2+.05*Math.sin(i*.31),pitch:.06+.02*Math.sin(i*.5),roll:.03*Math.sin(i*.4)},s);let r=this.W/this.H>1.5?1:.8;t.shotCam(Y(-.115*r,-.012,.53),Y(-.115*r,-.006,0),33)},fightFrame(n){let t=this.F,e=this.view,i=this.ui,s=this.input.poll(n);t.lean(s.lean),t.step_(s.back),t.me.guard=this.input.guarding();let r=1;this.sl?.t>0&&(this.sl.t-=n,r=this.sl.s+(1-this.sl.s)*(1-nt(0,.16,this.sl.t))),this.st&&(this.st.d>0?this.st.d-=n:this.st.t>0&&(this.st.t-=n,r=Math.min(r,this.st.s)));let a=n*r;for(let c=a;c>1e-6&&(t.step(Math.min(.02,c)),!t.over);c-=.02);for(let c of t.ev.splice(0))c.type==="ko"?this.last=c:c.type==="hit"&&c.who==="me"&&(this.lastHit=c),this.cueEvent(c),e.event(c,t,this.api);this.world(a),e.frame(a,n,t),i.hud(t,n),this.hints(t,n);let l=Math.max(1-t.me.hp/100,1-t.op.hp/t.op.max);this.pl=(this.pl||0)-n,this.pl<0&&(this.pl=.7,this.au.loop("pulse",.2+.55*l,1),this.au.loop("murmur",.2+.35*l),t.me.hp<34&&this.au.play("heart",{g:.9,wet:0}));let o=this.S.crowd.material.uniforms.uExc;if(o.value=Math.max(.25*l,o.value-n*.5),t.over){let c=this.endFight;this.endFight=null,this.rejFight=null,this.mode="film",this.input.enabled=!1,i.cue(""),i.tip(""),i.tog("pads",0),i.tog("pause",0),c?.(t.over)}},cueEvent(n){let t=this.save;if(n.type==="tele"&&!n.feint&&(t.cues<9&&t.foe===0||n.kind==="smash"&&t.cues<14)){t.cues++;let e=n.kind==="hook"?n.hand>0?["cueL","l"]:["cueR","r"]:["cueA","c"];this.cueT={k:e[0],c:e[1],t:n.dur*.28,l:n.dur*.72+.1}}n.type==="slip"&&(this.cueT=n.perfect&&(t.hitCue=(t.hitCue||0)+1)<6?{k:"cueHit",c:"c",t:0,l:.8}:null,this.tut&&(this.tut.slip=1)),n.type==="hit"&&(n.who==="op"&&(this.ui.combo(n.combo),this.tut&&(this.tut.hit=(this.tut.hit||0)+1)),this.cueT=null),n.type==="swing"&&n.who==="me"&&this.tut&&(this.tut.sw={...this.tut.sw,[n.kind]:1})},hints(n,t){let e=this.ui,i=this.cueT;n.me.wob>0?e.cue(Ft("cueB"),(n.me.wobS>0?"l":"r")+" w"):i?(i.t-=t,i.t<=0&&(e.cue(Ft(i.k),i.c),(i.l-=t)<0&&(this.cueT=null))):e.cue("");let s=this.tut;if(!s)return;s.t+=t;let r=this.input.touch,a=this.input.tilt.has&&this.set.tilt,o=[[r?a?"t_mb1":"t_mb1b":"t_pc1",()=>s.slip||s.t>9],[r?"t_mb2":"t_pc2",()=>s.t>4.5],["t_3",()=>s.sw?.hook&&s.sw?.upper||s.t>10],["t_4",()=>n.me.guardOn||s.t>7]][s.i];if(!o){e.tip(""),this.tut=null;return}s.t>.5&&e.tip(Ft(o[0])),s.t>2.2&&o[1]()&&(s.i++,s.t=0,e.tip(""))}};sc.boot().catch(n=>{console.error(n),sc.err=n,sc.ui?.fail?.()});
