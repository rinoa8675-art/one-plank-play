var Vc=0,Vl=1,Gc=2;var fr=1,Hc=2,Ns=3,Yi=0,Ue=1,Ne=2,is=0,Ds=1,pn=2,Gl=3,Hl=4,Nn=5;var Ki=100,Wc=101,qc=102,Xc=103,Wa=104,pr=200,Fi=201,qa=202,Yc=203,mr=204,gr=205,Kc=206,Zc=207,$c=208,Jc=209,jc=210,Qc=211,tu=212,eu=213,iu=214,pa=0,ma=1,ga=2,Ts=3,va=4,xa=5,_a=6,ya=7,Wl=0,nu=1,su=2,Zi=0,ql=1,Xl=2,Yl=3,Kl=4,Zl=5,$l=6,Jl=7;var jl=300,mn=301,Dn=302,vr=303,xr=304,As=1e3,Vi=1001,Ma=1002,me=1003,Xa=1004;var Ql=1005;var Ie=1006,ru=1007;var gn=1008;var ri=1009,th=1010,eh=1011,Fn=1012,Ya=1013,pi=1014,li=1015,Ze=1016,Ka=1017,Za=1018,ns=1020,ih=35902,_r=35899,nh=1021,yr=1022,ke=1023,Hi=1026,$i=1027,ss=1028,$a=1029,Un=1030,Ja=1031;var Fs=1033,Mr=33776,br=33777,wr=33778,Sr=33779,ja=35840,Qa=35841,to=35842,eo=35843,io=36196,no=37492,so=37496,ro=37488,ao=37489,Tr=37490,oo=37491,lo=37808,ho=37809,co=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,xo=37817,_o=37818,yo=37819,Mo=37820,bo=37821,wo=36492,So=36494,To=36495,Ao=36283,Eo=36284,Ar=36285,Co=36286;var js=2300,ba=2301,da=2302,Dl=2303,Fl=2400,Ul=2401,kl=2402;var au=3200;var sh=0,ou=1,vn="",si="srgb",Jn="srgb-linear",Qs="linear",ce="srgb";var fa=7680;var lu=519,hu=512,cu=513,uu=514,rh=515,du=516,fu=517,ah=518,oh=519,pu=35044;var ei="300 es",Mi=2e3,tr=2001;function Wd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qd.Float16Array=Float16Array);function Xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mu(){let n=er("canvas");return n.style.display="block",n}var mc={},Es=null;function lh(...n){let t="THREE."+n.shift();Es?Es("log",t,...n):console.log(t,...n)}function gu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=gu(n);let t="THREE."+n.shift();if(Es)Es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function kt(...n){n=gu(n);let t="THREE."+n.shift();if(Es)Es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gi(...n){let t=n.join(" ");t in mc||(mc[t]=!0,Ot(...n))}function vu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xu={[pa]:pa,[ga]:_a,[va]:va,[Ts]:xa,[ma]:ma,[_a]:ga,[ya]:ya,[xa]:Ts},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,wa=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Yd(n,t){return(n%t+t)%t}function dl(n,t,e){return(1-e)*n+e*t}function Ro(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ph=class ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var Ht=ph,Le=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||o!==d||h!==f||c!==m){let g=o*d+h*f+c*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let v=1-l;if(g<.9995){let T=Math.acos(g),S=Math.sin(T);v=Math.sin(v*T)/S,l=Math.sin(l*T)/S,o=o*v+d*l,h=h*v+f*l,c=c*v+m*l,u=u*v+_*l}else{o=o*v+d*l,h=h*v+f*l,c=c*v+m*l,u=u*v+_*l;let T=1/Math.sqrt(o*o+h*h+c*c+u*u);o*=T,h*=T,c*=T,u*=T}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],h=i[s+2],c=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=l*m+c*u+o*f-h*d,t[e+1]=o*m+c*d+h*u-l*f,t[e+2]=h*m+c*f+l*d-o*u,t[e+3]=c*m-l*u-o*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(i/2),c=l(s/2),u=l(r/2),d=o(i/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u-d*f*m;break;case"YXZ":this._x=d*c*u+h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u+d*f*m;break;case"ZXY":this._x=d*c*u-h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u-d*f*m;break;case"ZYX":this._x=d*c*u-h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u+d*f*m;break;case"YZX":this._x=d*c*u+h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u-d*f*m;break;case"XZY":this._x=d*c*u-h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u+d*f*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],u=e[10],d=i+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-o)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(i>l&&i>u){let f=2*Math.sqrt(1+i-l-u);this._w=(c-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(l>u){let f=2*Math.sqrt(1+l-i-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+u-i-l);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=i*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-i*h,this._z=r*c+a*h+i*o-s*l,this._w=a*c-i*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*i),c=2*(l*e-r*s),u=2*(r*i-a*e);return this.x=e+o*h+a*u-l*c,this.y=i+o*c+l*h-r*u,this.z=s+o*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var V=mh,fl=new V,gc=new Le,gh=class gh{constructor(t,e,i,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,h)}set(t,e,i,s,r,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],v=s[6],T=s[1],S=s[4],x=s[7],w=s[2],M=s[5],p=s[8];return r[0]=a*_+l*T+o*w,r[3]=a*g+l*S+o*M,r[6]=a*v+l*x+o*p,r[1]=h*_+c*T+u*w,r[4]=h*g+c*S+u*M,r[7]=h*v+c*x+u*p,r[2]=d*_+f*T+m*w,r[5]=d*g+f*S+m*M,r[8]=d*v+f*x+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-i*r*c+i*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],u=c*a-l*h,d=l*o-c*r,f=h*r-a*o,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*h-c*i)*_,t[2]=(l*i-s*a)*_,t[3]=d*_,t[4]=(c*e-s*o)*_,t[5]=(s*r-l*e)*_,t[6]=f*_,t[7]=(i*o-h*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(i*o,i*h,-i*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var Bt=gh,pl=new Bt,vc=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let n={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=cn(s.r),s.g=cn(s.g),s.b=cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jn]:{primaries:t,whitePoint:i,transfer:Qs,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}var te=$d();function cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=er("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cn(e[i]/255)*255):e[i]=cn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var jd=0,gl=new V,ti=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=Ie,a=gn,l=ke,o=ri,h=n.DEFAULT_ANISOTROPY,c=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Er(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=jl;ti.DEFAULT_ANISOTROPY=1;var vh=class vh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,h=o[0],c=o[4],u=o[8],d=o[1],f=o[5],m=o[9],_=o[2],g=o[6],v=o[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,x=(f+1)/2,w=(v+1)/2,M=(c+d)/4,p=(u+_)/4,y=(m+g)/4;return S>x&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=p/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=y/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=y/r),this.set(i,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(u-_)/T,this.z=(d-c)/T,this.w=Math.acos((h+f+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;var oe=vh,Ta=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jn=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ha=class Ha{constructor(t,e,i,s,r,a,l,o,h,c,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,h,c,u,d,f,m,_,g)}set(t,e,i,s,r,a,l,o,h,c,u,d,f,m,_,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=h,v[6]=c,v[10]=u,v[14]=d,v[3]=f,v[7]=m,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,f=a*u,m=l*c,_=l*u;e[0]=o*c,e[4]=-o*u,e[8]=h,e[1]=f+m*h,e[5]=d-_*h,e[9]=-l*o,e[2]=_-d*h,e[6]=m+f*h,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,f=o*u,m=h*c,_=h*u;e[0]=d+_*l,e[4]=m*l-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-l,e[2]=f*l-m,e[6]=_+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,f=o*u,m=h*c,_=h*u;e[0]=d-_*l,e[4]=-a*u,e[8]=m+f*l,e[1]=f+m*l,e[5]=a*c,e[9]=_-d*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,f=a*u,m=l*c,_=l*u;e[0]=o*c,e[4]=m*h-f,e[8]=d*h+_,e[1]=o*u,e[5]=_*h+d,e[9]=f*h-m,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,f=a*h,m=l*o,_=l*h;e[0]=o*c,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*o,f=a*h,m=l*o,_=l*h;e[0]=o*c,e[4]=-u,e[8]=h*c,e[1]=d*u+_,e[5]=a*c,e[9]=f*u-m,e[2]=m*u-f,e[6]=l*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tf)}lookAt(t,e,i){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),bn.crossVectors(i,ci),bn.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),bn.crossVectors(i,ci)),bn.normalize(),Br.crossVectors(ci,bn),s[0]=bn.x,s[4]=Br.x,s[8]=ci.x,s[1]=bn.y,s[5]=Br.y,s[9]=ci.y,s[2]=bn.z,s[6]=Br.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],v=i[14],T=i[3],S=i[7],x=i[11],w=i[15],M=s[0],p=s[4],y=s[8],C=s[12],b=s[1],R=s[5],I=s[9],L=s[13],N=s[2],z=s[6],U=s[10],D=s[14],q=s[3],O=s[7],Y=s[11],it=s[15];return r[0]=a*M+l*b+o*N+h*q,r[4]=a*p+l*R+o*z+h*O,r[8]=a*y+l*I+o*U+h*Y,r[12]=a*C+l*L+o*D+h*it,r[1]=c*M+u*b+d*N+f*q,r[5]=c*p+u*R+d*z+f*O,r[9]=c*y+u*I+d*U+f*Y,r[13]=c*C+u*L+d*D+f*it,r[2]=m*M+_*b+g*N+v*q,r[6]=m*p+_*R+g*z+v*O,r[10]=m*y+_*I+g*U+v*Y,r[14]=m*C+_*L+g*D+v*it,r[3]=T*M+S*b+x*N+w*q,r[7]=T*p+S*R+x*z+w*O,r[11]=T*y+S*I+x*U+w*Y,r[15]=T*C+S*L+x*D+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],v=t[15],T=o*f-h*d,S=l*f-h*u,x=l*d-o*u,w=a*f-h*c,M=a*d-o*c,p=a*u-l*c;return e*(_*T-g*S+v*x)-i*(m*T-g*w+v*M)+s*(m*S-_*w+v*p)-r*(m*x-_*M+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-i*(r*c-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],v=t[15],T=e*l-i*a,S=e*o-s*a,x=e*h-r*a,w=i*o-s*l,M=i*h-r*l,p=s*h-r*o,y=c*_-u*m,C=c*g-d*m,b=c*v-f*m,R=u*g-d*_,I=u*v-f*_,L=d*v-f*g,N=T*L-S*I+x*R+w*b-M*C+p*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(l*L-o*I+h*R)*z,t[1]=(s*I-i*L-r*R)*z,t[2]=(_*p-g*M+v*w)*z,t[3]=(d*M-u*p-f*w)*z,t[4]=(o*b-a*L-h*C)*z,t[5]=(e*L-s*b+r*C)*z,t[6]=(g*x-m*p-v*S)*z,t[7]=(c*p-d*x+f*S)*z,t[8]=(a*I-l*b+h*y)*z,t[9]=(i*b-e*I-r*y)*z,t[10]=(m*M-_*x+v*T)*z,t[11]=(u*x-c*M-f*T)*z,t[12]=(l*C-a*R-o*y)*z,t[13]=(e*R-i*C+s*y)*z,t[14]=(_*S-m*w-g*T)*z,t[15]=(c*w-u*S+d*T)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,h=r*a,c=r*l;return this.set(h*a+i,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+i,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,c=a+a,u=l+l,d=r*h,f=r*c,m=r*u,_=a*c,g=a*u,v=l*u,T=o*h,S=o*c,x=o*u,w=i.x,M=i.y,p=i.z;return s[0]=(1-(_+v))*w,s[1]=(f+x)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+v))*M,s[6]=(g+T)*M,s[7]=0,s[8]=(m+S)*p,s[9]=(g-T)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),l=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let h=1/a,c=1/l,u=1/o;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=c,Ci.elements[5]*=c,Ci.elements[6]*=c,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,e.setFromRotationMatrix(Ci),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Mi,o=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,_;if(o)m=r/(a-r),_=a*r/(a-r);else if(l===Mi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===tr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Mi,o=!1){let h=this.elements,c=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,_;if(o)m=1/(a-r),_=a/(a-r);else if(l===Mi)m=-2/(a-r),_=-(a+r)/(a-r);else if(l===tr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ha.prototype.isMatrix4=!0;var Gt=Ha,ds=new V,Ci=new Gt,Qd=new V(0,0,0),tf=new V(1,1,1),bn=new V,Br=new V,ci=new V,_c=new Gt,yc=new Le,Ae=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ae.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,Mc=new V,fs=new Le,sn=new Gt,zr=new V,Ks=new V,nf=new V,sf=new Le,bc=new V(1,0,0),wc=new V(0,1,0),Sc=new V(0,0,1),Tc={type:"added"},rf={type:"removed"},ps={type:"childadded",child:null},vl={type:"childremoved",child:null},xl=!0,_l=!0,Ni=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Ae,i=new Le,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Bt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=xl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(bc,t)}rotateY(t){return this.rotateOnAxis(wc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bc,t)}translateY(t){return this.translateOnAxis(wc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zr.copy(t):zr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Ks,zr,this.up):sn.lookAt(zr,Ks,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(sn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),ps.child=t,this.dispatchEvent(ps),ps.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let u=o[h];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=t}};Ni.DEFAULT_UP=new V(0,1,0);var di=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),v=this._getHandJoint(h,_);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,m=.005;h.inputState.pinching&&d>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(af)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=Yd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yl(a,r,t+1/3),this.g=yl(a,r,t),this.b=yl(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=_u[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return te.workingToColorSpace(Qe.copy(this),t),Math.round(jt(Qe.r*255,0,255))*65536+Math.round(jt(Qe.g*255,0,255))*256+Math.round(jt(Qe.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let u=a-l;switch(h=c<=.5?u/(a+l):u/(2-a-l),a){case i:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-i)/u+2;break;case r:o=(i-s)/u+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=si){te.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Xn),Ri.s===0&&(Ri.h=Xn.h),Xn.s===0&&(Xn.h=Ri.h);let i=dl(Ri.h,Xn.h,e),s=dl(Ri.s,Xn.s,e),r=dl(Ri.l,Xn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new se;se.NAMES=_u;var un=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ae,this.environmentIntensity=1,this.environmentRotation=new Ae,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new V,rn=new V,Ml=new V,an=new V,ms=new V,gs=new V,Ac=new V,bl=new V,wl=new V,Sl=new V,Tl=new oe,Al=new oe,El=new oe,nr=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),rn.subVectors(i,e),Ml.subVectors(t,e);let a=Pi.dot(Pi),l=Pi.dot(rn),o=Pi.dot(Ml),h=rn.dot(rn),c=rn.dot(Ml),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*o-l*c)*d,m=(a*c-l*o)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,an)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,an.x),o.addScaledVector(a,an.y),o.addScaledVector(l,an.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Tl.setScalar(0),Al.setScalar(0),El.setScalar(0),Tl.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,i),El.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),rn.subVectors(t,e),Pi.cross(rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Pi.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;ms.subVectors(s,i),gs.subVectors(r,i),bl.subVectors(t,i);let o=ms.dot(bl),h=gs.dot(bl);if(o<=0&&h<=0)return e.copy(i);wl.subVectors(t,s);let c=ms.dot(wl),u=gs.dot(wl);if(c>=0&&u<=c)return e.copy(s);let d=o*u-c*h;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(i).addScaledVector(ms,a);Sl.subVectors(t,r);let f=ms.dot(Sl),m=gs.dot(Sl);if(m>=0&&f<=m)return e.copy(r);let _=f*h-o*m;if(_<=0&&h>=0&&m<=0)return l=h/(h-m),e.copy(i).addScaledVector(gs,l);let g=c*m-f*u;if(g<=0&&u-c>=0&&f-m>=0)return Ac.subVectors(r,s),l=(u-c)/(u-c+(f-m)),e.copy(s).addScaledVector(Ac,l);let v=1/(g+_+d);return a=_*v,l=d*v,e.copy(i).addScaledVector(ms,a).addScaledVector(gs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),Gr.subVectors(this.max,Zs),vs.subVectors(t.a,Zs),xs.subVectors(t.b,Zs),_s.subVectors(t.c,Zs),!Cl(of,vs,xs,_s,Gr)))return!1;wn.subVectors(xs,vs),Sn.subVectors(_s,xs),Yn.subVectors(vs,_s);let e=[0,-wn.z,wn.y,0,-Sn.z,Sn.y,0,-Yn.z,Yn.y,wn.z,0,-wn.x,Sn.z,0,-Sn.x,Yn.z,0,-Yn.x,-wn.y,wn.x,0,-Sn.y,Sn.x,0,-Yn.y,Yn.x,0];return Cl(e,vs,xs,_s,Gr)?(Hr.crossVectors(wn,Sn),e=[Hr.x,Hr.y,Hr.z],Cl(e,vs,xs,_s,Gr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new V,new V,new V,new V,new V,new V,new V,new V],Ii=new V,Vr=new An,vs=new V,xs=new V,_s=new V,wn=new V,Sn=new V,Yn=new V,Zs=new V,Gr=new V,Hr=new V,Kn=new V,of=[1,0,0,0,1,0,0,0,1];function Cl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Kn.fromArray(n,r);let l=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),o=t.dot(Kn),h=e.dot(Kn),c=i.dot(Kn);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var Fe=new V,Wr=new Ht,lf=0,ne=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.array)}};var sr=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var rr=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},hf=new An,$s=new V,Rl=new V,Qn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Rl)),this.expandByPoint($s.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cf=0,yi=new Gt,Pl=new Ni,ys=new V,ui=new An,Js=new An,Bi=new V,qr=new V,Xr=new V,Te=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,ui.min),Xr.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Js.setFromBufferAttribute(l),this.morphTargetsRelative?(qr.addVectors(ui.min,Js.min),Xr.addVectors(ui.max,Js.max),ui.expandByPoint(qr),ui.expandByPoint(Xr)):(ui.expandByPoint(Js.min),ui.expandByPoint(Js.max))}ui.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)Bi.fromBufferAttribute(l,h),o&&(ys.fromBufferAttribute(t,h),Bi.add(ys)),s=Math.max(s,i.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(i.count);for(let C=0;C<i.count;C++)l[C]=new V,o[C]=new V;let c=new V,u=new V,d=new V,f=new Ht,m=new Ht,_=new Ht,g=new V,v=new V;function T(C,b,R){h[C]=h[b]=h[R]=1,c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,R),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,R),u.sub(c),d.sub(c),m.sub(f),_.sub(f);let I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(I),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(I),l[C].add(g),l[b].add(g),l[R].add(g),o[C].add(v),o[b].add(v),o[R].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,b=S.length;C<b;++C){let R=S[C],I=R.start,L=R.count;for(let N=I,z=Math.min(t.count,I+L);N<z;N+=3)T(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new V,w=new V,M=new V,p=new V;function y(C){M.fromBufferAttribute(s,C),p.copy(M);let b=l[C];x.copy(b),x.sub(M.multiplyScalar(M.dot(b))).normalize(),x.lengthSq()===0&&(Math.abs(p.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(p,x).normalize()),w.crossVectors(p,b);let I=w.dot(o[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,b=i.count;C<b;++C)h[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,l=new V,o=new V,h=new V,c=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),l.add(c),o.add(c),h.add(c),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,u=l.normalized,d=new h.constructor(o.length*c),f=0,m=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*c;for(let v=0;v<c;v++)d[m++]=h[f++]}return new ne(d,c,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,i);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let h=i[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Il=new V,uf=new V,df=new Bt,Li=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Il.subVectors(i,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||df.getNormalMatrix(t),s=this.coplanarPoint(Il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,En=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=Ds,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mr,this.blendDst=gr,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ln=new V,Ll=new V,Yr=new V,Kr=new V,ar=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ll.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),l=Kr.dot(this.direction),o=-Kr.dot(Yr),h=Kr.lengthSq(),c=Math.abs(1-a*a),u,d,f,m;if(c>0)if(u=a*o-l,d=a*l-o,m=r*c,u>=0)if(d>=-m)if(d<=m){let _=1/c;u*=_,d*=_,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+h}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+h;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+h;else d<=-m?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+h):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(Yr,d),f}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),s=ln.dot(ln)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,v=i.x-a.x,T=i.y-a.y,S=i.z-a.z,x=Math.abs(o),w=Math.abs(h),M=Math.abs(c),p,y,C,b,R,I,L,N,z,U,D,q;if(x>=w&&x>=M?(C=o,I=u,z=m,q=v,o>=0?(p=h,y=c,b=d,R=f,L=_,N=g,U=T,D=S):(p=c,y=h,b=f,R=d,L=g,N=_,U=S,D=T)):w>=M?(C=h,I=d,z=_,q=T,h>=0?(p=c,y=o,b=f,R=u,L=g,N=m,U=S,D=v):(p=o,y=c,b=u,R=f,L=m,N=g,U=v,D=S)):(C=c,I=f,z=g,q=S,c>=0?(p=o,y=h,b=u,R=d,L=m,N=_,U=v,D=T):(p=h,y=o,b=d,R=u,L=_,N=m,U=T,D=v)),C===0)return null;let O=p/C,Y=y/C,it=1/C,at=b-O*I,St=R-Y*I,W=L-O*z,ot=N-Y*z,lt=U-O*q,bt=D-Y*q,ut=lt*ot-bt*W,Dt=at*bt-St*lt,ge=W*St-ot*at;if(s){if(ut<0||Dt<0||ge<0)return null}else if((ut<0||Dt<0||ge<0)&&(ut>0||Dt>0||ge>0))return null;let It=ut+Dt+ge;if(It===0)return null;let ie=it*(ut*I+Dt*z+ge*q);return(It>0?ie<0:ie>0)?null:this.at(ie/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ae,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ec=new Gt,Zn=new ar,Zr=new Qn,Cc=new V,$r=new V,Jr=new V,jr=new V,Rc=new V,Pc=new V,Ic=new V,Qr=new Ht,ta=new Ht,ea=new Ht,Nl=new oe,ia=new oe,Lc=new V,na=new V,ee=class extends Ni{constructor(t=new Te,e=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ia.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=o[h];u!==0&&(Nl.fromBufferAttribute(a[h],e),l?ia.addScaledVector(Nl,u):ia.addScaledVector(Nl.sub(i),u))}i.add(ia)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(Zr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Zr,Cc)===null||Zn.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(Ec),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],v=a[g.materialIndex],T=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=T,w=S;x<w;x+=3){let M=l.getX(x),p=l.getX(x+1),y=l.getX(x+2);s=sa(this,v,t,i,h,c,u,M,p,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,v=_;g<v;g+=3){let T=l.getX(g),S=l.getX(g+1),x=l.getX(g+2);s=sa(this,a,t,i,h,c,u,T,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],v=a[g.materialIndex],T=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=T,w=S;x<w;x+=3){let M=x,p=x+1,y=x+2;s=sa(this,v,t,i,h,c,u,M,p,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,v=_;g<v;g+=3){let T=g,S=g+1,x=g+2;s=sa(this,a,t,i,h,c,u,T,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function pf(n,t,e,i,s,r,a,l){let o;if(t.side===Ue?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===Yi,l),o===null)return null;na.copy(l),na.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(na);return h<e.near||h>e.far?null:{distance:h,point:na.clone(),object:n}}function sa(n,t,e,i,s,r,a,l,o,h){n.getVertexAttribute("position",l,$r),n.getVertexAttribute("position",o,Jr),n.getVertexAttribute("position",h,jr);let c=pf(n,t,e,i,$r,Jr,jr,Lc);if(c){let u=new V;nr.getBarycoord(Lc,$r,Jr,jr,u),s&&(n.getVertexAttribute("uv",l,Qr),n.getVertexAttribute("uv",o,ta),n.getVertexAttribute("uv",h,ea),c.uv=new Ht().addScaledVector(Qr,u.x).addScaledVector(ta,u.y).addScaledVector(ea,u.z)),r&&(n.getVertexAttribute("uv1",l,Qr),n.getVertexAttribute("uv1",o,ta),n.getVertexAttribute("uv1",h,ea),c.uv1=new Ht().addScaledVector(Qr,u.x).addScaledVector(ta,u.y).addScaledVector(ea,u.z)),a&&(n.getVertexAttribute("normal",l,Rc),n.getVertexAttribute("normal",o,Pc),n.getVertexAttribute("normal",h,Ic),c.normal=new V().addScaledVector(Rc,u.x).addScaledVector(Pc,u.y).addScaledVector(Ic,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:o,c:h,normal:new V,materialIndex:0};nr.getNormal($r,Jr,jr,d.normal),c.face=d,c.barycoord=u}return c}var dn=class extends ti{constructor(t=null,e=1,i=1,s,r,a,l,o,h=me,c=me,u,d){super(null,a,l,o,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var $n=new Qn,mf=new Ht(.5,.5),ra=new V,ts=class{constructor(t=new Li,e=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],v=r[11],T=r[12],S=r[13],x=r[14],w=r[15];if(s[0].setComponents(h-a,f-c,v-m,w-T).normalize(),s[1].setComponents(h+a,f+c,v+m,w+T).normalize(),s[2].setComponents(h+l,f+u,v+_,w+S).normalize(),s[3].setComponents(h-l,f-u,v-_,w-S).normalize(),i)s[4].setComponents(o,d,g,x).normalize(),s[5].setComponents(h-o,f-d,v-g,w-x).normalize();else if(s[4].setComponents(h-o,f-d,v-g,w-x).normalize(),e===Mi)s[5].setComponents(h+o,f+d,v+g,w+x).normalize();else if(e===tr)s[5].setComponents(o,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=mf.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nc=new Gt,Ca=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(Nc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ra=class extends En{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dc=new Gt,Ol=new ar,aa=new Qn,oa=new V,Ps=class extends Ni{constructor(t=new Te,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Dc.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(Dc);let l=r/s.getMaxScaleOnAxis(),o=l*l,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let g=h.getX(m);oa.fromBufferAttribute(u,g),Fc(oa,g,o,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)oa.fromBufferAttribute(u,m),Fc(oa,m,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Fc(n,t,e,i,s,r,a){let l=Ol.distanceSqToPoint(n);if(l<e){let o=new V;Ol.closestPointToPoint(n,o),o.applyMatrix4(i);let h=s.ray.origin.distanceTo(o);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var or=class extends ti{constructor(t=[],e=mn,i,s,r,a,l,o,h,c){super(t,e,i,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Di=class extends ti{constructor(t,e,i=pi,s,r,a,l=me,o=me,h,c=Hi,u=1){if(c!==Hi&&c!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,l,o,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends Di{constructor(t,e=pi,i=mn,s,r,a=me,l=me,o,h=Hi){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,s,r,a,l,o,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hr=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Is=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(u,2));function m(_,g,v,T,S,x,w,M,p,y,C){let b=x/p,R=w/y,I=x/2,L=w/2,N=M/2,z=p+1,U=y+1,D=0,q=0,O=new V;for(let Y=0;Y<U;Y++){let it=Y*R-L;for(let at=0;at<z;at++){let St=at*b-I;O[_]=St*T,O[g]=it*S,O[v]=N,h.push(O.x,O.y,O.z),O[_]=0,O[g]=0,O[v]=M>0?1:-1,c.push(O.x,O.y,O.z),u.push(at/p),u.push(1-Y/y),D+=1}}for(let Y=0;Y<y;Y++)for(let it=0;it<p;it++){let at=d+it+z*Y,St=d+it+z*(Y+1),W=d+(it+1)+z*(Y+1),ot=d+(it+1)+z*Y;o.push(at,St,ot),o.push(St,W,ot),q+=6}l.addGroup(f,q,C),f+=q,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qi=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],m=0,_=[],g=i/2,v=0;T(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function T(){let x=new V,w=new V,M=0,p=(e-t)/i;for(let y=0;y<=r;y++){let C=[],b=y/r,R=b*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,N=L*o+l,z=Math.sin(N),U=Math.cos(N);w.x=R*z,w.y=-b*i+g,w.z=R*U,u.push(w.x,w.y,w.z),x.set(z,p,U).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-b),C.push(m++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let b=_[C][y],R=_[C+1][y],I=_[C+1][y+1],L=_[C][y+1];(t>0||C!==0)&&(c.push(b,R,L),M+=3),(e>0||C!==r-1)&&(c.push(R,I,L),M+=3)}h.addGroup(v,M,0),v+=M}function S(x){let w=m,M=new Ht,p=new V,y=0,C=x===!0?t:e,b=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let R=m;for(let I=0;I<=s;I++){let N=I/s*o+l,z=Math.cos(N),U=Math.sin(N);p.x=C*U,p.y=g*b,p.z=C*z,u.push(p.x,p.y,p.z),d.push(0,b,0),M.x=z*.5+.5,M.y=U*.5*b+.5,f.push(M.x,M.y),m++}for(let I=0;I<s;I++){let L=w+I,N=R+I;x===!0?c.push(N,N+1,L):c.push(N+1,N,L),y+=3}h.addGroup(v,y,x===!0?1:2),v+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bi=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),h=l+1,c=o+1,u=t/l,d=e/o,f=[],m=[],_=[],g=[];for(let v=0;v<c;v++){let T=v*d-a;for(let S=0;S<h;S++){let x=S*u-r;m.push(x,-T,0),_.push(0,0,1),g.push(S/l),g.push(1-v/o)}}for(let v=0;v<o;v++)for(let T=0;T<l;T++){let S=T+h*v,x=T+h*(v+1),w=T+1+h*(v+1),M=T+1+h*v;f.push(S,x,M),f.push(x,w,M)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cn=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),h=0,c=[],u=new V,d=new V,f=[],m=[],_=[],g=[];for(let v=0;v<=i;v++){let T=[],S=v/i,x=a+S*l,w=t*Math.cos(x),M=Math.sqrt(t*t-w*w),p=0;v===0&&a===0?p=.5/e:v===i&&o===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let C=y/e,b=s+C*r;u.x=-M*Math.cos(b),u.y=w,u.z=M*Math.sin(b),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(C+p,1-S),T.push(h++)}c.push(T)}for(let v=0;v<i;v++)for(let T=0;T<e;T++){let S=c[v][T+1],x=c[v][T],w=c[v+1][T],M=c[v+1][T+1];(v!==0||a>0)&&f.push(S,x,M),(v!==i-1||o<Math.PI)&&f.push(x,w,M)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Uc(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ii(n){let t={};for(let e=0;e<n.length;e++){let i=rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Uc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ch(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var yu={clone:rs,merge:ii},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xi=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new se().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ke=class extends Xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pa=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function la(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends Rn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,l=2*e-i;break;case kl:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ul:a=t,o=2*i-e;break;case kl:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,v=-d*g+2*d*_-d*m,T=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let w=0;w!==l;++w)r[w]=v*a[c+w]+T*a[h+w]+S*a[o+w]+x*a[u+w];return r}},Na=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(i-e)/(s-e),u=1-c;for(let d=0;d!==l;++d)r[d]=a[h+d]*u+a[o+d]*c;return r}},Da=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Rn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(i-e)/(s-e),_=1-m;for(let g=0;g!==l;++g)r[g]=a[h+g]*_+a[o+g]*m;return r}let d=l*2,f=t-1;for(let m=0;m!==l;++m){let _=a[h+m],g=a[o+m],v=f*d+m*2,T=u[v],S=u[v+1],x=t*d+m*2,w=c[x],M=c[x+1],p=yf(i,e,T,w,s);r[m]=Mu(p,_,S,M,g)}return r}};function Mu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function _f(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function yf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=Mu(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=_f(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),la(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;la(this.settings)&&(kc(this.settings.inTangents,t),kc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;la(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){kt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){kt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Xd(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){kt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)o=!0;else{let u=l*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,h=0;h!==i;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Oc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ba;var Pn=class extends fi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=js;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="color";var ka=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="number";var Oa=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)Le.slerpFlat(r,0,a,h-l,a,h,o);return r}},cr=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends fi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=js;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Ba.prototype.ValueTypeName="vector";var za=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],m=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new za,Va=class{constructor(t){this.manager=t!==void 0?t:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=new V,ca=new Le,zi=new V,ur=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ca,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ca,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ha,ca,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ca,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Tn=new V,Bc=new Ht,zc=new Ht,Xe=class extends ur{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/h,s*=a.width/o,i*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ln=class extends ur{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var es=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bs=-90,ws=1,Ls=class extends Ni{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(bs,ws,t,e);s.layers=this.layers,this.add(s);let r=new Xe(bs,ws,t,e);r.layers=this.layers,this.add(r);let a=new Xe(bs,ws,t,e);a.layers=this.layers,this.add(a);let l=new Xe(bs,ws,t,e);l.layers=this.layers,this.add(l);let o=new Xe(bs,ws,t,e);o.layers=this.layers,this.add(o);let h=new Xe(bs,ws,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ga=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",Mf=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",bf="[^"+uh.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",dh),Sf=/(WCOD+)?/.source.replace("WCOD",bf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Ef=new RegExp("^"+wf+Sf+Tf+Af+"$"),Cf=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Bl=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(t){let e=Ef.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(i)||ua.includes(e.objectIndex)||ua.includes(s)||ua.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Bl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var xh=class xh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};xh.prototype.isMatrix2=!0;var zl=xh;var hn=Rf();function Rf(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let h=o-127;h<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):h<-14?(i[o]=1024>>-h-14,i[o|256]=1024>>-h-14|32768,s[o]=-h-1,s[o|256]=-h-1):h<=15?(i[o]=h+15<<10,i[o|256]=h+15<<10|32768,s[o]=13,s[o|256]=13):h<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let h=o<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[o]=h|c}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Pf(n){Math.abs(n)>65504&&Ot("DataUtils.toHalfFloat(): Value out of range."),n=jt(n,-65504,65504),hn.floatView[0]=n;let t=hn.uint32View[0],e=t>>23&511;return hn.baseTable[e]+((t&8388607)>>hn.shiftTable[e])}function If(n){let t=n>>10;return hn.uint32View[0]=hn.mantissaTable[hn.offsetTable[t]+(n&1023)]+hn.exponentTable[t],hn.floatView[0]}var dr=class{static toHalfFloat(t){return Pf(t)}static fromHalfFloat(t){return If(t)}};function fh(n,t,e,i){let s=Lf(i);switch(e){case nh:return n*t;case ss:return n*t/s.components*s.byteLength;case $a:return n*t/s.components*s.byteLength;case Un:return n*t*2/s.components*s.byteLength;case Ja:return n*t*2/s.components*s.byteLength;case yr:return n*t*3/s.components*s.byteLength;case ke:return n*t*4/s.components*s.byteLength;case Fs:return n*t*4/s.components*s.byteLength;case Mr:case br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wr:case Sr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(n,16)*Math.max(t,8)/4;case ja:case to:return Math.max(n,8)*Math.max(t,8)/2;case io:case no:case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case so:case Tr:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wo:case So:case To:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ao:case Eo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ar:case Co:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lf(n){switch(n){case ri:case th:return{byteLength:1,components:1};case Fn:case eh:case Ze:return{byteLength:2,components:1};case Ka:case Za:return{byteLength:2,components:4};case pi:case Ya:case li:return{byteLength:4,components:1};case ih:case _r:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Df(n){let t=new WeakMap;function e(o,h){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(h,f),n.bufferData(h,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,h,c){let u=h.array,d=h.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let g=d[m];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(n.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ANISOTROPY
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Ff,alphahash_pars_fragment:Uf,alphamap_fragment:kf,alphamap_pars_fragment:Of,alphatest_fragment:Bf,alphatest_pars_fragment:zf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:qf,beginnormal_vertex:Xf,bsdfs:Yf,iridescence_fragment:Kf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:tp,color_pars_fragment:ep,color_pars_vertex:ip,color_vertex:np,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:hp,colorspace_fragment:cp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:vp,fog_pars_vertex:xp,fog_fragment:_p,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:bp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Sp,lights_pars_begin:Tp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Lp,lights_fragment_begin:Np,lights_fragment_maps:Dp,lights_fragment_end:Fp,lightprobes_pars_fragment:Up,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:zp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:Yp,morphcolor_vertex:Kp,morphnormal_vertex:Zp,morphtarget_pars_vertex:$p,morphtarget_vertex:Jp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:tm,normal_pars_vertex:em,normal_vertex:im,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:hm,premultiplied_alpha_fragment:cm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:vm,shadowmap_vertex:xm,shadowmask_pars_fragment:_m,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:bm,skinnormal_vertex:wm,specularmap_fragment:Sm,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Em,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Nm,background_vert:Dm,background_frag:Fm,backgroundCube_vert:Um,backgroundCube_frag:km,cube_vert:Om,cube_frag:Bm,depth_vert:zm,depth_frag:Vm,distance_vert:Gm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:qm,linedashed_vert:Xm,linedashed_frag:Ym,meshbasic_vert:Km,meshbasic_frag:Zm,meshlambert_vert:$m,meshlambert_frag:Jm,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:i0,meshphong_frag:n0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:h0,shadow_vert:c0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Pr=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:is});r.uniforms.tEquirect.value=e;let a=new ee(s,r),l=e.minFilter;return e.minFilter===gn&&(e.minFilter=Ie),new Ls(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Lo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new ee(new Is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===mn||t.mapping===Dn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function No(n,t,e){return new Pr(n,{minFilter:gn,generateMipmaps:t,type:Ze,colorSpace:Jn,depthBuffer:e})}function ks(n,t,e){return new Xi({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Ue,blending:is,depthTest:!1,depthWrite:!1})}function wu(n){return ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Su(n){return ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p0=256,Tu=256,m0=512,Mh=class{constructor(t){this._cubeMapGenerator=new Lo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ro(6/r),16),p0),l=Math.min(2*a,Tu),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=No(a,!1,!1),i.texture.minFilter=Ie);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=g0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mn||t.mapping===Dn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ro(s),Tu),m0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=No(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function g0(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ji={basic:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ii([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ii([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ii([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ii([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ii([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ii([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ii([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ii([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:ii([Mt.common,Mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:ii([Mt.lights,Mt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ji.physical={uniforms:ii([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Po={r:0,b:0,g:0},v0=new Gt,qu=new Bt;qu.set(-1,0,0,0,1,0,0,0,1);function x0(n,t,e,i,s,r){let a=new se(0),l=s===!0?0:1,o,h,c=null,u=0,d=null,f=new WeakMap,m=null;function _(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let p=M.mapping;(p===mn||p===Dn||p===vr||p===xr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){let M=w.background,p=f.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(w,p));let y=w.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==y){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Mh(n)),p.renderTarget=m.fromTexture(M,y,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function v(w){let M=!1,p=_(w);p===null?S(a,l):p&&p.isColor&&(S(p,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(w,M){let p=_(M);p&&p.isCubeTexture?(h===void 0&&(h=new ee(new Is(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:rs(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,C,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(qu),h.material.toneMapped=te.getTransfer(p.colorSpace)!==ce,(c!==p||u!==p.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=p,u=p.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new ee(new bi(2,2),new Xi({name:"BackgroundMaterial",uniforms:rs(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=te.getTransfer(p.colorSpace)!==ce,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||u!==p.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,c=p,u=p.version,d=n.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function S(w,M){w.getRGB(Po,ch(n)),e.buffers.color.setClear(Po.r,Po.g,Po.b,M,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,S(a,l)},render:v,addToRenderList:T,dispose:x}}function _0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(R,I,L,N,z){let U=!1,D=u(R,N,L,I);r!==D&&(r=D,h(r.object)),U=f(R,N,L,z),U&&m(R,N,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(R,I,L,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return n.createVertexArray()}function h(R){return n.bindVertexArray(R)}function c(R){return n.deleteVertexArray(R)}function u(R,I,L,N){let z=N.wireframe===!0,U=i[I.id];U===void 0&&(U={},i[I.id]=U);let D=R.isInstancedMesh===!0?R.id:0,q=U[D];q===void 0&&(q={},U[D]=q);let O=q[L.id];O===void 0&&(O={},q[L.id]=O);let Y=O[z];return Y===void 0&&(Y=d(o()),O[z]=Y),Y}function d(R){let I=[],L=[],N=[];for(let z=0;z<e;z++)I[z]=0,L[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:R,attributes:{},index:null}}function f(R,I,L,N){let z=r.attributes,U=I.attributes,D=0,q=L.getAttributes();for(let O in q)if(q[O].location>=0){let it=z[O],at=U[O];if(at===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),it===void 0||it.attribute!==at||at&&it.data!==at.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function m(R,I,L,N){let z={},U=I.attributes,D=0,q=L.getAttributes();for(let O in q)if(q[O].location>=0){let it=U[O];it===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(it=R.instanceColor));let at={};at.attribute=it,it&&it.data&&(at.data=it.data),z[O]=at,D++}r.attributes=z,r.attributesNum=D,r.index=N}function _(){let R=r.newAttributes;for(let I=0,L=R.length;I<L;I++)R[I]=0}function g(R){v(R,0)}function v(R,I){let L=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;L[R]=1,N[R]===0&&(n.enableVertexAttribArray(R),N[R]=1),z[R]!==I&&(n.vertexAttribDivisor(R,I),z[R]=I)}function T(){let R=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==R[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function S(R,I,L,N,z,U,D){D===!0?n.vertexAttribIPointer(R,I,L,z,U):n.vertexAttribPointer(R,I,L,N,z,U)}function x(R,I,L,N){_();let z=N.attributes,U=L.getAttributes(),D=I.defaultAttributeValues;for(let q in U){let O=U[q];if(O.location>=0){let Y=z[q];if(Y===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let it=Y.normalized,at=Y.itemSize,St=t.get(Y);if(St===void 0)continue;let W=St.buffer,ot=St.type,lt=St.bytesPerElement,bt=ot===n.INT||ot===n.UNSIGNED_INT||Y.gpuType===Ya;if(Y.isInterleavedBufferAttribute){let ut=Y.data,Dt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ge=Y.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let It=0;It<O.locationSize;It++)v(O.location+It,ut.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let It=0;It<O.locationSize;It++)g(O.location+It);n.bindBuffer(n.ARRAY_BUFFER,W);for(let It=0;It<O.locationSize;It++)S(O.location+It,at/O.locationSize,ot,it,Dt*lt,(ge+at/O.locationSize*It)*lt,bt)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)v(O.location+ut,Y.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ut=0;ut<O.locationSize;ut++)S(O.location+ut,at/O.locationSize,ot,it,at*lt,at/O.locationSize*ut*lt,bt)}}else if(D!==void 0){let it=D[q];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(O.location,it);break;case 3:n.vertexAttrib3fv(O.location,it);break;case 4:n.vertexAttrib4fv(O.location,it);break;default:n.vertexAttrib1fv(O.location,it)}}}}T()}function w(){C();for(let R in i){let I=i[R];for(let L in I){let N=I[L];for(let z in N){let U=N[z];for(let D in U)c(U[D].object),delete U[D];delete N[z]}}delete i[R]}}function M(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let L in I){let N=I[L];for(let z in N){let U=N[z];for(let D in U)c(U[D].object),delete U[D];delete N[z]}}delete i[R.id]}function p(R){for(let I in i){let L=i[I];for(let N in L){let z=L[N];if(z[R.id]===void 0)continue;let U=z[R.id];for(let D in U)c(U[D].object),delete U[D];delete z[R.id]}}}function y(R){for(let I in i){let L=i[I],N=R.isInstancedMesh===!0?R.id:0,z=L[N];if(z!==void 0){for(let U in z){let D=z[U];for(let q in D)c(D[q].object),delete D[q];delete z[U]}delete L[N],Object.keys(L).length===0&&delete i[I]}}}function C(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function y0(n,t,e){let i;function s(o){i=o}function r(o,h){n.drawArrays(i,o,h),e.update(h,i,1)}function a(o,h,c){c!==0&&(n.drawArraysInstanced(i,o,h,c),e.update(h,i,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function M0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==ke&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let y=p===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==ri&&p!==li&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(Ot("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:x,maxSamples:w,samples:M}}function b0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Li,l=new Bt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,v=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{let T=r?0:i,S=T*4,x=v.clippingState||null;o.value=x,x=c(m,d,S,f);for(let w=0;w!==S;++w)x[w]=e[w];v.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=o.value,m!==!0||g===null){let v=f+_*4,T=d.matrixWorldInverse;l.getNormalMatrix(T),(g===null||g.length<v)&&(g=new Float32Array(v));for(let S=0,x=f;S!==_;++S,x+=4)a.copy(u[S]).applyMatrix4(T,l),a.normal.toArray(g,x),g[x+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Au=256,w0=3,S0=20,Xu=256,Yu=16,T0=3,A0=new V,E0=new se,Do=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=A0}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,_=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(t.background=o.getClearColor(E0));let g=new Ls(i,s,c);return g.position.copy(l),g.update(o,t),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=m,t.background=_,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Au,Ro(t))}_fromTexture(t,e){t.mapping===mn||t.mapping===Dn?this._setSize(t.image.length===0?Au:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=No(t,!1,!1),i=Math.log2(t)-w0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=No(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=R0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-T0)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Xu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function C0(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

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
	`)}function R0(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function P0(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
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
	`)}function I0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vr||f===xr)if(t.has(d)){let m=t.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Pr(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",h),l(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===vr||f===xr,_=f===mn||f===Dn;if(m||_){let g=e.get(d),v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new Do(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return m&&T&&T.height>0||_&&T&&o(T)?(i===null&&(i=new Do(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d,f){return f===vr?d.mapping=mn:f===xr&&(d.mapping=Dn),d}function o(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function L0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gi("WebGLRenderer: "+i+" extension not supported."),s}}}function N0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function c(m){let _=m.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let T=_!==null?_.count:g.count-1,S=g.count>=65535?rr:sr,x=new S(Math.ceil(T/3)*6,1),w=x.array;if(_!==null){let p=_.array;v=_.version;for(let y=0,C=0;y<T;y+=3){let b=p[y+0],R=p[y+1],I=p[y+2];w[C++]=b,w[C++]=R,w[C++]=R,w[C++]=I,w[C++]=I,w[C++]=b}}else{v=g.version;for(let p=0,y=0;p<T;p+=3){let C=p+0,b=p+1,R=p+2;w[y++]=C,w[y++]=b,w[y++]=b,w[y++]=R,w[y++]=R,w[y++]=C}}x.version=v;let M=r.get(m);M&&t.remove(M),r.set(m,x)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&o(_)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function D0(n,t,e){let i;function s(u){i=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function h(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function F0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U0(n,t,e){let i=new WeakMap,s=new oe;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(l);if(d===void 0||d.count!==u){let C=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let x=l.attributes.position.count*S,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*w*4*u),p=new jn(M,x,w,u);p.type=li,p.needsUpdate=!0;let y=S*4;for(let b=0;b<u;b++){let R=g[b],I=v[b],L=T[b],N=x*w*4*b;for(let z=0;z<R.count;z++){let U=z*y;f===!0&&(s.fromBufferAttribute(R,z),M[N+U+0]=s.x,M[N+U+1]=s.y,M[N+U+2]=s.z,M[N+U+3]=0),m===!0&&(s.fromBufferAttribute(I,z),M[N+U+4]=s.x,M[N+U+5]=s.y,M[N+U+6]=s.z,M[N+U+7]=0),_===!0&&(s.fromBufferAttribute(L,z),M[N+U+8]=s.x,M[N+U+9]=s.y,M[N+U+10]=s.z,M[N+U+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Ht(x,w)},i.set(l,d),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let m=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",h)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function k0(n,t,e,i,s){let r=new WeakMap;function a(h){let c=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var O0={[ql]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function B0(n,t,e,i,s,r){let a=new Se(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new Te;c.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new fe([0,2,0,0,2,0],2));let u=new Ke({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ee(c,u),f=new Ln(-1,1,1,-1,0,1),m=null,_=null,g=!1,v,T=null,S=[],x=!1,w=performance.now();this.setSize=function(M,p){a.setSize(M,p),l!==null&&l.setSize(M,p),o!==null&&o.setSize(M,p);for(let y=0;y<S.length;y++){let C=S[y];C.setSize&&C.setSize(M,p)}},this.setEffects=function(M){S=M,x=S.length>0&&S[0].isRenderPass===!0;let p=a.width,y=a.height;S.length>0&&l===null&&(l=new Se(p,y,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),o=new Se(p,y,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(b=>b.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new Di(p,y),r===!0&&(h.format=$i,h.type=ns)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(p,y),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(M,p){if(g||M.toneMapping===Zi&&S.length===0)return!1;if(T=p,p!==null){let y=p.width,C=p.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return x===!1&&M.setRenderTarget(a),v=M.toneMapping,M.toneMapping=Zi,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=v,g=!0;let p=performance.now(),y=(p-w)/1e3;w=p;let C=a,b=l;for(let R=0;R<S.length;R++){let I=S[R];I.enabled!==!1&&(I.render(M,b,C,y),I.needsSwap!==!1&&(C=b,b=b===l?o:l))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,u.defines={},te.getTransfer(m)===ce&&(u.defines.SRGB_TRANSFER="");let R=O0[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(T),M.render(d,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Ku=new ti,Zu=new Di(1,1),$u=new lr(1),Ju=new jn,ju=new Aa,Qu=new or,Eu=[],Cu=[],Ru=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Os(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uo(n,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function W0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),Ge(e,i)}}function q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Pu.set(i),n.uniformMatrix3fv(this.addr,!1,Pu),Ge(e,i)}}function X0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),Ge(e,i)}}function Y0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function J0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function ko(n){return n.version===0&&(n.compareFunction=oh,n.needsUpdate=!0),n}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ko(Zu):r=Ku,e.setTexture2D(t||r,s)}function ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ju,s)}function ng(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ko($u):r=Qu,e.setTextureCube(t||r,s)}function sg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ju,s)}function rg(n){switch(n){case 5126:return z0;case 35664:return V0;case 35665:return G0;case 35666:return H0;case 35674:return W0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return Y0;case 35667:case 35671:return K0;case 35668:case 35672:return Z0;case 35669:case 35673:return $0;case 5125:return J0;case 36294:return j0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(n,t){n.uniform1fv(this.addr,t)}function og(n,t){let e=Os(t,this.size,2);n.uniform2fv(this.addr,e)}function lg(n,t){let e=Os(t,this.size,3);n.uniform3fv(this.addr,e)}function hg(n,t){let e=Os(t,this.size,4);n.uniform4fv(this.addr,e)}function cg(n,t){let e=Os(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ug(n,t){let e=Os(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dg(n,t){let e=Os(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fg(n,t){n.uniform1iv(this.addr,t)}function pg(n,t){n.uniform2iv(this.addr,t)}function mg(n,t){n.uniform3iv(this.addr,t)}function gg(n,t){n.uniform4iv(this.addr,t)}function vg(n,t){n.uniform1uiv(this.addr,t)}function xg(n,t){n.uniform2uiv(this.addr,t)}function _g(n,t){n.uniform3uiv(this.addr,t)}function yg(n,t){n.uniform4uiv(this.addr,t)}function Mg(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ko(Zu):a=Ku;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function bg(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function wg(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ko($u):a=Qu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Sg(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function Tg(n){switch(n){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return hg;case 35674:return cg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return _g;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Sg}}var bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Lu(n,t){n.seq.push(t),n.map[t.id]=t}function Ag(n,t,e){let i=n.name,s=i.length;for(_h.lastIndex=0;;){let r=_h.exec(i),a=_h.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){Lu(e,h===void 0?new bh(l,n,t):new wh(l,n,t));break}else{let u=e.map[l];u===void 0&&(u=new Sh(l),Lu(e,u)),e=u}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Ag(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Nu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Eg=37297,Cg=0;function Rg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Du=new Bt;function Pg(n){te._getMatrix(Du,te.workingColorSpace,n);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case Qs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rg(n.getShaderSource(t),l)}else return r}function Ig(n,t){let e=Pg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lg={[ql]:"Linear",[Xl]:"Reinhard",[Yl]:"Cineon",[Kl]:"ACESFilmic",[$l]:"AgX",[Jl]:"Neutral",[Zl]:"Custom"};function Ng(n,t){let e=Lg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new V;function Dg(){te.getLuminanceCoefficients(Io);let n=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Ug(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function Rr(n){return n!==""}function Uu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(n){return n.replace(Og,Bg)}function Bg(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(zg,Vg)}function Vg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Gg={[fr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Hg(n){return Gg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wg={[Dn]:"ENVMAP_MODE_REFRACTION"};function qg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xg={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[su]:"ENVMAP_BLENDING_ADD"};function Yg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[n.combine]||"ENVMAP_BLENDING_NONE"}function Kg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Hg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=qg(e),u=Yg(e),d=Fg(e),f=Ug(r),m=s.createProgram(),_,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(_=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Th(a),a=Uu(a,e),a=ku(a,e),l=Th(l),l=Uu(l,e),l=ku(l,e),a=Ou(a),l=Ou(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===ei?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ei?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=v+_+a,S=v+g+l,x=Nu(s,s.VERTEX_SHADER,T),w=Nu(s,s.FRAGMENT_SHADER,S);s.attachShader(m,x),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(b){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(w)||"",N=R.trim(),z=I.trim(),U=L.trim(),D=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,x,w);else{let O=Fu(s,x,"vertex"),Y=Fu(s,w,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+O+`
`+Y)}else N!==""?Ot("WebGLProgram: Program Info Log:",N):(z===""||U==="")&&(q=!1);q&&(b.diagnostics={runnable:D,programLog:N,vertexShader:{log:z,prefix:_},fragmentShader:{log:U,prefix:g}})}s.deleteShader(x),s.deleteShader(w),p=new Us(s,m),y=kg(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Eg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}var Zg=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=Zg++,this.code=t,this.usedTimes=0}};function $g(n){return n===Un||n===Tr||n===Ar}function Jg(n,t,e,i,s,r){let a=new ir,l=new Ah,o=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return o.add(p),p===0?"uv":`uv${p}`}function m(p,y,C,b,R,I){let L=b.fog,N=R.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=t.get(p.envMap||z,U),q=d[p.type],O=i.precision;p.precision!==null&&(O=i.getMaxPrecision(p.precision),O!==p.precision&&Ot("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=Y!==void 0?Y.length:0,at=0;N.morphAttributes.position!==void 0&&(at=1),N.morphAttributes.normal!==void 0&&(at=2),N.morphAttributes.color!==void 0&&(at=3);let St,W,ot,lt;if(q){let yt=ji[q];St=yt.vertexShader,W=yt.fragmentShader}else{St=p.vertexShader,W=p.fragmentShader;let yt=l.getVertexShaderStage(p),Yt=l.getFragmentShaderStage(p);l.update(p,yt,Yt),ot=yt.id,lt=Yt.id}let bt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Dt=R.isInstancedMesh===!0,ge=R.isBatchedMesh===!0,It=!!p.map,ie=!!p.matcap,de=!!D,$t=de&&D.isPMREMTexture===!0,Oe=!!p.aoMap,Re=!!p.lightMap,gi=!!p.bumpMap&&p.wireframe===!1,Me=!!p.normalMap,Ti=!!p.displacementMap,Ye=!!p.emissiveMap,hi=!!p.metalnessMap,vi=!!p.roughnessMap,xi=p.anisotropy>0,B=p.clearcoat>0,_i=p.diffuseRoughness>0,be=p.dispersion>0,we=p.retroreflectivity>0,ft=p.iridescence>0,Be=p.sheen>0,Ft=p.transmission>0,Vt=xi&&!!p.anisotropyMap,P=B&&!!p.clearcoatMap,A=B&&!!p.clearcoatNormalMap,G=B&&!!p.clearcoatRoughnessMap,nt=_i&&!!p.diffuseRoughnessMap,tt=ft&&!!p.iridescenceMap,ct=ft&&!!p.iridescenceThicknessMap,pt=Be&&!!p.sheenColorMap,J=Be&&!!p.sheenRoughnessMap,j=!!p.specularMap,dt=!!p.specularColorMap,Tt=!!p.specularIntensityMap,F=Ft&&!!p.transmissionMap,$=Ft&&!!p.thicknessMap,st=!!p.gradientMap,ht=!!p.alphaMap,vt=p.alphaTest>0,_t=!!p.alphaHash,Ut=!!p.extensions,rt=Zi;p.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Xt=$t?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Pt={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:St,fragmentShader:W,defines:p.defines,customVertexShaderID:ot,customFragmentShaderID:lt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:ge,batchingColor:ge&&R._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&R.instanceColor!==null,instancingMorph:Dt&&R.morphTexture!==null,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:It,matcap:ie,envMap:de,envMapMode:de&&D.mapping,envMapPMREM:$t,envMapMaxLod:$t?Xt.length-1:null,envMapSize:$t?Xt[0].width:null,aoMap:Oe,lightMap:Re,bumpMap:gi,normalMap:Me,displacementMap:Ti,emissiveMap:Ye,normalMapObjectSpace:Me&&p.normalMapType===ou,normalMapTangentSpace:Me&&p.normalMapType===sh,packedNormalMap:Me&&p.normalMapType===sh&&$g(p.normalMap.format),metalnessMap:hi,roughnessMap:vi,anisotropy:xi,anisotropyMap:Vt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:_i,diffuseRoughnessMap:nt,dispersion:be,retroreflection:we,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:Be,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:j,specularColorMap:dt,specularIntensityMap:Tt,transmission:Ft,transmissionMap:F,thicknessMap:$,gradientMap:st,opaque:p.transparent===!1&&p.blending===Ds&&p.alphaToCoverage===!1,alphaMap:ht,alphaTest:vt,alphaHash:_t,combine:p.combine,mapUv:It&&f(p.map.channel),aoMapUv:Oe&&f(p.aoMap.channel),lightMapUv:Re&&f(p.lightMap.channel),bumpMapUv:gi&&f(p.bumpMap.channel),normalMapUv:Me&&f(p.normalMap.channel),displacementMapUv:Ti&&f(p.displacementMap.channel),emissiveMapUv:Ye&&f(p.emissiveMap.channel),metalnessMapUv:hi&&f(p.metalnessMap.channel),roughnessMapUv:vi&&f(p.roughnessMap.channel),anisotropyMapUv:Vt&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:dt&&f(p.specularColorMap.channel),specularIntensityMapUv:Tt&&f(p.specularIntensityMap.channel),transmissionMapUv:F&&f(p.transmissionMap.channel),thicknessMapUv:$&&f(p.thicknessMap.channel),alphaMapUv:ht&&f(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||xi),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(It||ht),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&Me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:at,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&p.map.isVideoTexture===!0&&te.getTransfer(p.map.colorSpace)===ce,decodeVideoTextureEmissive:Ye&&p.emissiveMap.isVideoTexture===!0&&te.getTransfer(p.emissiveMap.colorSpace)===ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ne,flipSided:p.side===Ue,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ut&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&p.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pt.vertexUv1s=o.has(1),Pt.vertexUv2s=o.has(2),Pt.vertexUv3s=o.has(3),o.clear(),Pt}function _(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)y.push(C),y.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(y,p),v(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function v(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let y=d[p.type],C;if(y){let b=ji[y];C=yu.clone(b.uniforms)}else C=p.uniforms;return C}function S(p,y){let C=c.get(y);return C!==void 0?++C.usedTimes:(C=new Kg(n,y,p,s),h.push(C),c.set(y,C)),C}function x(p){if(--p.usedTimes===0){let y=h.indexOf(p);h[y]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function w(p){l.remove(p)}function M(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:T,acquireProgram:S,releaseProgram:x,releaseShaderCache:w,programs:h,dispose:M}}function jg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Qg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,m,_,g,v){let T=n[t];return T===void 0?(T={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:v},n[t]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=m,T.materialVariant=a(d),T.groupOrder=_,T.renderOrder=d.renderOrder,T.z=g,T.group=v),t++,T}function o(d,f,m,_,g,v,T){T.reversedDepth===!0&&(g=-g);let S=l(d,f,m,_,g,v);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):e.push(S)}function h(d,f,m,_,g,v){let T=l(d,f,m,_,g,v);m.transmission>0?i.unshift(T):m.transparent===!0?s.unshift(T):e.unshift(T)}function c(d,f){e.length>1&&e.sort(d||Qg),i.length>1&&i.sort(f||zu),s.length>1&&s.sort(f||zu)}function u(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:u,sort:c}}function tv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Vu,n.set(i,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ev(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new se};break;case"SpotLight":e={position:new V,direction:new V,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var nv=0;function sv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rv(n){let t=new ev,e=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Gt,a=new Gt;function l(h){let c=0,u=0,d=0,f=0,m=0,_=0,g=0,v=0,T=0,S=0,x=0,w=0,M=0,p=0,y=0,C=0;h.sort(sv);for(let R=0,I=h.length;R<I;R++){let L=h[R],N=L.color,z=L.intensity,U=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Un?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=N.r*z,u+=N.g*z,d+=N.b*z;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,Y=e.get(L);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=D;let it=O.getViewportCount();for(let at=0;at<it;at++)i.sunShadowMatrix[_+at]=O.getMatrix(at),i.sunShadowCascade[_+at]=O._cascadeData[at];_+=it,m++}i.sun[f]=q,f++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,Y=e.get(L);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=q,g++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(N).multiplyScalar(z),q.distance=U,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[T]=q;let O=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,O.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[T]=O.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.spotShadow[T]=Y,i.spotShadowMap[T]=D,p++}T++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(N).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=q,S++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let O=L.shadow,Y=e.get(L);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,i.pointShadow[v]=Y,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=L.shadow.matrix,M++}i.point[v]=q,v++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[x]=q,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let b=i.hash;(b.sunLength!==f||b.directionalLength!==g||b.pointLength!==v||b.spotLength!==T||b.rectAreaLength!==S||b.hemiLength!==x||b.numSunShadows!==m||b.numDirectionalShadows!==w||b.numPointShadows!==M||b.numSpotShadows!==p||b.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=g,i.spot.length=T,i.rectArea.length=S,i.point.length=v,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,b.sunLength=f,b.directionalLength=g,b.pointLength=v,b.spotLength=T,b.rectAreaLength=S,b.hemiLength=x,b.numSunShadows=m,b.numDirectionalShadows=w,b.numPointShadows=M,b.numSpotShadows=p,b.numSpotMaps=y,i.version=nv++)}function o(h,c){let u=0,d=0,f=0,m=0,_=0,g=0,v=c.matrixWorldInverse;for(let T=0,S=h.length;T<S;T++){let x=h[T];if(x.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(v),u++}else if(x.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),d++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),m++}else if(x.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(v),a.identity(),r.copy(x.matrixWorld),r.premultiply(v),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(v),f++}else if(x.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(v),g++}}}return{setup:l,setupView:o,state:i}}function Gu(n){let t=new rv(n),e=[],i=[],s=[];function r(u){c.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){i.push(u)}function o(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function av(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Gu(n),t.set(s,[l])):r>=a.length?(l=new Gu(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,hv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],cv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Hu=new Gt,Cr=new V,yh=new V;function uv(n,t,e){let i=new ts,s=new Ht,r=new Ht,a=new oe,l=new Pa,o=new Ia,h={},c=e.maxTextureSize,u={[Yi]:Ue,[Ue]:Yi,[Ne]:Ne},d=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Te;m.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let v=this.type;this.render=function(M,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Hc&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let C=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(is),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=v!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=M.length;N<z;N++){let U=M[N],D=U.shadow;if(D===void 0){Ot("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let q=D.getFrameExtents();s.multiply(q),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/q.x),s.x=r.x*q.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/q.y),s.y=r.y*q.y,D.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ns){if(U.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Se(s.x,s.y,{format:Un,type:Ze,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Di(s.x,s.y,li),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=Hi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=me,D.map.depthTexture.magFilter=me}else U.isPointLight?(D.map=new Pr(s.x),D.map.depthTexture=new lr(s.x,pi)):(D.map=new Se(s.x,s.y),D.map.depthTexture=new Di(s.x,s.y,pi)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=Hi,this.type===fr?(D.map.depthTexture.compareFunction=O?ah:rh,D.map.depthTexture.minFilter=Ie,D.map.depthTexture.magFilter=Ie):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=me,D.map.depthTexture.magFilter=me);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Y=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,y);let it=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let at=0;at<Y;at++){let St=D.getCamera(at);if(U.isPointLight){let W=D.camera,ot=D.matrix,lt=U.distance||W.far;lt!==W.far&&(W.far=lt,W.updateProjectionMatrix()),Cr.setFromMatrixPosition(U.matrixWorld),W.position.copy(Cr),yh.copy(W.position),yh.add(hv[at]),W.up.copy(cv[at]),W.lookAt(yh),W.updateMatrixWorld(),ot.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Hu.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Hu,W.coordinateSystem,W.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,at),n.clear();else{at===0&&(n.setRenderTarget(D.map),n.clear());let W=D.getViewport(at);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(a)}i=D.getFrustum(at),x(p,y,St,U,it,this.type)}D.isPointLightShadow!==!0&&this.type===Ns&&T(D,y),D.needsUpdate=!1}v=this.type,g.needsUpdate=!1,n.setRenderTarget(C,b,R)};function T(M,p){let y=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Se(s.x,s.y,{format:Un,type:Ze}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,y,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,y,f,_,null)}function S(M,p,y,C){let b=null,R=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=y.isPointLight===!0?o:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=b.uuid,L=p.uuid,N=h[I];N===void 0&&(N={},h[I]=N);let z=N[L];z===void 0&&(z=b.clone(),N[L]=z,p.addEventListener("dispose",w)),b=z}if(b.visible=p.visible,b.wireframe=p.wireframe,C===Ns?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=y}return b}function x(M,p,y,C,b,R){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Ns)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let N=t.update(M),z=M.material;if(Array.isArray(z)){let U=N.groups;for(let D=0,q=U.length;D<q;D++){let O=U[D],Y=z[O.materialIndex];if(Y&&Y.visible){let it=S(M,Y,C,R);M.onBeforeShadow(n,M,p,y,N,it,O),n.renderBufferDirect(y,null,N,it,M,O),M.onAfterShadow(n,M,p,y,N,it,O)}}}else if(z.visible){let U=S(M,z,C,R);M.onBeforeShadow(n,M,p,y,N,U,null),n.renderBufferDirect(y,null,N,U,M,null),M.onAfterShadow(n,M,p,y,N,U,null)}}let L=M.children;for(let N=0,z=L.length;N<z;N++)x(L[N],p,y,C,b,R)}function w(M){M.target.removeEventListener("dispose",w);for(let y in h){let C=h[y],b=M.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function dv(n,t){function e(){let F=!1,$=new oe,st=null,ht=new oe(0,0,0,0);return{setMask:function(vt){st!==vt&&!F&&(n.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){F=vt},setClear:function(vt,_t,Ut,rt,Xt){Xt===!0&&(vt*=rt,_t*=rt,Ut*=rt),$.set(vt,_t,Ut,rt),ht.equals($)===!1&&(n.clearColor(vt,_t,Ut,rt),ht.copy($))},reset:function(){F=!1,st=null,ht.set(-1,0,0,0)}}}function i(){let F=!1,$=!1,st=null,ht=null,vt=null;return{setReversed:function(_t){if($!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let rt=vt;vt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(_t){_t?ut(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(_t){st!==_t&&!F&&(n.depthMask(_t),st=_t)},setFunc:function(_t){if($&&(_t=xu[_t]),ht!==_t){switch(_t){case pa:n.depthFunc(n.NEVER);break;case ma:n.depthFunc(n.ALWAYS);break;case ga:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case va:n.depthFunc(n.EQUAL);break;case xa:n.depthFunc(n.GEQUAL);break;case _a:n.depthFunc(n.GREATER);break;case ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=_t}},setLocked:function(_t){F=_t},setClear:function(_t){vt!==_t&&(vt=_t,$&&(_t=1-_t),n.clearDepth(_t))},reset:function(){F=!1,st=null,ht=null,vt=null,$=!1}}}function s(){let F=!1,$=null,st=null,ht=null,vt=null,_t=null,Ut=null,rt=null,Xt=null;return{setTest:function(Pt){F||(Pt?ut(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Pt){$!==Pt&&!F&&(n.stencilMask(Pt),$=Pt)},setFunc:function(Pt,yt,Yt){(st!==Pt||ht!==yt||vt!==Yt)&&(n.stencilFunc(Pt,yt,Yt),st=Pt,ht=yt,vt=Yt)},setOp:function(Pt,yt,Yt){(_t!==Pt||Ut!==yt||rt!==Yt)&&(n.stencilOp(Pt,yt,Yt),_t=Pt,Ut=yt,rt=Yt)},setLocked:function(Pt){F=Pt},setClear:function(Pt){Xt!==Pt&&(n.clearStencil(Pt),Xt=Pt)},reset:function(){F=!1,$=null,st=null,ht=null,vt=null,_t=null,Ut=null,rt=null,Xt=null}}}let r=new e,a=new i,l=new s,o={},h=new WeakMap,c={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,v=null,T=null,S=null,x=null,w=null,M=null,p=null,y=new se(0,0,0),C=0,b=!1,R=null,I=null,L=null,N=null,z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,q=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=q>=2);let Y=null,it={},at=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),W=new oe().fromArray(at),ot=new oe().fromArray(St);function lt(F,$,st,ht){let vt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(F,_t),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<st;Ut++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D($+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return _t}let bt={};bt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ut(n.DEPTH_TEST),a.setFunc(Ts),Me(!1),Ti(Vl),ut(n.CULL_FACE),Re(is);function ut(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function Dt(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function ge(F,$){return F===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[F]===$?!1:(n.bindFramebuffer(F,$),d[F]=$,!0)}function It(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),d[F]||null}function ie(F,$){let st=m,ht=!1;if(F){st=f.get($),st===void 0&&(st=[],f.set($,st));let vt=F.textures;if(st.length!==vt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ut=vt.length;_t<Ut;_t++)st[_t]=n.COLOR_ATTACHMENT0+_t;st.length=vt.length,ht=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ht=!0);ht&&n.drawBuffers(st)}function de(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let $t={[Ki]:n.FUNC_ADD,[Wc]:n.FUNC_SUBTRACT,[qc]:n.FUNC_REVERSE_SUBTRACT};$t[Xc]=n.MIN,$t[Wa]=n.MAX;let Oe={[pr]:n.ZERO,[Fi]:n.ONE,[qa]:n.SRC_COLOR,[mr]:n.SRC_ALPHA,[jc]:n.SRC_ALPHA_SATURATE,[$c]:n.DST_COLOR,[Kc]:n.DST_ALPHA,[Yc]:n.ONE_MINUS_SRC_COLOR,[gr]:n.ONE_MINUS_SRC_ALPHA,[Jc]:n.ONE_MINUS_DST_COLOR,[Zc]:n.ONE_MINUS_DST_ALPHA,[Qc]:n.CONSTANT_COLOR,[tu]:n.ONE_MINUS_CONSTANT_COLOR,[eu]:n.CONSTANT_ALPHA,[iu]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(F,$,st,ht,vt,_t,Ut,rt,Xt,Pt){if(F===is){g===!0&&(Dt(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),F!==Nn){if(F!==v||Pt!==b){if((T!==Ki||w!==Ki)&&(n.blendEquation(n.FUNC_ADD),T=Ki,w=Ki),Pt)switch(F){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pn:n.blendFunc(n.ONE,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:kt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gl:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",F);break}S=null,x=null,M=null,p=null,y.set(0,0,0),C=0,v=F,b=Pt}return}vt=vt||$,_t=_t||st,Ut=Ut||ht,($!==T||vt!==w)&&(n.blendEquationSeparate($t[$],$t[vt]),T=$,w=vt),(st!==S||ht!==x||_t!==M||Ut!==p)&&(n.blendFuncSeparate(Oe[st],Oe[ht],Oe[_t],Oe[Ut]),S=st,x=ht,M=_t,p=Ut),(rt.equals(y)===!1||Xt!==C)&&(n.blendColor(rt.r,rt.g,rt.b,Xt),y.copy(rt),C=Xt),v=F,b=!1}function gi(F,$){F.side===Ne?Dt(n.CULL_FACE):ut(n.CULL_FACE);let st=F.side===Ue;$&&(st=!st),Me(st),F.blending===Ds&&F.transparent===!1?Re(is):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;l.setTest(ht),ht&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),hi(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function Ti(F){F!==Vc?(ut(n.CULL_FACE),F!==I&&(F===Vl?n.cullFace(n.BACK):F===Gc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),I=F}function Ye(F){F!==L&&(D&&n.lineWidth(F),L=F)}function hi(F,$,st){F?(ut(n.POLYGON_OFFSET_FILL),(N!==$||z!==st)&&(N=$,z=st,a.getReversed()&&($=-$,st=-st),n.polygonOffset($,st))):Dt(n.POLYGON_OFFSET_FILL)}function vi(F){F?ut(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function xi(F){F===void 0&&(F=n.TEXTURE0+U-1),Y!==F&&(n.activeTexture(F),Y=F)}function B(F,$,st){st===void 0&&(Y===null?st=n.TEXTURE0+U-1:st=Y);let ht=it[st];ht===void 0&&(ht={type:void 0,texture:void 0},it[st]=ht),(ht.type!==F||ht.texture!==$)&&(Y!==st&&(n.activeTexture(st),Y=st),n.bindTexture(F,$||bt[F]),ht.type=F,ht.texture=$)}function _i(){let F=it[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(F){kt("WebGLState:",F)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(F){kt("WebGLState:",F)}}function ft(){try{n.texSubImage2D(...arguments)}catch(F){kt("WebGLState:",F)}}function Be(){try{n.texSubImage3D(...arguments)}catch(F){kt("WebGLState:",F)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(F){kt("WebGLState:",F)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){kt("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){kt("WebGLState:",F)}}function A(){try{n.texStorage3D(...arguments)}catch(F){kt("WebGLState:",F)}}function G(){try{n.texImage2D(...arguments)}catch(F){kt("WebGLState:",F)}}function nt(){try{n.texImage3D(...arguments)}catch(F){kt("WebGLState:",F)}}function tt(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function ct(F,$){u[F]!==$&&(n.pixelStorei(F,$),u[F]=$)}function pt(F){W.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function J(F){ot.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ot.copy(F))}function j(F,$){let st=h.get($);st===void 0&&(st=new WeakMap,h.set($,st));let ht=st.get(F);ht===void 0&&(ht=n.getUniformBlockIndex($,F.name),n.uniformBlockBinding($,ht,ht),st.set(F,ht))}function dt(F,$,st){let vt=h.get($).get(F);o[vt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,st),o[vt]=st)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},Y=null,it={},d={},o={},f=new WeakMap,m=[],_=null,g=!1,v=null,T=null,S=null,x=null,w=null,M=null,p=null,y=new se(0,0,0),C=0,b=!1,R=null,I=null,L=null,N=null,z=null,W.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ut,disable:Dt,bindFramebuffer:ge,getBoundFramebuffer:It,drawBuffers:ie,useProgram:de,setBlending:Re,setMaterial:gi,setFlipSided:Me,setCullFace:Ti,setLineWidth:Ye,setPolygonOffset:hi,setScissorTest:vi,activeTexture:xi,bindTexture:B,unbindTexture:_i,compressedTexImage2D:be,compressedTexImage3D:we,texImage2D:G,texImage3D:nt,pixelStorei:ct,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:P,texStorage3D:A,texSubImage2D:ft,texSubImage3D:Be,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Vt,scissor:pt,viewport:J,reset:Tt}}function fv(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,c=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,A){return g?new OffscreenCanvas(P,A):er("canvas")}function T(P,A,G){let nt=1,tt=Vt(P);if((tt.width>G||tt.height>G)&&(nt=G/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(nt*tt.width),pt=Math.floor(nt*tt.height);d===void 0&&(d=v(ct,pt));let J=A?v(ct,pt):d;return J.width=ct,J.height=pt,J.getContext("2d").drawImage(P,0,0,ct,pt),Ot("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+pt+")."),J}else return"data"in P&&Ot("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function S(P){return P.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function x(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,A,G,nt,tt,ct=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),G===n.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),A===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),G===n.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),G===n.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),A===n.RGBA){let j=ct?Qs:te.getTransfer(tt);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=j===ce?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),G===n.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(P,A){let G;return P?A===null||A===pi||A===ns?G=n.DEPTH24_STENCIL8:A===li?G=n.DEPTH32F_STENCIL8:A===Fn&&(G=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===ns?G=n.DEPTH_COMPONENT24:A===li?G=n.DEPTH_COMPONENT32F:A===Fn&&(G=n.DEPTH_COMPONENT16),G}function y(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==me&&P.minFilter!==Ie?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=new WeakRef(P);i.get(P).__ref=A,m.add(A),_.register(P,A,A)}function b(P){let A=i.get(P).__ref;A!==void 0&&(m.delete(A),_.unregister(A))}function R(P){L(P.target)}function I(P){N(P.target)}function L(P){P.removeEventListener("dispose",R),b(P),U(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",I),b(P),q(P)}function z(){for(let P of m){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):L(A))}m.clear(),u.clear()}function U(P){let A=i.get(P);if(A.__webglInit===void 0)return;let G=P.source,nt=f.get(G);if(nt){let tt=nt[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&D(P),Object.keys(nt).length===0&&f.delete(G)}i.remove(P)}function D(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let G=P.source,nt=f.get(G);delete nt[A.__cacheKey],a.memory.textures--}function q(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&L(G),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let ct=0;ct<A.__webglFramebuffer[tt].length;ct++)n.deleteFramebuffer(A.__webglFramebuffer[tt][ct]);else n.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)n.deleteFramebuffer(A.__webglFramebuffer[tt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let nt=P.textures;for(let tt=0,ct=nt.length;tt<ct;tt++){let pt=i.get(nt[tt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(nt[tt])}i.remove(P)}let O=0;function Y(){O=0}function it(){return O}function at(P){O=P}function St(){let P=O;return P>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function W(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ot(P,A){let G=i.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let nt=P.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(G,P,A);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function lt(P,A){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Re(G,P,A);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function bt(P,A){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Re(G,P,A);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function ut(P,A){let G=i.get(P);if(P.version>0&&G.__version!==P.version){gi(G,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let Dt={[As]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},ge={[me]:n.NEAREST,[Xa]:n.NEAREST_MIPMAP_NEAREST,[Ql]:n.NEAREST_MIPMAP_LINEAR,[Ie]:n.LINEAR,[ru]:n.LINEAR_MIPMAP_NEAREST,[gn]:n.LINEAR_MIPMAP_LINEAR},It={[hu]:n.NEVER,[oh]:n.ALWAYS,[cu]:n.LESS,[rh]:n.LEQUAL,[uu]:n.EQUAL,[ah]:n.GEQUAL,[du]:n.GREATER,[fu]:n.NOTEQUAL};function ie(P,A){let G=A.magFilter,nt=A.minFilter;if(A.type===li&&A.format!==Hi&&A.format!==$i&&t.has("OES_texture_float_linear")===!1&&((G!==me||nt!==me&&nt!==Xa)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=me,nt=nt!==me&&nt!==Ie&&A.mipmaps.length>0?Xa:me),n.texParameteri(P,n.TEXTURE_WRAP_S,Dt[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Dt[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Dt[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ge[G]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ge[nt]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,It[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===me||A.minFilter!==Ql&&A.minFilter!==gn||A.type===li&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function de(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",R),C(A));let nt=A.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let ct=W(A);if(ct!==P.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[ct].usedTimes++;let pt=tt[P.__cacheKey];pt!==void 0&&(tt[P.__cacheKey].usedTimes--,pt.usedTimes===0&&D(A)),P.__cacheKey=ct,P.__webglTexture=tt[ct].texture}return G}function $t(P,A,G){return Math.floor(Math.floor(P/G)/A)}function Oe(P,A,G,nt){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,nt,A.data);else{ct.sort((Tt,F)=>Tt.start-F.start);let pt=0;for(let Tt=1;Tt<ct.length;Tt++){let F=ct[pt],$=ct[Tt],st=F.start+F.count,ht=$t($.start,A.width,4),vt=$t(F.start,A.width,4);$.start<=st+1&&ht===vt&&$t($.start+$.count-1,A.width,4)===ht?F.count=Math.max(F.count,$.start+$.count-F.start):(++pt,ct[pt]=$)}ct.length=pt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Tt=0,F=ct.length;Tt<F;Tt++){let $=ct[Tt],st=Math.floor($.start/4),ht=Math.ceil($.count/4),vt=st%A.width,_t=Math.floor(st/A.width),Ut=ht,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,vt,_t,Ut,rt,G,nt,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function Re(P,A,G){let nt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=n.TEXTURE_3D);let tt=de(P,A),ct=A.source;e.bindTexture(nt,P.__webglTexture,n.TEXTURE0+G);let pt=i.get(ct);if(ct.version!==pt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let rt=te.getPrimaries(te.workingColorSpace),Xt=A.colorSpace===vn?null:te.getPrimaries(A.colorSpace),Pt=A.colorSpace===vn||rt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let j=T(A.image,!1,s.maxTextureSize);j=Ft(A,j);let dt=r.convert(A.format,A.colorSpace),Tt=r.convert(A.type),F=M(A.internalFormat,dt,Tt,A.normalized,A.colorSpace,A.isVideoTexture);ie(nt,A);let $,st=A.mipmaps,ht=A.isVideoTexture!==!0,vt=pt.__version===void 0||tt===!0,_t=ct.dataReady,Ut=y(A,j);if(A.isDepthTexture)F=p(A.format===$i,A.type),vt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,F,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,F,j.width,j.height,0,dt,Tt,null));else if(A.isDataTexture)if(st.length>0){ht&&vt&&e.texStorage2D(n.TEXTURE_2D,Ut,F,st[0].width,st[0].height);for(let rt=0,Xt=st.length;rt<Xt;rt++)$=st[rt],ht?_t&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,dt,Tt,$.data):e.texImage2D(n.TEXTURE_2D,rt,F,$.width,$.height,0,dt,Tt,$.data);A.generateMipmaps=!1}else ht?(vt&&e.texStorage2D(n.TEXTURE_2D,Ut,F,j.width,j.height),_t&&Oe(A,j,dt,Tt)):e.texImage2D(n.TEXTURE_2D,0,F,j.width,j.height,0,dt,Tt,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,F,st[0].width,st[0].height,j.depth);for(let rt=0,Xt=st.length;rt<Xt;rt++)if($=st[rt],A.format!==ke)if(dt!==null)if(ht){if(_t)if(A.layerUpdates.size>0){let Pt=fh($.width,$.height,A.format,A.type);for(let yt of A.layerUpdates){let Yt=$.data.subarray(yt*Pt/$.data.BYTES_PER_ELEMENT,(yt+1)*Pt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,yt,$.width,$.height,1,dt,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,j.depth,dt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,F,$.width,$.height,j.depth,0,$.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,j.depth,dt,Tt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,F,$.width,$.height,j.depth,0,dt,Tt,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ht&&vt&&e.texStorage2D(n.TEXTURE_2D,Ut,F,st[0].width,st[0].height);for(let rt=0,Xt=st.length;rt<Xt;rt++)$=st[rt],A.format!==ke?dt!==null?ht?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,F,$.width,$.height,0,$.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?_t&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,dt,Tt,$.data):e.texImage2D(n.TEXTURE_2D,rt,F,$.width,$.height,0,dt,Tt,$.data)}else if(A.isDataArrayTexture)if(ht){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,F,j.width,j.height,j.depth),_t)if(A.layerUpdates.size>0){let rt=fh(j.width,j.height,A.format,A.type);for(let Xt of A.layerUpdates){let Pt=j.data.subarray(Xt*rt/j.data.BYTES_PER_ELEMENT,(Xt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,j.width,j.height,1,dt,Tt,Pt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,Tt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,dt,Tt,j.data);else if(A.isData3DTexture)ht?(vt&&e.texStorage3D(n.TEXTURE_3D,Ut,F,j.width,j.height,j.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,Tt,j.data)):e.texImage3D(n.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,dt,Tt,j.data);else if(A.isFramebufferTexture){if(vt)if(ht)e.texStorage2D(n.TEXTURE_2D,Ut,F,j.width,j.height);else{let rt=j.width,Xt=j.height;for(let Pt=0;Pt<Ut;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,F,rt,Xt,0,dt,Tt,null),rt>>=1,Xt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),u.add(A),rt.onpaint=Yt=>{let De=Yt.changedElements;for(let Ai of u)De.includes(Ai.image)&&(Ai.needsUpdate=!0)},rt.requestPaint();return}let Xt;try{Xt=rt.getElementImageDefaultSize(j)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;rt.requestPaint();return}let Pt=Math.ceil(Xt.width),yt=Math.ceil(Xt.height);if(Pt===0||yt===0)return;(vt||P.__width!==Pt||P.__height!==yt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,yt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Pt,P.__height=yt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Pt,height:yt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ht&&vt){let rt=Vt(st[0]);e.texStorage2D(n.TEXTURE_2D,Ut,F,rt.width,rt.height)}for(let rt=0,Xt=st.length;rt<Xt;rt++)$=st[rt],ht?_t&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,dt,Tt,$):e.texImage2D(n.TEXTURE_2D,rt,F,dt,Tt,$);A.generateMipmaps=!1}else if(ht){if(vt){let rt=Vt(j);e.texStorage2D(n.TEXTURE_2D,Ut,F,rt.width,rt.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Tt,j)}else e.texImage2D(n.TEXTURE_2D,0,F,dt,Tt,j);S(A)&&A.mipmapsAutoUpdate===!0&&x(nt),pt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function gi(P,A,G){if(A.image.length!==6)return;let nt=de(P,A),tt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let ct=i.get(tt);if(tt.version!==ct.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let pt=te.getPrimaries(te.workingColorSpace),J=A.colorSpace===vn?null:te.getPrimaries(A.colorSpace),j=A.colorSpace===vn||pt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=A.isCompressedTexture||A.image[0].isCompressedTexture,Tt=A.image[0]&&A.image[0].isDataTexture,F=[];for(let yt=0;yt<6;yt++)!dt&&!Tt?F[yt]=T(A.image[yt],!0,s.maxCubemapSize):F[yt]=Tt?A.image[yt].image:A.image[yt],F[yt]=Ft(A,F[yt]);let $=F[0],st=r.convert(A.format,A.colorSpace),ht=r.convert(A.type),vt=M(A.internalFormat,st,ht,A.normalized,A.colorSpace),_t=A.isVideoTexture!==!0,Ut=ct.__version===void 0||nt===!0,rt=tt.dataReady,Xt=y(A,$);ie(n.TEXTURE_CUBE_MAP,A);let Pt;if(A.isDepthTexture){if(vt=p(A.format===$i,A.type),Ut)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,$.width,$.height);else for(let yt=0;yt<6;yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,$.width,$.height,0,st,ht,null)}else if(dt){_t&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,vt,$.width,$.height);for(let yt=0;yt<6;yt++){Pt=F[yt].mipmaps;for(let Yt=0;Yt<Pt.length;Yt++){let De=Pt[Yt];A.format!==ke?st!==null?_t?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,De.width,De.height,st,De.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,vt,De.width,De.height,0,De.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,0,0,De.width,De.height,st,ht,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt,vt,De.width,De.height,0,st,ht,De.data)}}}else{if(Pt=A.mipmaps,_t&&Ut){Pt.length>0&&Xt++;let yt=Vt(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,vt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){_t?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,F[yt].width,F[yt].height,st,ht,F[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,F[yt].width,F[yt].height,0,st,ht,F[yt].data);for(let Yt=0;Yt<Pt.length;Yt++){let Ai=Pt[Yt].image[yt].image;_t?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,Ai.width,Ai.height,st,ht,Ai.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,vt,Ai.width,Ai.height,0,st,ht,Ai.data)}}else{_t?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,st,ht,F[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,st,ht,F[yt]);for(let Yt=0;Yt<Pt.length;Yt++){let De=Pt[Yt];_t?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,0,0,st,ht,De.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Yt+1,vt,st,ht,De.image[yt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ct.__version=tt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Me(P,A,G,nt,tt,ct){let pt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),j=M(G.internalFormat,pt,J,G.normalized,G.colorSpace),dt=i.get(A),Tt=i.get(G);if(Tt.__renderTarget=A,!dt.__hasExternalTextures){let F=Math.max(1,A.width>>ct),$=Math.max(1,A.height>>ct);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,j,F,$,A.depth,0,pt,J,null):e.texImage2D(tt,ct,j,F,$,0,pt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ft(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,tt,Tt.__webglTexture,0,we(A)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,tt,Tt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ti(P,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let nt=A.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ct=p(A.stencilBuffer,tt),pt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),ct,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ct,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,P)}else{let nt=A.textures;for(let tt=0;tt<nt.length;tt++){let ct=nt[tt],pt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),j=M(ct.internalFormat,pt,J,ct.normalized,ct.colorSpace);ft(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),j,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),j,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,j,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(P,A,G){let nt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(A.depthTexture);tt.__renderTarget=A;let ct=nt?A.depthTexture.image[0]:A.depthTexture.image;(!tt.__webglTexture||ct.width!==A.width||ct.height!==A.height)&&(ct.width=A.width,ct.height=A.height,A.depthTexture.needsUpdate=!0),nt?ut(A.depthTexture,0):ot(A.depthTexture,0);let pt=tt.__webglTexture,J=we(A),j=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,dt=A.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hi)ft(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,pt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,pt,0);else if(A.depthTexture.format===$i)ft(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,pt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hi(P){let A=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=nt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ye(A.__webglFramebuffer[nt],P,nt);else P.texture.mipmaps.length>0?Ye(A.__webglFramebuffer[0],P,0):Ye(A.__webglFramebuffer,P,0);else if(G){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=n.createRenderbuffer(),Ti(A.__webglDepthbuffer[nt],P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ti(A.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vi(P,A,G){let nt=i.get(P);A!==void 0&&Me(nt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&hi(P)}function xi(P){let A=P.texture,G=i.get(P),nt=i.get(A);P.addEventListener("dispose",I),C(P);let tt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=A.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<A.mipmaps.length;j++)G.__webglFramebuffer[J][j]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pt)for(let J=0,j=tt.length;J<j;J++){let dt=i.get(tt[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let j=tt[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let dt=r.convert(j.format,j.colorSpace),Tt=r.convert(j.type),F=M(j.internalFormat,dt,Tt,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),$=we(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ti(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Me(G.__webglFramebuffer[J][j],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Me(G.__webglFramebuffer[J],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(A)?x(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,j=tt.length;J<j;J++){let dt=tt[J],Tt=i.get(dt),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Tt.__webglTexture),ie(F,dt),Me(G.__webglFramebuffer,P,dt,n.COLOR_ATTACHMENT0+J,F,0),S(dt)&&x(F)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),ie(J,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Me(G.__webglFramebuffer[j],P,A,n.COLOR_ATTACHMENT0,J,j);else Me(G.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,J,0);S(A)?x(J):A.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&hi(P)}function B(P){let A=P.textures;for(let G=0,nt=A.length;G<nt;G++){let tt=A[G];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let ct=w(P),pt=i.get(tt).__webglTexture;e.bindTexture(ct,pt),x(ct),e.unbindTexture()}}}let _i=[];function be(P){if(P.samples>0){if(ft(P)===!1){let A=P.textures,G=P.width,nt=P.height,tt=n.COLOR_BUFFER_BIT,ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(P),J=A.length>1;if(J)for(let dt=0;dt<A.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<A.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=i.get(A[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,G,nt,0,0,G,nt,tt,n.NEAREST),o===!0&&(_i.length=0,_i.push(n.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&_i.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_i))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<A.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=i.get(A[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function ft(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Be(P){let A=a.render.frame;c.get(P)!==A&&(c.set(P,A),P.update())}function Ft(P,A){let G=P.colorSpace,nt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Jn&&G!==vn&&(te.getTransfer(G)===ce?(nt!==ke||tt!==ri)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",G)),A}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=St,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=at,this.setTexture2D=ot,this.setTexture2DArray=lt,this.setTexture3D=bt,this.setTextureCube=ut,this.rebindTextures=vi,this.setupRenderTarget=xi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=hi,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ft,this.dispose=z}function pv(n,t){function e(i,s=vn){let r,a=te.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_r)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===th)return n.BYTE;if(i===eh)return n.SHORT;if(i===Fn)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Ze)return n.HALF_FLOAT;if(i===nh)return n.ALPHA;if(i===yr)return n.RGB;if(i===ke)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===ss)return n.RED;if(i===$a)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===Ja)return n.RG_INTEGER;if(i===Fs)return n.RGBA_INTEGER;if(i===Mr||i===br||i===wr||i===Sr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ja||i===Qa||i===to||i===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===io||i===no||i===so||i===ro||i===ao||i===Tr||i===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===io||i===no)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===so)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ro)return r.COMPRESSED_R11_EAC;if(i===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Tr)return r.COMPRESSED_RG11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lo||i===ho||i===co||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===_o||i===yo||i===Mo||i===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_o)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wo||i===So||i===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wo)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ao||i===Eo||i===Ar||i===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Ch,v={},T=e.getContextAttributes(),S=null,x=null,w=[],M=[],p=new Ht,y=null,C=null,b=new Xe;b.viewport=new oe;let R=new Xe;R.viewport=new oe;let I=[b,R],L=new Ga,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ot=w[W];return ot===void 0&&(ot=new Rs,w[W]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(W){let ot=w[W];return ot===void 0&&(ot=new Rs,w[W]=ot),ot.getGripSpace()},this.getHand=function(W){let ot=w[W];return ot===void 0&&(ot=new Rs,w[W]=ot),ot.getHandSpace()};function U(W){let ot=M.indexOf(W.inputSource);if(ot===-1)return;let lt=w[ot];lt!==void 0&&(lt.update(W.inputSource,W.frame,h||a),lt.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",q);for(let W=0;W<w.length;W++){let ot=M[W];ot!==null&&(M[W]=null,w[W].disconnect(ot))}N=null,z=null,g.reset();for(let W in v)delete v[W];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,x=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",q),T.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,bt=null,ut=null;T.depth&&(ut=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=T.stencil?$i:Hi,bt=T.stencil?ns:pi);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Se(d.textureWidth,d.textureHeight,{format:ke,type:ri,depthTexture:new Di(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let lt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Se(f.framebufferWidth,f.framebufferHeight,{format:ke,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(W){for(let ot=0;ot<W.removed.length;ot++){let lt=W.removed[ot],bt=M.indexOf(lt);bt>=0&&(M[bt]=null,w[bt].disconnect(lt))}for(let ot=0;ot<W.added.length;ot++){let lt=W.added[ot],bt=M.indexOf(lt);if(bt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=M.length){M.push(lt),bt=Dt;break}else if(M[Dt]===null){M[Dt]=lt,bt=Dt;break}if(bt===-1)break}let ut=w[bt];ut&&ut.connect(lt)}}function O(W,ot){ot===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ot.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ot=W.near,lt=W.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),L.near=R.near=b.near=ot,L.far=R.far=b.far=lt,(N!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,z=L.far),L.layers.mask=W.layers.mask|6,b.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let bt=W.parent,ut=L.cameras;O(L,bt);for(let Dt=0;Dt<ut.length;Dt++)O(ut[Dt],bt);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,L,bt)};function Y(W,ot,lt){lt===null?W.matrix.copy(ot.matrixWorld):(W.matrix.copy(lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ot.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ot.projectionMatrix),W.projectionMatrixInverse.copy(ot.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=wa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(W){o=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(W){return v[W]};let it=null;function at(W,ot){if(c=ot.getViewerPose(h||a),m=ot,c!==null){let lt=c.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let bt=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,bt=!0);for(let It=0;It<lt.length;It++){let ie=lt[It],de=null;if(f!==null)de=f.getViewport(ie);else{let Oe=u.getViewSubImage(d,ie);de=Oe.viewport,It===0&&(t.setRenderTargetTextures(x,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(x))}let $t=I[It];$t===void 0&&($t=new Xe,$t.layers.enable(It),$t.viewport=new oe,I[It]=$t),$t.matrix.fromArray(ie.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ie.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(de.x,de.y,de.width,de.height),It===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),bt===!0&&L.cameras.push($t)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let It=u.getDepthInformation(lt[0]);It&&It.isValid&&It.texture&&g.init(It,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let It=0;It<lt.length;It++){let ie=lt[It].camera;if(ie){let de=v[ie];de||(de=new hr,v[ie]=de);let $t=u.getCameraImage(ie);de.sourceTexture=$t}}}}for(let lt=0;lt<w.length;lt++){let bt=M[lt],ut=w[lt];bt!==null&&ut!==void 0&&ut.update(bt,ot,h||a)}it&&it(W,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}let St=new Wu;St.setAnimationLoop(at),this.setAnimationLoop=function(W){it=W},this.dispose=function(){}}},vv=new Gt,td=new Bt;td.set(-1,0,0,0,1,0,0,0,1);function xv(n,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function i(g,v){v.color.getRGB(g.fogColor.value,ch(n)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,T,S,x){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),u(g,v)):v.isMeshPhongMaterial?(r(g,v),c(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),d(g,v),v.isMeshPhysicalMaterial&&f(g,v,x)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),_(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(a(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?o(g,v,T,S):v.isSpriteMaterial?h(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Ue&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Ue&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let T=t.get(v),S=T.envMap,x=T.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(td),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function a(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function o(g,v,T,S){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*T,g.scale.value=S*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function u(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function d(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function f(g,v,T){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ue&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function _(g,v){let T=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(n,t,e,i){let s={},r={};function a(T,S){let x=S.program;i.uniformBlockBinding(T,x,s[T.id])}function l(T,S){let x=s[T.id];x===void 0&&(m(T),x=o(T),s[T.id]=x,T.addEventListener("dispose",g));let w=S.program;i.updateUBOMapping(T,w);let M=t.render.frame;r[T.id]!==M&&(h(T),r[T.id]=M)}function o(T){let S=n.createBuffer(),x=T.__size,w=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function h(T){let S=s[T.id],x=T.uniforms,w=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,p=x.length;M<p;M++){let y=x[M];if(Array.isArray(y))for(let C=0,b=y.length;C<b;C++)c(y[C],M,C,w);else c(y,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(T,S,x,w){if(d(T,S,x,w)===!0){let M=T.__offset,p=T.value;if(Array.isArray(p)){let y=0;for(let C=0;C<p.length;C++){let b=p[C],R=_(b,!0);u(b,T.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,T.__data)}}function u(T,S,x){typeof T=="number"||typeof T=="boolean"?S[x]=T:T.isMatrix3?(S[x]=T.elements[0],S[x+1]=T.elements[1],S[x+2]=T.elements[2],S[x+3]=0,S[x+4]=T.elements[3],S[x+5]=T.elements[4],S[x+6]=T.elements[5],S[x+7]=0,S[x+8]=T.elements[6],S[x+9]=T.elements[7],S[x+10]=T.elements[8],S[x+11]=0):ArrayBuffer.isView(T)?S.set(T.subarray(0,S.length-x),x):T.toArray(S,x)}function d(T,S,x,w){let M=T.value,p=S+"_"+x;if(Array.isArray(M)){w[p]===void 0&&(w[p]=[]);let y=w[p],C=!1;for(let b=0;b<M.length;b++)f(M[b],y,b)===!0&&(C=!0);return C}return f(M,w,p)}function f(T,S,x){if(S[x]===void 0)return typeof T=="number"||typeof T=="boolean"?S[x]=T:ArrayBuffer.isView(T)?S[x]=T.slice():S[x]=T.clone(),!0;{let w=S[x];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return S[x]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(w.equals(T)===!1)return w.copy(T),!0}}return!1}function m(T){let S=T.uniforms,x=0,w=16;for(let p=0,y=S.length;p<y;p++){let C=Array.isArray(S[p])?S[p]:[S[p]];for(let b=0,R=C.length;b<R;b++){let I=C[b],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(S[p])||Array.isArray(I.value),z=x;for(let D=0,q=L.length;D<q;D++){let O=L[D],Y=_(O,N),it=x%w,at=it%Y.boundary,St=it+at;x+=at,St!==0&&w-St<Y.storage&&(x+=w-St),D===0&&(z=x),x+=Y.storage}let U=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new U((x-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let M=x%w;return M>0&&(x+=w-M),T.__size=x,T.__cache={},this}function _(T,S){let x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=16,x.storage=48):T.isMatrix4?(x.boundary=16,x.storage=64):T.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(x.boundary=16,x.storage=T.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",T),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(T){let S=T.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function v(){for(let T in s)n.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:v}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Mv(){return Ji===null&&(Ji=new dn(yv,16,16,Un,Ze),Ji.name="DFG_LUT",Ji.minFilter=Ie,Ji.magFilter=Ie,Ji.wrapS=Vi,Ji.wrapT=Vi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Fo=class{constructor(t={}){let{canvas:e=mu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=f,g=new Set([Fs,Ja,$a]),v=new Set([ri,pi,Fn,ns,Ka,Za]),T=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,p=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,I=null,L=null,N=null,z=null;this._outputColorSpace=si;let U=0,D=0,q=null,O=-1,Y=null,it=new oe,at=new oe,St=null,W=new se(0),ot=0,lt=e.width,bt=e.height,ut=1,Dt=null,ge=null,It=new oe(0,0,lt,bt),ie=new oe(0,0,lt,bt),de=!1,$t=new ts,Oe=new Ca,Re=!1,gi=!1,Me=new Gt,Ti=new V,Ye=new oe,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vi=!1;function xi(){return q===null?ut:1}let B=i;function _i(E,k){return e.getContext(E,k)}let be,we,ft,Be,Ft,Vt,P,A,G,nt,tt,ct,pt,J,j,dt,Tt,F,$,st,ht,vt,_t;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),B===null){let k="webgl2";if(B=_i(k,E),B===null)throw _i(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),kt("WebGLRenderer: "+E.message),E}function Ut(){be=new L0(B),be.init(),ht=new pv(B,be),we=new M0(B,be,t,ht),ft=new dv(B,be),we.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),L=B.createFramebuffer(),N=B.createFramebuffer(),z=B.createFramebuffer(),Be=new F0(B),Ft=new jg,Vt=new fv(B,be,ft,Ft,we,ht,Be),P=new I0(b),A=new Df(B),vt=new _0(B,A),G=new N0(B,A,Be,vt),nt=new k0(B,G,A,vt,Be),F=new U0(B,we,Vt),j=new b0(Ft),tt=new Jg(b,P,be,we,vt,j),ct=new xv(b,Ft),pt=new tv,J=new av(be),Tt=new x0(b,P,ft,nt,m,o),dt=new uv(b,nt,we),_t=new _v(B,Be,we,ft),$=new y0(B,be,Be),st=new D0(B,be,Be),Be.programs=tt.programs,b.capabilities=we,b.extensions=be,b.properties=Ft,b.renderLists=pt,b.shadowMap=dt,b.state=ft,b.info=Be}_!==ri&&(C=new B0(_,e.width,e.height,l,s,r));let rt=new Rh(b,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(lt,bt,!1))},this.getSize=function(E){return E.set(lt,bt)},this.setSize=function(E,k,K=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=E,bt=k,e.width=Math.floor(E*ut),e.height=Math.floor(k*ut),K===!0&&(e.style.width=E+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(lt*ut,bt*ut).floor()},this.setDrawingBufferSize=function(E,k,K){lt=E,bt=k,ut=K,e.width=Math.floor(E*K),e.height=Math.floor(k*K),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(_===ri){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,k,K,H){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,k,K,H),ft.viewport(it.copy(It).multiplyScalar(xi()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,k,K,H){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,k,K,H),ft.scissor(at.copy(ie).multiplyScalar(xi()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){ft.setScissorTest(de=E)},this.setOpaqueSort=function(E){Dt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,K=!0){let H=0;if(E){let X=!1;if(q!==null){let mt=q.texture.format;X=g.has(mt)}if(X){let mt=q.texture.type,At=v.has(mt),gt=Tt.getClearColor(),wt=Tt.getClearAlpha(),Nt=gt.r,zt=gt.g,Qt=gt.b;At?(T[0]=Nt,T[1]=zt,T[2]=Qt,T[3]=wt,B.clearBufferuiv(B.COLOR,0,T)):(S[0]=Nt,S[1]=zt,S[2]=Qt,S[3]=wt,B.clearBufferiv(B.COLOR,0,S))}else H|=B.COLOR_BUFFER_BIT}k&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),Tt.dispose(),pt.dispose(),J.dispose(),Vt.dispose(),Ft.dispose(),P.dispose(),nt.dispose(),G.dispose(),vt.dispose(),_t.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",rc),rt.removeEventListener("sessionend",ac),Hn.stop()};function Xt(E){E.preventDefault(),lh("WebGLRenderer: Context Lost."),R=!0}function Pt(){lh("WebGLRenderer: Context Restored."),R=!1;let E=Be.autoReset,k=dt.enabled,K=dt.autoUpdate,H=dt.needsUpdate,X=dt.type;Ut(),Be.autoReset=E,dt.enabled=k,dt.autoUpdate=K,dt.needsUpdate=H,dt.type=X}function yt(E){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){let k=E.target;k.removeEventListener("dispose",Yt),De(k)}function De(E){Ai(E),Ft.remove(E)}function Ai(E){let k=Ft.get(E).programs;k!==void 0&&(k.forEach(function(K){tt.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,K,H,X,mt){k===null&&(k=hi);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=Vd(E,k,K,H,X);ft.setMaterial(H,At);let wt=K.index,Nt=1;if(H.wireframe===!0){if(wt=G.getWireframeAttribute(K),wt===void 0)return;Nt=2}let zt=K.drawRange,Qt=K.attributes.position,Ct=zt.start*Nt,Jt=(zt.start+zt.count)*Nt;mt!==null&&(Ct=Math.max(Ct,mt.start*Nt),Jt=Math.min(Jt,(mt.start+mt.count)*Nt)),wt!==null?(Ct=Math.max(Ct,0),Jt=Math.min(Jt,wt.count)):Qt!=null&&(Ct=Math.max(Ct,0),Jt=Math.min(Jt,Qt.count));let Pe=Jt-Ct;if(Pe<0||Pe===1/0)return;vt.setup(X,H,gt,K,wt);let ve,pe=$;if(wt!==null&&(ve=A.get(wt),pe=st,pe.setIndex(ve)),X.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*xi()),pe.setMode(B.LINES)):pe.setMode(B.TRIANGLES);else if(X.isLine){let $e=H.linewidth;$e===void 0&&($e=1),ft.setLineWidth($e*xi()),X.isLineSegments?pe.setMode(B.LINES):X.isLineLoop?pe.setMode(B.LINE_LOOP):pe.setMode(B.LINE_STRIP)}else X.isPoints?pe.setMode(B.POINTS):X.isSprite&&pe.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(be.get("WEBGL_multi_draw"))pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let $e=X._multiDrawStarts,Et=X._multiDrawCounts,ni=X._multiDrawCount,le=wt?A.get(wt).bytesPerElement:1,Wn=Ft.get(H).currentProgram.getUniforms();for(let Je=0;Je<ni;Je++)Wn.setValue(B,"_gl_DrawID",Je),pe.render($e[Je]/le,Et[Je])}else if(X.isInstancedMesh)pe.renderInstances(Ct,Pe,X.count);else if(K.isInstancedBufferGeometry){let $e=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Et=Math.min(K.instanceCount,$e);pe.renderInstances(Ct,Pe,Et)}else pe.render(Ct,Pe)};function sc(E,k,K,H){I!==null&&E.isNodeMaterial&&I.setObject(H,E),Re===!0&&j.setState(E,K,!1),E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,Ys(E,k,H),E.side=Yi,E.needsUpdate=!0,Ys(E,k,H),E.side=Ne):Ys(E,k,H)}this.compile=function(E,k,K=null){K===null&&(K=E),I!==null&&I.renderStart(E,k,K),M=J.get(K),M.init(k),y.push(M),K.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),E!==K&&E.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),gi=this.localClippingEnabled,Re=j.init(this.clippingPlanes,gi),Re===!0&&j.setGlobalState(this.clippingPlanes,k),I!==null&&dt.render(M.state.shadowsArray,K,k);let H=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];sc(gt,K,k,X),H.add(gt)}else sc(mt,K,k,X),H.add(mt)}),M=y.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(E,k,K=null){let H=this.compile(E,k,K);return new Promise(X=>{function mt(){if(H.forEach(function(At){let wt=Ft.get(At).currentProgram;(wt===void 0||wt.isReady())&&H.delete(At)}),H.size===0){X(E);return}setTimeout(mt,10)}be.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let hl=null;function Bd(E){hl&&hl(E)}function rc(){Hn.stop()}function ac(){Hn.start()}let Hn=new Wu;Hn.setAnimationLoop(Bd),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(E){hl=E,rt.setAnimationLoop(E),E===null?Hn.stop():Hn.start()},rt.addEventListener("sessionstart",rc),rt.addEventListener("sessionend",ac),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(E,k);let K=rt.enabled===!0&&rt.isPresenting===!0,H=C!==null&&(q===null||K)&&C.begin(b,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,k,q),M=J.get(E,y.length),M.init(k),M.state.textureUnits=Vt.getTextureUnits(),y.push(M),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Oe.setFromArrayCamera(k):$t.setFromProjectionMatrix(Me,Mi,k.reversedDepth),gi=this.localClippingEnabled,Re=j.init(this.clippingPlanes,gi),w=pt.get(E,p.length),w.init(),p.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=b.xr.getDepthSensingMesh();At!==null&&cl(At,k,-1/0,b.sortObjects)}cl(E,k,0,b.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),b.sortObjects===!0&&w.sort(Dt,ge),vi=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,vi&&Tt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Re===!0&&j.beginShadows();let X=M.state.shadowsArray;if(dt.render(X,E,k),Re===!0&&j.endShadows(),(H&&C.hasRenderPass())===!1){let At=w.opaque,gt=w.transmissive;if(M.setupLights(),k.isArrayCamera){let wt=k.cameras;if(gt.length>0)for(let Nt=0,zt=wt.length;Nt<zt;Nt++){let Qt=wt[Nt];lc(At,gt,E,Qt)}vi&&Tt.render(E);for(let Nt=0,zt=wt.length;Nt<zt;Nt++){let Qt=wt[Nt];oc(w,E,Qt,Qt.viewport)}}else gt.length>0&&lc(At,gt,E,k),vi&&Tt.render(E),oc(w,E,k)}q!==null&&D===0&&(Vt.updateMultisampleRenderTarget(q),Vt.updateRenderTargetMipmap(q)),H&&C.end(b),E.isScene===!0&&E.onAfterRender(b,E,k),vt.resetDefaultState(),O=-1,Y=null,y.pop(),y.length>0?(M=y[y.length-1],Vt.setTextureUnits(M.state.textureUnits),Re===!0&&j.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,I!==null&&I.renderEnd()};function cl(E,k,K,H){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let At=k.isArrayCamera?Oe:$t;if(!E.frustumCulled||E.intersectsFrustum(At)){H&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);let gt=nt.update(E),wt=E.material;wt.visible&&w.push(E,gt,wt,K,Ye.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let At=k.isArrayCamera?Oe:$t;if(!E.frustumCulled||E.intersectsFrustum(At)){let gt=nt.update(E),wt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ye.copy(gt.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(wt)){let Nt=gt.groups;for(let zt=0,Qt=Nt.length;zt<Qt;zt++){let Ct=Nt[zt],Jt=wt[Ct.materialIndex];Jt&&Jt.visible&&w.push(E,gt,Jt,K,Ye.z,Ct,k)}}else wt.visible&&w.push(E,gt,wt,K,Ye.z,null,k)}}}let mt=E.children;for(let At=0,gt=mt.length;At<gt;At++)cl(mt[At],k,K,H)}function oc(E,k,K,H){let{opaque:X,transmissive:mt,transparent:At}=E;M.setupLightsView(K),Re===!0&&j.setGlobalState(b.clippingPlanes,K),H&&ft.viewport(it.copy(H)),X.length>0&&kr(X,k,K),mt.length>0&&kr(mt,k,K),At.length>0&&kr(At,k,K),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function lc(E,k,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ct=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Se(1,1,{generateMipmaps:!0,type:Ct?Ze:ri,minFilter:gn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let mt=M.state.transmissionRenderTarget[H.id],At=H.viewport||it;mt.setSize(At.z*b.transmissionResolutionScale,At.w*b.transmissionResolutionScale);let gt=b.getRenderTarget(),wt=b.getActiveCubeFace(),Nt=b.getActiveMipmapLevel();b.setRenderTarget(mt),b.getClearColor(W),ot=b.getClearAlpha(),ot<1&&b.setClearColor(16777215,.5),b.clear(),vi&&Tt.render(K);let zt=b.toneMapping;b.toneMapping=Zi;let Qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Re===!0&&j.setGlobalState(b.clippingPlanes,H),kr(E,K,H),Vt.updateMultisampleRenderTarget(mt),Vt.updateRenderTargetMipmap(mt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Jt=0,Pe=k.length;Jt<Pe;Jt++){let ve=k[Jt],{object:pe,geometry:$e,material:Et,group:ni}=ve;if(Et.side===Ne&&pe.layers.test(H.layers)){let le=Et.side;Et.side=Ue,Et.needsUpdate=!0,hc(pe,K,H,$e,Et,ni),Et.side=le,Et.needsUpdate=!0,Ct=!0}}Ct===!0&&(Vt.updateMultisampleRenderTarget(mt),Vt.updateRenderTargetMipmap(mt))}b.setRenderTarget(gt,wt,Nt),b.setClearColor(W,ot),Qt!==void 0&&(H.viewport=Qt),b.toneMapping=zt}function kr(E,k,K){let H=k.isScene===!0?k.overrideMaterial:null;for(let X=0,mt=E.length;X<mt;X++){let At=E[X],{object:gt,geometry:wt,group:Nt}=At,zt=At.material;zt.allowOverride===!0&&H!==null&&(zt=H),gt.layers.test(K.layers)&&hc(gt,k,K,wt,zt,Nt)}}function hc(E,k,K,H,X,mt){I!==null&&X.isNodeMaterial&&I.setObject(E,X),E.onBeforeRender(b,k,K,H,X,mt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(b,k,K,H,E,mt),X.transparent===!0&&X.side===Ne&&X.forceSinglePass===!1?(X.side=Ue,X.needsUpdate=!0,b.renderBufferDirect(K,k,H,X,E,mt),X.side=Yi,X.needsUpdate=!0,b.renderBufferDirect(K,k,H,X,E,mt),X.side=Ne):b.renderBufferDirect(K,k,H,X,E,mt),E.onAfterRender(b,k,K,H,X,mt)}function cc(E){let k=0;for(let K of E)K.texture!==null&&k++;return k}function Ys(E,k,K){k.isScene!==!0&&(k=hi);let H=Ft.get(E),X=M.state.lights,mt=M.state.shadowsArray,At=X.state.version,gt=tt.getParameters(E,X.state,mt,k,K,M.state.lightProbeGridArray),wt=tt.getProgramCacheKey(gt),Nt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=P.get(E.envMap||H.environment,zt),H.envMapRotation=H.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Yt),Nt=new Map,H.programs=Nt,H.programVariants=new Map);let Qt=Nt.get(wt);if(Qt!==void 0){if(H.currentProgram===Qt&&H.lightsStateVersion===At)return dc(E,gt),Qt}else gt.uniforms=tt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,K,gt),E.onBeforeCompile(gt,b),Qt=tt.acquireProgram(gt,wt),Nt.set(wt,Qt),H.uniforms=gt.uniforms;let Ct=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=j.uniform),dc(E,gt),H.needsLights=Hd(E),H.lightsStateVersion=At,H.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=cc(M.state.lightProbeGridArray),H.currentProgram=Qt,H.uniformsList=null,Qt}function zd(E,k,K,H,X){let mt=Ft.get(E),At=mt.currentProgram.id+","+H+","+X,gt=mt.programVariants.get(At);return gt===void 0?(gt=Ys(E,k,K),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=X),gt}function uc(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Us.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function dc(E,k){let K=Ft.get(E);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Vd(E,k,K,H,X){k.isScene!==!0&&(k=hi),Vt.resetTextureUnits();let mt=k.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,gt=q===null?b.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:te.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=P.get(H.envMap||At,wt),zt=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qt=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!K.morphAttributes.position,Jt=!!K.morphAttributes.normal,Pe=!!K.morphAttributes.color,ve=Zi;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ve=b.toneMapping);let pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$e=pe!==void 0?pe.length:0,Et=Ft.get(H),ni=M.state.lights;if(Re===!0&&(gi===!0||E!==Y)){let xe=E===Y&&H.id===O;j.setState(H,E,xe)}let le=!1,Wn=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==ni.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Nt||H.fog===!0&&Et.fog!==mt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==j.numPlanes||Et.numIntersection!==j.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==Qt||Et.morphTargets!==Ct||Et.morphNormals!==Jt||Et.morphColors!==Pe||Et.morphTargetsCount!==$e||Et.numLightProbeGrids!==cc(M.state.lightProbeGridArray)?le=!0:(Et.outputColorSpace!==gt||Et.toneMapping!==ve)&&(Wn=!0):(le=!0,Et.__version=H.version);let Je=Et.currentProgram;(le===!0||Wn===!0)&&(Je=Wn===!0?zd(H,k,X,gt,ve):Ys(H,k,X),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Je,Et));let Or=!1,Mn=!1,qn=!1,ae=Je.getUniforms(),qe=Et.uniforms;if(ft.useProgram(Je.program)&&(Or=!0,Mn=!0,qn=!0),H.id!==O&&(O=H.id,Mn=!0),Or||Y!==E){ft.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ae.setValue(B,"projectionMatrix",E.projectionMatrix),ae.setValue(B,"viewMatrix",E.matrixWorldInverse);let ze=ae.map.cameraPosition;ze!==void 0&&ze.setValue(B,Ti.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&ae.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Mn=!0,qn=!0)}if(Et.needsLights&&(ni.state.sunShadowMap.length>0&&ae.setValue(B,"sunShadowMap",ni.state.sunShadowMap,Vt),ni.state.directionalShadowMap.length>0&&ae.setValue(B,"directionalShadowMap",ni.state.directionalShadowMap,Vt),ni.state.spotShadowMap.length>0&&ae.setValue(B,"spotShadowMap",ni.state.spotShadowMap,Vt),ni.state.pointShadowMap.length>0&&ae.setValue(B,"pointShadowMap",ni.state.pointShadowMap,Vt)),X.isSkinnedMesh){ae.setOptional(B,X,"bindMatrix"),ae.setOptional(B,X,"bindMatrixInverse");let xe=X.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ae.setValue(B,"boneTexture",xe.boneTexture,Vt))}X.isBatchedMesh&&(ae.setOptional(B,X,"batchingTexture"),ae.setValue(B,"batchingTexture",X._matricesTexture,Vt),ae.setOptional(B,X,"batchingIdTexture"),ae.setValue(B,"batchingIdTexture",X._indirectTexture,Vt),ae.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ae.setValue(B,"batchingColorTexture",X._colorsTexture,Vt));let Ei=K.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&F.update(X,K,Je),(Mn||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,ae.setValue(B,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(qe.envMapIntensity.value=k.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Mv()),Mn){if(ae.setValue(B,"toneMappingExposure",b.toneMappingExposure),Et.needsLights&&Gd(qe,qn),mt&&H.fog===!0&&ct.refreshFogUniforms(qe,mt),ct.refreshMaterialUniforms(qe,H,ut,bt,M.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let xe=x,ze=0;for(let Oi of M.state.lightProbeGridArray)Oi.texture!==null&&(xe.textures[ze]=Oi.texture,xe.min[ze]=Oi.boundingBox.min,xe.max[ze]=Oi.boundingBox.max,xe.resolution[ze]=Oi.resolution,xe.intensity[ze]=Oi.intensity,ze++);for(let Oi in xe)xe[Oi].length=ze;qe.probesSH.value=xe.textures,qe.probesMin.value=xe.min,qe.probesMax.value=xe.max,qe.probesResolution.value=xe.resolution,qe.probesIntensity.value=xe.intensity}Us.upload(B,uc(Et),qe,Vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Us.upload(B,uc(Et),qe,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(B,"center",X.center),ae.setValue(B,"modelViewMatrix",X.modelViewMatrix),ae.setValue(B,"normalMatrix",X.normalMatrix),ae.setValue(B,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let xe=H.uniformsGroups;for(let ze=0,Oi=xe.length;ze<Oi;ze++){let pc=xe[ze];_t.update(pc,Je),_t.bind(pc,Je)}}return Je}function Gd(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Hd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,k,K){let H=Ft.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(E.texture).__webglTexture=k,Ft.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let K=Ft.get(E);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,K=0){q=E,U=k,D=K;let H=null,X=!1,mt=!1;if(E){let gt=Ft.get(E);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),it.copy(E.viewport),at.copy(E.scissor),St=E.scissorTest,ft.viewport(it),ft.scissor(at),ft.setScissorTest(St),O=-1;return}else if(gt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Vt.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(gt.__boundDepthTexture!==zt){if(zt!==null&&Ft.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Nt=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?H=Nt[k][K]:H=Nt[k],X=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?H=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[K]:H=Nt,it.copy(E.viewport),at.copy(E.scissor),St=E.scissorTest}else it.copy(It).multiplyScalar(ut).round(),at.copy(ie).multiplyScalar(ut).round(),St=de;if(K!==0&&(H=L),ft.bindFramebuffer(B.FRAMEBUFFER,H)&&ft.drawBuffers(E,H),ft.viewport(it),ft.scissor(at),ft.setScissorTest(St),X){let gt=Ft.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,gt.__webglTexture,K)}else if(mt){let gt=k;for(let wt=0;wt<E.textures.length;wt++){let Nt=Ft.get(E.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Nt.__webglTexture,K,gt)}}else if(E!==null&&K!==0){let gt=Ft.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,K)}O=-1};function fc(E){let k=Ft.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=we.textureFormatReadable(E.format),k.__typeReadable=we.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,K,H,X,mt,At,gt=0){if(!(E&&E.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Nt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,wt);try{let zt=E.textures[gt],Qt=zt.format,Ct=zt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Jt=fc(zt);if(Jt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-H&&K>=0&&K<=E.height-X&&B.readPixels(k,K,H,X,ht.convert(Qt),ht.convert(Ct),mt)}finally{ft.bindFramebuffer(B.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,k,K,H,X,mt,At,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(k>=0&&k<=E.width-H&&K>=0&&K<=E.height-X){let Nt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,wt);let zt=E.textures[gt],Qt=zt.format,Ct=zt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Jt=fc(zt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels(k,K,H,X,ht.convert(Qt),ht.convert(Ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(B.READ_FRAMEBUFFER,Nt);let ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vu(B,ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Pe),B.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,K=0){let H=Math.pow(2,-K),X=Math.floor(E.image.width*H),mt=Math.floor(E.image.height*H),At=k!==null?k.x:0,gt=k!==null?k.y:0;Vt.setTexture2D(E,0),ft.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,At,gt,X,mt),ft.unbindTexture()},this.copyTextureToTexture=function(E,k,K=null,H=null,X=0,mt=0){let At,gt,wt,Nt,zt,Qt,Ct,Jt,Pe,ve=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(K!==null)At=K.max.x-K.min.x,gt=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Nt=K.min.x,zt=K.min.y,Qt=K.isBox3?K.min.z:0;else{let ae=Math.pow(2,-X);At=Math.floor(E.width*ae),gt=Math.floor(E.height*ae),E.isDataArrayTexture?wt=ve.depth:E.isData3DTexture?wt=Math.floor(ve.depth*ae):wt=1,Nt=0,zt=0,Qt=0}H!==null?(Ct=H.x,Jt=H.y,Pe=H.z):(Ct=0,Jt=0,Pe=0);let pe=ht.convert(k.format),$e=ht.convert(k.type),Et;k.isData3DTexture?(Vt.setTexture3D(k,0),Et=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Et=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Et=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let ni=ft.getParameter(B.UNPACK_ROW_LENGTH),le=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),Wn=ft.getParameter(B.UNPACK_SKIP_PIXELS),Je=ft.getParameter(B.UNPACK_SKIP_ROWS),Or=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Nt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,zt),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let Mn=E.isDataArrayTexture||E.isData3DTexture,qn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let ae=Ft.get(E),qe=Ft.get(k),Ei=Ft.get(ae.__renderTarget),xe=Ft.get(qe.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Ei.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ze=0;ze<wt;ze++)Mn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,X,Qt+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(k).__webglTexture,mt,Pe+ze)),B.blitFramebuffer(Nt,zt,Nt+At,zt+gt,Ct,Jt,Ct+At,Jt+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ft.has(E)){let ae=Ft.get(E),qe=Ft.get(k);ft.bindFramebuffer(B.READ_FRAMEBUFFER,N),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Ei=0;Ei<wt;Ei++)Mn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ae.__webglTexture,X,Qt+Ei):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ae.__webglTexture,X),qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.__webglTexture,mt,Pe+Ei):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qe.__webglTexture,mt),X!==0?B.blitFramebuffer(Nt,zt,Nt+At,zt+gt,Ct,Jt,Ct+At,Jt+gt,B.COLOR_BUFFER_BIT,B.NEAREST):qn?B.copyTexSubImage3D(Et,mt,Ct,Jt,Pe+Ei,Nt,zt,At,gt):B.copyTexSubImage2D(Et,mt,Ct,Jt,Nt,zt,At,gt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Et,mt,Ct,Jt,Pe,At,gt,wt,pe,$e,ve.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,mt,Ct,Jt,Pe,ve.width,ve.height,wt,pe,ve.data):B.texSubImage3D(Et,mt,Ct,Jt,Pe,At,gt,wt,pe,$e,ve):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,Ct,Jt,At,gt,pe,$e,ve.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,Ct,Jt,ve.width,ve.height,pe,ve.data):B.texSubImage2D(B.TEXTURE_2D,mt,Ct,Jt,At,gt,pe,$e,ve);ft.pixelStorei(B.UNPACK_ROW_LENGTH,ni),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Wn),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Je),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,Or),mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),ft.unbindTexture()},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){U=0,D=0,q=null,ft.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Fh=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},et=(n,t,e)=>(Fh(n,t,"read from private field"),e?e.call(n):t.get(n)),Ui=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},ki=(n,t,e,i)=>(Fh(n,t,"write to private field"),i?i.call(n,e):t.set(n,e),e),bv=(n,t,e,i)=>({set _(s){ki(n,t,s,e)},get _(){return et(n,t,i)}}),ai=(n,t,e)=>(Fh(n,t,"access private method"),e),re=new Uint8Array(8),tn=new DataView(re.buffer),He=n=>[(n%256+256)%256],he=n=>(tn.setUint16(0,n,!1),[re[0],re[1]]),wv=n=>(tn.setInt16(0,n,!1),[re[0],re[1]]),id=n=>(tn.setUint32(0,n,!1),[re[1],re[2],re[3]]),Rt=n=>(tn.setUint32(0,n,!1),[re[0],re[1],re[2],re[3]]),Sv=n=>(tn.setInt32(0,n,!1),[re[0],re[1],re[2],re[3]]),Dr=n=>(tn.setUint32(0,Math.floor(n/2**32),!1),tn.setUint32(4,n,!1),[re[0],re[1],re[2],re[3],re[4],re[5],re[6],re[7]]),Uh=n=>(tn.setInt16(0,2**8*n,!1),[re[0],re[1]]),Qi=n=>(tn.setInt32(0,2**16*n,!1),[re[0],re[1],re[2],re[3]]),Ph=n=>(tn.setInt32(0,2**30*n,!1),[re[0],re[1],re[2],re[3]]),wi=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},zo=n=>n&&n[n.length-1],kh=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},xn=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},nd=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},sd=nd(0),rd=n=>[Qi(n[0]),Qi(n[1]),Ph(n[2]),Qi(n[3]),Qi(n[4]),Ph(n[5]),Qi(n[6]),Qi(n[7]),Ph(n[8])];var Vs=n=>n>=0&&n<2**32,We=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),Ce=(n,t,e,i,s)=>We(n,[He(t),id(e),i??[]],s),Tv=n=>{let t=512;return n.fragmented?We("ftyp",[wi("iso5"),Rt(t),wi("iso5"),wi("iso6"),wi("mp41")]):We("ftyp",[wi("isom"),Rt(t),wi("isom"),n.holdsAvc?wi("avc1"):[],wi("mp41")])},Ih=n=>({type:"mdat",largeSize:n});var Av=(n,t,e=!1)=>We("moov",null,[Ev(t,n),...n.map(i=>Cv(i,t)),e?rx(n):null]),Ev=(n,t)=>{let e=xn(Math.max(0,...t.filter(a=>a.samples.length>0).map(a=>{let l=kh(a.samples);return l.presentationTimestamp+l.duration})),Dh),i=Math.max(...t.map(a=>a.id))+1,s=!Vs(n)||!Vs(e),r=s?Dr:Rt;return Ce("mvhd",+s,0,[r(n),r(n),Rt(Dh),r(e),Qi(1),Uh(1),Array(10).fill(0),rd(sd),Array(24).fill(0),Rt(i)])},Cv=(n,t)=>We("trak",null,[Rv(n,t),Pv(n,t)]),Rv=(n,t)=>{let e=kh(n.samples),i=xn(e?e.presentationTimestamp+e.duration:0,Dh),s=!Vs(t)||!Vs(i),r=s?Dr:Rt,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?nd(n.info.rotation):n.info.rotation:a=sd,Ce("tkhd",+s,3,[r(t),r(t),Rt(n.id),Rt(0),r(i),Array(8).fill(0),he(0),he(0),Uh(n.info.type==="audio"?1:0),he(0),rd(a),Qi(n.info.type==="video"?n.info.width:0),Qi(n.info.type==="video"?n.info.height:0)])},Pv=(n,t)=>We("mdia",null,[Iv(n,t),Lv(n.info.type==="video"?"vide":"soun"),Nv(n)]),Iv=(n,t)=>{let e=kh(n.samples),i=xn(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!Vs(t)||!Vs(i),r=s?Dr:Rt;return Ce("mdhd",+s,0,[r(t),r(t),Rt(n.timescale),r(i),he(21956),he(0)])},Lv=n=>Ce("hdlr",0,0,[wi("mhlr"),wi(n),Rt(0),Rt(0),Rt(0),wi("mp4-muxer-hdlr",!0)]),Nv=n=>We("minf",null,[n.info.type==="video"?Dv():Fv(),Uv(),Bv(n)]),Dv=()=>Ce("vmhd",0,1,[he(0),he(0),he(0),he(0)]),Fv=()=>Ce("smhd",0,0,[he(0),he(0)]),Uv=()=>We("dinf",null,[kv()]),kv=()=>Ce("dref",0,0,[Rt(1)],[Ov()]),Ov=()=>Ce("url ",0,1),Bv=n=>{let t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return We("stbl",null,[zv(n),Qv(n),tx(n),ex(n),ix(n),nx(n),t?sx(n):null])},zv=n=>Ce("stsd",0,0,[Rt(1)],[n.info.type==="video"?Vv(dx[n.info.codec],n):$v(px[n.info.codec],n)]),Vv=(n,t)=>We(n,[Array(6).fill(0),he(1),he(0),he(0),Array(12).fill(0),he(t.info.width),he(t.info.height),Rt(4718592),Rt(4718592),Rt(0),he(1),Array(32).fill(0),he(24),wv(65535)],[fx[t.info.codec](t),t.info.decoderConfig.colorSpace?qv(t):null]),Gv={bt709:1,bt470bg:5,smpte170m:6},Hv={bt709:1,smpte170m:6,"iec61966-2-1":13},Wv={rgb:0,bt709:1,bt470bg:5,smpte170m:6},qv=n=>We("colr",[wi("nclx"),he(Gv[n.info.decoderConfig.colorSpace.primaries]),he(Hv[n.info.decoderConfig.colorSpace.transfer]),he(Wv[n.info.decoderConfig.colorSpace.matrix]),He((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),Xv=n=>n.info.decoderConfig&&We("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),Yv=n=>n.info.decoderConfig&&We("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),Kv=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),l=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return Ce("vpcC",1,0,[He(i),He(s),He(l),He(2),He(2),He(2),he(0)])},Zv=()=>{let e=(1<<7)+1;return We("av1C",[e,0,0,0])},$v=(n,t)=>We(n,[Array(6).fill(0),he(1),he(0),he(0),Rt(0),he(t.info.numberOfChannels),he(16),he(0),he(0),Qi(t.info.sampleRate)],[mx[t.info.codec](t)]),Jv=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return Ce("esds",0,0,[Rt(58753152),He(32+t.byteLength),he(1),He(0),Rt(75530368),He(18+t.byteLength),He(64),He(21),id(0),Rt(130071),Rt(130071),Rt(92307584),He(t.byteLength),...t,Rt(109084800),He(1),He(2)])},jv=n=>{let t=3840,e=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return We("dOps",[He(0),He(n.info.numberOfChannels),he(t),Rt(n.info.sampleRate),Uh(e),He(0)])},Qv=n=>Ce("stts",0,0,[Rt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[Rt(t.sampleCount),Rt(t.sampleDelta)])]),tx=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return Ce("stss",0,0,[Rt(t.length),t.map(([e])=>Rt(e+1))])},ex=n=>Ce("stsc",0,0,[Rt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[Rt(t.firstChunk),Rt(t.samplesPerChunk),Rt(1)])]),ix=n=>Ce("stsz",0,0,[Rt(0),Rt(n.samples.length),n.samples.map(t=>Rt(t.size))]),nx=n=>n.finalizedChunks.length>0&&zo(n.finalizedChunks).offset>=2**32?Ce("co64",0,0,[Rt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Dr(t.offset))]):Ce("stco",0,0,[Rt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Rt(t.offset))]),sx=n=>Ce("ctts",0,0,[Rt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[Rt(t.sampleCount),Rt(t.sampleCompositionTimeOffset)])]),rx=n=>We("mvex",null,n.map(ax)),ax=n=>Ce("trex",0,0,[Rt(n.id),Rt(1),Rt(0),Rt(0),Rt(0)]),ed=(n,t)=>We("moof",null,[ox(n),...t.map(lx)]),ox=n=>Ce("mfhd",0,0,[Rt(n)]),ad=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},lx=n=>We("traf",null,[hx(n),cx(n),ux(n)]),hx=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:ad(e)};return Ce("tfhd",0,t,[Rt(n.id),Rt(i.duration),Rt(i.size),Rt(i.flags)])},cx=n=>Ce("tfdt",1,0,[Dr(xn(n.currentChunk.startTimestamp,n.timescale))]),ux=n=>{let t=n.currentChunk.samples.map(_=>_.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(_=>_.size),i=n.currentChunk.samples.map(ad),s=n.currentChunk.samples.map(_=>xn(_.presentationTimestamp-_.decodeTimestamp,n.timescale)),r=new Set(t),a=new Set(e),l=new Set(i),o=new Set(s),h=l.size===2&&i[0]!==i[1],c=r.size>1,u=a.size>1,d=!h&&l.size>1,f=o.size>1||[...o].some(_=>_!==0),m=0;return m|=1,m|=4*+h,m|=256*+c,m|=512*+u,m|=1024*+d,m|=2048*+f,Ce("trun",1,m,[Rt(n.currentChunk.samples.length),Rt(n.currentChunk.offset-n.currentChunk.moofOffset||0),h?Rt(i[0]):[],n.currentChunk.samples.map((_,g)=>[c?Rt(t[g]):[],u?Rt(e[g]):[],d?Rt(i[g]):[],f?Sv(s[g]):[]])])};var dx={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},fx={avc:Xv,hevc:Yv,vp9:Kv,av1:Zv},px={aac:"mp4a",opus:"Opus"},mx={aac:Jv,opus:jv};var gx=class{};var as,zs,vx=class{constructor(){this.pos=0,Ui(this,as,new Uint8Array(8)),Ui(this,zs,new DataView(et(this,as).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){et(this,zs).setUint32(0,n,!1),this.write(et(this,as).subarray(0,4))}writeU64(n){et(this,zs).setUint32(0,Math.floor(n/2**32),!1),et(this,zs).setUint32(4,n,!1),this.write(et(this,as).subarray(0,8))}writeAscii(n){for(let t=0;t<n.length;t++)et(this,zs).setUint8(t%8,n.charCodeAt(t)),t%8===7&&this.write(et(this,as));n.length%8!==0&&this.write(et(this,as).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let t=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let e=this.pos,i=n.size??e-t;this.seek(t),this.writeBoxHeader(n,i),this.seek(e)}}writeBoxHeader(n,t){this.writeU32(n.largeSize?1:t),this.writeAscii(n.type),n.largeSize&&this.writeU64(t)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let t=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(t)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let t=this.measureBoxHeader(n);if(n.contents&&(t+=n.contents.byteLength),n.children)for(let e of n.children)e&&(t+=this.measureBox(e));return t}}};as=new WeakMap;zs=new WeakMap;var xx,Oo,Lh,_x,yx,Mx;xx=new WeakMap;Oo=new WeakMap;Lh=new WeakMap;_x=new WeakMap;yx=new WeakSet;Mx=function(n){let t=et(this,Oo).byteLength;for(;t<n;)t*=2;if(t===et(this,Oo).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(et(this,Lh),0),ki(this,Oo,e),ki(this,Lh,i)};var bx=2**24,wx=2,Lr,os,Ir,_n,mi,Vo,Nh,Oh,od,Bh,ld,Nr,Go,Sx=class extends vx{constructor(n){super(),Ui(this,Vo),Ui(this,Oh),Ui(this,Bh),Ui(this,Nr),Ui(this,Lr,void 0),Ui(this,os,[]),Ui(this,Ir,void 0),Ui(this,_n,void 0),Ui(this,mi,[]),ki(this,Lr,n),ki(this,Ir,n.options?.chunked??!1),ki(this,_n,n.options?.chunkSize??bx)}write(n){et(this,os).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(et(this,os).length===0)return;let n=[],t=[...et(this,os)].sort((e,i)=>e.start-i.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let i=n[n.length-1],s=t[e];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let e of n){e.data=new Uint8Array(e.size);for(let i of et(this,os))e.start<=i.start&&i.start<e.start+e.size&&e.data.set(i.data,i.start-e.start);et(this,Ir)?(ai(this,Vo,Nh).call(this,e.data,e.start),ai(this,Nr,Go).call(this)):et(this,Lr).options.onData?.(e.data,e.start)}et(this,os).length=0}finalize(){et(this,Ir)&&ai(this,Nr,Go).call(this,!0)}};Lr=new WeakMap;os=new WeakMap;Ir=new WeakMap;_n=new WeakMap;mi=new WeakMap;Vo=new WeakSet;Nh=function(n,t){let e=et(this,mi).findIndex(l=>l.start<=t&&t<l.start+et(this,_n));e===-1&&(e=ai(this,Bh,ld).call(this,t));let i=et(this,mi)[e],s=t-i.start,r=n.subarray(0,Math.min(et(this,_n)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ai(this,Oh,od).call(this,i,a),i.written[0].start===0&&i.written[0].end===et(this,_n)&&(i.shouldFlush=!0),et(this,mi).length>wx){for(let l=0;l<et(this,mi).length-1;l++)et(this,mi)[l].shouldFlush=!0;ai(this,Nr,Go).call(this)}r.byteLength<n.byteLength&&ai(this,Vo,Nh).call(this,n.subarray(r.byteLength),t+r.byteLength)};Oh=new WeakSet;od=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Bh=new WeakSet;ld=function(n){let e={start:Math.floor(n/et(this,_n))*et(this,_n),data:new Uint8Array(et(this,_n)),written:[],shouldFlush:!1};return et(this,mi).push(e),et(this,mi).sort((i,s)=>i.start-s.start),et(this,mi).indexOf(e)};Nr=new WeakSet;Go=function(n=!1){for(let t=0;t<et(this,mi).length;t++){let e=et(this,mi)[t];if(!(!e.shouldFlush&&!n)){for(let i of e.written)et(this,Lr).options.onData?.(e.data.subarray(i.start,i.end),e.start+i.start);et(this,mi).splice(t--,1)}}};var Dh=1e3,Tx=["avc","hevc","vp9","av1"],Ax=["aac","opus"];var Ex=["strict","offset","cross-track-offset"],Zt,Ee,hd,Bo,Fr,Gs,cd,zh,ud,Cx,Rx,dd,Px,Ix,Lx,Nx,fd,pd,Dx,Fx,md,gd,Ux,kx,Ox,Bx,vd,xd,_d,yd,Md,bd,Ho,Wo,zx,Vx;Zt=new WeakMap;Ee=new WeakMap;hd=new WeakMap;Bo=new WeakMap;Fr=new WeakMap;Gs=new WeakMap;cd=new WeakMap;zh=new WeakMap;ud=new WeakMap;Cx=new WeakMap;Rx=new WeakMap;dd=new WeakMap;Px=new WeakSet;Ix=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof gx))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Tx.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!Ax.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!Ex.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Lx=new WeakSet;Nx=function(){if(et(this,Ee).writeBox(Tv({holdsAvc:et(this,Zt).video?.codec==="avc",fragmented:et(this,Zt).fastStart==="fragmented"})),ki(this,hd,et(this,Ee).pos),et(this,Zt).fastStart==="in-memory")ki(this,Bo,Ih(!1));else if(et(this,Zt).fastStart!=="fragmented"){if(typeof et(this,Zt).fastStart=="object"){let n=ai(this,fd,pd).call(this);et(this,Ee).seek(et(this,Ee).pos+n)}ki(this,Bo,Ih(!0)),et(this,Ee).writeBox(et(this,Bo))}ai(this,Ho,Wo).call(this)};fd=new WeakSet;pd=function(){if(typeof et(this,Zt).fastStart!="object")return;let n=0,t=[et(this,Zt).fastStart.expectedVideoChunks,et(this,Zt).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};Dx=new WeakSet;Fx=function(){if(et(this,Zt).video&&ki(this,Fr,{id:1,info:{type:"video",codec:et(this,Zt).video.codec,width:et(this,Zt).video.width,height:et(this,Zt).video.height,rotation:et(this,Zt).video.rotation??0,decoderConfig:null},timescale:et(this,Zt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),et(this,Zt).audio&&(ki(this,Gs,{id:et(this,Zt).video?2:1,info:{type:"audio",codec:et(this,Zt).audio.codec,numberOfChannels:et(this,Zt).audio.numberOfChannels,sampleRate:et(this,Zt).audio.sampleRate,decoderConfig:null},timescale:et(this,Zt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),et(this,Zt).audio.codec==="aac")){let n=ai(this,md,gd).call(this,2,et(this,Zt).audio.sampleRate,et(this,Zt).audio.numberOfChannels);et(this,Gs).info.decoderConfig={codec:et(this,Zt).audio.codec,description:n,numberOfChannels:et(this,Zt).audio.numberOfChannels,sampleRate:et(this,Zt).audio.sampleRate}}};md=new WeakSet;gd=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=t.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let l=Math.ceil(a.length/8)*8;a=a.padEnd(l,"0");let o=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)o[h/8]=parseInt(a.slice(h,h+8),2);return o};Ux=new WeakSet;kx=function(n,t,e,i,s,r,a){let l=i/1e6,o=(i-(a??0))/1e6,h=s/1e6,c=ai(this,vd,xd).call(this,l,o,n);return l=c.presentationTimestamp,o=c.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:l,decodeTimestamp:o,duration:h,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:xn(h,n.timescale)}};Ox=new WeakSet;Bx=function(n,t){et(this,Zt).fastStart!=="fragmented"&&n.samples.push(t);let e=xn(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=xn(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,et(this,Zt).fastStart!=="fragmented"){let a=zo(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let l=zo(n.compositionTimeOffsetTable);l.sampleCompositionTimeOffset===e?l.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,et(this,Zt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:xn(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(et(this,Zt).fastStart==="fragmented"){let r=et(this,Fr)??et(this,Gs),a=et(this,Zt).minFragmentDuration??1;n===r&&t.type==="key"&&s>=a&&(i=!0,ai(this,Md,bd).call(this))}else i=s>=.5}i&&(n.currentChunk&&ai(this,_d,yd).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};vd=new WeakSet;xd=function(n,t,e){let i=et(this,Zt).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(et(this,Zt).firstTimestampBehavior==="offset"||et(this,Zt).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let a;et(this,Zt).firstTimestampBehavior==="offset"?a=e.firstDecodeTimestamp:a=Math.min(et(this,Fr)?.firstDecodeTimestamp??1/0,et(this,Gs)?.firstDecodeTimestamp??1/0),t-=a,n-=a}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};_d=new WeakSet;yd=function(n){if(et(this,Zt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),et(this,zh).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||zo(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),et(this,Zt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=et(this,Ee).pos;for(let t of n.currentChunk.samples)et(this,Ee).write(t.data),t.data=null;ai(this,Ho,Wo).call(this)}};Md=new WeakSet;bd=function(n=!0){if(et(this,Zt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[et(this,Fr),et(this,Gs)].filter(l=>l&&l.currentChunk);if(t.length===0)return;let e=bv(this,ud)._++;if(e===1){let l=Av(t,et(this,cd),!0);et(this,Ee).writeBox(l)}let i=et(this,Ee).pos,s=ed(e,t);et(this,Ee).writeBox(s);{let l=Ih(!1),o=0;for(let c of t)for(let u of c.currentChunk.samples)o+=u.size;let h=et(this,Ee).measureBox(l)+o;h>=2**32&&(l.largeSize=!0,h=et(this,Ee).measureBox(l)+o),l.size=h,et(this,Ee).writeBox(l)}for(let l of t){l.currentChunk.offset=et(this,Ee).pos,l.currentChunk.moofOffset=i;for(let o of l.currentChunk.samples)et(this,Ee).write(o.data),o.data=null}let r=et(this,Ee).pos;et(this,Ee).seek(et(this,Ee).offsets.get(s));let a=ed(e,t);et(this,Ee).writeBox(a),et(this,Ee).seek(r);for(let l of t)l.finalizedChunks.push(l.currentChunk),et(this,zh).push(l.currentChunk),l.currentChunk=null;n&&ai(this,Ho,Wo).call(this)};Ho=new WeakSet;Wo=function(){et(this,Ee)instanceof Sx&&et(this,Ee).flush()};zx=new WeakSet;Vx=function(){if(et(this,dd))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var oi=`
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
`,qo=`
precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2D;
uniform sampler2D uDisp; uniform sampler2DArray uMorph; uniform float uW[MORPHS]; uniform int uDW, uN1, uMW; uniform mat4 uHead, uBody, uVP; uniform float uScale; uniform float uSwell[8]; uniform vec4 uZone[8]; uniform vec3 uNoseOff; uniform float uLidL, uLidR;
vec4 dtex(int i){ return texelFetch(uDisp,ivec2(i%uDW,i/uDW),0); }
void morph(int id, vec3 rest, inout vec3 p, inout vec3 n){ ivec2 c=ivec2(id%uMW,id/uMW); for(int m=0;m<MORPHS;m++){ float w=uW[m]; if(m==0) w=rest.x>0.?uLidL:uLidR; else if(m==1) w=(rest.x>0.?uLidL:uLidR)<0.?-(rest.x>0.?uLidL:uLidR):0.; if(m==0&&w<0.) w=0.; if(w==0.) continue; p+=w*texelFetch(uMorph,ivec3(c,2*m),0).xyz; n+=w*texelFetch(uMorph,ivec3(c,2*m+1),0).xyz; } }
uniform vec2 uEyeD; uniform vec3 uEyeP[2];
// a beaten eye: both lids fill like cushions and meet, the brow above and the pouch below rise with them
vec3 bulge(vec3 rest, vec3 n){ vec3 o=vec3(0.); for(int z=0;z<8;z++){ if(uSwell[z]<=0.) continue; vec3 d=rest-uZone[z].xyz; o+=n*uSwell[z]*exp(-dot(d,d)/(uZone[z].w*uZone[z].w)); }
  for(int i=0;i<2;i++){ float a=i==0?uEyeD.x:uEyeD.y; if(a<=.01) continue; a=a*a*(3.-2.*a); vec3 d=rest-uEyeP[i]; if(dot(d,d)>.0052) continue; float sd=i==0?1.:-1.; vec3 u=(d-vec3(.0015*sd,.0118,.004))/vec3(.0205,.0082,.019), l=(d-vec3(.0010*sd,-.0128,.003))/vec3(.0200,.0086,.019), w=(d-vec3(.003*sd,-.002,0.))/vec3(.033,.027,.034); o+=a*(exp(-dot(u,u))*vec3(0.,-.0052,.0098)+exp(-dot(l,l))*vec3(0.,.0040,.0088)+exp(-dot(w,w))*vec3(0.,0.,.0034)); } return o; }
float swell(vec3 rest, inout vec3 n, inout vec3 p){ float any=uEyeD.x+uEyeD.y; for(int z=0;z<8;z++) any+=uSwell[z]*200.; float s=0.; if(any>.01){ vec3 c=bulge(rest,n); s=length(c); if(s>1e-5){ vec3 t1=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))), t2=cross(n,t1); float h=.0015; vec3 T1=t1*h+bulge(rest+t1*h,n)-c, T2=t2*h+bulge(rest+t2*h,n)-c; n=normalize(cross(T1,T2)); p+=c; } } vec3 e=rest-vec3(0.,-.014,.114); p+=uNoseOff*exp(-dot(e,e)/(.019*.019))*smoothstep(.092,.112,rest.z); return s; }
float headW(vec3 rest){ return smoothstep(-.178,-.092,rest.y+max(0.,-rest.z)*.25); }
vec3 place(vec3 p, vec3 rest){ float k=headW(rest); return mix((uBody*vec4(p,1.)).xyz,(uHead*vec4(p,1.)).xyz,k); }
vec3 turn(vec3 n, vec3 rest){ float k=headW(rest); return normalize(mix(mat3(uBody)*n,mat3(uHead)*n,k)); }
`;async function wd(n,t){let{instance:e}=await WebAssembly.instantiate(n,{}),i=e.exports,s=i.memory,r=w=>{let M=i.alloc(w.byteLength||4);return new Uint8Array(s.buffer,M,w.byteLength).set(new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),M},a=(w,M)=>new Float32Array(s.buffer,w,M),{n0:l,n1:o}=t.meta,h=t.m.length,c=t.tet.length/4,u=t.K.length,d=t.esK.length,f=r(t.X),m=t.X.slice();i.init(h,c,u,f,r(t.m),r(t.kn),r(t.kt),r(t.yon),r(t.cene),r(t.skin),r(t.tet),r(t.mal),r(t.ken),r(t.L0),r(t.K)),i.seams(d,r(t.es),r(t.esB),r(t.esK));let _=r(new Float32Array(3*l)),g=r(new Float32Array(3*o)),v=i.skininit(l,o,t.l1q.length/4,r(t.node),_,r(t.cj),r(t.l1st),r(t.l1ci),r(t.l1cw),r(t.l1q),g),T=Math.ceil(2*o/128),S=new Float32Array(512*T),x={n:h,m:c,n1:o,H:T,out:S,alive:0,energy:0,sub:8,radius:.075,jawYaw:0,jawOpen:0,soft:.95,damp:15,calm:1,shape(w,M){x._c=w,x._l=M,x.limits(M);let p=a(f,3*h);for(let y=0;y<h;y++){let C=t.root[y];for(let b=0;b<3;b++)p[3*y+b]=m[3*y+b]+(w[3*C+b]-x.cage58[3*C+b])}a(_,3*l).set(w),a(g,3*o).set(M),i.rest(),i.skinrest(),x.alive=0,x.jaw(0,0),i.step(1/60,1),x.pull()},reset(){x._c&&x.shape(x._c,x._l)},jaw(w,M){x.jawOpen=w,x.jawYaw=M;let p=w*Math.PI/180,y=Math.cos(p),C=Math.sin(p),b=Math.cos(M),R=Math.sin(M),I=[0,-.003,.012],L=.014*w/34,N=a(i.jaw(),12),z=[b,R*C,R*y,0,y,-C,-R,b*C,b*y],U=[I[0],I[1]-L*.6,I[2]+L*.8];for(let D=0;D<3;D++)N[4*D]=z[3*D],N[4*D+1]=z[3*D+1],N[4*D+2]=z[3*D+2],N[4*D+3]=U[D]-(z[3*D]*I[0]+z[3*D+1]*I[1]+z[3*D+2]*I[2]);x.J=Array.from(N)},wake(w,M=!0){x.at=w,x.tets=i.wake(w[0],w[1],w[2],x.radius,M?1:0),x.alive=1},step(w,M,p,y){let C=a(i.spheres(M.length),64);M.forEach((I,L)=>C.set(I,8*L));let b=a(i.skull(),6);b.set(p),b.set(y,3),i.tune(x.soft,x.damp),x.energy=i.step(w,x.sub);let R=a(i.hit(),4);x.contact=R[3]>0?[R[0],R[1],R[2],R[3]]:null,x.alive&&!M.length&&x.energy<.012?(x.rest_=(x.rest_||0)+w,x.rest_>.25&&(i.sleep(),x.alive=0,i.step(w,1))):x.rest_=0,x.pull()},limits(w){let M=(p,y,C,b,R)=>Math.exp(-((p-b[0])**2+(y-b[1])**2+(C-b[2])**2)/(R*R));x.lim=new Float32Array(o);for(let p=0;p<o;p++){let y=Math.abs(w[3*p]),C=w[3*p+1],b=w[3*p+2],R=.03,I=(L,N)=>{R+=(N-R)*Math.min(1,L)};I(1.15*M(y,C,b,[.034,.016,.082],.024),.0042),I(1.1*M(y,C,b,[0,0,.11],.026),.0052),I(1.1*M(y,C,b,[0,-.022,.112],.02),.0058),I(1*M(y,C,b,[.014,-.055,.102],.024),.0088),I(Math.min(1,Math.max(0,(C-.035)/.03)),.005),x.lim[p]=R}},pull(){if(i.skin(),S.set(a(v,8*o)),x.dirty=!0,!x.calm||!x.lim||!x.alive)return;let w=x.at,M=x.lim,p=x._l,y=x.J,C=x.jw1;for(let b=0;b<o;b++){let R=4*b,I=p[3*b],L=p[3*b+1],N=p[3*b+2],z=C[b],U=0,D=0,q=0;z>.002&&(U=z*(y[0]*I+y[1]*L+y[2]*N+y[3]-I),D=z*(y[4]*I+y[5]*L+y[6]*N+y[7]-L),q=z*(y[8]*I+y[9]*L+y[10]*N+y[11]-N));let O=S[R]-U,Y=S[R+1]-D,it=S[R+2]-q,at=O*O+Y*Y+it*it;if(at<1e-9)continue;let St=M[b];w&&(St*=.34+.66*Math.exp(-((I-w[0])**2+(L-w[1])**2+(N-w[2])**2)/.003));let W=1/Math.sqrt(1+at/(St*St)),ot=Math.sqrt(S[R]**2+S[R+1]**2+S[R+2]**2)+1e-9;S[R]=U+O*W,S[R+1]=D+Y*W,S[R+2]=q+it*W;let lt=Math.min(1,Math.sqrt(S[R]**2+S[R+1]**2+S[R+2]**2)/ot),bt=4*o+R;S[bt]*=lt,S[bt+1]*=lt,S[bt+2]*=lt,S[bt+3]*=lt}}};{let w=new Float32Array(l);for(let M=0;M<l;M++)w[M]=t.node[M]>=0?t.cene[t.node[M]]:t.cj[M];x.jw1=new Float32Array(o);for(let M=0;M<o;M++){let p=0;for(let y=t.l1st[M];y<t.l1st[M+1];y++)p+=t.l1cw[y]*w[t.l1ci[y]];x.jw1[M]=p}}return x.jaw(0,0),x}var Gx={headW:n=>[[0,.03,-.02],[.3,.16,.3],[0,0,0],[n,0,0]],faceL:n=>[[0,.01,.02],[.4,.13,.4],[0,0,0],[0,n,0]],foreH:n=>[[0,.1,.06],[.14,.04,.12],[0,n,0],[0,0,0]],foreF:n=>[[0,.078,.09],[.07,.028,.05],[0,0,n],[0,0,0]],jawW:n=>[[0,-.07,.02],[.2,.042,.13],[0,0,0],[n,0,0]],jawA:n=>[[.058,-.062,.03],[.024,.022,.034],[n,-n*.25,0],[0,0,0]],chinL:n=>[[0,-.094,.085],[.06,.026,.07],[0,-n,0],[0,0,0]],chinF:n=>[[0,-.085,.102],[.026,.018,.03],[0,0,n],[0,0,0]],chinW:n=>[[.017,-.086,.092],[.016,.016,.03],[n,0,0],[0,0,0]],bone:n=>[[.057,-.008,.066],[.027,.024,.036],[n,0,n*.55],[0,0,0]],full:n=>[[.046,-.04,.072],[.022,.022,.032],[n*.8,0,n*.6],[0,0,0]],under:n=>[[.032,-.008,.09],[.018,.01,.02],[0,0,n],[0,0,0]],noseW:n=>[[0,-.022,.112],[.034,.013,.024],[0,0,0],[n,0,0]],bridgeW:n=>[[0,.008,.106],[.022,.016,.022],[0,0,0],[n,0,0]],noseL:n=>[[0,-.023,.121],[.02,.016,.022],[0,-n,0],[0,0,0]],noseP:n=>[[0,-.019,.122],[.019,.019,.022],[0,0,n],[0,0,0]],hump:n=>[[0,.006,.109],[.012,.01,.017],[0,0,n],[0,0,0]],root:n=>[[0,.024,.1],[.015,.012,.018],[0,0,n],[0,0,0]],bent:n=>[[0,-.006,.114],[.016,.018,.022],[n,0,0],[0,0,0]],brow:n=>[[.025,.042,.098],[.028,.011,.024],[0,-n*.35,n],[0,0,0]],eyeX:n=>[[.032,.016,.075],[.024,.022,.034],[n,0,0],[0,0,0]],eyeZ:n=>[[.032,.016,.075],[.026,.02,.036],[0,0,n],[0,0,0]],eyeY:n=>[[.032,.016,.075],[.028,.02,.036],[0,n,0],[0,0,0]],lipT:n=>[[0,-.055,.104],[.034,.0125,.022],[0,0,0],[0,n,0]],lipF:n=>[[0,-.0545,.106],[.027,.014,.02],[0,0,n],[0,0,0]],lipW:n=>[[0,-.055,.1],[.04,.014,.028],[0,0,0],[n,0,0]],philtrum:n=>[[0,-.06,.1],[.05,.024,.05],[0,-n,0],[0,0,0]],ear:n=>[[.09,-.002,0],[.02,.032,.034],[n,0,0],[0,n*9,0]],neck:n=>[[0,-.15,.005],[.12,.045,.12],[0,0,0],[n,0,n*.6]]};function Sd(n,t){let e=[];for(let r in n){let a=Gx[r](n[r]);e.push(a),a[0][0]!==0&&e.push([[-a[0][0],a[0][1],a[0][2]],a[1],[-a[2][0],a[2][1],a[2][2]],a[3]])}let i=(r,a,l)=>{let o=0,h=0,c=0;for(let[u,d,f,m]of e){let _=r-u[0],g=a-u[1],v=l-u[2],T=_/d[0],S=g/d[1],x=v/d[2],w=T*T+S*S+x*x;if(w>9)continue;let M=Math.exp(-w);o+=M*(f[0]+_*m[0]),h+=M*(f[1]+g*m[1]),c+=M*(f[2]+v*m[2])}return[o,h,c]},s=t.map(r=>[r,i(...r)]);return(r,a,l)=>{let o=i(r,a,l);for(let[h,c]of s){let u=Math.hypot(r-h[0],a-h[1],l-h[2]);if(u<.036){let d=Math.min(1,Math.max(0,(u-.0165)/.0195));d=1-d*d*(3-2*d);for(let f=0;f<3;f++)o[f]+=(c[f]-o[f])*d}}return[r+o[0],a+o[1],l+o[2]]}}var Td={me:{geo:26,tex:26,iris:"g"},a:{geo:58,tex:58,iris:"b",eye:[.62,.44,.3],tint:[1.14,1,.98],hair:[0,1.7,1.2],mel:[.4,.1],grey:.55,scalp:.05,beard:.22,lid:.1,yellow:.7,spec:{headW:.045,faceL:-.075,jawW:.17,jawA:.005,full:.0085,noseW:.3,noseP:.0035,noseL:-.002,bridgeW:.15,neck:.22,chinF:-.002,lipT:-.12,ear:.003,under:.0025}},b:{geo:34,tex:34,iris:"b",eye:[.34,.2,.11],tint:[1.03,1.12,.9],hair:[2.1,.35,1],mel:[.5,3.2],scalp:.92,lid:.2,spec:{root:-.0062,hump:-.0045,noseP:-.0062,noseW:.14,bone:.003,full:.001,jawW:-.03,chinF:-.0015,brow:-.005,eyeZ:.003,eyeX:.0014,faceL:-.015,foreF:.002,lipT:.16,lipF:.0012,chinW:-.002}},c:{geo:45,tex:45,iris:"b",eye:[.26,.13,.07],tint:[.4,.305,.25],hair:[0,2.6,1.5],mel:[.3,4.2],scalp:0,beard:.85,lid:.06,sheen:1,spec:{headW:.065,faceL:.01,brow:.0085,root:-.0025,noseW:.46,noseP:-.003,bridgeW:.3,hump:-.002,lipT:.52,lipF:.0045,lipW:.12,jawW:.13,jawA:.005,chinF:.004,chinL:.004,bone:.004,neck:.3,eyeZ:-.0015,ear:-.002}},d:{geo:70,tex:70,iris:"g",eye:[.75,1,1.35],tint:[1.1,1.09,1.06],hair:[2.3,.8,1.9],mel:[1,0],grey:1,scalp:.08,lid:.12,yellow:.95,spec:{faceL:.095,headW:-.03,jawW:-.13,full:-.0054,bone:.0014,noseL:.0085,noseP:.0065,hump:.006,noseW:-.1,chinF:.006,chinL:.006,chinW:-.003,eyeZ:-.0025,brow:.003,ear:.007,lipT:-.28,neck:-.1,philtrum:.003}},e:{geo:45,tex:34,iris:"b",eye:[.95,1.25,1.55],tint:[1.2,1.17,1.16],hair:[.55,2.2,.7],mel:[.22,.35],hairC:[1.35,.92,.55],scalp:.18,beard:.28,lid:.05,spec:{jawW:.055,jawA:.0085,chinW:.0062,chinL:.0055,chinF:.0045,bone:.0032,full:-.003,brow:.0075,eyeZ:-.003,eyeX:-.0012,bent:.0052,hump:.0042,noseW:-.05,noseL:.002,faceL:.035,foreH:-.004,lipT:-.22,neck:.2}},doc:{geo:58,tex:70,iris:"b",eye:[.4,.28,.18],tint:[1,.97,.88],hair:[1.6,3.4,1.3],mel:[.4,1.6],grey:.7,scalp:.3,beard:.3,lid:.18,spec:{faceL:.03,headW:-.02,noseW:.1,noseP:.007,noseL:.004,hump:.003,jawW:-.05,bone:.002,eyeX:-.001,ear:.004,brow:.003}},new:{geo:34,tex:26,iris:"g",eye:[.8,.95,1.1],tint:[1.12,1.05,1.02],hair:[1.8,.3,.8],mel:[.45,.5],hairC:[1.7,.78,.36],scalp:.5,spec:{jawW:-.09,chinL:-.003,chinW:-.003,noseP:-.0035,noseL:-.004,noseW:-.04,full:.0035,eyeX:.0015,root:-.003,lipT:.18,faceL:-.02,ear:.005,brow:-.004,foreH:.003}}};var On=["lid","wide","anger","pain","jaw","fear","slack","grit","smirk"],kn=256,rb=Object.fromEntries(On.map((n,t)=>[n,t])),ls={eyeL:[.036,.002,.092,.02],eyeR:[-.036,.002,.092,.02],cheekL:[.05,-.028,.078,.026],cheekR:[-.05,-.028,.078,.026],nose:[0,-.012,.118,.015],lip:[.008,-.055,.106,.017],jawL:[.044,-.07,.064,.024],jawR:[-.044,-.07,.064,.024]},Si=Object.keys(ls);var Ad=dr.toHalfFloat,Hx=`
precision highp float; precision highp int;
${oi}
uniform mat4 uHead; uniform vec2 uEyeD; uniform vec3 uEyeP[2]; uniform sampler2D tA, tN, tM, tD; uniform float uLite, uBeardS, uSheen, uScalp, uWet, uSweat, uPore, uPale, uFlush, uDetail, uBlood, uSkinK; uniform vec3 uTint;
in vec3 vW, vN, vR; in vec2 vUv; in vec4 vK; in vec3 vS; out vec4 o; uniform float uShirt;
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
  if(uPore>0.){ // pores and the fine lattice between them, only as near as the picture can hold
    vec2 lp=(vR.xy-vec2(0.,-.0565))/vec2(.029,.0105); float lip=smoothstep(1.15,.8,length(lp)); for(int k=0;k<2;k++){ float F=k==0?430.:1050.; vec2 q=vUv*F+(k==0?0.:17.3); float fw=max(length(u1),length(u2))*F, on=smoothstep(.95,.30,fw)*uPore; if(on<=0.) continue; vec2 ic=floor(q),fc=fract(q); float d1=9.,d2=9.; vec2 e1=vec2(0.),e2=vec2(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 h=vec2(h12(ic+g+3.7),h12(ic+g+19.1)); vec2 r=g+.12+.76*h-fc; float d=dot(r,r); if(d<d1){ d2=d1; e2=e1; d1=d; e1=r; } else if(d<d2){ d2=d; e2=r; } }
      float am=.55+.9*vnoise(vUv*vec2(22.,19.)+float(k)*9.); if(k==0){ float g=exp(-d1*26.); s+=e1*g*3.2*am*on*(1.-lip); cav*=1.-.16*g*am*on*(1.-lip); } else { float g=exp(-(sqrt(d2)-sqrt(d1))*9.); s+=normalize(e2-e1+1e-4)*g*.16*sign(dot(e1+e2,vec2(.7,.7)))*am*on; s+=lip*on*vec2(.35*sin(vUv.x*2600.+3.*vnoise(vUv*200.)),0.); al*=1.+.22*(h12(ic)-.5)*on; } }
    A*=1.+uPore*.16*(vnoise(vUv*230.)-.5)+uPore*.10*(vnoise(vUv*640.)-.5); }
  // wounds: r bruise, g open cut / blood, b fresh redness, a water & sweat
  float br=D.r, cut=D.g, red=D.b, wat=clamp(D.a+uWet,0.,1.);
  float press=clamp(vS.x,0.,1.); red=clamp(red+uFlush*.25,0.,1.)*(1.-.8*press);
  A*=mix(vec3(1.),vec3(1.16,.70,.66),red*.75); A=mix(A,A*vec3(.55,.30,.42)+vec3(.012,.0,.012),smoothstep(.05,1.,br)*.92); A=mix(A,A*vec3(1.05,.93,.62),smoothstep(.02,.22,br)*(1.-smoothstep(.22,.55,br))*.5);
  A=mix(A,A*1.22+vec3(.03,.028,.022),press*.55); A=mix(A,vec3(dot(A,vec3(.4,.4,.2)))*vec3(1.02,1.,.97),uPale*.55); A*=uTint; if(uTint.g<.7){ float rd=clamp((A.r-1.75*A.g)/max(A.r,1e-4),0.,1.); A=mix(A,vec3(A.g*1.9,A.g*1.05,A.g*.85),rd*.85); }
  // black eye: burgundy lids, a violet ring, old yellow at the rim, all of it uneven
  float taut=0.; for(int i=0;i<2;i++){ float a=i==0?uEyeD.x:uEyeD.y; if(a<=.01) continue; vec3 d=vR-uEyeP[i]; float sd=i==0?1.:-1.; vec2 q=vec2(d.x*sd-.0025,d.y+.0015)/vec2(.0262,.0222); if(dot(q,q)>9.||d.z<-.030) continue; float r=length(q)+(vnoise(vUv*62.)-.5)*.42+(vnoise(vUv*170.)-.5)*.20; float nb=smoothstep(.006,.016,vR.x*sd), k=min(1.,a*1.35)*nb; float core=smoothstep(1.20,.35,r), ring=smoothstep(1.85,.95,r), rim=smoothstep(2.5,1.75,r)*smoothstep(1.2,1.8,r); float Y=dot(A,vec3(.35,.50,.15)); A=mix(A,Y*vec3(1.12,.92,.50),rim*k*.34); A=mix(A,Y*vec3(.98,.46,.52),ring*k*.72); A=mix(A,Y*mix(vec3(.64,.225,.33),vec3(.40,.155,.26),smoothstep(.35,.75,vnoise(vUv*48.+2.))),core*k*.90); A*=1.-.32*core*k*smoothstep(.45,.8,vnoise(vUv*120.+5.)); taut=max(taut,core*k); }
  float bl=smoothstep(.32,.62,cut)*uBlood, wound=smoothstep(.72,.95,cut)*uBlood; vec3 blc=mix(vec3(.20,.006,.004),vec3(.045,.001,.001),wound); A=mix(A,blc,bl*.94);
  // water: a film with drops that run down
  float wn=0.; if(wat>.02||(uSweat>.01&&uLite<.5)){ vec2 q=vUv*vec2(150.,120.); float drop=0.; vec2 g=vec2(0.); for(int k=0;k<2;k++){ vec2 c=q*(k==0?1.:2.3)+vec2(0.,uTime*(k==0?.35:.12)*wat); vec2 id=floor(c),f=fract(c)-.5; float r0=h12(id+float(k)*31.); vec2 of=(vec2(h12(id+3.1),h12(id+8.7))-.5)*.5; vec2 e=f-of; e.y*=.75; float rr=mix(.05,.20,r0*r0); float d=length(e)/rr; float on=step(1.-(k==0?wat*.62:max(wat*.8,uSweat)*.8)*smoothstep(.35,.75,vnoise(vUv*vec2(26.,18.)+float(k)*7.)),h12(id+17.3)); float m=on*(1.-smoothstep(.75,1.,d)); drop=max(drop,m); g+=m*e/rr*.9; }
    float film=clamp(wat*1.25-.2+.4*(vnoise(vUv*60.)-.5),0.,1.)+uSweat*.35*vnoise(vUv*240.); s=mix(s,s*.45,clamp(film,0.,1.)); s+=g; wn=clamp(max(film*.85,drop),0.,1.); A*=1.-.18*clamp(film,0.,1.); }
  vec3 n=normalize(Ng-s.x*Tt-s.y*Bt), nw=n;
  al=mix(al,.075,max(wn,bl*.8)); F0=mix(F0,.03,max(wn,bl)); al*=1.-.22*uSheen-.24*taut; F0*=1.+.35*uSheen; float al2=min(al+.17,.75), kc=clamp(cav,.35,1.15);
  float nv=max(dot(n,V),.04); vec3 col=vec3(0.);
  vec3 nR=normalize(mix(n,Ng,.72)),nG=normalize(mix(n,Ng,.38)),nB=normalize(mix(n,Ng,.22));
  // key
  vec3 L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,Ng); vec3 shc=mix(vec3(sh),vec3(sqrt(sh)),vec3(.30,.10,.07)); vec3 w=vec3(.24,.12,.09); vec3 df=vec3(soft(dot(nR,L),w).r,soft(dot(nG,L),w).g,soft(dot(nB,L),w).b);
    vec3 H=normalize(L+V); float nl=max(dot(n,L),0.),nh=max(dot(n,H),0.),vh=max(dot(V,H),0.); float sp=(.62*ggx(nh,al)*vis(nl,nv,al)+.38*ggx(nh,al2)*vis(nl,nv,al2))*fres(F0,vh)*nl;
    col+=uKeyCol*at*(A*df*shc*kc+vec3(sp*3.14159*sh*kc*kc)); }
  // rims (kept out of the mouth)
  vec3 Nh=transpose(mat3(uHead))*Ng; float mth=1.-(1.-smoothstep(.026,.034,abs(vR.x)))*smoothstep(-.085,-.076,vR.y)*(1.-smoothstep(-.046,-.038,vR.y))*(1.-smoothstep(-.1,.45,Nh.z));
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); float gz=smoothstep(-.10,.16,dot(Ng,Lr)); float nl=max(dot(n,Lr),0.); vec3 H=normalize(Lr+V); float nh=max(dot(n,H),0.),vh=max(dot(V,H),0.); float occ=(vK.y*.75+.25)*mth; col+=c*gz*occ*(A*soft(dot(nG,Lr),vec3(.12,.05,.03))+vec3(3.14159*fres(F0,vh)*nl*(.6*ggx(nh,al)*vis(nl,nv,al)+.4*ggx(nh,al2)*vis(nl,nv,al2))));
    float th=vK.x*.024; float tr=exp(-th*520.)*max(dot(-Ng,Lr)*.7+.3,0.); col+=c*tr*(1.-.85*taut)*vec3(.55,.07,.025)*.8*min(uTint*uTint*vec3(.95,.82,.76),vec3(1.)); }
  // flash of the blow, the doctor's penlight
  { vec3 d=uFlashPos-vW; float r2=dot(d,d); vec3 Lf=d*inversesqrt(r2); float nl=max(dot(n,Lf),0.); vec3 H=normalize(Lf+V); float nh=max(dot(n,H),0.); col+=uFlashCol/r2*(A*soft(dot(nG,Lf),vec3(.25,.1,.06))+vec3(3.14*fres(F0,max(dot(V,H),0.))*nl*ggx(nh,al)*vis(nl,nv,al))); }
  // what little light the dark gives back
  vec3 amb=mix(uAmb,uAmbUp,n.y*.5+.5); col+=amb*vK.y*(A+.10*fres(.04,nv)*(1.+2.*wn));
  if(uShirt>.5){ float cy=-.128-.314*(vR.z+.027); if(vR.y<cy-.012) discard; col*=mix(.22,1.,smoothstep(cy-.004,cy+.030,vR.y)); } else  col*=smoothstep(-.158,-.100,vR.y+max(0.,-vR.z)*.25)*mix(1.,smoothstep(.080,.045,abs(vR.x)),smoothstep(-.095,-.125,vR.y));
  o=vec4(min(col,vec3(5.)),1.);
}`,Ed=`
${qo}
in vec3 aP, aNo; in vec2 aU; in vec4 aI, aK; in float aS; out vec3 vW, vN, vR; out vec2 vUv; out vec4 vK; out vec3 vS;
void main(){ vec3 rest=aP*uScale, p=rest, n=aNo; morph(int(aS+.5),rest,p,n); vec4 d=vec4(0.), e=vec4(0.); ivec4 id=ivec4(aI+.5); for(int k=0;k<4;k++){ d+=dtex(id[k]); e+=dtex(uN1+id[k]); } d*=.25; e*=.25; p+=d.xyz; n+=e.xyz; n=normalize(n); float sw=swell(rest,n,p);
  vW=place(p,rest); vN=turn(n,rest); vR=rest; vUv=aU; vK=aK; vS=vec3(d.w,e.w,sw); gl_Position=uVP*vec4(vW,1.); }`,Wx="precision highp float; out vec4 o; void main(){ o=vec4(1.); }",qx=`
precision highp float; uniform mat4 uHead, uVP, uEye; in vec3 position; out vec3 vW, vL;
void main(){ vec3 q=normalize(position); float a=acos(clamp(q.z,-1.,1.)); float r=.01165; if(a<.56){ float t=1.-smoothstep(.0,.56,a); r+=.00072*t; } vec3 p=q*r; vL=p; vW=(uHead*(uEye*vec4(p,1.))).xyz; gl_Position=uVP*vec4(vW,1.); }`,Xx=`
precision highp float; precision highp int; ${oi}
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
  o=vec4(col,1.); }`,Yx=`
${qo}
in vec3 position; in vec3 iP, iM, iT; in vec4 iK; in float iV; uniform highp usampler2D uInf; uniform float uWide, uPx; uniform vec3 uCam; uniform float uWetH; uniform vec3 uHairL; out vec3 vW, vT, vNr; out vec4 vH; out float vA;
void main(){ int id=int(iV+.5); vec3 rest=iP*uScale, p=rest, n=normalize(rest-vec3(0.,.02,0.)); vec3 q0=p, dn=vec3(0.); morph(id,rest,p,dn); uvec4 inf=texelFetch(uInf,ivec2(id%uMW,id/uMW),0); vec4 d=vec4(0.); for(int k=0;k<4;k++) d+=dtex(int(inf[k])); p+=d.xyz*.25; swell(rest,n,p);
  float t=position.y; int ty=int(iK.x*255.+.5); float ln=ty==0?uHairL.x:ty==1?uHairL.y:1.; vec3 m=iM*.012*ln, e=iT*.022*ln; if(ty<2&&ln>1.3){ float g=(ln-1.)*.0030*(.4+iK.w); e.y-=g; m.y-=g*.25; } if(ty==0&&uWetH>0.){ e=mix(e,e*.75-n*.0015-vec3(0.,.002,0.),uWetH); }
  if(ty==3){ float l=clamp(rest.x>0.?uLidL:uLidR,0.,1.); float a=l*1.15; float c=cos(a),s=sin(a); m=vec3(m.x,c*m.y-s*m.z,s*m.y+c*m.z); e=vec3(e.x,c*e.y-s*e.z,s*e.y+c*e.z); }
  vec3 b=p+2.*t*(1.-t)*(2.*m-.5*e)+t*t*e, tg=normalize((2.-4.*t)*(2.*m-.5*e)+2.*t*e+1e-7); vec3 w=place(b,rest), W=turn(tg,rest); vec3 V=normalize(uCam-w); vec3 side=normalize(cross(W,V)); float dist=length(uCam-w); float rad=iK.y*255.e-6*(ty==2?max(uWide,1.7)*uHairL.z:ty>2?1.:uWide)*(ty==0?1.-.45*t*t:1.-.85*t*t); float px=uPx*dist; vA=ln<.05?0.:clamp(rad/(px*.55),0.,1.); rad=max(rad,px*.55); w+=side*position.x*rad; w+=V*.00025;
  vW=w; vT=W; vNr=turn(n,rest); vH=vec4(iK.z,iK.w,t,iK.x*255.); gl_Position=uVP*vec4(w,1.); }`,Kx=`
precision highp float; precision highp int; ${oi}
uniform float uWetH, uGrey; uniform vec2 uMel; uniform vec3 uHairC; in vec3 vW, vT, vNr; in vec4 vH; in float vA; out vec4 o;
void main(){ if(vA<.02) discard; float ty=vH.w; vec3 T=normalize(vT), V=normalize(cameraPosition-vW), N=normalize(vNr); float mel=vH.x*4.2*uMel.x+uMel.y; bool gr=vH.y<uGrey&&ty<2.5; if(gr) mel=.05; vec3 A=exp(-vec3(.40,.58,.95)*(mel*2.1+1.5))*.42*(gr?vec3(1.):uHairC); if(gr) A=vec3(.40,.39,.375); if(ty>2.5) A=vec3(.012,.009,.008); float root=mix(ty<.5?.30:.75,1.,smoothstep(0.,.7,vH.z)); vec3 col=vec3(0.); float wet=uWetH;
  vec3 L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,N); float tl=dot(T,L), tv=dot(T,V); float sl=sqrt(max(0.,1.-tl*tl)), sv=sqrt(max(0.,1.-tv*tv)); float ca=sl*sv-tl*tv, cb=sl*sv-(tl-.12)*tv; float s1=pow(max(ca,0.),mix(38.,110.,wet))*.055*(1.+wet)*clamp(1.25-mel*.20,.35,1.), s2=pow(max(cb,0.),14.)*.35; float df=sl*(.25+.75*smoothstep(-.3,.6,dot(N,L))); col+=uKeyCol*at*sh*root*(A*df*.55+vec3(s1)*2.+A*s2); }
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); float tl=dot(T,Lr), tv=dot(T,V), sl=sqrt(max(0.,1.-tl*tl)), sv=sqrt(max(0.,1.-tv*tv)); float g=smoothstep(-.35,.3,dot(N,Lr)); float ca=sl*sv-tl*tv; col+=c*g*root*(A*sl*.7+vec3(pow(max(ca,0.),30.)*.10*clamp(1.25-mel*.20,.35,1.))+A*pow(max(-dot(V,Lr),0.),3.)*1.4); }
  { vec3 d=uFlashPos-vW; col+=uFlashCol/dot(d,d)*A*.6*root; } col+=mix(uAmb,uAmbUp,.5)*A*root; o=vec4(min(col,vec3(3.)),vA); }`,Zx=`
${qo}
in vec3 aP, aNo; in vec3 aK; uniform mat4 uJaw; out vec3 vW, vN, vK, vR; void main(){ vec3 p=aP*uScale; float w=aK.y; vR=p; vec3 q=mix(p,(uJaw*vec4(p,1.)).xyz,w); vW=(uHead*vec4(q,1.)).xyz; vN=mat3(uHead)*mix(aNo,mat3(uJaw)*aNo,w); vK=aK; gl_Position=uVP*vec4(vW,1.); }`,$x=`
precision highp float; precision highp int; ${oi}
uniform float uOpen, uGumBlood, uYellow; in vec3 vW, vN, vK, vR; out vec4 o; void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); int ty=int(vK.x*255./40.+.5); vec3 A=ty==0?mix(vec3(.66,.60,.49),vec3(.58,.46,.29),uYellow+.4*smoothstep(.35,.9,vK.z)):ty==1?vec3(.36,.12,.11):vec3(.22,.07,.065); float bn=fbm(vR.xy*260.); A=mix(A,vec3(.17,.004,.004),smoothstep(.62-.55*uGumBlood,.80-.5*uGumBlood,bn+.12*float(ty==1))*step(.01,uGumBlood)); float in_=smoothstep(.052,.090,vR.z)*(.12+.88*uOpen); vec3 col=vec3(0.),L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,N); vec3 H=normalize(L+V); col+=uKeyCol*at*mix(.16,1.,sh)*(A*max(dot(N,L)*.8+.2,.12)+vec3(ggx(max(dot(N,H),0.),.14)*.018)); } { vec3 d=uFlashPos-vW; float r2=dot(d,d); vec3 Lf=d*inversesqrt(r2); col+=uFlashCol/r2*(A*max(dot(N,Lf),0.)+vec3(ggx(max(dot(N,normalize(Lf+V)),0.),.14)*.02)); } col+=(uAmb+uAmbUp)*A*1.6; o=vec4(col*in_,1.); }`,Gh=null;function Jx(n,t,e){if(Gh)return Gh;let i=n.meta.nhi,s=Math.ceil(i/kn),r=On.length,a=new Uint16Array(4*kn*s*2*r);t&&On.forEach((c,u)=>{let d=t["d_"+c],f=t["n_"+c];if(!d)return;let m=t.meta.s[c];for(let _=0;_<i;_++){let g=4*(_+2*u*kn*s),v=4*(_+(2*u+1)*kn*s);for(let T=0;T<3;T++)a[g+T]=Ad(d[3*_+T]/32767*m),a[v+T]=Ad(f[3*_+T]/100)}});let l=new jn(a,kn,s,2*r);l.format=ke,l.type=Ze,l.internalFormat="RGBA16F",l.needsUpdate=!0;let o=new Uint16Array(4*kn*s);o.set(n.hi_inf);let h=new dn(o,kn,s,Fs,Fn);return h.internalFormat="RGBA16UI",h.needsUpdate=!0,Gh={mt:l,it:h,mh:s}}var Xo=class{constructor(t,e,i,s,r){this.H=t,this.U=s,this.q=r;let a=Jx(t,e,i);this.S=a,this.group=new di,this.lidL=0,this.lidR=0,this.w=Object.fromEntries(On.map(u=>[u,0])),this.jaw=0,this.disp=new dn(new Float32Array(512*i.H),128,i.H,ke,li),this.disp.needsUpdate=!0,this.head=new Gt,this.body=new Gt,this.eyeM=[new Gt,new Gt],this.jawM=new Gt,this.gaze=[0,0],this.pupil=.0021,this.damage=Object.fromEntries(Si.map(u=>[u,0])),this.u={...s,uDisp:{value:this.disp},uMorph:{value:a.mt},uInf:{value:a.it},uW:{value:new Float32Array(On.length)},uDW:{value:128},uN1:{value:i.n1},uMW:{value:kn},uShirt:{value:0},uHead:{value:this.head},uBody:{value:this.body},uScale:{value:t.meta.scale},uSwell:{value:new Float32Array(8)},uZone:{value:Si.map(u=>new oe(...ls[u]))},uNoseOff:{value:new V},uEyeD:{value:new Ht},uPore:{value:0},uEyeP:{value:[new V,new V]},uLidL:{value:0},uLidR:{value:0},tA:{value:null},tN:{value:null},tM:{value:null},tD:{value:null},uWet:{value:0},uSweat:{value:.12},uPale:{value:0},uFlush:{value:0},uDetail:{value:.72},uBlood:{value:1},uSkinK:{value:1},uTint:{value:new V(1.02,1.12,1.16)},uScalp:{value:.7},uBeardS:{value:0},uSheen:{value:0},uHairL:{value:new V(1,1,1)},uMel:{value:new Ht(1,0)},uHairC:{value:new V(1,1,1)},uWide:{value:1},uWetH:{value:0},uGrey:{value:0},uJaw:{value:this.jawM},uOpen:{value:0},uGumBlood:{value:0},uYellow:{value:.35}};let l={MORPHS:On.length},o=(u,d,f={})=>new Ke({glslVersion:ei,uniforms:this.u,vertexShader:u,fragmentShader:d,defines:l,...f});this.mSkin=o(Ed,Hx),this.mDepth=o(Ed,Wx,{side:Ne}),this.geo={},this.skin=new ee(new Te,this.mSkin),this.skin.frustumCulled=!1,this.group.add(this.skin);let h=new Te;h.setAttribute("aP",new ne(t.tp,3,!0)),h.setAttribute("aNo",new ne(t.tn,3,!0)),h.setAttribute("aK",new ne(t.tk,3,!0)),h.setIndex(new ne(t.tt,1)),this.teeth=new ee(h,o(Zx,$x,{side:Ne})),this.teeth.frustumCulled=!1,this.group.add(this.teeth);let c=new Cn(1,48,32);c.rotateX(Math.PI/2),this.eyes=[0,1].map(u=>{let d=new Ke({glslVersion:ei,uniforms:{...this.u,uEye:{value:this.eyeM[u]},uIris:{value:new V(1,1,1)},tIris:{value:null},tVein:{value:null},uPupil:{value:.0021},uRed:{value:.3},uLid:{value:.005},uHem:{value:0},uSide:{value:u?-1:1},uGlow:{value:0},tRefl:{value:null},uReflK:{value:0},uReflCol:{value:new V(.02,.022,.026)}},vertexShader:qx,fragmentShader:Xx}),f=new ee(c,d);return f.frustumCulled=!1,this.group.add(f),f}),this.setMesh(r.mesh||"hi")}setMesh(t){if(!this.geo[t]){let e=this.H,i=new Te,s=e[t+"_s"].length;this.geo[t]=i,i.setIndex(new ne(e[t+"_t"],1)),i.setAttribute("aU",new ne(e[t+"_uv"],2,!0)),i.setAttribute("aI",new ne(e[t+"_inf"],4));let r=e[t+"_s"],a=new Uint8Array(4*s),l=new Float32Array(s);for(let o=0;o<s;o++){let h=r[o];a[4*o]=e.thick[h],a[4*o+1]=e.ao[h],a[4*o+2]=e.cene[h],a[4*o+3]=e.hairm[h],l[o]=h}i.setAttribute("aK",new ne(a,4,!0)),i.setAttribute("aS",new ne(l,1)),this.face&&this.fill(t)}this.mesh=t,this.skin.geometry=this.geo[t]}fill(t){let e=this.H,i=e[t+"_s"],s=i.length,r=this.P,a=this.N,l=new Int16Array(3*s),o=new Int16Array(3*s);for(let c=0;c<s;c++)for(let u=0;u<3;u++)l[3*c+u]=r[3*i[c]+u],o[3*c+u]=a[3*i[c]+u];let h=this.geo[t];h.setAttribute("aP",new ne(l,3,!0)),h.setAttribute("aNo",new ne(o,3,!0))}setFace(t){let e=this.H,i=t.geo;this.face=t;let s=e.meta.scale/32767,r=e.meta.eyes[i],a=t.built??=this.build(t,r);this.P=a.P,this.N=a.N,this.map=a.map,this.Z=a.Z,this.eyeC=a.eyes;for(let c of Object.keys(this.geo))this.fill(c);let l=this.u;l.tA.value=t.maps.a,l.tN.value=t.maps.n,l.tM.value=t.maps.m,l.uTint.value.set(...t.tint||[1.02,1.12,1.16]),l.uGrey.value=t.grey??0,l.uScalp.value=t.scalp??.7,l.uYellow.value=t.yellow??.35,l.uBeardS.value=t.beard??0,l.uSheen.value=t.sheen??0,l.uHairL.value.set(...t.hair||[1,1,1]),l.uMel.value.set(...t.mel||[1,0]),l.uHairC.value.set(...t.hairC||[1,1,1]),this.lidBase=t.lid??0,l.uZone.value.forEach((c,u)=>c.set(...a.Z[Si[u]],ls[Si[u]][3])),this.teeth.geometry.setAttribute("aP",new ne(a.teeth,3,!0));for(let c of this.eyes)c.material.uniforms.tIris.value=t.irisT,c.material.uniforms.tVein.value=t.vein,c.material.uniforms.uIris.value.set(...t.eye||[1,1,1]);this.setHair(t.strands);let o=this.P,h=c=>{let u=new Float32Array(3*c.length);for(let d=0;d<c.length;d++)for(let f=0;f<3;f++)u[3*d+f]=o[3*c[d]+f]*s;return u};return{cage:h(e.cagehi),l1:h(e.l1hi)}}build(t,e){let i=this.H,s=i.meta.scale/32767,r=i["p"+t.geo],a=i["n"+t.geo];if(!t.spec)return{P:r,N:a,map:(...m)=>m,Z:Object.fromEntries(Si.map(m=>[m,ls[m].slice(0,3)])),eyes:e,teeth:i.tp};let l=Sd(t.spec,e),o=r.length/3,h=new Int16Array(3*o),c=new Int16Array(3*o),u=.0012,d=m=>Math.max(-32767,Math.min(32767,Math.round(m/s)));for(let m=0;m<o;m++){let _=r[3*m]*s,g=r[3*m+1]*s,v=r[3*m+2]*s,T=l(_,g,v),S=l(_+u,g,v),x=l(_,g+u,v),w=l(_,g,v+u),M=[S,x,w].map(U=>[(U[0]-T[0])/u,(U[1]-T[1])/u,(U[2]-T[2])/u]),p=(U,D)=>[U[1]*D[2]-U[2]*D[1],U[2]*D[0]-U[0]*D[2],U[0]*D[1]-U[1]*D[0]],y=p(M[1],M[2]),C=p(M[2],M[0]),b=p(M[0],M[1]),R=a[3*m],I=a[3*m+1],L=a[3*m+2],N=[0,1,2].map(U=>y[U]*R+C[U]*I+b[U]*L),z=32767/(Math.hypot(...N)||1);for(let U=0;U<3;U++)h[3*m+U]=d(T[U]),c[3*m+U]=Math.round(N[U]*z)}let f=new Int16Array(i.tp.length);for(let m=0;m<f.length;m+=3){let _=l(i.tp[m]*s,i.tp[m+1]*s,i.tp[m+2]*s);for(let g=0;g<3;g++)f[m+g]=d(_[g])}return{P:h,N:c,map:l,Z:Object.fromEntries(Si.map(m=>[m,l(...ls[m].slice(0,3))])),eyes:e.map(m=>l(...m)),teeth:f}}setHair(t){for(let s of[this.hair,this.lash])s&&(this.group.remove(s),s.geometry.dispose());if(this.hair=this.lash=null,!t)return;this.hairD=t;let e=t.p;if(this.face.spec){let s=this.H.meta.scale/32767;e=this.face.roots??=(()=>{let r=new Int16Array(t.p.length);for(let a=0;a<r.length;a+=3){let l=this.map(t.p[a]*s,t.p[a+1]*s,t.p[a+2]*s);for(let o=0;o<3;o++)r[a+o]=Math.round(l[o]/s)}return r})()}this.mHair??=new Ke({glslVersion:ei,uniforms:this.u,vertexShader:Yx,fragmentShader:Kx,defines:{MORPHS:On.length},side:Ne,transparent:!0,depthWrite:!1});let i=(s,r,a)=>{let l=new es,o=[],h=[];for(let d=0;d<=a;d++)o.push(-1,d/a,0,1,d/a,0);for(let d=0;d<a;d++){let f=2*d;h.push(f,f+1,f+2,f+1,f+3,f+2)}l.setAttribute("position",new fe(o,3)),l.setIndex(h);let c=(d,f,m,_=!0)=>l.setAttribute(d,new fn(f.subarray(s*m,r*m),m,_));c("iP",e,3),c("iM",t.m,3),c("iT",t.t,3),c("iK",t.k,4),c("iV",t.v,1,!1),l.instanceCount=r-s;let u=new ee(l,this.mHair);return u.frustumCulled=!1,this.group.add(u),u};this.lash=i(0,t.meta.lash,7),this.hair=i(t.meta.lash,t.meta.n,2),this.hairLOD(this.q.hair)}hairLOD(t){if(this.q={...this.q,hair:t},!this.hair)return;let e=this.hairD.meta,i=Math.round(e.fixed+(e.n-e.fixed)*t)-e.lash;this.hair.geometry.instanceCount=i,this.u.uWide.value=t<1?Math.min(2.1,1/Math.sqrt(Math.max(t,.12))):1}update(t){let e=this.u,i=e.uW.value;On.forEach((y,C)=>{i[C]=this.w[y]});let s=this.damage;Si.forEach((y,C)=>{e.uSwell.value[C]=s[y]*[0,0,.006,.006,.0022,.004,.0046,.0046][C]}),e.uEyeD.value.set(Math.min(1,s.eyeL),Math.min(1,s.eyeR)),this.eyeC.forEach((y,C)=>e.uEyeP.value[C].set(...y));let r=y=>.9*Math.min(1,y*1.12)**1.3,a=r(s.eyeL),l=r(s.eyeR),o=(this.lidBase||0)*(1-Math.min(1,this.w.wide+this.w.fear*.6)),h=Math.max(this.lidL,a,o),c=Math.max(this.lidR,l,o);e.uLidL.value=h,e.uLidR.value=c,t&&t.dirty&&(this.disp.image.data.set(t.out),this.disp.needsUpdate=!0);let[u,d]=this.gaze;for(let y=0;y<2;y++){this.eyeM[y].makeRotationFromEuler(new Ae(-d,u,0,"YXZ")).setPosition(...this.eyeC[y]);let b=this.eyes[y].material.uniforms;b.uPupil.value=this.pupil,b.uLid.value=.0046*(1-1.9*Math.max(0,y?c:h))+d*.004,b.uHem.value=Math.min(1,(y?s.eyeR:s.eyeL)*.8),b.uRed.value=.3+.5*(y?s.eyeR:s.eyeL)+this.u.uFlush.value*.2}let f=11*this.w.jaw+6*this.w.slack+3*this.w.pain+(t?t.jawOpen:0),m=t?.J;this.openDeg=f;let _=f*Math.PI/180,g=Math.cos(_),v=Math.sin(_),T=t?t.jawYaw:0,S=Math.cos(T),x=Math.sin(T),w=[0,-.003,.012],M=[S,x*v,x*g,0,g,-v,-x,S*v,S*g],p=[0,1,2].map(y=>w[y]-(M[3*y]*w[0]+M[3*y+1]*w[1]+M[3*y+2]*w[2]));this.jawM.set(M[0],M[1],M[2],p[0],M[3],M[4],M[5],p[1],M[6],M[7],M[8],p[2],0,0,0,1),e.uOpen.value=Math.min(1,f/9+this.w.grit*.8)}};var Cd={jab:{w:.035,g:.07,r:.12,dmg:5,st:8,bal:.05},hook:{w:.075,g:.095,r:.18,dmg:11,st:20,bal:.15},upper:{w:.105,g:.095,r:.24,dmg:15,st:26,bal:.16}},Yo={jab:{tele:.36,g:.12,r:.24,dmg:7},cross:{tele:.54,g:.13,r:.4,dmg:12},hook:{tele:.6,g:.15,r:.46,dmg:15},upper:{tele:.66,g:.14,r:.56,dmg:19},smash:{tele:1,g:.15,r:.8,dmg:27}},hs=[{id:"d",weave:[.34,.75,.3,3],hp:250,brawl:.1,speed:.78,pow:.52,read:.14,guard:.22,rest:[1.1,1.8],sets:[["jab"],["cross"],["jab","cross"],["hook"]],w:[4,3,2,1.4]},{id:"b",style:"out",range:.85,weave:[.5,.42,.3,5.4],hp:320,brawl:.16,speed:.98,pow:.54,read:.34,guard:.3,rest:[1,1.7],miss:.22,re:["1","12"],sets:["1","11","12","112","91","123"],w:[2.4,2.4,3,2.2,1.4,1.2]},{id:"a",style:"in",press:.34,weave:[.4,.55,.22,4.4],hp:400,brawl:.24,speed:1.06,pow:.62,read:.4,guard:.55,rest:[.62,1.12],counter:.42,re:["3","4","36"],sets:["34","36","53","123","343","7"],w:[3,2.4,2,1.8,1.4,1]},{id:"c",style:"peek",peek:[.94,1.25],weave:[.56,.6,1,7.5],hp:400,brawl:.2,speed:1.16,pow:.68,read:.4,guard:1,rest:[.85,1.6],counter:.22,miss:.3,re:[["hook"],["upper","hook"]],sets:[["hook","hook"],["hook","hook","upper"],["upper","hook"],["hook"],["cross","hook","hook"],["feint","hook"]],w:[3,2.2,2.4,1.4,1.6,1.2]},{id:"e",style:"shell",pull:.45,adapt:.6,turn:.55,weave:[.62,.42,.8,6.4],hp:450,brawl:.24,speed:1.32,pow:.8,read:.54,guard:.26,rest:[.6,1.15],counter:.4,miss:.55,re:["2","23","6"],sets:["112","123","1-2","83","232","12-3","92","87","163"],w:[2.4,3,2,2,1.8,2,1.6,1,1.6]}],jx={1:["jab",1],2:["cross",-1],3:["hook",1],4:["hook",-1],5:["upper",1],6:["upper",-1],7:["smash",-1],8:["cross",-1,!0],9:["jab",1,!0]},Bn=(n,t,e)=>Math.min(e,Math.max(t,n)),Hs=(n,t,e)=>Math.abs(t-n)<=e?t:n+Math.sign(t-n)*e;function Qx(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Hh=()=>({pow:1,take:1,slow:1,wind:1,foot:1,sight:1}),Ko=class{constructor(t,e=Hh(),i=1,s={}){this.f=t,this.k=e,this.r=Qx(i),this.ev=[],this.t=0,this.over=null,this.hold=1.2,this.combo=0,this.comboT=0,this.stats={thrown:0,landed:0,taken:0,slips:0,best:0},this.me={hp:s.meHp??100,st:100,bal:1,lean:0,leanT:0,back:0,backT:0,guard:!1,p:null,next:null,leanAt:-9,backAt:-9,stun:0,wob:0,wobS:0,sw:{L:s.swL??0,R:s.swR??0},held:0},this.op={hp:s.opHp??t.hp,max:t.hp,bal:1,lean:0,leanT:0,back:0,backT:0,guard:0,guardT:0,state:"rest",t:0,dur:1.4,q:[],a:null,seen:{},last:"",eye:s.eye??{L:0,R:0},react:0,dip:0,dipT:0,ph:0,stance:1,swT:0,stag:0,daze:0,tough:0}}emit(t,e={}){this.ev.push({type:t,...e})}lean(t){let e=this.me;(Math.sign(t)!==Math.sign(e.leanT)||Math.abs(t)-Math.abs(e.leanT)>.35)&&Math.abs(t)>.4&&(e.leanAt=this.t),e.leanT=Bn(t,-1,1)}step_(t){let e=this.me;t>.4&&e.backT<=.4&&(e.backAt=this.t),e.backT=Bn(t,-.6,1)}punch(t,e){let i=this.me;return this.over||this.hold>0||i.stun>0||i.wob>0?!1:i.p&&!(i.p.hit&&i.p.hand!==t&&i.p.t>i.p.at+.018)?((!i.p||i.p.t>i.p.at*.55)&&(i.next={hand:t,kind:e,t:.22}),!1):this.start(t,e)}start(t,e){let i=this.me,s=Cd[e],r=i.st<s.st*.8,a=r?1.5:1;return i.st=Math.max(0,i.st-s.st/this.k.wind),i.rest=.3,i.p={hand:t,kind:e,zone:this.aim(t,e),t:0,at:(s.w+s.g)*a,end:(s.w+s.g+s.r)*a,w:s.w*a,tired:r,hit:!1},i.next=null,i.guardLag=.12,this.stats.thrown++,this.emit("swing",{who:"me",hand:t,kind:e}),this.answer(t,e),!0}aim(t,e){let i=t>0?"L":"R",s=e==="jab"?[["eye"+i,26],["cheek"+i,26],["lip",18],["nose",14],["jaw"+i,16]]:e==="hook"?[["cheek"+i,40],["eye"+i,28],["jaw"+i,32]]:[["lip",52],["jaw"+i,48]],r=this.me.lean;if(Math.abs(r)>.4&&e==="jab")for(let o of s)/^(cheek|eye|jaw)/.test(o[0])&&(o[1]*=1.8);for(let o of s)o[0]===this.lastZ?o[1]=0:o[0]===this.lastZ2&&(o[1]*=.4);let a=this.r()*s.reduce((o,h)=>o+h[1],0),l=s[0][0];for(let o of s)if(l=o[0],(a-=o[1])<=0&&o[1]>0)break;return this.lastZ2=this.lastZ,this.lastZ=l,l}answer(t,e){let i=this.op,s=this.f;if(this.lesson||i.stag>0||i.state==="hurt")return;let r=t+e;i.seen[r]=(i.seen[r]||0)+1;for(let h in i.seen)h!==r&&(i.seen[h]*=.6);let a=Math.max(0,i.seen[r]-2)*.16,l=t>0?i.eye.L:i.eye.R,o=(s.read+a)*(1-.75*l)*(e==="jab"?.7:e==="hook"?1:1.15);if(i.state==="recover"?o*=.12:i.state==="tele"?o*=.25:i.state==="go"&&(o=0),s.peek){e==="upper"&&i.dip>.45&&(o*=.3),this.r()<o&&i.state!=="go"&&(i.react=.34,i.how="slip",i.leanT=(e==="hook"?-t:i.lean>0?1:-1)*.95,i.dipT=e==="upper"?0:.5,i.dodge=!0);return}this.r()<o&&(this.r()>s.weave[2]*(e==="jab"?.8:1)?(i.react=.42,i.how="guard",i.guardT=1,i.guard=Math.max(i.guard,.55)):(i.react=.4,i.how=this.r()<(s.pull||(s.range?.6:e==="hook"?.4:0))?"back":"slip",i.how==="back"?i.backT=1:i.leanT=(e==="hook"?-t:this.r()<.5?1:-1)*1,i.wv=.25),i.dodge=i.how!=="guard")}land(t){let e=this.me,i=this.op,s=Cd[t.kind],r=t.hand,a,l=e.back>.45||(this.f.range?e.back+i.back>.52:i.back>.55||e.back+i.back>.7),o=this.f.peek&&i.dip>.45&&i.stag<=0,h=t.kind==="jab"?Math.abs(i.lean)>.7:t.kind==="upper"?Math.abs(i.lean)>.6:i.lean*r<-.66||o&&i.dip>.8,c=i.state==="recover"||i.stag>0||i.state==="hurt",u=i.state==="tele";if(l||h){this.combo=0,e.bal-=.07/this.k.foot,this.emit("miss",{who:"me",hand:r,kind:t.kind,far:l}),(!l||i.react>0)&&this.reply(this.f.miss);return}let d=i.guard>.5&&i.stag<=0,f=1,m=!1;d&&(t.kind==="jab"?(f=.06,m=!0):t.kind==="hook"?(f=.32,m=!0):f=.85);let _=o&&t.kind==="upper";_&&(f=1.3);let g=this.slipT>0&&!m,v=s.dmg*this.k.pow*f*(t.tired?.55:1);c&&(v*=1.3),g&&(v*=1.7),u&&!m&&t.kind!=="jab"&&(v*=1.15),this.combo=m?0:this.combo+1,this.comboT=1.1,m||(v*=1+Math.min(.4,.06*(this.combo-1))),this.stats.best=Math.max(this.stats.best,this.combo),a=t.zone,i.hp-=v,i.bal-=s.bal*(m?.35:1)*(g?1.7:1),m||(this.stats.landed++,a==="eyeL"&&(i.eye.L=Math.min(1,i.eye.L+v*.022)),a==="eyeR"&&(i.eye.R=Math.min(1,i.eye.R+v*.022)));let T=Bn(v/24,.06,1),S=_&&this.r()<.7;if(!m&&u&&(t.kind!=="jab"||this.r()<.15)&&this.f.id!=="e"|g&&(S=!0),m||(i.daze=Math.min(1,i.daze+.1+.55*T)),!m&&(S||c&&v>9||v>9.5&&this.r()<(i.tough>0?.15:.48))&&(i.tough=1.6,this.set("hurt",.26+.3*T),i.q=[],i.a=null),this.emit("hit",{who:"op",hand:r,kind:t.kind,zone:a,power:T,dmg:v,blocked:m,counter:g||_,caught:_,stop:S,combo:this.combo}),g&&(this.slipT=0),this.lesson&&(i.hp=Math.max(i.hp,20),i.bal=Math.max(i.bal,.3)),i.hp<=0){i.hp=0,this.over="win",this.emit("ko",{who:"op",hand:r,kind:t.kind,zone:a});return}i.bal<=0?(i.bal=1,i.daze=1,i.stag=2.1,i.q=[],i.a=null,i.guardT=0,this.set("stagger",2.1),this.emit("stagger",{who:"op",side:-r})):!m&&!this.lesson&&i.state==="rest"&&i.stag<=0&&this.r()<this.f.brawl?this.f.re?this.reply(1):(i.q=this.r()<.4?["jab","cross"]:[this.r()<.6?"cross":"hook"],i.chain=!0,this.next()):m&&this.reply(this.f.counter)}reply(t=0){let e=this.op,i=this.f;this.lesson||!i.re||e.state!=="rest"||e.stag>0||this.r()>=t||(e.react=0,e.q=[...i.re[this.r()*i.re.length|0]],i.peek&&(this.lastHand=e.lean>0?-1:1),e.chain=!0,this.next())}order(t,e,i){let s=this.op;s.q=[],s.a={kind:t,hand:e,feint:!1},s.guardT=0,s.react=0,s.leanT=0,this.set("tele",i),this.emit("tele",{hand:e,kind:t,dur:i,feint:!1})}pendulum(t,e=1){let i=this.op,[s,r]=this.f.peek,a=1-.55*i.daze;i.ph+=t*6.2832/r*a*(1+.18*(1-i.hp/i.max))*(Math.abs(this.me.leanT)>.3?.35:1),i.leanT=s*e*(1-.5*i.daze)*Math.sin(i.ph),i.dipT=Math.cos(i.ph)**2*a}sway(t,e=1){if(this.f.peek)return this.pendulum(t,e);let i=this.op,[s,r]=this.f.weave;if(this.still){i.leanT=.04*Math.sin(this.t*1.3);return}if(Math.abs(this.me.leanT)>.3){i.wv=Math.max(i.wv||0,.3),i.leanT=i.lean;return}if((i.wv=(i.wv||0)-t)>0)return;let a=this.r(),l=s*e*(1-.75*i.daze)*(.75+.25*i.hp/i.max);i.wv=r*(.7+.9*this.r()),a<.16?(i.leanT=.12*(this.r()-.5),i.wv*=.8):(i.side=a<.3?i.side||1:-(i.side||1),i.leanT=i.side*l*(.62+.38*this.r()))}set(t,e){let i=this.op;i.state=t,i.t=0,i.dur=e}plan(){let t=this.f,e=this.op;t.peek&&(this.lastHand=e.lean>0?-1:1);let i=this.r()*t.w.reduce((r,a)=>r+a),s=0;for(;(i-=t.w[s])>0;)s++;e.q=[...t.sets[s]],this.next()}next(){let t=this.op,e=this.f;if(!t.q.length){let[u,d]=e.rest,f=1-.25*(1-t.hp/t.max);this.set("rest",(u+(d-u)*this.r())*f),t.guardT=this.r()<e.guard?1:0,e.peek&&(t.ph=this.lastHand>0?Math.PI:0,t.openT=.1+.13*(t.burst||1),t.burst=0,t.guardT=0);return}let i=t.q.shift();if(i==="-"){this.set("rest",.26+.16*this.r()),t.guardT=0;return}let s=jx[i],r=s?!!s[2]:i==="feint",a=s?s[0]:r?"cross":i,l=s?s[1]*t.stance:a==="jab"?1:e.peek?-(this.lastHand||1):this.r()<.5?1:-1;a==="hook"&&e.adapt&&Math.abs(this.habit||0)>.3&&this.r()<e.adapt&&(l=Math.sign(this.habit)),this.lastHand=l;let o=Yo[a];t.burst=(t.burst||0)+1,t.a={kind:a,hand:l,feint:r},t.guardT=0;let h=t.state==="recover"||t.chain?.74:1;t.chain=t.q.length>0;let c=o.tele/e.speed*h*(r?.8:1);this.set("tele",c),this.emit("tele",{hand:l,kind:a,dur:c,feint:r})}strike(){let t=this.me,e=this.op,i=e.a,s=Yo[i.kind],r=i.hand,a=!0,l=t.back,o=t.lean;if(i.kind==="jab"||i.kind==="cross"||i.kind==="smash"?a=Math.abs(o)<.38&&l<(i.kind==="smash"?.8:.62):i.kind==="hook"?a=o*r>-.34&&l<.5:a=Math.abs(o)<.3&&l<.66,!a){let f=this.t-Math.max(t.leanAt,t.backAt),m=f<.34;i.kind!=="hook"&&Math.abs(o)>.3&&(this.habit=.6*(this.habit||0)+.4*Math.sign(o)),this.stats.slips++,this.slipT=m?1*this.k.slow:.55,this.emit("slip",{hand:r,kind:i.kind,perfect:m}),m&&(e.long=.35);return}let h=s.dmg*this.f.pow*this.k.take*(this.lesson?.45:1),c=t.guard&&!(t.p&&!t.p.hit),u=!1;c?(i.kind==="upper"?h*=.62:(h*=i.kind==="smash"?.42:.16,u=!0),t.bal-=(i.kind==="smash"?.42:i.kind==="hook"?.17:.09)/this.k.foot,t.st=Math.max(0,t.st-s.dmg*.8)):t.bal-={jab:.08,cross:.16,hook:.24,upper:.2,smash:.4}[i.kind]/this.k.foot*(Math.abs(o)>.5?1.5:1),t.p&&!t.p.hit&&(h*=1.2),t.hp-=h,this.combo=0,this.stats.taken++;let d=Bn(s.dmg*(u?.28:this.lesson?.5:.78+.5*(this.f.speed-.78))/22,.06,1);if(u||(t.stun=.05+.15*d,h>15&&(t.p=null,t.next=null),i.kind!=="upper"&&(t.sw[r>0?"R":"L"]=Math.min(1,t.sw[r>0?"R":"L"]+h*.011/this.k.sight))),this.emit("hit",{who:"me",hand:r,kind:i.kind,power:d,dmg:h,blocked:u}),t.hp<=0){t.hp=0,this.over="lose",this.emit("ko",{who:"me",hand:r,kind:i.kind});return}t.bal<=0&&(t.bal=.55,t.wob=1.5,t.wobS=r>0?-1:1,t.fix=0,t.guard=!1,t.p=null,this.emit("wobble",{side:t.wobS}))}step(t){this.t+=t;let e=this.me,i=this.op,s=this.k;if(this.hold>0){this.hold-=t,this.move(t);return}if(this.over){this.move(t);return}if(this.slipT=Math.max(0,(this.slipT||0)-t),(this.comboT-=t)<0&&(this.combo=0),e.stun=Math.max(0,e.stun-t),e.next&&(e.next.t-=t)<0&&(e.next=null),e.guardLag=Math.max(0,(e.guardLag||0)-t),e.wob>0){if(e.wob-=t,e.leanT*e.wobS<-.45&&(e.fix+=t),e.fix>.22)e.wob=0,e.bal=.8,this.emit("steady");else if(e.wob<=0){let r=this.lesson?4:16*s.take;if(e.hp-=r,e.bal=.8,e.stun=.6,this.emit("slipoff",{side:e.wobS,dmg:r}),e.hp<=0){e.hp=0,this.over="lose",this.emit("ko",{who:"me",hand:-e.wobS,kind:"fall"});return}}}if(e.rest=Math.max(0,(e.rest||0)-t),e.st=Bn(e.st+t*(e.rest>0||e.p?0:(e.guard?14:Math.abs(e.lean)>.5?22:32)*s.wind),0,100),e.held=Math.abs(e.lean)>.7?e.held+t:0,e.bal=Bn(e.bal+t*(e.held>.9?-.3:.1)*s.foot,e.held>.9?-.1:0,1),e.bal<=0&&e.wob<=0&&(e.bal=.55,e.wob=1.5,e.wobS=Math.sign(e.lean)||1,e.fix=0,this.emit("wobble",{side:e.wobS})),e.p){let r=e.p;if(r.t+=t,!r.hit&&r.t>=r.at&&(r.hit=!0,this.land(r),this.over))return;r.t>=r.end&&(e.p=null)}if(e.next&&(!e.p||e.p.hit&&e.p.hand!==e.next.hand&&e.p.t>e.p.at+.018)&&e.stun<=0&&e.wob<=0&&this.start(e.next.hand,e.next.kind),i.t+=t,i.stag=Math.max(0,i.stag-t),i.tough=Math.max(0,i.tough-t),i.daze=Math.max(0,i.daze-t*(.26+.5*i.daze)),i.bal=Math.min(1,i.bal+t*.06),i.react>0&&(i.react-=t)<=0&&(i.leanT=0,i.backT=0,i.how==="guard"&&(i.guardT=0),this.f.peek&&(i.ph=i.lean>0?1.5708:-1.5708)),i.state==="rest"){if(this.f.peek&&i.t>(i.openT||0)&&(i.guardT=1),i.t>i.dur&&!(this.f.peek&&Math.abs(i.lean)<.72&&i.t<i.dur+1.6))i.react>0||(this.lesson?i.t=0:i.q.length?this.next():this.plan());else if(i.react<=0){this.sway(t);let r=this.f,a=i.t/i.dur;r.turn&&i.hp<i.max*r.turn&&(i.swT-=t)<=0&&!i.q.length&&(i.swT=4+4*this.r(),i.stance=-i.stance,this.emit("stance",{side:i.stance})),i.backT=r.peek?-.1-.3*Bn(a,0,1):r.range?a<.1||a>.72?.12:r.range:r.press?-r.press*Bn(a*1.6,0,1):r.pull?.22+.12*Math.sin(this.t*1.1):.12+.12*Math.sin(this.t*.8)}}else if(i.state==="tele"){if(this.f.peek){let r=i.t/i.dur;r<.4?i.guardT=1:i.guardT=0,i.leanT=i.a.hand*(r<.6?.58:.34),i.dipT=r<.6?.85:.25}else i.react<=0&&((this.f.range||this.f.press)&&(i.backT=this.f.press?-.3:0),i.t<i.dur*.55?this.sway(t,.8):i.leanT=i.a.hand*(i.a.kind==="hook"?.3:i.a.kind==="jab"?.05:.18));i.t>i.dur&&(i.a.feint?(this.emit("feint",{hand:i.a.hand}),this.next()):(this.set("go",Yo[i.a.kind].g/Math.sqrt(this.f.speed)),this.emit("swing",{who:"op",hand:i.a.hand,kind:i.a.kind}),i.leanT=0,i.dipT=0,i.backT=this.f.peek?-.6:-.3))}else if(i.state==="go"){if(i.t>i.dur){if(i.long=0,this.strike(),this.over)return;let r=i.q.length>0;this.set("recover",Yo[i.a.kind].r/Math.sqrt(this.f.speed)*(r?.45:1)+(i.long||0)+(this.lesson?.7:0)),i.backT=0}}else if((i.state==="recover"||i.state==="hurt"||i.state==="stagger")&&i.t>i.dur){if(i.state==="recover")this.next();else if(i.q=[],this.next(),i.state==="rest"){let r=i.daze>.42;i.dur*=r?.8:.3,i.guardT=r?0:1}}this.move(t)}move(t){let e=this.me,i=this.op,s=this.k.foot,r=(e.stun>0?4.5:12.5)*(.6+.4*s);e.lean=Hs(e.lean,e.wob>0?e.wobS*.9+e.leanT*.5:e.leanT*(e.sw,1),t*r),e.back=Hs(e.back,e.backT,t*6.5),e.guardOn=e.guard&&!e.p&&e.guardLag<=0&&e.stun<=0,i.lean=Hs(i.lean,i.stag>0?Math.sin(this.t*5)*.5:i.leanT,t*(i.react>0?7.5:this.f.weave[3])),i.back=Hs(i.back,i.backT,t*5),i.dip=Hs(i.dip,this.f.peek&&i.stag<=0&&(i.state==="rest"||i.state==="tele")?i.dipT:0,t*9),i.guard=Hs(i.guard,i.stag>0?0:i.guardT,t*7)}};var Z=(n=0,t=0,e=0)=>new V(n,t,e),Lt=(n,t,e)=>n+(t-n)*e,Wt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Q=(n,t,e)=>{let i=Wt((e-n)/(t-n));return i*i*(3-2*i)},Rd=n=>1-(1-n)**3,Vn=n=>n*n,ue=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),en=Z(0,-.15,-.02),zn=class{constructor(t,e){this.k=t,this.c=2*Math.sqrt(t)*e,this.x=Z(),this.v=Z()}step(t,e){let i=Math.max(1,Math.ceil(t/.006)),s=t/i;for(let r=0;r<i;r++)for(let a of["x","y","z"])this.v[a]+=(-(this.x[a]-(e?e[a]:0))*this.k-this.v[a]*this.c)*s,this.x[a]+=this.v[a]*s}zero(){this.x.set(0,0,0),this.v.set(0,0,0)}},qh=class{constructor(t,e){this.r=t,this.H=e;let i={format:ke,type:ri,depthBuffer:!1,generateMipmaps:!1};this.rt=new Se(1024,1024,i),this.cam=new Ln(0,1,1,0,-1,1),this.sc=new un;let s=new bi(1,1),r=a=>new Ke({glslVersion:ei,depthTest:!1,depthWrite:!1,transparent:!0,...a,uniforms:{c:{value:new oe},p:{value:new oe},a:{value:0},s:{value:0},k:{value:0}},vertexShader:"precision highp float; in vec3 position; uniform vec4 p; uniform float a; out vec2 q; void main(){ q=position.xy*2.; vec2 d=vec2(cos(a)*position.x*p.z-sin(a)*position.y*p.w,sin(a)*position.x*p.z+cos(a)*position.y*p.w); gl_Position=vec4((p.xy+d)*2.-1.,0.,1.); }",fragmentShader:"precision highp float; uniform vec4 c; uniform float s,k; in vec2 q; out vec4 o; float h(vec2 p){ vec3 v=fract(vec3(p.xyx)*.1031); v+=dot(v,v.yzx+33.33); return fract((v.x+v.y)*v.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ if(k>2.5){ o=c; return; } float r=length(q); float a; if(k<.5){ r+=(n(q*2.2+s)-.5)*.75+(n(q*6.+s*2.)-.5)*.28; a=smoothstep(1.,.12,r)*(.55+.6*n(q*3.4+s*3.)); } else if(k<1.5){ float w=(n(vec2(q.x*4.+s,s))-.5)*.9; float e=abs(q.y-w)*(1.+2.2*q.x*q.x); a=smoothstep(.55,.12,e)*smoothstep(1.,.7,abs(q.x)); } else { r+=(n(q*3.+s)-.5)*.5; a=smoothstep(.9,.5,r); } o=c*a; }"});this.add=r({blending:Nn,blendEquation:Ki,blendSrc:Fi,blendDst:Fi,blendSrcAlpha:Fi,blendDstAlpha:Fi}),this.max=r({blending:Nn,blendEquation:Wa,blendSrc:Fi,blendDst:Fi}),this.mul=r({blending:Nn,blendEquation:Ki,blendSrc:pr,blendDst:qa,blendSrcAlpha:pr,blendDstAlpha:mr}),this.q=new ee(s,this.add),this.q.frustumCulled=!1,this.sc.add(this.q),this.uvZ={};for(let a of Si)this.uvZ[a]=this.uvAt(ls[a]);this.drips=[],this.fadeT=0,this.clear()}uvAt(t){let e=this.H,i=e.p58,s=e.meta.scale/32767,r=1e9,a=0,l=e.meta.nhi;for(let o=0;o<l;o++){let h=i[3*o]*s-t[0],c=i[3*o+1]*s-t[1],u=i[3*o+2]*s-t[2],d=h*h+c*c+u*u;d<r&&e.n58[3*o+2]>-6e3&&(r=d,a=o)}return[e.hi_uv[2*a]/65535,e.hi_uv[2*a+1]/65535]}clear(){let t=this.r,e=t.getRenderTarget();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),this.drips=[]}stamp(t,e,i,s,r,a=0,l=0){let o=t.uniforms;o.p.value.set(e[0],e[1],i/.4,s/.4),o.c.value.set(...r),o.k.value=a,o.a.value=l,o.s.value=Math.random()*40,t.uniformsNeedUpdate=!0,this.q.material=t;let h=this.r,c=h.getRenderTarget(),u=h.autoClear;h.autoClear=!1,h.setRenderTarget(this.rt),h.render(this.sc,this.cam),h.setRenderTarget(c),h.autoClear=u}copy(t){this.cp??=new Ke({glslVersion:ei,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null}},vertexShader:"precision highp float; in vec3 position; out vec2 v; void main(){ v=position.xy+.5; gl_Position=vec4(position.xy*2.,0.,1.); }",fragmentShader:"precision highp float; uniform sampler2D t; in vec2 v; out vec4 o; void main(){ o=texture(t,v); }"}),this.cp.uniforms.t.value=t.rt.texture,this.q.material=this.cp;let e=this.r,i=e.getRenderTarget(),s=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.sc,this.cam),e.setRenderTarget(i),e.autoClear=s}blow(t,e,i){let s=()=>(Math.random()-.5)*.018,r=[t[0]+s(),t[1]+s()],a=.024+.03*e;if(/^eye/.test(i)){this.stamp(this.add,r,a*1.7,a*1.2,[0,0,.1+.16*e,0]);return}this.stamp(this.add,r,a*1.5,a*1.3,[0,0,.3+.55*e,0]),this.stamp(this.add,r,a,a*.9,[.05+.22*e,0,0,0],0,Math.random()*6)}cut(t,e,i,s=1){this.stamp(this.max,t,e,.0052,[0,.74+.26*s,0,0],1,i),this.stamp(this.max,t,e*1.15,.011,[0,.5,0,0],0,i),this.stamp(this.add,t,e*1.6,.02,[.12,0,.25,0],0,i),this.bleed(t,.5+.5*s)}bleed(t,e=1,i=.0034){this.drips.length>9&&this.drips.shift(),this.drips.push({u:t[0],v:t[1]-.004,l:(.05+.1*Math.random())*e,w:i,s:.01+.022*Math.random(),p:Math.random()*9,t:0})}step(t){if(this.fadeT+=t,this.fadeT>.4&&(this.fadeT=0,this.stamp(this.mul,[.5,.5],.8,.8,[1,.9985,.955,.93],3)),this.acc=(this.acc||0)+t,this.acc<.05)return;let e=this.acc;this.acc=0;for(let i of this.drips){if(i.l<=0)continue;let s=i.s*e*(.4+1.2*Math.abs(Math.sin(i.t*2+i.p)));if(i.t+=e,i.v-=s,i.l-=s,i.u+=Math.sin(i.v*90+i.p)*35e-5+(i.u-.5)*.012*s*10,i.v<.3){i.l=0;continue}this.stamp(this.max,[i.u,i.v],i.w*(.8+.4*Math.random()),.0075,[0,.66,0,0],2)}this.drips=this.drips.filter(i=>i.l>0)}wet(t){for(let e=0;e<26;e++)this.stamp(this.max,[.32+.36*Math.random(),.42+.36*Math.random()],.03+.06*Math.random(),.04+.06*Math.random(),[0,0,0,t*(.6+.4*Math.random())]);this.stamp(this.mul,[.5,.5],.8,.8,[1,.84,1,1],3)}},Ws=.3,Xh=.345,Yh=Ws+Xh-.006;function yn(n,t,e){let i=t.clone().sub(n),s=Wt(i.length(),.12,Yh);i.normalize();let r=Wt((Ws*Ws+s*s-Xh*Xh)/(2*Ws*s),-1,1),a=e.clone().addScaledVector(i,-e.dot(i));a.lengthSq()<1e-6&&a.set(0,-1,0),a.normalize();let l=n.clone().addScaledVector(i,Ws*r).addScaledVector(a,Ws*Math.sqrt(1-r*r));return t.clone().sub(l).normalize()}function qs(n,t){let e=t.clone().sub(n),i=e.length();return i>Yh?n.clone().addScaledVector(e,Yh/i):t}var nn={rest:n=>Z(n*.35,-1,.1),jab:n=>Z(n*.45,-1,.05),cross:n=>Z(n*.55,-1,.05),hook:n=>Z(n*1,.22,.1),upper:n=>Z(n*.22,-1,.1),smash:n=>Z(n*.9,.75,0)},Wh={jab:(n,t)=>Z(n*.25,1,0),cross:(n,t)=>Z(n*.25,1,0),hook:(n,t)=>Z(n*.15,1,-.1*t),upper:(n,t)=>Z(n*.15,.25,t),smash:(n,t)=>Z(0,1,.5*t)},t1=.275,e1=.085,i1={jab:.06,hook:.15,upper:.165},n1=[[-.031,.0128],[-.011,.0142],[.009,.0142],[.028,.0132]],Zo=class{constructor(t,e,i,s,r,a){this.S=t,this.head=e,this.tis=i,this.H=r,this.au=a,this.hisF=[s[0],s[1]],this.myF=[s[2],s[3]],this.push=new zn(20,.24),this.lean2=new zn(26,.22),this.eye={L:0,R:0},this.rot=new zn(74,.33),this.pos=new zn(120,.55),this.jaw=new zn(170,.3),this.cam={p:Z(0,.012,.64),r:Z(),shake:0,sh:Z(),kick:new zn(150,.45),fov:35.5},this.slots={};for(let l of["foe","me"])this.slots[l]={w:new qh(t.r,r),d:Object.fromEntries(Si.map(o=>[o,0])),n:[0,0,0],g:0,c:0,wet:0,wh:0};this.slot="foe",this.w=this.slots.foe.w,e.damage=this.slots.foe.d,e.u.tD.value=this.w.rt.texture,this.t=0,this.con=null,this.ex={},this.blinkT=2,this.blink=0,this.base=new Gt,this.lastM=new Gt,this.hp=1,this.mode="fight",this.flash=0,this.fear=0,this.bright=1,this.heat=0,this.dizzy=0,this.look=Z(0,0,.7),this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.my=[{m:Z(),k:0},{m:Z(),k:0}],this.hf=[this.fp(),this.fp()],this.mf=[this.fp(),this.fp()],this.recoil=[0,0],this.fallT=0,this.bloodHis=0,this.bloodMy=0,this.trail=0,this.showMine=!0,this.showHis=!0}fp(){return{p:Z(),d:Z(0,0,1),u:Z(0,1,0),r:0}}use(t){let e=this.head.u,i=this.slots[this.slot];i.n=e.uNoseOff.value.toArray(),i.g=e.uGumBlood.value,i.c=this.cutN||0,i.wet=e.uWet.value,i.wh=e.uWetH.value;let s=this.slots[this.slot=t];this.w=s.w,this.head.damage=s.d,e.tD.value=s.w.rt.texture,e.uNoseOff.value.fromArray(s.n),e.uGumBlood.value=s.g,this.cutN=s.c,e.uWet.value=s.wet,e.uWetH.value=s.wh}still(){this.fighting=!1,this.low=0,this.filmCon=null,this.push.zero(),this.lean2.zero(),this.soft=0,this.eye.L=this.eye.R=0,this.rot.zero(),this.pos.zero(),this.jaw.zero(),this.con=null,this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.placeHead(0,this.pose),this.recoil=[0,0]}clearMe(){let t=this.slots.me;t.w.clear();for(let e of Si)t.d[e]=0;t.n=[0,0,0],t.g=0,t.c=0,t.wet=0,t.wh=0}mine(t,e,i,s){let r=this.slots.me,a=t>0?"R":"L",l=e==="upper"?"lip":e==="hook"?(Math.random()<.5?"cheek":"eye")+a:Math.random()<.4?"nose":"eye"+a,o=[this.w,this.head.damage,this.cutN,this.bloodMy],h=this.head.u,c=h.uNoseOff.value.toArray(),u=h.uGumBlood.value;this.w=r.w,this.head.damage=r.d,this.cutN=r.c,h.uNoseOff.value.fromArray(r.n),h.uGumBlood.value=r.g,this.wound(l,i,e,-t,s*1.5,0),r.n=h.uNoseOff.value.toArray(),r.g=h.uGumBlood.value,r.c=this.cutN,[this.w,this.head.damage,this.cutN,this.bloodMy]=o,h.uNoseOff.value.fromArray(c),h.uGumBlood.value=u,this.lastMine=l}puppet(t,e,i,s){Object.assign(this.pose,e),this.placeHead(t,this.pose),this.face(t,i,s||this.gazeAt(this.S.cam.position)),this.body(t),this.placeHead(0,this.pose),this.w.step(t),this.head.update(this.tis);let r=this.filmFist;if(r){let a=this.con;a&&!a.done?(this.fistOnFace(r,a),r.mesh.visible=!0,this.filmCon=a):this.filmCon&&(this.fistOff(r,this.filmCon,t),this.filmCon.off>.2&&(r.mesh.visible=!1,this.filmFist=this.filmCon=null))}}shotCam(t,e,i,s=0){let r=this.S.cam;r.position.copy(t);let a=new Gt().lookAt(t,e,Z(0,1,0));r.quaternion.setFromRotationMatrix(a).multiply(new Le().setFromAxisAngle(Z(0,0,1),s)),r.fov=this.fovFor(i)}hideFists(){for(let t of[...this.hisF,...this.myF])t.mesh.visible=!1}reset(t,e){this.rot.zero(),this.pos.zero(),this.jaw.zero(),this.w.clear();for(let i of Si)this.head.damage[i]=0;this.con=null,this.head.u.uNoseOff.value.set(0,0,0),this.head.u.uGumBlood.value=0,this.head.u.uWet.value=0,this.head.u.uWetH.value=0,this.head.u.uFlush.value=0,this.push.zero(),this.lean2.zero(),this.soft=0,this.eye.L=this.eye.R=0,this.fallT=0,this.bloodHis=0,this.dizzy=0,this.hp=1,this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.ex={},this.hisF.forEach(i=>{i.u.uBloodH.value=0}),t?.marks&&t.marks(this),this.cutN=0}placeHead(t,e,i=1){let s=this.rot.x,r=this.pos.x,a=e,l=this.head.head,o=new Ae(a.pitch+s.x,a.yaw+s.y,a.roll+s.z,"YXZ"),h=new Gt().makeRotationFromEuler(new Ae(a.nod||0,a.turn||0,0,"YXZ")),c=new Gt().makeRotationFromEuler(o),u=new Gt().makeTranslation(-en.x,-en.y,-en.z),d=new Gt().makeTranslation(a.x+r.x+en.x,a.y+r.y+en.y,a.z+r.z+en.z);l.copy(h).multiply(d).multiply(c).multiply(u);let f=new Ae(a.pitch*.25,a.yaw*.35+s.y*.18,a.roll*.6+s.z*.1,"YXZ");this.head.body.makeTranslation(a.x*.92+r.x*.6+en.x,a.y+r.y*.5+en.y,a.z+r.z*.6+en.z).multiply(new Gt().makeRotationFromEuler(f)).multiply(u).premultiply(h)}hit(t,e,i,s,r,a){let l=Z(...this.head.Z[s]),o,h=new Bt().setFromMatrix4(this.head.head).transpose();i==="jab"||i==="cross"?o=Z(-e*.16,.02,-1):i==="hook"?o=Z(-e,.05,-.55):i==="upper"?o=Z(-e*.1,1,-.34):o=Z(-e*.3,-.8,-.6),o.normalize(),i==="upper"&&l.set(...this.head.map(e*(/^jaw/.test(s)?.032:.012),-.088,/^jaw/.test(s)?.074:.088)),i==="hook"&&s.startsWith("eye")&&(l.x*=1.25),i==="hook"&&(l.z-=.01);let c=o.clone().applyMatrix3(h).normalize(),u=.075+.03*r,d=(i==="jab"||i==="cross"?.012:.017)+.01*r;this.con={fist:t,side:e,kind:i,zone:s,power:r,P:l,dw:o.clone(),d:c,t:0,T:u,dep:d,last:Z(),first:!0},this.tis.wake([l.x,l.y,l.z]);let f=l.clone().sub(Z(0,-.075,-.005)),m=c.clone().multiplyScalar(r*(i==="hook"?2.4:i==="upper"?2.6:2.3)),_=f.clone().cross(m).multiplyScalar(98);_.x*=.75,_.z+=-e*r*(i==="hook"?2.4:.6),this.con.w=_;let g=o.clone().multiplyScalar(r*1.5+.15);g.y*=.5,this.con.v=g,/jaw|lip|cheek/.test(s)&&(this.con.jy=-e*r*(i==="hook"?2.6:.9),this.con.jo=i==="upper"?-60:95*r)}wound(t,e,i,s,r,a){let l=this.head.damage,o=this.w.uvZ[t];if(this.w.blow(o,e,t),l[t]=Math.min(1,l[t]+r*(t.startsWith("eye")?.024:.017)),t.startsWith("cheek")){let c="eye"+t.slice(-1);l[c]=Math.min(1,l[c]+r*.008)}let h=l[t];if(t==="nose"&&h>.28&&Math.random()<.35+e){let c=Math.random()<.5?1:-1,u=this.w.uvAt([c*.007,-.029,.114]);this.w.stamp(this.w.max,u,.007,.007,[0,.8,0,0],2),this.w.bleed(u,.55,.004),h>.6&&this.head.u.uNoseOff.value.set(-s*.0042,-.001,-.0028)}if(t==="lip"&&h>.22&&(this.head.u.uGumBlood.value=Math.min(.85,this.head.u.uGumBlood.value+e*.5),Math.random()<e+.15)){let c=s*(.008+.01*Math.random());this.w.cut(this.w.uvAt([c,-.058,.105]),.011,1.4+Math.random()*.4,.6)}if(t.startsWith("eye")&&h>.4&&!(this.cutN>2)&&Math.random()<.3+e){this.cutN=(this.cutN||0)+1;let c=t.endsWith("L")?1:-1;this.w.cut(this.w.uvAt([c*(.034+.014*Math.random()),.034,.093]),.02,c*-.35,1)}if(t.startsWith("cheek")&&h>.55&&e>.5&&Math.random()<.4){let c=t.endsWith("L")?1:-1;this.w.cut(this.w.uvAt([c*.046,-.014,.084]),.015,c*.5,.8)}a>.1&&(this.bloodMy=Math.min(1,this.bloodMy+e*.1))}body(t){let e=this.rot.x.clone(),i=this.rot.v.clone(),s=this.pos.v.clone(),r=[],a=this.con;if(a){a.first&&(a.first=!1,this.rot.v.add(a.w),this.pos.v.add(a.v),a.jy&&(this.jaw.v.y+=a.jy,this.jaw.v.x+=a.jo)),a.t+=t;let m=Wt(a.t/a.T),_=a.dep*(1-(1-m)**2),g=a.P.clone().addScaledVector(a.d,_-.0145),v=g.clone().sub(a.last.lengthSq()?a.last:g.clone().addScaledVector(a.d,-.004)).divideScalar(Math.max(t,1e-4));v.length()>6&&v.setLength(6),a.last.copy(g);let T=a.kind==="hook"?Z(0,.25,1):Z(1,0,0),S=T.addScaledVector(a.d,-T.dot(a.d)).normalize();if(m<1){for(let[w,M]of n1)r.push([g.x+S.x*w*.95,g.y+S.y*w*.95,g.z+S.z*w*.95,M,v.x,v.y,v.z,.45]);let x=g.clone().addScaledVector(a.d,-.026);r.push([x.x,x.y,x.z,.031,v.x,v.y,v.z,.35])}a.pos=g,a.ax=S,m>=1&&(a.done=!0)}this.rot.step(t),this.pos.step(t),this.jaw.step(t),this.rot.x.clampLength(0,1);let l=new Bt().setFromMatrix4(this.head.head).transpose(),o=this.pos.v.clone().sub(s).applyMatrix3(l).multiplyScalar(.75),h=this.rot.v.clone().sub(i).multiplyScalar(.85);h.clampLength(0,26),o.clampLength(0,1.4);let c=en,u=h.x,d=h.y,f=h.z;o.x+=-(d*c.z-f*c.y),o.y+=-(f*c.x-u*c.z),o.z+=-(u*c.y-d*c.x),this.tis.jaw(Wt(this.jaw.x.x+this.jawBase(),-1.5,24),Wt(this.jaw.x.y,-.16,.16)),this.tis.alive||r.length?this.tis.step(t,r,[o.x,o.y,o.z],[h.x,h.y,h.z]):(Math.abs(this.jaw.x.x)+Math.abs(this.jaw.x.y)*60>.05||this.jawWas)&&(this.tis.step(t,[],[0,0,0],[0,0,0]),this.jawWas=Math.abs(this.jaw.x.x)>.05),a?.done&&a.t>a.T+.02&&(this.con=null)}jawBase(){return 0}fistOnFace(t,e){let i=this.head.head,s=e.pos.clone().addScaledVector(e.d,.0135).applyMatrix4(i),r=e.kind,a=e.side,l=e.S?e.S():Z(a*(r==="hook"?.2:.14),-.235,r==="hook"?.5:r==="upper"?.42:.6),o=yn(l,s,nn[r](a)),h=Wh[r](a,-1);t.set(s,o,h),e.pw=s,e.dl=o,e.bk=h}fistOff(t,e,i){e.off=(e.off||0)+i;let s=e.off;e.pw??=e.P.clone();let r=e.kind==="upper"?Z(e.side*.25,1.1,.9):e.kind==="hook"?Z(e.side*1.5,-.12,.35):Z(e.side*.5,-.1,1.8);e.pw.addScaledVector(r,i*(1+s*3)),e.dl&&t.set(e.pw,e.dl,e.bk)}face(t,e,i){let s=this.head.w;for(let h of["anger","pain","jaw","fear","slack","grit","smirk"])s[h]=ue(s[h],e[h]||0,e.k||11,t);this.blinkT-=t,this.blinkT<0&&(this.blinkT=1.6+Math.random()*3.4,this.blink=1),this.blink=Math.max(0,this.blink-t*6.5);let r=e.lid??0,a=Math.sin(Math.min(1,this.blink)*Math.PI)**.6,l=Math.max(r,this.blink>0?a:0);this.head.lidL=ue(this.head.lidL,Math.max(l,e.lidL??-9),30,t),this.head.lidR=ue(this.head.lidR,Math.max(l,e.lidR??-9),30,t);let o=this.head.gaze;o[0]=ue(o[0],i[0],14,t),o[1]=ue(o[1],i[1],14,t),this.head.pupil=ue(this.head.pupil,e.pupil??.0023,3,t)}gazeAt(t){let e=t.clone().applyMatrix4(this.head.head.clone().invert());return e.sub(Z(0,.016,.075)),[Wt(Math.atan2(e.x,e.z),-.55,.55),Wt(Math.atan2(e.y,Math.hypot(e.x,e.z)),-.4,.4)]}frame(t,e,i){this.t+=t,this.fighting=!0;let s=this.S,r=i.op,a=i.me,l=this.t,o=this.cam,h=r.state,c=r.a;this.hp=r.hp/r.max;let u=this.pose,d=h==="tele"?Wt(r.t/r.dur):0,f=h==="go"?Wt(r.t/r.dur):0,m=h==="recover"?1-Wt(r.t/Math.min(r.dur,.3)):0,_=c?c.hand:1;this.lv=ue(this.lv||0,(r.lean-(this.lw??r.lean))/Math.max(t,.001),14,t),this.lw=r.lean;let g=Math.min(1,Math.abs(this.lv)/4.5)*(1-Math.min(1,Math.abs(r.lean))),v=r.lean*.165,T=-Math.abs(r.lean)*.04-.058*g-.006*Math.sin(l*5.2),S=-r.back*.15,x=0,w=.05+.015*Math.sin(l*1.9),M=-r.lean*.3;x+=r.lean*.16,w+=.16*g;let p=this.sy=r.stag>0?"":i.f.style||"",y=r.stance||1;if(this.st1=ue(this.st1??1,y,7,t),this.sk=1-.8*(r.daze||0),p==="out"){let D=Math.sin(l*5.6);T-=.016*Math.abs(D)*this.sk,v+=.012*Math.sin(l*2.8)*this.sk,S-=Math.max(0,r.back)*.06,Math.abs(r.backT-(this.bw??r.backT))>.4&&!f&&this.au.play("step",{g:.42,rate:1.25,wet:.15}),this.bw=r.backT}else if(p==="in"){let D=Math.sin(l*3.4);T-=.01+.01*Math.abs(D),v+=.02*D*this.sk,M+=.05*D*this.sk,w+=.05*this.sk}else if(p==="shell"){let D=(1-Math.max(d,f,m))*this.sk,q=r.guard;x+=-this.st1*(.2+.16*q)*D,M+=this.st1*(.07+.07*q)*D,v-=this.st1*.018*D,T-=.01*q*D,w+=(.02+.05*q)*D}let C=this.pk=i.f.peek&&r.stag<=0?1-.8*(r.daze||0):0;if(C){let D=r.dip||0;v=r.lean*.17,T=-.004-.092*D-.022*Math.abs(r.lean)-.004*Math.sin(l*5.2),S-=.015*D,w=.05+.015*Math.sin(l*1.9)+(.035-.05*D)*C,x=-r.lean*.24,M-=r.lean*.06,h==="rest"&&Math.sign(this.lv)!==this.sg&&Math.abs(r.lean)>.5&&(this.sg=Math.sign(this.lv),this.au.play("step",{g:.34,pan:r.lean*.4,rate:1.1+.1*Math.random(),wet:.15}))}if(c&&(d||f||m)){let D=d?Q(0,.7,d):0,q=f||m,O=c.kind==="smash"?1.5:c.kind==="jab"?.45:1;x+=(_*.34*D-_*.46*q)*O,S+=(-.035*D+.085*q)*O,v+=(_*.03*D-_*.05*q)*O,c.kind==="upper"&&(T+=-.055*D+.03*q,w+=.1*D),c.kind==="smash"&&(T+=.03*D-.04*q,w+=-.12*D+.16*q),c.kind==="hook"&&(M+=_*.1*D-_*.14*q)}this.push.step(t),this.lean2.step(t);let b=r.stag>0?1:r.daze||0,R=b*b*(3-2*b);if(this.D=R,v+=this.push.x.x,T+=this.push.x.y,S+=this.push.x.z,M+=this.lean2.x.z,x+=this.lean2.x.y,w+=this.lean2.x.x,R>.01){let D=r.stag>0?1.35:1;v+=(Math.sin(l*2.7)*.06+Math.sin(l*4.6+1)*.022)*R*D,S+=Math.sin(l*2.1+2)*.04*R*D,T-=(.018+.016*Math.sin(l*5.4))*R*D,M+=(Math.sin(l*2.7+.9)*.2+Math.sin(l*6.1)*.05)*R*D,w+=(.1+.11*Math.sin(l*3.3))*R*D,x+=Math.sin(l*1.8+.4)*.26*R*D}i.over;let I=1-this.hp;w+=I*.05+Math.sin(l*(2.2+I*2))*.012*I,this.low>0&&(w+=.07*this.low+(this.look?.[1]||0)*-.5*this.low,x+=(this.look?.[0]||0)*.6*this.low);let L=f?26:C?20:this.low>0?4:12;for(let[D,q]of[["x",v],["y",T],["z",S],["yaw",x],["pitch",w],["roll",M]])u[D]=ue(u[D],q,L,t);this.orbit(t,a);{let D=f||m>.3?5:1e4;u.turn=ue(u.turn||0,this.oy,D,t),u.nod=ue(u.nod||0,this.ox,D,t)}this.placeHead(t,u);let N=this.gazeAt(o.p),z=h==="hurt"||(this.con?1:0)||this.rot.v.length()>3,U={anger:.55+.2*Math.sin(l*.6),pupil:.0019};this.low>0&&(U.anger*=1-this.low,U.fear=.42*this.low,N[0]+=(this.look?.[0]||0)*this.low,N[1]+=(this.look?.[1]||0)*this.low),d&&(U.grit=.35+.5*d,U.anger=.9,c.kind==="smash"&&(U.jaw=.4*d)),f&&(U.grit=1,U.anger=1),z&&(U.pain=1,U.anger=.1,U.lid=.75,U.k=26),b>.12&&!f&&(U.slack=Math.max(U.slack||0,.95*R),U.anger*=1-R,U.lid=Math.max(U.lid||0,(.26+.16*Math.sin(l*2.4))*R+(z?.4:0)),U.pupil=.0019+.0014*R,N[0]+=.34*Math.sin(l*2.3)*R,N[1]+=(.16+.1*Math.sin(l*1.7))*R,U.jaw=Math.max(U.jaw||0,.22*R)),I>.6&&!z&&(U.fear=.35*(I-.6)/.4,U.jaw=.25*I*(.5+.5*Math.sin(l*4.4))),i.f.id==="e"&&h==="rest"&&!z&&b<.1&&(U.smirk=.5),c&&d&&!c.feint&&(N[1]+=.02),this.face(t,U,N),this.body(t),this.placeHead(0,u),this.head.u.uFlush.value=ue(this.head.u.uFlush.value,I*.7,1,t),this.head.u.uSweat.value=.12+.55*Wt(i.t/60)+.2*I,this.head.update(this.tis),this.myCam(t,e,i),this.hisFists(t,i,d,f,m),this.myFists(t,i),this.w.step(t),this.lens(t,e,i)}orbit(t,e){let i=e.lean*t1;this.mv=ue(this.mv||0,(i-(this.mx??i))/Math.max(t,.001),22,t),this.mx=i,this.oy=Math.asin(Wt(i/.635,-1,1)),this.ox=Math.asin((Math.abs(e.lean)*e1+.03*Math.min(1,Math.abs(this.mv)/1.6))/.635),this.oq??=new Le,this.oq.setFromEuler(new Ae(this.ox,this.oy,0,"YXZ"))}myCam(t,e,i){let s=i.me,r=this.cam,a=this.t;r.kick.step(t);let l=s.wob>0?1:0;this.wobK=ue(this.wobK||0,l?s.wobS*(1-Wt(s.fix/.22)):0,l?5:8,t);let o=Math.sin(a*1.7)*.003+.0075*Math.abs(Math.sin(a*3.3))*(1-Math.min(1,Math.abs(s.lean))),h=s.p?s.p.t<s.p.at?Q(.15,1,s.p.t/s.p.at):1-Q(.05,.9,(s.p.t-s.p.at)/(s.p.end-s.p.at)):0,c=s.p?{jab:.45,hook:1,upper:.8}[s.p.kind]*h*s.p.hand:0;this.tw=ue(this.tw||0,c,26,t);let u=-this.tw*.03+.005*Math.sin(a*1.65)+this.wobK*.1+r.kick.x.x,d=.012+o+r.kick.x.y-Math.abs(this.wobK)*.05,f=.635+s.back*.22+r.kick.x.z-this.step(s),m=Math.abs(s.leanT)>.4?Math.sign(s.leanT):0;m!==this.goW&&(m&&!s.wob&&(this.au.play("step",{g:.5,wet:.25,pan:m*.3,rate:1.05}),this.au.play("whoosh",{g:.32,pan:-m*.4,rate:1.25})),this.goW=m),r.p.set(u,d,f);let _=this.pose.x*.42,g=-.022+this.pose.y*.3-Math.abs(this.wobK)*.1,v=new Gt().lookAt(r.p,Z(_+this.wobK*.1,g,0),Z(0,1,0)),T=new Le().setFromRotationMatrix(v),S=-s.lean*.03-this.wobK*.42+r.kick.x.x*.9;T.multiply(new Le().setFromEuler(new Ae(-r.kick.v.z*.012+r.kick.x.y*.9,r.kick.x.x*1.5+this.tw*.055,S+r.kick.x.x*.7+this.tw*.045))),T.premultiply(this.oq),r.p.applyQuaternion(this.oq),this.shake(e,T);let x=this.S.cam;x.position.copy(r.p),x.quaternion.copy(T),x.fov=this.fovFor(r.fov),this.camQ=T}step(t){let e=t.p;if(!e)return 0;let i=e.t<e.at?Q(.1,1,e.t/e.at):1-Q(.15,1,(e.t-e.at)/(e.end-e.at));return i1[e.kind]*i}fovFor(t){let e=this.S.cam.aspect;return e<1.5?2*Math.atan(Math.tan(t*Math.PI/360)*Math.min(1.45,1.5/e))*180/Math.PI:t}shake(t,e){let i=this.cam;if(i.shake=Math.max(0,i.shake-t*(1.4+i.shake*5)),i.shake>.001){let s=i.shake*(this.shakeK??1),r=performance.now()*.001;e.multiply(new Le().setFromEuler(new Ae(Math.sin(r*71)*.022*s,Math.sin(r*83+1)*.022*s,Math.sin(r*57+2)*.035*s)))}}lens(t,e,i){let s=this.S.fx,r=i.me,a=Wt(1-r.hp/38);this.dizzy=Math.max(0,this.dizzy-e*.55),s.hurt.value=ue(s.hurt.value,.12*Wt(1-r.hp/100)+.55*a*(.8+.2*Math.sin(this.t*5))+this.dizzy*.3,6,e),s.blood.value=ue(s.blood.value,.62*Wt((55-r.hp)/55),2,e),s.swL.value=ue(s.swL.value,r.sw.L**1.4*.95,3,e),s.swR.value=ue(s.swR.value,r.sw.R**1.4*.95,3,e),this.soft=Math.max(0,(this.soft||0)-e*(.2+.3*(this.soft||0))),this.blinkMe=Math.max(0,(this.blinkMe||0)-e*4.2);let l=Math.max(0,Math.sin(this.t*5.2))**3;s.soft.value=ue(s.soft.value,Wt(this.soft*(.8+.2*Math.sin(this.t*3.1))+a*(.2+.3*l)+.1*Wt((60-r.hp)/60)),this.soft>s.soft.value?22:7,e),s.dbl.value=this.dizzy*.9+a*.16;for(let h of["L","R"]){let c=this.eye[h]=Math.max(0,this.eye[h]-e*.4),u=s["ey"+h],d=c<.75?.22*Math.max(0,Math.sin(this.t*7+(h==="L"?1:0)))*Wt(c*3):0;u.value=ue(u.value,Wt(c*1.5-d),Wt(c*1.5)>u.value?26:9,e)}s.wob.value=this.dizzy*.8+a*.15,s.ab.value=ue(s.ab.value,0+this.dizzy*.02,9,e),s.white.value=Math.max(0,s.white.value-e*7),s.desat.value=ue(s.desat.value,.1+.45*a,3,e),s.zoom.value=ue(s.zoom.value,0,9,e),s.blur.value=ue(s.blur.value,0,12,e),s.side.value=Math.min(.06,Math.max(0,Math.abs(this.mv||0)-.2)*.036),s.wet.value=Math.max(0,s.wet.value-e*.06),s.lid.value=Math.max(ue(s.lid.value,0,6,e),.85*Math.sin(Math.min(1,this.blinkMe)*Math.PI)**2,a*.1+.1*Wt(this.soft-.5)),s.vig.value=1,s.expo.value=1.5*this.bright;let o=this.S.U.uFlashCol.value;this.flash=Math.max(0,this.flash-e*9),o.set(1,.93,.82).multiplyScalar(this.flash*.24),this.S.U.uFlashPos.value.set(this.cam.p.x,this.cam.p.y+.12,this.cam.p.z-.12)}hisFists(t,e,i,s,r){let a=e.op,l=this.t,o=a.a,h=this.head.body;for(let c=0;c<2;c++){let u=c?-1:1,d=this.hf[c],f=a.guard,m=this.hisF[c],_=c===0==(a.stance||1)>0,g=Math.sin(l*5.2+c*1.3)*.007,v=Z(u*Lt(_?.112:.106,.054,f),Lt(_?-.094:-.1,-.036,f)+g,Lt(_?.225:.175,_?.195:.175,f)+.01*Math.sin(l*2.6+c*2)),T=this.D||0;a.stag>0?(v.x=u*(.25+.07*Math.sin(l*4.4+c*2)),v.y=-.09+.12*Math.sin(l*3.7+c*2.6),v.z=.16+.05*Math.sin(l*3.1+c)):T>.02&&(v.x+=u*(.06+.03*Math.sin(l*3.9+c*2.2))*T,v.y-=(.05-.04*Math.sin(l*3.3+c*2))*T,v.z-=.035*T),this.recoil[c]>0&&(this.recoil[c]=Math.max(0,this.recoil[c]-t*5),v.z-=.06*this.recoil[c],v.x+=u*.03*this.recoil[c]);let S=o&&o.hand>0==(c===0),x=v.clone().applyMatrix4(h),w=Z(u*.85,.3,.42),M=nn.rest(u),p=13,y=0;if(this.sy==="out"?v.lerp(_?Z(u*.108,-.074+g,.262+.022*Math.sin(l*5.6)):Z(u*.06,-.056+g,.15),(1-f)*this.sk):this.sy==="in"?v.lerp(Z(u*.08,-.052+g,.165),(1-f)*this.sk):this.sy==="shell"&&v.lerp(_?Z(u*.088,-.15+g*1.5,.19+.012*Math.sin(l*2.2)):Z(u*.046,-.066+g*.5,.142),(1-f)*this.sk),this.sy&&(x=v.clone().applyMatrix4(h)),this.sy==="in"&&f>.02&&(x.lerp(Z(u*.07,.004+g*.5,.118).applyMatrix4(this.head.head),f*this.sk),w.lerp(Z(u*.95,.1,.3),f),M.lerp(Z(u*.12,-1,.3),f),p=Lt(13,28,f)),this.low>0&&x.lerp(Z(u*.15,-.235,.12).applyMatrix4(h),this.low),this.pk){let R=(i||s)&&!S?1:f,I=Z(u*.074,-.016+g*.4,.112).applyMatrix4(this.head.head);this.recoil[c]>0&&(I.z-=.02*this.recoil[c]),x.lerp(I,R),w.lerp(Z(u*.95,.1,.3),R),M.lerp(Z(u*.12,-1,.3),R),p=Lt(13,34,R)}if(S&&(i||s||r)){let R=o.kind,I={jab:[.112,-.08,.2],cross:[.15,-.085,.07],hook:[.235,-.04,.13],upper:[.1,-.205,.15],smash:[.185,.17,.06]}[R],L=Z(u*I[0],I[1],I[2]).applyMatrix4(h),N=Wh[R](u,1),z=nn[R](u);if(i){let U=Q(.05,.75,i);x.lerp(L,U),M.lerp(z,U),(R==="hook"||R==="upper"||R==="smash")&&w.lerp(N,U),y=-.05*U,i>.8&&x.add(Z(Math.random()-.5,Math.random()-.5,0).multiplyScalar(.004)),p=this.pk?24:16;{let D=Q(.3,.45,Math.abs(e.me.lean));this.aim=Z(Lt(this.cam.p.x,e.me.lean*.061,D),0,.7+e.me.back*.06)}this.from=L}else if(s){let U=Vn(s)*.75+s*.25,D=this.aim||Z(0,0,.7),q=D.clone();q.z-=.088,q.y-=R==="upper"?.006:.028,q.x+=u*(R==="hook"?.045:.012),R==="hook"&&e.me.lean*u>.2&&(q.x=this.cam.p.x+u*.03,q.z=this.cam.p.z+.02,q.y-=.05),x=this.from.clone().lerp(q,U);let O=Math.sin(U*Math.PI);R==="hook"?x.x+=u*.03*O:R==="upper"?x.y-=.03*O:R==="smash"&&(x.y+=.09*O),M=z,w.lerp(N,U),y=.15*U,p=90,this.lastP=x.clone()}else r&&a.t<.1&&this.lastP?(x=this.lastP.clone(),this.passed&&x.add(Z(-u*.05,0,.06)),w=N,M=z,y=.15,p=30):(p=10,y=.1*r)}d.p.lerp(x,1-Math.exp(-p*t)),d.u.lerp(w,1-Math.exp(-Math.min(p,40)*t)),(d.h??=M.clone()).lerp(M,1-Math.exp(-Math.min(p,30)*t)),d.turn=ue(d.turn||0,y,Math.min(p,40),t);let C=Z(u*(.185-.25*Math.max(0,d.turn)),-.235,-.045+d.turn).applyMatrix4(h),b=qs(C,d.p);d.d.copy(yn(C,b,d.h)),m.set(b,d.d,d.u),m.mesh.visible=this.showHis,m.u.uBloodH.value=this.bloodHis}}shoulder(t,e){let i=this.cam.p,s=Z(t*(.185-.3*Math.max(0,e)),-.225,.045-e);return this.oq&&this.fighting&&s.applyQuaternion(this.oq),s.add(i)}myFists(t,e){let i=e.me,s=this.S.cam,r=s.quaternion,a=s.position,l=this.t;this.gk=ue(this.gk||0,i.guardOn?1:0,18,t);for(let o=0;o<2;o++){let h=o?1:-1,c=this.mf[o],u=this.myF[o],d=this.gk,f=o===0,m=Wt(1-i.st/40),_=this.con&&this.con.fist===o?this.con:null,g=i.p&&i.p.hand===h?i.p:null,v=Z(h*Lt(f?.196:.18,.064,d),Lt(f?-.094:-.088,-.046,d)-.025*m+Math.sin(l*5+o*1.6)*.004,Lt(f?-.415:-.355,-.28,d));{let C=i.lean,b=Wt(Math.abs(this.mv||0)/2)*Math.sign(this.mv||0);v.x+=-b*.07-C*.03,v.y+=-.022*Math.abs(C)-.02*Math.abs(b)+h*C*.02,v.z+=.02*Math.abs(b)}i.wob>0&&(v.x+=h*.07,v.y+=.03*Math.sin(l*9+o));let T=v.applyQuaternion(r).add(a),S=Z(h*.55,.62,.55),x=nn.rest(h),w=16,M=0;if(_&&!_.done){c.turn=ue(c.turn||0,.13,30,t),_.S=()=>this.shoulder(h,c.turn),this.fistOnFace(u,_),c.p.copy(_.pw),c.u.copy(_.bk),c.h=nn[_.kind](h),u.mesh.visible=this.showMine,u.u.uBloodH.value=this.bloodMy;continue}if(g&&!g.hit){let C=this.target(g,e),b=Wt(g.t/g.w),R=Wt((g.t-g.w)/(g.at-g.w)),I=Vn(R)*.55+R*.45,L=Math.sin(I*Math.PI),N=g.kind,z={jab:Z(0,.012,.03),hook:Z(h*.085,.035,.05),upper:Z(-h*.025,-.115,.045)}[N].applyQuaternion(r).multiplyScalar(b);T=T.add(z).lerp(C,I),N==="hook"&&(T.x+=h*.075*L),N==="upper"&&(T.y-=.055*L),x.lerp(nn[N](h),Math.max(b*.8,I)),S.lerp(Wh[N](h,-1),N==="jab"?I:Math.max(b*.7,I)),M=-.03*b*(1-R)+.13*I,w=70}else g&&g.hit&&(w=g.t<g.at+.05&&this.whiff?4:11,M=.05);c.p.lerp(T,1-Math.exp(-w*t)),c.u.lerp(S,1-Math.exp(-Math.min(w,40)*t)),(c.h??=x.clone()).lerp(x,1-Math.exp(-Math.min(w,40)*t)),c.turn=ue(c.turn||0,M,Math.min(w,40),t);let p=this.shoulder(h,c.turn),y=qs(p,c.p);c.d.copy(yn(p,y,c.h)),u.set(y,c.d,c.u),u.mesh.visible=this.showMine,u.u.uBloodH.value=this.bloodMy}}target(t,e){let i=t.hand,s=this.head.head;if(e.op.guard>.5&&t.kind!=="upper")return Z(i*.05,-.035,.245).applyMatrix4(this.head.body);let r=this.head.Z[t.zone]||this.head.Z.nose,a=/^eye/.test(t.zone),l=/^jaw/.test(t.zone);return Z(...t.kind==="jab"?[r[0]*1.04,r[1]+(a?.006:l?.004:-.004),r[2]+.008]:t.kind==="hook"?[r[0]*(a?1.62:l?1.36:1.32),r[1]+.006,r[2]-(a?.016:.008)]:this.head.map(l?i*.032:i*.01,-.098,l?.08:.092)).applyMatrix4(s)}event(t,e,i){let s=this.au,r=this.cam,a=this.S,l=e.me;if(t.type==="swing")t.who==="me"?(s.play(t.kind==="jab"?"whoosh":"whooshBig",{pan:t.hand*.4,g:.75,rate:1.05+Math.random()*.15}),t.kind!=="jab"&&s.play("grunt",{g:.26,rate:1.2+.1*Math.random(),wet:.04})):(s.play("whooshBig",{g:1,pan:t.hand*.5,rate:t.kind==="jab"?1.35:1}),s.play("grunt",{g:.55,wet:.3,rate:.9+Math.random()*.12}),this.passed=!1);else if(t.type==="tele")t.kind!=="jab"&&s.play("breathIn",{g:.8,pan:t.hand*.35,rate:1/Math.max(.6,t.dur+.4)+.2});else if(t.type==="hit"&&t.who==="op"){let o=t.hand>0?1:0;if(t.blocked&&t.kind==="jab"||t.blocked&&t.kind==="hook"){s.play("block",{pan:t.hand*.2,g:t.kind==="jab"?.7:1}),this.recoil[t.hand>0?0:1]=1,r.shake=Math.max(r.shake,.12),this.pos.v.add(Z(-t.hand*.1,0,-.25)),this.whiff=!1,i.stop(.03,.3),i.vib(8);return}this.whiff=!1;let h=Math.min(1,Math.max(.2,t.power**.62));this.hit(o,t.hand,t.kind,t.zone,h),s.hit(t.kind,t.zone,h,{pan:t.hand*.12,hurt:this.head.damage[t.zone]||0}),h>.3&&s.play("grunt",{g:.7,delay:.05,wet:.3});{let f=(t.kind==="jab"?.62:1)*h*(t.counter?1.25:1),m=t.kind==="hook"?1:.35;this.push.v.add(Z(-t.hand*m*1.55*f,t.kind==="upper"?.45*f:-.34*f,-(t.kind==="hook"?.7:1.45)*f)),this.lean2.v.add(Z(t.kind==="upper"?-2.4*f:t.kind==="jab"?-1.4*f:.4*f,-t.hand*(t.kind==="hook"?2.9:.8)*f,t.hand*(t.kind==="hook"?3.3:1.2)*f)),h>.5&&s.play("step",{g:.5+.5*h,delay:.16,wet:.3}),h>.62&&s.play("creak",{g:.55,delay:.24,wet:.3})}this.wound(t.zone,h,t.kind,t.hand,t.dmg,1);let c=Z(...this.head.Z[t.zone]).applyMatrix4(this.head.head),u=this.con.d.clone().transformDirection(this.head.head),d=this.head.damage[t.zone];a.drops.burst(c,u.clone().multiplyScalar(.6).add(Z(0,.15,.25)),4+18*h|0,1.5+1.8*h,1,.55,.001),d>.18&&this.gore&&(a.drops.burst(c,u.clone().add(Z(0,.2,.3)),6+40*h*d*1.4|0,1.3+2.1*h,0,.5,.0013),h>.4&&s.play("blood",{g:.5,delay:.12})),r.shake=Math.max(r.shake,.22+.55*h),this.flash=.25+.9*h,r.kick.v.z-=.22*h,i.stop(.028+.055*h+(t.counter?.05:0),.06,.012),(t.counter&&h>.35||h>.9)&&i.slow(.18+.2*h,.28),a.fx.zoom.value=.018+.045*h,t.combo>3&&t.combo%2===0&&(s.play("roar",{g:Math.min(.5,.12+.05*t.combo),wet:.5,rate:1.1}),a.crowd.material.uniforms.uExc.value=1),i.vib(10+40*h|0)}else if(t.type==="miss"&&t.who==="me")this.whiff=!0;else if(t.type==="hit"&&t.who==="me"){let o=t.power;t.blocked&&s.play("block",{g:.8,pan:t.hand*.35,rate:.84+Math.random()*.06,wet:.1});let h=t.blocked?.3:1;if(r.kick.v.add(Z(-t.hand*(t.kind==="hook"?2.5:.9),t.kind==="upper"?1.5:-.25,1.3).multiplyScalar((.4+o)*h)),o>.3&&s.play("grunt",{g:.5,rate:1.12,delay:.03,wet:.05}),r.shake=Math.max(r.shake,(.35+.75*o)*h),!t.blocked){if(a.fx.white.value=.2+.45*o,this.dizzy=Math.min(1,this.dizzy+.22+.62*o),this.soft=Math.min(1.15,(this.soft||0)+.42+.85*o),o>.45&&(this.blinkMe=1),a.fx.ab.value=.06*(.5+o),a.fx.blur.value=.05+.1*o,a.fx.dir.value.set(-t.hand*(t.kind==="hook"?1:.3),t.kind==="upper"?1:.15),s.muffle(.35+.5*o,.01),setTimeout(()=>s.muffle(0,.5),260+700*o),o>.5&&s.play("ring",{g:o*.9,wet:0}),this.bloodHis=Math.min(.9,this.bloodHis+.08*o),this.mine(t.hand,t.kind,o,t.dmg),s.hit(t.kind,this.lastMine||"cheekL",Math.min(1,.3+o),{pan:t.hand*.35,me:!0,wet:.04,hurt:1-l.hp/100}),/^eye/.test(this.lastMine)){let c=this.lastMine.slice(-1),u=this.eye[c==="L"?"R":"L"];this.eye[c]=Math.min(u>.35?.55:1.35,this.eye[c]+(.55+1.1*o)/e.k.sight)}i.stop(.03+.035*o,.1,0)}i.vib(t.blocked?25:[40,30,50+60*o|0])}else t.type==="stance"?(s.play("step",{g:.9,wet:.25}),s.play("step",{g:.7,delay:.13,rate:1.15,wet:.25})):t.type==="slip"?(this.passed=!0,t.perfect&&(i.slow(.55,.28),s.muffle(.45,.02),setTimeout(()=>s.muffle(0,.2),420),s.play("heart",{g:.8,wet:0}),i.vib(12))):t.type==="stagger"?(s.play("creak",{g:1,wet:.3}),a.crowd.material.uniforms.uExc.value=1,s.play("roar",{g:.55,wet:.5})):t.type==="wobble"?(s.play("creak",{g:1.2,wet:.2}),i.vib([30,40,30,40,30])):t.type==="steady"?s.play("step",{g:.8}):t.type==="slipoff"&&(s.play("boom",{g:.5}),s.play("creak",{g:1}),r.shake=1,a.fx.black.value=.6,this.dizzy=.8,this.soft=1,i.vib(120))}};var Pd={ko:"\uD55C\uAD6D\uC5B4",en:"English",zh:"\u4E2D\u6587"},s1={title:["BRUTAL DARK","BRUTAL DARK","BRUTAL DARK"],tag:["\uBCF4\uC774\uB294 \uAC74 \uC5BC\uAD74\uACFC \uC8FC\uBA39\uBFD0","All you see is a face and two fists","\u770B\u5F97\u89C1\u7684\u53EA\u6709\u8138\u548C\u62F3\u5934"],start:["\uB208\uC744 \uB72C\uB2E4","Open your eyes","\u7741\u5F00\u773C\u775B"],cont:["\uB2E4\uC2DC \uC5B4\uB460 \uC18D\uC73C\uB85C","Back into the dark","\u56DE\u5230\u9ED1\u6697\u4E2D"],fresh:["\uCC98\uC74C\uBD80\uD130","From the beginning","\u4ECE\u5934\u5F00\u59CB"],opts:["\uC124\uC815","Settings","\u8BBE\u7F6E"],how:["\uC870\uC791","Controls","\u64CD\u4F5C"],cred:["\uB9CC\uB4E0 \uAC83\uB4E4","Credits","\u81F4\u8C22"],back:["\uB3CC\uC544\uAC00\uAE30","Back","\u8FD4\u56DE"],resume:["\uACC4\uC18D","Resume","\u7EE7\u7EED"],quit:["\uCC98\uC74C \uD654\uBA74","Title screen","\u8FD4\u56DE\u6807\u9898"],paused:["\uBA48\uCDA4","Paused","\u6682\u505C"],skip:["\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uB118\uC5B4\uAC11\uB2C8\uB2E4","Tap to skip","\u70B9\u6309\u8DF3\u8FC7"],load:["\uC5B4\uB460\uC5D0 \uB208\uC774 \uC775\uB294 \uC911","Your eyes are getting used to the dark","\u773C\u775B\u6B63\u5728\u9002\u5E94\u9ED1\u6697"],fail:["\uC774 \uAE30\uAE30\uC758 \uBE0C\uB77C\uC6B0\uC800\uB294 WebGL 2\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 \uAC8C\uC784\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","This browser has no WebGL 2, so the game cannot run here.","\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2\uFF0C\u65E0\u6CD5\u8FD0\u884C\u6E38\u620F\u3002"],p1:["\uD1F4\uADFC\uAE38\uC774\uC5C8\uB2E4.","I was on my way home from work.","\u90A3\u662F\u4E0B\u73ED\u56DE\u5BB6\u7684\u8DEF\u4E0A\u3002"],p2:["\uB204\uAC00 \uB0B4 \uC774\uB984\uC744 \uBD88\uB800\uACE0","Somebody said my name,","\u6709\u4EBA\u53EB\u4E86\u6211\u7684\u540D\u5B57\uFF0C"],p3:["\uB3CC\uC544\uBCF8 \uAC83\uAE4C\uC9C0 \uAE30\uC5B5\uB09C\uB2E4.","and I remember turning round.","\u6211\u53EA\u8BB0\u5F97\u81EA\u5DF1\u56DE\u4E86\u5934\u3002"],wake1:["\uC815\uC2E0 \uCC28\uB824","Wake up","\u9192\u9192"],wake2:["\uC815\uC2E0 \uCC28\uB824!","WAKE UP","\u9192\u9192\uFF01"],n0:["\uCCAB \uBC88\uC9F8","The first","\u7B2C\u4E00\u4E2A"],n1:["\uB450 \uBC88\uC9F8","The second","\u7B2C\u4E8C\u4E2A"],n2:["\uC138 \uBC88\uC9F8","The third","\u7B2C\u4E09\u4E2A"],n3:["\uB124 \uBC88\uC9F8","The fourth","\u7B2C\u56DB\u4E2A"],n4:["\uB9C8\uC9C0\uB9C9","The last","\u6700\u540E\u4E00\u4E2A"],a:["\uCC98\uC74C\uC5D4 \uB2E4 \uADF8\uB807\uAC8C \uB5A8\uC5B4.","Everybody shakes like that at first.","\u4E00\u5F00\u59CB\u8C01\u90FD\u8FD9\u4E48\u6296\u3002"],b:["\uBA87 \uBC88\uC9F8\uC57C, \uB10C?","Which number are you?","\u4F60\u662F\u7B2C\u51E0\u4E2A\uFF1F"],c:["\uAE08\uBC29 \uB05D\uB0B4 \uC904\uAC8C.","I\u2019ll make it quick.","\u6211\u4F1A\u5F88\u5FEB\u7ED3\u675F\u7684\u3002"],d:["\uB610 \uC77C\uC5B4\uB0AC\uB098\u2026 \uBBF8\uC548\uD558\uB124. \uB098\uBD80\uD130 \uC0B4\uC544\uC57C\uACA0\uB124.","Up again\u2026 I\u2019m sorry, son. I have to save myself first.","\u53C8\u8D77\u6765\u4E86\u2026\u2026\u5BF9\u4E0D\u4F4F\u3002\u6211\u5F97\u5148\u987E\u81EA\u5DF1\u6D3B\u547D\u3002"],d1:["\uB098\uB3C4 \uB04C\uB824\uC640\uC11C, \uC77C\uC5B4\uB098\uB2C8 \uC5EC\uAE30\uC77C\uC138.","They dragged me in too. I woke up right here.","\u6211\u4E5F\u662F\u88AB\u62D6\u6765\u7684\u3002\u4E00\u9192\u6765\uFF0C\u5C31\u5728\u8FD9\u513F\u4E86\u3002"],d2:["\uB4E4\uC5B4 \uBCF4\uB2C8 \uBA87 \uD310\uC744 \uC774\uAE34 \uC774\uB4E4\uC740 \uB098\uAC08 \uC218 \uC788\uB2E4\uB354\uAD70\u2026 \uC9C0\uBA74\u2026","They say a man who wins enough of these gets to leave\u2026 If he loses\u2026","\u542C\u8BF4\uFF0C\u8D62\u4E0A\u51E0\u573A\u7684\u4EBA\u5C31\u80FD\u51FA\u53BB\u2026\u2026\u8981\u662F\u8F93\u4E86\u2026\u2026"],d3:["\uBBF8\uC548\uD558\uB124. \uC5B4\uCA54 \uC218 \uC5C6\uC5B4. \uB098\uBD80\uD130 \uC0B4\uC544\uC57C\uACA0\uB124\u2026","I\u2019m sorry. There\u2019s no other way. I have to save myself first\u2026","\u5BF9\u4E0D\u4F4F\u3002\u6CA1\u6709\u522B\u7684\u529E\u6CD5\u3002\u6211\u5F97\u5148\u987E\u81EA\u5DF1\u6D3B\u547D\u2026\u2026"],e:["\uC774\uAE30\uBA74 \uB098\uAC04\uB2E4\uACE0? \uB098\uB3C4 \uADF8 \uB9D0\uC744 \uBBFF\uC5C8\uC9C0.","Win and you walk free? I believed that too.","\u8D62\u4E86\u5C31\u80FD\u51FA\u53BB\uFF1F\u6211\u5F53\u5E74\u4E5F\u4FE1\u8FC7\u3002"],w0:["\uADF8\uAC00 \uB5A8\uC5B4\uC9C0\uB294 \uC18C\uB9AC\uB294 \uB05D\uB0B4 \uB4E4\uB9AC\uC9C0 \uC54A\uC558\uB2E4.","I never heard him land.","\u59CB\u7EC8\u6CA1\u6709\u542C\u89C1\u4ED6\u843D\u5730\u7684\u58F0\u97F3\u3002"],w1:["\uADF8\uC758 \uC8FC\uBA38\uB2C8\uC5D0\uC11C \uC9D1 \uC5F4\uC1E0\uAC00 \uB5A8\uC5B4\uC84C\uB2E4.","A house key fell out of his pocket.","\u4ED6\u7684\u53E3\u888B\u91CC\u6389\u51FA\u4E86\u4E00\u628A\u5BB6\u95E8\u94A5\u5319\u3002"],w2:["\uADF8\uB294 \uACE0\uB9D9\uB2E4\uACE0 \uD588\uB2E4.","He said thank you.","\u4ED6\u8BF4\u4E86\u58F0\u8C22\u8C22\u3002"],w3:["\uBC15\uC218 \uC18C\uB9AC\uAC00 \uC870\uAE08 \uB354 \uCEE4\uC84C\uB2E4.","The clapping was a little louder this time.","\u638C\u58F0\u6BD4\u521A\u624D\u66F4\u54CD\u4E86\u4E00\u4E9B\u3002"],dr0:["\uC815\uC2E0 \uCC28\uB824. \uC544\uC9C1 \uC548 \uB05D\uB0AC\uC5B4.","Wake up. You\u2019re not done yet.","\u9192\u9192\u3002\u8FD8\u6CA1\u5B8C\u5462\u3002"],dr1:["\uB610 \uC654\uB124. \uC774\uAC78\uB85C {n}\uBC88\uC9F8\uC57C.","You again. That makes {n}.","\u53C8\u662F\u4F60\u3002\u8FD9\u662F\u7B2C {n} \u6B21\u4E86\u3002"],dr2:["\uD558\uB098\uB9CC \uD574 \uC904 \uC218 \uC788\uC5B4. \uACE8\uB77C.","I can do one thing for you. Choose.","\u6211\u53EA\u80FD\u5E2E\u4F60\u4E00\u6837\u3002\u9009\u5427\u3002"],dr3:["\uB0B4\uBCF4\uB0B4.","Send him back out.","\u9001\u4ED6\u51FA\u53BB\u3002"],loot:["\uB5A8\uC5B4\uC9C4 \uC790\uB9AC\uC5D0 \uB0A8\uC740 \uAC83 \u2014 \uD558\uB098\uB9CC \uCC59\uAE34\uB2E4","What he left behind \u2014 take one","\u4ED6\u7559\u4E0B\u7684\u4E1C\u897F\u2014\u2014\u53EA\u80FD\u62FF\u4E00\u6837"],pk_pow:["\uC8FC\uBA39\uC5D0 \uBD95\uB300\uB97C \uB354 \uAC10\uB294\uB2E4","More wrap on the fists","\u62F3\u5934\u518D\u7F20\u4E00\u5C42\u7EF7\u5E26"],pk_take:["\uCF54\uC5D0 \uC19C\uC744 \uCC44\uC6B4\uB2E4","Cotton up the nose","\u9F3B\u5B50\u585E\u4E0A\u68C9\u82B1"],pk_slow:["\uB3D9\uACF5\uC5D0 \uC57D\uC744 \uB123\uB294\uB2E4","Drops in the pupils","\u5F80\u77B3\u5B54\u91CC\u6EF4\u836F"],pk_wind:["\uAC15\uC2EC\uC81C\uB97C \uB9DE\uB294\uB2E4","A shot for the heart","\u6253\u4E00\u9488\u5F3A\u5FC3\u5242"],pk_foot:["\uBC1C\uBC14\uB2E5\uC5D0 \uC1A1\uC9C4\uC744 \uBC14\uB978\uB2E4","Resin on the soles","\u811A\u5E95\u62B9\u4E0A\u677E\u8102"],pk_sight:["\uBD80\uC740 \uB208\uC744 \uC9F8\uC11C \uD53C\uB97C \uBE80\uB2E4","Lance the swollen eye","\u5212\u5F00\u80BF\u773C\u653E\u8840"],pd_pow:["\uC8FC\uBA39\uC774 15% \uC138\uC9C4\uB2E4","Punches 15% harder","\u62F3\u529B +15%"],pd_take:["\uB9DE\uB294 \uD53C\uD574 12% \uC904\uC5B4\uB4E0\uB2E4","Take 12% less damage","\u53D7\u5230\u4F24\u5BB3 \u221212%"],pd_slow:["\uD53C\uD55C \uB4A4 \uB418\uBC1B\uC544\uCE60 \uD2C8\uC774 35% \uAE38\uC5B4\uC9C4\uB2E4","Counter window 35% longer","\u95EA\u907F\u540E\u7684\u53CD\u51FB\u65F6\u95F4 +35%"],pd_wind:["\uC228\uC774 25% \uB35C \uCC2C\uB2E4","Tire 25% slower","\u4F53\u529B\u6D88\u8017 \u221225%"],pd_foot:["\uB2E4\uB9AC \uC704\uC5D0\uC11C 30% \uB35C \uD718\uCCAD\uC778\uB2E4","Balance 30% steadier","\u5E73\u8861 +30%"],pd_sight:["\uC2DC\uC57C\uAC00 \uB3CC\uC544\uC624\uACE0 40% \uB35C \uBD93\uB294\uB2E4","Sight returns, swells 40% less","\u6062\u590D\u89C6\u91CE\uFF0C\u80BF\u80C0 \u221240%"],cueL:["\uC67C\uCABD\uC73C\uB85C","Left","\u5411\u5DE6"],cueR:["\uC624\uB978\uCABD\uC73C\uB85C","Right","\u5411\u53F3"],cueA:["\uC606\uC73C\uB85C \uD53C\uD574","Slip it","\u4FA7\u8EAB\u8EB2\u5F00"],tip_b:["\uC544\uC6C3\uBCF5\uC11C \u2014 \uB2FF\uC9C0 \uC54A\uB294 \uACF3\uC5D0\uC11C \uC7AC\uB2E4\uAC00 \uC7BD\uC73C\uB85C \uB4E4\uC5B4\uC628\uB2E4. \uB4E4\uC5B4\uC62C \uB54C \uBC1B\uC544\uCE58\uAC70\uB098 {w} \uBD99\uC5B4\uB77C.","Out-boxer: he waits out of reach and comes in behind the jab. Hit him as he steps in, or {w}.","\u5916\u56F4\u62F3\u624B\uFF1A\u5728\u591F\u4E0D\u7740\u7684\u5730\u65B9\u7B49\uFF0C\u7528\u523A\u62F3\u8FDB\u6765\u3002\u8D81\u4ED6\u8FDB\u6765\u65F6\u6253\uFF0C\u6216\u8005{w}\u8D34\u4E0A\u53BB\u3002"],w_c:["W\uB85C","press W and close in","\u6309 W "],w_b:["\uC704 \uD654\uC0B4\uD45C\uB85C","press the up arrow and close in","\u6309\u4E0A\u7BAD\u5934"],mv_tilt:["\uAE30\uC6B8\uC774\uAE30 (\uC790\uC774\uB85C\xB7\uAC00\uC18D\uB3C4)","Tilt (gyroscope, accelerometer)","\u503E\u659C\uFF08\u9640\u87BA\u4EEA\u3001\u52A0\u901F\u5EA6\u8BA1\uFF09"],mv_btn:["\uBC84\uD2BC","Buttons","\u6309\u94AE"],w_m:["\uD734\uB300\uD3F0 \uC717\uBCC0\uC744 \uBC00\uC5B4","push the top edge away and close in","\u63A8\u624B\u673A\u4E0A\u6CBF"],tip_a:["\uC778\uD30C\uC774\uD130 \u2014 \uAC00\uB4DC\uB97C \uC62C\uB9AC\uACE0 \uBC00\uACE0 \uB4E4\uC5B4\uC628\uB2E4. \uB9C9\uD788\uBA74 \uBC14\uB85C \uD6C5\uC774 \uC628\uB2E4. \uC5B4\uD37C\uB85C \uAC00\uB4DC\uB97C \uB6AB\uC5B4\uB77C.","In-fighter: he walks in behind a high guard and hooks back at whatever he blocks. Split the guard with uppercuts.","\u8FD1\u8EAB\u62F3\u624B\uFF1A\u4E3E\u9AD8\u9632\u5B88\u5F80\u524D\u538B\uFF0C\u6321\u4F4F\u5C31\u7ACB\u523B\u8FD8\u52FE\u62F3\u3002\u7528\u4E0A\u52FE\u62F3\u6495\u5F00\u9632\u5B88\u3002"],tip_c:["\uD53C\uCE74\uBD80 \u2014 \uB450 \uC8FC\uBA39\uC744 \uBCFC\uC5D0 \uBD99\uC774\uACE0 \uD754\uB4E0\uB2E4. \uACE0\uAC1C\uAC00 \uAC00\uC6B4\uB370\uB85C \uC219\uC5EC\uC9C8 \uB54C \uC62C\uB824 \uCCD0\uB77C.","Peek-a-boo: both fists glued to his cheeks, always swaying. Come up from under when his head dips through the middle.","\u8EB2\u732B\u732B\u5F0F\uFF1A\u53CC\u62F3\u8D34\u8138\u4E0D\u505C\u6447\u6643\u3002\u7B49\u4ED6\u4F4E\u5934\u7ECF\u8FC7\u4E2D\u95F4\u65F6\uFF0C\u4ECE\u4E0B\u5F80\u4E0A\u6253\u3002"],tip_e:["\uCE74\uC6B4\uD130 \uD380\uCC98 \u2014 \uD5DB\uCE58\uBA74 \uBC14\uB85C \uB9DE\uB294\uB2E4. \uB298 \uAC19\uC740 \uCABD\uC73C\uB85C \uD53C\uD558\uBA74 \uC77D\uD78C\uB2E4. \uBA3C\uC800 \uCE58\uAC8C \uD558\uACE0 \uBC1B\uC544\uCCD0\uB77C.","Counter-puncher: miss and he hits you. Slip the same way every time and he reads it. Make him lead, then answer.","\u53CD\u51FB\u62F3\u624B\uFF1A\u6253\u7A7A\u5C31\u4F1A\u6328\u6253\u3002\u603B\u5F80\u540C\u4E00\u8FB9\u8EB2\u4F1A\u88AB\u770B\u7A7F\u3002\u8BA9\u4ED6\u5148\u51FA\u624B\uFF0C\u518D\u53CD\u51FB\u3002"],cueB:["\uBC18\uB300\uB85C \uAE30\uC6B8\uC5EC","Lean the other way","\u5F80\u53CD\u65B9\u5411\u503E"],cueHit:["\uC9C0\uAE08 \uCCD0","Now","\u51FA\u62F3"],b_hp:["\uD53C","Health","\u8840\u91CF"],b_st:["\uCCB4\uB825","Stamina","\u4F53\u529B"],b_op:["\uC0C1\uB300","Him","\u5BF9\u624B"],down:["\uC77C\uC5B4\uB098\uC9C0 \uB9C8.","Stay down.","\u522B\u8D77\u6765\u3002"],cueS:["\uB4A4\uB85C","Back","\u5411\u540E"],l_brief:["\uC2F8\uC6B0\uB294 \uBC95","How to fight","\u600E\u4E48\u6253"],s_h:["\uD734\uB300\uD3F0\uC744 \uAE30\uC6B8\uC5EC\uC11C \uD53C\uD558\uAE30","Tilt the phone to dodge","\u503E\u659C\u624B\u673A\u6765\u95EA\u907F"],s_1:["\uC774 \uAC8C\uC784\uC740 \uD734\uB300\uD3F0\uC758 \uC790\uC774\uB85C \uC13C\uC11C\uC640 \uAC00\uC18D\uB3C4 \uC13C\uC11C\uB85C \uAE30\uC6B8\uAE30\uB97C \uC77D\uC2B5\uB2C8\uB2E4.","This game reads the tilt of your phone from its gyroscope and accelerometer.","\u672C\u6E38\u620F\u901A\u8FC7\u624B\u673A\u7684\u9640\u87BA\u4EEA\u548C\u52A0\u901F\u5EA6\u4F20\u611F\u5668\u8BFB\u53D6\u503E\u659C\u3002"],s_2:["\uC67C\uCABD, \uC624\uB978\uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uAE30","Lean it left or right","\u5411\u5DE6\u3001\u5411\u53F3\u503E\u659C"],s_2b:["\uC717\uBCC0\uC744 \uBC00\uBA74 \uC55E\uC73C\uB85C, \uB2F9\uAE30\uBA74 \uB4A4\uB85C","Push the top edge away to step in, pull it to step back","\u63A8\u4E0A\u6CBF\u524D\u8FDB\uFF0C\u62C9\u4E0A\u6CBF\u540E\u9000"],s_3:["\uC77D\uC740 \uAC12\uC740 \uC774 \uD734\uB300\uD3F0 \uC548\uC5D0\uC11C\uB9CC \uC4F0\uACE0 \uC5B4\uB514\uC5D0\uB3C4 \uBCF4\uB0B4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","The readings stay on this phone and are never sent anywhere.","\u8BFB\u53D6\u7684\u6570\u636E\u53EA\u5728\u672C\u673A\u4F7F\u7528\uFF0C\u4E0D\u4F1A\u53D1\u9001\u5230\u4EFB\u4F55\u5730\u65B9\u3002"],s_4:["\uB204\uB974\uBA74 \uD734\uB300\uD3F0\uC774 \uC13C\uC11C\uB97C \uD5C8\uC6A9\uD560\uC9C0 \uBB3B\uC2B5\uB2C8\uB2E4. \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC73C\uBA74 \uBC84\uD2BC\uC73C\uB85C \uBC14\uB01D\uB2C8\uB2E4.","Your phone will ask to allow the sensors. If you say no, buttons take their place.","\u70B9\u51FB\u540E\u624B\u673A\u4F1A\u8BE2\u95EE\u662F\u5426\u5141\u8BB8\u4F20\u611F\u5668\u3002\u5982\u679C\u4E0D\u5141\u8BB8\uFF0C\u4F1A\u6539\u7528\u6309\u94AE\u3002"],s_yes:["\uAE30\uC6B8\uC774\uAE30\uB85C \uD558\uAE30","Tilt to dodge","\u4F7F\u7528\u503E\u659C"],s_use:["\uAE30\uC6B8\uC774\uAE30\uB85C \uD558\uAE30","Tilt to dodge","\u4F7F\u7528\u503E\u659C"],s_no:["\uBC84\uD2BC\uC73C\uB85C \uD558\uAE30","Use buttons instead","\u6539\u7528\u6309\u94AE"],s_go:["\uC2DC\uC791","Start","\u5F00\u59CB"],s_try:["\uC13C\uC11C\uAC00 \uCF1C\uC84C\uC2B5\uB2C8\uB2E4. \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC5EC \uBCF4\uC138\uC694.","The sensors are on. Lean the phone left and right.","\u4F20\u611F\u5668\u5DF2\u5F00\u542F\u3002\u8BF7\u5DE6\u53F3\u503E\u659C\u8BD5\u8BD5\u3002"],s_btn:["\uD654\uC0B4\uD45C \uBC84\uD2BC\uC73C\uB85C \uD53C\uD569\uB2C8\uB2E4. \uC124\uC815\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Dodge with the arrow buttons. You can change this in Settings.","\u7528\u7BAD\u5934\u6309\u94AE\u95EA\u907F\u3002\u53EF\u4EE5\u5728\u8BBE\u7F6E\u4E2D\u66F4\u6539\u3002"],s_deny:["\uC13C\uC11C\uB97C \uC4F8 \uC218 \uC5C6\uC5B4 \uD654\uC0B4\uD45C \uBC84\uD2BC\uC73C\uB85C \uD53C\uD569\uB2C8\uB2E4. \uC124\uC815\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","The sensors are not available, so you dodge with the arrow buttons. You can change this in Settings.","\u65E0\u6CD5\u4F7F\u7528\u4F20\u611F\u5668\uFF0C\u6539\u7528\u7BAD\u5934\u6309\u94AE\u95EA\u907F\u3002\u53EF\u4EE5\u5728\u8BBE\u7F6E\u4E2D\u66F4\u6539\u3002"],s_deny2:["\uC13C\uC11C\uAC00 \uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uC5F4\uBA74 \uB2E4\uC2DC \uBB3C\uC5B4\uBD05\uB2C8\uB2E4.","The sensors were not allowed. Close the browser completely and open it again to be asked again.","\u4F20\u611F\u5668\u672A\u83B7\u8BB8\u53EF\u3002\u5B8C\u5168\u5173\u95ED\u6D4F\u89C8\u5668\u540E\u518D\u6253\u5F00\uFF0C\u4F1A\u91CD\u65B0\u8BE2\u95EE\u3002"],l_tap:["\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC791","Tap anywhere to start","\u70B9\u51FB\u5C4F\u5E55\u5F00\u59CB"],l_any:["\uC544\uBB34 \uD0A4\uB098 \uB204\uB974\uBA74 \uC2DC\uC791","Press any key to start","\u6309\u4EFB\u610F\u952E\u5F00\u59CB"],g1:["\uC0C1\uB300\uC758 \uD53C\uB97C \uBA3C\uC800 \uBC14\uB2E5\uB0B4\uBA74 \uC774\uAE34\uB2E4.","Empty his health before he empties yours.","\u5148\u628A\u5BF9\u624B\u7684\u8840\u91CF\u6253\u7A7A\u5C31\u8D62\u3002"],g2:["\uC8FC\uBA39\uC744 \uC4F0\uBA74 \uCCB4\uB825\uC774 \uD655 \uC900\uB2E4. \uCE58\uC9C0 \uC54A\uACE0 \uD53C\uD558\uACE0 \uC788\uC73C\uBA74 \uAE08\uBC29 \uB2E4\uC2DC \uCC2C\uB2E4.","Punches burn stamina. Stop punching, keep slipping, and it comes back fast.","\u51FA\u62F3\u4F1A\u731B\u8017\u4F53\u529B\u3002\u505C\u624B\u95EA\u8EB2\uFF0C\u5F88\u5FEB\u5C31\u4F1A\u6062\u590D\u3002"],g3:["\uC4F0\uB7EC\uC9C0\uBA74 \uB204\uAC00 \uBB3C\uC744 \uB07C\uC5B9\uC5B4 \uAE68\uC6B4\uB2E4. \uADF8\uB54C \uAC15\uD574\uC9C8 \uAC83 \uD558\uB098\uB97C \uACE0\uB978\uB2E4. \uC0C1\uB300\uAC00 \uC785\uC740 \uD53C\uD574\uB3C4 \uC77C\uBD80 \uB0A8\uC544 \uC788\uB2E4.","Go down and somebody wakes you with a bucket of water. Pick one thing to get stronger. Some of the damage you did to him stays.","\u5012\u4E0B\u540E\u4F1A\u6709\u4EBA\u6CFC\u6C34\u628A\u4F60\u5F04\u9192\uFF0C\u90A3\u65F6\u53EF\u9009\u4E00\u6837\u53D8\u5F3A\u3002\u4F60\u7ED9\u5BF9\u624B\u9020\u6210\u7684\u4F24\u4E5F\u4F1A\u7559\u4E0B\u4E00\u90E8\u5206\u3002"],y_jab:["\uBE60\uB974\uACE0 \uCCB4\uB825\uC744 \uC870\uAE08\uB9CC \uC4F4\uB2E4. \uC5F0\uD0C0\uC758 \uC2DC\uC791.","Fast and cheap. Start every combination with it.","\u5FEB\uFF0C\u8017\u4F53\u529B\u5C11\u3002\u8FDE\u6253\u7684\u8D77\u624B\u3002"],y_hook:["\uC138\uC9C0\uB9CC \uCCB4\uB825\uC744 \uB9CE\uC774 \uC4F4\uB2E4. \uC0C1\uB300 \uACE0\uAC1C\uAC00 \uAE30\uC6B4 \uCABD\uC744 \uB178\uB9B0\uB2E4.","Hard, but costs a lot. Catch him on the side he leans to.","\u91CD\uFF0C\u4F46\u5F88\u8017\u4F53\u529B\u3002\u6253\u4ED6\u5934\u504F\u8FC7\u53BB\u7684\u90A3\u4E00\u4FA7\u3002"],y_up:["\uAC00\uC7A5 \uC138\uACE0 \uAC00\uB4DC\uB97C \uB6AB\uB294\uB2E4. \uCCB4\uB825\uB3C4 \uAC00\uC7A5 \uB9CE\uC774 \uC4F4\uB2E4.","The hardest, and it goes through a guard. Costs the most.","\u6700\u91CD\uFF0C\u80FD\u7A7F\u8FC7\u9632\u5B88\u3002\u6700\u8017\u4F53\u529B\u3002"],y_weave:["\uCCB4\uB825\uC774 \uB4E4\uC9C0 \uC54A\uB294\uB2E4. \uD6C5\uC740 \uB0A0\uC544\uC624\uB294 \uBC18\uB300\uCABD\uC73C\uB85C \uD53C\uD55C\uB2E4.","Free. Slip a hook to the side it is not coming from.","\u4E0D\u8017\u4F53\u529B\u3002\u52FE\u62F3\u8981\u5F80\u76F8\u53CD\u65B9\u5411\u8EB2\u3002"],y_back:["\uD6C5\uACFC \uC5B4\uD37C\uB97C \uD53C\uD560 \uB54C \uC88B\uB2E4.","Good against hooks and uppercuts.","\u9002\u5408\u8EB2\u52FE\u62F3\u548C\u4E0A\u52FE\u62F3\u3002"],y_guard:["\uD53C\uD574\uAC00 \uD06C\uAC8C \uC900\uB2E4. \uC5B4\uD37C\uB294 \uBABB \uB9C9\uB294\uB2E4.","Takes most of the sting out. Does not stop uppercuts.","\u5927\u5E45\u51CF\u4F24\u3002\u6321\u4E0D\u4F4F\u4E0A\u52FE\u62F3\u3002"],y_counter:["\uB2FF\uAE30 \uC9C1\uC804\uC5D0 \uD53C\uD558\uBA74 \uC2DC\uAC04\uC774 \uB290\uB824\uC9C4\uB2E4. \uADF8\uB54C \uCE5C \uC8FC\uBA39\uC774 \uAC00\uC7A5 \uC544\uD504\uB2E4.","Slip at the last moment and time slows. That punch hurts most.","\u5728\u6700\u540E\u4E00\u523B\u95EA\u5F00\uFF0C\u65F6\u95F4\u4F1A\u53D8\u6162\u3002\u8FD9\u65F6\u7684\u62F3\u6700\u75DB\u3002"],y_foot:["\uC138\uAC8C \uB9DE\uAC70\uB098 \uD55C\uCABD\uC73C\uB85C \uB108\uBB34 \uC624\uB798 \uAE30\uC6B8\uC774\uBA74 \uD718\uCCAD\uC778\uB2E4.","Big hits, or leaning one way too long, tip you over.","\u6328\u91CD\u62F3\u6216\u5F80\u4E00\u4FA7\u503E\u592A\u4E45\uFF0C\u5C31\u4F1A\u7AD9\u4E0D\u7A33\u3002"],l_menu:["\uD29C\uD1A0\uB9AC\uC5BC","Tutorial","\u6559\u5B66"],l_skip:["\uAC74\uB108\uB6F0\uAE30","Skip","\u8DF3\u8FC7"],l_backn:["\uB4A4\uB85C \uBE60\uC9C0\uAE30","Step back","\u540E\u64A4"],l_countern:["\uD53C\uD558\uACE0 \uB418\uBC1B\uC544\uCE58\uAE30","Slip, then hit","\u95EA\u5F00\u518D\u53CD\u51FB"],l_footn:["\uADE0\uD615","Balance","\u5E73\u8861"],l_hi:["\u2026\uB9E8\uC190\uC73C\uB85C \uBCF4\uB0BC \uC218\uB294 \uC5C6\uC9C0. \uD558\uB098\uC529 \uD574 \uBCF4\uAC8C.","\u2026I can\u2019t send you off with nothing, though. One thing at a time.","\u2026\u2026\u603B\u4E0D\u80FD\u8BA9\u4F60\u4EC0\u4E48\u90FD\u4E0D\u4F1A\u5C31\u4E0A\u3002\u4E00\u6837\u4E00\u6837\u6765\u5427\u3002"],l_jab:["\uC67C\uC190, \uC624\uB978\uC190. \uD55C \uBC88\uC529 \uBED7\uC5B4 \uBCF4\uAC8C.","Left hand, right hand. Once each.","\u5DE6\u624B\uFF0C\u53F3\u624B\u3002\u5404\u51FA\u4E00\u62F3\u3002"],l_hook:["\uC774\uBC88\uC5D4 \uC606\uC5D0\uC11C \uAC10\uC544 \uCE58\uAC8C. \uC591\uC190 \uB2E4.","Now bring it round from the side. Both hands.","\u8FD9\u56DE\u4ECE\u4FA7\u9762\u62A1\u8FC7\u6765\u3002\u4E24\u53EA\u624B\u90FD\u6765\u3002"],l_up:["\uD131 \uBC11\uC774 \uBE44\uC5C8\uC796\uC740\uAC00. \uC62C\uB824 \uCE58\uAC8C.","My chin is open. Come up from under it.","\u4E0B\u5DF4\u5E95\u4E0B\u7A7A\u7740\u5462\u3002\u5F80\u4E0A\u6253\u3002"],l_weave:["\uC774\uC81C \uB0B4\uAC00 \uCE58\uB124. \uC606\uC73C\uB85C \uD53C\uD558\uAC8C.","My turn. Get your head out of the way.","\u8BE5\u6211\u4E86\u3002\u5F80\u65C1\u8FB9\u8EB2\u3002"],l_back:["\uC606\uC73C\uB85C \uAC10\uC544 \uCE58\uB294 \uAC74 \uB4A4\uB85C \uBE60\uC9C0\uAC8C.","When it comes round the side, step back.","\u4FA7\u9762\u62A1\u6765\u7684\uFF0C\u5C31\u5F80\u540E\u64A4\u3002"],l_guard:["\uBABB \uD53C\uD558\uACA0\uC73C\uBA74 \uB9C9\uAC8C. \uC190\uC744 \uC62C\uB9AC\uAC8C.","If you can\u2019t slip it, cover up. Hands high.","\u8EB2\u4E0D\u5F00\u5C31\u6321\u3002\u628A\u624B\u62AC\u8D77\u6765\u3002"],l_counter:["\uB0B4 \uC8FC\uBA39\uC774 \uBE57\uB098\uAC14\uC744 \uB54C\uAC00 \uC81C\uC77C \uBE44\uC5B4 \uC788\uB124. \uD53C\uD558\uACE0, \uBC14\uB85C \uCE58\uAC8C.","I\u2019m wide open when I miss. Slip it, then hit me.","\u6211\u6253\u7A7A\u7684\u65F6\u5019\u7834\u7EFD\u6700\u5927\u3002\u95EA\u5F00\uFF0C\u9A6C\u4E0A\u6253\u3002"],l_foot:["\uB9DE\uB2E4 \uBCF4\uBA74 \uB2E4\uB9AC\uAC00 \uD480\uB9AC\uB124. \uD718\uCCAD\uC774\uBA74 \uBC18\uB300\uB85C \uBC84\uD2F0\uAC8C.","Your legs will go sooner or later. When you tip, lean the other way.","\u6328\u591A\u4E86\u817F\u4F1A\u8F6F\u3002\u8EAB\u5B50\u4E00\u6643\uFF0C\u5C31\u5F80\u53CD\u65B9\u5411\u6491\u4F4F\u3002"],l_ok1:["\uADF8\uB807\uC9C0.","That\u2019s it.","\u5BF9\u3002"],l_ok2:["\uC798\uD558\uB294\uAD70.","Good.","\u4E0D\u9519\u3002"],l_ok3:["\uAE08\uBC29 \uBC30\uC6B0\uB294\uAD70.","You learn fast.","\u5B66\u5F97\u771F\u5FEB\u3002"],l_no:["\uAD1C\uCC2E\uB124. \uCC9C\uCC9C\uD788 \uB2E4\uC2DC.","It\u2019s all right. Slowly, again.","\u6CA1\u4E8B\u3002\u6162\u6162\u6765\uFF0C\u518D\u8BD5\u3002"],l_noguard:["\uC190\uC744 \uC62C\uB9B0 \uCC44\uB85C \uC788\uC5B4\uC57C \uB9C9\uD788\uB124.","Keep the hands up, or it gets through.","\u624B\u8981\u4E00\u76F4\u4E3E\u7740\u624D\u6321\u5F97\u4F4F\u3002"],l_end:["\u2026\uBBF8\uC548\uD558\uB124. \uC774\uC81C \uC9C4\uC9DC\uB85C \uD558\uACA0\uB124.","\u2026I\u2019m sorry. From here on it\u2019s real.","\u2026\u2026\u5BF9\u4E0D\u4F4F\u3002\u63A5\u4E0B\u6765\u6211\u6765\u771F\u7684\u4E86\u3002"],i_c_jab:["\uB9C8\uC6B0\uC2A4 \uC67C\uCABD \uBC84\uD2BC = \uC67C\uC190, \uC624\uB978\uCABD \uBC84\uD2BC = \uC624\uB978\uC190","Left button = left hand, right button = right hand","\u9F20\u6807\u5DE6\u952E = \u5DE6\u624B\uFF0C\u53F3\u952E = \u53F3\u624B"],i_c_hook:["\uBC84\uD2BC\uC744 \uB204\uB978 \uCC44 \uB9C8\uC6B0\uC2A4\uB97C \uC606\uC73C\uB85C \uD719","Hold the button and flick the mouse sideways","\u6309\u4F4F\u6309\u952E\uFF0C\u628A\u9F20\u6807\u5411\u65C1\u8FB9\u4E00\u7529"],i_c_up:["\uBC84\uD2BC\uC744 \uB204\uB978 \uCC44 \uB9C8\uC6B0\uC2A4\uB97C \uC704\uB85C \uD719","Hold the button and flick the mouse up","\u6309\u4F4F\u6309\u952E\uFF0C\u628A\u9F20\u6807\u5411\u4E0A\u4E00\u7529"],i_c_weave:["A = \uC67C\uCABD, D = \uC624\uB978\uCABD","A = left, D = right","A = \u5411\u5DE6\uFF0CD = \u5411\u53F3"],i_c_back:["S = \uB4A4\uB85C (W = \uC55E\uC73C\uB85C)","S = step back (W = forward)","S = \u5411\u540E\uFF08W = \u5411\u524D\uFF09"],i_c_guard:["\uC2A4\uD398\uC774\uC2A4\uB97C \uB204\uB974\uACE0 \uC788\uAE30","Hold Space","\u6309\u4F4F\u7A7A\u683C\u952E"],i_c_counter:["A\uB098 D\uB85C \uD53C\uD55C \uB2E4\uC74C \uBC14\uB85C \uB9C8\uC6B0\uC2A4 \uD074\uB9AD","A or D to slip, then click at once","\u7528 A \u6216 D \u95EA\u5F00\uFF0C\u7ACB\u523B\u70B9\u51FB\u9F20\u6807"],i_c_foot:["\uD654\uC0B4\uD45C\uAC00 \uB728\uB294 \uCABD \uD0A4(A\xB7D)\uB97C \uB204\uB974\uACE0 \uBC84\uD2F0\uAE30","Hold the key (A \xB7 D) on the side of the arrow","\u6309\u4F4F\u7BAD\u5934\u90A3\u4E00\u4FA7\u7684\u952E\uFF08A \xB7 D\uFF09"],i_m_jab:["\uD654\uBA74 \uC67C\uCABD\uC744 \uD1A1 = \uC67C\uC190, \uC624\uB978\uCABD\uC744 \uD1A1 = \uC624\uB978\uC190","Tap the left side = left hand, right side = right hand","\u70B9\u5DE6\u534A\u5C4F = \u5DE6\u624B\uFF0C\u70B9\u53F3\u534A\u5C4F = \u53F3\u624B"],i_m_hook:["\uD654\uBA74 \uAC00\uC6B4\uB370 \uCABD\uC73C\uB85C \uAE0B\uAE30","Swipe toward the middle","\u5411\u5C4F\u5E55\u4E2D\u95F4\u5212"],i_m_up:["\uC704\uB85C \uAE0B\uAE30","Swipe up","\u5411\u4E0A\u5212"],i_m_weave:["\uC67C\uCABD \uC544\uB798, \uC624\uB978\uCABD \uC544\uB798 \uD654\uC0B4\uD45C \uBC84\uD2BC","The arrow buttons in the lower left and right corners","\u5DE6\u4E0B\u89D2\u548C\u53F3\u4E0B\u89D2\u7684\u7BAD\u5934\u6309\u94AE"],i_mt_weave:["\uD734\uB300\uD3F0\uC744 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC774\uAE30","Tilt the phone left or right","\u5DE6\u53F3\u503E\u659C\u624B\u673A"],i_mt_back:["\uD734\uB300\uD3F0 \uC717\uBCC0\uC744 \uBAB8 \uCABD\uC73C\uB85C \uB2F9\uAE30\uAE30 (\uBC00\uBA74 \uC55E\uC73C\uB85C)","Tip the top edge toward you (away = forward)","\u628A\u624B\u673A\u4E0A\u6CBF\u62C9\u5411\u81EA\u5DF1\uFF08\u63A8\u5F00 = \u5411\u524D\uFF09"],i_m_back:["\uC544\uB798 \uD654\uC0B4\uD45C = \uB4A4\uB85C, \uC704 \uD654\uC0B4\uD45C = \uC55E\uC73C\uB85C","Down arrow = back, up arrow = forward","\u4E0B\u7BAD\u5934 = \u540E\u9000\uFF0C\u4E0A\u7BAD\u5934 = \u524D\u8FDB"],i_m_guard:["\uC544\uB798\uB85C \uB2F9\uAE34 \uCC44 \uB204\uB974\uACE0 \uC788\uAE30","Pull down and keep holding","\u5411\u4E0B\u62C9\u4F4F\u4E0D\u653E"],i_m_counter:["\uD53C\uD55C \uB2E4\uC74C \uBC14\uB85C \uD1A1","Slip, then tap at once","\u95EA\u5F00\uFF0C\u7ACB\u523B\u70B9\u6309"],i_m_foot:["\uD654\uC0B4\uD45C\uAC00 \uB728\uB294 \uCABD \uBC84\uD2BC\uC744 \uB204\uB974\uACE0 \uBC84\uD2F0\uAE30","Hold the button on the side of the arrow","\u6309\u4F4F\u7BAD\u5934\u90A3\u4E00\u4FA7\u7684\u6309\u94AE"],i_mt_foot:["\uD654\uC0B4\uD45C\uAC00 \uB728\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uACE0 \uBC84\uD2F0\uAE30","Tilt toward the arrow and hold","\u5411\u7BAD\u5934\u65B9\u5411\u503E\u659C\u5E76\u4FDD\u6301"],h_t:["","PC",""],h_mb:["\uD734\uB300\uD3F0","Phone","\u624B\u673A"],h_pc:["PC","PC","\u7535\u8111"],h_jab:["\uC7BD","Jab","\u523A\u62F3"],h_hook:["\uD6C5","Hook","\u52FE\u62F3"],h_up:["\uC5B4\uD37C\uCEF7","Uppercut","\u4E0A\u52FE\u62F3"],h_guard:["\uAC00\uB4DC","Guard","\u9632\u5B88"],h_weave:["\uC704\uBE59","Weave","\u6447\u95EA"],h_step:["\uC55E\uB4A4","Step","\u8FDB\u9000"],h_hand:["\uC67C\uC190 / \uC624\uB978\uC190","Left / right hand","\u5DE6\u624B / \u53F3\u624B"],m_jab:["\uD1A1 \uB204\uB974\uAE30","Tap","\u8F7B\u70B9"],m_hook:["\uC548\uCABD\uC73C\uB85C \uAE0B\uAE30","Swipe inward","\u5411\u5185\u4FA7\u5212"],m_up:["\uC704\uB85C \uAE0B\uAE30","Swipe up","\u5411\u4E0A\u5212"],m_guard:["\uC544\uB798\uB85C \uB2F9\uACA8 \uB204\uB974\uACE0 \uC788\uAE30","Pull down and hold","\u5411\u4E0B\u62C9\u4F4F\u4E0D\u653E"],m_weave:["\uC88C\uC6B0\uB85C \uAE30\uC6B8\uC774\uAE30 (\uB610\uB294 \uD654\uC0B4\uD45C \uBC84\uD2BC)","Tilt left / right (or the arrow buttons)","\u5DE6\u53F3\u503E\u659C\uFF08\u6216\u7BAD\u5934\u6309\u94AE\uFF09"],m_step:["\uC717\uBCC0\uC744 \uBC00\uBA74 \uC55E\uC73C\uB85C, \uB2F9\uAE30\uBA74 \uB4A4\uB85C","Tip the top edge away: in \xB7 toward you: back","\u4E0A\u6CBF\u524D\u503E=\u524D\u8FDB\uFF0C\u62C9\u8FD1=\u540E\u9000"],m_hand:["\uD654\uBA74 \uC67C\uCABD \uC808\uBC18 / \uC624\uB978\uCABD \uC808\uBC18","Left half / right half","\u5C4F\u5E55\u5DE6\u534A / \u53F3\u534A"],c_jab:["\uD074\uB9AD","Click","\u5355\u51FB"],c_hook:["\uB204\uB978 \uCC44 \uC606\uC73C\uB85C","Hold and flick sideways","\u6309\u4F4F\u5411\u4FA7\u9762\u7529"],c_up:["\uB204\uB978 \uCC44 \uC704\uB85C","Hold and flick up","\u6309\u4F4F\u5411\u4E0A\u7529"],c_guard:["\uB204\uB978 \uCC44 \uB2F9\uAE30\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4","Hold and pull \xB7 Space","\u6309\u4F4F\u4E0B\u62C9 \xB7 \u7A7A\u683C"],c_weave:["A / D","A / D","A / D"],c_step:["W / S","W / S","W / S"],c_hand:["\uC67C\uCABD \uBC84\uD2BC / \uC624\uB978\uCABD \uBC84\uD2BC","Left button / right button","\u5DE6\u952E / \u53F3\u952E"],h_note:["\uACF5\uACA9\uC774 \uB2FF\uAE30 \uC9C1\uC804\uC5D0 \uD53C\uD558\uBA74 \uC2DC\uAC04\uC774 \uB290\uB824\uC9C0\uACE0, \uADF8\uB54C \uB418\uBC1B\uC544\uCE5C \uC8FC\uBA39\uC774 \uAC00\uC7A5 \uC544\uD504\uB2E4. \uD718\uCCAD\uC774\uBA74 \uD654\uC0B4\uD45C \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5EC \uBC84\uD2F4\uB2E4.","Slip a blow at the last moment and time slows: that counter hurts most. When you teeter, lean the way the arrow points.","\u5728\u6700\u540E\u4E00\u523B\u95EA\u5F00\uFF0C\u65F6\u95F4\u4F1A\u53D8\u6162\uFF0C\u6B64\u65F6\u53CD\u51FB\u6700\u75DB\u3002\u811A\u4E0B\u6253\u6643\u65F6\uFF0C\u671D\u7BAD\u5934\u65B9\u5411\u503E\u8EAB\u7A33\u4F4F\u3002"],o_now:["\uC9C0\uAE08 \uC18D\uB3C4","Current speed","\u5F53\u524D\u5E27\u7387"],o_fps:["\uCD08\uB2F9 {n}\uC7A5","{n} frames/s","\u6BCF\u79D2 {n} \u5E27"],o_notilt:["\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC13C\uC11C\uB97C \uC4F8 \uC218 \uC5C6\uC74C","No motion sensor here","\u6B64\u5904\u65E0\u6CD5\u4F7F\u7528\u4F20\u611F\u5668"],o_q:["\uD654\uC9C8","Picture","\u753B\u8D28"],o_auto:["\uC790\uB3D9","Auto","\u81EA\u52A8"],o_q0:["\uCD5C\uACE0","Highest","\u6700\u9AD8"],o_q1:["\uB192\uC74C","High","\u9AD8"],o_q2:["\uBCF4\uD1B5","Medium","\u4E2D"],o_q3:["\uB0AE\uC74C","Low","\u4F4E"],o_q4:["\uCD5C\uC800","Lowest","\u6700\u4F4E"],o_tilt:["\uD53C\uD558\uB294 \uBC29\uBC95","How to dodge","\u95EA\u907F\u65B9\u5F0F"],o_sens:["\uAE30\uC6B8\uAE30 \uBBFC\uAC10\uB3C4","Tilt sensitivity","\u503E\u659C\u7075\u654F\u5EA6"],o_cen:["\uC9C0\uAE08 \uC790\uC138\uB97C \uAC00\uC6B4\uB370\uB85C","Set this angle as centre","\u4EE5\u5F53\u524D\u89D2\u5EA6\u4E3A\u4E2D\u5FC3"],o_gore:["\uD53C","Blood","\u8840"],o_shake:["\uD654\uBA74 \uD754\uB4E4\uB9BC","Screen shake","\u753B\u9762\u9707\u52A8"],o_vib:["\uC9C4\uB3D9","Vibration","\u632F\u52A8"],o_vol:["\uC18C\uB9AC","Sound","\u97F3\u6548"],o_mus:["\uC74C\uC545","Music","\u97F3\u4E50"],o_lang:["\uC5B8\uC5B4","Language","\u8BED\u8A00"],on:["\uCF2C","On","\u5F00"],off:["\uB054","Off","\u5173"],now:["\uC9C0\uAE08","now","\u5F53\u524D"],e1:["\uB2E4\uC12F\uC744 \uB5A8\uC5B4\uB728\uB838\uB2E4.","Five men went over.","\u6211\u6253\u843D\u4E86\u4E94\u4E2A\u4EBA\u3002"],e2:["\uC774\uC81C \uBB38\uC774 \uC5F4\uB9B4 \uC904 \uC54C\uC558\uB2E4.","I thought a door would open.","\u6211\u4EE5\u4E3A\u95E8\u4F1A\u6253\u5F00\u3002"],e3:["\uB300\uC2E0 \uB2E4\uC74C \uC0AC\uB78C\uC774 \uB04C\uB824\uC654\uB2E4.","Instead they dragged in the next one.","\u53EF\u4ED6\u4EEC\u62D6\u6765\u4E86\u4E0B\u4E00\u4E2A\u4EBA\u3002"],e4:["\uBBF8\uC548\uD558\uB2E4. \uC5B4\uCA54 \uC218 \uC5C6\uC5B4. \uB098\uBD80\uD130 \uC0B4\uC544\uC57C\uACA0\uB2E4\u2026","I\u2019m sorry. There\u2019s no other way. I have to save myself first\u2026","\u5BF9\u4E0D\u8D77\u3002\u6CA1\u6709\u522B\u7684\u529E\u6CD5\u3002\u6211\u5F97\u5148\u987E\u81EA\u5DF1\u6D3B\u547D\u2026\u2026"],st_t:["\uAC78\uB9B0 \uC2DC\uAC04","Time","\u7528\u65F6"],st_d:["\uC2E4\uB824 \uAC04 \uD69F\uC218","Times carried off","\u88AB\u62AC\u8D70\u6B21\u6570"],st_s:["\uD53C\uD55C \uC8FC\uBA39","Blows slipped","\u95EA\u5F00\u7684\u62F3"],st_c:["\uCD5C\uACE0 \uC5F0\uD0C0","Best combo","\u6700\u9AD8\u8FDE\u51FB"],again:["\uB2E4\uC2DC \uB208\uC744 \uB72C\uB2E4","Open your eyes again","\u518D\u6B21\u7741\u5F00\u773C\u775B"],tiltAsk:["\uAE30\uC6B8\uAE30 \uC13C\uC11C\uB97C \uC4F0\uB824\uBA74 \uD5C8\uC6A9\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694. \uAC70\uC808\uD574\uB3C4 \uBC14\uAE65\uCABD\uC73C\uB85C \uADF8\uC5B4\uC11C \uD53C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Allow motion access to weave by tilting. Without it, swipe outward to weave.","\u8BF7\u5141\u8BB8\u4F7F\u7528\u52A8\u4F5C\u4F20\u611F\u5668\u6765\u503E\u659C\u95EA\u907F\u3002\u4E0D\u5141\u8BB8\u4E5F\u53EF\u4EE5\u5411\u5916\u4FA7\u5212\u52A8\u95EA\u907F\u3002"]},$o=0,Kh=n=>{$o=Math.max(0,["ko","en","zh"].indexOf(n)),document.documentElement.lang=["ko","en","zh-Hans"][$o]},Zh=()=>["ko","en","zh"][$o],Id=()=>{let n=(navigator.language||"ko").toLowerCase();return n.startsWith("ko")?"ko":n.startsWith("zh")?"zh":"en"},xt=(n,t)=>{let e=s1[n]?.[$o]??n;if(t)for(let i in t)e=e.replace(`{${i}}`,t[i]);return e},Jo={pow:1.15,take:.88,slow:1.35,wind:1.25,foot:1.3,sight:1.4};var r1=[-1,1],a1=["jab","hook","up","weave","back","guard","counter","foot"],jo=class{constructor(t,e,i){this.G=t,this.F=e,this.done=i,this.mb=t.input.touch,this.tilt=t.set.tilt&&t.input.tilt.on,this.list=a1.slice(),this.i=-1,this.wait=0,this.t=0,e.lesson=!0,e.still=!0,this.say("l_hi"),this.pause=2.6,this.G.ui.lesson(null)}get id(){return this.list[this.i]}say(t){this.G.ui.sub(xt(t)),this.sayT=3.4}next(){if(this.i++,this.t=0,this.n=0,this.side={[-1]:0,1:0},this.miss=0,this.wait=1.3,this.F.op.q=[],this.i>=this.list.length)return this.end();let t=this.id,e={jab:2,hook:2,up:2,weave:2,back:1,guard:2,counter:1,foot:1}[t];this.need=e,this.say("l_"+t),this.F.still=t!=="counter",this.G.ui.lesson({i:this.i+1,of:this.list.length,id:t,name:xt({jab:"h_jab",hook:"h_hook",up:"h_up",weave:"h_weave",back:"l_backn",guard:"h_guard",counter:"l_countern",foot:"l_footn"}[t]),how:xt("i_"+(this.mb?this.tilt&&/weave|foot|back/.test(t)?"mt_":"m_":"c_")+t),why:xt("y_"+t),n:0,need:e,mb:this.mb,tilt:this.tilt})}good(t=1){this.n+=t,this.G.ui.lessonN(this.n),this.G.au.play("click",{g:.9,rate:1.4}),this.n>=this.need&&(this.pause=1.15,this.G.ui.lessonOk(),this.say(["l_ok1","l_ok2","l_ok3"][this.i%3]))}event(t){let e=this.id;if(this.pause>0||!e)return;let i={jab:"jab",hook:"hook",up:"upper"};if(i[e]&&t.type==="hit"&&t.who==="op")t.kind===i[e]&&!this.side[t.hand]&&(this.side[t.hand]=1,this.good());else if(i[e]&&t.type==="miss"&&t.who==="me"&&t.kind===i[e]&&!this.side[t.hand])this.side[t.hand]=1,this.good();else if(t.type==="slip"){let s=this.F.me.back>.4;e==="weave"&&!s?this.good():e==="back"&&s?this.good():e==="counter"&&(this.F.slipT=1.5,this.G.cueT={k:"cueHit",c:"c",t:0,l:1.4}),this.wait=e==="counter"?2.2:1.1}else t.type==="hit"&&t.who==="me"?(e==="guard"&&t.blocked?this.good():(this.miss++,(this.miss===1||this.miss%3===0)&&this.say(e==="guard"?"l_noguard":"l_no")),this.wait=1.3):t.type==="hit"&&t.who==="op"&&e==="counter"&&t.counter?this.good():t.type==="steady"&&e==="foot"?this.good():t.type==="slipoff"&&e==="foot"&&(this.say("l_no"),this.wait=1.2)}frame(t){let e=this.F,i=e.op,s=e.me;if(this.sayT>0&&(this.sayT-=t)<=0&&this.G.ui.sub(""),s.hp=Math.min(100,Math.max(s.hp,45)+t*9),i.hp=Math.min(i.max,Math.max(i.hp,i.max*.55)+t*6),s.st=Math.min(100,s.st+t*12),this.id!=="foot"&&(s.bal=Math.max(s.bal,.6)),i.bal=Math.max(i.bal,.6),i.guardT=0,this.pause>0){(this.pause-=t)<=0&&this.next();return}let r=this.id;if(!r)return;if(this.t+=t,/^(jab|hook|up)$/.test(r)){i.guardT=0,i.guard=0,this.t>14&&this.n&&this.good(this.need);return}if(i.state!=="rest"||s.wob>0||(this.wait-=t)>0)return;let a=1.25+.25*Math.min(2,this.miss),l=r1[(this.k=(this.k||0)+1)%2];r==="weave"?e.order(this.k%3?"cross":"hook",l,a):r==="back"?e.order("hook",l,a):r==="guard"?e.order("cross",l,a):r==="counter"?e.order("cross",l,a*.95):r==="foot"&&(s.bal=.55,s.wob=3.2,s.wobS=l,s.fix=0,s.guard=!1,s.p=null,e.emit("wobble",{side:l})),this.wait=1.2}end(){let t=this.F,e=t.op,i=t.me;t.lesson=!1,t.still=!1,i.hp=100,i.st=100,i.bal=1,e.hp=Math.min(e.max,this.hp0??e.max),e.bal=1,e.daze=0,e.eye={L:0,R:0},e.seen={},t.combo=0,t.t=0,t.stats={thrown:0,landed:0,taken:0,slips:0,best:0},t.set("rest",2.4),this.G.ui.lesson(null),this.done()}skip(){this.G.ui.sub(""),this.i=this.list.length,this.end()}};var o1={i2:Int16Array,u2:Uint16Array,u1:Uint8Array,i1:Int8Array,u4:Uint32Array,i4:Int32Array,f4:Float32Array};async function $h(n,t){let e=await Jh(n,t),i=e,s=new Uint8Array(e,0,2);s[0]===31&&s[1]===139&&(i=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let r=new DataView(i).getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),l={meta:a.meta};for(let[o,[h,c,u]]of Object.entries(a.a))l[o]=new o1[h](i,8+r+c,u);return l}async function Jh(n,t){for(let e=0;;e++)try{let i=await fetch(n);if(!i.ok)throw new Error(n+" "+i.status);if(!t||!i.body)return await i.arrayBuffer();let s=i.body.getReader(),r=[],a=0;for(;;){let{done:h,value:c}=await s.read();if(h)break;r.push(c),a+=c.length,t(c.length)}let l=new Uint8Array(a),o=0;for(let h of r)l.set(h,o),o+=h.length;return l.buffer}catch(i){if(e>=3)throw i;await new Promise(s=>setTimeout(s,400*2**e))}}var Ld=`
precision highp float; uniform mat4 uM, uVP; uniform float uMir; in vec3 position, normal; in vec2 uv; out vec3 vW, vN, vP; out vec2 vUv;
void main(){ vec3 p=position, n=normal; p.y*=uMir; n.y*=uMir; vP=p; vUv=uv; vW=(uM*vec4(p,1.)).xyz; vN=normalize(mat3(uM)*n); gl_Position=uVP*vec4(vW,1.); }`,l1=`
precision highp float; precision highp int; ${oi}
uniform sampler2D tA, tN, tM; uniform float uBloodH, uWetF, uMir; uniform vec3 uSkin; in vec3 vW, vN, vP; in vec2 vUv; out vec4 o;
void main(){ float fade=smoothstep(.262,.225,vP.z); if(fade*1.01<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))+.004) discard; vec3 A=texture(tA,vUv).rgb, M=texture(tM,vUv).rgb, nt=texture(tN,vUv).rgb*2.-1.; float cloth=smoothstep(.35,.65,texture(tA,vUv).a); { /* the wrap goes on up the arm */ float up=smoothstep(.088,.104,vP.z); if(up>0.){ float a=atan(vP.y+.004,vP.x-.018); float w=fract(vP.z*30.+a*.159+.35*sin(a+1.)); float ln=smoothstep(.0,.05,w)*(.86+.14*smoothstep(1.,.80,w)); vec3 C=vec3(.52,.47,.39)*(.80+.34*fbm(vP.yz*34.+vP.x*20.))*(.62+.38*ln); A=mix(A,C,up); cloth=mix(cloth,1.,up); nt=mix(nt,vec3(0.,0.,1.),up); M=mix(M,vec3(.75+.25*ln,1.,0.),up); } }
  vec3 N=normalize(vN),V=normalize(cameraPosition-vW); vec3 p1=dFdx(vW),p2=dFdy(vW); vec2 u1=dFdx(vUv),u2=dFdy(vUv); float det=u1.x*u2.y-u1.y*u2.x; vec3 Tt=(p1*u2.y-p2*u1.y)*sign(det),Bt=(p2*u1.x-p1*u2.x)*sign(det); float m=1./max(max(length(Tt),length(Bt)),1e-9); Tt*=m;Bt*=m;
  float wv=0.; if(cloth>.5){ vec2 q=vP.zy*3600.+vec2(vP.x*2100.,0.); float fw=max(fwidth(q.x),fwidth(q.y)); wv=(sin(q.x)*sin(q.y))*.5*smoothstep(2.4,.7,fw)+.5; }
  vec3 n=normalize(N*nt.z+(Tt*nt.x+Bt*nt.y)*1.15); n=normalize(n+(wv-.5)*.10*Tt);
  A=mix(A*uSkin,A*(.86+.22*wv)*vec3(.46,.425,.375),cloth); float bn=uBloodH>.01?fbm(vP.yz*70.+vP.x*40.):.4; float bl=smoothstep(1.62-uBloodH*1.25,1.80-uBloodH*1.05,M.b*1.05+bn*.75); A=mix(A,mix(vec3(.12,.006,.005),vec3(.055,.004,.003),bn),bl*.95);
  float rough=mix(.34,.75,cloth); rough=mix(rough,.24,bl*.6+uWetF*.5); float F0=.035; float nv=max(dot(n,V),.05); float ao=M.r; vec3 col=vec3(0.),L; float at=keyAtt(vW,L);
  if(at>0.){ float sh=keyShadow(vW,N); vec3 H=normalize(L+V); float nl=max(dot(n,L),0.),nh=max(dot(n,H),0.); vec3 w=mix(vec3(.17,.09,.07),vec3(.10,.09,.08),cloth); vec3 x=clamp((dot(n,L)+w)/(1.+w),0.,1.); col+=uKeyCol*at*sh*ao*(A*x*mix(x,vec3(1.),cloth*.4)+vec3(3.14*ggx(nh,rough)*vis(nl,nv,rough)*fres(F0,max(dot(V,H),0.))*nl)); }
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); vec3 H=normalize(Lr+V); float nl=max(dot(n,Lr),0.); col+=c*ao*(A*nl+vec3(3.14*ggx(max(dot(n,H),0.),rough)*vis(nl,nv,rough)*fres(F0,max(dot(V,H),0.))*nl)+cloth*A*pow(1.-nv,3.)*.25); }
  { vec3 d=uFlashPos-vW; col+=uFlashCol/dot(d,d)*A*max(dot(n,normalize(d)),0.); } col+=mix(uAmb,uAmbUp,n.y*.5+.5)*A*ao;
  col*=smoothstep(.240,.105,vP.z); o=vec4(min(col,vec3(4.)),1.); }`,h1="precision highp float; out vec4 o; void main(){ o=vec4(1.); }";function jh(n,t=1){let{p:e,n:i,uv:s,t:r}=n;if(t>1){let l=e.length/3,o=new Map,h=new Uint32Array(l),c=new Float32Array(3*l);for(let S=0;S<l;S++){let x=Math.round(e[3*S]*2e4)+","+Math.round(e[3*S+1]*2e4)+","+Math.round(e[3*S+2]*2e4);o.has(x)||o.set(x,S),h[S]=o.get(x)}for(let S=0;S<r.length;S+=3){let[x,w,M]=[r[S],r[S+1],r[S+2]],p=[0,1,2].map(b=>e[3*w+b]-e[3*x+b]),y=[0,1,2].map(b=>e[3*M+b]-e[3*x+b]),C=[p[1]*y[2]-p[2]*y[1],p[2]*y[0]-p[0]*y[2],p[0]*y[1]-p[1]*y[0]];for(let b of[x,w,M])for(let R=0;R<3;R++)c[3*h[b]+R]+=C[R]}for(let S=0;S<l;S++)if(h[S]===S){let x=Math.hypot(c[3*S],c[3*S+1],c[3*S+2])||1;for(let w=0;w<3;w++)c[3*S+w]/=x}let u=Array.from(e),d=Array.from(i,S=>S/32767),f=Array.from(s,S=>S/65535),m=[],_=new Map,g=(S,x)=>{let w=S<x?S*1e5+x:x*1e5+S;if(_.has(w))return _.get(w);let M=u.length/3,p=3*h[S],y=3*h[x],C=0,b=0,R=[0,1,2].map(N=>e[3*x+N]-e[3*S+N]);for(let N=0;N<3;N++)C+=R[N]*c[p+N],b-=R[N]*c[y+N];c[p]*c[y]+c[p+1]*c[y+1]+c[p+2]*c[y+2]<.55&&(C=b=0);for(let N=0;N<3;N++)u.push((e[3*S+N]+e[3*x+N])/2-(C*c[p+N]+b*c[y+N])/8);let I=[0,1,2].map(N=>i[3*S+N]+i[3*x+N]),L=Math.hypot(...I)||1;return d.push(...I.map(N=>N/L)),f.push((s[2*S]+s[2*x])/131070,(s[2*S+1]+s[2*x+1])/131070),_.set(w,M),M};for(let S=0;S<r.length;S+=3){let[x,w,M]=[r[S],r[S+1],r[S+2]],p=g(x,w),y=g(w,M),C=g(M,x);m.push(x,p,C,p,w,y,C,y,M,p,y,C)}let v=(S,x)=>Int16Array.from(S,w=>Math.round(w*x)),T={p:new Float32Array(u),n:v(d,32767),uv:Uint16Array.from(f,S=>Math.round(S*65535)),t:u.length/3>65535?new Uint32Array(m):new Uint16Array(m)};return jh(T,t-1)}let a=new Te;return a.setAttribute("position",new ne(e,3)),a.setAttribute("normal",new ne(i,3,!0)),a.setAttribute("uv",new ne(s,2,!0)),a.setIndex(new ne(r,1)),a}var Qo=class{constructor(t,e,i,s){this.M=new Gt,this.right=s,this.u={...i,uM:{value:this.M},uMir:{value:s?1:-1},tA:{value:e.a},tN:{value:e.n},tM:{value:e.m},uBloodH:{value:0},uWetF:{value:0},uSkin:{value:new V(.5,.49,.48)}};let r=s?Yi:Ue;this.mat=new Ke({glslVersion:ei,uniforms:this.u,vertexShader:Ld,fragmentShader:l1,side:r}),this.mDepth=new Ke({glslVersion:ei,uniforms:this.u,vertexShader:Ld,fragmentShader:h1,side:Ne}),this.mesh=new ee(t,this.mat),this.mesh.frustumCulled=!1,this.pos=new V,this.q=new Le,this.s=new V(1,1,1)}set(t,e,i,s=0){let r=this._z??=new V,a=this._x??=new V,l=this._y??=new V;r.copy(e).normalize().negate(),a.copy(i).addScaledVector(r,-i.dot(r)).normalize(),s&&a.applyAxisAngle(r,s),l.crossVectors(r,a);let o=this._R??=new Gt;o.makeBasis(a,l,r);let h=this.k??=new V(.022,-.012,-.04),c=this._k??=new V;c.set(h.x,h.y*(this.right?1:-1),h.z).applyMatrix4(o),this.M.copy(o).setPosition(t.x-c.x,t.y-c.y,t.z-c.z),this.pos.copy(t)}};var ye=V,c1=(n,t,e)=>n+(t-n)*e,tl=class{constructor(t,e){this.r=new Fo({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=Jn,this.r.info.autoReset=!1,this.r.debug.checkShaderErrors=!!e.debug,this.gl=this.r.getContext(),this.gl.getExtension("EXT_color_buffer_float"),this.gl.getExtension("EXT_color_buffer_half_float"),this.gl.getExtension("OES_texture_float_linear"),this.scene=new un,this.scene.matrixWorldAutoUpdate=!1,this.cam=new Xe(42,1,.02,40),this.scale=1,this.q=e,this.vp=new Gt,this.U={uVP:{value:this.vp},uCam:{value:new ye},uPx:{value:.001},uTime:{value:0},uLite:{value:0},uFog:{value:1},uKeyPos:{value:new ye(0,1.25,.55)},uKeyDir:{value:new ye(0,-1,0)},uKeyCol:{value:new ye(1,.91,.79).multiplyScalar(15)},uKeyCone:{value:new Ht(.965,.9)},uRimPos:{value:[new ye(-1.05,.55,-1.15),new ye(1.15,.35,-1.05)]},uRimCol:{value:[new ye(.42,.62,1).multiplyScalar(1.9),new ye(1,.42,.2).multiplyScalar(.9)]},uAmb:{value:new ye(.01,.011,.014)},uAmbUp:{value:new ye(.022,.024,.03)},uFlashPos:{value:new ye(0,0,.6)},uFlashCol:{value:new ye},uShadow:{value:null},uShadowM:{value:new Gt},uShadowK:{value:new oe(1/1024,.008,10,.0022)}},this.sCam=new Xe(27,1,1,3.2),this.casters=[],this.shadowRT=null,this.setShadow(e.shadow||1024),this.post=new tc(this),this.fx=this.post.u,this.arena()}setShadow(t){if(this.shadowN===t)return;this.shadowN=t,this.shadowRT?.dispose();let e=this.shadowRT=new Se(t,t,{depthBuffer:!0,minFilter:me,magFilter:me,format:ss});e.depthTexture=new Di(t,t,pi),e.depthTexture.minFilter=e.depthTexture.magFilter=me,this.U.uShadow.value=e.depthTexture,this.U.uShadowK.value.x=1/t,this.U.uShadowK.value.z=t>=1536?16:t>=1024?10:7}mat(t,e,i={}){let{uniforms:s,...r}=i;return new Ke({glslVersion:ei,uniforms:{...this.U,...s},vertexShader:t,fragmentShader:e,...r})}arena(){let t="precision highp float; uniform mat4 uVP, modelMatrix; in vec3 position, normal; in vec2 uv; out vec3 vW, vN; out vec2 vUv; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vUv=uv; gl_Position=uVP*w; }",e=new qi(.17,.17,15,40,220,!0);e.rotateX(Math.PI/2);let i=e.attributes.position;for(let O=0;O<i.count;O++){let Y=i.getX(O),it=i.getY(O),at=i.getZ(O),St=Math.atan2(it,Y),W=1+.05*Math.sin(at*2.1+St*2)+.03*Math.sin(at*5.3-St*3)+.018*Math.sin(St*11+at*.7);Y*=W,it*=W,it>.105&&(it=.105+(it-.105)*.12),i.setXYZ(O,Y,it,at)}e.computeVertexNormals(),this.log=new ee(e,this.mat(t,`precision highp float; precision highp int; ${oi} in vec3 vW, vN; in vec2 vUv; out vec4 o; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); float a=atan(vN.y,vN.x); vec2 q=vec2(vW.x*9.+a*1.2,vW.z*.55); float g=fbm(q*vec2(3.,1.))+.35*fbm(q*vec2(17.,2.2)); float cr=smoothstep(.50,.47,abs(fract(vW.x*7.+.35*fbm(vW.xz*vec2(2.,1.1)))-.5))*.0+smoothstep(.62,.70,fbm(vec2(vW.x*24.,vW.z*1.1))); vec3 A=mix(vec3(.050,.032,.020),vec3(.155,.105,.066),g)*(1.-.75*cr); float bl=smoothstep(.60,.72,fbm(vW.xz*vec2(9.,4.)+4.))*smoothstep(1.4,.0,abs(vW.z-.4)); A=mix(A,vec3(.040,.003,.003),bl*.8); float e=.02; float gx=fbm((q+vec2(e,0.))*vec2(17.,2.2))-fbm(q*vec2(17.,2.2)); N=normalize(N+vec3(gx*5.,0.,0.)); float wet=smoothstep(.42,.62,fbm(vW.xz*vec2(5.,1.7)+9.)); float r=mix(.62,.14,wet); vec3 col=vec3(0.),L; float at=keyAtt(vW,L); { vec3 H=normalize(L+V); float nl=max(dot(N,L),0.); col+=uKeyCol*at*nl*(A+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.)))); } for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); vec3 H=normalize(Lr+V); float nl=max(dot(N,Lr),0.); col+=c*(A*nl+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.))*nl)); } col+=uAmbUp*A*2.; float d=abs(vW.z); col*=exp(-max(0.,d-1.2)*.55); o=vec4(col,1.); }`)),this.log.position.set(0,-1.62,0),this.log.frustumCulled=!1,this.scene.add(this.log);let s=new qi(.05,1,3.1,48,1,!0);s.translate(0,-1.55,0),this.cone=new ee(s,this.mat(t,`precision highp float; ${oi} in vec3 vW, vN; in vec2 vUv; out vec4 o; void main(){ vec3 V=normalize(cameraPosition-vW); float f=pow(abs(dot(normalize(vN),V)),2.2); float n=.55+.85*vnoise(vW.xy*3.4+vec2(uTime*.07,-uTime*.12)+vW.z); float a=f*n*(vUv.y)*vUv.y*.10; o=vec4(uKeyCol*.05*a,1.); }`,{side:Ue,blending:pn,depthWrite:!1,transparent:!0})),this.cone.frustumCulled=!1,this.scene.add(this.cone);let r=420,a=new Float32Array(3*r),l=new Float32Array(r);for(let O=0;O<r;O++)a[3*O]=Math.random(),a[3*O+1]=Math.random(),a[3*O+2]=Math.random(),l[O]=Math.random();let o=new Te;o.setAttribute("position",new ne(a,3)),o.setAttribute("aS",new ne(l,1)),this.dust=new Ps(o,this.mat("precision highp float; uniform mat4 uVP; uniform float uTime; uniform vec3 uKeyPos,uKeyDir,uCam; uniform vec2 uKeyCone; uniform float uPR; in vec3 position; in float aS; out float vA; void main(){ vec3 p=fract(position+vec3(sin(uTime*.05+aS*40.)*.04+uTime*.004,-uTime*(.004+.008*aS),uTime*.006*(aS-.3))); p=(p-.5)*vec3(2.2,2.2,2.6)+vec3(0.,-.1,.2); vec3 d=uKeyPos-p; float r=length(d); float c=dot(-d/r,uKeyDir); float z=length(p-uCam); vA=smoothstep(uKeyCone.y,uKeyCone.x,c)/(r*r)*.22*(.3+aS)*smoothstep(.12,.35,z); gl_Position=uVP*vec4(p,1.); gl_PointSize=clamp(uPR*(1.1+2.4*aS)/z,1.,9.*uPR); }","precision highp float; uniform vec3 uKeyCol; in float vA; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(uKeyCol*vA*.05*smoothstep(1.,.1,d),1.); }",{uniforms:{uPR:{value:1}},blending:pn,depthWrite:!1,transparent:!0})),this.dust.frustumCulled=!1,this.scene.add(this.dust);let h=46,c=new Float32Array(3*h),u=new Float32Array(h);for(let O=0;O<h;O++){let Y=Math.random()<.5?-1:1,it=(.35+Math.random()*1)*Y,at=6+Math.random()*7;c[3*O]=Math.sin(it)*at,c[3*O+1]=-.9+Math.random()*1.5+(at-6)*.12,c[3*O+2]=-Math.cos(it)*at,u[O]=Math.random()}let d=new Te;d.setAttribute("position",new ne(c,3)),d.setAttribute("aS",new ne(u,1)),this.crowd=new Ps(d,this.mat("precision highp float; uniform mat4 uVP; uniform float uTime,uPR,uExc; in vec3 position; in float aS; out float vA; out float vS; void main(){ float t=uTime*(.12+.2*aS)+aS*50.; float puff=pow(max(sin(t),0.),18.); vA=(.10+puff*1.6+uExc*.35)*step(.0,aS); vS=aS; vec3 p=position+vec3(sin(uTime*.5+aS*30.)*.03,sin(uTime*(1.+2.*uExc)+aS*20.)*(.015+.05*uExc),0.); gl_Position=uVP*vec4(p,1.); gl_PointSize=uPR*(2.2+1.8*puff); }","precision highp float; in float vA,vS; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.27,.06)*vA*.9*smoothstep(1.,.0,d),1.); }",{uniforms:{uPR:{value:1},uExc:{value:0}},blending:pn,depthWrite:!1,transparent:!0})),this.crowd.frustumCulled=!1,this.scene.add(this.crowd);let f=256,m=128,_=new Uint8Array(4*f*m);{let O=new Float32Array(4096).map(()=>Math.random()),Y=(at,St,W)=>{let ot=Math.floor(at),lt=Math.floor(St),bt=at-ot,ut=St-lt,Dt=bt*bt*(3-2*bt),ge=ut*ut*(3-2*ut),It=(ie,de)=>O[(de%W+W)%W%64*64+(ie%W+W)%W%64];return(It(ot,lt)*(1-Dt)+It(ot+1,lt)*Dt)*(1-ge)+(It(ot,lt+1)*(1-Dt)+It(ot+1,lt+1)*Dt)*ge},it=(at,St)=>{let W=.5,ot=0,lt=64;for(let bt=0;bt<5;bt++)ot+=W*Y(at,St,lt),at*=2,St*=2,W*=.5;return ot};for(let at=0;at<m;at++)for(let St=0;St<f;St++){let W=St/f*7,ot=at/m*3.5,lt=it(W+9,ot+4),bt=Math.max(0,Math.min(1,(it(W+1.6*lt,ot+1.2*lt)-.32)/.42)),ut=4*(at*f+St);_[ut]=255*bt*bt*(3-2*bt),_[ut+3]=255}}let g=this.hazeT=new dn(_,f,m);g.minFilter=g.magFilter=Ie,g.needsUpdate=!0;let v=this.back=new di;this.scene.add(v);let T=new qi(5.2,5.2,6.4,28,1,!0,Math.PI*.52,Math.PI*.96),S={blending:pn,depthWrite:!1,transparent:!0},x=new ee(T,this.mat(t,"precision highp float; uniform sampler2D tH; uniform vec3 uKeyCol; uniform float uK; in vec3 vW; in vec2 vUv; out vec4 o; void main(){ float a=atan(vW.x,-vW.z); float n=texture(tH,vec2(vUv.x,vUv.y)).r; vec3 c=vec3(.020,.033,.052)*exp(-pow(a+.62,2.)*1.6)+vec3(.050,.024,.011)*exp(-pow(a-.60,2.)*2.2)+vec3(.006,.008,.011); c*=(.16+n)*smoothstep(-1.25,.10,vW.y)*smoothstep(3.1,.9,vW.y); o=vec4(c*uK*uKeyCol.r*.0667*.62,1.); }",{uniforms:{tH:{value:g},uK:{value:1}},side:Ue,...S}));v.add(x),this.haze=x.material.uniforms.uK;let w=[[-2.05,.62,-3.6,.15,0],[-1.15,.92,-4.4,.125,1],[-.92,.1,-3.1,.062,0],[-2.9,.15,-4.6,.13,1],[1.75,.72,-3.9,.15,0],[1.02,.28,-3.3,.07,1],[2.7,.42,-4.5,.14,0],[.34,1.22,-4.7,.11,0],[-.4,.78,-4.9,.085,0],[3.4,1.05,-4.2,.12,1],[-3.6,.95,-3.8,.12,0]],M=new Te,p=[],y=[],C=[],b=[];w.forEach(([O,Y,it,at,St],W)=>{for(let[ot,lt]of[[-1,-1],[1,-1],[1,1],[-1,1]])p.push(O+ot*at,Y+lt*at,it),y.push(ot,lt),C.push(St,.6+.4*Math.random(),0);b.push(4*W,4*W+1,4*W+2,4*W,4*W+2,4*W+3)}),M.setAttribute("position",new fe(p,3)),M.setAttribute("uv",new fe(y,2)),M.setAttribute("normal",new fe(C,3)),M.setIndex(b),v.add(new ee(M,this.mat("precision highp float; uniform mat4 uVP; in vec3 position,normal; in vec2 uv; out vec2 q; out vec2 k; void main(){ q=uv; k=normal.xy; gl_Position=uVP*vec4(position,1.); }","precision highp float; uniform vec3 uKeyCol; in vec2 q,k; out vec4 o; void main(){ float d=length(q); float a=(1.-smoothstep(.88,1.,d))*(.55+.45*smoothstep(.3,1.,d)); vec3 c=mix(vec3(1.,.54,.24),vec3(.42,.60,1.),k.x); o=vec4(c*a*k.y*.036*uKeyCol.r*.0667,1.); }",S)));for(let[O,Y,it]of[[-.8,-1.15,.03],[.95,-1.55,-.04]]){let at=new qi(.007,.007,5,8,1,!0),St=new ee(at,this.mat(t,`precision highp float; precision highp int; ${oi} in vec3 vW, vN; out vec4 o; void main(){ vec3 N=normalize(vN); float tw=.55+.45*sin(vW.y*420.+atan(N.x,N.z)*2.); vec3 c=vec3(0.); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); c+=q*max(dot(N,Lr),0.); } o=vec4(c*.055*tw*uKeyCol.r*.0667,1.); }`));St.position.set(O,.8,Y),St.rotation.z=it,v.add(St)}v.traverse(O=>{O.frustumCulled=!1,O.renderOrder=-9});let R=this.ward=new di;R.visible=!1,this.scene.add(R);let I=this.mat(t,"precision highp float; uniform float uK; in vec2 vUv; out vec4 o; void main(){ vec2 q=abs(vUv-.5)*2.; float a=smoothstep(1.,.86,q.x)*smoothstep(1.,.7,q.y); o=vec4(vec3(.86,1.,.90)*7.*a*uK,1.); }",{uniforms:{uK:{value:1}},side:Ne});this.tubes=[];for(let O=0;O<7;O++){let Y=new ee(new bi(1.15,.13),I.clone());Y.material.uniforms={...I.uniforms,uK:{value:1}},Y.frustumCulled=!1,R.add(Y),this.tubes.push(Y)}this.ceil=new ee(new bi(5,26),this.mat(t,"precision highp float; uniform float uTime,uOff; in vec3 vW; out vec4 o; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } void main(){ float z=mod(vW.z+uOff,2.2)-1.1; float d=length(vec2(max(abs(vW.x)-.5,0.),z)); vec2 g=abs(fract(vec2(vW.x,vW.z+uOff)*1.65)-.5); float s=smoothstep(.485,.47,max(g.x,g.y)); vec3 c=vec3(.10,.115,.10)*(.10+.55*exp(-d*3.2))*(.55+.45*s); c*=.8+.2*h(floor(vec2(vW.x,vW.z+uOff)*1.65)); o=vec4(c*exp(-abs(vW.z)*.35),1.); }",{uniforms:{uOff:{value:0}},side:Ne})),this.ceil.rotation.x=Math.PI/2,this.ceil.position.y=1.32,this.ceil.frustumCulled=!1,R.add(this.ceil),this.pen=new ee(new Cn(.0065,16,12),this.mat(t,"precision highp float; uniform float uK; out vec4 o; void main(){ o=vec4(vec3(1.,.97,.86)*uK,1.); }",{uniforms:{uK:{value:40}}})),this.pen.visible=!1,this.pen.frustumCulled=!1,this.scene.add(this.pen),this.floor=new ee(new bi(3,3),this.mat(t,`precision highp float; precision highp int; ${oi} uniform float uWetK; in vec3 vW; out vec4 o; void main(){ vec3 V=normalize(cameraPosition-vW); vec2 p=vW.xy; float a=fbm(p*5.+3.), b=fbm(p*23.), g=vnoise(p*210.); float cr=smoothstep(.030,.0,abs(fbm(p*2.3+7.)-.5))*smoothstep(.35,.6,fbm(p*1.3)); float pud=smoothstep(.52,.60,fbm(p*3.1+vec2(1.7,5.))+uWetK*(.16-.35*length(p*vec2(.8,1.)))); vec3 A=vec3(.060,.057,.053)*(.45+.75*a+.35*b)*(.85+.3*g)*(1.-.6*cr); float bl=smoothstep(.70,.78,fbm(p*9.+11.)*.62+.42*exp(-dot(p-vec2(.095,-.055),p-vec2(.095,-.055))*230.)); A=mix(A,vec3(.030,.0022,.0018),bl*.85); A*=1.-.45*pud; vec2 e=vec2(.004,0.); vec3 N=normalize(vec3((fbm((p+e.xy)*23.)-fbm((p-e.xy)*23.))*-(1.-pud)*1.3+pud*.05*sin(p.x*90.+uTime*2.),(fbm((p+e.yx)*23.)-fbm((p-e.yx)*23.))*-(1.-pud)*1.3+pud*.05*sin(p.y*80.-uTime*1.7),1.)); float r=mix(.62,.10,pud); vec3 L; float at=keyAtt(vW,L); vec3 c=vec3(0.); float sh=keyShadow(vW,vec3(0.,0.,1.)); float ao=1.-.85*exp(-pow(length(p*vec2(1.,.78)-vec2(0.,.005))/.115,4.)); { float w=mix(.10,.243,smoothstep(-.125,-.215,p.y)); float q=max(abs(p.x)-w,(p.y+.118)*1.1); ao*=mix(.16,1.,smoothstep(-.012,.085,q)); } vec3 H=normalize(L+V); float nl=max(dot(N,L),0.); c+=uKeyCol*at*sh*nl*(A+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.)))); c+=uAmbUp*A*3.; o=vec4(c*ao*smoothstep(.40,.06,length((p-vec2(.03,.035))*vec2(.80,1.12))),1.); }`,{uniforms:{uWetK:{value:0}}})),this.floor.position.z=-.098,this.floor.visible=!1,this.floor.frustumCulled=!1,this.scene.add(this.floor);{let O=[[-.129,.079,.04,-.092,.022],[-.1275,.086,.049,-.1,.022],[-.137,.095,.051,-.105,.022],[-.144,.121,.051,-.11,.018],[-.153,.156,.051,-.117,.013],[-.163,.188,.053,-.123,.008],[-.177,.207,.058,-.128,.004],[-.2,.222,.066,-.13,0],[-.236,.234,.078,-.13,0],[-.3,.24,.094,-.128,0],[-.42,.238,.1,-.126,0],[-.62,.224,.088,-.124,0],[-.9,.205,.072,-.122,0]],Y=72,it=[],at=[];for(let[W,ot,lt,bt,ut]of O)for(let Dt=0;Dt<Y;Dt++){let ge=Dt/Y*Math.PI*2,It=Math.cos(ge),ie=Math.sin(ge),de=c1(1,.74,Math.min(1,Math.max(0,(-.137-W)/.06))),$t=ot*Math.sign(It)*Math.abs(It)**de,Oe=(lt+bt)/2+(lt-bt)/2*Math.sign(ie)*Math.abs(ie)**de;it.push($t,W-ut*ie,Oe)}for(let W=0;W<O.length-1;W++)for(let ot=0;ot<Y;ot++){let lt=W*Y+ot,bt=W*Y+(ot+1)%Y;at.push(lt,bt,lt+Y,bt,bt+Y,lt+Y)}let St=new Te;St.setAttribute("position",new fe(it,3)),St.setAttribute("uv",new fe(new Float32Array(it.length/3*2),2)),St.setIndex(at),St.computeVertexNormals(),this.torso=new ee(St,this.mat("precision highp float; uniform mat4 uVP, modelMatrix; in vec3 position, normal; out vec3 vW, vN, vR; void main(){ vec4 w=modelMatrix*vec4(position,1.); vR=position; vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=uVP*w; }",`precision highp float; precision highp int; ${oi} uniform float uWetK; in vec3 vW, vN, vR; out vec4 o;
float H(vec2 p){ float r=length(p-vec2(0.,-.10)); float a=atan(p.x,-(p.y+.02)); float s=abs(p.x); float f=fbm(vec2(a*2.6,r*3.2)+4.); float g=1.-abs(2.*fbm(vec2(p.x*4.2+p.y*2.4*sign(p.x),p.y*2.1-s*3.0)+9.)-1.); float k=smoothstep(.0,.06,-.150-p.y); return k*(.010*f+.013*g*g*g*smoothstep(.02,.14,s)+.0035*fbm(p*17.)); }
void main(){ if(!gl_FrontFacing) discard; vec3 V=normalize(cameraPosition-vW), N=normalize(vN); vec2 p=vR.xy, e=vec2(.003,0.); vec2 d=vec2(H(p+e.xy)-H(p-e.xy),H(p+e.yx)-H(p-e.yx))/.006; vec3 n=normalize(N-vec3(d,0.)*1.5); float cy=-.128-.314*(vR.z+.027); float rib=smoothstep(.0125,.0105,cy+.004-vR.y); float knit=.5+.5*sin(vR.y*2600.)*smoothstep(2.2,.6,fwidth(vR.y)*2600.); float w=uWetK*smoothstep(.30,.62,fbm(p*7.+2.)+.34-.9*length(p-vec2(0.,-.14))); vec3 A=vec3(.040,.041,.046)*(.80+.40*fbm(p*60.))*(1.-.10*knit*rib)*(1.-.45*w); A*=1.-.55*smoothstep(.0025,.0,abs(cy-.0085-vR.y)); float r=mix(.72,.30,w); vec3 c=vec3(0.),L; float at=keyAtt(vW,L); float sh=keyShadow(vW,N); vec3 Hf=normalize(L+V); float nl=max(dot(n,L),0.), nv=max(dot(n,V),.05); c+=uKeyCol*at*sh*(A*clamp((dot(n,L)+.10)/1.10,0.,1.)+vec3(3.14*ggx(max(dot(n,Hf),0.),r)*vis(nl,nv,r)*fres(.035,max(dot(V,Hf),0.))*nl)); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); c+=q*(A*max(dot(n,Lr),0.)+vec3(.02)*pow(1.-nv,3.)); } c+=uAmbUp*A*3.; o=vec4(c*smoothstep(.43,.10,length((vW.xy-vec2(.02,.0))*vec2(.80,1.0))),1.); }`,{uniforms:{uWetK:this.floor.material.uniforms.uWetK}})),this.torso.matrixAutoUpdate=!1,this.torso.visible=!1,this.torso.frustumCulled=!1,this.scene.add(this.torso)}let L=this.lampM=new di;L.visible=!1,this.scene.add(L);let N=new qi(.035,.21,.17,40,1,!0),z=new ee(N,this.mat(t,"precision highp float; uniform vec3 uKeyCol; in vec3 vW,vN; in vec2 vUv; out vec4 o; void main(){ float k=uKeyCol.r*.0667; vec3 c=gl_FrontFacing?vec3(.006,.006,.007):vec3(1.,.80,.55)*(.35+2.6*pow(vUv.y,2.2)); o=vec4(c*k,1.); }",{side:Ne})),U=new ee(new Cn(.036,24,16),this.mat(t,"precision highp float; uniform vec3 uKeyCol; out vec4 o; void main(){ o=vec4(uKeyCol*2.4,1.); }"));U.position.y=-.02;let D=new ee(new qi(.004,.004,3,6),this.mat(t,"precision highp float; out vec4 o; void main(){ o=vec4(vec3(.010),1.); }"));D.position.y=1.58;let q=new ee(new bi(2.6,2.6),this.mat(t,"precision highp float; uniform vec3 uKeyCol; in vec2 vUv; out vec4 o; void main(){ float d=length(vUv-.5)*2.; o=vec4(uKeyCol*(.0075*exp(-d*d*14.)+.0009*max(0.,1.-d)),1.); }",{side:Ne,blending:pn,depthWrite:!1,transparent:!0}));q.rotation.x=Math.PI/2,q.position.y=-.1,L.add(z,U,D,q),L.traverse(O=>{O.frustumCulled=!1}),this.drops=new Qh(this)}size(t,e,i){this.W=t,this.H=e,this.pr=i,this.r.setPixelRatio(1),this.r.setSize(t*i|0,e*i|0,!1),this.cam.aspect=t/e,this.apply()}apply(){let t=Math.max(16,this.W*this.pr*this.scale|0),e=Math.max(16,this.H*this.pr*this.scale|0);this.post.size(t,e,this.r.domElement.width,this.r.domElement.height,this.q),this.rw=t,this.rh=e}snap(t,e){let i=this.r,s=this.U;t.updateProjectionMatrix(),t.updateMatrixWorld(!0),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uCam.value.setFromMatrixPosition(t.matrixWorld),this.scene.traverse(r=>{r.matrixAutoUpdate&&r.updateMatrix(),r.parent&&r.parent.parent?r.matrixWorld.multiplyMatrices(r.parent.matrixWorld,r.matrix):r.matrixWorld.copy(r.matrix)}),i.setRenderTarget(e),i.setClearColor(0,1),i.clear(!0,!0,!1),i.render(this.scene,t)}arenaOn(t){for(let e of[this.log,this.cone,this.dust,this.crowd,this.back])e.visible=t}lampK(t){this.U.uKeyCol.value.set(1,.91,.79).multiplyScalar(15*t)}lamp(t,e=1){let i=Math.sin(t*.83)*.055*e+Math.sin(t*2.1)*.012*e,s=Math.cos(t*.61)*.035*e,r=this.U.uKeyPos.value;r.set(-.22+3*Math.sin(i),1.95,.98+3*Math.sin(s)),this.U.uKeyDir.value.set(.02-r.x*.85,-.1-r.y,.02-r.z*.8).normalize(),this.lampM.position.copy(r),this.lampM.quaternion.setFromUnitVectors(new ye(0,-1,0),this.U.uKeyDir.value),this.cone.position.copy(r),this.cone.quaternion.setFromUnitVectors(new ye(0,-1,0),this.U.uKeyDir.value)}render(t){let e=this.U,i=this.cam,s=this.r;if(s.info.reset(),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),this.vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),e.uCam.value.setFromMatrixPosition(i.matrixWorld),e.uPx.value=2*Math.tan(i.fov*Math.PI/360)/this.rh,this.dust.material.uniforms.uPR.value=this.crowd.material.uniforms.uPR.value=this.rh/540,this.scene.traverse(r=>{r.matrixAutoUpdate&&r.updateMatrix(),r.parent&&r.parent.parent?r.matrixWorld.multiplyMatrices(r.parent.matrixWorld,r.matrix):r.matrixWorld.copy(r.matrix)}),this.q.shadow&&this.casters.length){let r=this.sCam;r.position.copy(e.uKeyPos.value),r.up.set(0,0,-1),r.lookAt(0,-.02,.18),r.updateMatrixWorld(!0),r.updateProjectionMatrix(),e.uShadowM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let l=this.vp.clone();this.vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),s.setRenderTarget(this.shadowRT),s.clear(!0,!0,!1),this.sScene??=new un;for(let o of this.casters)if(o.mesh.visible&&o.mesh.parent){let h=o.mesh.material;o.mesh.material=o.depth,s.render(o.mesh,r),o.mesh.material=h}this.vp.copy(l)}s.setRenderTarget(this.post.hdr),s.setClearColor(0,1),s.clear(!0,!0,!1),s.render(this.scene,i),this.post.run(t)}},Qh=class{constructor(t){let e=this.N=t.q?.many||1500;this.i=0;let i=this.g=new es;i.setAttribute("position",new fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.a=new fn(new Float32Array(4*e),4),this.b=new fn(new Float32Array(4*e),4),this.c=new fn(new Float32Array(4*e),4),i.setAttribute("iA",this.a),i.setAttribute("iB",this.b),i.setAttribute("iC",this.c),i.instanceCount=e,this.m=new ee(i,t.mat("precision highp float; uniform mat4 uVP; uniform vec3 uCam; uniform float uClock,uStk; uniform vec3 uG; in vec3 position; in vec4 iA,iB,iC; out vec2 vQ; out vec4 vC; out vec3 vW, vD, vS; out float vL, vR; void main(){ float t=uClock-iA.w; vQ=position.xy; vR=iB.w; vC=iC; if(t<0.||t>iC.w){ gl_Position=vec4(2.,2.,2.,1.); return; } float dr=mix(1.6,.5,iC.y); vec3 v0=iB.xyz; float k=(1.-exp(-dr*t))/dr; vec3 p=iA.xyz+v0*k+uG*(4.6*t*t); vec3 v=v0*exp(-dr*t)+uG*(9.2*t); vec3 V=normalize(uCam-p); float sp=length(v); vec3 d=normalize(v-V*dot(v,V)+1e-5); vec3 s=normalize(cross(d,V)); vD=d; vS=s; float R=iB.w; float st=1.+min(sp*1.1*iC.z*uStk,9.); vL=st; vW=p+(d*position.y*st+s*position.x)*R; gl_Position=uVP*vec4(vW,1.); }",`precision highp float; ${oi} in vec2 vQ; in vec4 vC; in vec3 vW, vD, vS; in float vL, vR; out vec4 o; void main(){ bool w=vC.x>.5; vec3 V=normalize(cameraPosition-vW); vec3 L; float at=keyAtt(vW,L); float sd=vC.y*61.; float y=vQ.y,x=vQ.x,wd,nz; vec3 n;
  if(w){ float r=length(vQ); if(r>1.) discard; nz=sqrt(1.-r*r); n=normalize(vec3(vQ,nz)); }
  else { // a torn strand: beads joined by thin necks, never a clean ellipse
    float lg=smoothstep(1.6,4.5,vL); float env=sqrt(max(0.,1.-y*y)); float be=.5+.5*sin(y*(3.+4.*fract(sd*1.7))+sd); wd=env*mix(1.,.16+.84*be*be*(.6+.4*vnoise(vec2(y*4.,sd))),lg); float mid=.35*lg*sin(y*2.3+sd*2.)*env; float r=abs(x-mid)/max(wd,1e-3); if(r>1.) discard; nz=sqrt(1.-r*r); n=normalize(vec3((x-mid)/max(wd,.05),y*.35,nz+.05)); }
  vec3 N=normalize(vS*n.x+vD*n.y+V*n.z), H=normalize(L+V); vec3 c; float a;
  if(w){ float ed=smoothstep(.55,.98,length(vQ)); c=uKeyCol*at*(vec3(1.3)*pow(max(dot(N,H),0.),190.)+vec3(.030,.032,.034)*ed*smoothstep(.1,.9,dot(N,-L)*.5+.5)); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); c+=q*(vec3(1.4)*pow(max(dot(N,normalize(Lr+V)),0.),70.)+vec3(.10)*ed*max(dot(N,Lr),0.)); } a=clamp(.03+.10*ed+dot(c,vec3(.25)),0.,1.); }
  else { float ed=1.-nz; a=mix(.86,1.,smoothstep(.05,.4,nz)); float tk=clamp(vR*700.,0.,1.)*nz; vec3 A=mix(vec3(.170,.0045,.0034),vec3(.030,.0009,.0009),smoothstep(.15,.95,tk)); float nl=dot(N,L); c=uKeyCol*at*(A*(.10+.75*max(nl,0.)+.55*pow(max(-nl,0.),1.5)*(1.-nz*.5))+vec3(1.,.95,.90)*1.5*pow(max(dot(N,H),0.),420.)); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); float nr=max(dot(N,Lr),0.); c+=q*(vec3(.17,.0042,.0030)*(.10+1.3*nr*ed+.8*max(-dot(V,Lr),0.)*ed)+vec3(.8)*pow(max(dot(N,normalize(Lr+V)),0.),140.)); } }
  vec3 d=uFlashPos-vW; c+=uFlashCol/dot(d,d)*((w?vec3(.02):vec3(.09,.002,.0015))+vec3(.35*pow(n.z,60.))); o=vec4(c*(w?1.:a),a); }`,{uniforms:{uClock:{value:0},uStk:{value:1},uG:{value:new ye(0,-1,0)}},transparent:!0,depthWrite:!1,blending:Nn,blendSrc:Fi,blendDst:gr})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.scene.add(this.m),this.t=0}add(t,e,i,s,r=.9,a=1,l=0){let o=this.i=(this.i+1)%this.N;this.a.array.set([t.x,t.y,t.z,this.t-l],4*o),this.b.array.set([e.x,e.y,e.z,i],4*o),this.c.array.set([s,Math.random(),a,r],4*o),this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}burst(t,e,i,s,r,a=.5,l=.0022,o=.9){let h=new ye,c=new ye;for(let u=0;u<i;u++)h.set((Math.random()-.5)*2,(Math.random()-.35)*2,(Math.random()-.5)*2).multiplyScalar(a).add(e).multiplyScalar(s*(.25+Math.random())),c.copy(t).add(new ye((Math.random()-.5)*.03,(Math.random()-.5)*.025,(Math.random()-.5)*.015)),this.add(c,h,l*(.35+Math.random()*Math.random()*1.9),r,o*(.6+.6*Math.random()))}down(t,e,i){this.m.material.uniforms.uG.value.set(t,e,i)}clear(){this.a.array.fill(-99),this.c.array.fill(0),this.a.needsUpdate=this.c.needsUpdate=!0}spray(t,e,i,s,r,a={}){let l=new ye,o=new ye,h=e.clone().normalize(),c=new ye(0,1,0).cross(h).normalize(),u=h.clone().cross(c),d=Array.from({length:7},()=>[(Math.random()-.5)*2,(Math.random()-.5)*2]);for(let f=0;f<i;f++){let m=d[Math.random()*7|0],_=Math.random()<.34,g=a.spread??.42,v=(_?(Math.random()-.5)*2.3:m[0]+(Math.random()-.5)*.22)*g,T=(_?(Math.random()-.5)*2.3:m[1]+(Math.random()-.5)*.22)*g,S=(a.speed??3)*(.16+1.05*Math.random()**1.25),x=Math.random();l.copy(h).addScaledVector(c,v).addScaledVector(u,T).normalize().multiplyScalar(S),o.copy(t).add(new ye(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(a.src??.016));let w=(a.size??1)*(x<.72?26e-5+45e-5*Math.random():x<.95?7e-4+9e-4*Math.random():.0016+.0016*Math.random());this.add(o,l,w,s,4,x<.72?.5+Math.random():.9+1.6*Math.random(),r*(.55+.6*Math.random()))}}thread(t,e,i={}){let s=e.clone().normalize(),r=14+(Math.random()*20|0),a=(i.speed??2.4)*(.35+.75*Math.random()),l=a*(.1+.3*Math.random()),o=(i.size??1)*(22e-5+42e-5*Math.random()),h=new ye(0,1,0).cross(s).normalize(),c=s.clone().cross(h),u=i.spread??.4,d=(Math.random()-.5)*2*u,f=(Math.random()-.5)*2*u,m=(Math.random()-.5)*.1,_=(Math.random()-.5)*.1,g=Math.random()*6,v=new ye,T=t.clone().add(new ye(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(i.src??.012)),S=Math.random()*r|0;for(let x=0;x<r;x++){let w=x/(r-1);v.copy(s).addScaledVector(h,d+m*w+.012*Math.sin(w*7+g)).addScaledVector(c,f+_*w+.012*Math.cos(w*5+g)).normalize().multiplyScalar(a+l*w);let M=x===r-1||x===S;this.add(T,v,o*(M?1.5+1.2*Math.random():.55+.35*Math.sin(x*.9+g)+.15*Math.random()),0,4,M?.35:1.5,i.age??0)}}step(t){this.t+=t,this.m.material.uniforms.uClock.value=this.t}},u1="precision highp float; in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",tc=class{constructor(t){this.S=t,this.scene=new un,this.cam=new Ln(-1,1,1,-1,0,1);let e=new Te;e.setAttribute("position",new fe([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new ee(e),this.q.frustumCulled=!1,this.scene.add(this.q);let i=(r,a)=>new Ke({glslVersion:ei,uniforms:a,vertexShader:u1,fragmentShader:r,depthTest:!1,depthWrite:!1});this.down=i("precision highp float; uniform sampler2D t; uniform vec2 px; uniform float th; in vec2 vUv; out vec4 o; vec3 s(vec2 d){ return min(texture(t,vUv+d*px).rgb,vec3(24.)); } void main(){ vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625; if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th*.6,th*2.4,l); } o=vec4(c,1.); }",{t:{value:null},px:{value:new Ht},th:{value:0}}),this.up=i("precision highp float; uniform sampler2D t,b; uniform vec2 px; in vec2 vUv; out vec4 o; void main(){ vec3 c=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=texture(t,vUv+px*1.6*vec2(cos(a),sin(a))).rgb; } o=vec4(c*.125*.75+texture(b,vUv).rgb,1.); }",{t:{value:null},b:{value:null},px:{value:new Ht}});let s=()=>new Ht;this.u={t:{value:null},b:{value:null},px:{value:s()},asp:{value:1},time:{value:0},expo:{value:1.5},bloom:{value:.55},vig:{value:1},grain:{value:.05},ab:{value:0},dbl:{value:0},blur:{value:0},side:{value:0},dir:{value:s()},zoom:{value:0},lid:{value:0},hurt:{value:0},blood:{value:0},swL:{value:0},swR:{value:0},desat:{value:0},white:{value:0},black:{value:0},wet:{value:0},wob:{value:0},letter:{value:0},warm:{value:0},sharp:{value:.25},edge:{value:0},soft:{value:0},eyL:{value:0},eyR:{value:0},s1:{value:null},s2:{value:null}},this.fin=i(`precision highp float; uniform sampler2D t,b,s1,s2; uniform vec2 px,dir; uniform float soft,eyL,eyR; uniform float asp,time,expo,bloom,vig,grain,ab,dbl,blur,side,zoom,lid,hurt,blood,swL,swR,desat,white,black,wet,wob,letter,warm,sharp,edge; in vec2 vUv; out vec4 o;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec3 aces(vec3 v){ // AgX (minimal fit), slightly punched
  const mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); const mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
  v=I*max(v,1e-6); v=clamp((log2(v)+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.22)); v=l+1.18*(v-l); v=O*v; return clamp(v,0.,1.); }
vec3 S(vec2 u){ return texture(t,u).rgb; }
void main(){ vec2 u=vUv, c=u-.5; float shade=1.;
  if(wob>0.) u+=vec2(sin(time*2.3+u.y*5.),cos(time*1.9+u.x*4.))*.012*wob;
  // water on the eye
  vec3 dropL=vec3(0.); if(wet>0.){ for(int k=0;k<3;k++){ float sc=k==0?5.:k==1?10.:19.; vec2 q=vec2(vUv.x*asp,vUv.y)*sc; float col=floor(q.x); q.y+=time*(.25+.9*h(vec2(col,k)))*(k==0?1.7:.7)*(1.-.4*wet); vec2 id=floor(q),f=fract(q)-.5; float r=h(id+float(k)*7.); vec2 of=(vec2(h(id+1.7),h(id+5.3))-.5)*.55; vec2 e=f-of; e.y*=.62+.3*r; float R=mix(.10,.40,r*r); float on=step(1.-wet*(k==0?.62:.55),h(id+9.1)); float d=length(e); float m=on*smoothstep(R,R*.75,d); u+=m*e*(.42/sc)*2.2*(d/R); dropL+=m*pow(max(0.,dot(normalize(vec3(e/R,.6)),normalize(vec3(-.4,.7,.5)))),16.)*.22; } u+=(vec2(n(vUv*9.+time*.7),n(vUv*9.-time*.6+5.))-.5)*.035*wet; }
  vec3 col; vec2 dv=dir*blur+vec2(side*smoothstep(.10,.34,length(c*vec2(1.,.62))),0.); float z=zoom; int N=(blur>0.001||z>0.001||side>0.001)?9:1; // side: my own head moves, what I look at stays sharp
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
  col+=(h(gl_FragCoord.xy+fract(time*7.)*100.)-.5)*grain*(1.2-l); col=mix(col,vec3(1.,.97,.93),white); col*=1.-black; if(letter>0.) col*=step(letter,vUv.y)*step(letter,1.-vUv.y); o=vec4(max(col,0.),1.); }`,this.u)}size(t,e,i,s,r){if(this.w===t&&this.h===e&&this.ms===r.msaa&&this.lt===r.lite&&this.bl===r.bloom)return;this.w=t,this.h=e,this.ms=r.msaa,this.lt=r.lite,this.bl=r.bloom,this.u.edge.value=r.msaa?0:1;for(let h of[this.hdr,...this.b||[],...this.c||[],...this.sf||[]])h?.dispose();let l={...r.lite&&this.S.gl.getExtension("EXT_color_buffer_float")?{type:_r,format:yr,internalFormat:"R11F_G11F_B10F"}:{type:Ze,format:ke},depthBuffer:!1,minFilter:Ie,magFilter:Ie};this.hdr=new Se(t,e,{...l,depthBuffer:!0,samples:r.msaa||0}),this.b=[],this.c=[],this.sf=[2,4,8,16].map(h=>new Se(Math.max(4,t/h|0),Math.max(4,e/h|0),l));let o=r.bloom??4;for(let h=0;h<o;h++){let c=Math.max(4,t>>h+1),u=Math.max(4,e>>h+1);this.b.push(new Se(c,u,l)),h<o-1&&this.c.push(new Se(c,u,l))}}pass(t,e){this.q.material=t;let i=this.S.r;i.setRenderTarget(e),i.render(this.scene,this.cam)}run(){let t=this.hdr;this.b.forEach((i,s)=>{this.down.uniforms.t.value=t.texture,this.down.uniforms.px.value.set(1/t.width,1/t.height),this.down.uniforms.th.value=s?0:.55,this.down.uniformsNeedUpdate=!0,this.pass(this.down,i),t=i});for(let i=this.c.length-1;i>=0;i--)this.up.uniforms.t.value=t.texture,this.up.uniforms.b.value=this.b[i].texture,this.up.uniforms.px.value.set(1/t.width,1/t.height),this.up.uniformsNeedUpdate=!0,this.pass(this.up,this.c[i]),t=this.c[i];let e=this.u;if(e.soft.value>.004){let i=this.hdr;for(let s=0;s<4;s++){let r=this.sf[s];this.down.uniforms.t.value=i.texture,this.down.uniforms.px.value.set(1/i.width,1/i.height),this.down.uniforms.th.value=0,this.down.uniformsNeedUpdate=!0,this.pass(this.down,r),i=r}e.s1.value=this.sf[1].texture,e.s2.value=this.sf[3].texture}e.t.value=this.hdr.texture,e.b.value=t.texture,e.px.value.set(1/this.w,1/this.h),e.asp.value=this.w/this.h,this.pass(this.fin,null)}};var el=class{constructor(t,e,i){this.el=t,this.on=e,this.opt=i,this.enabled=!1,this.h={[-1]:null,1:null},this.keys=new Set,this.tilt={has:!1,on:!1,l:0,b:0,z:null},this.sw={l:0,lt:0,b:0,bt:0},this.rot=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.pad=null,this.padB=[];let s=t;s.addEventListener("contextmenu",a=>a.preventDefault()),s.addEventListener("pointerdown",a=>{if(a.pointerType==="mouse"||(this.touch=!0,!this.enabled))return;a.preventDefault();let[l,o]=this.xy(a),h=l<this.w/2?-1:1;try{s.setPointerCapture(a.pointerId)}catch{}this.begin(h,l,o,a.pointerId,!0)}),s.addEventListener("pointermove",a=>{if(a.pointerType==="mouse")return;let[l,o]=this.xy(a);for(let h of[-1,1])this.h[h]?.id===a.pointerId&&this.drag(h,l,o)});let r=a=>{if(a.pointerType!=="mouse")for(let l of[-1,1])this.h[l]?.id===a.pointerId&&this.end(l,a.type==="pointercancel")};s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("mousedown",a=>{!this.enabled||this.touch&&a.sourceCapabilities?.firesTouchEvents||(a.preventDefault(),this.lock(),a.button===0||a.button===2?(this.mx=this.my=0,this.begin(a.button?1:-1,0,0,"m"+a.button,!1)):a.button===1&&this.on.guard(!0))}),addEventListener("mousemove",a=>{for(let l of[-1,1]){let o=this.h[l];o&&o.mouse&&(o.mx+=a.movementX,o.my+=a.movementY,this.drag(l,o.mx,o.my))}}),addEventListener("mouseup",a=>{let l=a.button===0?-1:a.button===2?1:0;l&&this.h[l]?.mouse&&this.end(l),a.button===1&&this.on.guard(this.guarding())}),addEventListener("keydown",a=>{if(a.repeat)return;let l=a.code;if(l==="Escape"||l==="KeyP")return this.on.pause();if(!this.enabled)return;/^(Key[ADWSQEZXCJKLUIO]|Arrow|Space|Shift)/.test(l)&&a.preventDefault(),this.keys.add(l);let o={KeyJ:[-1,"jab"],KeyK:[1,"jab"],KeyQ:[-1,"hook"],KeyE:[1,"hook"],KeyU:[-1,"hook"],KeyI:[1,"hook"],KeyZ:[-1,"upper"],KeyC:[1,"upper"],KeyL:[1,"upper"]}[l];o&&this.on.punch(...o),(l==="Space"||l.startsWith("Shift"))&&this.on.guard(!0)}),addEventListener("keyup",a=>{this.keys.delete(a.code),(a.code==="Space"||a.code.startsWith("Shift"))&&this.on.guard(this.guarding())}),addEventListener("blur",()=>this.clear()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.enabled&&this.locked?(this.locked=!1,this.on.pause(!0)):this.locked=!!document.pointerLockElement})}async frame(){try{let t=await window.claude?.use?.("permissions");t?.state&&(this.permS=await t.state("motion"),this.perm=t)}catch{}}get w(){return this.rot?innerHeight:innerWidth}get hgt(){return this.rot?innerWidth:innerHeight}xy(t){return this.rot?[t.clientY,innerWidth-t.clientX]:[t.clientX,t.clientY]}lock(){if(!this.touch&&!document.pointerLockElement&&this.el.requestPointerLock)try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}clear(){if(this.bt){for(let t of this.bt.keys())t.classList.remove("on");this.bt.clear()}this.keys.clear(),this.h[-1]=this.h[1]=null,this.sw.l=this.sw.b=0,this.on.guard(!1)}begin(t,e,i,s,r){let a=this.h[t]={id:s,x0:e,y0:i,mx:0,my:0,t:performance.now(),done:!1,guard:!1,mouse:!r},l=r?Math.min(this.w,this.hgt):0;a.th=r?Math.max(20,l*.055):26,a.timer=setTimeout(()=>{this.h[t]===a&&!a.done&&(a.done=!0,this.on.punch(t,"jab"),a.late=!0)},r?130:115),this.on.press?.(t,!0)}drag(t,e,i){let s=this.h[t];if(!s)return;let r=e-s.x0,a=i-s.y0,l=Math.abs(r),o=Math.abs(a);if(s.guard){a<s.th*.3&&(s.guard=!1,this.on.guard(this.guarding()));return}if(!(s.done&&!s.late)&&!(Math.max(l,o)<s.th)){if(clearTimeout(s.timer),o>l*.9&&a>0){s.done=!0,s.late=!1,s.guard=!0,this.on.guard(!0);return}s.late&&performance.now()-s.t>330||(s.done=!0,s.late=!1,o>l&&a<0?this.on.punch(t,"upper"):s.mouse||r*t<0?this.on.punch(t,"hook"):(this.sw.l=t,this.sw.lt=.42,this.sw.hold=t,this.on.slip?.(t)))}}end(t,e){let i=this.h[t];this.h[t]=null,i&&(clearTimeout(i.timer),this.on.press?.(t,!1),this.sw.hold===t&&(this.sw.hold=0,this.sw.lt=Math.min(this.sw.lt,.12)),i.guard?this.on.guard(this.guarding()):!i.done&&!e&&this.on.punch(t,"jab"))}guarding(){return this.keys.has("Space")||[...this.keys].some(t=>t.startsWith("Shift"))||!!this.h[-1]?.guard||!!this.h[1]?.guard||(this.padB[1]??!1)}buttons(t){this.bt=new Map;for(let e of t){let i=s=>{this.bt.get(e)===s.pointerId&&(this.bt.delete(e),e.classList.remove("on"))};e.addEventListener("pointerdown",s=>{if(s.stopPropagation(),s.preventDefault(),!!this.enabled){this.bt.set(e,s.pointerId),e.classList.add("on");try{e.setPointerCapture(s.pointerId)}catch{}}});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,i);for(let s of["click","mousedown","contextmenu"])e.addEventListener(s,r=>{r.stopPropagation(),r.preventDefault()})}}canTilt(){return!!window.DeviceOrientationEvent&&!/unavailable|denied/.test(this.permS||"")}get prompts(){return!!window.DeviceOrientationEvent?.requestPermission||!!this.perm}lean(){let t=this.tilt;return t.raw&&t.z?[t.raw[0]-t.z[0],t.raw[1]-t.z[1]]:null}async askTilt(){try{let t=window.DeviceOrientationEvent;return!t||this.perm&&(/unavailable|denied/.test(this.permS)||this.permS!=="granted"&&(await this.perm.request(["motion"]),this.permS=await this.perm.state("motion"),this.permS!=="granted"))||t.requestPermission&&await t.requestPermission()!=="granted"?!1:(this.tilt.on||(this.tilt.on=!0,addEventListener("deviceorientation",e=>this.orient(e))),!0)}catch{return!1}}orient(t){if(t.beta==null)return;let e=Math.PI/180,i=t.beta*e,s=t.gamma*e,r=Math.cos(i)*Math.sin(s),a=-Math.sin(i),l=-Math.cos(i)*Math.cos(s),o=this.rot?90:screen.orientation?.angle??window.orientation??0,h=r,c=a;o===90?(h=a*-1,c=r,this.rot||(h=-a,c=r)):o===270||o===-90?(h=a,c=-r):o===180&&(h=-r,c=-a);let u=Math.atan2(h,Math.hypot(c,l))/e,d=Math.atan2(-l,-c)/e,f=this.tilt;f.has=!0,f.raw=[u,d],f.z||(f.z=[u,d])}center(){this.tilt.raw&&(this.tilt.z=[...this.tilt.raw])}poll(t){let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=(e.has("KeyS")||e.has("ArrowDown")?1:0)-(e.has("KeyW")||e.has("ArrowUp")?.5:0),r=this.tilt;if(r.has&&this.opt.tilt&&r.raw){let o=this.opt.sens??1,h=r.raw[0]-r.z[0],c=r.raw[1]-r.z[1];h>180&&(h-=360),h<-180&&(h+=360),c>180&&(c-=360),c<-180&&(c+=360);let u=(m,_,g)=>Math.abs(m)<_?0:Math.sign(m)*Math.min(1,(Math.abs(m)-_)/(g-_)),d=u(h,3/o,11/o),f=-u(c,7/o,18/o);Math.abs(d)>Math.abs(i)&&(i=d),Math.abs(f)>Math.abs(s)&&(s=f>0?f:f*.5),Math.abs(h)<7&&(r.z[0]+=h*Math.min(1,t*.25)),Math.abs(c)<10&&(r.z[1]+=c*Math.min(1,t*.25))}let a=this.sw;a.lt>0&&(a.hold||(a.lt-=t),i=a.l),a.bt>0&&(a.bt-=t,s=1);let l=navigator.getGamepads?[...navigator.getGamepads()].find(o=>o&&o.connected):null;if(l&&this.enabled){let o=l.buttons.map(f=>f.pressed),h=this.padB,c=f=>o[f]&&!h[f],u=l.axes[0]||0,d=l.axes[1]||0;Math.abs(u)>.25&&(i=u),Math.abs(d)>.3&&(s=d>0?d:d*.5),c(4)&&this.on.punch(-1,o[3]?"upper":"jab"),c(5)&&this.on.punch(1,o[3]?"upper":"jab"),c(6)&&this.on.punch(-1,"hook"),c(7)&&this.on.punch(1,"hook"),c(2)&&this.on.punch(-1,"upper"),c(3)&&this.on.punch(1,"upper"),o[1]!==!!h[1]&&(this.padB=o,this.on.guard(this.guarding())),c(9)&&this.on.pause(),this.padB=o}if(this.bt)for(let o of this.bt.keys())o.dataset.l&&(i=+o.dataset.l),o.dataset.b&&(s=+o.dataset.b);return{lean:i,back:s}}};var Gn=[{name:4,pr:2,msaa:4,shadow:2048,hair:1,tex:2048,mesh:"hi",bloom:5,sub:8,R:.085},{name:3,pr:1.75,msaa:4,shadow:1536,hair:.7,tex:2048,mesh:"hi",bloom:5,sub:8,R:.078},{name:2,pr:1.4,msaa:2,shadow:1024,hair:.42,tex:1024,mesh:"hi",bloom:4,sub:6,R:.068},{name:1,pr:1.1,msaa:0,shadow:768,hair:.24,tex:1024,mesh:"lo",bloom:3,sub:5,R:.058},{name:0,pr:.85,msaa:0,shadow:512,hair:.13,tex:1024,mesh:"lo",bloom:3,sub:4,R:.05}],il=[2.3,1.55,1,.42,.24],nl=class{constructor(t,e){this.apply=t,this.i=2,this.scale=1,this.fixed=e??null,this.s=[],this.good=0,this.wait=0,this.log=[]}guess(t){let e=t.getExtension("WEBGL_debug_renderer_info"),i=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));this.gpu=i;let s=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),r=navigator.deviceMemory||4,a=2;return/RTX|Radeon RX|Arc|M[1-9]( |$)|Apple M/i.test(i)?a=0:/GTX|Radeon Pro|Iris Xe|Adreno \(TM\) (7[3-9]|8)|Apple GPU|Immortalis|Xclipse/i.test(i)?a=s?2:1:/Intel|UHD|HD Graphics|Adreno \(TM\) [3-5]|Mali-[TG][3-6]|PowerVR|SwiftShader|llvmpipe|Basic Render/i.test(i)&&(a=/SwiftShader|llvmpipe|Basic Render|HD Graphics [2-5]/i.test(i)?4:3),r<=3&&(a=Math.max(a,3)),this.mob=s,this.i=this.fixed??a}settle(t){if(this.fixed!=null)return this.i;let e=t/il[this.i],i=this.mob?9.5:12,s=0;for(;s<4&&e*il[s]>i;)s++;return this.mob&&(s=Math.max(s,1)),this.i=s,s===4&&e*il[4]>i&&(this.scale=Math.max(.6,Math.sqrt(i/(e*il[4])))),this.measured=t,s}watch(t){this.gl=t,this.f=[],this.owe=[]}pre(){let t=this.gl,e=this.f;for(;e.length&&t.getSyncParameter(e[0],t.SYNC_STATUS)===t.SIGNALED;)t.deleteSync(e.shift()),this.done=(this.done||0)+1;this.owe.push(e.length),this.owe.length>45&&this.owe.shift()}post(){if(this.f.length<12){let t=this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);t&&this.f.push(t)}}get late(){return this.owe.length?this.owe.reduce((t,e)=>t+e)/this.owe.length:0}set(t){this.fixed=t,t!=null&&(this.i=t,this.scale=1),this.apply(Gn[this.i],this.scale)}clock(t){if(t>250||document.hidden)return;let e=this.c??=[];if(e.push(t),e.length<40)return;let i=e.sort((s,r)=>s-r)[20];this.c=[],this.hz=Math.min(this.hz??99,i)}tick(t,e){if(t>250||document.hidden||(this.s.push(t),this.s.length<45))return;let i=this.s.sort((o,h)=>o-h),s=i[22],r=i[38];this.s=[],this.now=s,this.wait--,this.hz??=16.7,this.hz=Math.min(this.hz,s);let a=Math.max(17.2,this.hz*1.08);if(this.fixed!=null&&this.scale<=.7)return;let l=this.late;if(s>a*1.13||r>a*1.7||l>3.2)this.bad=(this.bad||0)+1,this.good=0,this.bad>=2&&this.wait<=0&&(this.bad=0,this.wait=2,this.tried===this.i&&this.fixed==null?(this.cap=this.i,this.tried=-1,this.i++,this.scale=1):this.scale>.72?this.scale=Math.max(.7,this.scale*(s>a*1.6?.78:.88)):this.fixed==null&&this.i<4&&!e?(this.cap=this.i,this.i++,this.scale=1,this.wait=3,this.fell=(this.fell||0)+1):this.scale>.5&&(this.scale=Math.max(.5,this.scale*.9)),this.log.push([this.i,+this.scale.toFixed(2),+s.toFixed(1)]),this.apply(Gn[this.i],this.scale,!0));else{if(this.bad=0,s>=a*1.05||l>2.2||this.wait>0)return;if(this.good++,this.scale<1){this.good>=4+4*(this.fell||0)&&(this.good=0,this.scale=Math.min(1,this.scale*1.12),this.wait=1,this.apply(Gn[this.i],this.scale,!0));return}let o=this.i-1;if(e||this.fixed!=null||o<(this.mob?1:0)||o<=(this.cap??-1)||this.good<3)return;this.i=o,this.good=0,this.wait=1,this.tried=o,this.log.push(["up",o]),this.apply(Gn[o],1)}}};function sl(n){return()=>(n=n*16807%2147483647,n/10737418235e-1-1)}var qt=class{constructor(t,e=1){this.n=Math.ceil(t*32e3),this.d=new Float32Array(this.n),this.r=sl(e*7919+13)}tone(t,e,i,s,r,a,l=0){let o=0;for(let h=Math.floor(t*32e3);h<this.n;h++){let c=h/32e3-t,u=i+(e-i)*Math.exp(-c*Math.abs(s));o+=2*Math.PI*u/32e3;let d=Math.exp(-c/r)*Math.min(1,c*900);if(d<1e-4&&c>.02)break;let f=Math.sin(o);this.d[h]+=a*d*(l?Math.tanh(f*l)/Math.tanh(l):f)}return this}noise(t,e,i,s,r,a,l,o=12,h=1){let c=0,u=0;for(let d=Math.floor(t*32e3);d<this.n;d++){let f=d/32e3-t,m=i+(e-i)*Math.exp(-f*Math.abs(o)),_=Math.min(1.2,2*Math.sin(Math.PI*Math.min(m,32e3/5)/32e3)),g=this.r();c+=_*u;let v=g-c-u/s;u+=_*v;let T=f<r?f/r:Math.exp(-(f-r)/a);if(T<1e-4&&f>r)break;this.d[d]+=l*T*(h===1?u:h===0?c:v)}return this}grains(t,e,i,s,r,a,l){for(let o=0;o<i;o++){let h=t+(this.r()*.5+.5)**1.6*e,c=s*Math.pow(r/s,this.r()*.5+.5);this.tone(h,c*1.25,c,60,a*(.4+Math.abs(this.r())),l*Math.abs(this.r()))}return this}flap(t,e,i,s,r){let a=0;for(let l=0;l<this.n;l++){let o=l/32e3-t;if(o<0)continue;a+=2*Math.PI*(i+(e-i)*Math.exp(-o*9))/32e3;let h=r*Math.exp(-o/s);this.d[l]*=1-h+h*2*Math.max(0,Math.cos(a))**1.6}return this}crush(t){for(let e=0;e<this.n;e++)this.d[e]=Math.tanh(this.d[e]*t)/Math.tanh(t);return this}fade(t){let e=Math.floor(t*32e3);for(let i=0;i<e;i++)this.d[this.n-1-i]*=i/e;return this}norm(t){let e=0;for(let i of this.d)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<this.n;i++)this.d[i]*=t/e;return this}loop(t){let e=Math.floor(t*32e3);for(let i=0;i<e;i++){let s=i/e,r=this.n-e+i;this.d[i]=this.d[i]*Math.sqrt(s)+this.d[r]*Math.sqrt(1-s)}return this.d=this.d.slice(0,this.n-e),this.n=this.d.length,this}},Nd={jab:n=>new qt(.34,10+n).tone(0,170+14*n,62,46,.055,.9,1.2).noise(0,900+160*n,420,1.1,.001,.022,.85,40).noise(.001,3400+500*n,2600,.8,8e-4,.012,.55).crush(1.7).fade(.05).norm(.8),hook:n=>new qt(.55,20+n).tone(0,150+10*n,44,30,.1,1.1,1.6).noise(0,620,260,1,.001,.042,1,30).noise(.002,2500+300*n,1500,.8,.001,.024,.7).noise(.03,1700,900,1.2,.004,.03,.28).crush(2.1).fade(.08).norm(.92),upper:n=>new qt(.7,30+n).tone(0,140,38,24,.14,1.2,1.8).noise(0,700,220,.9,.001,.05,1,26).noise(.004,3100,1900,1,.001,.016,.6).tone(.012,1250+90*n,1130,30,.01,.35).tone(.016,2100,1980,30,.007,.22).crush(2.2).fade(.1).norm(.95),smack:n=>{let t=new qt(.16,200+n),e=1250+170*n;return t.noise(0,5200,3e3,.7,3e-4,.0016,.9,300,2).noise(2e-4,e*1.5,e,.95,5e-4,.0085,1.15,160),[[.0032,.62],[.0071+.0011*n,.42],[.0125+.0016*n,.24],[.019,.12]].forEach(([i,s])=>t.noise(i,e*1.25,e*.8,1.1,5e-4,.006,s,140)),t.tone(0,390+26*n,190,95,.013,.55).crush(1.9).fade(.04).norm(.8)},flesh:n=>new qt(.42,210+n).tone(0,148+9*n,57,40,.062,1.1,1.5).noise(0,430,170,.8,8e-4,.05,1.25,26,0).noise(.001,820,380,1,.001,.03,.55,34).flap(.018,46-3*n,24,.1,.75).crush(1.7).fade(.08).norm(.88),jowl:n=>{let t=new qt(.34,220+n),e=0,i=1,s=.023+.002*n;for(let r=0;r<7;r++)t.noise(e,900-60*r,430,1.3,.0012,.0075,i,60).noise(e+.001,2300,1500,1.2,8e-4,.0035,i*.35,60).tone(e,170,105,50,.01,i*.45),e+=s,s*=1.13,i*=.66;return t.fade(.05).norm(.46)},bone:n=>new qt(.14,230+n).tone(0,640+50*n,585+45*n,60,.012,1).tone(0,1180+70*n,1120,60,.0075,.6).tone(4e-4,1910,1850,60,.0045,.4).noise(0,3e3,2e3,1,3e-4,.0025,.7,200).tone(0,210,130,60,.022,.6).crush(1.4).fade(.03).norm(.58),gristle:n=>{let t=new qt(.26,240+n);for(let e=0;e<17;e++){let i=.001+.085*Math.abs(t.r())**1.7,s=700+2300*Math.abs(t.r());t.tone(i,s*1.1,s,90,.0022+.003*Math.abs(t.r()),.5+.5*Math.abs(t.r())).noise(i,s*1.3,s,2.2,3e-4,.003,.5,90)}return t.noise(0,520,260,1,.001,.03,.8,30).crush(1.6).fade(.05).norm(.55)},teeth:n=>{let t=new qt(.1,250+n);return[[0,1],[.0058+.001*n,.55],[.0135,.22]].forEach(([e,i])=>t.tone(e,2500+160*n,2440+160*n,90,.0036,i).tone(e,3900,3820,90,.0022,i*.6).tone(e,1350,1300,90,.005,i*.5)),t.fade(.02).norm(.36)},squelch:n=>{let t=new qt(.24,260+n);t.noise(.002,2100,480,2.4,.006,.034,1,24).noise(.03,1300,420,3,.008,.03,.7,20);let e=0,i=1;for(let s=0;s<t.n;s++)s%70===0&&(i=.25+.75*Math.abs(t.r())),e+=(i-e)*.05,t.d[s]*=e;return t.fade(.05).norm(.46)},spit:n=>{let t=new qt(.95,270+n).noise(.004,5200,3400,.7,.008,.055,.55,16,2);for(let e=0;e<15;e++){let i=.22+.62*Math.abs(t.r()),s=.16+.5*Math.abs(t.r());t.noise(i,1900+1500*Math.abs(t.r()),1e3,1.6,5e-4,.0045,s,60).tone(i,420+300*Math.abs(t.r()),260,60,.006,s*.4)}return t.fade(.1).norm(.3)},skull:()=>new qt(.7,280).tone(0,86,36,17,.17,1.3,1.7).noise(0,210,90,.8,.001,.09,1,14,0).tone(.002,330,240,30,.02,.35).flap(.03,34,18,.16,.5).crush(1.8).fade(.15).norm(.95),crack:()=>new qt(.3,41).tone(0,1900,1500,50,.006,.8).tone(.011,2700,2300,50,.005,.7).tone(.026,1500,1200,50,.008,.6).noise(0,3800,2600,1.4,6e-4,.014,.8).crush(2).norm(.55),block:n=>new qt(.3,50+n).tone(0,120,70,40,.045,.9,1).noise(0,420,240,.9,.002,.035,.9,30).noise(0,1300,800,.7,.002,.014,.25).crush(1.4).norm(.62),whoosh:n=>new qt(.36,60+n).noise(0,420,1500+200*n,1.6,.1,.06,.9,-4).norm(.34).fade(.06),whooshBig:()=>new qt(.6,66).noise(0,220,900,1.3,.2,.1,1,-2).noise(.06,700,1900,2,.14,.06,.35,-3).norm(.5).fade(.08),step:n=>new qt(.4,70+n).tone(0,105+12*n,58,30,.06,.9,1).noise(0,520,260,1.2,.003,.05,.55,20).tone(.02,330+40*n,290,8,.05,.1).norm(.5),creak:n=>{let t=new qt(.9,80+n),e=0;for(let i=0;i<t.n;i++){let s=i/32e3,r=62+26*Math.sin(s*5+n)+18*s;e+=r/32e3;let a=e%1;t.d[i]=Math.exp(-a*9)*Math.sin(2*Math.PI*(420+60*n)*a/r*1)*Math.sin(Math.PI*Math.min(1,s/.85))*(.5+.5*Math.sin(s*23))}return t.norm(.26).fade(.1)},heart:()=>new qt(.8,90).tone(0,78,42,22,.07,1,1).tone(.22,66,38,22,.06,.7,1).norm(.75),ring:()=>{let n=new qt(5,91);for(let t=0;t<n.n;t++){let e=t/32e3;n.d[t]=Math.exp(-e/1.6)*Math.min(1,e*30)*(.6*Math.sin(2*Math.PI*6120*e)+.3*Math.sin(2*Math.PI*6190*e)+.18*Math.sin(2*Math.PI*4075*e))}return n.norm(.16)},breathIn:()=>new qt(.8,92).noise(0,900,1700,1.4,.42,.1,1,-1).norm(.15).fade(.1),breathOut:()=>new qt(1,93).noise(0,1100,500,1.1,.12,.26,1,2).norm(.19).fade(.2),grunt:n=>{let t=new qt(.34,95+n),e=0,i=[[540-40*n,.06],[1050+60*n,.05],[2400,.03]],s=i.map(()=>[0,0]);for(let r=0;r<t.n;r++){let a=r/32e3,l=(118-9*n)*(1+.18*Math.exp(-a*14)-.25*a);e+=l/32e3;let o=e%1,h=(o<.6?Math.sin(Math.PI*o/.6)**2:0)-.3+t.r()*.22,c=Math.min(1,a*60)*Math.exp(-a/.085),u=0;i.forEach(([d,f],m)=>{let _=2*Math.sin(Math.PI*d/32e3),g=s[m];g[0]+=_*g[1];let v=h-g[0]-g[1]*f*2.4;g[1]+=_*v,u+=g[1]*[1,.6,.25][m]}),t.d[r]=u*c}return t.crush(1.2).norm(.4)},gasp:()=>new qt(1.3,99).noise(0,700,2300,1.5,.55,.1,1,-1.6).noise(.05,1800,3200,2,.5,.08,.4,-1).norm(.42).fade(.2),splash:()=>new qt(1.9,100).noise(0,2600,700,.7,.012,.16,1,7).noise(.03,5200,2600,.8,.02,.28,.5,4,2).grains(.03,1.7,420,420,2600,.012,.32).noise(0,240,120,1,.01,.11,.9,9,0).crush(1.4).fade(.3).norm(.92),drip:n=>new qt(.3,110+n).tone(0,900+260*n,1500+300*n,40,.03,1).norm(.22),blood:()=>new qt(.35,114).grains(0,.26,46,380,1700,.008,.6).norm(.26),drag:()=>new qt(3,115).noise(0,300,240,.8,.5,1.2,1,1,0).grains(.1,2.6,160,180,700,.02,.18).norm(.34).fade(.6),hatch:()=>new qt(1.6,116).tone(0,92,48,14,.34,1.1,2).noise(0,500,160,.8,.002,.16,1,10).tone(.01,311,308,3,.5,.16).tone(.01,467,463,3,.36,.1).crush(1.8).norm(.95).fade(.3),click:()=>new qt(.06,117).tone(0,1800,1200,60,.008,1).norm(.2),lamp:()=>new qt(.7,118).noise(0,2200,1200,2,.001,.02,.8).tone(.01,100,100,1,.3,.5,3).tone(.01,1204,1200,1,.12,.06).norm(.6).fade(.2),boom:()=>new qt(3.4,119).tone(0,74,30,5,1,1.2,1.6).noise(0,260,80,.8,.004,.5,.8,5,0).norm(.95).fade(.8),riser:()=>new qt(2.6,120).noise(0,180,1700,2.2,2.3,.06,1,-1.05).tone(0,48,110,-.35,3,.25).norm(.5).fade(.05),hum:()=>{let n=new qt(4.5,130);for(let t=0;t<n.n;t++){let e=t/32e3;n.d[t]=.35*Math.sin(2*Math.PI*60*e)+.22*Math.sin(2*Math.PI*120*e+.4)+.07*Math.sin(2*Math.PI*180*e)}return n.noise(0,160,160,.7,.01,99,.4,0,0).loop(.5).norm(.13)},room:()=>{let n=new qt(9,131),t=[.8,.55,.35];return[[210,.8],[430,1.2],[90,.7]].forEach(([e,i],s)=>{let r=new qt(9,132+s).noise(0,e,e,i,.01,999,1,0,0);for(let a=0;a<n.n;a++){let l=a/32e3;n.d[a]+=r.d[a]*t[s]*(.6+.4*Math.sin(l*(.5+s*.37)+s))}}),n.loop(1).norm(.22)},murmur:()=>{let n=new qt(8,140);for(let t=0;t<14;t++){let e=sl(900+t*37),i=0,s=0,r=0,a=500,l=500,o=0,h=0,c=88+60*Math.abs(e());for(let u=0;u<n.n;u++){u%3200===0&&(r=e()>-.25?.4+.6*Math.abs(e()):0,l=350+550*Math.abs(e())),s+=(r-s)*.0012,a+=(l-a)*8e-4,i+=c*(1+.08*Math.sin(u/32e3*5+t))/32e3;let d=i%1,f=(d<.5?Math.sin(Math.PI*d*2):0)-.3,m=2*Math.sin(Math.PI*a/32e3);o+=m*h,h+=m*(f-o-h*.22),n.d[u]+=h*s*.1}}return n.loop(1).norm(.24)},roar:()=>{let n=new qt(2.6,150);for(let t=0;t<12;t++){let e=sl(500+t*91),i=0,s=0,r=0,a=130+110*Math.abs(e()),l=.12*Math.abs(e());for(let o=0;o<n.n;o++){let h=o/32e3-l;if(h<0)continue;let c=Math.min(1,h*6)*Math.exp(-Math.max(0,h-.5)/.55);i+=a*(1+.25*Math.min(1,h*4))/32e3;let u=i%1,d=(u<.5?Math.sin(Math.PI*u*2):0)-.3+e()*.35,f=2*Math.sin(Math.PI*(620+40*t)/32e3);s+=f*r,r+=f*(d-s-r*.3),n.d[o]+=r*c*.1}}return n.norm(.42).fade(.4)},drone:()=>{let n=new qt(17,160),t=[36.7,55,73.4,77.8];for(let e=0;e<n.n;e++){let i=e/32e3,s=0;t.forEach((r,a)=>{let l=.5+.5*Math.sin(2*Math.PI*i/16*(a+1)+a*1.7),o=2*Math.PI*Math.round(r*16)/16*i;s+=l*(.6*Math.sin(o)+.25*Math.sin(2*o+Math.sin(i*.7))+.12*Math.sin(3*o))*[1,.6,.34,.16][a]}),n.d[e]=s}return n.loop(1).crush(1.2).norm(.42)},pulse:()=>{let n=new qt(16,170),t=60/90;for(let e=0;e<24;e++){let i=e*t;n.tone(i,96,46,26,.12,e%4===0?1:.55,1.6),e%2&&n.noise(i,380,190,1.4,.003,.05,.32,14),n.noise(i+t/2,5200,4200,1.2,.001,.018,.07),e%8===6&&n.tone(i,146.8,138.6,1,.5,.14,2),e%8===7&&n.tone(i,138.6,130.8,1,.4,.12,2)}return n.norm(.62)}},Dd={jab:3,hook:3,upper:2,block:2,whoosh:3,step:3,creak:2,grunt:3,drip:3,smack:5,flesh:4,jowl:3,bone:3,gristle:3,teeth:3,squelch:3,spit:2},rl=class{constructor(){this.B={},this.vol=1,this.mus=1,this.loops={},this.last={}}async init(){if(this.c)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.out=e.createGain(),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.Q.value=.4;let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=5,i.attack.value=.002,i.release.value=.16,this.lp.connect(i),i.connect(this.out),this.out.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.lp),this.music=e.createGain(),this.music.connect(this.lp);let s=Math.floor(e.sampleRate*1.9),r=e.createBuffer(2,s,e.sampleRate);for(let l=0;l<2;l++){let o=r.getChannelData(l),h=sl(77+l),c=0;for(let u=0;u<s;u++){let d=u/s;c+=(h()-c)*(.55-.4*d),o[u]=c*Math.pow(1-d,3.2)*(u<900?u/900:1)}}this.rev=e.createConvolver(),this.rev.buffer=r;let a=e.createGain();a.gain.value=.55,this.rev.connect(a),a.connect(this.lp),this.level()}level(){this.c&&(this.fx.gain.value=this.vol,this.music.gain.value=this.mus,this.out.gain.value=1)}async build(t){let e=Object.keys(Nd).flatMap(s=>Array.from({length:Dd[s]||1},(r,a)=>[s,a])),i=performance.now();this.raw={};for(let[s,[r,a]]of e.entries())(this.raw[r]??=[]).push(Nd[r](a).d),performance.now()-i>14&&(t?.(s/e.length),await new Promise(l=>setTimeout(l,0)),i=performance.now());t?.(1)}buf(t,e){let i=t+e;if(!this.B[i]){let s=this.raw?.[t]?.[e];if(!s)return null;let r=this.c.createBuffer(1,s.length,32e3);r.copyToChannel(s,0),this.B[i]=r}return this.B[i]}play(t,{g:e=1,pan:i=0,rate:s=1,wet:r=.16,delay:a=0}={}){let l=this.c;if(!l||l.state!=="running")return;let o=Dd[t]||1,h=Math.floor(Math.random()*o);o>1&&h===this.last[t]&&(h=(h+1)%o),this.last[t]=h;let c=this.buf(t,h);if(!c)return;let u=l.createBufferSource();u.buffer=c,u.playbackRate.value=s;let d=l.createGain();d.gain.value=e,u.connect(d);let f=d;if(i&&l.createStereoPanner){let m=l.createStereoPanner();m.pan.value=i,d.connect(m),f=m}if(f.connect(this.fx),r){let m=l.createGain();m.gain.value=r*this.vol,f.connect(m),m.connect(this.rev)}return u.start(l.currentTime+a),u}hit(t,e,i,{pan:s=0,hurt:r=0,me:a=!1,slow:l=1,g:o=.72,wet:h=.14}={}){let c=e.replace(/[LR]$/,""),u=t==="jab",d=()=>.95+Math.random()*.11,f=u?.62:1,m=h+.12*i,_=(T,S,x=0,w=m)=>({g:o*T,rate:S*d()*l,delay:x/l,pan:s,wet:w}),g={cheek:1.12,lip:.92,jaw:.74,eye:.66,nose:.58}[c]??.8;this.play("smack",_(g*(.52+.55*i)*(a?.8:1),u?1.16:t==="hook"?.94:.86)),this.play("flesh",_((.42+.72*i)*f,u?1.26:t==="hook"?1.02:.88,8e-4)),u||this.play(t==="smash"?"upper":t==="cross"?"hook":t,_(.34+.34*i,1.04-.16*i)),c==="eye"?this.play("bone",_(.45+.55*i,1)):c==="cheek"&&i>.5?this.play("bone",_(.4*i,.86)):c==="nose"&&this.play("gristle",_(.3+.75*i,1.02-.1*i,.002)),(c==="jaw"||c==="lip"||t==="upper")&&i>.3&&this.play("teeth",_(.45+.65*i,1,.009,.05)),(c==="cheek"||c==="jaw")&&i>.32&&this.play("jowl",_(.3+.75*i,1.08-.18*i,.026));let v=Math.min(1,r*1.3);v>.15&&this.play("squelch",_((.25+.75*v)*(.45+.55*i),1.05,.004)),i>.45&&this.play("spit",_((.3+.6*v)*i,1,.012)),a&&this.play("skull",{g:o*(.45+.75*i),rate:.94+Math.random()*.1,wet:0})}loop(t,e,i,s=.6){let r=this.c;if(!r)return;let a=this.loops[t];if(!a){if(!e)return;let l=this.buf(t,0);if(!l)return;let o=r.createBufferSource();o.buffer=l,o.loop=!0;let h=r.createGain();h.gain.value=0,o.connect(h),h.connect(i?this.music:this.fx),o.start(),a=this.loops[t]={a:h}}a.g!==e&&(a.g=e,a.a.gain.setTargetAtTime(e,r.currentTime,s))}muffle(t,e=.08){this.c&&this.lp.frequency.setTargetAtTime(18e3*Math.pow(.018,t),this.c.currentTime,e)}wake(){this.c&&this.c.state!=="running"&&this.c.resume().catch(()=>{})}sleep(){this.c?.suspend().catch(()=>{})}};var Fd=n=>Z(...n.eyeC[0]),al=class{constructor(t){this.G=t,this.rt=new Se(384,384,{samples:4,type:Ze,format:ke,depthBuffer:!0,minFilter:Ie,magFilter:Ie}),this.rcam=new Xe(52,1,.02,20);for(let e of t.head.eyes)e.material.uniforms.tRefl.value=this.rt.texture}clean(){let t=this.G.S.fx;for(let e of["ab","dbl","blur","side","zoom","lid","hurt","blood","swL","swR","desat","white","black","wet","wob","letter","warm","soft","eyL","eyR"])t[e].value=0;t.vig.value=1,t.expo.value=1.5,t.bloom.value=.55,this.G.S.U.uFlashCol.value.set(0,0,0),this.G.view.cam.shake=0,this.G.S.pen.visible=!1,this.G.S.lampM.visible=!1,this.G.S.floor.visible=!1,this.G.S.drops.down(0,-1,0)}refl(t){for(let e of this.G.head.eyes)e.material.uniforms.uReflK.value=t}async say(t,e,i){let s=this.G;s.ui.sub(xt(t,i)),await s.run(e,(r,a,l)=>this.idle?.(r,a,l)),s.ui.sub("")}async black(t){let e=this.G;await e.run(t,()=>{e.S.fx.black.value=1})}async opening(t){let e=this.G,{S:i,view:s,head:r,au:a,ui:l}=e,o=i.fx;this.clean(),o.black.value=1,i.arenaOn(!0),await e.setFace("me"),s.use("me"),s.clearMe(),s.still(),s.hideFists(),e.tis.jaw(0,0),a.loop("hum",.12),a.loop("room",.4),a.loop("murmur",0),a.loop("drone",0,1),a.loop("pulse",0,1),r.u.uSweat.value=.16,l.sub(""),l.big(""),a.play("hatch",{g:.8,wet:.5}),a.play("lamp",{g:.9,delay:.25});let h=Fd(r);s.placeHead(0,s.pose),r.lidL=r.lidR=1,i.lampK(1);let c=h.clone(),u=s.hisF[1],d=0,f=t?3:0,m=t?1.7:0;this.refl(0),await e.run(6.9-m,(x,w,M)=>{o.black.value=1-Q(0,.5,x),x+=m,w=x/6.9,f<3&&x>[.25,2,3.6][f]&&(l.sub(xt(["p1","p2","p3"][f])),f&&a.play("step",{g:.8,wet:.6}),f++),x>5.7&&l.sub(""),d-=M,d<0&&(d=Lt(1.05,.62,w),a.play("heart",{g:.5+.5*w,wet:0}));let p=x<1?1-.55*Q(.35,.6,x)+.5*Q(.62,.85,x):1-Q(1,1.5,x)+.85*Math.max(0,1-Math.abs(x-2.25)/.12),y={lid:Wt(p),wide:.8*Q(2.6,3.6,x),fear:.7*Q(2.4,3.4,x),pupil:Lt(.0036,.0018,Q(1.1,2.2,x))+.0012*Q(3.4,5.6,x),k:5};r.w.wide=y.wide,this.blink0();let C=Q(1.5,6.6,x),b=1/Lt(1/1.7,1/.26,C**1.35);u.set(Z(Lt(.22,.012,C),Lt(-.14,.004,C),b).add(h),Z(-.12,.02,-1),Z(-.5,1,0)),u.mesh.visible=!0,r.group.visible=!1,this.rcam.position.copy(h),this.rcam.lookAt(h.x,h.y,h.z+1),i.snap(this.rcam,this.rt),r.group.visible=!0,u.mesh.visible=!1,this.refl(.85*Q(1.5,2.6,x));let R=Lt(.27,.075,Q(.2,5.2,x)),I=Lt(26,9,Q(.4,5,x))*Lt(1,.035,Vn(Q(5.6,6.9,x))),L=h.clone().add(Z(Lt(.05,0,Q(0,4.6,x)),Lt(.012,0,w),R));s.shotCam(L,Z(Lt(h.x-.02,h.x,Q(.4,3,x)),h.y,h.z),I,.03*Math.sin(x)),i.cam.fov=I,o.vig.value=.8,o.black.value=Math.max(o.black.value,Q(6.5,6.85,x)),s.puppet(M,{},y,[0+.1*Math.sin(x*1.3)*(1-Q(3,4,x)),0])}),this.refl(0),l.sub(""),r.group.visible=!1,a.play("riser",{g:.8,wet:.3}),a.muffle(.55,.2);let _=!1;await e.run(3.7,(x,w,M)=>{let p=x<3.25?.72*(x/3.25)**1.25:.72+.28*Vn((x-3.25)/.45);x>3.2&&!_&&(_=!0,a.play("whooshBig",{g:1.2,wet:.1}),a.muffle(0,.05)),d-=M,d<0&&(d=.8,a.play("heart",{g:1,wet:0}));let y=Z(0,.012,.7),C=Z(Lt(.34,.012,p**.8),Lt(-.2,.002,p),0),b=1/Lt(1/1.75,1/.135,x<3.25?.46*(x/3.25)**1.5:.46+.54*Vn((x-3.25)/.45));C.z=.7-b,C.x=Lt(.2,.01,Wt(1-(b-.13)/1.6)**1.6),C.y=Lt(-.12,.004,Wt(1-(b-.13)/1.6)**1.6),e.tilt(M),i.U.uFlashPos.value.set(-.1,.16,.62),i.U.uFlashCol.value.set(1,.93,.84).multiplyScalar(.035*Q(.3,2.4,x)),u.set(C,Z(.16-.1*p,.3-.1*p,1),Z(-.45+.3*p,1,0)),u.mesh.visible=!0,s.shotCam(y.add(Z(.004*Math.sin(x*9),.004*Math.sin(x*7.3),0)),Z(C.x*.35,C.y*.3,0),Lt(44,34,w)),o.black.value=1-Q(0,.7,x),o.zoom.value=.02+.14*Vn(Wt((x-2.4)/1.3)),o.wob.value=.25,o.vig.value=1.1}),i.U.uFlashCol.value.set(0,0,0),r.group.visible=!0,u.mesh.visible=!1,o.white.value=1,a.hit("hook","cheekL",1,{me:!0,slow:.74,hurt:.5,wet:.3,g:.9}),e.vib([60,30,90]),s.still(),s.pose={x:0,y:0,z:0,yaw:.1,pitch:.03,roll:.02},s.placeHead(0,s.pose),s.filmFist=s.hisF[0],s.rot.k=80;let g=Z(...r.Z.cheekL);s.hit(0,1,"hook","cheekL",1,!1),s.con.T=.07,s.con.S=()=>Z(.34,-.13,.4),s.con.w.multiplyScalar(.75);let v=0,T=0;await e.run(3,(x,w,M)=>{let p=x<1.9?.055+.05*Q(1.2,1.9,x):Lt(.1,.5,Q(1.9,3,x)),y=M*p;if(e.world(y),o.white.value=Math.max(0,1-x*7),o.zoom.value=0,o.wob.value=0,!v&&x>.35){v=1;let C=g.clone().applyMatrix4(r.head);i.drops.burst(C,Z(-.7,.3,.5),46,1.7,1,.5,.0011,1.6),i.drops.burst(Z(-.01,-.06,.12).applyMatrix4(r.head),Z(-1,.25,.55),e.set.gore?46:0,1.7,0,.42,.0012,1.6),s.wound("cheekL",.8,"hook",1,10,0)}s.puppet(y,{},{pain:.55,slack:.5,lid:.35+.4*Q(0,.5,w),k:60},[-.3,.1]),s.shotCam(Z(Lt(.002,.07,w),Lt(-.01,-.018,w),Lt(.535,.455,Q(0,3,x))),Z(Lt(-.098,-.07,w),-.01-.02*w,.02),Lt(32,29,w),-.05*w),s.cam.shake=Math.max(0,.5-x)*.9,this.quake(M),a.muffle(.6*(1-Q(1.6,3,x)),.1)}),s.hideFists(),s.filmFist=null,s.rot.k=105,a.play("ring",{g:.9,wet:0}),T=0;let S=t?.7:0;await e.run(3-S,(x,w,M)=>{x+=S;let p=M*Lt(.45,1,Q(0,1,x)),y=Math.max(0,x-1.45),C=y*y;e.world(p),s.puppet(p,{x:.03*Math.sin(x*1.9)+.1*C,y:-.012+.01*Math.sin(x*2.7)-1.25*C,z:-.3*C,yaw:-.16*Math.cos(x*1.15),pitch:.1+.1*Math.sin(x*1.7+1)-.75*y,roll:.24*Math.sin(x*1.45+.5)+.55*y},{slack:1,jaw:.35+.12*Math.sin(x*2.2),lid:Wt(.24+.13*Math.sin(x*2.9)+.6*Q(1,1.7,x)),pupil:.0036,k:7},[.16*Math.sin(x*1.1),.34]),s.shotCam(Z(.03+.05*Math.sin(x*.8),-.01-.05*Q(1.6,2.6,x),.49),Z(0,-.012-.1*Q(1.6,2.6,x),.02),34,.16*Math.sin(x*2.3)*(1-Q(1.4,2.4,x))),s.cam.shake=Math.max(s.cam.shake,x<S+.3?.5:.1),this.quake(M),o.soft.value=.5+.25*Math.sin(x*2.3),o.dbl.value=.3+.2*Math.sin(x*2.1),o.wob.value=.8,o.ab.value=.02,o.desat.value=.25,a.muffle(.55+.3*Q(1.2,2.4,x),.1),!T&&x>2.35&&(T=1,a.play("boom",{g:1.1,wet:.5}),a.play("step",{g:1.2,rate:.7,wet:.4}),e.vib([90,40,60]),s.cam.shake=1),o.black.value=Q(2.35,2.62,x)}),s.still(),this.clean(),o.black.value=1,a.play("heart",{g:1,wet:0}),a.play("heart",{g:.8,wet:0,delay:.95}),await this.black(t?.7:1.2),await this.table(0,!0)}blink0(){this.G.view.blinkT=1,this.G.view.blink=0}quake(t){this.G.view.shake(t,this.G.S.cam.quaternion)}async meet(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,h=s.fx,c=i.foe;if(this.clean(),h.black.value=1,l.sub(""),s.arenaOn(!0),await i.setFace(c.id),r.use("foe"),r.reset(c),r.still(),r.placeHead(0,r.pose),i.mark(c),a.loop("hum",.1),a.loop("room",.5),a.loop("murmur",.2),a.loop("drone",.34,1),a.loop("pulse",0,1),!e){let S=l.big(xt("n"+t));S&&(S.style.opacity=0),await i.run(1.7,(x,w)=>{h.black.value=1,S&&(S.style.opacity=Q(0,.25,w)*(1-Q(.8,1,w)))}),l.big("")}s.lampK(0),a.play("lamp",{g:1,wet:.5});let u=i.newFight();u.hold=9;let d=0,f=0,m=0,_=Z(.06,-1,.92),g=e?2.75:.3,v=new Le;e&&(s.lampK(1),a.muffle(.5,.02),a.play("gasp",{g:.8,wet:.2}));let T=c.id==="d"&&e&&!i.save.downs;if(r.low=T?1:0,r.look=[0,0],await i.run(T?4.7:e?7:4.6,(S,x,w)=>{i.world(w),i.tilt(w),e||s.lampK(S<.1?S*8:S<.22?.15:S<.3?.8:S<.42?.3:Q(.42,.6,S)),h.black.value=1-Q(0,e?.35:.1,S),h.lid.value=e?Wt(1-.55*Q(.1,.5,S)+.4*Q(.55,.8,S)-.95*Q(.9,1.4,S)+.8*Math.max(0,1-Math.abs(S-2.25)/.14)):0;let M=e?1-Q(1.2,4.6,S):0,p=1-Q(.4,1.6,S);!f&&S>g*.7&&(f=1,a.play("creak",{g:1,wet:.5})),u.step(w*.001),u.ev.length=0,r.frame(w,w,u);let y=s.cam;if(e){let C=.34*Q(1.35,2.15,S)+.66*Q(2.5,3.9,S),b=1-C;m<2&&S>(m?2.6:1.45)&&(m++,a.play("step",{g:.9,rate:.8,wet:.3}),m===2&&a.muffle(0,1.2));let R=y.position.clone();y.position.lerpVectors(_,R,C),y.position.x+=.05*Math.sin(S*2.1)*b,y.position.y+=.014*Math.sin(S*2.6)*b,y.quaternion.multiply(v.setFromEuler(new Ae(1.5*(1-Q(.05,1,C))+.05*Math.sin(S*1.7)*b,.06*Math.sin(S*1.3)*b,.3*b+.1*Math.sin(S*2.2)*b,"YXZ"))),y.fov=r.fovFor(Lt(56,r.cam.fov,C));{let I=s.U.uKeyPos.value,L=s.U.uKeyDir.value,N=1-Q(.3,.92,C);I.lerp(Z(.16+.06*Math.sin(S*1.1),1.32,.86+.04*Math.cos(S*.9)),N),L.lerp(Z(-.05,-1,-.12),N).normalize(),s.lampM.visible=C<.9,s.lampM.position.copy(I),s.lampM.quaternion.setFromUnitVectors(Z(0,-1,0),L)}s.cone.visible=C>.6,s.dust.visible=C>.9,s.haze.value=.15+.85*Q(.8,1,C),h.wet.value=.34*(1-Q(.5,2.6,S))}else s.cam.quaternion.multiply(new Le().setFromEuler(new Ae(-.2*p,0,.04*p)));h.dbl.value=M*.9,h.wob.value=M*.8,h.soft.value=M*(.8+.15*Math.sin(S*4));for(let C=0;C<2;C++)r.myF[C].mesh.visible=S>g+1;!T&&!d&&S>g+1.75&&(d=1,l.sub(xt(c.id))),d&&(o.w.jaw=Math.max(o.w.jaw,.28*Math.abs(Math.sin(S*11))*(1-Q(g+2.6,g+3,S))))}),h.wet.value=0,h.dbl.value=h.wob.value=0,a.muffle(0,.2),s.lampM.visible=!1,s.cone.visible=!0,s.dust.visible=!0,s.haze.value=1,T){i.lineTap=!0;for(let[S,x,w,M,p]of[["d1",3.6,2.3,[-.16,-.1],[.04,0]],["d2",5.6,4.3,[.2,.1],[-.1,-.26]],["d3",4.6,3.4,[0,-.12],[0,.02]]]){l.sub(xt(S));let y=S==="d3",C=0;await i.run(x,(b,R,I)=>{i.world(I),i.tilt(I);let L=Q(.55,.95,R);r.look=[Lt(M[0],p[0],L),Lt(M[1],p[1],L)],y&&(r.low=1-Q(3.1,4.2,b),!C&&b>3.3&&(C=1,a.play("step",{g:.8,wet:.4}),a.play("creak",{g:.5,wet:.4}))),u.step(I*.001),u.ev.length=0,r.frame(I,I,u);for(let z=0;z<2;z++)r.myF[z].mesh.visible=!0;let N=b<w?Math.abs(Math.sin(b*9.5))*(.35+.65*Math.abs(Math.sin(b*2.3+x))):0;o.w.jaw=Math.max(o.w.jaw,.26*N),h.black.value=0})}i.lineTap=!1,r.low=0}return l.sub(""),s.lampK(1),h.lid.value=0,h.black.value=0,h.soft.value=0,u}async win(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,h=s.fx,c=i.save.foe,u=s.cam.position.clone(),d=e.hand||1,f=(e.kind==="upper"?.42:.34)*d;l.tog("hud",0),a.loop("pulse",0,1),a.muffle(.4,.05);let m=0,_=0,g=0;r.con&&(r.con.T*=.9);let v=r.myF[d>0?1:0];r.filmFist=v;let T={...r.pose},S=-d,x=r.hisF.map(w=>({p:w.pos.clone(),v:Z(0,0,0)}));if(await i.run(4.7,(w,M,p)=>{let y=w<1.5?.075:Lt(.12,.85,Q(1.5,2.4,w)),C=p*y;i.world(C),_+=C;let b=Math.max(0,_-.24);!m&&b>.02&&(m=1,a.play("creak",{g:1,wet:.5}),a.play("roar",{g:1,wet:.4}),s.crowd.material.uniforms.uExc.value=1.6,x.forEach((D,q)=>{D.v.set((q?-1:1)*.35+S*.3,1,-.55)})),!g&&b>1&&(g=1,a.play("boom",{g:.9,wet:.8}),i.vib(60));let R={slack:Q(.02,.2,_),pain:1-Q(.1,.3,_),lid:.55+.35*Q(.1,.4,_),jaw:.3,k:24};r.puppet(C,{x:T.x+S*(.16*b+.2*b*b),y:T.y+.03*b-1.55*b*b,z:T.z-1.05*b-.75*b*b,yaw:T.yaw+S*.35*b,pitch:T.pitch-1.05*b-.5*b*b,roll:T.roll-S*.45*b},R,[0,.35]),x.forEach((D,q)=>{let O=r.hisF[q];if(m){D.v.y-=3.4*C,D.p.addScaledVector(D.v,C);let Y=q?-1:1,it=Z(Y*.185,-.235,-.045).applyMatrix4(o.body),at=qs(it,D.p);O.set(at,yn(it,at,nn.rest(Y)),Z(Y*.6,.5,.5))}O.mesh.visible=!0});let I=Q(0,1,w)*(1-Q(1.7,2.7,w)),L=Lt(0,f,I),N=Lt(u.z,.5,I),z=Z(Math.sin(L)*N+u.x*(1-I),.012+(u.y-.012)*(1-I),Math.cos(L)*N),U=Z(0,-.02,.02).applyMatrix4(o.head);r.shotCam(z,Z(0,-.02,.02).lerp(U,.25+.45*Q(0,.5,b)),Lt(46,36,I),.06*I*d);for(let D=0;D<2;D++)if(r.myF[D]!==v||!r.filmFist){let q=D?1:-1,O=Z(q*.2,-.115-.05*Q(2.2,3.4,w),-.4).applyQuaternion(s.cam.quaternion).add(s.cam.position),Y=r.shoulder(q,0);r.myF[D].set(O,yn(Y,qs(Y,O),nn.rest(q)),Z(q*.55,.62,.55)),r.myF[D].mesh.visible=w>1.6}this.quake(p),h.white.value=Math.max(0,h.white.value-p*6),h.desat.value=.2;for(let D of["dbl","wob","zoom","soft","eyL","eyR","blur"])h[D].value*=.9;h.black.value=Q(3.9,4.65,w),a.muffle(.4*(1-Q(1.4,2.4,w)),.1)}),r.hideFists(),r.filmFist=null,s.crowd.material.uniforms.uExc.value=0,a.loop("murmur",.1),h.black.value=1,c<4){let w=l.big(xt("w"+c),!0);w&&(w.style.opacity=0),await i.run(3.2,(M,p)=>{h.black.value=1,w&&(w.style.opacity=Q(0,.2,p)*(1-Q(.85,1,p)))}),l.big("")}}async lose(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,h=s.fx,c=++i.save.downs,u=s.U;i.store(),l.tog("hud",0),l.cue(""),a.loop("pulse",0,1);let d=-(e.hand||1),f=e.kind==="upper",m=s.cam.position.clone(),_=s.cam.quaternion.clone(),g={...r.pose},v=0,T=0;a.muffle(.75,.02),a.play("ring",{g:1,wet:0}),s.lampM.visible=!0,s.cone.visible=!1,r.push.zero?.(),h.blood.value=Math.min(h.blood.value,.22),h.hurt.value=.1,h.swL.value*=.25,h.swR.value*=.25,h.eyL.value=h.eyR.value=0,await i.run(2.5,(C,b,R)=>{let I=R*(C<.55?.22:1);i.world(I),T+=I;let L=Math.max(0,T-.1),N=Wt(L/.78),z=N*N,U=Q(0,.86,N);r.puppet(I,g,{grit:.7,anger:.6,k:8},[0,-.25]),!v&&N>=1&&(v=1,a.play("boom",{g:1.2,wet:.5}),a.play("step",{g:1.2,rate:.7,wet:.4}),a.play("creak",{g:1,wet:.5}),a.play("roar",{g:.8,wet:.6}),i.vib([90,40,60]),r.cam.shake=1,h.black.value=.8);let D=v?Math.exp(-(T-.88)*7)*Math.abs(Math.sin((T-.88)*15)):0,q=Z(m.x+d*.1*U,Lt(m.y,-1.36,z)+.06*D,m.z+.42*U),O=s.cam;O.position.copy(q),O.quaternion.copy(_).slerp(new Le().setFromEuler(new Ae(1.5-.1*D,.1*d,.16*d,"YXZ")),U),O.fov=r.fovFor(Lt(46,62,U));for(let Y=0;Y<2;Y++){let it=Y?1:-1,at=Z(it*Lt(.2,.34,U),Lt(-.1,.16,Math.sin(N*2.4))-.42*Q(.7,1.3,L),-.42+.06*Math.sin(L*9+Y)).applyQuaternion(O.quaternion).add(O.position),St=r.shoulder(it,0),W=qs(St,at);r.myF[Y].set(W,yn(St,W,nn.rest(it)),Z(it*.5,.3,.7)),r.myF[Y].mesh.visible=!0}for(let Y of r.hisF)Y.mesh.visible=C<.9;this.quake(R),h.white.value=Math.max(0,.9-C*2.6),h.desat.value=.3,h.blur.value=.03*U*(1-Q(.8,1,N)),h.dir.value.set(0,1),h.dbl.value=.5*U,h.wob.value=.6*U,h.soft.value=.1+.28*U,h.black.value=Math.max(h.black.value-R*3.4,Q(2.1,2.5,C)),h.lid.value=.75*Q(1.7,2.35,C)}),r.hideFists(),r.still();let S=Z(.03,-.74,.27),x=0,w=0,M=u.uKeyPos.value.clone();h.black.value=1,a.loop("murmur",.1),await i.run(5.3,(C,b,R)=>{i.world(R);let I=Q(.9,2.3,C)*(1-Q(4,4.9,C));(x-=R)<0&&(x=1,a.play("heart",{g:1,wet:0})),this.lampOff=!0,u.uKeyPos.value.set(.1+.05*Math.sin(C*1.1),1.3,.1+.04*Math.cos(C*.9)),u.uKeyDir.value.set(-u.uKeyPos.value.x*.8,-1.35,.02).normalize(),s.lampM.position.copy(u.uKeyPos.value),s.lampM.quaternion.setFromUnitVectors(Z(0,-1,0),u.uKeyDir.value),r.puppet(R,{x:Lt(.42*d,.05*d,I),y:Lt(.02,-.16,I),z:Lt(-.45,.06,I),yaw:0,pitch:Lt(.75,1.16,I),roll:.1*d},{anger:.5,lid:.22,jaw:w&&C<w+1.3?.3*Math.abs(Math.sin(C*10)):0,k:12},[0,-.05]),!w&&C>2.55&&(w=C,l.sub(xt("down"))),w&&C>w+1.9&&l.sub("");let L=Math.sin(C*2.2)*.01,N=s.cam;N.position.set(S.x,S.y+L,S.z),N.quaternion.setFromEuler(new Ae(Math.PI/2-.16+.05*Math.sin(C*.7),.04*Math.sin(C*.9),.1*d+.06*Math.sin(C*.6),"YXZ")),N.fov=r.fovFor(50),u.uFlashPos.value.set(.16,-.62,.42),u.uFlashCol.value.set(.8,.88,1).multiplyScalar(.042*I),h.blood.value=.16,h.swL.value*=.98,h.swR.value*=.98,this.quake(R),h.desat.value=.3,h.dbl.value=.75*(1-Q(.6,2.6,C))+.1,h.wob.value=.7*(1-Q(.6,3,C))+.15,h.soft.value=Wt(.95*(1-Q(.3,2.2,C))+.1),h.lid.value=Wt(C<1?1-Q(.1,.7,C)*.72:.28+.22*Math.sin(C*1.7)+.7*Math.max(0,1-Math.abs(C-3.2)/.16)+.8*Q(4.4,5,C)),h.black.value=Math.max(1-Q(0,.5,C),Q(4.8,5.25,C))}),l.sub(""),this.lampOff=!1,u.uKeyPos.value.copy(M),u.uFlashCol.value.set(0,0,0),s.lampM.visible=!1,s.cone.visible=!0,s.drops.clear(),h.lid.value=0,a.muffle(.6,.3),await this.black(.5),h.black.value=1,r.still(),o.group.visible=!1,s.arenaOn(!1),s.ward.visible=!0,a.loop("room",.15),a.play("drag",{g:.8,wet:.4});let p=0,y=0;return await i.run(3,(C,b,R)=>{i.world(R);let I=C*1.75+.12*Math.sin(C*5);s.tubes.forEach((z,U)=>{let D=((U*2.2-I)%15.4+15.4)%15.4-6;z.position.set(.03,1.3,-D),z.rotation.set(Math.PI/2,0,0),z.material.uniforms.uK.value=U===3?Math.sin(C*47)>-.2?1:.1:1}),s.ceil.material.uniforms.uOff.value=-I;let L=Math.floor(I/2.2);L!==y&&(y=L,a.play("click",{g:.5,wet:.5})),p-=R,p<0&&(p=.52,a.play("step",{g:.5,wet:.5}));let N=s.cam;N.position.set(.02*Math.sin(C*6),0,0),N.quaternion.setFromEuler(new Ae(Math.PI/2-.3+.05*Math.sin(C*2.1),.1*Math.sin(C*1.3),.12*Math.sin(C*1.7),"YXZ")),N.fov=62,h.lid.value=Wt(.62+.34*Math.sin(C*2.3+.6)+.35*Q(2.2,2.9,C)),h.dbl.value=.9,h.wob.value=1,h.zoom.value=.05,h.desat.value=.35,h.wet.value=.55*(1-.5*b),h.soft.value=.45+.3*Math.sin(C*1.7),h.expo.value=1.15,h.black.value=1-Q(0,.4,C)+Q(2.5,3,C)}),s.ward.visible=!1,h.wet.value=0,h.soft.value=0,await this.table(c)}async table(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,h=s.fx,c=s.U;h.black.value=1,await i.setFace("me"),r.use("me"),r.still(),r.hideFists(),this.clean(),h.black.value=1,o.group.visible=!0,s.arenaOn(!1),s.floor.visible=s.torso.visible=!0,o.u.uShirt.value=1,s.drops.clear(),s.drops.down(0,-.12,-1),a.muffle(.55,.1),a.loop("room",.3),a.loop("hum",.16);let u=c.uKeyPos.value.clone(),d=s.floor.material.uniforms.uWetK;this.lampOff=!0,d.value=0;let f=0,m=0,_=-1,g=null,v=0,T=1.55,S=(p,y)=>{let C=p-T,b=y*(C>-.1&&C<.75?.3:1);if(i.world(b),s.lampK(.36),c.uKeyPos.value.set(.62+.03*Math.sin(p*.7),.74,1.22),c.uKeyDir.value.set(-.62,-.76,-1.22).normalize(),c.uFlashPos.value.set(-.5,-.1,.6),c.uFlashCol.value.set(.55,.72,1).multiplyScalar(.006),C>-.22&&m<34){for(let z=0;z<1+y*170&&m<34;z++,m++){let U=(Math.random()-.5)*.05,D=.02+(Math.random()-.5)*.06;for(let q=0;q<22;q++){let O=Z(.16+U+(Math.random()-.5)*.07,.1+D+(Math.random()-.5)*.07,.58+(Math.random()-.5)*.16),Y=Z((Math.random()-.5)*.13,(Math.random()-.45)*.18,.08);s.drops.add(O,Y.sub(O).multiplyScalar(4.2+1.6*Math.random()),7e-4+.0034*Math.random()**4,1,.34+.2*Math.random(),1.1)}}m>=34&&(a.play("splash",{g:1.4,wet:.35}),i.vib(50))}if(C>.02&&_<0&&(_=p,r.w.wet(1),o.u.uWetH.value=1,o.u.uWet.value=1,r.rot.v.add(Z(-3.4,2.6,1.2)),r.tis.wake([0,-.02,.1]),a.play("gasp",{g:1.2,wet:.3}),a.muffle(0,.25)),_>=0&&p-_<.55)for(let z=0;z<9;z++){let U=Math.random()*6.283,D=.045+.05*Math.random(),q=Z(Math.cos(U)*D,Math.sin(U)*D*1.25,.075-D*.55).applyMatrix4(o.head),O=.5+1.1*Math.random();s.drops.add(q,Z(Math.cos(U)*O,Math.sin(U)*O,.55+1*Math.random()),6e-4+.0021*Math.random()**3,1,.5+.4*Math.random(),.9)}let R=_<0?-1:p-_;d.value=R<0?0:Q(0,1.2,R);let I=R<.28?1:Wt(1-Q(.28,.42,R)*1+.75*Math.max(0,1-Math.abs(R-.62)/.1)+.8*Math.max(0,1-Math.abs(R-.92)/.09)),L=R>0?Math.exp(-R*.35):0;r.puppet(b,{x:0,y:.004*Math.sin(p*1.1),z:0,yaw:R<0?.3:Lt(.3,.02,Q(.25,.7,R)),pitch:-.04+.03*L*Math.sin(p*6),roll:R<0?.2:Lt(.2,.02,Q(.25,.9,R))},R<.28?{slack:.85,lid:1,k:14}:{lid:Math.max(I,.06+.05*Math.sin(p*.9)),wide:.6*Math.exp(-(R-.3)*1.2),fear:.45*L,jaw:.1+.3*L*(.5+.5*Math.sin(p*6)),slack:.25*L,pupil:.0019+.001*Math.exp(-R),k:22},R<.28?[0,.35]:[.12*Math.sin(p*.8)*Q(1,2,R),.03]),R>=.28&&this.blink0(),s.torso.matrix.copy(o.body);let N=Lt(.7,.52,Q(T-.3,T+1.6,p));r.shotCam(Z(.05-.03*Q(0,3,p),-.04+.03*Q(0,3,p),N),Z(0,.012,0),38,-.16+.1*Q(T,T+1.4,p)),this.quake(y),h.vig.value=1.15,h.desat.value=.18,h.wet.value=0},x=()=>{l.sub(""),this.lampOff=!1,c.uKeyPos.value.copy(u),c.uFlashCol.value.set(0,0,0),s.lampK(1),s.floor.visible=s.torso.visible=!1,o.u.uShirt.value=0,s.drops.clear(),s.drops.down(0,-1,0),h.black.value=1};if(e){a.play("step",{g:.7,wet:.6}),a.play("step",{g:.8,wet:.6,delay:.5});let p=null,y=0;await i.run(T+3.1,(C,b,R)=>{if(S(C,R),h.black.value=Math.max(1-Q(0,.6,C),Q(T+2.65,T+3,C)),!y&&C>.45&&(y=1,p=l.big(xt("wake1"))),y===1&&C>T+.1&&(y=2,p=l.big(xt("wake2")),a.play("boom",{g:.45,wet:.1}),r.cam.shake=.8),p){let I=y===1?(C-.45)/1.15:(C-T-.1)/1.7,L=y===1?2:12*Math.max(0,1-I*2.4);p.style.opacity=y===1?.7*Q(0,.3,I)*(1-Q(.85,1,I)):1-Q(.7,1,I),p.style.transform=`translate(${(Math.random()-.5)*L}px,calc(13*var(--u) + ${(Math.random()-.5)*L}px)) scale(${y===1?.6+.03*I:1.2-.16*Rd(Wt(I*3))})`}}),l.big(""),r.w.wet(1),x();return}let w=this.offer();for(a.play("step",{g:.7,wet:.6}),l.sub(xt(t>1?"dr1":"dr0",{n:t})),await i.run(T+2.1,(p,y,C)=>{h.black.value=1-Q(0,.45,p),p>.2&&p-C<=.2&&a.play("step",{g:.8,wet:.6}),S(p,C),f=p}),_<0&&(m=34,_=T,r.w.wet(1),o.u.uWetH.value=1,o.u.uWet.value=1,a.muffle(0,.25),f=T+2.1),l.sub(xt("dr2")),l.pick(w).then(p=>{g=p}),document.exitPointerLock?.(),i.noSkip=!0;!g;)await i.run(.25,(p,y,C)=>{f+=C,h.black.value=0,S(f,C)});return i.noSkip=!1,l.sub(xt("dr3")),a.play("click",{g:1}),await i.run(1.3,(p,y,C)=>{f+=C,S(f,C),h.black.value=Q(.8,1.25,p)}),x(),g}async doctor(t,e){let i=this.G,{S:s,view:r,au:a,ui:l,head:o}=i,h=s.fx,c=s.U;h.black.value=1,await i.setFace("doc"),r.use("foe");let u={...o.damage};for(let x in o.damage)o.damage[x]=0;let d=o.u.tD.value;o.u.tD.value=this.none??=new Se(4,4).texture,this.clearNone(),o.group.visible=!0,r.still(),s.arenaOn(!1);let f=c.uKeyPos.value.clone();this.lampOff=!0,a.muffle(.35,.3),a.loop("hum",.2);let m=0,_=(x,w,M)=>{i.world(w),s.lampK(.42),c.uKeyPos.value.set(.16,1.05,-.5),c.uKeyDir.value.set(-.16,-1.05,.56).normalize();let p=.1*Math.sin(x*1.5),y=.02*Math.sin(x*2.3)-.015;s.pen.visible=M>0,s.pen.position.set(p,y,.4),s.pen.material.uniforms.uK.value=46*M;let C=Math.exp(-((p/.035)**2));h.white.value=.3*C*M,c.uFlashPos.value.set(p*.6,y-.02,.3),c.uFlashCol.value.set(1,.95,.84).multiplyScalar(.01*M+.0035),r.puppet(w,{x:.004*Math.sin(x*.9),y:.004*Math.sin(x*1.3),z:0,yaw:.05*Math.sin(x*.7),pitch:.1,roll:.07},{lid:.14,anger:.1,k:6},[-.02,-.02]),r.shotCam(Z(.012*Math.sin(x*.8),-.035,.64),Z(0,-.008,0),34,-.12+.02*Math.sin(x*.6)),h.vig.value=1.1},g=x=>{o.w.jaw=Math.max(o.w.jaw,.3*Math.abs(Math.sin(x*10.5))*Math.abs(Math.sin(x*3.1)))};a.play("click",{g:.8,wet:.2}),l.sub(xt(t>1?"dr1":"dr0",{n:t})),await i.run(3.6,(x,w,M)=>{h.black.value=1-Q(0,.3,x),h.lid.value=Wt(1-.6*Q(.1,.6,x)+.5*Q(.7,.95,x)-.9*Q(1,1.6,x)),h.dbl.value=.9*(1-Q(1,3.4,x)),h.wob.value=.8*(1-Q(1,3.4,x)),h.soft.value=1-Q(1.2,3.5,x),h.desat.value=.2,_(x,M,1),g(x),m=x}),h.lid.value=0,h.dbl.value=0,h.wob.value=0,h.soft.value=0,a.muffle(0,.4),l.sub(xt(e));let v=this.offer(),T=l.pick(v),S=null;for(T.then(x=>{S=x}),document.exitPointerLock?.(),i.noSkip=!0;!S;)await i.run(.25,(x,w,M)=>{m+=M,_(m,M,Math.max(0,1-(m-3.6)*2)),s.pen.visible=m<4.1});return i.noSkip=!1,l.sub(xt("dr3")),a.play("click",{g:1}),await i.run(1.5,(x,w,M)=>{m+=M,_(m,M,0),x<.7&&g(x+.3),h.lid.value=Q(.7,1.3,x)}),l.sub(""),this.lampOff=!1,c.uKeyPos.value.copy(f),s.lampK(1),c.uFlashCol.value.set(0,0,0),s.pen.visible=!1,o.u.tD.value=d,Object.assign(o.damage,u),h.black.value=1,S}clearNone(){let t=this.G.S.r}offer(){let t=this.G.save.perks,e=this.G.save.got||(this.G.save.got={});return Object.keys(Jo).map(s=>[s,Math.random()+(e[s]||0)*.35-(s==="sight"&&Math.max(...this.G.save.sw||[0])>.3?.6:0)]).sort((s,r)=>s[1]-r[1]).slice(0,3).map(s=>s[0])}async loot(){let t=this.G,e=t.S.fx,{ui:i,S:s,view:r}=t;this.clean(),r.hideFists(),t.head.group.visible=!1,s.arenaOn(!0),e.black.value=1,i.sub(xt("loot"));let a=null;i.pick(this.offer()).then(h=>{a=h}),document.exitPointerLock?.(),t.noSkip=!0;let o=0;for(;!a;)await t.run(.25,(h,c,u)=>{o+=u,t.world(u),e.black.value=1-Q(0,1,o),r.shotCam(Z(.05*Math.sin(o*.5),-.35,.75),Z(0,-1.55,-.35),46,.03*Math.sin(o*.7))});return t.noSkip=!1,i.sub(""),await t.run(.5,(h,c)=>{e.black.value=c}),t.head.group.visible=!0,a}async ending(){let t=this.G,{S:e,view:i,head:s,au:r,ui:a}=t,l=e.fx;this.clean(),l.black.value=1,r.loop("drone",.2,1),r.loop("murmur",0);for(let d of["e1","e2","e3"]){let f=a.big(xt(d),!0);d==="e3"&&r.play("hatch",{g:1,wet:.5}),await t.run(2.8,(m,_)=>{l.black.value=1,f&&(f.style.opacity=Q(0,.2,_)*(1-Q(.85,1,_)))})}a.big(""),await t.setFace("new"),i.use("foe"),i.reset(null),i.still(),i.hideFists(),e.arenaOn(!0),e.lampK(1),r.play("lamp",{g:1});let o=Fd(s),h=i.myF[1],c=0;await t.run(5.6,(d,f,m)=>{t.world(m),l.black.value=1-Q(0,.5,d),c-=m,c<0&&(c=1,r.play("heart",{g:.8,wet:0}));let _=Q(1.2,5.2,d);h.set(Z(.14,-.1,Lt(.95,.42,_)).add(o),Z(-.12,.06,-1),Z(.5,1,0)),h.mesh.visible=!0,s.group.visible=!1,this.rcam.position.copy(o),this.rcam.lookAt(o.x,o.y,o.z+1),e.snap(this.rcam,this.rt),s.group.visible=!0,h.mesh.visible=!1,this.refl(.6);let g=Lt(.1,.3,Q(.3,5,d)),v=Lt(7,27,Q(.2,4.6,d));i.shotCam(o.clone().add(Z(.02*f,.004,g)),Z(Lt(o.x,0,Q(2.4,5.4,d)),Lt(o.y,-.005,Q(2.4,5.4,d)),.06),v),e.cam.fov=v,s.w.wide=1,i.puppet(m,{},{fear:1,lid:0,wide:1,jaw:.12,pupil:.0032,k:9},[.03*Math.sin(d*5),.02*Math.sin(d*4)])}),this.refl(0),a.sub(xt("e4"));let u=0;h.mesh.visible=!0,i.cam.p.set(0,.012,.7),await t.run(4.4,(d,f,m)=>{t.world(m),s.w.wide=1;let _=Wt((d-3.6)/.3);!u&&d>3.45&&(u=1,a.sub(""),r.play("whooshBig",{g:1.1})),i.puppet(m,{x:.01*Math.sin(d*2),y:0,z:-.02,yaw:0,pitch:.04,roll:.02*Math.sin(d*1.4)},{fear:1,jaw:.15+.05*Math.sin(d*6),pupil:.0032,k:9}),i.shotCam(Z(0,.012+.004*Math.sin(d*1.7),.7),Z(0,-.02,0),40);let g=Q(2.6,3.5,d);for(let v of[0,1]){let T=v?1:-1,S=Z(T*.16,-.07+.004*Math.sin(d*5+v),.31),x=Z(T*.35,-1,.1),w=Z(T*.55,.62,.55);v&&(S.add(Z(.02*g,.01*g,.05*g)),S.lerp(Z(0,-.022,.128),Vn(_)),w.lerp(Z(.2,1,0),_)),i.myF[v].set(S,yn(i.shoulder(T,v?.13*_:0),S,x),w),i.myF[v].mesh.visible=!0}l.white.value=0,l.black.value=d>3.9?1:0,d>3.9&&u===1&&(u=2,r.hit("hook","jawL",1,{slow:.85,hurt:.4,wet:.4}),t.vib(90))}),a.sub(""),i.hideFists(),await this.black(1.4)}};var cs=n=>document.querySelector(n),ec=(n,t)=>`<svg viewBox="0 0 ${n}" aria-hidden="true">${t}</svg>`;function ic(n,t,e){let i=f=>ec("64 60",'<rect x="17" y="6" width="30" height="46" rx="15"/><path d="M32 6v18M17 24h30"/><path class="f a" d="M32 6a15 15 0 0 0-15 15v3h15z"/><path class="f b" d="M32 6a15 15 0 0 1 15 15v3H32z"/>'+({x:'<path class="ax" d="M12 57h40M46 53l6 4-6 4"/>',y:'<path class="ay" d="M57 40V18M53 24l4-6 4 6"/>'}[f]||"")),s=(f,m="",_=34)=>ec(`${_+6} 40`,`<rect class="k ${m}" x="3" y="3" width="${_}" height="34" rx="5"/><text x="${3+_/2}" y="26">${f}</text>`),r=(f,m="")=>ec("104 60",`<g class="ph ${f}"><rect x="6" y="6" width="92" height="48" rx="7"/>${m}</g>`),a='<path class="d" d="M52 10v40"/>',l=(f,m,_)=>`<circle class="dot ${_}" cx="${f}" cy="${m}" r="6"/>`;if(!t)return{jab:i(),hook:i("x"),up:i("y"),weave:s("A","a")+s("D","b"),back:s("S","on"),guard:s("Space","on",92),counter:s("A","a")+s("D","b")+i(),foot:s("A","a")+s("D","b")}[n];let o='<path class="d" d="M52 10v24"/><path class="f a" d="M20 36l-9 6 9 6z"/><path class="f b" d="M84 36l9 6-9 6z"/>',h='<path class="f a" d="M24 38h12l-6 9z"/>',c=30,u=74,d=f=>a+l(c,32,f+" a l")+l(u,32,f+" b r");return{jab:r("",d("tap")),hook:r("",d("in")),up:r("",d("up")),guard:r("",d("down")),back:e?r("tb"):r("",h),weave:e?r("tl"):r("",o),foot:e?r("tl"):r("",o),counter:(e?r("tl"):r("",o))+r("",d("tap"))}[n]}var ol=class{constructor(t){this.on=t,this.e=Object.fromEntries(["stage","c","pads","padL","padR","hud","pause","cue","combo","big","sub","tip","skip","pick","menu","load","clip","les"].map(e=>[e,cs("#"+e)])),this.h={me:cs("#hud .me"),hp:cs("#hud .me .hp b"),hpu:cs("#hud .me .hp u"),st:cs("#hud .me .st b"),op:cs("#hud .op .hp b"),opu:cs("#hud .op .hp u")},this.e.pause.onclick=e=>{e.stopPropagation(),t.pause()},this.lag=[1,1],this.seen={}}load(t){this.e.load.querySelector("p").textContent=xt("load"),this.e.load.querySelector("b").style.width=(t*100|0)+"%"}loaded(){this.e.load.classList.add("off")}fail(){this.e.load.classList.remove("off"),this.e.load.querySelector("p").textContent=xt("fail"),this.e.load.querySelector("i").style.display="none"}tog(t,e){this.e[t].classList.toggle("on",!!e)}sub(t){t&&(this.e.sub.textContent=t),this.tog("sub",!!t)}tip(t){t&&(this.e.tip.textContent=t),this.tog("tip",!!t)}big(t,e){let i=this.e.big;if(!t)return i.replaceChildren(),null;let s=document.createElement("span");return s.textContent=t,e&&(s.className="s"),i.replaceChildren(s),s.classList.add("on"),s}hud(t,e){let i=t.me,s=t.op,r=Math.max(0,i.hp/100),a=s.hp/s.max;this.lag[0]+=(r-this.lag[0])*Math.min(1,e*2.2),this.lag[1]+=(a-this.lag[1])*Math.min(1,e*2.2);let l=(h,c)=>{c=Math.max(0,Math.min(1,c));let u=c.toFixed(3);h._v!==u&&(h._v=u,h.style.transform=`scaleX(${u})`)};l(this.h.hp,r),l(this.h.hpu,this.lag[0]),l(this.h.st,i.st/100);let o=i.st<24;if(this.lw!==o&&(this.lw=o,this.e.hud.classList.toggle("low2",o)),this.hl!==Zh()){this.hl=Zh();let h=this.e.hud.querySelectorAll("small");h[0].textContent=xt("b_hp"),h[1].textContent=xt("b_st"),h[2].textContent=xt("b_op")}l(this.h.op,a),l(this.h.opu,this.lag[1]),this.h.me.classList.toggle("low",r<.32)}cue(t,e){let i=t?t+e:"";if(this.cueK===i)return;if(this.cueK=i,!t){this.e.cue.replaceChildren();return}let s=document.createElement("div");s.className=e,s.textContent=t,this.e.cue.replaceChildren(s)}brief(t,e,i){this.sheet="brief";let s=this.el("div","p br"),r=this.el("div","bx"),a=this.el("div","g"),l=this.el("ul"),o=this.el("div","go",xt(t?"l_tap":"l_any"));for(let[u,d]of[["jab","h_jab"],["hook","h_hook"],["up","h_up"],["weave","h_weave"],["guard","h_guard"],["back","l_backn"]]){let f=this.el("div","c"),m=this.el("div","ic"),_=this.el("div");m.innerHTML=ic(u,t,e),_.append(this.el("b","",xt(d)),this.el("p","",xt("i_"+(t?e&&/weave|back/.test(u)?"mt_":"m_":"c_")+u)),this.el("small","",xt("y_"+u))),f.append(m,_),a.append(f)}for(let u of["g1","g2","g3"])l.append(this.el("li","",xt(u)));r.append(this.el("h2","",xt("l_brief")),a,l),s.append(r,o),this.e.menu.replaceChildren(s),this.tog("menu",1);let h=performance.now(),c=!1;this.anyKey=()=>{c||performance.now()-h<450||(c=!0,this.anyKey=null,this.on.click(),i())};for(let u of["pointerup","click"])s.addEventListener(u,d=>{d.stopPropagation(),this.anyKey?.()});this.fitBrief()}sensor(t){this.sheet="sensor";let e=this.el("div","p br sn"),i=this.el("div","bx"),s=this.el("div","two"),r=(u,d,...f)=>{i.replaceChildren(this.el("h2","",xt(u)),...d),s.replaceChildren(...f),this.fitBrief()},a=(u,d,f="")=>{let m=this.el("button",f,xt(u));return m.onclick=_=>{_.stopPropagation(),d(),this.on.click()},m},l=(u,d)=>this.el("p",d||"",xt(u)),o=a.bind(this,"s_no",()=>t.done(!1,!0),"q"),h=u=>{if(this.sheet!=="sensor")return;if(!u)return t.done(!1);t.center();let d=this.el("div","lv"),f=this.el("i");d.append(f),r("s_h",[l("s_try","big"),d],a("s_go",()=>t.done(!0)));let m=performance.now(),_=!1,g=()=>{if(this.sheet!=="sensor"||!f.isConnected)return;let v=t.lean();if(v)_||(_=!0,t.center()),f.style.left=50+46*Math.max(-1,Math.min(1,v[0]/22))+"%";else if(performance.now()-m>2500)return t.done(!1);requestAnimationFrame(g)};g()};e.append(i,s),this.e.menu.replaceChildren(e),this.tog("menu",1);let c=this.el("div","g");for(let[u,d,f]of[["weave","h_weave","s_2"],["back","h_step","s_2b"]]){let m=this.el("div","c"),_=this.el("div","ic"),g=this.el("div");_.innerHTML=ic(u,!0,!0),g.append(this.el("b","",xt(d)),this.el("p","",xt(f))),m.append(_,g),c.append(m)}r("s_h",[l("s_1","big"),c,l("s_3","dim"),...t.prompts?[l("s_4","big")]:[]],a(t.prompts?"s_yes":"s_use",()=>{t.ask().then(h)}),o())}fitBrief(){let t=this.e.menu.querySelector(".br");if(!t)return;let e=t.firstChild,i=t.lastChild;t.classList.remove("sm"),e.style.transform="";let s=()=>{let a=getComputedStyle(t);return t.clientHeight-parseFloat(a.paddingTop)-parseFloat(a.paddingBottom)-i.offsetHeight};e.scrollHeight>s()&&t.classList.add("sm");let r=Math.min(1,s()/e.scrollHeight,e.clientWidth/e.scrollWidth);r<1?(e.style.transform=`scale(${r})`,e.style.marginBottom=(r-1)*e.scrollHeight+"px"):e.style.marginBottom=""}lesson(t){let e=this.e.les;if(this.tog("les",!!t),e.classList.remove("ok"),!t)return;let i=this.el("div","hd"),s=this.el("p","",t.how),r=this.el("p","w",t.why),a=this.el("div","ic"),l=this.el("span","n"),o=this.btn("l_skip",()=>this.on.skipLesson(),"sk");t.mb||(o.textContent+=" (Enter)"),a.innerHTML=ic(t.id,t.mb,t.tilt),l.append(...Array.from({length:t.need},()=>document.createElement("i"))),i.append(this.el("small","",`${t.i}/${t.of}`),this.el("b","",t.name),l);let h=this.el("div","tx");h.append(i,s,r),e.replaceChildren(a,h,o),o.addEventListener("pointerdown",c=>c.stopPropagation()),o.addEventListener("mousedown",c=>c.stopPropagation())}lessonN(t){[...this.e.les.querySelectorAll(".n i")].forEach((e,i)=>e.classList.toggle("on",i<t))}lessonOk(){this.e.les.classList.add("ok")}combo(t){t>2&&(this.e.combo.textContent=t,this.tog("combo",1),clearTimeout(this.ct),this.ct=setTimeout(()=>this.tog("combo",0),700))}pick(t,e){return new Promise(i=>{this.e.pick.replaceChildren(...t.map(r=>{let a=document.createElement("button"),l=document.createElement("b"),o=document.createElement("small");return l.textContent=xt("pk_"+r),o.textContent=xt("pd_"+r),a.append(l,o),a.dataset.k=r,a.onclick=h=>{h.stopPropagation(),this.tog("pick",0),this.on.click(),i(r)},a})),this.tog("pick",1)})}el(t,e,i){let s=document.createElement(t);return e&&(s.className=e),i!=null&&(s.textContent=i),s}btn(t,e,i){let s=this.el("button",i,xt(t));return s.onclick=r=>{r.stopPropagation(),this.on.click(),e()},s}title(t){this.sheet="title";let e=this.el("div","t"),i=this.el("div","row");e.append(this.el("h1","",xt("title")),this.el("div","log"),this.el("p","tag",xt("tag"))),t.foe>0||t.downs>0?e.append(this.btn("cont",()=>this.on.start(!0)),this.btn("fresh",()=>this.on.start(!1),"m")):e.append(this.btn("start",()=>this.on.start(!1))),i.append(this.btn("l_menu",()=>this.on.practice(),"m"),this.btn("how",()=>this.how(),"m"),this.btn("opts",()=>this.options(),"m"),this.btn("cred",()=>this.credits(),"m")),e.append(i),this.e.menu.replaceChildren(e),this.tog("menu",1),this.ret=()=>this.title(t)}pause(t){this.sheet="pause";let e=this.el("div","p"),i=this.el("div","acts");e.append(this.el("h2","",xt("paused")),...this.opts()),i.append(this.btn("resume",()=>this.on.resume()),this.btn("how",()=>this.how()),this.btn("quit",()=>this.on.quit())),e.append(i),this.e.menu.replaceChildren(e),this.tog("menu",1),this.ret=()=>this.pause()}close(){this.sheet=null,this.tog("menu",0)}page(t,...e){let i=this.el("div","p"),s=this.el("div","acts");s.append(this.btn("back",()=>this.ret())),i.append(this.el("h2","",xt(t)),...e,s),this.e.menu.replaceChildren(i)}note(t){this.msg=t,setTimeout(()=>{this.msg=null},50)}options(){this.sheet="opts",this.page("opts",...this.opts())}opts(){let t=this.on.set,e=(l,...o)=>{let h=this.el("div","o"),c=this.el("span","v");return c.append(...o),h.append(this.el("span","",xt(l)),c),h},i=(l,o)=>o.map(([h,c])=>{let u=this.el("button",t[l]===h?"on":"",c);return u.onclick=d=>{d.stopPropagation(),t[l]=h,this.on.click(),this.on.changed(l);for(let f of u.parentNode.children)f.classList.toggle("on",f===u)},u}),s=[[!0,xt("on")],[!1,xt("off")]],r=(l,o,h,c)=>{let u=document.createElement("input");return u.type="range",u.min=o,u.max=h,u.step=c,u.value=t[l],u.oninput=()=>{t[l]=+u.value,this.on.changed(l)},u},a=[e("o_q",...i("q",[[null,`${xt("o_auto")} (${xt("now")} ${xt("o_q"+this.on.tier())})`],...[0,1,2,3,4].map(l=>[l,xt("o_q"+l)])])),e("o_now",this.speed()),e("o_vol",r("vol",0,1,.05)),e("o_mus",r("mus",0,1,.05)),e("o_gore",...i("gore",s)),e("o_shake",...i("shake",s))];return this.on.touch()&&(a.splice(1,0,e("o_tilt",...i("tilt",[[!0,xt("mv_tilt")],[!1,xt("mv_btn")]]),...t.tilt?[this.btn("o_cen",()=>this.on.center())]:[],...this.msg||!this.on.tiltOk()?[this.el("small","spd",this.msg||xt("o_notilt"))]:[]),...t.tilt?[e("o_sens",r("sens",.5,1.8,.1))]:[]),a.push(e("o_vib",...i("vib",s)))),a.push(e("o_lang",...i("lang",Object.entries(Pd)))),a}speed(){let t=this.el("small","spd"),e=()=>{if(!t.isConnected&&t._on)return clearInterval(i);t._on=t.isConnected,t.textContent=this.on.speed()},i=setInterval(e,500);return e(),t}how(){let t=this.on.touch(),e=document.createElement("table"),i=this.el("tr");i.append(this.el("th"),this.el("th","",xt(t?"h_mb":"h_pc")),this.el("th","",xt(t?"h_pc":"h_mb"))),e.append(i);for(let s of["hand","jab","hook","up","guard","weave","step"]){let r=this.el("tr");r.append(this.el("td","",xt("h_"+s)),this.el("td","",xt((t?"m_":"c_")+s)),this.el("td","",xt((t?"c_":"m_")+s))),e.append(r)}this.sheet="how",this.page("how",e,this.el("p","",xt("h_note")))}async credits(){this.sheet="cred";let t=this.el("p"),e=this.el("pre","","");this.page("cred",t,e),t.textContent="nobody \u2014 realistic procedural head, skin, eyes, hair and flesh physics. \xA9 2026 Ediz Ege Mercan (MIT)",e.textContent=await fetch("assets/LICENSES.txt").then(i=>i.text()).catch(()=>"")}end(t){this.sheet="end";let e=this.el("div","end"),i=document.createElement("dl"),s=Math.floor(t.time/60),r=Math.floor(t.time%60);for(let[a,l]of[["st_t",`${s}:${String(r).padStart(2,"0")}`],["st_d",t.downs],["st_s",t.slips],["st_c",t.best]])i.append(this.el("dt","",xt(a)),this.el("dd","",l));e.append(this.el("h1","",xt("title")),i,this.btn("again",()=>this.on.quit())),this.e.menu.replaceChildren(e),this.tog("menu",1)}};var Od="one-plank",Ur=Symbol("quit"),Ud=(n,t)=>{try{return{...t,...JSON.parse(localStorage.getItem(Od+n)||"{}")}}catch{return{...t}}},Xs=(n,t)=>{try{localStorage.setItem(Od+n,JSON.stringify(t))}catch{}},ll=()=>({foe:0,downs:0,perks:Hh(),got:{},time:0,slips:0,best:0,dealt:0,eye:{L:0,R:0},sw:[0,0],cues:0}),kd=Td,nc={set:Ud(".set",{q:null,tilt:!0,sens:1,gore:!0,shake:!0,vib:!0,vol:.9,mus:.7,lang:null}),save:{...ll(),...Ud(".save",{})},mode:"load",cur:null,wt:0,tex:{},faces:{},store(){Xs(".save",this.save)},vib(n){if(this.set.vib&&navigator.vibrate)try{navigator.vibrate(n)}catch{}},run(n,t){return new Promise((e,i)=>{if(this.quitting)return i(Ur);if(this.skipping&&!this.noSkip)return e();this.cur={sec:n,f:t,x:0,res:e,rej:i}})},world(n){this.wt+=n,this.S.drops.step(n)},tilt(n){this.input.poll(n)},async boot(){Kh(this.set.lang||=Id());let n=this.ui=new ol({set:this.set,start:b=>this.start(b),practice:()=>this.practice(),skipLesson:()=>{this.mode==="pause"&&this.resume(),this.les?.skip()},teaching:()=>!!this.les,pause:()=>this.pause(),resume:()=>this.resume(),quit:()=>this.quit(),click:()=>this.au.play("click",{g:.5}),changed:b=>this.changed(b),tier:()=>this.auto.i,speed:()=>{let b=this.auto,R=/ANGLE \([^,]*, ([^,(]*)/.exec(b.gpu||"");return`${xt("o_fps",{n:b.now?Math.round(1e3/b.now):"\u2013"})} \xB7 ${this.S.rw}\xD7${this.S.rh} \xB7 ${(R?R[1]:b.gpu||"").trim().slice(0,40)} \xB7 ${b.late.toFixed(1)}`},touch:()=>this.input.touch,center:()=>this.input.center(),tiltOk:()=>this.input.tilt.has||!/unavailable|denied/.test(this.input.permS||"")});document.title=xt("title"),n.load(.02);let t;try{if(t=this.S=new tl(n.e.c,{mesh:"hi",hair:.4,shadow:1024,msaa:2,bloom:4,debug:!1,many:0}),!t.gl||!(t.gl instanceof WebGL2RenderingContext))throw 0}catch(b){console.error(b),n.fail();return}n.e.c.addEventListener("webglcontextlost",b=>{b.preventDefault(),this.lost=!0}),n.e.c.addEventListener("webglcontextrestored",()=>location.reload()),this.auto=new nl((b,R,I)=>this.quality(b,R,I),this.set.q),this.auto.guess(t.gl),this.auto.watch(t.gl),this.au=new rl,this.au.vol=this.set.vol,this.au.mus=this.set.mus,this.input=new el(n.e.stage,{punch:(b,R)=>{this.F&&this.mode==="fight"&&this.F.punch(b,R)},guard:b=>{this.F&&(this.F.me.guard=b)},pause:b=>{this.mode==="fight"?this.pause():this.mode==="pause"&&!b&&this.resume()},press:(b,R)=>n.e[b<0?"padL":"padR"].classList.toggle("on",R)},this.set),this.input.buttons([...n.e.pads.querySelectorAll(".mv")]),addEventListener("keydown",b=>{if(this.ui.sheet==="brief"&&this.ui.anyKey&&this.mode==="pause"){!b.repeat&&!b.ctrlKey&&!b.altKey&&!b.metaKey&&(b.preventDefault(),this.ui.anyKey());return}b.code==="Enter"&&this.les&&(b.preventDefault(),this.mode==="fight"?this.les.skip():this.ui.sheet==="brief"&&this.resume())}),this.input.frame(),this.fit(),addEventListener("resize",()=>this.fit()),addEventListener("orientationchange",()=>setTimeout(()=>this.fit(),250)),document.addEventListener("visibilitychange",()=>{document.hidden?(this.au.sleep(),this.mode==="fight"&&this.pause()):this.au.wake()});let e=0,i=13,s=b=>b.then(R=>(n.load(.05+.7*++e/i),R)),r=b=>s($h("assets/"+b)),[a,l,o,h,c,u,d,f,m,_,g]=await Promise.all([r("head.bin"),r("tissue.bin"),s(Jh("assets/tissue.wasm")),r("fist.bin"),r("morph.bin"),s(this.img("fist_a",{srgb:1})),s(this.img("fist_n")),s(this.img("fist_m")),s(this.img("iris_g",{srgb:1,wrap:1})),s(this.img("iris_b",{srgb:1,wrap:1})),s(this.img("veins",{wrap:1})),document.fonts?.load("900 40px P","\uC678\uB098\uBB34\uB2E4\uB9AC").catch(()=>{})]);this.iris={g:m,b:_},this.vein=g;let v=this.tis=await wd(o,l),T=a.meta.scale/32767,S=new Float32Array(3*a.cagehi.length);for(let b=0;b<a.cagehi.length;b++)for(let R=0;R<3;R++)S[3*b+R]=a.p58[3*a.cagehi[b]+R]*T;v.cage58=S;let x=this.head=new Xo(a,c,v,t.U,t.q);t.scene.add(x.group),t.casters.push({mesh:x.skin,depth:x.mDepth});let w=jh(h,this.auto.i<=1?2:1),M=[0,1,2,3].map(b=>{let R=new Qo(w,{a:u,n:d,m:f},t.U,!!(b%2));return R.mesh.visible=!1,t.scene.add(R.mesh),t.casters.push({mesh:R.mesh,depth:R.mDepth}),R}),p=this.view=new Zo(t,x,v,M,a,this.au);p.gore=this.set.gore,p.shakeK=this.set.shake?1:0,this.film=new al(this),this.api={stop:(b,R,I=.024)=>{this.st={d:I,t:b,s:R}},slow:(b,R)=>{this.sl={t:b,d:b,s:R}},vib:b=>this.vib(b)},this.quality(Gn[this.auto.i],1),await this.setFace("me"),n.load(.85),await this.bench(),n.load(.92),this.au.build(b=>n.load(.92+.08*b)).then(()=>{this.auReady=!0}),this.face(hs[Math.min(4,this.save.foe)].id).catch(()=>{}),addEventListener("pointermove",b=>{this.ptr=[b.clientX/innerWidth-.5,b.clientY/innerHeight-.5]}),addEventListener("pointerdown",b=>this.tap(b),!0),addEventListener("keydown",b=>{/Space|Enter|Escape/.test(b.code)&&this.tap(b)}),this.title(),n.loaded();let y=performance.now(),C=b=>{requestAnimationFrame(C);let R=b-y;if(y=b,!(this.lost||this.mode==="pause"||this.manual||document.hidden))try{this.frame(Math.min(.05,Math.max(.001,R/1e3)),R)}catch(I){this.err||(this.err=I,console.error(I))}};requestAnimationFrame(C)},async img(n,t={}){let e=await createImageBitmap(await(await fetch(n[0]==="/"?"."+n+".webp":`assets/tex/${n}.webp`)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=new ti(e);return i.flipY=!1,i.generateMipmaps=!0,i.minFilter=gn,i.anisotropy=4,t.srgb&&(i.colorSpace=si),t.red&&(i.format=ss),t.wrap&&(i.wrapS=As),i.needsUpdate=!0,i},face(n){let t=kd[n],e=Gn[this.auto.i].tex,i=n+"_"+e;return this.faces[i]??=Promise.all([this.img(`a${t.tex}_${e}`,{srgb:1}),this.img(`n${t.tex}_${e}`,{red:1}),this.img(`m${t.tex}_1024`),$h(`assets/hair/h${t.geo}.bin`).catch(()=>null)]).then(([s,r,a,l])=>({maps:{a:s,n:r,m:a},strands:l})).catch(s=>{throw delete this.faces[i],s})},async setFace(n){if(this.faceId===n){this.tis.jaw(0,0);return}this.wantFace=n;let t=kd[n],e;try{if(e=await this.face(n),this.wantFace!==n)return}catch(a){console.warn("face",n,a.message);return}this.faceId=n,Object.assign(t,e,{irisT:this.iris[t.iris||"g"],vein:this.vein});let i=this.head.setFace(t);this.tis.shape(i.cage,i.l1),this.view.jaw?.zero(),this.head.update(this.tis);let s=Math.min(4,this.save.foe),r=new Set(["me",n,hs[s].id,hs[Math.min(4,s+1)].id]);for(let a of Object.keys(this.faces)){let l=a.split("_")[0];if(!r.has(l)){let o=this.faces[a];delete this.faces[a],o.then(h=>{h.maps.a.dispose(),h.maps.n.dispose(),h.maps.m.dispose()}).catch(()=>{})}}},mark(n){let t=this.view.w,e=this.head.damage,i=(s,r,a)=>t.uvAt([s,r,a]);if(this.save.dealt>0){for(let s in e)e[s]=Math.max(e[s],.3*Math.random()*this.save.dealt/n.hp*2);t.blow(t&&this.view.w.uvZ.cheekL,.35),t.blow(this.view.w.uvZ.eyeR,.3)}n.id==="a"&&t.stamp(t.add,i(-.045,-.01,.085),.035,.028,[.22,0,0,0]),n.id==="b"&&(t.stamp(t.max,i(.034,.036,.093),.02,.005,[0,.62,0,0],1,-.3),t.stamp(t.add,i(.034,.03,.093),.034,.02,[.16,0,.1,0])),n.id==="c"&&(e.eyeR=Math.max(e.eyeR,.22),t.stamp(t.add,i(-.034,.004,.088),.04,.026,[.34,0,.1,0]),t.stamp(t.max,i(-.012,-.06,.103),.012,.005,[0,.6,0,0],1,1.4)),n.id==="d"&&t.stamp(t.max,i(-.04,-.03,.084),.026,.0042,[0,.4,0,0],1,1.1),n.id==="e"&&(t.stamp(t.max,i(.03,.04,.096),.03,.0052,[0,.45,0,0],1,1.35),t.stamp(t.max,i(.036,-.018,.092),.034,.0056,[0,.46,0,0],1,1.25),t.stamp(t.max,i(-.02,-.062,.102),.018,.0044,[0,.42,0,0],1,1.7),e.eyeR=Math.max(e.eyeR,.1))},newFight(){let n=this.save,t=this.foe;return this.F=new Ko(t,n.perks,(Date.now()&16777215)+n.downs*7,{opHp:t.hp-Math.min(.45*t.hp,n.dealt),eye:{L:n.eye.L*.6,R:n.eye.R*.6},swL:n.sw[0],swR:n.sw[1]})},fit(){let n=this.ui.e.stage,t=innerHeight>innerWidth&&(this.input.touch||matchMedia("(pointer: coarse)").matches);this.input.rot=t,n.classList.toggle("rot",t),requestAnimationFrame(()=>{/brief|sensor/.test(this.ui.sheet)&&this.ui.fitBrief()});let e=t?innerHeight:innerWidth,i=t?innerWidth:innerHeight;this.W=e,this.H=i,this.qt?this.quality(this.qt,this.qs,!0):this.S.size(e,i,1)},quality(n,t,e){let i=this.S;this.qt=n,this.qs=t;let s=[52e5,32e5,17e5,1e6,5e5][4-n.name],r=Math.min(devicePixelRatio||1,n.pr,Math.sqrt(s/(this.W*this.H)));i.q={...i.q,msaa:n.msaa,bloom:n.bloom,shadow:n.shadow,lite:n.name<3},i.U.uLite.value=n.name<2?1:0,i.setShadow(n.shadow),i.scale=t,i.size(this.W,this.H,Math.max(.4,r)),this.head&&(this.head.setMesh(n.mesh),this.head.hairLOD(n.hair),this.head.u.uPore.value=n.name>=3?1:0),this.tis.sub=n.sub,this.tis.radius=n.R},async bench(){let n=this.S,t=this.view,e=n.gl,i=new Uint8Array(4);t.still(),t.hideFists(),t.shotCam(Z(0,0,.5),Z(0,0,0),40),this.head.update(this.tis);let s=()=>{n.render(1/60),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};n.lamp(0),s(),await new Promise(o=>setTimeout(o,0)),s();let r=[];for(let o=0;o<5;o++){let h=performance.now();if(s(),r.push(performance.now()-h),r.reduce((c,u)=>c+u)>700)break}r.sort((o,h)=>o-h);let a=r[r.length>>1],l=this.auto;a*=.5,l.settle(a),this.quality(Gn[this.auto.i],this.auto.scale),s()},changed(n){let t=this.set;if(Xs(".set",t),n==="q"&&this.auto.set(t.q),n==="lang"&&(Kh(t.lang),document.title=xt("title"),this.ui.sheet==="pause"?this.ui.pause():this.ui.options()),(n==="vol"||n==="mus")&&(this.au.vol=t.vol,this.au.mus=t.mus,this.au.level()),n==="gore"&&(this.view.gore=t.gore),n==="shake"&&(this.view.shakeK=t.shake?1:0),n==="tilt"){let e=()=>{this.pads(this.mode==="pause"&&!!this.F),this.ui.sheet==="pause"?this.ui.pause():this.ui.sheet==="opts"&&this.ui.options()};t.tilt&&!this.input.tilt.on?this.input.askTilt().then(i=>{t.tilt=t.tiltOk=i,Xs(".set",t),i||this.ui.note(xt("s_deny2")),e()}):e()}},title(){this.mode="title",this.input.enabled=!1,this.F=null,this.les=null,this.cueT=null,this.ui.lesson(null),clearTimeout(this.endSay);let n=this.view;this.film.clean(),this.film.refl(0),this.film.lampOff=!1,this.S.ward.visible=!1,this.S.arenaOn(!0),this.head.group.visible=!0,this.S.lampK(1),n.use("foe"),n.reset(null),n.still(),n.hideFists();for(let t of["hud","pads","pause","pick","skip","tip","sub"])this.ui.tog(t,0);this.ui.big(""),this.ui.cue(""),this.ui.title(this.save),this.clip(1),this.setFace("me");for(let t of["pulse","murmur"])this.au.loop(t,0,t==="pulse");this.au.c&&(this.au.loop("room",.4),this.au.loop("drone",.3,1),this.au.muffle(0))},practice(){this.busy||(this.only=!0,this.start(!0))},async start(n){if(this.busy||this.asking)return;let t=this.input,e=this.set;if(this.au.init(),this.au.wake(),t.touch&&e.tilt&&!t.tilt.on){let r=()=>{e.tilt=!1,e.tiltOk=!1,Xs(".set",e),this.say="s_deny"};if(!t.canTilt())r();else if(e.tiltOk){this.asking=!0;let a=await Promise.race([t.askTilt(),new Promise(l=>setTimeout(()=>l(!1),2e4))]);this.asking=!1,a||r()}else return this.ui.sensor({prompts:t.prompts,ask:()=>t.askTilt(),lean:()=>t.lean(),center:()=>t.center(),done:(a,l)=>{a||(r(),l&&(this.say="s_btn")),e.tiltOk=a,Xs(".set",e),this.start(n)}})}this.busy=!0;let i=this.only;this.clip(0);{let r=this.view;r.hideFists(),r.filmFist=null,r.still(),r.bloodHis=0;for(let a of r.hisF)a.u.uBloodH.value=0}this.S.drops.clear(),this.S.cone.visible=!0,this.S.lampK(1),this.quitting=!1,this.skipping=!1,this.noSkip=!1;let s=this.au;if(await s.init(),s.wake(),s.level?.(),this.input.touch){let r=document.documentElement;try{await(r.requestFullscreen?.({navigationUI:"hide"})??0),await screen.orientation?.lock?.("landscape")}catch{}this.fit()}this.ui.close(),this.mode="film",i||(!n||this.save.foe>4)&&(n=!1,this.save=ll(),this.view.clearMe(),this.store());try{let r=!0;if(i||(this.can(),this.strict=!0,n&&(this.tap({type:"show"}),this.skipHint=99),await this.film.opening(n)),i){let a=this.save;this.save=ll(),this.foe=hs[0],this.can(),this.input.enabled=!0;try{await this.fight(await this.film.meet(0,!1))}finally{this.save=a}throw Ur}for(;this.save.foe<5;){let a=this.save;this.foe=hs[a.foe],this.can(),this.input.enabled=!0;let l=await this.film.meet(a.foe,r);a.foe<4&&this.face(hs[a.foe+1].id).catch(()=>{});let o=await this.fight(l);a.slips+=l.stats.slips,a.best=Math.max(a.best,l.stats.best),a.time+=l.t,this.can(),r=o!=="win",o==="win"?(await this.film.win(l,this.last),a.foe++,a.dealt=0,a.eye={L:0,R:0},a.sw=[l.me.sw.L*.5,l.me.sw.R*.5],a.foe<5&&(this.store(),this.can(),this.perk(await this.film.loot()))):(a.dealt=Math.max(0,(l.op.max-l.op.hp)*.45),a.eye={...l.op.eye},a.sw=[l.me.sw.L*.45,l.me.sw.R*.45],this.perk(await this.film.lose(l,this.last))),this.store()}this.can(),await this.film.ending(),this.mode="title",this.film.clean(),this.S.fx.black.value=1,this.ui.end(this.save),this.save=ll(),this.store(),this.busy=!1}catch(r){r!==Ur&&(console.error(r),this.err=r),this.busy=!1,this.quitting=!1,this.only=!1,this.title()}},pads(n){let t=this.input,e=t.touch&&!(this.set.tilt&&t.tilt.on);this.ui.e.pads.classList.toggle("btn",e),this.ui.tog("pads",n&&t.touch)},can(){this.skipping=!1,this.strict=!1,this.lineTap=!1,this.skipHint=0,this.ui.tog("skip",0),this.mode="film",this.F=null,this.input.enabled=!1;for(let n of["hud","pads","pause"])this.ui.tog(n,0);this.les=null,this.ui.lesson(null),this.ui.cue(""),this.ui.tip("")},perk(n){let t=this.save.perks;t[n]=+(t[n]*Jo[n]).toFixed(4),this.save.got[n]=(this.save.got[n]||0)+1,n==="sight"&&(this.save.sw=[0,0])},fight(n){this.F=n,this.mode="fight",this.st=this.sl=null,n.hold=.5,n.ev.length=0,n.me.guard=this.input.guarding();let t=this.ui;t.lag=[1,n.op.hp/n.op.max];for(let e of["hud","pause"])t.tog(e,1);return this.pads(1),this.input.enabled=!0,this.input.center(),this.input.lock(),this.les=null,(this.only||this.save.foe===0&&!this.set.taught)&&(this.les=new jo(this,n,()=>{if(this.les=null,this.set.taught=!0,Xs(".set",this.set),this.only){let e=this.rejFight;this.rejFight=null,this.mode="film",setTimeout(()=>e?.(Ur),0);return}n.hold=2.6,n.ev.length=0,this.ui.sub(xt("l_end")),this.endSay=setTimeout(()=>this.ui.sub(""),2600),this.au.play("hatch",{g:.8,wet:.6}),this.ui.lag=[1,1]}),this.mode="pause",this.input.clear(),this.input.enabled=!1,document.exitPointerLock?.(),t.brief(this.input.touch,this.set.tilt&&this.input.tilt.on,()=>this.resume())),this.say&&!this.les&&(t.tip(xt(this.say)),this.say=null,clearTimeout(this.tipT),this.tipT=setTimeout(()=>t.tip(""),5e3)),n.f.style&&(t.tip(xt("tip_"+n.f.id,{w:xt(this.input.touch?this.set.tilt&&this.input.tilt.on?"w_m":"w_b":"w_c")})),clearTimeout(this.tipT),this.tipT=setTimeout(()=>t.tip(""),6500)),this.au.loop("pulse",.25,1),new Promise((e,i)=>{this.endFight=e,this.rejFight=i})},pause(){this.mode==="fight"&&(this.mode="pause",this.input.clear(),this.input.enabled=!1,document.exitPointerLock?.(),this.ui.pause(),this.au.sleep())},resume(){this.mode==="pause"&&(this.ui.close(),this.mode="fight",this.au.wake(),this.input.enabled=!0,this.input.lock(),this.F&&(this.F.hold=Math.max(this.F.hold,.8)))},quit(){if(this.ui.close(),this.au.wake(),this.mode==="pause"&&this.rejFight){let n=this.rejFight;this.rejFight=null,this.mode="film",n(Ur)}else this.title()},tap(n){if(this.mode!=="film"||this.noSkip||n.repeat)return;if(this.lineTap){let i=this.cur;i&&i.x>.35&&(this.cur=null,i.res());return}let t=this.ui.e.skip,e=this.strict;if(e&&this.skipHint&&n.type==="pointerdown"){let i=t.getBoundingClientRect(),s=26;if(n.clientX<i.left-s||n.clientX>i.right+s||n.clientY<i.top-s||n.clientY>i.bottom+s){this.skipHint=4;return}}if(this.skipHint){this.skipping=!0,this.skipHint=0,this.ui.tog("skip",0);let i=this.cur;i&&(this.cur=null,i.res())}else t.textContent=xt(e?"l_skip":"skip"),t.classList.toggle("b",!!e),this.ui.tog("skip",1),this.skipHint=e?4:2.6},frame(n,t){let e=this.S,i=this.view,s=this.ui;if(this.film.lampOff||e.lamp(this.wt),this.skipHint>0&&(this.skipHint-=n)<=0&&(this.skipHint=0,s.tog("skip",0)),this.mode==="title")this.titleFrame(n);else if(this.mode==="fight")this.fightFrame(n);else if(this.cur){let r=this.cur;r.x=Math.min(r.sec,r.x+n),r.f(r.x,r.x/r.sec,n),r.x>=r.sec&&this.cur===r&&(this.cur=null,r.res())}e.U.uTime.value=this.wt,e.fx.time.value=performance.now()/1e3%1e3,this.mode!=="pause"&&this.mode!=="title"&&!this.dry&&(this.auto.pre(),e.render(n),this.auto.post()),this.mode!=="title"?this.auto.tick(t,this.mode==="fight"):this.auto.clock(t)},clip(n){let t=this.ui.e.clip;if(this.ui.tog("clip",n),!n){t.pause();return}if(!t.src&&!t.children.length){let e=(s,r)=>{let a=document.createElement("source");a.src=s,a.type=r,t.append(a)};/slow-2g|2g|3g/.test(navigator.connection?.effectiveType||"")||navigator.connection?.saveData||(e("assets/title-av1.mp4",'video/mp4; codecs="av01.0.08M.08"'),e("assets/title.mp4","video/mp4")),t.load()}t.currentTime=0,t.play?.().catch(()=>{}),this.clipT=9},titleFrame(){this.S.fx.black.value=1,this.S.fx.white.value=0;let n=this.ui.e.clip,t=1.5;if(n.paused||this.ui.sheet==="end")return;let e=n.currentTime;e<this.clipT?this.clipT=e:this.clipT<t&&e>=t?(this.clipT=e,this.au.hit("hook","cheekL",.9,{slow:.5,g:.34,hurt:.5,wet:.7})):this.clipT=e},fightFrame(n){let t=this.F,e=this.view,i=this.ui,s=this.input.poll(n);t.lean(s.lean),t.step_(s.back),t.me.guard=this.input.guarding();let r=1;this.sl?.t>0&&(this.sl.t-=n,r=this.sl.s+(1-this.sl.s)*(1-Q(0,.16,this.sl.t))),this.st&&(this.st.d>0?this.st.d-=n:this.st.t>0&&(this.st.t-=n,r=Math.min(r,this.st.s)));let a=n*r;for(let h=a;h>1e-6&&(t.step(Math.min(.02,h)),!t.over);h-=.02);for(let h of t.ev.splice(0))h.type==="ko"?this.last=h:h.type==="hit"&&h.who==="me"&&(this.lastHit=h),this.cueEvent(h),e.event(h,t,this.api),this.les?.event(h);this.world(a),e.frame(a,n,t),i.hud(t,n),this.les?.frame(n),this.hints(t,n);let l=Math.max(1-t.me.hp/100,1-t.op.hp/t.op.max);this.pl=(this.pl||0)-n,this.pl<0&&(this.pl=.7,this.au.loop("pulse",.2+.55*l,1),this.au.loop("murmur",.2+.35*l),t.me.hp<34&&this.au.play("heart",{g:.9,wet:0}));let o=this.S.crowd.material.uniforms.uExc;if(o.value=Math.max(.25*l,o.value-n*.5),t.over){let h=this.endFight;this.endFight=null,this.rejFight=null,this.mode="film",this.input.enabled=!1,i.cue(""),i.tip(""),i.tog("pads",0),i.tog("pause",0),h?.(t.over)}},cueEvent(n){let t=this.save;if(n.type==="tele"&&!n.feint&&(this.les?this.les.id!=="guard":t.cues<9&&t.foe===0||n.kind==="smash"&&t.cues<14)){t.cues++;let e=this.les?.id==="back"?["cueS","c"]:n.kind==="hook"?n.hand>0?["cueL","l"]:["cueR","r"]:["cueA","c"];this.cueT={k:e[0],c:e[1],t:n.dur*.28,l:n.dur*.72+.1}}n.type==="slip"&&(this.cueT=n.perfect&&(t.hitCue=(t.hitCue||0)+1)<6?{k:"cueHit",c:"c",t:0,l:.8}:null),n.type==="hit"&&(n.who==="op"&&this.ui.combo(n.combo),this.cueT=null)},hints(n,t){let e=this.ui,i=this.cueT;n.me.wob>0?e.cue(xt("cueB"),(n.me.wobS>0?"l":"r")+" w"):i?(i.t-=t,i.t<=0&&(e.cue(xt(i.k),i.c),(i.l-=t)<0&&(this.cueT=null))):e.cue("")}};nc.boot().catch(n=>{console.error(n),nc.err=n,nc.ui?.fail?.()});
