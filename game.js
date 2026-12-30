var kc=0,kl=1,Bc=2;var hr=1,zc=2,Ps=3,Xi=0,Oe=1,ke=2,Jn=0,Is=1,jn=2,Bl=3,zl=4,En=5;var Yi=100,Vc=101,Gc=102,Hc=103,Ga=104,cr=200,Di=201,Ha=202,Wc=203,ur=204,dr=205,qc=206,Xc=207,Yc=208,Kc=209,Zc=210,$c=211,Jc=212,jc=213,Qc=214,da=0,fa=1,pa=2,Ms=3,ma=4,ga=5,va=6,xa=7,Vl=0,tu=1,eu=2,Ki=0,Gl=1,Hl=2,Wl=3,ql=4,Xl=5,Yl=6,Kl=7;var Zl=300,un=301,Cn=302,fr=303,pr=304,bs=1e3,zi=1001,_a=1002,ue=1003,Wa=1004;var $l=1005;var Re=1006,iu=1007;var dn=1008;var ri=1009,Jl=1010,jl=1011,Rn=1012,qa=1013,di=1014,oi=1015,Ze=1016,Xa=1017,Ya=1018,Qn=1020,Ql=35902,mr=35899,th=1021,gr=1022,Ne=1023,Gi=1026,Zi=1027,ts=1028,Ka=1029,Pn=1030,Za=1031;var Ls=1033,vr=33776,xr=33777,_r=33778,yr=33779,$a=35840,Ja=35841,ja=35842,Qa=35843,to=36196,eo=37492,io=37496,no=37488,so=37489,Mr=37490,ro=37491,ao=37808,oo=37809,lo=37810,ho=37811,co=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,vo=37818,xo=37819,_o=37820,yo=37821,Mo=36492,bo=36494,So=36495,wo=36283,To=36284,br=36285,Ao=36286;var Ks=2300,ya=2301,ca=2302,Il=2303,Ll=2400,Nl=2401,Dl=2402;var nu=3200;var eh=0,su=1,fn="",si="srgb",Wn="srgb-linear",Zs="linear",le="srgb";var ua=7680;var ru=519,au=512,ou=513,lu=514,ih=515,hu=516,cu=517,nh=518,sh=519,uu=35044;var ei="300 es",_i=2e3,$s=2001;function Gd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Wd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function du(){let n=Js("canvas");return n.style.display="block",n}var dc={},Ss=null;function rh(...n){let t="THREE."+n.shift();Ss?Ss("log",t,...n):console.log(t,...n)}function fu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=fu(n);let t="THREE."+n.shift();if(Ss)Ss("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Dt(...n){n=fu(n);let t="THREE."+n.shift();if(Ss)Ss("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vi(...n){let t=n.join(" ");t in dc||(dc[t]=!0,Ut(...n))}function pu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var mu={[da]:da,[pa]:va,[ma]:ma,[Ms]:ga,[fa]:fa,[va]:pa,[xa]:xa,[ga]:Ms},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,Ma=180/Math.PI;function Sr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function qd(n,t){return(n%t+t)%t}function hl(n,t,e){return(1-e)*n+e*t}function Eo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ah(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Yd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var uh=class uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uh.prototype.isVector2=!0;var Bt=uh,Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],v=r[a+2],x=r[a+3];if(d!==x||l!==u||h!==p||c!==v){let m=l*u+h*p+c*v+d*x;m<0&&(u=-u,p=-p,v=-v,x=-x,m=-m);let g=1-o;if(m<.9995){let A=Math.acos(m),E=Math.sin(A);g=Math.sin(g*A)/E,o=Math.sin(o*A)/E,l=l*g+u*o,h=h*g+p*o,c=c*g+v*o,d=d*g+x*o}else{l=l*g+u*o,h=h*g+p*o,c=c*g+v*o,d=d*g+x*o;let A=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=A,h*=A,c*=A,d*=A}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+c*d+l*p-h*u,t[e+1]=l*v+c*u+h*d-o*p,t[e+2]=h*v+c*p+o*u-l*d,t[e+3]=c*v-o*d-l*u-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*p*v,this._y=h*p*d-u*c*v,this._z=h*c*v+u*p*d,this._w=h*c*d-u*p*v;break;case"YXZ":this._x=u*c*d+h*p*v,this._y=h*p*d-u*c*v,this._z=h*c*v-u*p*d,this._w=h*c*d+u*p*v;break;case"ZXY":this._x=u*c*d-h*p*v,this._y=h*p*d+u*c*v,this._z=h*c*v+u*p*d,this._w=h*c*d-u*p*v;break;case"ZYX":this._x=u*c*d-h*p*v,this._y=h*p*d+u*c*v,this._z=h*c*v-u*p*d,this._w=h*c*d+u*p*v;break;case"YZX":this._x=u*c*d+h*p*v,this._y=h*p*d+u*c*v,this._z=h*c*v-u*p*d,this._w=h*c*d-u*p*v;break;case"XZY":this._x=u*c*d-h*p*v,this._y=h*p*d-u*c*v,this._z=h*c*v+u*p*d,this._w=h*c*d+u*p*v;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),c=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*h+a*d-o*c,this.y=i+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;var B=dh,cl=new B,fc=new Fe,fh=class fh{constructor(t,e,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],p=i[5],v=i[8],x=s[0],m=s[3],g=s[6],A=s[1],E=s[4],M=s[7],_=s[2],b=s[5],f=s[8];return r[0]=a*x+o*A+l*_,r[3]=a*m+o*E+l*b,r[6]=a*g+o*M+l*f,r[1]=h*x+c*A+d*_,r[4]=h*m+c*E+d*b,r[7]=h*g+c*M+d*f,r[2]=u*x+p*A+v*_,r[5]=u*m+p*E+v*b,r[8]=u*g+p*M+v*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,u=o*l-c*r,p=h*r-a*l,v=e*d+i*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=d*x,t[1]=(s*h-c*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var Ft=fh,ul=new Ft,pc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let n={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=ln(s.r),s.g=ln(s.g),s.b=ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wn]:{primaries:t,whitePoint:i,transfer:Zs,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:le,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}var te=Kd();function ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=Js("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ln(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ln(e[i]/255)*255):e[i]=ln(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dl(s[a].image)):r.push(dl(s[a]))}else r=dl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var $d=0,fl=new B,ti=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=Re,a=dn,o=Ne,l=ri,h=n.DEFAULT_ANISOTROPY,c=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Sr(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Zl;ti.DEFAULT_ANISOTROPY=1;var ph=class ph{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],p=l[5],v=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(v+m)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,M=(p+1)/2,_=(g+1)/2,b=(c+u)/4,f=(d+x)/4,y=(v+m)/4;return E>M&&E>_?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=f/i):M>_?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=y/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=f/r,s=y/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-v)*(m-v)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(d-x)/A,this.z=(u-c)/A,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ph.prototype.isVector4=!0;var re=ph,Sa=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Me=class extends Sa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qn=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,i,s,r,a,o,l,h,c,d,u,p,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,c,d,u,p,v,x,m)}set(t,e,i,s,r,a,o,l,h,c,d,u,p,v,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=u,g[3]=p,g[7]=v,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,p=a*d,v=o*c,x=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=p+v*h,e[5]=u-x*h,e[9]=-o*l,e[2]=x-u*h,e[6]=v+p*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,p=l*d,v=h*c,x=h*d;e[0]=u+x*o,e[4]=v*o-p,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=p*o-v,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,p=l*d,v=h*c,x=h*d;e[0]=u-x*o,e[4]=-a*d,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*c,e[9]=x-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,p=a*d,v=o*c,x=o*d;e[0]=l*c,e[4]=v*h-p,e[8]=u*h+x,e[1]=l*d,e[5]=x*h+u,e[9]=p*h-v,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*h,v=o*l,x=o*h;e[0]=l*c,e[4]=x-u*d,e[8]=v*d+p,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*d+v,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,p=a*h,v=o*l,x=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+x,e[5]=a*c,e[9]=p*d-v,e[2]=v*d-p,e[6]=o*c,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,jd)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),vn.crossVectors(i,hi),vn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),vn.crossVectors(i,hi)),vn.normalize(),Or.crossVectors(hi,vn),s[0]=vn.x,s[4]=Or.x,s[8]=hi.x,s[1]=vn.y,s[5]=Or.y,s[9]=hi.y,s[2]=vn.z,s[6]=Or.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],p=i[13],v=i[2],x=i[6],m=i[10],g=i[14],A=i[3],E=i[7],M=i[11],_=i[15],b=s[0],f=s[4],y=s[8],P=s[12],S=s[1],C=s[5],D=s[9],I=s[13],L=s[2],O=s[6],z=s[10],k=s[14],J=s[3],q=s[7],Q=s[11],ft=s[15];return r[0]=a*b+o*S+l*L+h*J,r[4]=a*f+o*C+l*O+h*q,r[8]=a*y+o*D+l*z+h*Q,r[12]=a*P+o*I+l*k+h*ft,r[1]=c*b+d*S+u*L+p*J,r[5]=c*f+d*C+u*O+p*q,r[9]=c*y+d*D+u*z+p*Q,r[13]=c*P+d*I+u*k+p*ft,r[2]=v*b+x*S+m*L+g*J,r[6]=v*f+x*C+m*O+g*q,r[10]=v*y+x*D+m*z+g*Q,r[14]=v*P+x*I+m*k+g*ft,r[3]=A*b+E*S+M*L+_*J,r[7]=A*f+E*C+M*O+_*q,r[11]=A*y+E*D+M*z+_*Q,r[15]=A*P+E*I+M*k+_*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],p=t[14],v=t[3],x=t[7],m=t[11],g=t[15],A=l*p-h*u,E=o*p-h*d,M=o*u-l*d,_=a*p-h*c,b=a*u-l*c,f=a*d-o*c;return e*(x*A-m*E+g*M)-i*(v*A-m*_+g*b)+s*(v*E-x*_+g*f)-r*(v*M-x*b+m*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],p=t[11],v=t[12],x=t[13],m=t[14],g=t[15],A=e*o-i*a,E=e*l-s*a,M=e*h-r*a,_=i*l-s*o,b=i*h-r*o,f=s*h-r*l,y=c*x-d*v,P=c*m-u*v,S=c*g-p*v,C=d*m-u*x,D=d*g-p*x,I=u*g-p*m,L=A*I-E*D+M*C+_*S-b*P+f*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return t[0]=(o*I-l*D+h*C)*O,t[1]=(s*D-i*I-r*C)*O,t[2]=(x*f-m*b+g*_)*O,t[3]=(u*b-d*f-p*_)*O,t[4]=(l*S-a*I-h*P)*O,t[5]=(e*I-s*S+r*P)*O,t[6]=(m*M-v*f-g*E)*O,t[7]=(c*f-u*M+p*E)*O,t[8]=(a*D-o*S+h*y)*O,t[9]=(i*S-e*D-r*y)*O,t[10]=(v*b-x*M+g*A)*O,t[11]=(d*M-c*b-p*A)*O,t[12]=(o*P-a*C-l*y)*O,t[13]=(e*C-i*P+s*y)*O,t[14]=(x*E-v*_-m*A)*O,t[15]=(c*_-d*E+u*A)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,u=r*h,p=r*c,v=r*d,x=a*c,m=a*d,g=o*d,A=l*h,E=l*c,M=l*d,_=i.x,b=i.y,f=i.z;return s[0]=(1-(x+g))*_,s[1]=(p+M)*_,s[2]=(v-E)*_,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(u+g))*b,s[6]=(m+A)*b,s[7]=0,s[8]=(v+E)*f,s[9]=(m-A)*f,s[10]=(1-(u+x))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let h=1/a,c=1/o,d=1/l;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=c,Ai.elements[5]*=c,Ai.elements[6]*=c,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,e.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=_i,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),v,x;if(l)v=r/(a-r),x=a*r/(a-r);else if(o===_i)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===$s)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=_i,l=!1){let h=this.elements,c=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),v,x;if(l)v=1/(a-r),x=a/(a-r);else if(o===_i)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===$s)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Va.prototype.isMatrix4=!0;var zt=Va,ls=new B,Ai=new zt,Jd=new B(0,0,0),jd=new B(1,1,1),vn=new B,Or=new B,hi=new B,gc=new zt,vc=new Fe,qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qd=0,xc=new B,hs=new Fe,en=new zt,kr=new B,Ws=new B,tf=new B,ef=new Fe,_c=new B(1,0,0),yc=new B(0,1,0),Mc=new B(0,0,1),bc={type:"added"},nf={type:"removed"},cs={type:"childadded",child:null},pl={type:"childremoved",child:null},ml=!0,gl=!0,Li=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new qe,i=new Fe,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new Ft}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=ml,this.matrixWorldAutoUpdate=gl,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kr.copy(t):kr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Ws,kr,this.up):en.lookAt(kr,Ws,this.up),this.quaternion.setFromRotationMatrix(en),s&&(en.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(en),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),cs.child=t,this.dispatchEvent(cs),cs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nf),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ml=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gl=t}};Li.DEFAULT_UP=new B(0,1,0);var Ii=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},sf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,v=.005;h.inputState.pinching&&u>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=qd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=vl(a,r,t+1/3),this.g=vl(a,r,t),this.b=vl(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=gu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ln(t.r),this.g=ln(t.g),this.b=ln(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return te.workingToColorSpace(Qe.copy(this),t),Math.round($t(Qe.r*255,0,255))*65536+Math.round($t(Qe.g*255,0,255))*256+Math.round($t(Qe.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=si){te.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Bn),Ei.s===0&&(Ei.h=Bn.h),Bn.s===0&&(Bn.h=Ei.h);let i=hl(Ei.h,Bn.h,e),s=hl(Ei.s,Bn.s,e),r=hl(Ei.l,Bn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ie;ie.NAMES=gu;var hn=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new B,nn=new B,xl=new B,sn=new B,us=new B,ds=new B,Sc=new B,_l=new B,yl=new B,Ml=new B,bl=new re,Sl=new re,wl=new re,Qs=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),nn.subVectors(i,e),xl.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(nn),l=Ci.dot(xl),h=nn.dot(nn),c=nn.dot(xl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(h*l-o*c)*u,v=(a*c-o*l)*u;return r.set(1-p-v,v,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(a,sn.y),l.addScaledVector(o,sn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return bl.setScalar(0),Sl.setScalar(0),wl.setScalar(0),bl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,i),wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(wl,r.z),a}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),nn.subVectors(t,e),Ci.cross(nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Ci.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,i),ds.subVectors(r,i),_l.subVectors(t,i);let l=us.dot(_l),h=ds.dot(_l);if(l<=0&&h<=0)return e.copy(i);yl.subVectors(t,s);let c=us.dot(yl),d=ds.dot(yl);if(c>=0&&d<=c)return e.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(us,a);Ml.subVectors(t,r);let p=us.dot(Ml),v=ds.dot(Ml);if(v>=0&&p<=v)return e.copy(r);let x=p*h-l*v;if(x<=0&&h>=0&&v<=0)return o=h/(h-v),e.copy(i).addScaledVector(ds,o);let m=c*v-p*d;if(m<=0&&d-c>=0&&p-v>=0)return Sc.subVectors(r,s),o=(d-c)/(d-c+(p-v)),e.copy(s).addScaledVector(Sc,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Br.copy(i.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qs),zr.subVectors(this.max,qs),fs.subVectors(t.a,qs),ps.subVectors(t.b,qs),ms.subVectors(t.c,qs),!Tl(rf,fs,ps,ms,zr)))return!1;xn.subVectors(ps,fs),_n.subVectors(ms,ps),zn.subVectors(fs,ms);let e=[0,-xn.z,xn.y,0,-_n.z,_n.y,0,-zn.z,zn.y,xn.z,0,-xn.x,_n.z,0,-_n.x,zn.z,0,-zn.x,-xn.y,xn.x,0,-_n.y,_n.x,0,-zn.y,zn.x,0];return Tl(e,fs,ps,ms,zr)?(Vr.crossVectors(xn,_n),e=[Vr.x,Vr.y,Vr.z],Tl(e,fs,ps,ms,zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new B,new B,new B,new B,new B,new B,new B,new B],Ri=new B,Br=new Mn,fs=new B,ps=new B,ms=new B,xn=new B,_n=new B,zn=new B,qs=new B,zr=new B,Vr=new B,Vn=new B,rf=[1,0,0,0,1,0,0,0,1];function Tl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vn.fromArray(n,r);let o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),l=t.dot(Vn),h=e.dot(Vn),c=i.dot(Vn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Le=new B,Gr=new Bt,af=0,ee=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.array)}};var tr=class extends ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var er=class extends ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},of=new Mn,Xs=new B,Al=new B,Xn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):of.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Al)),this.expandByPoint(Xs.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lf=0,xi=new zt,El=new Li,gs=new B,ci=new Mn,Ys=new Mn,ki=new B,Hr=new B,Wr=new B,Ce=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gd(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,ci.min),Wr.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(ci.min,Ys.min),Wr.addVectors(ci.max,Ys.max),ci.expandByPoint(Hr),ci.expandByPoint(Wr)):(ci.expandByPoint(Ys.min),ci.expandByPoint(Ys.max))}ci.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ki.fromBufferAttribute(o,h),l&&(gs.fromBufferAttribute(t,h),ki.add(gs)),s=Math.max(s,i.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ee(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;let c=new B,d=new B,u=new B,p=new Bt,v=new Bt,x=new Bt,m=new B,g=new B;function A(P,S,C){h[P]=h[S]=h[C]=1,c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,S),u.fromBufferAttribute(i,C),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,S),x.fromBufferAttribute(r,C),d.sub(c),u.sub(c),v.sub(p),x.sub(p);let D=1/(v.x*x.y-x.x*v.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(D),g.copy(u).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(D),o[P].add(m),o[S].add(m),o[C].add(m),l[P].add(g),l[S].add(g),l[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,S=E.length;P<S;++P){let C=E[P],D=C.start,I=C.count;for(let L=D,O=Math.min(t.count,D+I);L<O;L+=3)A(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new B,_=new B,b=new B,f=new B;function y(P){b.fromBufferAttribute(s,P),f.copy(b);let S=o[P];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),_.crossVectors(f,S);let D=_.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,S=i.count;P<S;++P)h[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,d=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),p=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*c;for(let g=0;g<c;g++)u[v++]=h[p++]}return new ee(u,c,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cl=new B,hf=new B,cf=new Ft,Pi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Cl.subVectors(i,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Cl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cf.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uf=0,bn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Is,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ur,this.blendDst=dr,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var an=new B,Rl=new B,qr=new B,Xr=new B,ir=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rl.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),Xr.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qr),o=Xr.dot(this.direction),l=-Xr.dot(qr),h=Xr.lengthSq(),c=Math.abs(1-a*a),d,u,p,v;if(c>0)if(d=a*l-o,u=a*o-l,v=r*c,d>=0)if(u>=-v)if(u<=v){let x=1/c;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u<=-v?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h):u<=v?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rl).addScaledVector(qr,u),p}intersectSphere(t,e){if(t.radius<0)return null;an.subVectors(t.center,this.origin);let i=an.dot(this.direction),s=an.dot(an)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,v=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,A=i.y-a.y,E=i.z-a.z,M=Math.abs(l),_=Math.abs(h),b=Math.abs(c),f,y,P,S,C,D,I,L,O,z,k,J;if(M>=_&&M>=b?(P=l,D=d,O=v,J=g,l>=0?(f=h,y=c,S=u,C=p,I=x,L=m,z=A,k=E):(f=c,y=h,S=p,C=u,I=m,L=x,z=E,k=A)):_>=b?(P=h,D=u,O=x,J=A,h>=0?(f=c,y=l,S=p,C=d,I=m,L=v,z=E,k=g):(f=l,y=c,S=d,C=p,I=v,L=m,z=g,k=E)):(P=c,D=p,O=m,J=E,c>=0?(f=l,y=h,S=d,C=u,I=v,L=x,z=g,k=A):(f=h,y=l,S=u,C=d,I=x,L=v,z=A,k=g)),P===0)return null;let q=f/P,Q=y/P,ft=1/P,Mt=S-q*D,Wt=C-Q*D,Z=I-q*O,pt=L-Q*O,yt=z-q*J,Ct=k-Q*J,xt=yt*pt-Ct*Z,Vt=Mt*Ct-Wt*yt,Pe=Z*Wt-pt*Mt;if(s){if(xt<0||Vt<0||Pe<0)return null}else if((xt<0||Vt<0||Pe<0)&&(xt>0||Vt>0||Pe>0))return null;let It=xt+Vt+Pe;if(It===0)return null;let he=ft*(xt*D+Vt*O+Pe*J);return(It>0?he<0:he>0)?null:this.at(he/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ta=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wc=new zt,Gn=new ir,Yr=new Xn,Tc=new B,Kr=new B,Zr=new B,$r=new B,Ac=new B,Ec=new B,Cc=new B,Jr=new Bt,jr=new Bt,Qr=new Bt,Pl=new re,ta=new re,Rc=new B,ea=new B,de=class extends Li{constructor(t=new Ce,e=new Ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let h=0,c=a.length;h<c;h++){let d=l[h];d!==0&&(Pl.fromBufferAttribute(a[h],e),o?ta.addScaledVector(Pl,d):ta.addScaledVector(Pl.sub(i),d))}i.add(ta)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(Yr.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Yr,Tc)===null||Gn.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(wc.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(wc),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let m=u[v],g=a[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,_=E;M<_;M+=3){let b=o.getX(M),f=o.getX(M+1),y=o.getX(M+2);s=ia(this,g,t,i,h,c,d,b,f,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=v,g=x;m<g;m+=3){let A=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=ia(this,a,t,i,h,c,d,A,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let m=u[v],g=a[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,_=E;M<_;M+=3){let b=M,f=M+1,y=M+2;s=ia(this,g,t,i,h,c,d,b,f,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=v,g=x;m<g;m+=3){let A=m,E=m+1,M=m+2;s=ia(this,a,t,i,h,c,d,A,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function df(n,t,e,i,s,r,a,o){let l;if(t.side===Oe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(ea);return h<e.near||h>e.far?null:{distance:h,point:ea.clone(),object:n}}function ia(n,t,e,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Kr),n.getVertexAttribute("position",l,Zr),n.getVertexAttribute("position",h,$r);let c=df(n,t,e,i,Kr,Zr,$r,Rc);if(c){let d=new B;Qs.getBarycoord(Rc,Kr,Zr,$r,d),s&&(n.getVertexAttribute("uv",o,Jr),n.getVertexAttribute("uv",l,jr),n.getVertexAttribute("uv",h,Qr),c.uv=new Bt().addScaledVector(Jr,d.x).addScaledVector(jr,d.y).addScaledVector(Qr,d.z)),r&&(n.getVertexAttribute("uv1",o,Jr),n.getVertexAttribute("uv1",l,jr),n.getVertexAttribute("uv1",h,Qr),c.uv1=new Bt().addScaledVector(Jr,d.x).addScaledVector(jr,d.y).addScaledVector(Qr,d.z)),a&&(n.getVertexAttribute("normal",o,Ac),n.getVertexAttribute("normal",l,Ec),n.getVertexAttribute("normal",h,Cc),c.normal=new B().addScaledVector(Ac,d.x).addScaledVector(Ec,d.y).addScaledVector(Cc,d.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new B,materialIndex:0};Qs.getNormal(Kr,Zr,$r,u.normal),c.face=u,c.barycoord=d}return c}var Yn=class extends ti{constructor(t=null,e=1,i=1,s,r,a,o,l,h=ue,c=ue,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class extends ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Hn=new Xn,ff=new Bt(.5,.5),na=new B,Kn=class{constructor(t=new Pi,e=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],p=r[7],v=r[8],x=r[9],m=r[10],g=r[11],A=r[12],E=r[13],M=r[14],_=r[15];if(s[0].setComponents(h-a,p-c,g-v,_-A).normalize(),s[1].setComponents(h+a,p+c,g+v,_+A).normalize(),s[2].setComponents(h+o,p+d,g+x,_+E).normalize(),s[3].setComponents(h-o,p-d,g-x,_-E).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(h-l,p-u,g-m,_-M).normalize();else if(s[4].setComponents(h-l,p-u,g-m,_-M).normalize(),e===_i)s[5].setComponents(h+l,p+u,g+m,_+M).normalize();else if(e===$s)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){Hn.center.set(0,0,0);let e=ff.distanceTo(t.center);return Hn.radius=.7071067811865476+e,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pc=new zt,Aa=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Kn),i[s].setFromProjectionMatrix(Pc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Kn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ea=class extends bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ic=new zt,Ul=new ir,sa=new Xn,ra=new B,As=class extends Li{constructor(t=new Ce,e=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Ic.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(Ic);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=u,x=p;v<x;v++){let m=h.getX(v);ra.fromBufferAttribute(d,m),Lc(ra,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=u,x=p;v<x;v++)ra.fromBufferAttribute(d,v),Lc(ra,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(n,t,e,i,s,r,a){let o=Ul.distanceSqToPoint(n);if(o<e){let l=new B;Ul.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var nr=class extends ti{constructor(t=[],e=un,i,s,r,a,o,l,h,c){super(t,e,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ni=class extends ti{constructor(t,e,i=di,s,r,a,o=ue,l=ue,h,c=Gi,d=1){if(c!==Gi&&c!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sr=class extends Ni{constructor(t,e=di,i=un,s,r,a=ue,o=ue,l,h=Gi){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,i,s,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rr=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Es=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,p=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(d,2));function v(x,m,g,A,E,M,_,b,f,y,P){let S=M/f,C=_/y,D=M/2,I=_/2,L=b/2,O=f+1,z=y+1,k=0,J=0,q=new B;for(let Q=0;Q<z;Q++){let ft=Q*C-I;for(let Mt=0;Mt<O;Mt++){let Wt=Mt*S-D;q[x]=Wt*A,q[m]=ft*E,q[g]=L,h.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=b>0?1:-1,c.push(q.x,q.y,q.z),d.push(Mt/f),d.push(1-Q/y),k+=1}}for(let Q=0;Q<y;Q++)for(let ft=0;ft<f;ft++){let Mt=u+ft+O*Q,Wt=u+ft+O*(Q+1),Z=u+(ft+1)+O*(Q+1),pt=u+(ft+1)+O*Q;l.push(Mt,Wt,pt),l.push(Wt,Z,pt),J+=6}o.addGroup(p,J,P),p+=J,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cs=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],p=[],v=0,x=[],m=i/2,g=0;A(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2));function A(){let M=new B,_=new B,b=0,f=(e-t)/i;for(let y=0;y<=r;y++){let P=[],S=y/r,C=S*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,L=I*l+o,O=Math.sin(L),z=Math.cos(L);_.x=C*O,_.y=-S*i+m,_.z=C*z,d.push(_.x,_.y,_.z),M.set(O,f,z).normalize(),u.push(M.x,M.y,M.z),p.push(I,1-S),P.push(v++)}x.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let S=x[P][y],C=x[P+1][y],D=x[P+1][y+1],I=x[P][y+1];(t>0||P!==0)&&(c.push(S,C,I),b+=3),(e>0||P!==r-1)&&(c.push(C,D,I),b+=3)}h.addGroup(g,b,0),g+=b}function E(M){let _=v,b=new Bt,f=new B,y=0,P=M===!0?t:e,S=M===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),v++;let C=v;for(let D=0;D<=s;D++){let L=D/s*l+o,O=Math.cos(L),z=Math.sin(L);f.x=P*z,f.y=m*S,f.z=P*O,d.push(f.x,f.y,f.z),u.push(0,S,0),b.x=O*.5+.5,b.y=z*.5*S+.5,p.push(b.x,b.y),v++}for(let D=0;D<s;D++){let I=_+D,L=C+D;M===!0?c.push(L,L+1,I):c.push(L+1,L,I),y+=3}h.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wi=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,d=t/o,u=e/l,p=[],v=[],x=[],m=[];for(let g=0;g<c;g++){let A=g*u-a;for(let E=0;E<h;E++){let M=E*d-r;v.push(M,-A,0),x.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<o;A++){let E=A+h*g,M=A+h*(g+1),_=A+1+h*(g+1),b=A+1+h*g;p.push(E,M,b),p.push(M,_,b)}this.setIndex(p),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zn=class n extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new B,u=new B,p=[],v=[],x=[],m=[];for(let g=0;g<=i;g++){let A=[],E=g/i,M=a+E*o,_=t*Math.cos(M),b=Math.sqrt(t*t-_*_),f=0;g===0&&a===0?f=.5/e:g===i&&l===Math.PI&&(f=-.5/e);for(let y=0;y<=e;y++){let P=y/e,S=s+P*r;d.x=-b*Math.cos(S),d.y=_,d.z=b*Math.sin(S),v.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(P+f,1-E),A.push(h++)}c.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){let E=c[g][A+1],M=c[g][A],_=c[g+1][A],b=c[g+1][A+1];(g!==0||a>0)&&p.push(E,M,b),(g!==i-1||l<Math.PI)&&p.push(M,_,b)}this.setIndex(p),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Nc(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Nc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ii(n){let t={};for(let e=0;e<n.length;e++){let i=es(n[e]);for(let s in i)t[s]=i[s]}return t}function Nc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function oh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var vu={clone:es,merge:ii},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qi=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ie().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ke=class extends qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ca=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function aa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Sn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Sn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,o=2*e-i;break;case Dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:a=t,l=2*i-e;break;case Dl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(i-e)/(s-e),x=v*v,m=x*v,g=-u*m+2*u*x-u*v,A=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*v+1,E=(-1-p)*m+(1.5+p)*x+.5*v,M=p*m-p*x;for(let _=0;_!==o;++_)r[_]=g*a[c+_]+A*a[h+_]+E*a[l+_]+M*a[d+_];return r}},Ia=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(s-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},La=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends Sn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let v=(i-e)/(s-e),x=1-v;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[l+m]*v;return r}let u=o*2,p=t-1;for(let v=0;v!==o;++v){let x=a[h+v],m=a[l+v],g=p*u+v*2,A=d[g],E=d[g+1],M=t*u+v*2,_=c[M],b=c[M+1],f=xf(i,e,A,_,s);r[v]=xu(f,x,E,b,m)}return r}};function xu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function vf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function xf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=xu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=vf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),aa(t.settings)&&(i.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break;case Il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;aa(this.settings)&&(Dc(this.settings.inTangents,t),Dc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;aa(this.settings)&&(Uc(this.settings.inTangents,t),Uc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Dt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let v=0;v!==i;++v){let x=e[d+v];if(x!==e[u+v]||x!==e[p+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Uc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=ya;var wn=class extends ui{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="bool";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Ks;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Da.prototype.ValueTypeName="color";var Ua=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Fe.slerpFlat(r,0,a,h-o,a,h,l);return r}},ar=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends ui{constructor(t,e,i){super(t,e,i)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Ks;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Oa.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],v=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new ka,Ba=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=new B,la=new Fe,Bi=new B,or=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(oa,la,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yn=new B,Fc=new Bt,Oc=new Bt,We=class extends or{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yn.x,yn.y).multiplyScalar(-t/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-t/yn.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Oc),e.subVectors(Oc,Fc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ll*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var An=class extends or{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var $n=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xs=-90,_s=1,Rs=class extends Li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new We(xs,_s,t,e);r.layers=this.layers,this.add(r);let a=new We(xs,_s,t,e);a.layers=this.layers,this.add(a);let o=new We(xs,_s,t,e);o.layers=this.layers,this.add(o);let l=new We(xs,_s,t,e);l.layers=this.layers,this.add(l);let h=new We(xs,_s,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},za=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lh="\\[\\]\\.:\\/",_f=new RegExp("["+lh+"]","g"),hh="[^"+lh+"]",yf="[^"+lh.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",hh),bf=/(WCOD+)?/.source.replace("WCOD",yf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Tf=new RegExp("^"+Mf+bf+Sf+wf+"$"),Af=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Fl=class{constructor(t,e,i){let s=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_f,"")}static parseTrackName(t){let e=Tf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Af.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(i)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Fl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var mh=class mh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};mh.prototype.isMatrix2=!0;var Ol=mh;var on=Ef();function Ef(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Cf(n){Math.abs(n)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),n=$t(n,-65504,65504),on.floatView[0]=n;let t=on.uint32View[0],e=t>>23&511;return on.baseTable[e]+((t&8388607)>>on.shiftTable[e])}function Rf(n){let t=n>>10;return on.uint32View[0]=on.mantissaTable[on.offsetTable[t]+(n&1023)]+on.exponentTable[t],on.floatView[0]}var lr=class{static toHalfFloat(t){return Cf(t)}static fromHalfFloat(t){return Rf(t)}};function ch(n,t,e,i){let s=Pf(i);switch(e){case th:return n*t;case ts:return n*t/s.components*s.byteLength;case Ka:return n*t/s.components*s.byteLength;case Pn:return n*t*2/s.components*s.byteLength;case Za:return n*t*2/s.components*s.byteLength;case gr:return n*t*3/s.components*s.byteLength;case Ne:return n*t*4/s.components*s.byteLength;case Ls:return n*t*4/s.components*s.byteLength;case vr:case xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _r:case yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Qa:return Math.max(n,16)*Math.max(t,8)/4;case $a:case ja:return Math.max(n,8)*Math.max(t,8)/2;case to:case eo:case no:case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case io:case Mr:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case go:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mo:case bo:case So:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wo:case To:return Math.ceil(n/4)*Math.ceil(t/4)*8;case br:case Ao:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(n){switch(n){case ri:case Jl:return{byteLength:1,components:1};case Rn:case jl:case Ze:return{byteLength:2,components:1};case Xa:case Ya:return{byteLength:2,components:4};case di:case qa:case oi:return{byteLength:4,components:1};case Ql:case mr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Lf(n){let t=new WeakMap;function e(l,h){let c=l.array,d=l.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,c,d),l.onUploadCallback();let v;if(c instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=n.HALF_FLOAT;else if(c instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=n.SHORT;else if(c instanceof Uint32Array)v=n.UNSIGNED_INT;else if(c instanceof Int32Array)v=n.INT;else if(c instanceof Int8Array)v=n.BYTE;else if(c instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,c){let d=h.array,u=h.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,d);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){let x=u[p],m=u[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let v=0,x=u.length;v<x;v++){let m=u[v];n.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ANISOTROPY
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Nf,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:kf,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:Vf,batching_vertex:Gf,begin_vertex:Hf,beginnormal_vertex:Wf,bsdfs:qf,iridescence_fragment:Xf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Jf,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:tp,color_vertex:ep,common:ip,defaultnormal_vertex:np,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:hp,envmap_fragment:cp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:bp,lights_pars_begin:Sp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ap,lights_phong_fragment:Ep,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Lp,lights_fragment_end:Np,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:kp,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:Vp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:qp,morphcolor_vertex:Xp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Kp,morphtarget_vertex:Zp,normal_fragment_begin:$p,normal_fragment_maps:Jp,normal_pars_fragment:jp,normal_pars_vertex:Qp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:hm,dithering_fragment:cm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:vm,skinbase_vertex:xm,skinning_pars_vertex:_m,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:bm,specularmap_pars_fragment:Sm,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:Em,uv_pars_fragment:Cm,uv_pars_vertex:Rm,uv_vertex:Pm,worldpos_vertex:Im,background_vert:Lm,background_frag:Nm,backgroundCube_vert:Dm,backgroundCube_frag:Um,cube_vert:Fm,cube_frag:Om,depth_vert:km,depth_frag:Bm,distance_vert:zm,distance_frag:Vm,equirect_vert:Gm,equirect_frag:Hm,linedashed_vert:Wm,linedashed_frag:qm,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:Km,meshlambert_frag:Zm,meshmatcap_vert:$m,meshmatcap_frag:Jm,meshnormal_vert:jm,meshnormal_frag:Qm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:i0,meshphysical_frag:n0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:h0,sprite_vert:c0,sprite_frag:u0},Ar=class extends Me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Jn});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=Re),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Po=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new de(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===un||t.mapping===Cn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Io(n,t,e){return new Ar(n,{minFilter:dn,generateMipmaps:t,type:Ze,colorSpace:Wn,depthBuffer:e})}function Ds(n,t,e){return new qi({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Oe,blending:Jn,depthTest:!1,depthWrite:!1})}function yu(n){return Ds(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(n){return Ds(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,bu=256,f0=512,xh=class{constructor(t){this._cubeMapGenerator=new Po(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eo(6/r),16),d0),o=Math.min(2*a,bu),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Io(a,!1,!1),i.texture.minFilter=Re);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===un||t.mapping===Cn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Eo(s),bu),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p0(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Ji={basic:{uniforms:ii([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ii([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ii([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ii([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ii([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ii([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ii([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ii([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ii([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ii([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ii([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:ii([vt.common,vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:ii([vt.lights,vt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ji.physical={uniforms:ii([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Co={r:0,b:0,g:0},m0=new zt,Gu=new Ft;Gu.set(-1,0,0,0,1,0,0,0,1);function g0(n,t,e,i,s,r){let a=new ie(0),o=s===!0?0:1,l,h,c=null,d=0,u=null,p=new WeakMap,v=null;function x(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let f=b.mapping;(f===un||f===Cn||f===fr||f===pr)&&_.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(_):b=t.get(b)}return b}function m(_){let b=_.background,f=p.get(_);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(_,f));let y=_.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==y){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new xh(n)),f.renderTarget=v.fromTexture(b,y,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function g(_){let b=!1,f=x(_);f===null?E(a,o):f&&f.isColor&&(E(f,1),b=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(_,b){let f=x(b);f&&f.isCubeTexture?(h===void 0&&(h=new de(new Es(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:es(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Gu),h.material.toneMapped=te.getTransfer(f.colorSpace)!==le,(c!==f||d!==f.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=f,d=f.version,u=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new de(new Wi(2,2),new qi({name:"BackgroundMaterial",uniforms:es(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=te.getTransfer(f.colorSpace)!==le,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||d!==f.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=f,d=f.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function E(_,b){_.getRGB(Co,oh(n)),e.buffers.color.setClear(Co.r,Co.g,Co.b,b,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,E(a,o)},render:g,addToRenderList:A,dispose:M}}function v0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,D,I,L,O){let z=!1,k=d(C,L,I,D);r!==k&&(r=k,h(r.object)),z=p(C,L,I,O),z&&v(C,L,I,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(C,D,I,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function d(C,D,I,L){let O=L.wireframe===!0,z=i[D.id];z===void 0&&(z={},i[D.id]=z);let k=C.isInstancedMesh===!0?C.id:0,J=z[k];J===void 0&&(J={},z[k]=J);let q=J[I.id];q===void 0&&(q={},J[I.id]=q);let Q=q[O];return Q===void 0&&(Q=u(l()),q[O]=Q),Q}function u(C){let D=[],I=[],L=[];for(let O=0;O<e;O++)D[O]=0,I[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,D,I,L){let O=r.attributes,z=D.attributes,k=0,J=I.getAttributes();for(let q in J)if(J[q].location>=0){let ft=O[q],Mt=z[q];if(Mt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),ft===void 0||ft.attribute!==Mt||Mt&&ft.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function v(C,D,I,L){let O={},z=D.attributes,k=0,J=I.getAttributes();for(let q in J)if(J[q].location>=0){let ft=z[q];ft===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor));let Mt={};Mt.attribute=ft,ft&&ft.data&&(Mt.data=ft.data),O[q]=Mt,k++}r.attributes=O,r.attributesNum=k,r.index=L}function x(){let C=r.newAttributes;for(let D=0,I=C.length;D<I;D++)C[D]=0}function m(C){g(C,0)}function g(C,D){let I=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;I[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),O[C]!==D&&(n.vertexAttribDivisor(C,D),O[C]=D)}function A(){let C=r.newAttributes,D=r.enabledAttributes;for(let I=0,L=D.length;I<L;I++)D[I]!==C[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function E(C,D,I,L,O,z,k){k===!0?n.vertexAttribIPointer(C,D,I,O,z):n.vertexAttribPointer(C,D,I,L,O,z)}function M(C,D,I,L){x();let O=L.attributes,z=I.getAttributes(),k=D.defaultAttributeValues;for(let J in z){let q=z[J];if(q.location>=0){let Q=O[J];if(Q===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let ft=Q.normalized,Mt=Q.itemSize,Wt=t.get(Q);if(Wt===void 0)continue;let Z=Wt.buffer,pt=Wt.type,yt=Wt.bytesPerElement,Ct=pt===n.INT||pt===n.UNSIGNED_INT||Q.gpuType===qa;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Vt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Pe=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let It=0;It<q.locationSize;It++)g(q.location+It,xt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let It=0;It<q.locationSize;It++)m(q.location+It);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let It=0;It<q.locationSize;It++)E(q.location+It,Mt/q.locationSize,pt,ft,Vt*yt,(Pe+Mt/q.locationSize*It)*yt,Ct)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)g(q.location+xt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<q.locationSize;xt++)m(q.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let xt=0;xt<q.locationSize;xt++)E(q.location+xt,Mt/q.locationSize,pt,ft,Mt*yt,Mt/q.locationSize*xt*yt,Ct)}}else if(k!==void 0){let ft=k[J];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(q.location,ft);break;case 3:n.vertexAttrib3fv(q.location,ft);break;case 4:n.vertexAttrib4fv(q.location,ft);break;default:n.vertexAttrib1fv(q.location,ft)}}}}A()}function _(){P();for(let C in i){let D=i[C];for(let I in D){let L=D[I];for(let O in L){let z=L[O];for(let k in z)c(z[k].object),delete z[k];delete L[O]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let I in D){let L=D[I];for(let O in L){let z=L[O];for(let k in z)c(z[k].object),delete z[k];delete L[O]}}delete i[C.id]}function f(C){for(let D in i){let I=i[D];for(let L in I){let O=I[L];if(O[C.id]===void 0)continue;let z=O[C.id];for(let k in z)c(z[k].object),delete z[k];delete O[C.id]}}}function y(C){for(let D in i){let I=i[D],L=C.isInstancedMesh===!0?C.id:0,O=I[L];if(O!==void 0){for(let z in O){let k=O[z];for(let J in k)c(k[J].object),delete k[J];delete O[z]}delete I[L],Object.keys(I).length===0&&delete i[D]}}}function P(){S(),a=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function x0(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=h[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Ne&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==ri&&f!==oi&&!y&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Ut("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:M,maxSamples:_,samples:b}}function y0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Pi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?c(null):h();else{let A=r?0:i,E=A*4,M=g.clippingState||null;l.value=M,M=c(v,u,E,p);for(let _=0;_!==E;++_)M[_]=e[_];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,u,p,v){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,v!==!0||m===null){let g=p+x*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,M=p;E!==x;++E,M+=4)a.copy(d[E]).applyMatrix4(A,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Su=256,M0=3,b0=20,Hu=256,Wu=16,S0=3,w0=new B,T0=new ie,Lo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Po(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=w0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(T0));let m=new Rs(i,s,c);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=v,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,Eo(t))}_fromTexture(t,e){t.mapping===un||t.mapping===Cn?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Io(t,!1,!1),i=Math.log2(t)-M0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Io(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A0(),this._integrationMaterial=E0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-S0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function A0(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function E0(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function C0(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b0}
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
	`)}function R0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===fr||p===pr)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let x=new Ar(v.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",h),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===fr||p===pr,x=p===un||p===Cn;if(v||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Lo(n)),m=v?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return v&&A&&A.height>0||x&&A&&l(A)?(i===null&&(i=new Lo(n)),m=v?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function o(u,p){return p===fr?u.mapping=un:p===pr&&(u.mapping=Cn),u}function l(u){let p=0,v=6;for(let x=0;x<v;x++)u[x]!==void 0&&p++;return p===v}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function P0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function I0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(t.remove(x),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function h(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function c(v){let x=v.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function d(v){let x=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let A=x!==null?x.count:m.count-1,E=m.count>=65535?er:tr,M=new E(Math.ceil(A/3)*6,1),_=M.array;if(x!==null){let f=x.array;g=x.version;for(let y=0,P=0;y<A;y+=3){let S=f[y+0],C=f[y+1],D=f[y+2];_[P++]=S,_[P++]=C,_[P++]=C,_[P++]=D,_[P++]=D,_[P++]=S}}else{g=m.version;for(let f=0,y=0;f<A;f+=3){let P=f+0,S=f+1,C=f+2;_[y++]=P,_[y++]=S,_[y++]=S,_[y++]=C,_[y++]=C,_[y++]=P}}M.version=g;let b=r.get(v);b&&t.remove(b),r.set(v,M)}function u(v){let x=r.get(v);if(x){let m=v.index;m!==null&&x.version<m.version&&d(v)}else d(v);return r.get(v)}function p(){for(let v in s){let x=s[v].deref();x!==void 0&&l(x)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function L0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function N0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,t,e){let i=new WeakMap,s=new re;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let P=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;p===!0&&(E=1),v===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,_=1;M>t.maxTextureSize&&(_=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*_*4*d),f=new qn(b,M,_,d);f.type=oi,f.needsUpdate=!0;let y=E*4;for(let S=0;S<d;S++){let C=m[S],D=g[S],I=A[S],L=M*_*4*S;for(let O=0;O<C.count;O++){let z=O*y;p===!0&&(s.fromBufferAttribute(C,O),b[L+z+0]=s.x,b[L+z+1]=s.y,b[L+z+2]=s.z,b[L+z+3]=0),v===!0&&(s.fromBufferAttribute(D,O),b[L+z+4]=s.x,b[L+z+5]=s.y,b[L+z+6]=s.z,b[L+z+7]=0),x===!0&&(s.fromBufferAttribute(I,O),b[L+z+8]=s.x,b[L+z+9]=s.y,b[L+z+10]=s.z,b[L+z+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new Bt(M,_)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<h.length;x++)p+=h[x];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function U0(n,t,e,i,s){let r=new WeakMap;function a(h){let c=s.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var F0={[Gl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function O0(n,t,e,i,s,r){let a=new Me(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ce;c.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new be([0,2,0,0,2,0],2));let d=new Ke({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(c,d),p=new An(-1,1,1,-1,0,1),v=null,x=null,m=!1,g,A=null,E=[],M=!1,_=performance.now();this.setSize=function(b,f){a.setSize(b,f),o!==null&&o.setSize(b,f),l!==null&&l.setSize(b,f);for(let y=0;y<E.length;y++){let P=E[y];P.setSize&&P.setSize(b,f)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let f=a.width,y=a.height;E.length>0&&o===null&&(o=new Me(f,y,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new Me(f,y,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(S=>S.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&h===null&&(h=new Ni(f,y),r===!0&&(h.format=Zi,h.type=Qn)),a.dispose(),a.depthTexture=P?h:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let S=0;S<E.length;S++){let C=E[S];C.setSize&&C.setSize(f,y),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(b,f){if(m||b.toneMapping===Ki&&E.length===0)return!1;if(A=f,f!==null){let y=f.width,P=f.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ki,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let f=performance.now(),y=(f-_)/1e3;_=f;let P=a,S=o;for(let C=0;C<E.length;C++){let D=E[C];D.enabled!==!1&&(D.render(b,S,P,y),D.needsSwap!==!1&&(P=S,S=S===o?l:o))}if(v!==b.outputColorSpace||x!==b.toneMapping){v=b.outputColorSpace,x=b.toneMapping,d.defines={},te.getTransfer(v)===le&&(d.defines.SRGB_TRANSFER="");let C=F0[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(A),b.render(u,p),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var qu=new ti,Xu=new Ni(1,1),Yu=new sr(1),Ku=new qn,Zu=new wa,$u=new nr,wu=[],Tu=[],Au=new Float32Array(16),Eu=new Float32Array(9),Cu=new Float32Array(4);function Us(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Do(n,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function G0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Cu.set(i),n.uniformMatrix2fv(this.addr,!1,Cu),ze(e,i)}}function H0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Eu.set(i),n.uniformMatrix3fv(this.addr,!1,Eu),ze(e,i)}}function W0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Au.set(i),n.uniformMatrix4fv(this.addr,!1,Au),ze(e,i)}}function q0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function Y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function Z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function Uo(n){return n.version===0&&(n.compareFunction=sh,n.needsUpdate=!0),n}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uo(Xu):r=qu,e.setTexture2D(t||r,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zu,s)}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uo(Yu):r=$u,e.setTextureCube(t||r,s)}function ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ku,s)}function ng(n){switch(n){case 5126:return k0;case 35664:return B0;case 35665:return z0;case 35666:return V0;case 35674:return G0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return q0;case 35667:case 35671:return X0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return $0;case 36295:return J0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ig}}function sg(n,t){n.uniform1fv(this.addr,t)}function rg(n,t){let e=Us(t,this.size,2);n.uniform2fv(this.addr,e)}function ag(n,t){let e=Us(t,this.size,3);n.uniform3fv(this.addr,e)}function og(n,t){let e=Us(t,this.size,4);n.uniform4fv(this.addr,e)}function lg(n,t){let e=Us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hg(n,t){let e=Us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cg(n,t){let e=Us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ug(n,t){n.uniform1iv(this.addr,t)}function dg(n,t){n.uniform2iv(this.addr,t)}function fg(n,t){n.uniform3iv(this.addr,t)}function pg(n,t){n.uniform4iv(this.addr,t)}function mg(n,t){n.uniform1uiv(this.addr,t)}function gg(n,t){n.uniform2uiv(this.addr,t)}function vg(n,t){n.uniform3uiv(this.addr,t)}function xg(n,t){n.uniform4uiv(this.addr,t)}function _g(n,t,e){let i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Uo(Xu):a=qu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(n,t,e){let i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function Mg(n,t,e){let i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Uo(Yu):a=$u;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bg(n,t,e){let i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ku,r[a])}function Sg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return hg;case 35676:return cg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}var _h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Ru(n,t){n.seq.push(t),n.map[t.id]=t}function wg(n,t,e){let i=n.name,s=i.length;for(gh.lastIndex=0;;){let r=gh.exec(i),a=gh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Ru(e,h===void 0?new _h(o,n,t):new yh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Mh(o),Ru(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Pu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Tg=37297,Ag=0;function Eg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Iu=new Ft;function Cg(n){te._getMatrix(Iu,te.workingColorSpace,n);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case Zs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Eg(n.getShaderSource(t),o)}else return r}function Rg(n,t){let e=Cg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pg={[Gl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[ql]:"ACESFilmic",[Yl]:"AgX",[Kl]:"Neutral",[Xl]:"Custom"};function Ig(n,t){let e=Pg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new B;function Lg(){te.getLuminanceCoefficients(Ro);let n=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Dg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ug(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Tr(n){return n!==""}function Nu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(n){return n.replace(Fg,Og)}function Og(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(kg,Bg)}function Bg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var zg={[hr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Vg(n){return zg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gg={[Cn]:"ENVMAP_MODE_REFRACTION"};function Hg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wg={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function qg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Wg[n.combine]||"ENVMAP_BLENDING_NONE"}function Xg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Hg(e),d=qg(e),u=Ng(e),p=Dg(r),v=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Tr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Tr).join(`
`),m.length>0&&(m+=`
`)):(x=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),m=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),a=bh(a),a=Nu(a,e),a=Du(a,e),o=bh(o),o=Nu(o,e),o=Du(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ei?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ei?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=g+x+a,E=g+m+o,M=Pu(s,s.VERTEX_SHADER,A),_=Pu(s,s.FRAGMENT_SHADER,E);s.attachShader(v,M),s.attachShader(v,_),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(S){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(_)||"",L=C.trim(),O=D.trim(),z=I.trim(),k=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,_);else{let q=Lu(s,M,"vertex"),Q=Lu(s,_,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+q+`
`+Q)}else L!==""?Ut("WebGLProgram: Program Info Log:",L):(O===""||z==="")&&(J=!1);J&&(S.diagnostics={runnable:k,programLog:L,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(M),s.deleteShader(_),f=new Ns(s,v),y=Ug(s,v)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,Tg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=_,this}var Yg=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wh(t),e.set(t,i)),i}},wh=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Kg(n){return n===Pn||n===Mr||n===br}function Zg(n,t,e,i,s,r){let a=new js,o=new Sh,l=new Set,h=[],c=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function v(f,y,P,S,C,D){let I=S.fog,L=C.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?S.environment:null,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=t.get(f.envMap||O,z),J=u[f.type],q=i.precision;f.precision!==null&&(q=i.getMaxPrecision(f.precision),q!==f.precision&&Ut("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ft=Q!==void 0?Q.length:0,Mt=0;L.morphAttributes.position!==void 0&&(Mt=1),L.morphAttributes.normal!==void 0&&(Mt=2),L.morphAttributes.color!==void 0&&(Mt=3);let Wt,Z,pt,yt;if(J){let gt=Ji[J];Wt=gt.vertexShader,Z=gt.fragmentShader}else{Wt=f.vertexShader,Z=f.fragmentShader;let gt=o.getVertexShaderStage(f),Xt=o.getFragmentShaderStage(f);o.update(f,gt,Xt),pt=gt.id,yt=Xt.id}let Ct=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Vt=C.isInstancedMesh===!0,Pe=C.isBatchedMesh===!0,It=!!f.map,he=!!f.matcap,ve=!!k,jt=ve&&k.isPMREMTexture===!0,Xe=!!f.aoMap,Ae=!!f.lightMap,pi=!!f.bumpMap&&f.wireframe===!1,xe=!!f.normalMap,Si=!!f.displacementMap,Ye=!!f.emissiveMap,li=!!f.metalnessMap,mi=!!f.roughnessMap,gi=f.anisotropy>0,F=f.clearcoat>0,vi=f.diffuseRoughness>0,_e=f.dispersion>0,ye=f.retroreflectivity>0,lt=f.iridescence>0,De=f.sheen>0,Lt=f.transmission>0,kt=gi&&!!f.anisotropyMap,R=F&&!!f.clearcoatMap,w=F&&!!f.clearcoatNormalMap,V=F&&!!f.clearcoatRoughnessMap,et=vi&&!!f.diffuseRoughnessMap,j=lt&&!!f.iridescenceMap,at=lt&&!!f.iridescenceThicknessMap,ht=De&&!!f.sheenColorMap,K=De&&!!f.sheenRoughnessMap,$=!!f.specularMap,ot=!!f.specularColorMap,bt=!!f.specularIntensityMap,N=Lt&&!!f.transmissionMap,X=Lt&&!!f.thicknessMap,it=!!f.gradientMap,rt=!!f.alphaMap,dt=f.alphaTest>0,mt=!!f.alphaHash,Nt=!!f.extensions,nt=Ki;f.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=n.toneMapping);let qt=jt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Et={shaderID:J,shaderType:f.type,shaderName:f.name,vertexShader:Wt,fragmentShader:Z,defines:f.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:Pe,batchingColor:Pe&&C._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&C.instanceColor!==null,instancingMorph:Vt&&C.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:It,matcap:he,envMap:ve,envMapMode:ve&&k.mapping,envMapPMREM:jt,envMapMaxLod:jt?qt.length-1:null,envMapSize:jt?qt[0].width:null,aoMap:Xe,lightMap:Ae,bumpMap:pi,normalMap:xe,displacementMap:Si,emissiveMap:Ye,normalMapObjectSpace:xe&&f.normalMapType===su,normalMapTangentSpace:xe&&f.normalMapType===eh,packedNormalMap:xe&&f.normalMapType===eh&&Kg(f.normalMap.format),metalnessMap:li,roughnessMap:mi,anisotropy:gi,anisotropyMap:kt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:vi,diffuseRoughnessMap:et,dispersion:_e,retroreflection:ye,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:De,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:$,specularColorMap:ot,specularIntensityMap:bt,transmission:Lt,transmissionMap:N,thicknessMap:X,gradientMap:it,opaque:f.transparent===!1&&f.blending===Is&&f.alphaToCoverage===!1,alphaMap:rt,alphaTest:dt,alphaHash:mt,combine:f.combine,mapUv:It&&p(f.map.channel),aoMapUv:Xe&&p(f.aoMap.channel),lightMapUv:Ae&&p(f.lightMap.channel),bumpMapUv:pi&&p(f.bumpMap.channel),normalMapUv:xe&&p(f.normalMap.channel),displacementMapUv:Si&&p(f.displacementMap.channel),emissiveMapUv:Ye&&p(f.emissiveMap.channel),metalnessMapUv:li&&p(f.metalnessMap.channel),roughnessMapUv:mi&&p(f.roughnessMap.channel),anisotropyMapUv:kt&&p(f.anisotropyMap.channel),clearcoatMapUv:R&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(f.sheenRoughnessMap.channel),specularMapUv:$&&p(f.specularMap.channel),specularColorMapUv:ot&&p(f.specularColorMap.channel),specularIntensityMapUv:bt&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:X&&p(f.thicknessMap.channel),alphaMapUv:rt&&p(f.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||gi),vertexNormals:!!L.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(It||rt),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||L.attributes.normal===void 0&&xe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:It&&f.map.isVideoTexture===!0&&te.getTransfer(f.map.colorSpace)===le,decodeVideoTextureEmissive:Ye&&f.emissiveMap.isVideoTexture===!0&&te.getTransfer(f.emissiveMap.colorSpace)===le,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ke,flipSided:f.side===Oe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Nt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&f.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function x(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)y.push(P),y.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(m(y,f),g(y,f)),y.push(f.customProgramCacheKey),y.join()}function m(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function g(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function A(f){let y=u[f.type],P;if(y){let S=Ji[y];P=vu.clone(S.uniforms)}else P=f.uniforms;return P}function E(f,y){let P=c.get(y);return P!==void 0?++P.usedTimes:(P=new Xg(n,y,f,s),h.push(P),c.set(y,P)),P}function M(f){if(--f.usedTimes===0){let y=h.indexOf(f);h[y]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function _(f){o.remove(f)}function b(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:A,acquireProgram:E,releaseProgram:M,releaseShaderCache:_,programs:h,dispose:b}}function $g(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ou(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ku(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,x,m,g){let A=n[t];return A===void 0?(A={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},n[t]=A):(A.id=u.id,A.object=u,A.geometry=p,A.material=v,A.materialVariant=a(u),A.groupOrder=x,A.renderOrder=u.renderOrder,A.z=m,A.group=g),t++,A}function l(u,p,v,x,m,g,A){A.reversedDepth===!0&&(m=-m);let E=o(u,p,v,x,m,g);v.transmission>0?i.push(E):v.transparent===!0?s.push(E):e.push(E)}function h(u,p,v,x,m,g){let A=o(u,p,v,x,m,g);v.transmission>0?i.unshift(A):v.transparent===!0?s.unshift(A):e.unshift(A)}function c(u,p){e.length>1&&e.sort(u||Jg),i.length>1&&i.sort(p||Ou),s.length>1&&s.sort(p||Ou)}function d(){for(let u=t,p=n.length;u<p;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function jg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ku,n.set(i,[a])):s>=r.length?(a=new ku,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function tv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ev=0;function iv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nv(n){let t=new Qg,e=tv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new zt,a=new zt;function o(h){let c=0,d=0,u=0,p=0,v=0,x=0,m=0,g=0,A=0,E=0,M=0,_=0,b=0,f=0,y=0,P=0;h.sort(iv);for(let C=0,D=h.length;C<D;C++){let I=h[C],L=I.color,O=I.intensity,z=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Pn?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=L.r*O,d+=L.g*O,u+=L.b*O;else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[v]=Q,i.sunShadowMap[v]=k;let ft=q.getViewportCount();for(let Mt=0;Mt<ft;Mt++)i.sunShadowMatrix[x+Mt]=q.getMatrix(Mt),i.sunShadowCascade[x+Mt]=q._cascadeData[Mt];x+=ft,v++}i.sun[p]=J,p++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=I.shadow.matrix,_++}i.directional[m]=J,m++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(L).multiplyScalar(O),J.distance=z,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[A]=J;let q=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,q.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[A]=q.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[A]=Q,i.spotShadowMap[A]=k,f++}A++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(L).multiplyScalar(O),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=J,E++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=J,g++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(O),J.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[M]=J,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let S=i.hash;(S.sunLength!==p||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==A||S.rectAreaLength!==E||S.hemiLength!==M||S.numSunShadows!==v||S.numDirectionalShadows!==_||S.numPointShadows!==b||S.numSpotShadows!==f||S.numSpotMaps!==y)&&(i.sun.length=p,i.directional.length=m,i.spot.length=A,i.rectArea.length=E,i.point.length=g,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,S.sunLength=p,S.directionalLength=m,S.pointLength=g,S.spotLength=A,S.rectAreaLength=E,S.hemiLength=M,S.numSunShadows=v,S.numDirectionalShadows=_,S.numPointShadows=b,S.numSpotShadows=f,S.numSpotMaps=y,i.version=ev++)}function l(h,c){let d=0,u=0,p=0,v=0,x=0,m=0,g=c.matrixWorldInverse;for(let A=0,E=h.length;A<E;A++){let M=h[A];if(M.isSunLight){let _=i.sun[d];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(M.isSpotLight){let _=i.spot[v];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),v++}else if(M.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Bu(n){let t=new nv(n),e=[],i=[],s=[];function r(d){c.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function sv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(n),t.set(s,[o])):r>=a.length?(o=new Bu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`,ov=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],lv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],zu=new zt,wr=new B,vh=new B;function hv(n,t,e){let i=new Kn,s=new Bt,r=new Bt,a=new re,o=new Ca,l=new Ra,h={},c=e.maxTextureSize,d={[Xi]:Oe,[Oe]:Xi,[ke]:ke},u=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:rv,fragmentShader:av}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ce;v.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let g=this.type;this.render=function(b,f,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===zc&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let P=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Jn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&f.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=b.length;L<O;L++){let z=b[L],k=z.shadow;if(k===void 0){Ut("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();s.multiply(J),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,k.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ps){if(z.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Me(s.x,s.y,{format:Pn,type:Ze,minFilter:Re,magFilter:Re,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Ni(s.x,s.y,oi),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Gi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ue,k.map.depthTexture.magFilter=ue}else z.isPointLight?(k.map=new Ar(s.x),k.map.depthTexture=new sr(s.x,di)):(k.map=new Me(s.x,s.y),k.map.depthTexture=new Ni(s.x,s.y,di)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Gi,this.type===hr?(k.map.depthTexture.compareFunction=q?nh:ih,k.map.depthTexture.minFilter=Re,k.map.depthTexture.magFilter=Re):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ue,k.map.depthTexture.magFilter=ue);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,y);let ft=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let Mt=0;Mt<Q;Mt++){let Wt=k.getCamera(Mt);if(z.isPointLight){let Z=k.camera,pt=k.matrix,yt=z.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),wr.setFromMatrixPosition(z.matrixWorld),Z.position.copy(wr),vh.copy(Z.position),vh.add(ov[Mt]),Z.up.copy(lv[Mt]),Z.lookAt(vh),Z.updateMatrixWorld(),pt.makeTranslation(-wr.x,-wr.y,-wr.z),zu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zu,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(Mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=k.getFrustum(Mt),M(f,y,Wt,z,ft,this.type)}k.isPointLightShadow!==!0&&this.type===Ps&&A(k,y),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,S,C)};function A(b,f){let y=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Me(s.x,s.y,{format:Pn,type:Ze}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(f,null,y,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(f,null,y,p,x,null)}function E(b,f,y,P){let S=null,C=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=y.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=S.uuid,I=f.uuid,L=h[D];L===void 0&&(L={},h[D]=L);let O=L[I];O===void 0&&(O=S.clone(),L[I]=O,f.addEventListener("dispose",_)),S=O}if(S.visible=f.visible,S.wireframe=f.wireframe,P===Ps?S.side=f.shadowSide!==null?f.shadowSide:f.side:S.side=f.shadowSide!==null?f.shadowSide:d[f.side],S.alphaMap=f.alphaMap,S.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,S.map=f.map,S.clipShadows=f.clipShadows,S.clippingPlanes=f.clippingPlanes,S.clipIntersection=f.clipIntersection,S.displacementMap=f.displacementMap,S.displacementScale=f.displacementScale,S.displacementBias=f.displacementBias,S.wireframeLinewidth=f.wireframeLinewidth,S.linewidth=f.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=n.properties.get(S);D.light=y}return S}function M(b,f,y,P,S,C){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Ps)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let L=t.update(b),O=b.material;if(Array.isArray(O)){let z=L.groups;for(let k=0,J=z.length;k<J;k++){let q=z[k],Q=O[q.materialIndex];if(Q&&Q.visible){let ft=E(b,Q,P,C);b.onBeforeShadow(n,b,f,y,L,ft,q),n.renderBufferDirect(y,null,L,ft,b,q),b.onAfterShadow(n,b,f,y,L,ft,q)}}}else if(O.visible){let z=E(b,O,P,C);b.onBeforeShadow(n,b,f,y,L,z,null),n.renderBufferDirect(y,null,L,z,b,null),b.onAfterShadow(n,b,f,y,L,z,null)}}let I=b.children;for(let L=0,O=I.length;L<O;L++)M(I[L],f,y,P,S,C)}function _(b){b.target.removeEventListener("dispose",_);for(let y in h){let P=h[y],S=b.target.uuid;S in P&&(P[S].dispose(),delete P[S])}}}function cv(n,t){function e(){let N=!1,X=new re,it=null,rt=new re(0,0,0,0);return{setMask:function(dt){it!==dt&&!N&&(n.colorMask(dt,dt,dt,dt),it=dt)},setLocked:function(dt){N=dt},setClear:function(dt,mt,Nt,nt,qt){qt===!0&&(dt*=nt,mt*=nt,Nt*=nt),X.set(dt,mt,Nt,nt),rt.equals(X)===!1&&(n.clearColor(dt,mt,Nt,nt),rt.copy(X))},reset:function(){N=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let N=!1,X=!1,it=null,rt=null,dt=null;return{setReversed:function(mt){if(X!==mt){let Nt=t.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),X=mt;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return X},setTest:function(mt){mt?xt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(mt){it!==mt&&!N&&(n.depthMask(mt),it=mt)},setFunc:function(mt){if(X&&(mt=mu[mt]),rt!==mt){switch(mt){case da:n.depthFunc(n.NEVER);break;case fa:n.depthFunc(n.ALWAYS);break;case pa:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case ma:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case va:n.depthFunc(n.GREATER);break;case xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=mt}},setLocked:function(mt){N=mt},setClear:function(mt){dt!==mt&&(dt=mt,X&&(mt=1-mt),n.clearDepth(mt))},reset:function(){N=!1,it=null,rt=null,dt=null,X=!1}}}function s(){let N=!1,X=null,it=null,rt=null,dt=null,mt=null,Nt=null,nt=null,qt=null;return{setTest:function(Et){N||(Et?xt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Et){X!==Et&&!N&&(n.stencilMask(Et),X=Et)},setFunc:function(Et,gt,Xt){(it!==Et||rt!==gt||dt!==Xt)&&(n.stencilFunc(Et,gt,Xt),it=Et,rt=gt,dt=Xt)},setOp:function(Et,gt,Xt){(mt!==Et||Nt!==gt||nt!==Xt)&&(n.stencilOp(Et,gt,Xt),mt=Et,Nt=gt,nt=Xt)},setLocked:function(Et){N=Et},setClear:function(Et){qt!==Et&&(n.clearStencil(Et),qt=Et)},reset:function(){N=!1,X=null,it=null,rt=null,dt=null,mt=null,Nt=null,nt=null,qt=null}}}let r=new e,a=new i,o=new s,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,v=[],x=null,m=!1,g=null,A=null,E=null,M=null,_=null,b=null,f=null,y=new ie(0,0,0),P=0,S=!1,C=null,D=null,I=null,L=null,O=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=J>=2);let Q=null,ft={},Mt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),Z=new re().fromArray(Mt),pt=new re().fromArray(Wt);function yt(N,X,it,rt){let dt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(N,mt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<it;Nt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(X+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return mt}let Ct={};Ct[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(Ms),xe(!1),Si(kl),xt(n.CULL_FACE),Ae(Jn);function xt(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Vt(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Pe(N,X){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===X&&u[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),u[n.DRAW_FRAMEBUFFER]=X,u[n.READ_FRAMEBUFFER]=X,!0):u[N]===X?!1:(n.bindFramebuffer(N,X),u[N]=X,!0)}function It(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function he(N,X){let it=v,rt=!1;if(N){it=p.get(X),it===void 0&&(it=[],p.set(X,it));let dt=N.textures;if(it.length!==dt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Nt=dt.length;mt<Nt;mt++)it[mt]=n.COLOR_ATTACHMENT0+mt;it.length=dt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function ve(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let jt={[Yi]:n.FUNC_ADD,[Vc]:n.FUNC_SUBTRACT,[Gc]:n.FUNC_REVERSE_SUBTRACT};jt[Hc]=n.MIN,jt[Ga]=n.MAX;let Xe={[cr]:n.ZERO,[Di]:n.ONE,[Ha]:n.SRC_COLOR,[ur]:n.SRC_ALPHA,[Zc]:n.SRC_ALPHA_SATURATE,[Yc]:n.DST_COLOR,[qc]:n.DST_ALPHA,[Wc]:n.ONE_MINUS_SRC_COLOR,[dr]:n.ONE_MINUS_SRC_ALPHA,[Kc]:n.ONE_MINUS_DST_COLOR,[Xc]:n.ONE_MINUS_DST_ALPHA,[$c]:n.CONSTANT_COLOR,[Jc]:n.ONE_MINUS_CONSTANT_COLOR,[jc]:n.CONSTANT_ALPHA,[Qc]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(N,X,it,rt,dt,mt,Nt,nt,qt,Et){if(N===Jn){m===!0&&(Vt(n.BLEND),m=!1);return}if(m===!1&&(xt(n.BLEND),m=!0),N!==En){if(N!==g||Et!==S){if((A!==Yi||_!==Yi)&&(n.blendEquation(n.FUNC_ADD),A=Yi,_=Yi),Et)switch(N){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",N);break}else switch(N){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bl:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",N);break}E=null,M=null,b=null,f=null,y.set(0,0,0),P=0,g=N,S=Et}return}dt=dt||X,mt=mt||it,Nt=Nt||rt,(X!==A||dt!==_)&&(n.blendEquationSeparate(jt[X],jt[dt]),A=X,_=dt),(it!==E||rt!==M||mt!==b||Nt!==f)&&(n.blendFuncSeparate(Xe[it],Xe[rt],Xe[mt],Xe[Nt]),E=it,M=rt,b=mt,f=Nt),(nt.equals(y)===!1||qt!==P)&&(n.blendColor(nt.r,nt.g,nt.b,qt),y.copy(nt),P=qt),g=N,S=!1}function pi(N,X){N.side===ke?Vt(n.CULL_FACE):xt(n.CULL_FACE);let it=N.side===Oe;X&&(it=!it),xe(it),N.blending===Is&&N.transparent===!1?Ae(Jn):Ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;o.setTest(rt),rt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),li(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function Si(N){N!==kc?(xt(n.CULL_FACE),N!==D&&(N===kl?n.cullFace(n.BACK):N===Bc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),D=N}function Ye(N){N!==I&&(k&&n.lineWidth(N),I=N)}function li(N,X,it){N?(xt(n.POLYGON_OFFSET_FILL),(L!==X||O!==it)&&(L=X,O=it,a.getReversed()&&(X=-X,it=-it),n.polygonOffset(X,it))):Vt(n.POLYGON_OFFSET_FILL)}function mi(N){N?xt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function gi(N){N===void 0&&(N=n.TEXTURE0+z-1),Q!==N&&(n.activeTexture(N),Q=N)}function F(N,X,it){it===void 0&&(Q===null?it=n.TEXTURE0+z-1:it=Q);let rt=ft[it];rt===void 0&&(rt={type:void 0,texture:void 0},ft[it]=rt),(rt.type!==N||rt.texture!==X)&&(Q!==it&&(n.activeTexture(it),Q=it),n.bindTexture(N,X||Ct[N]),rt.type=N,rt.texture=X)}function vi(){let N=ft[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function lt(){try{n.texSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function De(){try{n.texSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function R(){try{n.texStorage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function V(){try{n.texImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function et(){try{n.texImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function j(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function at(N,X){d[N]!==X&&(n.pixelStorei(N,X),d[N]=X)}function ht(N){Z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function K(N){pt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),pt.copy(N))}function $(N,X){let it=h.get(X);it===void 0&&(it=new WeakMap,h.set(X,it));let rt=it.get(N);rt===void 0&&(rt=n.getUniformBlockIndex(X,N.name),n.uniformBlockBinding(X,rt,rt),it.set(N,rt))}function ot(N,X,it){let dt=h.get(X).get(N);l[dt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,it),l[dt]=it)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},Q=null,ft={},u={},l={},p=new WeakMap,v=[],x=null,m=!1,g=null,A=null,E=null,M=null,_=null,b=null,f=null,y=new ie(0,0,0),P=0,S=!1,C=null,D=null,I=null,L=null,O=null,Z.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Vt,bindFramebuffer:Pe,getBoundFramebuffer:It,drawBuffers:he,useProgram:ve,setBlending:Ae,setMaterial:pi,setFlipSided:xe,setCullFace:Si,setLineWidth:Ye,setPolygonOffset:li,setScissorTest:mi,activeTexture:gi,bindTexture:F,unbindTexture:vi,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:V,texImage3D:et,pixelStorei:at,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:w,texSubImage2D:lt,texSubImage3D:De,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ht,viewport:K,reset:bt}}function uv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Bt,c=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,x=new FinalizationRegistry(R=>v.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):Js("canvas")}function A(R,w,V){let et=1,j=kt(R);if((j.width>V||j.height>V)&&(et=V/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(et*j.width),ht=Math.floor(et*j.height);u===void 0&&(u=g(at,ht));let K=w?g(at,ht):u;return K.width=at,K.height=ht,K.getContext("2d").drawImage(R,0,0,at,ht),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ht+")."),K}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,w,V,et,j,at=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8),V===n.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),V===n.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),w===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8),V===n.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),V===n.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),V===n.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),w===n.RGBA){let $=at?Zs:te.getTransfer(j);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=$===le?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),V===n.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function f(R,w){let V;return R?w===null||w===di||w===Qn?V=n.DEPTH24_STENCIL8:w===oi?V=n.DEPTH32F_STENCIL8:w===Rn&&(V=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===Qn?V=n.DEPTH_COMPONENT24:w===oi?V=n.DEPTH_COMPONENT32F:w===Rn&&(V=n.DEPTH_COMPONENT16),V}function y(R,w){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==ue&&R.minFilter!==Re?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){let w=new WeakRef(R);i.get(R).__ref=w,v.add(w),x.register(R,w,w)}function S(R){let w=i.get(R).__ref;w!==void 0&&(v.delete(w),x.unregister(w))}function C(R){I(R.target)}function D(R){L(R.target)}function I(R){R.removeEventListener("dispose",C),S(R),z(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",D),S(R),J(R)}function O(){for(let R of v){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):I(w))}v.clear(),d.clear()}function z(R){let w=i.get(R);if(w.__webglInit===void 0)return;let V=R.source,et=p.get(V);if(et){let j=et[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(R),Object.keys(et).length===0&&p.delete(V)}i.remove(R)}function k(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let V=R.source,et=p.get(V);delete et[w.__cacheKey],a.memory.textures--}function J(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&I(V),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let at=0;at<w.__webglFramebuffer[j].length;at++)n.deleteFramebuffer(w.__webglFramebuffer[j][at]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,at=et.length;j<at;j++){let ht=i.get(et[j]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(R)}let q=0;function Q(){q=0}function ft(){return q}function Mt(R){q=R}function Wt(){let R=q;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pt(R,w){let V=i.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let et=R.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function yt(R,w){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Ae(V,R,w);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function Ct(R,w){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Ae(V,R,w);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function xt(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){pi(V,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let Vt={[bs]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},Pe={[ue]:n.NEAREST,[Wa]:n.NEAREST_MIPMAP_NEAREST,[$l]:n.NEAREST_MIPMAP_LINEAR,[Re]:n.LINEAR,[iu]:n.LINEAR_MIPMAP_NEAREST,[dn]:n.LINEAR_MIPMAP_LINEAR},It={[au]:n.NEVER,[sh]:n.ALWAYS,[ou]:n.LESS,[ih]:n.LEQUAL,[lu]:n.EQUAL,[nh]:n.GEQUAL,[hu]:n.GREATER,[cu]:n.NOTEQUAL};function he(R,w){let V=w.magFilter,et=w.minFilter;if(w.type===oi&&w.format!==Gi&&w.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((V!==ue||et!==ue&&et!==Wa)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ue,et=et!==ue&&et!==Re&&w.mipmaps.length>0?Wa:ue),n.texParameteri(R,n.TEXTURE_WRAP_S,Vt[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Vt[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Vt[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Pe[V]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Pe[et]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,It[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ue||w.minFilter!==$l&&w.minFilter!==dn||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ve(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C),P(w));let et=w.source,j=p.get(et);j===void 0&&(j={},p.set(et,j));let at=Z(w);if(at!==R.__cacheKey){j[at]===void 0&&(j[at]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[at].usedTimes++;let ht=j[R.__cacheKey];ht!==void 0&&(j[R.__cacheKey].usedTimes--,ht.usedTimes===0&&k(w)),R.__cacheKey=at,R.__webglTexture=j[at].texture}return V}function jt(R,w,V){return Math.floor(Math.floor(R/V)/w)}function Xe(R,w,V,et){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,et,w.data);else{at.sort((bt,N)=>bt.start-N.start);let ht=0;for(let bt=1;bt<at.length;bt++){let N=at[ht],X=at[bt],it=N.start+N.count,rt=jt(X.start,w.width,4),dt=jt(N.start,w.width,4);X.start<=it+1&&rt===dt&&jt(X.start+X.count-1,w.width,4)===rt?N.count=Math.max(N.count,X.start+X.count-N.start):(++ht,at[ht]=X)}at.length=ht+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let bt=0,N=at.length;bt<N;bt++){let X=at[bt],it=Math.floor(X.start/4),rt=Math.ceil(X.count/4),dt=it%w.width,mt=Math.floor(it/w.width),Nt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(n.TEXTURE_2D,0,dt,mt,Nt,nt,V,et,w.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function Ae(R,w,V){let et=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=n.TEXTURE_3D);let j=ve(R,w),at=w.source;e.bindTexture(et,R.__webglTexture,n.TEXTURE0+V);let ht=i.get(at);if(at.version!==ht.__version||j===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=te.getPrimaries(te.workingColorSpace),qt=w.colorSpace===fn?null:te.getPrimaries(w.colorSpace),Et=w.colorSpace===fn||nt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let $=A(w.image,!1,s.maxTextureSize);$=Lt(w,$);let ot=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),N=b(w.internalFormat,ot,bt,w.normalized,w.colorSpace,w.isVideoTexture);he(et,w);let X,it=w.mipmaps,rt=w.isVideoTexture!==!0,dt=ht.__version===void 0||j===!0,mt=at.dataReady,Nt=y(w,$);if(w.isDepthTexture)N=f(w.format===Zi,w.type),dt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,N,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,N,$.width,$.height,0,ot,bt,null));else if(w.isDataTexture)if(it.length>0){rt&&dt&&e.texStorage2D(n.TEXTURE_2D,Nt,N,it[0].width,it[0].height);for(let nt=0,qt=it.length;nt<qt;nt++)X=it[nt],rt?mt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,X.width,X.height,ot,bt,X.data):e.texImage2D(n.TEXTURE_2D,nt,N,X.width,X.height,0,ot,bt,X.data);w.generateMipmaps=!1}else rt?(dt&&e.texStorage2D(n.TEXTURE_2D,Nt,N,$.width,$.height),mt&&Xe(w,$,ot,bt)):e.texImage2D(n.TEXTURE_2D,0,N,$.width,$.height,0,ot,bt,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,N,it[0].width,it[0].height,$.depth);for(let nt=0,qt=it.length;nt<qt;nt++)if(X=it[nt],w.format!==Ne)if(ot!==null)if(rt){if(mt)if(w.layerUpdates.size>0){let Et=ch(X.width,X.height,w.format,w.type);for(let gt of w.layerUpdates){let Xt=X.data.subarray(gt*Et/X.data.BYTES_PER_ELEMENT,(gt+1)*Et/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,gt,X.width,X.height,1,ot,Xt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,$.depth,ot,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,N,X.width,X.height,$.depth,0,X.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,$.depth,ot,bt,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,N,X.width,X.height,$.depth,0,ot,bt,X.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&dt&&e.texStorage2D(n.TEXTURE_2D,Nt,N,it[0].width,it[0].height);for(let nt=0,qt=it.length;nt<qt;nt++)X=it[nt],w.format!==Ne?ot!==null?rt?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,X.width,X.height,ot,X.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,N,X.width,X.height,0,X.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,X.width,X.height,ot,bt,X.data):e.texImage2D(n.TEXTURE_2D,nt,N,X.width,X.height,0,ot,bt,X.data)}else if(w.isDataArrayTexture)if(rt){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,N,$.width,$.height,$.depth),mt)if(w.layerUpdates.size>0){let nt=ch($.width,$.height,w.format,w.type);for(let qt of w.layerUpdates){let Et=$.data.subarray(qt*nt/$.data.BYTES_PER_ELEMENT,(qt+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,$.width,$.height,1,ot,bt,Et)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ot,bt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,$.width,$.height,$.depth,0,ot,bt,$.data);else if(w.isData3DTexture)rt?(dt&&e.texStorage3D(n.TEXTURE_3D,Nt,N,$.width,$.height,$.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ot,bt,$.data)):e.texImage3D(n.TEXTURE_3D,0,N,$.width,$.height,$.depth,0,ot,bt,$.data);else if(w.isFramebufferTexture){if(dt)if(rt)e.texStorage2D(n.TEXTURE_2D,Nt,N,$.width,$.height);else{let nt=$.width,qt=$.height;for(let Et=0;Et<Nt;Et++)e.texImage2D(n.TEXTURE_2D,Et,N,nt,qt,0,ot,bt,null),nt>>=1,qt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),d.add(w),nt.onpaint=Xt=>{let Ie=Xt.changedElements;for(let wi of d)Ie.includes(wi.image)&&(wi.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize($)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let Et=Math.ceil(qt.width),gt=Math.ceil(qt.height);if(Et===0||gt===0)return;(dt||R.__width!==Et||R.__height!==gt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Et,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Et,R.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Et,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&dt){let nt=kt(it[0]);e.texStorage2D(n.TEXTURE_2D,Nt,N,nt.width,nt.height)}for(let nt=0,qt=it.length;nt<qt;nt++)X=it[nt],rt?mt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ot,bt,X):e.texImage2D(n.TEXTURE_2D,nt,N,ot,bt,X);w.generateMipmaps=!1}else if(rt){if(dt){let nt=kt($);e.texStorage2D(n.TEXTURE_2D,Nt,N,nt.width,nt.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,bt,$)}else e.texImage2D(n.TEXTURE_2D,0,N,ot,bt,$);E(w)&&w.mipmapsAutoUpdate===!0&&M(et),ht.__version=at.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pi(R,w,V){if(w.image.length!==6)return;let et=ve(R,w),j=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let at=i.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(n.TEXTURE0+V);let ht=te.getPrimaries(te.workingColorSpace),K=w.colorSpace===fn?null:te.getPrimaries(w.colorSpace),$=w.colorSpace===fn||ht===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,bt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!ot&&!bt?N[gt]=A(w.image[gt],!0,s.maxCubemapSize):N[gt]=bt?w.image[gt].image:w.image[gt],N[gt]=Lt(w,N[gt]);let X=N[0],it=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),dt=b(w.internalFormat,it,rt,w.normalized,w.colorSpace),mt=w.isVideoTexture!==!0,Nt=at.__version===void 0||et===!0,nt=j.dataReady,qt=y(w,X);he(n.TEXTURE_CUBE_MAP,w);let Et;if(w.isDepthTexture){if(dt=f(w.format===Zi,w.type),Nt)if(mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,X.width,X.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,X.width,X.height,0,it,rt,null)}else if(ot){mt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,dt,X.width,X.height);for(let gt=0;gt<6;gt++){Et=N[gt].mipmaps;for(let Xt=0;Xt<Et.length;Xt++){let Ie=Et[Xt];w.format!==Ne?it!==null?mt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ie.width,Ie.height,it,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,dt,Ie.width,Ie.height,0,Ie.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ie.width,Ie.height,it,rt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,dt,Ie.width,Ie.height,0,it,rt,Ie.data)}}}else{if(Et=w.mipmaps,mt&&Nt){Et.length>0&&qt++;let gt=kt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,it,rt,N[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,N[gt].width,N[gt].height,0,it,rt,N[gt].data);for(let Xt=0;Xt<Et.length;Xt++){let wi=Et[Xt].image[gt].image;mt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,wi.width,wi.height,it,rt,wi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,dt,wi.width,wi.height,0,it,rt,wi.data)}}else{mt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,it,rt,N[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,it,rt,N[gt]);for(let Xt=0;Xt<Et.length;Xt++){let Ie=Et[Xt];mt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,it,rt,Ie.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,dt,it,rt,Ie.image[gt])}}}E(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),at.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xe(R,w,V,et,j,at){let ht=r.convert(V.format,V.colorSpace),K=r.convert(V.type),$=b(V.internalFormat,ht,K,V.normalized,V.colorSpace),ot=i.get(w),bt=i.get(V);if(bt.__renderTarget=w,!ot.__hasExternalTextures){let N=Math.max(1,w.width>>at),X=Math.max(1,w.height>>at);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,at,$,N,X,w.depth,0,ht,K,null):e.texImage2D(j,at,$,N,X,0,ht,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),lt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,j,bt.__webglTexture,0,ye(w)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,j,bt.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(R,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let et=w.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=f(w.stencilBuffer,j),ht=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(w),at,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(w),at,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,at,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,R)}else{let et=w.textures;for(let j=0;j<et.length;j++){let at=et[j],ht=r.convert(at.format,at.colorSpace),K=r.convert(at.type),$=b(at.internalFormat,ht,K,at.normalized,at.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(w),$,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(w),$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(R,w,V){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(w.depthTexture);j.__renderTarget=w;let at=et?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||at.width!==w.width||at.height!==w.height)&&(at.width=w.width,at.height=w.height,w.depthTexture.needsUpdate=!0),et?xt(w.depthTexture,0):pt(w.depthTexture,0);let ht=j.__webglTexture,K=ye(w),$=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ot=w.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Gi)lt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,$,ht,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ot,$,ht,0);else if(w.depthTexture.format===Zi)lt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,$,ht,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ot,$,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(R){let w=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=et}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Ye(w.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],R,0):Ye(w.__webglFramebuffer,R,0);else if(V){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=n.createRenderbuffer(),Si(w.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Si(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mi(R,w,V){let et=i.get(R);w!==void 0&&xe(et.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&li(R)}function gi(R){let w=R.texture,V=i.get(R),et=i.get(w);R.addEventListener("dispose",D),P(R);let j=R.textures,at=R.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=w.version,a.memory.textures++),at){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let $=0;$<w.mipmaps.length;$++)V.__webglFramebuffer[K][$]=n.createFramebuffer()}else V.__webglFramebuffer[K]=n.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)V.__webglFramebuffer[K]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ht)for(let K=0,$=j.length;K<$;K++){let ot=i.get(j[K]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let $=j[K];V.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let ot=r.convert($.format,$.colorSpace),bt=r.convert($.type),N=b($.internalFormat,ot,bt,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),X=ye(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,N,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,V.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Si(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),he(n.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)xe(V.__webglFramebuffer[K][$],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else xe(V.__webglFramebuffer[K],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,$=j.length;K<$;K++){let ot=j[K],bt=i.get(ot),N=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,bt.__webglTexture),he(N,ot),xe(V.__webglFramebuffer,R,ot,n.COLOR_ATTACHMENT0+K,N,0),E(ot)&&M(N)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),he(K,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)xe(V.__webglFramebuffer[$],R,w,n.COLOR_ATTACHMENT0,K,$);else xe(V.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,K,0);E(w)?M(K):w.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&li(R)}function F(R){let w=R.textures;for(let V=0,et=w.length;V<et;V++){let j=w[V];if(E(j)&&j.mipmapsAutoUpdate===!0){let at=_(R),ht=i.get(j).__webglTexture;e.bindTexture(at,ht),M(at),e.unbindTexture()}}}let vi=[];function _e(R){if(R.samples>0){if(lt(R)===!1){let w=R.textures,V=R.width,et=R.height,j=n.COLOR_BUFFER_BIT,at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(R),K=w.length>1;if(K)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let bt=i.get(w[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,V,et,0,0,V,et,j,n.NEAREST),l===!0&&(vi.length=0,vi.push(n.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&vi.push(at),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let bt=i.get(w[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(R){let w=a.render.frame;c.get(R)!==w&&(c.set(R,w),R.update())}function Lt(R,w){let V=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Wn&&V!==fn&&(te.getTransfer(V)===le?(et!==Ne||j!==ri)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",V)),w}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Wt,this.resetTextureUnits=Q,this.getTextureUnits=ft,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=Ct,this.setTextureCube=xt,this.rebindTextures=mi,this.setupRenderTarget=gi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=lt,this.dispose=O}function dv(n,t){function e(i,s=fn){let r,a=te.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ql)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mr)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jl)return n.BYTE;if(i===jl)return n.SHORT;if(i===Rn)return n.UNSIGNED_SHORT;if(i===qa)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Ze)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===gr)return n.RGB;if(i===Ne)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===ts)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===Pn)return n.RG;if(i===Za)return n.RG_INTEGER;if(i===Ls)return n.RGBA_INTEGER;if(i===vr||i===xr||i===_r||i===yr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Ja||i===ja||i===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===to||i===eo||i===io||i===no||i===so||i===Mr||i===ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===to||i===eo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===no)return r.COMPRESSED_R11_EAC;if(i===so)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mr)return r.COMPRESSED_RG11_EAC;if(i===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ao||i===oo||i===lo||i===ho||i===co||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===_o||i===yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===bo||i===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wo||i===To||i===br||i===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qi({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,p=null,v=null,x=typeof XRWebGLBinding<"u",m=new Th,g={},A=e.getContextAttributes(),E=null,M=null,_=[],b=[],f=new Bt,y=null,P=null,S=new We;S.viewport=new re;let C=new We;C.viewport=new re;let D=[S,C],I=new za,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=_[Z];return pt===void 0&&(pt=new Ts,_[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=_[Z];return pt===void 0&&(pt=new Ts,_[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=_[Z];return pt===void 0&&(pt=new Ts,_[Z]=pt),pt.getHandSpace()};function z(Z){let pt=b.indexOf(Z.inputSource);if(pt===-1)return;let yt=_[pt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,h||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<_.length;Z++){let pt=b[Z];pt!==null&&(b[Z]=null,_[Z].disconnect(pt))}L=null,O=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(f.width,f.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),A.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ct=null,xt=null;A.depth&&(xt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=A.stencil?Zi:Gi,Ct=A.stencil?Qn:di);let Vt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Me(u.textureWidth,u.textureHeight,{format:Ne,type:ri,depthTexture:new Ni(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Me(p.framebufferWidth,p.framebufferHeight,{format:Ne,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Z){for(let pt=0;pt<Z.removed.length;pt++){let yt=Z.removed[pt],Ct=b.indexOf(yt);Ct>=0&&(b[Ct]=null,_[Ct].disconnect(yt))}for(let pt=0;pt<Z.added.length;pt++){let yt=Z.added[pt],Ct=b.indexOf(yt);if(Ct===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=b.length){b.push(yt),Ct=Vt;break}else if(b[Vt]===null){b[Vt]=yt,Ct=Vt;break}if(Ct===-1)break}let xt=_[Ct];xt&&xt.connect(yt)}}function q(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,yt=Z.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),I.near=C.near=S.near=pt,I.far=C.far=S.far=yt,(L!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,O=I.far),I.layers.mask=Z.layers.mask|6,S.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let Ct=Z.parent,xt=I.cameras;q(I,Ct);for(let Vt=0;Vt<xt.length;Vt++)q(xt[Vt],Ct);I.projectionMatrix.copy(S.projectionMatrix),I.projectionMatrixInverse.copy(S.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,I,Ct)};function Q(Z,pt,yt){yt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ma*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let ft=null;function Mt(Z,pt){if(c=pt.getViewerPose(h||a),v=pt,c!==null){let yt=c.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Ct=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let It=0;It<yt.length;It++){let he=yt[It],ve=null;if(p!==null)ve=p.getViewport(he);else{let Xe=d.getViewSubImage(u,he);ve=Xe.viewport,It===0&&(t.setRenderTargetTextures(M,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(M))}let jt=D[It];jt===void 0&&(jt=new We,jt.layers.enable(It),jt.viewport=new re,D[It]=jt),jt.matrix.fromArray(he.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(he.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ve.x,ve.y,ve.width,ve.height),It===0&&(I.matrix.copy(jt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push(jt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&m.init(It,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let It=0;It<yt.length;It++){let he=yt[It].camera;if(he){let ve=g[he];ve||(ve=new rr,g[he]=ve);let jt=d.getCameraImage(he);ve.sourceTexture=jt}}}}for(let yt=0;yt<_.length;yt++){let Ct=b[yt],xt=_[yt];Ct!==null&&xt!==void 0&&xt.update(Ct,pt,h||a)}ft&&ft(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),v=null}let Wt=new Vu;Wt.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},mv=new zt,Ju=new Ft;Ju.set(-1,0,0,0,1,0,0,0,1);function gv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,oh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,A,E):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Oe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Oe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),E=A.envMap,M=A.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ju),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,A,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,A){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Oe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vv(n,t,e,i){let s={},r={};function a(A,E){let M=E.program;i.uniformBlockBinding(A,M,s[A.id])}function o(A,E){let M=s[A.id];M===void 0&&(v(A),M=l(A),s[A.id]=M,A.addEventListener("dispose",m));let _=E.program;i.updateUBOMapping(A,_);let b=t.render.frame;r[A.id]!==b&&(h(A),r[A.id]=b)}function l(A){let E=n.createBuffer(),M=A.__size,_=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function h(A){let E=s[A.id],M=A.uniforms,_=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,f=M.length;b<f;b++){let y=M[b];if(Array.isArray(y))for(let P=0,S=y.length;P<S;P++)c(y[P],b,P,_);else c(y,b,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(A,E,M,_){if(u(A,E,M,_)===!0){let b=A.__offset,f=A.value;if(Array.isArray(f)){let y=0;for(let P=0;P<f.length;P++){let S=f[P],C=x(S,!0);d(S,A.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,A.__data)}}function d(A,E,M){typeof A=="number"||typeof A=="boolean"?E[M]=A:A.isMatrix3?(E[M]=A.elements[0],E[M+1]=A.elements[1],E[M+2]=A.elements[2],E[M+3]=0,E[M+4]=A.elements[3],E[M+5]=A.elements[4],E[M+6]=A.elements[5],E[M+7]=0,E[M+8]=A.elements[6],E[M+9]=A.elements[7],E[M+10]=A.elements[8],E[M+11]=0):ArrayBuffer.isView(A)?E.set(A.subarray(0,E.length-M),M):A.toArray(E,M)}function u(A,E,M,_){let b=A.value,f=E+"_"+M;if(Array.isArray(b)){_[f]===void 0&&(_[f]=[]);let y=_[f],P=!1;for(let S=0;S<b.length;S++)p(b[S],y,S)===!0&&(P=!0);return P}return p(b,_,f)}function p(A,E,M){if(E[M]===void 0)return typeof A=="number"||typeof A=="boolean"?E[M]=A:ArrayBuffer.isView(A)?E[M]=A.slice():E[M]=A.clone(),!0;{let _=E[M];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return E[M]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(_.equals(A)===!1)return _.copy(A),!0}}return!1}function v(A){let E=A.uniforms,M=0,_=16;for(let f=0,y=E.length;f<y;f++){let P=Array.isArray(E[f])?E[f]:[E[f]];for(let S=0,C=P.length;S<C;S++){let D=P[S],I=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(E[f])||Array.isArray(D.value),O=M;for(let k=0,J=I.length;k<J;k++){let q=I[k],Q=x(q,L),ft=M%_,Mt=ft%Q.boundary,Wt=ft+Mt;M+=Mt,Wt!==0&&_-Wt<Q.storage&&(M+=_-Wt),k===0&&(O=M),M+=Q.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((M-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let b=M%_;return b>0&&(M+=_-b),A.__size=M,A.__cache={},this}function x(A,E){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=16,M.storage=48):A.isMatrix4?(M.boundary=16,M.storage=64):A.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(M.boundary=16,M.storage=A.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",A),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(A){let E=A.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let A in s)n.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:g}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function _v(){return $i===null&&($i=new Yn(xv,16,16,Pn,Ze),$i.name="DFG_LUT",$i.minFilter=Re,$i.magFilter=Re,$i.wrapS=zi,$i.wrapT=zi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var No=class{constructor(t={}){let{canvas:e=du(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ri}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let x=p,m=new Set([Ls,Za,Ka]),g=new Set([ri,di,Rn,Qn,Xa,Ya]),A=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,b=null,f=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,D=null,I=null,L=null,O=null;this._outputColorSpace=si;let z=0,k=0,J=null,q=-1,Q=null,ft=new re,Mt=new re,Wt=null,Z=new ie(0),pt=0,yt=e.width,Ct=e.height,xt=1,Vt=null,Pe=null,It=new re(0,0,yt,Ct),he=new re(0,0,yt,Ct),ve=!1,jt=new Kn,Xe=new Aa,Ae=!1,pi=!1,xe=new zt,Si=new B,Ye=new re,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mi=!1;function gi(){return J===null?xt:1}let F=i;function vi(T,U){return e.getContext(T,U)}let _e,ye,lt,De,Lt,kt,R,w,V,et,j,at,ht,K,$,ot,bt,N,X,it,rt,dt,mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let U="webgl2";if(F=vi(U,T),F===null)throw vi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(T){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+T.message),T}function Nt(){_e=new P0(F),_e.init(),rt=new dv(F,_e),ye=new _0(F,_e,t,rt),lt=new cv(F,_e),ye.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),I=F.createFramebuffer(),L=F.createFramebuffer(),O=F.createFramebuffer(),De=new N0(F),Lt=new $g,kt=new uv(F,_e,lt,Lt,ye,rt,De),R=new R0(S),w=new Lf(F),dt=new v0(F,w),V=new I0(F,w,De,dt),et=new U0(F,V,w,dt,De),N=new D0(F,ye,kt),$=new y0(Lt),j=new Zg(S,R,_e,ye,dt,$),at=new gv(S,Lt),ht=new jg,K=new sv(_e),bt=new g0(S,R,lt,et,v,l),ot=new hv(S,et,ye),mt=new vv(F,De,ye,lt),X=new x0(F,_e,De),it=new L0(F,_e,De),De.programs=j.programs,S.capabilities=ye,S.extensions=_e,S.properties=Lt,S.renderLists=ht,S.shadowMap=ot,S.state=lt,S.info=De}x!==ri&&(P=new O0(x,e.width,e.height,o,s,r));let nt=new Ah(S,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(yt,Ct,!1))},this.getSize=function(T){return T.set(yt,Ct)},this.setSize=function(T,U,W=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,Ct=U,e.width=Math.floor(T*xt),e.height=Math.floor(U*xt),W===!0&&(e.style.width=T+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(yt*xt,Ct*xt).floor()},this.setDrawingBufferSize=function(T,U,W){yt=T,Ct=U,xt=W,e.width=Math.floor(T*W),e.height=Math.floor(U*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===ri){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(It)},this.setViewport=function(T,U,W,G){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,U,W,G),lt.viewport(ft.copy(It).multiplyScalar(gi()).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,U,W,G){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,U,W,G),lt.scissor(Mt.copy(he).multiplyScalar(gi()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){lt.setScissorTest(ve=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,W=!0){let G=0;if(T){let H=!1;if(J!==null){let ct=J.texture.format;H=m.has(ct)}if(H){let ct=J.texture.type,St=g.has(ct),ut=bt.getClearColor(),_t=bt.getClearAlpha(),Rt=ut.r,Ot=ut.g,Qt=ut.b;St?(A[0]=Rt,A[1]=Ot,A[2]=Qt,A[3]=_t,F.clearBufferuiv(F.COLOR,0,A)):(E[0]=Rt,E[1]=Ot,E[2]=Qt,E[3]=_t,F.clearBufferiv(F.COLOR,0,E))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P!==null&&P.dispose(),bt.dispose(),ht.dispose(),K.dispose(),kt.dispose(),Lt.dispose(),R.dispose(),et.dispose(),V.dispose(),dt.dispose(),mt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",ic),nt.removeEventListener("sessionend",nc),Fn.stop()};function qt(T){T.preventDefault(),rh("WebGLRenderer: Context Lost."),C=!0}function Et(){rh("WebGLRenderer: Context Restored."),C=!1;let T=De.autoReset,U=ot.enabled,W=ot.autoUpdate,G=ot.needsUpdate,H=ot.type;Nt(),De.autoReset=T,ot.enabled=U,ot.autoUpdate=W,ot.needsUpdate=G,ot.type=H}function gt(T){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){let U=T.target;U.removeEventListener("dispose",Xt),Ie(U)}function Ie(T){wi(T),Lt.remove(T)}function wi(T){let U=Lt.get(T).programs;U!==void 0&&(U.forEach(function(W){j.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,W,G,H,ct){U===null&&(U=li);let St=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=Bd(T,U,W,G,H);lt.setMaterial(G,St);let _t=W.index,Rt=1;if(G.wireframe===!0){if(_t=V.getWireframeAttribute(W),_t===void 0)return;Rt=2}let Ot=W.drawRange,Qt=W.attributes.position,Tt=Ot.start*Rt,Zt=(Ot.start+Ot.count)*Rt;ct!==null&&(Tt=Math.max(Tt,ct.start*Rt),Zt=Math.min(Zt,(ct.start+ct.count)*Rt)),_t!==null?(Tt=Math.max(Tt,0),Zt=Math.min(Zt,_t.count)):Qt!=null&&(Tt=Math.max(Tt,0),Zt=Math.min(Zt,Qt.count));let Ee=Zt-Tt;if(Ee<0||Ee===1/0)return;dt.setup(H,G,ut,W,_t);let fe,ce=X;if(_t!==null&&(fe=w.get(_t),ce=it,ce.setIndex(fe)),H.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*gi()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(H.isLine){let $e=G.linewidth;$e===void 0&&($e=1),lt.setLineWidth($e*gi()),H.isLineSegments?ce.setMode(F.LINES):H.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else H.isPoints?ce.setMode(F.POINTS):H.isSprite&&ce.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $e=H._multiDrawStarts,wt=H._multiDrawCounts,ni=H._multiDrawCount,ae=_t?w.get(_t).bytesPerElement:1,On=Lt.get(G).currentProgram.getUniforms();for(let Je=0;Je<ni;Je++)On.setValue(F,"_gl_DrawID",Je),ce.render($e[Je]/ae,wt[Je])}else if(H.isInstancedMesh)ce.renderInstances(Tt,Ee,H.count);else if(W.isInstancedBufferGeometry){let $e=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,$e);ce.renderInstances(Tt,Ee,wt)}else ce.render(Tt,Ee)};function ec(T,U,W,G){D!==null&&T.isNodeMaterial&&D.setObject(G,T),Ae===!0&&$.setState(T,W,!1),T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=Oe,T.needsUpdate=!0,Hs(T,U,G),T.side=Xi,T.needsUpdate=!0,Hs(T,U,G),T.side=ke):Hs(T,U,G)}this.compile=function(T,U,W=null){W===null&&(W=T),D!==null&&D.renderStart(T,U,W),b=K.get(W),b.init(U),y.push(b),W.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),pi=this.localClippingEnabled,Ae=$.init(this.clippingPlanes,pi),Ae===!0&&$.setGlobalState(this.clippingPlanes,U),D!==null&&ot.render(b.state.shadowsArray,W,U);let G=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ut=ct[St];ec(ut,W,U,H),G.add(ut)}else ec(ct,W,U,H),G.add(ct)}),b=y.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(T,U,W=null){let G=this.compile(T,U,W);return new Promise(H=>{function ct(){if(G.forEach(function(St){let _t=Lt.get(St).currentProgram;(_t===void 0||_t.isReady())&&G.delete(St)}),G.size===0){H(T);return}setTimeout(ct,10)}_e.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let al=null;function Od(T){al&&al(T)}function ic(){Fn.stop()}function nc(){Fn.start()}let Fn=new Vu;Fn.setAnimationLoop(Od),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(T){al=T,nt.setAnimationLoop(T),T===null?Fn.stop():Fn.start()},nt.addEventListener("sessionstart",ic),nt.addEventListener("sessionend",nc),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(T,U);let W=nt.enabled===!0&&nt.isPresenting===!0,G=P!==null&&(J===null||W)&&P.begin(S,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,U,J),b=K.get(T,y.length),b.init(U),b.state.textureUnits=kt.getTextureUnits(),y.push(b),xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Xe.setFromArrayCamera(U):jt.setFromProjectionMatrix(xe,_i,U.reversedDepth),pi=this.localClippingEnabled,Ae=$.init(this.clippingPlanes,pi),_=ht.get(T,f.length),_.init(),f.push(_),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=S.xr.getDepthSensingMesh();St!==null&&ol(St,U,-1/0,S.sortObjects)}ol(T,U,0,S.sortObjects),_.finish(),D!==null&&D.updateLights(b.state.lightsArray),S.sortObjects===!0&&_.sort(Vt,Pe),mi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,mi&&bt.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&$.beginShadows();let H=b.state.shadowsArray;if(ot.render(H,T,U),Ae===!0&&$.endShadows(),(G&&P.hasRenderPass())===!1){let St=_.opaque,ut=_.transmissive;if(b.setupLights(),U.isArrayCamera){let _t=U.cameras;if(ut.length>0)for(let Rt=0,Ot=_t.length;Rt<Ot;Rt++){let Qt=_t[Rt];rc(St,ut,T,Qt)}mi&&bt.render(T);for(let Rt=0,Ot=_t.length;Rt<Ot;Rt++){let Qt=_t[Rt];sc(_,T,Qt,Qt.viewport)}}else ut.length>0&&rc(St,ut,T,U),mi&&bt.render(T),sc(_,T,U)}J!==null&&k===0&&(kt.updateMultisampleRenderTarget(J),kt.updateRenderTargetMipmap(J)),G&&P.end(S),T.isScene===!0&&T.onAfterRender(S,T,U),dt.resetDefaultState(),q=-1,Q=null,y.pop(),y.length>0?(b=y[y.length-1],kt.setTextureUnits(b.state.textureUnits),Ae===!0&&$.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?_=f[f.length-1]:_=null,D!==null&&D.renderEnd()};function ol(T,U,W,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let St=U.isArrayCamera?Xe:jt;if(!T.frustumCulled||T.intersectsFrustum(St)){G&&Ye.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let ut=et.update(T),_t=T.material;_t.visible&&_.push(T,ut,_t,W,Ye.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let St=U.isArrayCamera?Xe:jt;if(!T.frustumCulled||T.intersectsFrustum(St)){let ut=et.update(T),_t=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ye.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ye.copy(ut.boundingSphere.center)),Ye.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(_t)){let Rt=ut.groups;for(let Ot=0,Qt=Rt.length;Ot<Qt;Ot++){let Tt=Rt[Ot],Zt=_t[Tt.materialIndex];Zt&&Zt.visible&&_.push(T,ut,Zt,W,Ye.z,Tt,U)}}else _t.visible&&_.push(T,ut,_t,W,Ye.z,null,U)}}}let ct=T.children;for(let St=0,ut=ct.length;St<ut;St++)ol(ct[St],U,W,G)}function sc(T,U,W,G){let{opaque:H,transmissive:ct,transparent:St}=T;b.setupLightsView(W),Ae===!0&&$.setGlobalState(S.clippingPlanes,W),G&&lt.viewport(ft.copy(G)),H.length>0&&Ur(H,U,W),ct.length>0&&Ur(ct,U,W),St.length>0&&Ur(St,U,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function rc(T,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Tt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Me(1,1,{generateMipmaps:!0,type:Tt?Ze:ri,minFilter:dn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ct=b.state.transmissionRenderTarget[G.id],St=G.viewport||ft;ct.setSize(St.z*S.transmissionResolutionScale,St.w*S.transmissionResolutionScale);let ut=S.getRenderTarget(),_t=S.getActiveCubeFace(),Rt=S.getActiveMipmapLevel();S.setRenderTarget(ct),S.getClearColor(Z),pt=S.getClearAlpha(),pt<1&&S.setClearColor(16777215,.5),S.clear(),mi&&bt.render(W);let Ot=S.toneMapping;S.toneMapping=Ki;let Qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),Ae===!0&&$.setGlobalState(S.clippingPlanes,G),Ur(T,W,G),kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Zt=0,Ee=U.length;Zt<Ee;Zt++){let fe=U[Zt],{object:ce,geometry:$e,material:wt,group:ni}=fe;if(wt.side===ke&&ce.layers.test(G.layers)){let ae=wt.side;wt.side=Oe,wt.needsUpdate=!0,ac(ce,W,G,$e,wt,ni),wt.side=ae,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct))}S.setRenderTarget(ut,_t,Rt),S.setClearColor(Z,pt),Qt!==void 0&&(G.viewport=Qt),S.toneMapping=Ot}function Ur(T,U,W){let G=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ct=T.length;H<ct;H++){let St=T[H],{object:ut,geometry:_t,group:Rt}=St,Ot=St.material;Ot.allowOverride===!0&&G!==null&&(Ot=G),ut.layers.test(W.layers)&&ac(ut,U,W,_t,Ot,Rt)}}function ac(T,U,W,G,H,ct){D!==null&&H.isNodeMaterial&&D.setObject(T,H),T.onBeforeRender(S,U,W,G,H,ct),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(S,U,W,G,T,ct),H.transparent===!0&&H.side===ke&&H.forceSinglePass===!1?(H.side=Oe,H.needsUpdate=!0,S.renderBufferDirect(W,U,G,H,T,ct),H.side=Xi,H.needsUpdate=!0,S.renderBufferDirect(W,U,G,H,T,ct),H.side=ke):S.renderBufferDirect(W,U,G,H,T,ct),T.onAfterRender(S,U,W,G,H,ct)}function oc(T){let U=0;for(let W of T)W.texture!==null&&U++;return U}function Hs(T,U,W){U.isScene!==!0&&(U=li);let G=Lt.get(T),H=b.state.lights,ct=b.state.shadowsArray,St=H.state.version,ut=j.getParameters(T,H.state,ct,U,W,b.state.lightProbeGridArray),_t=j.getProgramCacheKey(ut),Rt=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=R.get(T.envMap||G.environment,Ot),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",Xt),Rt=new Map,G.programs=Rt,G.programVariants=new Map);let Qt=Rt.get(_t);if(Qt!==void 0){if(G.currentProgram===Qt&&G.lightsStateVersion===St)return hc(T,ut),Qt}else ut.uniforms=j.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,W,ut),T.onBeforeCompile(ut,S),Qt=j.acquireProgram(ut,_t),Rt.set(_t,Qt),G.uniforms=ut.uniforms;let Tt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=$.uniform),hc(T,ut),G.needsLights=Vd(T),G.lightsStateVersion=St,G.needsLights&&(Tt.ambientLightColor.value=H.state.ambient,Tt.sunLights.value=H.state.sun,Tt.sunLightShadows.value=H.state.sunShadow,Tt.directionalLights.value=H.state.directional,Tt.directionalLightShadows.value=H.state.directionalShadow,Tt.spotLights.value=H.state.spot,Tt.spotLightShadows.value=H.state.spotShadow,Tt.rectAreaLights.value=H.state.rectArea,Tt.ltc_1.value=H.state.rectAreaLTC1,Tt.ltc_2.value=H.state.rectAreaLTC2,Tt.pointLights.value=H.state.point,Tt.pointLightShadows.value=H.state.pointShadow,Tt.hemisphereLights.value=H.state.hemi,Tt.sunShadowMatrix.value=H.state.sunShadowMatrix,Tt.sunShadowCascade.value=H.state.sunShadowCascade,Tt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Tt.spotLightMatrix.value=H.state.spotLightMatrix,Tt.spotLightMap.value=H.state.spotLightMap,Tt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=oc(b.state.lightProbeGridArray),G.currentProgram=Qt,G.uniformsList=null,Qt}function kd(T,U,W,G,H){let ct=Lt.get(T),St=ct.currentProgram.id+","+G+","+H,ut=ct.programVariants.get(St);return ut===void 0?(ut=Hs(T,U,W),ct.programVariants.set(St,ut)):(ct.currentProgram=ut,ct.uniformsList=null,ct.outputColorSpace=G,ct.toneMapping=H),ut}function lc(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ns.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function hc(T,U){let W=Lt.get(T);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Bd(T,U,W,G,H){U.isScene!==!0&&(U=li),kt.resetTextureUnits();let ct=U.fog,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,ut=J===null?S.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:te.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Rt=R.get(G.envMap||St,_t),Ot=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Qt=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,Ee=!!W.morphAttributes.color,fe=Ki;G.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(fe=S.toneMapping);let ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=ce!==void 0?ce.length:0,wt=Lt.get(G),ni=b.state.lights;if(Ae===!0&&(pi===!0||T!==Q)){let pe=T===Q&&G.id===q;$.setState(G,T,pe)}let ae=!1,On=!1;G.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==ni.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Rt||G.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==$.numPlanes||wt.numIntersection!==$.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==Qt||wt.morphTargets!==Tt||wt.morphNormals!==Zt||wt.morphColors!==Ee||wt.morphTargetsCount!==$e||wt.numLightProbeGrids!==oc(b.state.lightProbeGridArray)?ae=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==fe)&&(On=!0):(ae=!0,wt.__version=G.version);let Je=wt.currentProgram;(ae===!0||On===!0)&&(Je=On===!0?kd(G,U,H,ut,fe):Hs(G,U,H),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Je,wt));let Fr=!1,gn=!1,kn=!1,se=Je.getUniforms(),He=wt.uniforms;if(lt.useProgram(Je.program)&&(Fr=!0,gn=!0,kn=!0),G.id!==q&&(q=G.id,gn=!0),Fr||Q!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),se.setValue(F,"projectionMatrix",T.projectionMatrix),se.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ue=se.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,Si.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&se.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&se.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,gn=!0,kn=!0)}if(wt.needsLights&&(ni.state.sunShadowMap.length>0&&se.setValue(F,"sunShadowMap",ni.state.sunShadowMap,kt),ni.state.directionalShadowMap.length>0&&se.setValue(F,"directionalShadowMap",ni.state.directionalShadowMap,kt),ni.state.spotShadowMap.length>0&&se.setValue(F,"spotShadowMap",ni.state.spotShadowMap,kt),ni.state.pointShadowMap.length>0&&se.setValue(F,"pointShadowMap",ni.state.pointShadowMap,kt)),H.isSkinnedMesh){se.setOptional(F,H,"bindMatrix"),se.setOptional(F,H,"bindMatrixInverse");let pe=H.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),se.setValue(F,"boneTexture",pe.boneTexture,kt))}H.isBatchedMesh&&(se.setOptional(F,H,"batchingTexture"),se.setValue(F,"batchingTexture",H._matricesTexture,kt),se.setOptional(F,H,"batchingIdTexture"),se.setValue(F,"batchingIdTexture",H._indirectTexture,kt),se.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&se.setValue(F,"batchingColorTexture",H._colorsTexture,kt));let Ti=W.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&N.update(H,W,Je),(gn||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,se.setValue(F,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(He.envMapIntensity.value=U.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=_v()),gn){if(se.setValue(F,"toneMappingExposure",S.toneMappingExposure),wt.needsLights&&zd(He,kn),ct&&G.fog===!0&&at.refreshFogUniforms(He,ct),at.refreshMaterialUniforms(He,G,xt,Ct,b.state.transmissionRenderTarget[T.id]),wt.needsLights&&wt.numLightProbeGrids>0){let pe=M,Ue=0;for(let Oi of b.state.lightProbeGridArray)Oi.texture!==null&&(pe.textures[Ue]=Oi.texture,pe.min[Ue]=Oi.boundingBox.min,pe.max[Ue]=Oi.boundingBox.max,pe.resolution[Ue]=Oi.resolution,pe.intensity[Ue]=Oi.intensity,Ue++);for(let Oi in pe)pe[Oi].length=Ue;He.probesSH.value=pe.textures,He.probesMin.value=pe.min,He.probesMax.value=pe.max,He.probesResolution.value=pe.resolution,He.probesIntensity.value=pe.intensity}Ns.upload(F,lc(wt),He,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ns.upload(F,lc(wt),He,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&se.setValue(F,"center",H.center),se.setValue(F,"modelViewMatrix",H.modelViewMatrix),se.setValue(F,"normalMatrix",H.normalMatrix),se.setValue(F,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let pe=G.uniformsGroups;for(let Ue=0,Oi=pe.length;Ue<Oi;Ue++){let uc=pe[Ue];mt.update(uc,Je),mt.bind(uc,Je)}}return Je}function zd(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Vd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,U,W){let G=Lt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=U,Lt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let W=Lt.get(T);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,W=0){J=T,z=U,k=W;let G=null,H=!1,ct=!1;if(T){let ut=Lt.get(T);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),ft.copy(T.viewport),Mt.copy(T.scissor),Wt=T.scissorTest,lt.viewport(ft),lt.scissor(Mt),lt.setScissorTest(Wt),q=-1;return}else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(ut.__hasExternalTextures)kt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(ut.__boundDepthTexture!==Ot){if(Ot!==null&&Lt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let Rt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?G=Rt[U][W]:G=Rt[U],H=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?G=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?G=Rt[W]:G=Rt,ft.copy(T.viewport),Mt.copy(T.scissor),Wt=T.scissorTest}else ft.copy(It).multiplyScalar(xt).round(),Mt.copy(he).multiplyScalar(xt).round(),Wt=ve;if(W!==0&&(G=I),lt.bindFramebuffer(F.FRAMEBUFFER,G)&&lt.drawBuffers(T,G),lt.viewport(ft),lt.scissor(Mt),lt.setScissorTest(Wt),H){let ut=Lt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,W)}else if(ct){let ut=U;for(let _t=0;_t<T.textures.length;_t++){let Rt=Lt.get(T.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,Rt.__webglTexture,W,ut)}}else if(T!==null&&W!==0){let ut=Lt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,W)}q=-1};function cc(T){let U=Lt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ye.textureFormatReadable(T.format),U.__typeReadable=ye.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,W,G,H,ct,St,ut=0){if(!(T&&T.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let Rt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);try{let Ot=T.textures[ut],Qt=Ot.format,Tt=Ot.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Zt=cc(Ot);if(Zt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&W>=0&&W<=T.height-H&&F.readPixels(U,W,G,H,rt.convert(Qt),rt.convert(Tt),ct)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,U,W,G,H,ct,St,ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(U>=0&&U<=T.width-G&&W>=0&&W<=T.height-H){let Rt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);let Ot=T.textures[ut],Qt=Ot.format,Tt=Ot.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Zt=cc(Ot);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(U,W,G,H,rt.convert(Qt),rt.convert(Tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pu(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ee),F.deleteSync(fe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,W=0){let G=Math.pow(2,-W),H=Math.floor(T.image.width*G),ct=Math.floor(T.image.height*G),St=U!==null?U.x:0,ut=U!==null?U.y:0;kt.setTexture2D(T,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,St,ut,H,ct),lt.unbindTexture()},this.copyTextureToTexture=function(T,U,W=null,G=null,H=0,ct=0){let St,ut,_t,Rt,Ot,Qt,Tt,Zt,Ee,fe=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(W!==null)St=W.max.x-W.min.x,ut=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Rt=W.min.x,Ot=W.min.y,Qt=W.isBox3?W.min.z:0;else{let se=Math.pow(2,-H);St=Math.floor(T.width*se),ut=Math.floor(T.height*se),T.isDataArrayTexture?_t=fe.depth:T.isData3DTexture?_t=Math.floor(fe.depth*se):_t=1,Rt=0,Ot=0,Qt=0}G!==null?(Tt=G.x,Zt=G.y,Ee=G.z):(Tt=0,Zt=0,Ee=0);let ce=rt.convert(U.format),$e=rt.convert(U.type),wt;U.isData3DTexture?(kt.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(kt.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(U,0),wt=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let ni=lt.getParameter(F.UNPACK_ROW_LENGTH),ae=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),On=lt.getParameter(F.UNPACK_SKIP_PIXELS),Je=lt.getParameter(F.UNPACK_SKIP_ROWS),Fr=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt);let gn=T.isDataArrayTexture||T.isData3DTexture,kn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let se=Lt.get(T),He=Lt.get(U),Ti=Lt.get(se.__renderTarget),pe=Lt.get(He.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ti.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ue=0;Ue<_t;Ue++)gn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,H,Qt+Ue),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(U).__webglTexture,ct,Ee+Ue)),F.blitFramebuffer(Rt,Ot,Rt+St,Ot+ut,Tt,Zt,Tt+St,Zt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Lt.has(T)){let se=Lt.get(T),He=Lt.get(U);lt.bindFramebuffer(F.READ_FRAMEBUFFER,L),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Ti=0;Ti<_t;Ti++)gn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.__webglTexture,H,Qt+Ti):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,se.__webglTexture,H),kn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,ct,Ee+Ti):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,ct),H!==0?F.blitFramebuffer(Rt,Ot,Rt+St,Ot+ut,Tt,Zt,Tt+St,Zt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):kn?F.copyTexSubImage3D(wt,ct,Tt,Zt,Ee+Ti,Rt,Ot,St,ut):F.copyTexSubImage2D(wt,ct,Tt,Zt,Rt,Ot,St,ut);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(wt,ct,Tt,Zt,Ee,St,ut,_t,ce,$e,fe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,ct,Tt,Zt,Ee,fe.width,fe.height,_t,ce,fe.data):F.texSubImage3D(wt,ct,Tt,Zt,Ee,St,ut,_t,ce,$e,fe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,Tt,Zt,St,ut,ce,$e,fe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,Tt,Zt,fe.width,fe.height,ce,fe.data):F.texSubImage2D(F.TEXTURE_2D,ct,Tt,Zt,St,ut,ce,$e,fe);lt.pixelStorei(F.UNPACK_ROW_LENGTH,ni),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,On),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Je),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Fr),ct===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),lt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){z=0,k=0,J=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Lh=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},tt=(n,t,e)=>(Lh(n,t,"read from private field"),e?e.call(n):t.get(n)),Ui=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},Fi=(n,t,e,i)=>(Lh(n,t,"write to private field"),i?i.call(n,e):t.set(n,e),e),yv=(n,t,e,i)=>({set _(s){Fi(n,t,s,e)},get _(){return tt(n,t,i)}}),ai=(n,t,e)=>(Lh(n,t,"access private method"),e),ne=new Uint8Array(8),Qi=new DataView(ne.buffer),Ve=n=>[(n%256+256)%256],oe=n=>(Qi.setUint16(0,n,!1),[ne[0],ne[1]]),Mv=n=>(Qi.setInt16(0,n,!1),[ne[0],ne[1]]),Qu=n=>(Qi.setUint32(0,n,!1),[ne[1],ne[2],ne[3]]),At=n=>(Qi.setUint32(0,n,!1),[ne[0],ne[1],ne[2],ne[3]]),bv=n=>(Qi.setInt32(0,n,!1),[ne[0],ne[1],ne[2],ne[3]]),Pr=n=>(Qi.setUint32(0,Math.floor(n/2**32),!1),Qi.setUint32(4,n,!1),[ne[0],ne[1],ne[2],ne[3],ne[4],ne[5],ne[6],ne[7]]),Nh=n=>(Qi.setInt16(0,2**8*n,!1),[ne[0],ne[1]]),ji=n=>(Qi.setInt32(0,2**16*n,!1),[ne[0],ne[1],ne[2],ne[3]]),Eh=n=>(Qi.setInt32(0,2**30*n,!1),[ne[0],ne[1],ne[2],ne[3]]),yi=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},ko=n=>n&&n[n.length-1],Dh=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},pn=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},td=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},ed=td(0),id=n=>[ji(n[0]),ji(n[1]),Eh(n[2]),ji(n[3]),ji(n[4]),Eh(n[5]),ji(n[6]),ji(n[7]),Eh(n[8])];var ks=n=>n>=0&&n<2**32,Ge=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),we=(n,t,e,i,s)=>Ge(n,[Ve(t),Qu(e),i??[]],s),Sv=n=>{let t=512;return n.fragmented?Ge("ftyp",[yi("iso5"),At(t),yi("iso5"),yi("iso6"),yi("mp41")]):Ge("ftyp",[yi("isom"),At(t),yi("isom"),n.holdsAvc?yi("avc1"):[],yi("mp41")])},Ch=n=>({type:"mdat",largeSize:n});var wv=(n,t,e=!1)=>Ge("moov",null,[Tv(t,n),...n.map(i=>Av(i,t)),e?nx(n):null]),Tv=(n,t)=>{let e=pn(Math.max(0,...t.filter(a=>a.samples.length>0).map(a=>{let o=Dh(a.samples);return o.presentationTimestamp+o.duration})),Ih),i=Math.max(...t.map(a=>a.id))+1,s=!ks(n)||!ks(e),r=s?Pr:At;return we("mvhd",+s,0,[r(n),r(n),At(Ih),r(e),ji(1),Nh(1),Array(10).fill(0),id(ed),Array(24).fill(0),At(i)])},Av=(n,t)=>Ge("trak",null,[Ev(n,t),Cv(n,t)]),Ev=(n,t)=>{let e=Dh(n.samples),i=pn(e?e.presentationTimestamp+e.duration:0,Ih),s=!ks(t)||!ks(i),r=s?Pr:At,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?td(n.info.rotation):n.info.rotation:a=ed,we("tkhd",+s,3,[r(t),r(t),At(n.id),At(0),r(i),Array(8).fill(0),oe(0),oe(0),Nh(n.info.type==="audio"?1:0),oe(0),id(a),ji(n.info.type==="video"?n.info.width:0),ji(n.info.type==="video"?n.info.height:0)])},Cv=(n,t)=>Ge("mdia",null,[Rv(n,t),Pv(n.info.type==="video"?"vide":"soun"),Iv(n)]),Rv=(n,t)=>{let e=Dh(n.samples),i=pn(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!ks(t)||!ks(i),r=s?Pr:At;return we("mdhd",+s,0,[r(t),r(t),At(n.timescale),r(i),oe(21956),oe(0)])},Pv=n=>we("hdlr",0,0,[yi("mhlr"),yi(n),At(0),At(0),At(0),yi("mp4-muxer-hdlr",!0)]),Iv=n=>Ge("minf",null,[n.info.type==="video"?Lv():Nv(),Dv(),Ov(n)]),Lv=()=>we("vmhd",0,1,[oe(0),oe(0),oe(0),oe(0)]),Nv=()=>we("smhd",0,0,[oe(0),oe(0)]),Dv=()=>Ge("dinf",null,[Uv()]),Uv=()=>we("dref",0,0,[At(1)],[Fv()]),Fv=()=>we("url ",0,1),Ov=n=>{let t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return Ge("stbl",null,[kv(n),Jv(n),jv(n),Qv(n),tx(n),ex(n),t?ix(n):null])},kv=n=>we("stsd",0,0,[At(1)],[n.info.type==="video"?Bv(cx[n.info.codec],n):Kv(dx[n.info.codec],n)]),Bv=(n,t)=>Ge(n,[Array(6).fill(0),oe(1),oe(0),oe(0),Array(12).fill(0),oe(t.info.width),oe(t.info.height),At(4718592),At(4718592),At(0),oe(1),Array(32).fill(0),oe(24),Mv(65535)],[ux[t.info.codec](t),t.info.decoderConfig.colorSpace?Hv(t):null]),zv={bt709:1,bt470bg:5,smpte170m:6},Vv={bt709:1,smpte170m:6,"iec61966-2-1":13},Gv={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Hv=n=>Ge("colr",[yi("nclx"),oe(zv[n.info.decoderConfig.colorSpace.primaries]),oe(Vv[n.info.decoderConfig.colorSpace.transfer]),oe(Gv[n.info.decoderConfig.colorSpace.matrix]),Ve((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),Wv=n=>n.info.decoderConfig&&Ge("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),qv=n=>n.info.decoderConfig&&Ge("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),Xv=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),o=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return we("vpcC",1,0,[Ve(i),Ve(s),Ve(o),Ve(2),Ve(2),Ve(2),oe(0)])},Yv=()=>{let e=(1<<7)+1;return Ge("av1C",[e,0,0,0])},Kv=(n,t)=>Ge(n,[Array(6).fill(0),oe(1),oe(0),oe(0),At(0),oe(t.info.numberOfChannels),oe(16),oe(0),oe(0),ji(t.info.sampleRate)],[fx[t.info.codec](t)]),Zv=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return we("esds",0,0,[At(58753152),Ve(32+t.byteLength),oe(1),Ve(0),At(75530368),Ve(18+t.byteLength),Ve(64),Ve(21),Qu(0),At(130071),At(130071),At(92307584),Ve(t.byteLength),...t,At(109084800),Ve(1),Ve(2)])},$v=n=>{let t=3840,e=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return Ge("dOps",[Ve(0),Ve(n.info.numberOfChannels),oe(t),At(n.info.sampleRate),Nh(e),Ve(0)])},Jv=n=>we("stts",0,0,[At(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[At(t.sampleCount),At(t.sampleDelta)])]),jv=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return we("stss",0,0,[At(t.length),t.map(([e])=>At(e+1))])},Qv=n=>we("stsc",0,0,[At(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[At(t.firstChunk),At(t.samplesPerChunk),At(1)])]),tx=n=>we("stsz",0,0,[At(0),At(n.samples.length),n.samples.map(t=>At(t.size))]),ex=n=>n.finalizedChunks.length>0&&ko(n.finalizedChunks).offset>=2**32?we("co64",0,0,[At(n.finalizedChunks.length),n.finalizedChunks.map(t=>Pr(t.offset))]):we("stco",0,0,[At(n.finalizedChunks.length),n.finalizedChunks.map(t=>At(t.offset))]),ix=n=>we("ctts",0,0,[At(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[At(t.sampleCount),At(t.sampleCompositionTimeOffset)])]),nx=n=>Ge("mvex",null,n.map(sx)),sx=n=>we("trex",0,0,[At(n.id),At(1),At(0),At(0),At(0)]),ju=(n,t)=>Ge("moof",null,[rx(n),...t.map(ax)]),rx=n=>we("mfhd",0,0,[At(n)]),nd=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},ax=n=>Ge("traf",null,[ox(n),lx(n),hx(n)]),ox=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:nd(e)};return we("tfhd",0,t,[At(n.id),At(i.duration),At(i.size),At(i.flags)])},lx=n=>we("tfdt",1,0,[Pr(pn(n.currentChunk.startTimestamp,n.timescale))]),hx=n=>{let t=n.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(x=>x.size),i=n.currentChunk.samples.map(nd),s=n.currentChunk.samples.map(x=>pn(x.presentationTimestamp-x.decodeTimestamp,n.timescale)),r=new Set(t),a=new Set(e),o=new Set(i),l=new Set(s),h=o.size===2&&i[0]!==i[1],c=r.size>1,d=a.size>1,u=!h&&o.size>1,p=l.size>1||[...l].some(x=>x!==0),v=0;return v|=1,v|=4*+h,v|=256*+c,v|=512*+d,v|=1024*+u,v|=2048*+p,we("trun",1,v,[At(n.currentChunk.samples.length),At(n.currentChunk.offset-n.currentChunk.moofOffset||0),h?At(i[0]):[],n.currentChunk.samples.map((x,m)=>[c?At(t[m]):[],d?At(e[m]):[],u?At(i[m]):[],p?bv(s[m]):[]])])};var cx={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},ux={avc:Wv,hevc:qv,vp9:Xv,av1:Yv},dx={aac:"mp4a",opus:"Opus"},fx={aac:Zv,opus:$v};var px=class{};var is,Os,mx=class{constructor(){this.pos=0,Ui(this,is,new Uint8Array(8)),Ui(this,Os,new DataView(tt(this,is).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){tt(this,Os).setUint32(0,n,!1),this.write(tt(this,is).subarray(0,4))}writeU64(n){tt(this,Os).setUint32(0,Math.floor(n/2**32),!1),tt(this,Os).setUint32(4,n,!1),this.write(tt(this,is).subarray(0,8))}writeAscii(n){for(let t=0;t<n.length;t++)tt(this,Os).setUint8(t%8,n.charCodeAt(t)),t%8===7&&this.write(tt(this,is));n.length%8!==0&&this.write(tt(this,is).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let t=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let e=this.pos,i=n.size??e-t;this.seek(t),this.writeBoxHeader(n,i),this.seek(e)}}writeBoxHeader(n,t){this.writeU32(n.largeSize?1:t),this.writeAscii(n.type),n.largeSize&&this.writeU64(t)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let t=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(t)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let t=this.measureBoxHeader(n);if(n.contents&&(t+=n.contents.byteLength),n.children)for(let e of n.children)e&&(t+=this.measureBox(e));return t}}};is=new WeakMap;Os=new WeakMap;var gx,Fo,Rh,vx,xx,_x;gx=new WeakMap;Fo=new WeakMap;Rh=new WeakMap;vx=new WeakMap;xx=new WeakSet;_x=function(n){let t=tt(this,Fo).byteLength;for(;t<n;)t*=2;if(t===tt(this,Fo).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(tt(this,Rh),0),Fi(this,Fo,e),Fi(this,Rh,i)};var yx=2**24,Mx=2,Cr,ns,Er,mn,fi,Bo,Ph,Uh,sd,Fh,rd,Rr,zo,bx=class extends mx{constructor(n){super(),Ui(this,Bo),Ui(this,Uh),Ui(this,Fh),Ui(this,Rr),Ui(this,Cr,void 0),Ui(this,ns,[]),Ui(this,Er,void 0),Ui(this,mn,void 0),Ui(this,fi,[]),Fi(this,Cr,n),Fi(this,Er,n.options?.chunked??!1),Fi(this,mn,n.options?.chunkSize??yx)}write(n){tt(this,ns).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(tt(this,ns).length===0)return;let n=[],t=[...tt(this,ns)].sort((e,i)=>e.start-i.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let i=n[n.length-1],s=t[e];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let e of n){e.data=new Uint8Array(e.size);for(let i of tt(this,ns))e.start<=i.start&&i.start<e.start+e.size&&e.data.set(i.data,i.start-e.start);tt(this,Er)?(ai(this,Bo,Ph).call(this,e.data,e.start),ai(this,Rr,zo).call(this)):tt(this,Cr).options.onData?.(e.data,e.start)}tt(this,ns).length=0}finalize(){tt(this,Er)&&ai(this,Rr,zo).call(this,!0)}};Cr=new WeakMap;ns=new WeakMap;Er=new WeakMap;mn=new WeakMap;fi=new WeakMap;Bo=new WeakSet;Ph=function(n,t){let e=tt(this,fi).findIndex(o=>o.start<=t&&t<o.start+tt(this,mn));e===-1&&(e=ai(this,Fh,rd).call(this,t));let i=tt(this,fi)[e],s=t-i.start,r=n.subarray(0,Math.min(tt(this,mn)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ai(this,Uh,sd).call(this,i,a),i.written[0].start===0&&i.written[0].end===tt(this,mn)&&(i.shouldFlush=!0),tt(this,fi).length>Mx){for(let o=0;o<tt(this,fi).length-1;o++)tt(this,fi)[o].shouldFlush=!0;ai(this,Rr,zo).call(this)}r.byteLength<n.byteLength&&ai(this,Bo,Ph).call(this,n.subarray(r.byteLength),t+r.byteLength)};Uh=new WeakSet;sd=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Fh=new WeakSet;rd=function(n){let e={start:Math.floor(n/tt(this,mn))*tt(this,mn),data:new Uint8Array(tt(this,mn)),written:[],shouldFlush:!1};return tt(this,fi).push(e),tt(this,fi).sort((i,s)=>i.start-s.start),tt(this,fi).indexOf(e)};Rr=new WeakSet;zo=function(n=!1){for(let t=0;t<tt(this,fi).length;t++){let e=tt(this,fi)[t];if(!(!e.shouldFlush&&!n)){for(let i of e.written)tt(this,Cr).options.onData?.(e.data.subarray(i.start,i.end),e.start+i.start);tt(this,fi).splice(t--,1)}}};var Ih=1e3,Sx=["avc","hevc","vp9","av1"],wx=["aac","opus"];var Tx=["strict","offset","cross-track-offset"],Kt,Se,ad,Oo,Ir,Bs,od,Oh,ld,Ax,Ex,hd,Cx,Rx,Px,Ix,cd,ud,Lx,Nx,dd,fd,Dx,Ux,Fx,Ox,pd,md,gd,vd,xd,_d,Vo,Go,kx,Bx;Kt=new WeakMap;Se=new WeakMap;ad=new WeakMap;Oo=new WeakMap;Ir=new WeakMap;Bs=new WeakMap;od=new WeakMap;Oh=new WeakMap;ld=new WeakMap;Ax=new WeakMap;Ex=new WeakMap;hd=new WeakMap;Cx=new WeakSet;Rx=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof px))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Sx.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!wx.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!Tx.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Px=new WeakSet;Ix=function(){if(tt(this,Se).writeBox(Sv({holdsAvc:tt(this,Kt).video?.codec==="avc",fragmented:tt(this,Kt).fastStart==="fragmented"})),Fi(this,ad,tt(this,Se).pos),tt(this,Kt).fastStart==="in-memory")Fi(this,Oo,Ch(!1));else if(tt(this,Kt).fastStart!=="fragmented"){if(typeof tt(this,Kt).fastStart=="object"){let n=ai(this,cd,ud).call(this);tt(this,Se).seek(tt(this,Se).pos+n)}Fi(this,Oo,Ch(!0)),tt(this,Se).writeBox(tt(this,Oo))}ai(this,Vo,Go).call(this)};cd=new WeakSet;ud=function(){if(typeof tt(this,Kt).fastStart!="object")return;let n=0,t=[tt(this,Kt).fastStart.expectedVideoChunks,tt(this,Kt).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};Lx=new WeakSet;Nx=function(){if(tt(this,Kt).video&&Fi(this,Ir,{id:1,info:{type:"video",codec:tt(this,Kt).video.codec,width:tt(this,Kt).video.width,height:tt(this,Kt).video.height,rotation:tt(this,Kt).video.rotation??0,decoderConfig:null},timescale:tt(this,Kt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),tt(this,Kt).audio&&(Fi(this,Bs,{id:tt(this,Kt).video?2:1,info:{type:"audio",codec:tt(this,Kt).audio.codec,numberOfChannels:tt(this,Kt).audio.numberOfChannels,sampleRate:tt(this,Kt).audio.sampleRate,decoderConfig:null},timescale:tt(this,Kt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),tt(this,Kt).audio.codec==="aac")){let n=ai(this,dd,fd).call(this,2,tt(this,Kt).audio.sampleRate,tt(this,Kt).audio.numberOfChannels);tt(this,Bs).info.decoderConfig={codec:tt(this,Kt).audio.codec,description:n,numberOfChannels:tt(this,Kt).audio.numberOfChannels,sampleRate:tt(this,Kt).audio.sampleRate}}};dd=new WeakSet;fd=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=t.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)l[h/8]=parseInt(a.slice(h,h+8),2);return l};Dx=new WeakSet;Ux=function(n,t,e,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,h=s/1e6,c=ai(this,pd,md).call(this,o,l,n);return o=c.presentationTimestamp,l=c.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:h,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:pn(h,n.timescale)}};Fx=new WeakSet;Ox=function(n,t){tt(this,Kt).fastStart!=="fragmented"&&n.samples.push(t);let e=pn(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=pn(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,tt(this,Kt).fastStart!=="fragmented"){let a=ko(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=ko(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===e?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,tt(this,Kt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:pn(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(tt(this,Kt).fastStart==="fragmented"){let r=tt(this,Ir)??tt(this,Bs),a=tt(this,Kt).minFragmentDuration??1;n===r&&t.type==="key"&&s>=a&&(i=!0,ai(this,xd,_d).call(this))}else i=s>=.5}i&&(n.currentChunk&&ai(this,gd,vd).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};pd=new WeakSet;md=function(n,t,e){let i=tt(this,Kt).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(tt(this,Kt).firstTimestampBehavior==="offset"||tt(this,Kt).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let a;tt(this,Kt).firstTimestampBehavior==="offset"?a=e.firstDecodeTimestamp:a=Math.min(tt(this,Ir)?.firstDecodeTimestamp??1/0,tt(this,Bs)?.firstDecodeTimestamp??1/0),t-=a,n-=a}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};gd=new WeakSet;vd=function(n){if(tt(this,Kt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),tt(this,Oh).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||ko(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),tt(this,Kt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=tt(this,Se).pos;for(let t of n.currentChunk.samples)tt(this,Se).write(t.data),t.data=null;ai(this,Vo,Go).call(this)}};xd=new WeakSet;_d=function(n=!0){if(tt(this,Kt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[tt(this,Ir),tt(this,Bs)].filter(o=>o&&o.currentChunk);if(t.length===0)return;let e=yv(this,ld)._++;if(e===1){let o=wv(t,tt(this,od),!0);tt(this,Se).writeBox(o)}let i=tt(this,Se).pos,s=ju(e,t);tt(this,Se).writeBox(s);{let o=Ch(!1),l=0;for(let c of t)for(let d of c.currentChunk.samples)l+=d.size;let h=tt(this,Se).measureBox(o)+l;h>=2**32&&(o.largeSize=!0,h=tt(this,Se).measureBox(o)+l),o.size=h,tt(this,Se).writeBox(o)}for(let o of t){o.currentChunk.offset=tt(this,Se).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)tt(this,Se).write(l.data),l.data=null}let r=tt(this,Se).pos;tt(this,Se).seek(tt(this,Se).offsets.get(s));let a=ju(e,t);tt(this,Se).writeBox(a),tt(this,Se).seek(r);for(let o of t)o.finalizedChunks.push(o.currentChunk),tt(this,Oh).push(o.currentChunk),o.currentChunk=null;n&&ai(this,Vo,Go).call(this)};Vo=new WeakSet;Go=function(){tt(this,Se)instanceof bx&&tt(this,Se).flush()};kx=new WeakSet;Bx=function(){if(tt(this,hd))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Mi=`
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
`,Ho=`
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
`;async function yd(n,t){let{instance:e}=await WebAssembly.instantiate(n,{}),i=e.exports,s=i.memory,r=_=>{let b=i.alloc(_.byteLength||4);return new Uint8Array(s.buffer,b,_.byteLength).set(new Uint8Array(_.buffer,_.byteOffset,_.byteLength)),b},a=(_,b)=>new Float32Array(s.buffer,_,b),{n0:o,n1:l}=t.meta,h=t.m.length,c=t.tet.length/4,d=t.K.length,u=t.esK.length,p=r(t.X),v=t.X.slice();i.init(h,c,d,p,r(t.m),r(t.kn),r(t.kt),r(t.yon),r(t.cene),r(t.skin),r(t.tet),r(t.mal),r(t.ken),r(t.L0),r(t.K)),i.seams(u,r(t.es),r(t.esB),r(t.esK));let x=r(new Float32Array(3*o)),m=r(new Float32Array(3*l)),g=i.skininit(o,l,t.l1q.length/4,r(t.node),x,r(t.cj),r(t.l1st),r(t.l1ci),r(t.l1cw),r(t.l1q),m),A=Math.ceil(2*l/128),E=new Float32Array(512*A),M={n:h,m:c,n1:l,H:A,out:E,alive:0,energy:0,sub:8,radius:.075,jawYaw:0,jawOpen:0,soft:.95,damp:15,calm:1,shape(_,b){M._c=_,M._l=b,M.limits(b);let f=a(p,3*h);for(let y=0;y<h;y++){let P=t.root[y];for(let S=0;S<3;S++)f[3*y+S]=v[3*y+S]+(_[3*P+S]-M.cage58[3*P+S])}a(x,3*o).set(_),a(m,3*l).set(b),i.rest(),i.skinrest(),M.alive=0,M.jaw(0,0),i.step(1/60,1),M.pull()},reset(){M._c&&M.shape(M._c,M._l)},jaw(_,b){M.jawOpen=_,M.jawYaw=b;let f=_*Math.PI/180,y=Math.cos(f),P=Math.sin(f),S=Math.cos(b),C=Math.sin(b),D=[0,-.003,.012],I=.014*_/34,L=a(i.jaw(),12),O=[S,C*P,C*y,0,y,-P,-C,S*P,S*y],z=[D[0],D[1]-I*.6,D[2]+I*.8];for(let k=0;k<3;k++)L[4*k]=O[3*k],L[4*k+1]=O[3*k+1],L[4*k+2]=O[3*k+2],L[4*k+3]=z[k]-(O[3*k]*D[0]+O[3*k+1]*D[1]+O[3*k+2]*D[2]);M.J=Array.from(L)},wake(_,b=!0){M.at=_,M.tets=i.wake(_[0],_[1],_[2],M.radius,b?1:0),M.alive=1},step(_,b,f,y){let P=a(i.spheres(b.length),64);b.forEach((D,I)=>P.set(D,8*I));let S=a(i.skull(),6);S.set(f),S.set(y,3),i.tune(M.soft,M.damp),M.energy=i.step(_,M.sub);let C=a(i.hit(),4);M.contact=C[3]>0?[C[0],C[1],C[2],C[3]]:null,M.alive&&!b.length&&M.energy<.012?(M.rest_=(M.rest_||0)+_,M.rest_>.25&&(i.sleep(),M.alive=0,i.step(_,1))):M.rest_=0,M.pull()},limits(_){let b=(f,y,P,S,C)=>Math.exp(-((f-S[0])**2+(y-S[1])**2+(P-S[2])**2)/(C*C));M.lim=new Float32Array(l);for(let f=0;f<l;f++){let y=Math.abs(_[3*f]),P=_[3*f+1],S=_[3*f+2],C=.03,D=(I,L)=>{C+=(L-C)*Math.min(1,I)};D(1.15*b(y,P,S,[.034,.016,.082],.024),.0042),D(1.1*b(y,P,S,[0,0,.11],.026),.0052),D(1.1*b(y,P,S,[0,-.022,.112],.02),.0058),D(1*b(y,P,S,[.014,-.055,.102],.024),.0088),D(Math.min(1,Math.max(0,(P-.035)/.03)),.005),M.lim[f]=C}},pull(){if(i.skin(),E.set(a(g,8*l)),M.dirty=!0,!M.calm||!M.lim||!M.alive)return;let _=M.at,b=M.lim,f=M._l,y=M.J,P=M.jw1;for(let S=0;S<l;S++){let C=4*S,D=f[3*S],I=f[3*S+1],L=f[3*S+2],O=P[S],z=0,k=0,J=0;O>.002&&(z=O*(y[0]*D+y[1]*I+y[2]*L+y[3]-D),k=O*(y[4]*D+y[5]*I+y[6]*L+y[7]-I),J=O*(y[8]*D+y[9]*I+y[10]*L+y[11]-L));let q=E[C]-z,Q=E[C+1]-k,ft=E[C+2]-J,Mt=q*q+Q*Q+ft*ft;if(Mt<1e-9)continue;let Wt=b[S];_&&(Wt*=.34+.66*Math.exp(-((D-_[0])**2+(I-_[1])**2+(L-_[2])**2)/.003));let Z=1/Math.sqrt(1+Mt/(Wt*Wt)),pt=Math.sqrt(E[C]**2+E[C+1]**2+E[C+2]**2)+1e-9;E[C]=z+q*Z,E[C+1]=k+Q*Z,E[C+2]=J+ft*Z;let yt=Math.min(1,Math.sqrt(E[C]**2+E[C+1]**2+E[C+2]**2)/pt),Ct=4*l+C;E[Ct]*=yt,E[Ct+1]*=yt,E[Ct+2]*=yt,E[Ct+3]*=yt}}};{let _=new Float32Array(o);for(let b=0;b<o;b++)_[b]=t.node[b]>=0?t.cene[t.node[b]]:t.cj[b];M.jw1=new Float32Array(l);for(let b=0;b<l;b++){let f=0;for(let y=t.l1st[b];y<t.l1st[b+1];y++)f+=t.l1cw[y]*_[t.l1ci[y]];M.jw1[b]=f}}return M.jaw(0,0),M}var zx={headW:n=>[[0,.03,-.02],[.3,.16,.3],[0,0,0],[n,0,0]],faceL:n=>[[0,.01,.02],[.4,.13,.4],[0,0,0],[0,n,0]],foreH:n=>[[0,.1,.06],[.14,.04,.12],[0,n,0],[0,0,0]],foreF:n=>[[0,.078,.09],[.07,.028,.05],[0,0,n],[0,0,0]],jawW:n=>[[0,-.07,.02],[.2,.042,.13],[0,0,0],[n,0,0]],jawA:n=>[[.058,-.062,.03],[.024,.022,.034],[n,-n*.25,0],[0,0,0]],chinL:n=>[[0,-.094,.085],[.06,.026,.07],[0,-n,0],[0,0,0]],chinF:n=>[[0,-.085,.102],[.026,.018,.03],[0,0,n],[0,0,0]],chinW:n=>[[.017,-.086,.092],[.016,.016,.03],[n,0,0],[0,0,0]],bone:n=>[[.057,-.008,.066],[.027,.024,.036],[n,0,n*.55],[0,0,0]],full:n=>[[.046,-.04,.072],[.022,.022,.032],[n*.8,0,n*.6],[0,0,0]],under:n=>[[.032,-.008,.09],[.018,.01,.02],[0,0,n],[0,0,0]],noseW:n=>[[0,-.022,.112],[.034,.013,.024],[0,0,0],[n,0,0]],bridgeW:n=>[[0,.008,.106],[.022,.016,.022],[0,0,0],[n,0,0]],noseL:n=>[[0,-.023,.121],[.02,.016,.022],[0,-n,0],[0,0,0]],noseP:n=>[[0,-.019,.122],[.019,.019,.022],[0,0,n],[0,0,0]],hump:n=>[[0,.006,.109],[.012,.01,.017],[0,0,n],[0,0,0]],root:n=>[[0,.024,.1],[.015,.012,.018],[0,0,n],[0,0,0]],bent:n=>[[0,-.006,.114],[.016,.018,.022],[n,0,0],[0,0,0]],brow:n=>[[.025,.042,.098],[.028,.011,.024],[0,-n*.35,n],[0,0,0]],eyeX:n=>[[.032,.016,.075],[.024,.022,.034],[n,0,0],[0,0,0]],eyeZ:n=>[[.032,.016,.075],[.026,.02,.036],[0,0,n],[0,0,0]],eyeY:n=>[[.032,.016,.075],[.028,.02,.036],[0,n,0],[0,0,0]],lipT:n=>[[0,-.055,.104],[.034,.0125,.022],[0,0,0],[0,n,0]],lipF:n=>[[0,-.0545,.106],[.027,.014,.02],[0,0,n],[0,0,0]],lipW:n=>[[0,-.055,.1],[.04,.014,.028],[0,0,0],[n,0,0]],philtrum:n=>[[0,-.06,.1],[.05,.024,.05],[0,-n,0],[0,0,0]],ear:n=>[[.09,-.002,0],[.02,.032,.034],[n,0,0],[0,n*9,0]],neck:n=>[[0,-.15,.005],[.12,.045,.12],[0,0,0],[n,0,n*.6]]};function Md(n,t){let e=[];for(let r in n){let a=zx[r](n[r]);e.push(a),a[0][0]!==0&&e.push([[-a[0][0],a[0][1],a[0][2]],a[1],[-a[2][0],a[2][1],a[2][2]],a[3]])}let i=(r,a,o)=>{let l=0,h=0,c=0;for(let[d,u,p,v]of e){let x=r-d[0],m=a-d[1],g=o-d[2],A=x/u[0],E=m/u[1],M=g/u[2],_=A*A+E*E+M*M;if(_>9)continue;let b=Math.exp(-_);l+=b*(p[0]+x*v[0]),h+=b*(p[1]+m*v[1]),c+=b*(p[2]+g*v[2])}return[l,h,c]},s=t.map(r=>[r,i(...r)]);return(r,a,o)=>{let l=i(r,a,o);for(let[h,c]of s){let d=Math.hypot(r-h[0],a-h[1],o-h[2]);if(d<.036){let u=Math.min(1,Math.max(0,(d-.0165)/.0195));u=1-u*u*(3-2*u);for(let p=0;p<3;p++)l[p]+=(c[p]-l[p])*u}}return[r+l[0],a+l[1],o+l[2]]}}var bd={me:{geo:26,tex:26,iris:"g"},a:{geo:58,tex:58,iris:"b",eye:[.62,.44,.3],tint:[1.14,1,.98],hair:[0,1.7,1.2],mel:[.4,.1],grey:.55,scalp:.05,beard:.22,lid:.1,yellow:.7,spec:{headW:.045,faceL:-.075,jawW:.17,jawA:.005,full:.0085,noseW:.3,noseP:.0035,noseL:-.002,bridgeW:.15,neck:.22,chinF:-.002,lipT:-.12,ear:.003,under:.0025}},b:{geo:34,tex:34,iris:"b",eye:[.34,.2,.11],tint:[1.03,1.12,.9],hair:[2.1,.35,1],mel:[.5,3.2],scalp:.92,lid:.2,spec:{root:-.0062,hump:-.0045,noseP:-.0062,noseW:.14,bone:.003,full:.001,jawW:-.03,chinF:-.0015,brow:-.005,eyeZ:.003,eyeX:.0014,faceL:-.015,foreF:.002,lipT:.16,lipF:.0012,chinW:-.002}},c:{geo:45,tex:45,iris:"b",eye:[.26,.13,.07],tint:[.4,.305,.25],hair:[0,2.6,1.5],mel:[.3,4.2],scalp:0,beard:.85,lid:.06,sheen:1,spec:{headW:.065,faceL:.01,brow:.0085,root:-.0025,noseW:.46,noseP:-.003,bridgeW:.3,hump:-.002,lipT:.52,lipF:.0045,lipW:.12,jawW:.13,jawA:.005,chinF:.004,chinL:.004,bone:.004,neck:.3,eyeZ:-.0015,ear:-.002}},d:{geo:70,tex:70,iris:"g",eye:[.75,1,1.35],tint:[1.1,1.09,1.06],hair:[2.3,.8,1.9],mel:[1,0],grey:1,scalp:.08,lid:.12,yellow:.95,spec:{faceL:.095,headW:-.03,jawW:-.13,full:-.0054,bone:.0014,noseL:.0085,noseP:.0065,hump:.006,noseW:-.1,chinF:.006,chinL:.006,chinW:-.003,eyeZ:-.0025,brow:.003,ear:.007,lipT:-.28,neck:-.1,philtrum:.003}},e:{geo:45,tex:34,iris:"b",eye:[.95,1.25,1.55],tint:[1.2,1.17,1.16],hair:[.55,2.2,.7],mel:[.22,.35],hairC:[1.35,.92,.55],scalp:.18,beard:.28,lid:.05,spec:{jawW:.055,jawA:.0085,chinW:.0062,chinL:.0055,chinF:.0045,bone:.0032,full:-.003,brow:.0075,eyeZ:-.003,eyeX:-.0012,bent:.0052,hump:.0042,noseW:-.05,noseL:.002,faceL:.035,foreH:-.004,lipT:-.22,neck:.2}},doc:{geo:58,tex:70,iris:"b",eye:[.4,.28,.18],tint:[1,.97,.88],hair:[1.6,3.4,1.3],mel:[.4,1.6],grey:.7,scalp:.3,beard:.3,lid:.18,spec:{faceL:.03,headW:-.02,noseW:.1,noseP:.007,noseL:.004,hump:.003,jawW:-.05,bone:.002,eyeX:-.001,ear:.004,brow:.003}},new:{geo:34,tex:26,iris:"g",eye:[.8,.95,1.1],tint:[1.12,1.05,1.02],hair:[1.8,.3,.8],mel:[.45,.5],hairC:[1.7,.78,.36],scalp:.5,spec:{jawW:-.09,chinL:-.003,chinW:-.003,noseP:-.0035,noseL:-.004,noseW:-.04,full:.0035,eyeX:.0015,root:-.003,lipT:.18,faceL:-.02,ear:.005,brow:-.004,foreH:.003}}};var Ln=["lid","wide","anger","pain","jaw","fear","slack","grit","smirk"],In=256,tb=Object.fromEntries(Ln.map((n,t)=>[n,t])),ss={eyeL:[.036,.002,.092,.02],eyeR:[-.036,.002,.092,.02],cheekL:[.05,-.028,.078,.026],cheekR:[-.05,-.028,.078,.026],nose:[0,-.012,.118,.015],lip:[.008,-.055,.106,.017],jawL:[.044,-.07,.064,.024],jawR:[-.044,-.07,.064,.024]},bi=Object.keys(ss);var Sd=lr.toHalfFloat,Vx=`
precision highp float; precision highp int;
${Mi}
uniform mat4 uHead; uniform vec2 uEyeD; uniform vec3 uEyeP[2]; uniform sampler2D tA, tN, tM, tD; uniform float uLite, uBeardS, uSheen, uScalp, uWet, uSweat, uPore, uPale, uFlush, uDetail, uBlood, uSkinK; uniform vec3 uTint;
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
  col*=smoothstep(-.158,-.100,vR.y+max(0.,-vR.z)*.25)*mix(1.,smoothstep(.080,.045,abs(vR.x)),smoothstep(-.095,-.125,vR.y));
  o=vec4(min(col,vec3(5.)),1.);
}`,wd=`
${Ho}
in vec3 aP, aNo; in vec2 aU; in vec4 aI, aK; in float aS; out vec3 vW, vN, vR; out vec2 vUv; out vec4 vK; out vec3 vS;
void main(){ vec3 rest=aP*uScale, p=rest, n=aNo; morph(int(aS+.5),rest,p,n); vec4 d=vec4(0.), e=vec4(0.); ivec4 id=ivec4(aI+.5); for(int k=0;k<4;k++){ d+=dtex(id[k]); e+=dtex(uN1+id[k]); } d*=.25; e*=.25; p+=d.xyz; n+=e.xyz; n=normalize(n); float sw=swell(rest,n,p);
  vW=place(p,rest); vN=turn(n,rest); vR=rest; vUv=aU; vK=aK; vS=vec3(d.w,e.w,sw); gl_Position=uVP*vec4(vW,1.); }`,Gx="precision highp float; out vec4 o; void main(){ o=vec4(1.); }",Hx=`
precision highp float; uniform mat4 uHead, uVP, uEye; in vec3 position; out vec3 vW, vL;
void main(){ vec3 q=normalize(position); float a=acos(clamp(q.z,-1.,1.)); float r=.01165; if(a<.56){ float t=1.-smoothstep(.0,.56,a); r+=.00072*t; } vec3 p=q*r; vL=p; vW=(uHead*(uEye*vec4(p,1.))).xyz; gl_Position=uVP*vec4(vW,1.); }`,Wx=`
precision highp float; precision highp int; ${Mi}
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
  o=vec4(col,1.); }`,qx=`
${Ho}
in vec3 position; in vec3 iP, iM, iT; in vec4 iK; in float iV; uniform highp usampler2D uInf; uniform float uWide, uPx; uniform vec3 uCam; uniform float uWetH; uniform vec3 uHairL; out vec3 vW, vT, vNr; out vec4 vH; out float vA;
void main(){ int id=int(iV+.5); vec3 rest=iP*uScale, p=rest, n=normalize(rest-vec3(0.,.02,0.)); vec3 q0=p, dn=vec3(0.); morph(id,rest,p,dn); uvec4 inf=texelFetch(uInf,ivec2(id%uMW,id/uMW),0); vec4 d=vec4(0.); for(int k=0;k<4;k++) d+=dtex(int(inf[k])); p+=d.xyz*.25; swell(rest,n,p);
  float t=position.y; int ty=int(iK.x*255.+.5); float ln=ty==0?uHairL.x:ty==1?uHairL.y:1.; vec3 m=iM*.012*ln, e=iT*.022*ln; if(ty<2&&ln>1.3){ float g=(ln-1.)*.0030*(.4+iK.w); e.y-=g; m.y-=g*.25; } if(ty==0&&uWetH>0.){ e=mix(e,e*.75-n*.0015-vec3(0.,.002,0.),uWetH); }
  if(ty==3){ float l=clamp(rest.x>0.?uLidL:uLidR,0.,1.); float a=l*1.15; float c=cos(a),s=sin(a); m=vec3(m.x,c*m.y-s*m.z,s*m.y+c*m.z); e=vec3(e.x,c*e.y-s*e.z,s*e.y+c*e.z); }
  vec3 b=p+2.*t*(1.-t)*(2.*m-.5*e)+t*t*e, tg=normalize((2.-4.*t)*(2.*m-.5*e)+2.*t*e+1e-7); vec3 w=place(b,rest), W=turn(tg,rest); vec3 V=normalize(uCam-w); vec3 side=normalize(cross(W,V)); float dist=length(uCam-w); float rad=iK.y*255.e-6*(ty==2?max(uWide,1.7)*uHairL.z:ty>2?1.:uWide)*(ty==0?1.-.45*t*t:1.-.85*t*t); float px=uPx*dist; vA=ln<.05?0.:clamp(rad/(px*.55),0.,1.); rad=max(rad,px*.55); w+=side*position.x*rad; w+=V*.00025;
  vW=w; vT=W; vNr=turn(n,rest); vH=vec4(iK.z,iK.w,t,iK.x*255.); gl_Position=uVP*vec4(w,1.); }`,Xx=`
precision highp float; precision highp int; ${Mi}
uniform float uWetH, uGrey; uniform vec2 uMel; uniform vec3 uHairC; in vec3 vW, vT, vNr; in vec4 vH; in float vA; out vec4 o;
void main(){ if(vA<.02) discard; float ty=vH.w; vec3 T=normalize(vT), V=normalize(cameraPosition-vW), N=normalize(vNr); float mel=vH.x*4.2*uMel.x+uMel.y; bool gr=vH.y<uGrey&&ty<2.5; if(gr) mel=.05; vec3 A=exp(-vec3(.40,.58,.95)*(mel*2.1+1.5))*.42*(gr?vec3(1.):uHairC); if(gr) A=vec3(.40,.39,.375); if(ty>2.5) A=vec3(.012,.009,.008); float root=mix(ty<.5?.30:.75,1.,smoothstep(0.,.7,vH.z)); vec3 col=vec3(0.); float wet=uWetH;
  vec3 L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,N); float tl=dot(T,L), tv=dot(T,V); float sl=sqrt(max(0.,1.-tl*tl)), sv=sqrt(max(0.,1.-tv*tv)); float ca=sl*sv-tl*tv, cb=sl*sv-(tl-.12)*tv; float s1=pow(max(ca,0.),mix(38.,110.,wet))*.055*(1.+wet)*clamp(1.25-mel*.20,.35,1.), s2=pow(max(cb,0.),14.)*.35; float df=sl*(.25+.75*smoothstep(-.3,.6,dot(N,L))); col+=uKeyCol*at*sh*root*(A*df*.55+vec3(s1)*2.+A*s2); }
  for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); float tl=dot(T,Lr), tv=dot(T,V), sl=sqrt(max(0.,1.-tl*tl)), sv=sqrt(max(0.,1.-tv*tv)); float g=smoothstep(-.35,.3,dot(N,Lr)); float ca=sl*sv-tl*tv; col+=c*g*root*(A*sl*.7+vec3(pow(max(ca,0.),30.)*.10*clamp(1.25-mel*.20,.35,1.))+A*pow(max(-dot(V,Lr),0.),3.)*1.4); }
  { vec3 d=uFlashPos-vW; col+=uFlashCol/dot(d,d)*A*.6*root; } col+=mix(uAmb,uAmbUp,.5)*A*root; o=vec4(min(col,vec3(3.)),vA); }`,Yx=`
${Ho}
in vec3 aP, aNo; in vec3 aK; uniform mat4 uJaw; out vec3 vW, vN, vK, vR; void main(){ vec3 p=aP*uScale; float w=aK.y; vR=p; vec3 q=mix(p,(uJaw*vec4(p,1.)).xyz,w); vW=(uHead*vec4(q,1.)).xyz; vN=mat3(uHead)*mix(aNo,mat3(uJaw)*aNo,w); vK=aK; gl_Position=uVP*vec4(vW,1.); }`,Kx=`
precision highp float; precision highp int; ${Mi}
uniform float uOpen, uGumBlood, uYellow; in vec3 vW, vN, vK, vR; out vec4 o; void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); int ty=int(vK.x*255./40.+.5); vec3 A=ty==0?mix(vec3(.66,.60,.49),vec3(.58,.46,.29),uYellow+.4*smoothstep(.35,.9,vK.z)):ty==1?vec3(.36,.12,.11):vec3(.22,.07,.065); float bn=fbm(vR.xy*260.); A=mix(A,vec3(.17,.004,.004),smoothstep(.62-.55*uGumBlood,.80-.5*uGumBlood,bn+.12*float(ty==1))*step(.01,uGumBlood)); float in_=smoothstep(.052,.090,vR.z)*(.12+.88*uOpen); vec3 col=vec3(0.),L; float at=keyAtt(vW,L); if(at>0.){ float sh=keyShadow(vW,N); vec3 H=normalize(L+V); col+=uKeyCol*at*mix(.16,1.,sh)*(A*max(dot(N,L)*.8+.2,.12)+vec3(ggx(max(dot(N,H),0.),.14)*.018)); } { vec3 d=uFlashPos-vW; float r2=dot(d,d); vec3 Lf=d*inversesqrt(r2); col+=uFlashCol/r2*(A*max(dot(N,Lf),0.)+vec3(ggx(max(dot(N,normalize(Lf+V)),0.),.14)*.02)); } col+=(uAmb+uAmbUp)*A*1.6; o=vec4(col*in_,1.); }`,Bh=null;function Zx(n,t,e){if(Bh)return Bh;let i=n.meta.nhi,s=Math.ceil(i/In),r=Ln.length,a=new Uint16Array(4*In*s*2*r);t&&Ln.forEach((c,d)=>{let u=t["d_"+c],p=t["n_"+c];if(!u)return;let v=t.meta.s[c];for(let x=0;x<i;x++){let m=4*(x+2*d*In*s),g=4*(x+(2*d+1)*In*s);for(let A=0;A<3;A++)a[m+A]=Sd(u[3*x+A]/32767*v),a[g+A]=Sd(p[3*x+A]/100)}});let o=new qn(a,In,s,2*r);o.format=Ne,o.type=Ze,o.internalFormat="RGBA16F",o.needsUpdate=!0;let l=new Uint16Array(4*In*s);l.set(n.hi_inf);let h=new Yn(l,In,s,Ls,Rn);return h.internalFormat="RGBA16UI",h.needsUpdate=!0,Bh={mt:o,it:h,mh:s}}var Wo=class{constructor(t,e,i,s,r){this.H=t,this.U=s,this.q=r;let a=Zx(t,e,i);this.S=a,this.group=new Ii,this.lidL=0,this.lidR=0,this.w=Object.fromEntries(Ln.map(d=>[d,0])),this.jaw=0,this.disp=new Yn(new Float32Array(512*i.H),128,i.H,Ne,oi),this.disp.needsUpdate=!0,this.head=new zt,this.body=new zt,this.eyeM=[new zt,new zt],this.jawM=new zt,this.gaze=[0,0],this.pupil=.0021,this.damage=Object.fromEntries(bi.map(d=>[d,0])),this.u={...s,uDisp:{value:this.disp},uMorph:{value:a.mt},uInf:{value:a.it},uW:{value:new Float32Array(Ln.length)},uDW:{value:128},uN1:{value:i.n1},uMW:{value:In},uHead:{value:this.head},uBody:{value:this.body},uScale:{value:t.meta.scale},uSwell:{value:new Float32Array(8)},uZone:{value:bi.map(d=>new re(...ss[d]))},uNoseOff:{value:new B},uEyeD:{value:new Bt},uPore:{value:0},uEyeP:{value:[new B,new B]},uLidL:{value:0},uLidR:{value:0},tA:{value:null},tN:{value:null},tM:{value:null},tD:{value:null},uWet:{value:0},uSweat:{value:.12},uPale:{value:0},uFlush:{value:0},uDetail:{value:.72},uBlood:{value:1},uSkinK:{value:1},uTint:{value:new B(1.02,1.12,1.16)},uScalp:{value:.7},uBeardS:{value:0},uSheen:{value:0},uHairL:{value:new B(1,1,1)},uMel:{value:new Bt(1,0)},uHairC:{value:new B(1,1,1)},uWide:{value:1},uWetH:{value:0},uGrey:{value:0},uJaw:{value:this.jawM},uOpen:{value:0},uGumBlood:{value:0},uYellow:{value:.35}};let o={MORPHS:Ln.length},l=(d,u,p={})=>new Ke({glslVersion:ei,uniforms:this.u,vertexShader:d,fragmentShader:u,defines:o,...p});this.mSkin=l(wd,Vx),this.mDepth=l(wd,Gx,{side:ke}),this.geo={},this.skin=new de(new Ce,this.mSkin),this.skin.frustumCulled=!1,this.group.add(this.skin);let h=new Ce;h.setAttribute("aP",new ee(t.tp,3,!0)),h.setAttribute("aNo",new ee(t.tn,3,!0)),h.setAttribute("aK",new ee(t.tk,3,!0)),h.setIndex(new ee(t.tt,1)),this.teeth=new de(h,l(Yx,Kx,{side:ke})),this.teeth.frustumCulled=!1,this.group.add(this.teeth);let c=new Zn(1,48,32);c.rotateX(Math.PI/2),this.eyes=[0,1].map(d=>{let u=new Ke({glslVersion:ei,uniforms:{...this.u,uEye:{value:this.eyeM[d]},uIris:{value:new B(1,1,1)},tIris:{value:null},tVein:{value:null},uPupil:{value:.0021},uRed:{value:.3},uLid:{value:.005},uHem:{value:0},uSide:{value:d?-1:1},uGlow:{value:0},tRefl:{value:null},uReflK:{value:0},uReflCol:{value:new B(.02,.022,.026)}},vertexShader:Hx,fragmentShader:Wx}),p=new de(c,u);return p.frustumCulled=!1,this.group.add(p),p}),this.setMesh(r.mesh||"hi")}setMesh(t){if(!this.geo[t]){let e=this.H,i=new Ce,s=e[t+"_s"].length;this.geo[t]=i,i.setIndex(new ee(e[t+"_t"],1)),i.setAttribute("aU",new ee(e[t+"_uv"],2,!0)),i.setAttribute("aI",new ee(e[t+"_inf"],4));let r=e[t+"_s"],a=new Uint8Array(4*s),o=new Float32Array(s);for(let l=0;l<s;l++){let h=r[l];a[4*l]=e.thick[h],a[4*l+1]=e.ao[h],a[4*l+2]=e.cene[h],a[4*l+3]=e.hairm[h],o[l]=h}i.setAttribute("aK",new ee(a,4,!0)),i.setAttribute("aS",new ee(o,1)),this.face&&this.fill(t)}this.mesh=t,this.skin.geometry=this.geo[t]}fill(t){let e=this.H,i=e[t+"_s"],s=i.length,r=this.P,a=this.N,o=new Int16Array(3*s),l=new Int16Array(3*s);for(let c=0;c<s;c++)for(let d=0;d<3;d++)o[3*c+d]=r[3*i[c]+d],l[3*c+d]=a[3*i[c]+d];let h=this.geo[t];h.setAttribute("aP",new ee(o,3,!0)),h.setAttribute("aNo",new ee(l,3,!0))}setFace(t){let e=this.H,i=t.geo;this.face=t;let s=e.meta.scale/32767,r=e.meta.eyes[i],a=t.built??=this.build(t,r);this.P=a.P,this.N=a.N,this.map=a.map,this.Z=a.Z,this.eyeC=a.eyes;for(let c of Object.keys(this.geo))this.fill(c);let o=this.u;o.tA.value=t.maps.a,o.tN.value=t.maps.n,o.tM.value=t.maps.m,o.uTint.value.set(...t.tint||[1.02,1.12,1.16]),o.uGrey.value=t.grey??0,o.uScalp.value=t.scalp??.7,o.uYellow.value=t.yellow??.35,o.uBeardS.value=t.beard??0,o.uSheen.value=t.sheen??0,o.uHairL.value.set(...t.hair||[1,1,1]),o.uMel.value.set(...t.mel||[1,0]),o.uHairC.value.set(...t.hairC||[1,1,1]),this.lidBase=t.lid??0,o.uZone.value.forEach((c,d)=>c.set(...a.Z[bi[d]],ss[bi[d]][3])),this.teeth.geometry.setAttribute("aP",new ee(a.teeth,3,!0));for(let c of this.eyes)c.material.uniforms.tIris.value=t.irisT,c.material.uniforms.tVein.value=t.vein,c.material.uniforms.uIris.value.set(...t.eye||[1,1,1]);this.setHair(t.strands);let l=this.P,h=c=>{let d=new Float32Array(3*c.length);for(let u=0;u<c.length;u++)for(let p=0;p<3;p++)d[3*u+p]=l[3*c[u]+p]*s;return d};return{cage:h(e.cagehi),l1:h(e.l1hi)}}build(t,e){let i=this.H,s=i.meta.scale/32767,r=i["p"+t.geo],a=i["n"+t.geo];if(!t.spec)return{P:r,N:a,map:(...v)=>v,Z:Object.fromEntries(bi.map(v=>[v,ss[v].slice(0,3)])),eyes:e,teeth:i.tp};let o=Md(t.spec,e),l=r.length/3,h=new Int16Array(3*l),c=new Int16Array(3*l),d=.0012,u=v=>Math.max(-32767,Math.min(32767,Math.round(v/s)));for(let v=0;v<l;v++){let x=r[3*v]*s,m=r[3*v+1]*s,g=r[3*v+2]*s,A=o(x,m,g),E=o(x+d,m,g),M=o(x,m+d,g),_=o(x,m,g+d),b=[E,M,_].map(z=>[(z[0]-A[0])/d,(z[1]-A[1])/d,(z[2]-A[2])/d]),f=(z,k)=>[z[1]*k[2]-z[2]*k[1],z[2]*k[0]-z[0]*k[2],z[0]*k[1]-z[1]*k[0]],y=f(b[1],b[2]),P=f(b[2],b[0]),S=f(b[0],b[1]),C=a[3*v],D=a[3*v+1],I=a[3*v+2],L=[0,1,2].map(z=>y[z]*C+P[z]*D+S[z]*I),O=32767/(Math.hypot(...L)||1);for(let z=0;z<3;z++)h[3*v+z]=u(A[z]),c[3*v+z]=Math.round(L[z]*O)}let p=new Int16Array(i.tp.length);for(let v=0;v<p.length;v+=3){let x=o(i.tp[v]*s,i.tp[v+1]*s,i.tp[v+2]*s);for(let m=0;m<3;m++)p[v+m]=u(x[m])}return{P:h,N:c,map:o,Z:Object.fromEntries(bi.map(v=>[v,o(...ss[v].slice(0,3))])),eyes:e.map(v=>o(...v)),teeth:p}}setHair(t){for(let s of[this.hair,this.lash])s&&(this.group.remove(s),s.geometry.dispose());if(this.hair=this.lash=null,!t)return;this.hairD=t;let e=t.p;if(this.face.spec){let s=this.H.meta.scale/32767;e=this.face.roots??=(()=>{let r=new Int16Array(t.p.length);for(let a=0;a<r.length;a+=3){let o=this.map(t.p[a]*s,t.p[a+1]*s,t.p[a+2]*s);for(let l=0;l<3;l++)r[a+l]=Math.round(o[l]/s)}return r})()}this.mHair??=new Ke({glslVersion:ei,uniforms:this.u,vertexShader:qx,fragmentShader:Xx,defines:{MORPHS:Ln.length},side:ke,transparent:!0,depthWrite:!1});let i=(s,r,a)=>{let o=new $n,l=[],h=[];for(let u=0;u<=a;u++)l.push(-1,u/a,0,1,u/a,0);for(let u=0;u<a;u++){let p=2*u;h.push(p,p+1,p+2,p+1,p+3,p+2)}o.setAttribute("position",new be(l,3)),o.setIndex(h);let c=(u,p,v,x=!0)=>o.setAttribute(u,new cn(p.subarray(s*v,r*v),v,x));c("iP",e,3),c("iM",t.m,3),c("iT",t.t,3),c("iK",t.k,4),c("iV",t.v,1,!1),o.instanceCount=r-s;let d=new de(o,this.mHair);return d.frustumCulled=!1,this.group.add(d),d};this.lash=i(0,t.meta.lash,7),this.hair=i(t.meta.lash,t.meta.n,2),this.hairLOD(this.q.hair)}hairLOD(t){if(this.q={...this.q,hair:t},!this.hair)return;let e=this.hairD.meta,i=Math.round(e.fixed+(e.n-e.fixed)*t)-e.lash;this.hair.geometry.instanceCount=i,this.u.uWide.value=t<1?Math.min(2.1,1/Math.sqrt(Math.max(t,.12))):1}update(t){let e=this.u,i=e.uW.value;Ln.forEach((y,P)=>{i[P]=this.w[y]});let s=this.damage;bi.forEach((y,P)=>{e.uSwell.value[P]=s[y]*[0,0,.006,.006,.0022,.004,.0046,.0046][P]}),e.uEyeD.value.set(Math.min(1,s.eyeL),Math.min(1,s.eyeR)),this.eyeC.forEach((y,P)=>e.uEyeP.value[P].set(...y));let r=y=>.9*Math.min(1,y*1.12)**1.3,a=r(s.eyeL),o=r(s.eyeR),l=(this.lidBase||0)*(1-Math.min(1,this.w.wide+this.w.fear*.6)),h=Math.max(this.lidL,a,l),c=Math.max(this.lidR,o,l);e.uLidL.value=h,e.uLidR.value=c,t&&t.dirty&&(this.disp.image.data.set(t.out),this.disp.needsUpdate=!0);let[d,u]=this.gaze;for(let y=0;y<2;y++){this.eyeM[y].makeRotationFromEuler(new qe(-u,d,0,"YXZ")).setPosition(...this.eyeC[y]);let S=this.eyes[y].material.uniforms;S.uPupil.value=this.pupil,S.uLid.value=.0046*(1-1.9*Math.max(0,y?c:h))+u*.004,S.uHem.value=Math.min(1,(y?s.eyeR:s.eyeL)*.8),S.uRed.value=.3+.5*(y?s.eyeR:s.eyeL)+this.u.uFlush.value*.2}let p=11*this.w.jaw+6*this.w.slack+3*this.w.pain+(t?t.jawOpen:0),v=t?.J;this.openDeg=p;let x=p*Math.PI/180,m=Math.cos(x),g=Math.sin(x),A=t?t.jawYaw:0,E=Math.cos(A),M=Math.sin(A),_=[0,-.003,.012],b=[E,M*g,M*m,0,m,-g,-M,E*g,E*m],f=[0,1,2].map(y=>_[y]-(b[3*y]*_[0]+b[3*y+1]*_[1]+b[3*y+2]*_[2]));this.jawM.set(b[0],b[1],b[2],f[0],b[3],b[4],b[5],f[1],b[6],b[7],b[8],f[2],0,0,0,1),e.uOpen.value=Math.min(1,p/9+this.w.grit*.8)}};var Td={jab:{w:.05,g:.08,r:.16,dmg:5,st:8,bal:.05},hook:{w:.1,g:.11,r:.23,dmg:11,st:15,bal:.16},upper:{w:.14,g:.11,r:.3,dmg:15,st:19,bal:.17}},qo={jab:{tele:.36,g:.12,r:.24,dmg:7},cross:{tele:.54,g:.13,r:.4,dmg:12},hook:{tele:.6,g:.15,r:.46,dmg:15},upper:{tele:.66,g:.14,r:.56,dmg:19},smash:{tele:1,g:.15,r:.8,dmg:27}},rs=[{id:"d",weave:[.34,.75,.3,3],hp:230,speed:.78,pow:.6,read:.14,guard:.22,rest:[1.3,2.2],sets:[["jab"],["cross"],["jab","cross"],["hook"]],w:[4,3,2,1.4]},{id:"b",weave:[.74,.42,.68,5.4],hp:330,speed:.96,pow:.72,read:.32,guard:.34,rest:[.85,1.6],sets:[["jab","jab"],["jab","cross"],["jab","jab","hook"],["hook"],["feint","jab"]],w:[4,3,2,2,1.2]},{id:"a",weave:[.46,.62,.4,4.2],hp:400,speed:1.06,pow:.86,read:.32,guard:.42,rest:[.85,1.55],sets:[["hook","hook"],["cross","hook"],["jab","upper"],["smash"],["hook","upper"]],w:[3,3,2,1.2,1.8]},{id:"c",weave:[.56,.6,.48,4.4],hp:450,speed:1.16,pow:1,read:.4,guard:.4,rest:[.8,1.5],counter:.3,sets:[["cross"],["hook","hook"],["smash"],["feint","hook"],["cross","upper"],["feint","smash"]],w:[2.4,3,2,2.2,2,1.2]},{id:"e",weave:[.86,.36,.72,6.4],hp:480,speed:1.3,pow:1.1,read:.52,guard:.4,rest:[.6,1.25],counter:.45,sets:[["jab","jab","cross"],["jab","hook","upper"],["feint","smash"],["hook","hook","cross"],["cross","upper"],["jab","feint","hook"]],w:[3,3,1.5,2.4,2,2.4]}],Lr=(n,t,e)=>Math.min(e,Math.max(t,n)),Nr=(n,t,e)=>Math.abs(t-n)<=e?t:n+Math.sign(t-n)*e;function $x(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var zh=()=>({pow:1,take:1,slow:1,wind:1,foot:1,sight:1}),Xo=class{constructor(t,e=zh(),i=1,s={}){this.f=t,this.k=e,this.r=$x(i),this.ev=[],this.t=0,this.over=null,this.hold=1.2,this.combo=0,this.comboT=0,this.stats={thrown:0,landed:0,taken:0,slips:0,best:0},this.me={hp:s.meHp??100,st:100,bal:1,lean:0,leanT:0,back:0,backT:0,guard:!1,p:null,next:null,leanAt:-9,backAt:-9,stun:0,wob:0,wobS:0,sw:{L:s.swL??0,R:s.swR??0},held:0},this.op={hp:s.opHp??t.hp,max:t.hp,bal:1,lean:0,leanT:0,back:0,backT:0,guard:0,guardT:0,state:"rest",t:0,dur:1.4,q:[],a:null,seen:{},last:"",eye:s.eye??{L:0,R:0},react:0,stag:0,daze:0,tough:0}}emit(t,e={}){this.ev.push({type:t,...e})}lean(t){let e=this.me;(Math.sign(t)!==Math.sign(e.leanT)||Math.abs(t)-Math.abs(e.leanT)>.35)&&Math.abs(t)>.4&&(e.leanAt=this.t),e.leanT=Lr(t,-1,1)}step_(t){let e=this.me;t>.4&&e.backT<=.4&&(e.backAt=this.t),e.backT=Lr(t,-.6,1)}punch(t,e){let i=this.me;return this.over||this.hold>0||i.stun>0||i.wob>0?!1:i.p&&!(i.p.hit&&i.p.hand!==t&&i.p.t>i.p.at+.045)?((!i.p||i.p.t>i.p.at*.55)&&(i.next={hand:t,kind:e,t:.22}),!1):this.start(t,e)}start(t,e){let i=this.me,s=Td[e],r=i.st<s.st*.8,a=r?1.5:1;return i.st=Math.max(0,i.st-s.st/this.k.wind),i.p={hand:t,kind:e,t:0,at:(s.w+s.g)*a,end:(s.w+s.g+s.r)*a,w:s.w*a,tired:r,hit:!1},i.next=null,i.guardLag=.12,this.stats.thrown++,this.emit("swing",{who:"me",hand:t,kind:e}),this.answer(t,e),!0}answer(t,e){let i=this.op,s=this.f;if(this.lesson||i.stag>0||i.state==="hurt")return;let r=t+e;i.seen[r]=(i.seen[r]||0)+1;for(let h in i.seen)h!==r&&(i.seen[h]*=.6);let a=Math.max(0,i.seen[r]-2)*.16,o=t>0?i.eye.L:i.eye.R,l=(s.read+a)*(1-.75*o)*(e==="jab"?.7:e==="hook"?1:1.15);i.state==="recover"?l*=.12:i.state==="tele"?l*=.25:i.state==="go"&&(l=0),this.r()<l&&(this.r()>s.weave[2]*(e==="jab"?.8:1)?(i.react=.42,i.how="guard",i.guardT=1,i.guard=Math.max(i.guard,.55)):(i.react=.4,i.how=e==="hook"&&this.r()<.4?"back":"slip",i.how==="back"?i.backT=1:i.leanT=(e==="hook"?-t:this.r()<.5?1:-1)*1,i.wv=.25),i.dodge=i.how!=="guard")}land(t){let e=this.me,i=this.op,s=Td[t.kind],r=t.hand,a,o=e.back>.45||i.back>.55||e.back+i.back>.7,l=t.kind==="jab"?Math.abs(i.lean)>.7:t.kind==="upper"?Math.abs(i.lean)>.6:i.lean*r<-.66,h=i.state==="recover"||i.stag>0||i.state==="hurt",c=i.state==="tele";if(o||l){this.combo=0,e.bal-=.07/this.k.foot,this.emit("miss",{who:"me",hand:r,kind:t.kind});return}let d=i.guard>.5&&i.stag<=0,u=1,p=!1;d&&(t.kind==="jab"?(u=.06,p=!0):t.kind==="hook"?(u=.32,p=!0):u=.85);let v=this.slipT>0&&!p,x=s.dmg*this.k.pow*u*(t.tired?.55:1);if(h&&(x*=1.3),v&&(x*=1.7),c&&!p&&t.kind!=="jab"&&(x*=1.15),this.combo=p?0:this.combo+1,this.comboT=1.1,p||(x*=1+Math.min(.4,.06*(this.combo-1))),this.stats.best=Math.max(this.stats.best,this.combo),t.kind==="jab"){let A=this.r();a=A<.42?"nose":A<.68?"lip":r>0?"eyeL":"eyeR"}else if(t.kind==="hook"){let A=this.r();a=(A<.4?"cheek":A<.72?"eye":"jaw")+(r>0?"L":"R")}else a=this.r()<.6?"lip":r>0?"jawL":"jawR";i.hp-=x,i.bal-=s.bal*(p?.35:1)*(v?1.7:1),p||(this.stats.landed++,a==="eyeL"&&(i.eye.L=Math.min(1,i.eye.L+x*.022)),a==="eyeR"&&(i.eye.R=Math.min(1,i.eye.R+x*.022)));let m=Lr(x/24,.06,1),g=!1;if(!p&&c&&(t.kind!=="jab"||this.r()<.15)&&this.f.id!=="e"|v&&(g=!0),p||(i.daze=Math.min(1,i.daze+.1+.55*m)),!p&&(g||h&&x>9||x>9.5&&this.r()<(i.tough>0?.22:.62))&&(i.tough=1.6,this.set("hurt",.36+.36*m),i.q=[],i.a=null),this.emit("hit",{who:"op",hand:r,kind:t.kind,zone:a,power:m,dmg:x,blocked:p,counter:v,stop:g,combo:this.combo}),v&&(this.slipT=0),this.lesson&&(i.hp=Math.max(i.hp,20),i.bal=Math.max(i.bal,.3)),i.hp<=0){i.hp=0,this.over="win",this.emit("ko",{who:"op",hand:r,kind:t.kind,zone:a});return}i.bal<=0?(i.bal=1,i.daze=1,i.stag=2.1,i.q=[],i.a=null,i.guardT=0,this.set("stagger",2.1),this.emit("stagger",{who:"op",side:-r})):p&&this.f.counter&&this.r()<this.f.counter&&i.state==="rest"&&(i.q=[this.r()<.5?"cross":"jab"],this.next())}order(t,e,i){let s=this.op;s.q=[],s.a={kind:t,hand:e,feint:!1},s.guardT=0,s.react=0,s.leanT=0,this.set("tele",i),this.emit("tele",{hand:e,kind:t,dur:i,feint:!1})}sway(t,e=1){let i=this.op,[s,r]=this.f.weave;if(this.still){i.leanT=.1*Math.sin(this.t*1.3);return}if((i.wv=(i.wv||0)-t)>0)return;let a=this.r(),o=s*e*(1-.75*i.daze)*(.75+.25*i.hp/i.max);i.wv=r*(.7+.9*this.r()),a<.16?(i.leanT=.12*(this.r()-.5),i.wv*=.8):(i.side=a<.3?i.side||1:-(i.side||1),i.leanT=i.side*o*(.62+.38*this.r()))}set(t,e){let i=this.op;i.state=t,i.t=0,i.dur=e}plan(){let t=this.f,e=this.op,i=this.r()*t.w.reduce((r,a)=>r+a),s=0;for(;(i-=t.w[s])>0;)s++;e.q=t.sets[s].slice(),this.next()}next(){let t=this.op,e=this.f;if(!t.q.length){let[c,d]=e.rest,u=1-.25*(1-t.hp/t.max);this.set("rest",(c+(d-c)*this.r())*u),t.guardT=this.r()<e.guard?1:0;return}let i=t.q.shift(),s=i==="feint",r=s?"cross":i,a=this.lastHand=r==="jab"?-1:this.r()<.5?1:-1,o=qo[r];t.a={kind:r,hand:a,feint:s},t.guardT=0;let l=t.state==="recover"||t.chain?.74:1;t.chain=t.q.length>0;let h=o.tele/e.speed*l*(s?.8:1);this.set("tele",h),this.emit("tele",{hand:a,kind:r,dur:h,feint:s})}strike(){let t=this.me,e=this.op,i=e.a,s=qo[i.kind],r=i.hand,a=!0,o=t.back,l=t.lean;if(i.kind==="jab"||i.kind==="cross"||i.kind==="smash"?a=Math.abs(l)<.38&&o<(i.kind==="smash"?.8:.62):i.kind==="hook"?a=l*r>-.34&&o<.5:a=Math.abs(l)<.3&&o<.66,!a){let p=this.t-Math.max(t.leanAt,t.backAt),v=p<.34;this.stats.slips++,this.slipT=v?1*this.k.slow:.55,this.emit("slip",{hand:r,kind:i.kind,perfect:v}),v&&(e.long=.35);return}let h=s.dmg*this.f.pow*this.k.take*(this.lesson?.45:1),c=t.guard&&!(t.p&&!t.p.hit),d=!1;c?(i.kind==="upper"?h*=.62:(h*=i.kind==="smash"?.42:.16,d=!0),t.bal-=(i.kind==="smash"?.42:i.kind==="hook"?.17:.09)/this.k.foot,t.st=Math.max(0,t.st-s.dmg*.8)):t.bal-={jab:.08,cross:.16,hook:.24,upper:.2,smash:.4}[i.kind]/this.k.foot*(Math.abs(l)>.5?1.5:1),t.p&&!t.p.hit&&(h*=1.2),t.hp-=h,this.combo=0,this.stats.taken++;let u=Lr(h/24,.06,1);if(d||(t.stun=.1+.22*u,h>9&&(t.p=null,t.next=null),i.kind!=="upper"&&(t.sw[r>0?"R":"L"]=Math.min(1,t.sw[r>0?"R":"L"]+h*.011/this.k.sight))),this.emit("hit",{who:"me",hand:r,kind:i.kind,power:u,dmg:h,blocked:d}),t.hp<=0){t.hp=0,this.over="lose",this.emit("ko",{who:"me",hand:r,kind:i.kind});return}t.bal<=0&&(t.bal=.55,t.wob=1.5,t.wobS=r>0?-1:1,t.fix=0,t.guard=!1,t.p=null,this.emit("wobble",{side:t.wobS}))}step(t){this.t+=t;let e=this.me,i=this.op,s=this.k;if(this.hold>0){this.hold-=t,this.move(t);return}if(this.over){this.move(t);return}if(this.slipT=Math.max(0,(this.slipT||0)-t),(this.comboT-=t)<0&&(this.combo=0),e.stun=Math.max(0,e.stun-t),e.next&&(e.next.t-=t)<0&&(e.next=null),e.guardLag=Math.max(0,(e.guardLag||0)-t),e.wob>0){if(e.wob-=t,e.leanT*e.wobS<-.45&&(e.fix+=t),e.fix>.22)e.wob=0,e.bal=.8,this.emit("steady");else if(e.wob<=0){let r=this.lesson?4:16*s.take;if(e.hp-=r,e.bal=.8,e.stun=.6,this.emit("slipoff",{side:e.wobS,dmg:r}),e.hp<=0){e.hp=0,this.over="lose",this.emit("ko",{who:"me",hand:-e.wobS,kind:"fall"});return}}}if(e.st=Math.min(100,e.st+t*(e.p?4:e.guard?11:21)*s.wind),e.held=Math.abs(e.lean)>.7?e.held+t:0,e.bal=Lr(e.bal+t*(e.held>.9?-.3:.1)*s.foot,e.held>.9?-.1:0,1),e.bal<=0&&e.wob<=0&&(e.bal=.55,e.wob=1.5,e.wobS=Math.sign(e.lean)||1,e.fix=0,this.emit("wobble",{side:e.wobS})),e.p){let r=e.p;if(r.t+=t,!r.hit&&r.t>=r.at&&(r.hit=!0,this.land(r),this.over))return;r.t>=r.end&&(e.p=null)}if(e.next&&(!e.p||e.p.hit&&e.p.hand!==e.next.hand&&e.p.t>e.p.at+.045)&&e.stun<=0&&e.wob<=0&&this.start(e.next.hand,e.next.kind),i.t+=t,i.stag=Math.max(0,i.stag-t),i.tough=Math.max(0,i.tough-t),i.daze=Math.max(0,i.daze-t*(.26+.5*i.daze)),i.bal=Math.min(1,i.bal+t*.06),i.react>0&&(i.react-=t)<=0&&(i.leanT=0,i.backT=0,i.how==="guard"&&(i.guardT=0)),i.state==="rest")i.t>i.dur?i.react>0||(this.lesson?i.t=0:this.plan()):i.react<=0&&(this.sway(t),i.backT=.12+.12*Math.sin(this.t*.8));else if(i.state==="tele")i.react<=0&&(i.t<i.dur*.55?this.sway(t,.8):i.leanT=i.a.hand*(i.a.kind==="hook"?.3:i.a.kind==="jab"?.05:.18)),i.t>i.dur&&(i.a.feint?(this.emit("feint",{hand:i.a.hand}),this.next()):(this.set("go",qo[i.a.kind].g/Math.sqrt(this.f.speed)),this.emit("swing",{who:"op",hand:i.a.hand,kind:i.a.kind}),i.leanT=0,i.backT=-.3));else if(i.state==="go"){if(i.t>i.dur){if(i.long=0,this.strike(),this.over)return;let r=i.q.length>0;this.set("recover",qo[i.a.kind].r/Math.sqrt(this.f.speed)*(r?.45:1)+(i.long||0)+(this.lesson?.7:0)),i.backT=0}}else if((i.state==="recover"||i.state==="hurt"||i.state==="stagger")&&i.t>i.dur){if(i.state==="recover")this.next();else if(i.q=[],this.next(),i.state==="rest"){let r=i.daze>.42;i.dur*=r?.85:.45,i.guardT=r?0:1}}this.move(t)}move(t){let e=this.me,i=this.op,s=this.k.foot,r=(e.stun>0?4.5:12.5)*(.6+.4*s);e.lean=Nr(e.lean,e.wob>0?e.wobS*.9+e.leanT*.5:e.leanT*(e.sw,1),t*r),e.back=Nr(e.back,e.backT,t*6.5),e.guardOn=e.guard&&!e.p&&e.guardLag<=0&&e.stun<=0,i.lean=Nr(i.lean,i.stag>0?Math.sin(this.t*5)*.5:i.leanT,t*(i.react>0?7.5:this.f.weave[3])),i.back=Nr(i.back,i.backT,t*5),i.guard=Nr(i.guard,i.stag>0?0:i.guardT,t*7)}};var Y=(n=0,t=0,e=0)=>new B(n,t,e),Gt=(n,t,e)=>n+(t-n)*e,Jt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),st=(n,t,e)=>{let i=Jt((e-n)/(t-n));return i*i*(3-2*i)},Ed=n=>1-(1-n)**3,Dn=n=>n*n,ge=(n,t,e,i)=>t+(n-t)*Math.exp(-e*i),tn=Y(0,-.15,-.02),Nn=class{constructor(t,e){this.k=t,this.c=2*Math.sqrt(t)*e,this.x=Y(),this.v=Y()}step(t,e){let i=Math.max(1,Math.ceil(t/.006)),s=t/i;for(let r=0;r<i;r++)for(let a of["x","y","z"])this.v[a]+=(-(this.x[a]-(e?e[a]:0))*this.k-this.v[a]*this.c)*s,this.x[a]+=this.v[a]*s}zero(){this.x.set(0,0,0),this.v.set(0,0,0)}},Gh=class{constructor(t,e){this.r=t,this.H=e;let i={format:Ne,type:ri,depthBuffer:!1,generateMipmaps:!1};this.rt=new Me(1024,1024,i),this.cam=new An(0,1,1,0,-1,1),this.sc=new hn;let s=new Wi(1,1),r=a=>new Ke({glslVersion:ei,depthTest:!1,depthWrite:!1,transparent:!0,...a,uniforms:{c:{value:new re},p:{value:new re},a:{value:0},s:{value:0},k:{value:0}},vertexShader:"precision highp float; in vec3 position; uniform vec4 p; uniform float a; out vec2 q; void main(){ q=position.xy*2.; vec2 d=vec2(cos(a)*position.x*p.z-sin(a)*position.y*p.w,sin(a)*position.x*p.z+cos(a)*position.y*p.w); gl_Position=vec4((p.xy+d)*2.-1.,0.,1.); }",fragmentShader:"precision highp float; uniform vec4 c; uniform float s,k; in vec2 q; out vec4 o; float h(vec2 p){ vec3 v=fract(vec3(p.xyx)*.1031); v+=dot(v,v.yzx+33.33); return fract((v.x+v.y)*v.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ if(k>2.5){ o=c; return; } float r=length(q); float a; if(k<.5){ r+=(n(q*2.2+s)-.5)*.75+(n(q*6.+s*2.)-.5)*.28; a=smoothstep(1.,.12,r)*(.55+.6*n(q*3.4+s*3.)); } else if(k<1.5){ float w=(n(vec2(q.x*4.+s,s))-.5)*.9; float e=abs(q.y-w)*(1.+2.2*q.x*q.x); a=smoothstep(.55,.12,e)*smoothstep(1.,.7,abs(q.x)); } else { r+=(n(q*3.+s)-.5)*.5; a=smoothstep(.9,.5,r); } o=c*a; }"});this.add=r({blending:En,blendEquation:Yi,blendSrc:Di,blendDst:Di,blendSrcAlpha:Di,blendDstAlpha:Di}),this.max=r({blending:En,blendEquation:Ga,blendSrc:Di,blendDst:Di}),this.mul=r({blending:En,blendEquation:Yi,blendSrc:cr,blendDst:Ha,blendSrcAlpha:cr,blendDstAlpha:ur}),this.q=new de(s,this.add),this.q.frustumCulled=!1,this.sc.add(this.q),this.uvZ={};for(let a of bi)this.uvZ[a]=this.uvAt(ss[a]);this.drips=[],this.fadeT=0,this.clear()}uvAt(t){let e=this.H,i=e.p58,s=e.meta.scale/32767,r=1e9,a=0,o=e.meta.nhi;for(let l=0;l<o;l++){let h=i[3*l]*s-t[0],c=i[3*l+1]*s-t[1],d=i[3*l+2]*s-t[2],u=h*h+c*c+d*d;u<r&&e.n58[3*l+2]>-6e3&&(r=u,a=l)}return[e.hi_uv[2*a]/65535,e.hi_uv[2*a+1]/65535]}clear(){let t=this.r,e=t.getRenderTarget();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),this.drips=[]}stamp(t,e,i,s,r,a=0,o=0){let l=t.uniforms;l.p.value.set(e[0],e[1],i/.4,s/.4),l.c.value.set(...r),l.k.value=a,l.a.value=o,l.s.value=Math.random()*40,t.uniformsNeedUpdate=!0,this.q.material=t;let h=this.r,c=h.getRenderTarget(),d=h.autoClear;h.autoClear=!1,h.setRenderTarget(this.rt),h.render(this.sc,this.cam),h.setRenderTarget(c),h.autoClear=d}copy(t){this.cp??=new Ke({glslVersion:ei,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null}},vertexShader:"precision highp float; in vec3 position; out vec2 v; void main(){ v=position.xy+.5; gl_Position=vec4(position.xy*2.,0.,1.); }",fragmentShader:"precision highp float; uniform sampler2D t; in vec2 v; out vec4 o; void main(){ o=texture(t,v); }"}),this.cp.uniforms.t.value=t.rt.texture,this.q.material=this.cp;let e=this.r,i=e.getRenderTarget(),s=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.sc,this.cam),e.setRenderTarget(i),e.autoClear=s}blow(t,e,i){let s=()=>(Math.random()-.5)*.018,r=[t[0]+s(),t[1]+s()],a=.024+.03*e;if(/^eye/.test(i)){this.stamp(this.add,r,a*1.7,a*1.2,[0,0,.1+.16*e,0]);return}this.stamp(this.add,r,a*1.5,a*1.3,[0,0,.3+.55*e,0]),this.stamp(this.add,r,a,a*.9,[.05+.22*e,0,0,0],0,Math.random()*6)}cut(t,e,i,s=1){this.stamp(this.max,t,e,.0052,[0,.74+.26*s,0,0],1,i),this.stamp(this.max,t,e*1.15,.011,[0,.5,0,0],0,i),this.stamp(this.add,t,e*1.6,.02,[.12,0,.25,0],0,i),this.bleed(t,.5+.5*s)}bleed(t,e=1,i=.0034){this.drips.length>9&&this.drips.shift(),this.drips.push({u:t[0],v:t[1]-.004,l:(.05+.1*Math.random())*e,w:i,s:.01+.022*Math.random(),p:Math.random()*9,t:0})}step(t){if(this.fadeT+=t,this.fadeT>.4&&(this.fadeT=0,this.stamp(this.mul,[.5,.5],.8,.8,[1,.9985,.955,.93],3)),this.acc=(this.acc||0)+t,this.acc<.05)return;let e=this.acc;this.acc=0;for(let i of this.drips){if(i.l<=0)continue;let s=i.s*e*(.4+1.2*Math.abs(Math.sin(i.t*2+i.p)));if(i.t+=e,i.v-=s,i.l-=s,i.u+=Math.sin(i.v*90+i.p)*35e-5+(i.u-.5)*.012*s*10,i.v<.3){i.l=0;continue}this.stamp(this.max,[i.u,i.v],i.w*(.8+.4*Math.random()),.0075,[0,.66,0,0],2)}this.drips=this.drips.filter(i=>i.l>0)}wet(t){for(let e=0;e<26;e++)this.stamp(this.max,[.32+.36*Math.random(),.42+.36*Math.random()],.03+.06*Math.random(),.04+.06*Math.random(),[0,0,0,t*(.6+.4*Math.random())]);this.stamp(this.mul,[.5,.5],.8,.8,[1,.84,1,1],3)}},Vs=.3,Hh=.345,Wh=Vs+Hh-.006;function Gs(n,t,e){let i=t.clone().sub(n),s=Jt(i.length(),.12,Wh);i.normalize();let r=Jt((Vs*Vs+s*s-Hh*Hh)/(2*Vs*s),-1,1),a=e.clone().addScaledVector(i,-e.dot(i));a.lengthSq()<1e-6&&a.set(0,-1,0),a.normalize();let o=n.clone().addScaledVector(i,Vs*r).addScaledVector(a,Vs*Math.sqrt(1-r*r));return t.clone().sub(o).normalize()}function Ad(n,t){let e=t.clone().sub(n),i=e.length();return i>Wh?n.clone().addScaledVector(e,Wh/i):t}var zs={rest:n=>Y(n*.35,-1,.1),jab:n=>Y(n*.45,-1,.05),cross:n=>Y(n*.55,-1,.05),hook:n=>Y(n*1,.22,.1),upper:n=>Y(n*.22,-1,.1),smash:n=>Y(n*.9,.75,0)},Vh={jab:(n,t)=>Y(n*.25,1,0),cross:(n,t)=>Y(n*.25,1,0),hook:(n,t)=>Y(n*.15,1,-.1*t),upper:(n,t)=>Y(n*.15,.25,t),smash:(n,t)=>Y(0,1,.5*t)},Jx={jab:.025,hook:.155,upper:.175},jx=[[-.031,.0128],[-.011,.0142],[.009,.0142],[.028,.0132]],Yo=class{constructor(t,e,i,s,r,a){this.S=t,this.head=e,this.tis=i,this.H=r,this.au=a,this.hisF=[s[0],s[1]],this.myF=[s[2],s[3]],this.push=new Nn(20,.24),this.lean2=new Nn(26,.22),this.eye={L:0,R:0},this.rot=new Nn(74,.33),this.pos=new Nn(120,.55),this.jaw=new Nn(170,.3),this.cam={p:Y(0,.012,.7),r:Y(),shake:0,sh:Y(),kick:new Nn(150,.45),fov:35.5},this.slots={};for(let o of["foe","me"])this.slots[o]={w:new Gh(t.r,r),d:Object.fromEntries(bi.map(l=>[l,0])),n:[0,0,0],g:0,c:0,wet:0,wh:0};this.slot="foe",this.w=this.slots.foe.w,e.damage=this.slots.foe.d,e.u.tD.value=this.w.rt.texture,this.t=0,this.con=null,this.ex={},this.blinkT=2,this.blink=0,this.base=new zt,this.lastM=new zt,this.hp=1,this.mode="fight",this.flash=0,this.fear=0,this.bright=1,this.heat=0,this.dizzy=0,this.look=Y(0,0,.7),this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.my=[{m:Y(),k:0},{m:Y(),k:0}],this.hf=[this.fp(),this.fp()],this.mf=[this.fp(),this.fp()],this.recoil=[0,0],this.fallT=0,this.bloodHis=0,this.bloodMy=0,this.trail=0,this.showMine=!0,this.showHis=!0}fp(){return{p:Y(),d:Y(0,0,1),u:Y(0,1,0),r:0}}use(t){let e=this.head.u,i=this.slots[this.slot];i.n=e.uNoseOff.value.toArray(),i.g=e.uGumBlood.value,i.c=this.cutN||0,i.wet=e.uWet.value,i.wh=e.uWetH.value;let s=this.slots[this.slot=t];this.w=s.w,this.head.damage=s.d,e.tD.value=s.w.rt.texture,e.uNoseOff.value.fromArray(s.n),e.uGumBlood.value=s.g,this.cutN=s.c,e.uWet.value=s.wet,e.uWetH.value=s.wh}still(){this.filmCon=null,this.push.zero(),this.lean2.zero(),this.soft=0,this.eye.L=this.eye.R=0,this.rot.zero(),this.pos.zero(),this.jaw.zero(),this.con=null,this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.placeHead(0,this.pose),this.recoil=[0,0]}clearMe(){let t=this.slots.me;t.w.clear();for(let e of bi)t.d[e]=0;t.n=[0,0,0],t.g=0,t.c=0,t.wet=0,t.wh=0}mine(t,e,i,s){let r=this.slots.me,a=t>0?"R":"L",o=e==="upper"?"lip":e==="hook"?(Math.random()<.5?"cheek":"eye")+a:Math.random()<.4?"nose":"eye"+a,l=[this.w,this.head.damage,this.cutN,this.bloodMy],h=this.head.u,c=h.uNoseOff.value.toArray(),d=h.uGumBlood.value;this.w=r.w,this.head.damage=r.d,this.cutN=r.c,h.uNoseOff.value.fromArray(r.n),h.uGumBlood.value=r.g,this.wound(o,i,e,-t,s*1.5,0),r.n=h.uNoseOff.value.toArray(),r.g=h.uGumBlood.value,r.c=this.cutN,[this.w,this.head.damage,this.cutN,this.bloodMy]=l,h.uNoseOff.value.fromArray(c),h.uGumBlood.value=d,this.lastMine=o}puppet(t,e,i,s){Object.assign(this.pose,e),this.placeHead(t,this.pose),this.face(t,i,s||this.gazeAt(this.S.cam.position)),this.body(t),this.placeHead(0,this.pose),this.w.step(t),this.head.update(this.tis);let r=this.filmFist;if(r){let a=this.con;a&&!a.done?(this.fistOnFace(r,a),r.mesh.visible=!0,this.filmCon=a):this.filmCon&&(this.fistOff(r,this.filmCon,t),this.filmCon.off>.2&&(r.mesh.visible=!1,this.filmFist=this.filmCon=null))}}shotCam(t,e,i,s=0){let r=this.S.cam;r.position.copy(t);let a=new zt().lookAt(t,e,Y(0,1,0));r.quaternion.setFromRotationMatrix(a).multiply(new Fe().setFromAxisAngle(Y(0,0,1),s)),r.fov=this.fovFor(i)}hideFists(){for(let t of[...this.hisF,...this.myF])t.mesh.visible=!1}reset(t,e){this.rot.zero(),this.pos.zero(),this.jaw.zero(),this.w.clear();for(let i of bi)this.head.damage[i]=0;this.con=null,this.head.u.uNoseOff.value.set(0,0,0),this.head.u.uGumBlood.value=0,this.head.u.uWet.value=0,this.head.u.uWetH.value=0,this.head.u.uFlush.value=0,this.push.zero(),this.lean2.zero(),this.soft=0,this.eye.L=this.eye.R=0,this.fallT=0,this.bloodHis=0,this.dizzy=0,this.hp=1,this.pose={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},this.ex={},this.hisF.forEach(i=>{i.u.uBloodH.value=0}),t?.marks&&t.marks(this),this.cutN=0}placeHead(t,e,i=1){let s=this.rot.x,r=this.pos.x,a=e,o=this.head.head,l=new qe(a.pitch+s.x,a.yaw+s.y,a.roll+s.z,"YXZ"),h=new zt().makeRotationFromEuler(l),c=new zt().makeTranslation(-tn.x,-tn.y,-tn.z),d=new zt().makeTranslation(a.x+r.x+tn.x,a.y+r.y+tn.y,a.z+r.z+tn.z);o.copy(d).multiply(h).multiply(c);let u=new qe(a.pitch*.25,a.yaw*.35+s.y*.18,a.roll*.6+s.z*.1,"YXZ");this.head.body.makeTranslation(a.x*.92+r.x*.6+tn.x,a.y+r.y*.5+tn.y,a.z+r.z*.6+tn.z).multiply(new zt().makeRotationFromEuler(u)).multiply(c)}hit(t,e,i,s,r,a){let o=Y(...this.head.Z[s]),l,h=new Ft().setFromMatrix4(this.head.head).transpose();i==="jab"||i==="cross"?l=Y(-e*.16,.02,-1):i==="hook"?l=Y(-e,.05,-.55):i==="upper"?l=Y(-e*.1,1,-.34):l=Y(-e*.3,-.8,-.6),l.normalize(),i==="upper"&&o.set(...this.head.map(e*.012,-.088,.088)),i==="hook"&&s.startsWith("eye")&&(o.x*=1.25),i==="hook"&&(o.z-=.01);let c=l.clone().applyMatrix3(h).normalize(),d=.075+.03*r,u=(i==="jab"||i==="cross"?.012:.017)+.01*r;this.con={fist:t,side:e,kind:i,zone:s,power:r,P:o,dw:l.clone(),d:c,t:0,T:d,dep:u,last:Y(),first:!0},this.tis.wake([o.x,o.y,o.z]);let p=o.clone().sub(Y(0,-.075,-.005)),v=c.clone().multiplyScalar(r*(i==="hook"?2.4:i==="upper"?2.6:2.3)),x=p.clone().cross(v).multiplyScalar(72);x.x*=.75,x.z+=-e*r*(i==="hook"?2.4:.6),this.con.w=x;let m=l.clone().multiplyScalar(r*1.5+.15);m.y*=.5,this.con.v=m,/jaw|lip|cheek/.test(s)&&(this.con.jy=-e*r*(i==="hook"?2.6:.9),this.con.jo=i==="upper"?-60:95*r)}wound(t,e,i,s,r,a){let o=this.head.damage,l=this.w.uvZ[t];if(this.w.blow(l,e,t),o[t]=Math.min(1,o[t]+r*(t.startsWith("eye")?.024:.017)),t.startsWith("cheek")){let c="eye"+t.slice(-1);o[c]=Math.min(1,o[c]+r*.008)}let h=o[t];if(t==="nose"&&h>.28&&Math.random()<.35+e){let c=Math.random()<.5?1:-1,d=this.w.uvAt([c*.007,-.029,.114]);this.w.stamp(this.w.max,d,.007,.007,[0,.8,0,0],2),this.w.bleed(d,.55,.004),h>.6&&this.head.u.uNoseOff.value.set(-s*.0042,-.001,-.0028)}if(t==="lip"&&h>.22&&(this.head.u.uGumBlood.value=Math.min(.85,this.head.u.uGumBlood.value+e*.5),Math.random()<e+.15)){let c=s*(.008+.01*Math.random());this.w.cut(this.w.uvAt([c,-.058,.105]),.011,1.4+Math.random()*.4,.6)}if(t.startsWith("eye")&&h>.4&&!(this.cutN>2)&&Math.random()<.3+e){this.cutN=(this.cutN||0)+1;let c=t.endsWith("L")?1:-1;this.w.cut(this.w.uvAt([c*(.034+.014*Math.random()),.034,.093]),.02,c*-.35,1)}if(t.startsWith("cheek")&&h>.55&&e>.5&&Math.random()<.4){let c=t.endsWith("L")?1:-1;this.w.cut(this.w.uvAt([c*.046,-.014,.084]),.015,c*.5,.8)}a>.1&&(this.bloodMy=Math.min(1,this.bloodMy+e*.1))}body(t){let e=this.rot.x.clone(),i=this.rot.v.clone(),s=this.pos.v.clone(),r=[],a=this.con;if(a){a.first&&(a.first=!1,this.rot.v.add(a.w),this.pos.v.add(a.v),a.jy&&(this.jaw.v.y+=a.jy,this.jaw.v.x+=a.jo)),a.t+=t;let v=Jt(a.t/a.T),x=a.dep*(1-(1-v)**2),m=a.P.clone().addScaledVector(a.d,x-.0145),g=m.clone().sub(a.last.lengthSq()?a.last:m.clone().addScaledVector(a.d,-.004)).divideScalar(Math.max(t,1e-4));g.length()>6&&g.setLength(6),a.last.copy(m);let A=a.kind==="hook"?Y(0,.25,1):Y(1,0,0),E=A.addScaledVector(a.d,-A.dot(a.d)).normalize();if(v<1){for(let[_,b]of jx)r.push([m.x+E.x*_*.95,m.y+E.y*_*.95,m.z+E.z*_*.95,b,g.x,g.y,g.z,.45]);let M=m.clone().addScaledVector(a.d,-.026);r.push([M.x,M.y,M.z,.031,g.x,g.y,g.z,.35])}a.pos=m,a.ax=E,v>=1&&(a.done=!0)}this.rot.step(t),this.pos.step(t),this.jaw.step(t),this.rot.x.clampLength(0,1);let o=new Ft().setFromMatrix4(this.head.head).transpose(),l=this.pos.v.clone().sub(s).applyMatrix3(o).multiplyScalar(.75),h=this.rot.v.clone().sub(i).multiplyScalar(.85);h.clampLength(0,26),l.clampLength(0,1.4);let c=tn,d=h.x,u=h.y,p=h.z;l.x+=-(u*c.z-p*c.y),l.y+=-(p*c.x-d*c.z),l.z+=-(d*c.y-u*c.x),this.tis.jaw(Jt(this.jaw.x.x+this.jawBase(),-1.5,24),Jt(this.jaw.x.y,-.16,.16)),this.tis.alive||r.length?this.tis.step(t,r,[l.x,l.y,l.z],[h.x,h.y,h.z]):(Math.abs(this.jaw.x.x)+Math.abs(this.jaw.x.y)*60>.05||this.jawWas)&&(this.tis.step(t,[],[0,0,0],[0,0,0]),this.jawWas=Math.abs(this.jaw.x.x)>.05),a?.done&&a.t>a.T+.02&&(this.con=null)}jawBase(){return 0}fistOnFace(t,e){let i=this.head.head,s=e.pos.clone().addScaledVector(e.d,.0135).applyMatrix4(i),r=e.kind,a=e.side,o=e.S?e.S():Y(a*(r==="hook"?.2:.14),-.235,r==="hook"?.5:r==="upper"?.42:.6),l=Gs(o,s,zs[r](a)),h=Vh[r](a,-1);t.set(s,l,h),e.pw=s,e.dl=l,e.bk=h}fistOff(t,e,i){e.off=(e.off||0)+i;let s=e.off;e.pw??=e.P.clone();let r=e.kind==="upper"?Y(e.side*.25,1.1,.9):e.kind==="hook"?Y(e.side*1.5,-.12,.35):Y(e.side*.5,-.1,1.8);e.pw.addScaledVector(r,i*(1+s*3)),e.dl&&t.set(e.pw,e.dl,e.bk)}face(t,e,i){let s=this.head.w;for(let h of["anger","pain","jaw","fear","slack","grit","smirk"])s[h]=ge(s[h],e[h]||0,e.k||11,t);this.blinkT-=t,this.blinkT<0&&(this.blinkT=1.6+Math.random()*3.4,this.blink=1),this.blink=Math.max(0,this.blink-t*6.5);let r=e.lid??0,a=Math.sin(Math.min(1,this.blink)*Math.PI)**.6,o=Math.max(r,this.blink>0?a:0);this.head.lidL=ge(this.head.lidL,Math.max(o,e.lidL??-9),30,t),this.head.lidR=ge(this.head.lidR,Math.max(o,e.lidR??-9),30,t);let l=this.head.gaze;l[0]=ge(l[0],i[0],14,t),l[1]=ge(l[1],i[1],14,t),this.head.pupil=ge(this.head.pupil,e.pupil??.0023,3,t)}gazeAt(t){let e=t.clone().applyMatrix4(this.head.head.clone().invert());return e.sub(Y(0,.016,.075)),[Jt(Math.atan2(e.x,e.z),-.55,.55),Jt(Math.atan2(e.y,Math.hypot(e.x,e.z)),-.4,.4)]}frame(t,e,i){this.t+=t;let s=this.S,r=i.op,a=i.me,o=this.t,l=this.cam,h=r.state,c=r.a;this.hp=r.hp/r.max;let d=this.pose,u=h==="tele"?Jt(r.t/r.dur):0,p=h==="go"?Jt(r.t/r.dur):0,v=h==="recover"?1-Jt(r.t/Math.min(r.dur,.3)):0,x=c?c.hand:1;this.lv=ge(this.lv||0,(r.lean-(this.lw??r.lean))/Math.max(t,.001),14,t),this.lw=r.lean;let m=Math.min(1,Math.abs(this.lv)/4.5)*(1-Math.min(1,Math.abs(r.lean))),g=r.lean*.165,A=-Math.abs(r.lean)*.04-.058*m-.006*Math.sin(o*5.2),E=-r.back*.15,M=0,_=.05+.015*Math.sin(o*1.9),b=-r.lean*.3;if(M+=r.lean*.16,_+=.16*m,c&&(u||p||v)){let L=u?st(0,.7,u):0,O=p||v,z=c.kind==="smash"?1.5:c.kind==="jab"?.45:1;M+=(x*.34*L-x*.46*O)*z,E+=(-.035*L+.085*O)*z,g+=(x*.03*L-x*.05*O)*z,c.kind==="upper"&&(A+=-.055*L+.03*O,_+=.1*L),c.kind==="smash"&&(A+=.03*L-.04*O,_+=-.12*L+.16*O),c.kind==="hook"&&(b+=x*.1*L-x*.14*O)}this.push.step(t),this.lean2.step(t);let f=r.stag>0?1:r.daze||0,y=f*f*(3-2*f);if(this.D=y,g+=this.push.x.x,A+=this.push.x.y,E+=this.push.x.z,b+=this.lean2.x.z,M+=this.lean2.x.y,_+=this.lean2.x.x,y>.01){let L=r.stag>0?1.35:1;g+=(Math.sin(o*2.7)*.06+Math.sin(o*4.6+1)*.022)*y*L,E+=Math.sin(o*2.1+2)*.04*y*L,A-=(.018+.016*Math.sin(o*5.4))*y*L,b+=(Math.sin(o*2.7+.9)*.2+Math.sin(o*6.1)*.05)*y*L,_+=(.1+.11*Math.sin(o*3.3))*y*L,M+=Math.sin(o*1.8+.4)*.26*y*L}i.over;let P=1-this.hp;_+=P*.05+Math.sin(o*(2.2+P*2))*.012*P;let S=p?26:12;for(let[L,O]of[["x",g],["y",A],["z",E],["yaw",M],["pitch",_],["roll",b]])d[L]=ge(d[L],O,S,t);this.placeHead(t,d);let C=this.gazeAt(l.p),D=h==="hurt"||(this.con?1:0)||this.rot.v.length()>3,I={anger:.55+.2*Math.sin(o*.6),pupil:.0019};u&&(I.grit=.35+.5*u,I.anger=.9,c.kind==="smash"&&(I.jaw=.4*u)),p&&(I.grit=1,I.anger=1),D&&(I.pain=1,I.anger=.1,I.lid=.75,I.k=26),f>.12&&!p&&(I.slack=Math.max(I.slack||0,.95*y),I.anger*=1-y,I.lid=Math.max(I.lid||0,(.26+.16*Math.sin(o*2.4))*y+(D?.4:0)),I.pupil=.0019+.0014*y,C[0]+=.34*Math.sin(o*2.3)*y,C[1]+=(.16+.1*Math.sin(o*1.7))*y,I.jaw=Math.max(I.jaw||0,.22*y)),P>.6&&!D&&(I.fear=.35*(P-.6)/.4,I.jaw=.25*P*(.5+.5*Math.sin(o*4.4))),i.f.id==="e"&&h==="rest"&&!D&&f<.1&&(I.smirk=.5),c&&u&&!c.feint&&(C[1]+=.02),this.face(t,I,C),this.body(t),this.placeHead(0,d),this.head.u.uFlush.value=ge(this.head.u.uFlush.value,P*.7,1,t),this.head.u.uSweat.value=.12+.55*Jt(i.t/60)+.2*P,this.head.update(this.tis),this.myCam(t,e,i),this.hisFists(t,i,u,p,v),this.myFists(t,i),this.w.step(t),this.lens(t,e,i)}myCam(t,e,i){let s=i.me,r=this.cam,a=this.t;r.kick.step(t);let o=s.wob>0?1:0;this.wobK=ge(this.wobK||0,o?s.wobS*(1-Jt(s.fix/.22)):0,o?5:8,t);let l=Math.sin(a*1.7)*.004,h=s.lean*.25+this.wobK*.1+r.kick.x.x,c=.012+l-Math.abs(s.lean)*.075+r.kick.x.y-Math.abs(this.wobK)*.05,d=.7+s.back*.2+r.kick.x.z-this.step(s);r.p.set(h,c,d);let u=this.pose.x*.42,p=-.022+this.pose.y*.3-Math.abs(this.wobK)*.1,v=new zt().lookAt(r.p,Y(u+h*.12+this.wobK*.1,p,0),Y(0,1,0)),x=new Fe().setFromRotationMatrix(v),m=-s.lean*.27-this.wobK*.42+r.kick.x.x*.9;x.multiply(new Fe().setFromEuler(new qe(-r.kick.v.z*.006,0,m))),this.shake(e,x);let g=this.S.cam;g.position.copy(r.p),g.quaternion.copy(x),g.fov=this.fovFor(r.fov),this.camQ=x}step(t){let e=t.p;if(!e)return 0;let i=e.t<e.at?st(.1,1,e.t/e.at):1-st(.15,1,(e.t-e.at)/(e.end-e.at));return Jx[e.kind]*i}fovFor(t){let e=this.S.cam.aspect;return e<1.5?2*Math.atan(Math.tan(t*Math.PI/360)*Math.min(1.45,1.5/e))*180/Math.PI:t}shake(t,e){let i=this.cam;if(i.shake=Math.max(0,i.shake-t*(1.4+i.shake*5)),i.shake>.001){let s=i.shake*(this.shakeK??1),r=performance.now()*.001;e.multiply(new Fe().setFromEuler(new qe(Math.sin(r*71)*.022*s,Math.sin(r*83+1)*.022*s,Math.sin(r*57+2)*.035*s)))}}lens(t,e,i){let s=this.S.fx,r=i.me,a=Jt(1-r.hp/38);this.dizzy=Math.max(0,this.dizzy-e*.55),s.hurt.value=ge(s.hurt.value,.12*Jt(1-r.hp/100)+.55*a*(.8+.2*Math.sin(this.t*5))+this.dizzy*.3,6,e),s.blood.value=ge(s.blood.value,.62*Jt((55-r.hp)/55),2,e),s.swL.value=ge(s.swL.value,r.sw.L**1.4*.95,3,e),s.swR.value=ge(s.swR.value,r.sw.R**1.4*.95,3,e),this.soft=Math.max(0,(this.soft||0)-e*(.2+.3*(this.soft||0))),this.blinkMe=Math.max(0,(this.blinkMe||0)-e*4.2);let o=Math.max(0,Math.sin(this.t*5.2))**3;s.soft.value=ge(s.soft.value,Jt(this.soft*(.8+.2*Math.sin(this.t*3.1))+a*(.2+.3*o)+.1*Jt((60-r.hp)/60)),this.soft>s.soft.value?22:7,e),s.dbl.value=this.dizzy*.9+a*.16;for(let h of["L","R"]){let c=this.eye[h]=Math.max(0,this.eye[h]-e*.4),d=s["ey"+h],u=c<.75?.22*Math.max(0,Math.sin(this.t*7+(h==="L"?1:0)))*Jt(c*3):0;d.value=ge(d.value,Jt(c*1.5-u),Jt(c*1.5)>d.value?26:9,e)}s.wob.value=this.dizzy*.8+a*.15,s.ab.value=ge(s.ab.value,0+this.dizzy*.02,9,e),s.white.value=Math.max(0,s.white.value-e*7),s.desat.value=ge(s.desat.value,.1+.45*a,3,e),s.zoom.value=ge(s.zoom.value,0,9,e),s.blur.value=ge(s.blur.value,0,12,e),s.wet.value=Math.max(0,s.wet.value-e*.06),s.lid.value=Math.max(ge(s.lid.value,0,6,e),.85*Math.sin(Math.min(1,this.blinkMe)*Math.PI)**2,a*.1+.1*Jt(this.soft-.5)),s.vig.value=1,s.expo.value=1.5*this.bright;let l=this.S.U.uFlashCol.value;this.flash=Math.max(0,this.flash-e*9),l.set(1,.93,.82).multiplyScalar(this.flash*.24),this.S.U.uFlashPos.value.set(this.cam.p.x,this.cam.p.y+.12,this.cam.p.z-.12)}hisFists(t,e,i,s,r){let a=e.op,o=this.t,l=a.a,h=this.head.body;for(let c=0;c<2;c++){let d=c?-1:1,u=this.hf[c],p=a.guard,v=this.hisF[c],x=c===0,m=Math.sin(o*5.2+c*1.3)*.007,g=Y(d*Gt(x?.112:.106,.054,p),Gt(x?-.094:-.1,-.036,p)+m,Gt(x?.225:.175,x?.195:.175,p)+.01*Math.sin(o*2.6+c*2)),A=this.D||0;a.stag>0?(g.x=d*(.25+.07*Math.sin(o*4.4+c*2)),g.y=-.09+.12*Math.sin(o*3.7+c*2.6),g.z=.16+.05*Math.sin(o*3.1+c)):A>.02&&(g.x+=d*(.06+.03*Math.sin(o*3.9+c*2.2))*A,g.y-=(.05-.04*Math.sin(o*3.3+c*2))*A,g.z-=.035*A),this.recoil[c]>0&&(this.recoil[c]=Math.max(0,this.recoil[c]-t*5),g.z-=.06*this.recoil[c],g.x+=d*.03*this.recoil[c]);let E=g.clone().applyMatrix4(h),M=Y(d*.85,.3,.42),_=zs.rest(d),b=13,f=0;if(l&&l.hand>0==(c===0)&&(i||s||r)){let C=l.kind,D={jab:[.112,-.08,.2],cross:[.15,-.085,.07],hook:[.235,-.04,.13],upper:[.1,-.205,.15],smash:[.185,.17,.06]}[C],I=Y(d*D[0],D[1],D[2]).applyMatrix4(h),L=Vh[C](d,1),O=zs[C](d);if(i){let z=st(.05,.75,i);E.lerp(I,z),_.lerp(O,z),(C==="hook"||C==="upper"||C==="smash")&&M.lerp(L,z),f=-.05*z,i>.8&&E.add(Y(Math.random()-.5,Math.random()-.5,0).multiplyScalar(.004)),b=16,this.aim=Y(e.me.lean*.175*.35,0,.7+e.me.back*.06),this.from=I}else if(s){let z=Dn(s)*.75+s*.25,k=this.aim||Y(0,0,.7),J=k.clone();J.z-=.088,J.y-=C==="upper"?.006:.028,J.x+=d*(C==="hook"?.045:.012),E=this.from.clone().lerp(J,z);let q=Math.sin(z*Math.PI);C==="hook"?E.x+=d*.03*q:C==="upper"?E.y-=.03*q:C==="smash"&&(E.y+=.09*q),_=O,M.lerp(L,z),f=.15*z,b=90,this.lastP=E.clone()}else r&&a.t<.1&&this.lastP?(E=this.lastP.clone(),this.passed&&E.add(Y(-d*.05,0,.06)),M=L,_=O,f=.15,b=30):(b=10,f=.1*r)}u.p.lerp(E,1-Math.exp(-b*t)),u.u.lerp(M,1-Math.exp(-Math.min(b,40)*t)),(u.h??=_.clone()).lerp(_,1-Math.exp(-Math.min(b,30)*t)),u.turn=ge(u.turn||0,f,Math.min(b,40),t);let P=Y(d*(.185-.25*Math.max(0,u.turn)),-.235,-.045+u.turn).applyMatrix4(h),S=Ad(P,u.p);u.d.copy(Gs(P,S,u.h)),v.set(S,u.d,u.u),v.mesh.visible=this.showHis,v.u.uBloodH.value=this.bloodHis}}shoulder(t,e){let i=this.cam.p;return Y(i.x+t*(.185-.3*Math.max(0,e)),i.y-.225,i.z+.045-e)}myFists(t,e){let i=e.me,s=this.S.cam,r=s.quaternion,a=s.position,o=this.t;this.gk=ge(this.gk||0,i.guardOn?1:0,18,t);for(let l=0;l<2;l++){let h=l?1:-1,c=this.mf[l],d=this.myF[l],u=this.gk,p=l===0,v=Jt(1-i.st/40),x=this.con&&this.con.fist===l?this.con:null,m=i.p&&i.p.hand===h?i.p:null,g=Y(h*Gt(p?.196:.18,.064,u),Gt(p?-.094:-.088,-.046,u)-.025*v+Math.sin(o*5+l*1.6)*.004,Gt(p?-.415:-.355,-.28,u));i.wob>0&&(g.x+=h*.07,g.y+=.03*Math.sin(o*9+l));let A=g.applyQuaternion(r).add(a),E=Y(h*.55,.62,.55),M=zs.rest(h),_=16,b=0;if(x&&!x.done){c.turn=ge(c.turn||0,.13,30,t),x.S=()=>this.shoulder(h,c.turn),this.fistOnFace(d,x),c.p.copy(x.pw),c.u.copy(x.bk),c.h=zs[x.kind](h),d.mesh.visible=this.showMine,d.u.uBloodH.value=this.bloodMy;continue}if(m&&!m.hit){let P=this.target(m,e),S=Jt(m.t/m.w),C=Jt((m.t-m.w)/(m.at-m.w)),D=Dn(C)*.55+C*.45,I=Math.sin(D*Math.PI),L=m.kind,O={jab:Y(0,.012,.03),hook:Y(h*.085,.035,.05),upper:Y(-h*.025,-.115,.045)}[L].applyQuaternion(r).multiplyScalar(S);A=A.add(O).lerp(P,D),L==="hook"&&(A.x+=h*.075*I),L==="upper"&&(A.y-=.055*I),M.lerp(zs[L](h),Math.max(S*.8,D)),E.lerp(Vh[L](h,-1),L==="jab"?D:Math.max(S*.7,D)),b=-.03*S*(1-C)+.13*D,_=70}else m&&m.hit&&(_=m.t<m.at+.05&&this.whiff?4:11,b=.05);c.p.lerp(A,1-Math.exp(-_*t)),c.u.lerp(E,1-Math.exp(-Math.min(_,40)*t)),(c.h??=M.clone()).lerp(M,1-Math.exp(-Math.min(_,40)*t)),c.turn=ge(c.turn||0,b,Math.min(_,40),t);let f=this.shoulder(h,c.turn),y=Ad(f,c.p);c.d.copy(Gs(f,y,c.h)),d.set(y,c.d,c.u),d.mesh.visible=this.showMine,d.u.uBloodH.value=this.bloodMy}}target(t,e){let i=t.hand,s=this.head.head,r;return e.op.guard>.5&&t.kind!=="upper"?r=Y(i*.05,-.035,.245).applyMatrix4(this.head.body):r=Y(...this.head.map(...t.kind==="jab"?[i*.008,-.022,.125]:t.kind==="hook"?[i*.066,-.022,.07]:[i*.012,-.098,.092])).applyMatrix4(s),r}event(t,e,i){let s=this.au,r=this.cam,a=this.S,o=e.me;if(t.type==="swing")t.who==="me"?s.play(t.kind==="jab"?"whoosh":"whooshBig",{pan:t.hand*.4,g:.75,rate:.95+Math.random()*.15}):(s.play("whooshBig",{g:1,pan:t.hand*.5,rate:t.kind==="jab"?1.35:1}),s.play("grunt",{g:.55,wet:.3,rate:.9+Math.random()*.12}),this.passed=!1);else if(t.type==="tele")t.kind!=="jab"&&s.play("breathIn",{g:.8,pan:t.hand*.35,rate:1/Math.max(.6,t.dur+.4)+.2});else if(t.type==="hit"&&t.who==="op"){let l=t.hand>0?1:0;if(t.blocked&&t.kind==="jab"||t.blocked&&t.kind==="hook"){s.play("block",{pan:t.hand*.2,g:t.kind==="jab"?.7:1}),this.recoil[t.hand>0?0:1]=1,r.shake=Math.max(r.shake,.12),this.pos.v.add(Y(-t.hand*.1,0,-.25)),this.whiff=!1,i.stop(.03,.3),i.vib(8);return}this.whiff=!1;let h=Math.min(1,Math.max(.2,t.power**.62));this.hit(l,t.hand,t.kind,t.zone,h),s.hit(t.kind,t.zone,h,{pan:t.hand*.12,hurt:this.head.damage[t.zone]||0}),h>.3&&s.play("grunt",{g:.7,delay:.05,wet:.3});{let p=(t.kind==="jab"?.62:1)*h*(t.counter?1.25:1),v=t.kind==="hook"?1:.35;this.push.v.add(Y(-t.hand*v*.95*p,t.kind==="upper"?.3*p:-.22*p,-(t.kind==="hook"?.42:.85)*p)),this.lean2.v.add(Y(t.kind==="upper"?-1.7*p:t.kind==="jab"?-.9*p:.3*p,-t.hand*(t.kind==="hook"?2:.5)*p,t.hand*(t.kind==="hook"?2.4:.9)*p)),h>.5&&s.play("step",{g:.5+.5*h,delay:.16,wet:.3}),h>.62&&s.play("creak",{g:.55,delay:.24,wet:.3})}this.wound(t.zone,h,t.kind,t.hand,t.dmg,1);let c=Y(...this.head.Z[t.zone]).applyMatrix4(this.head.head),d=this.con.d.clone().transformDirection(this.head.head),u=this.head.damage[t.zone];a.drops.burst(c,d.clone().multiplyScalar(.6).add(Y(0,.15,.25)),4+18*h|0,1.5+1.8*h,1,.55,.001),u>.18&&this.gore&&(a.drops.burst(c,d.clone().add(Y(0,.2,.3)),6+40*h*u*1.4|0,1.3+2.1*h,0,.5,.0013),h>.4&&s.play("blood",{g:.5,delay:.12})),r.shake=Math.max(r.shake,.22+.55*h),this.flash=.25+.9*h,r.kick.v.z-=.22*h,i.stop(.045+.115*h,.05,.03),h>.42&&i.slow(.16+.26*h,.24),a.fx.zoom.value=.02+.05*h,i.vib(10+40*h|0)}else if(t.type==="miss"&&t.who==="me")this.whiff=!0;else if(t.type==="hit"&&t.who==="me"){let l=t.power;t.blocked&&s.play("block",{g:.8,pan:t.hand*.35,rate:.84+Math.random()*.06,wet:.1});let h=t.blocked?.3:1;if(r.kick.v.add(Y(-t.hand*(t.kind==="hook"?1.5:.5),t.kind==="upper"?.9:-.12,.9).multiplyScalar((.35+l)*h)),r.shake=Math.max(r.shake,(.35+.75*l)*h),!t.blocked){if(a.fx.white.value=.2+.45*l,this.dizzy=Math.min(1,this.dizzy+.22+.62*l),this.soft=Math.min(1.15,(this.soft||0)+.42+.85*l),l>.45&&(this.blinkMe=1),a.fx.ab.value=.06*(.5+l),a.fx.blur.value=.05+.1*l,a.fx.dir.value.set(-t.hand*(t.kind==="hook"?1:.3),t.kind==="upper"?1:.15),s.muffle(.35+.5*l,.01),setTimeout(()=>s.muffle(0,.5),260+700*l),l>.5&&s.play("ring",{g:l*.9,wet:0}),this.bloodHis=Math.min(.9,this.bloodHis+.08*l),this.mine(t.hand,t.kind,l,t.dmg),s.hit(t.kind,this.lastMine||"cheekL",Math.min(1,.3+l),{pan:t.hand*.35,me:!0,wet:.04,hurt:1-o.hp/100}),/^eye/.test(this.lastMine)){let c=this.lastMine.slice(-1),d=this.eye[c==="L"?"R":"L"];this.eye[c]=Math.min(d>.35?.55:1.35,this.eye[c]+(.55+1.1*l)/e.k.sight)}i.stop(.05+.06*l,.08,0)}i.vib(t.blocked?25:[40,30,50+60*l|0])}else t.type==="slip"?(this.passed=!0,t.perfect&&(i.slow(.55,.28),s.muffle(.45,.02),setTimeout(()=>s.muffle(0,.2),420),s.play("heart",{g:.8,wet:0}),i.vib(12))):t.type==="stagger"?(s.play("creak",{g:1,wet:.3}),a.crowd.material.uniforms.uExc.value=1,s.play("roar",{g:.55,wet:.5})):t.type==="wobble"?(s.play("creak",{g:1.2,wet:.2}),i.vib([30,40,30,40,30])):t.type==="steady"?s.play("step",{g:.8}):t.type==="slipoff"&&(s.play("boom",{g:.5}),s.play("creak",{g:1}),r.shake=1,a.fx.black.value=.6,this.dizzy=.8,this.soft=1,i.vib(120))}};var Cd={ko:"\uD55C\uAD6D\uC5B4",en:"English",zh:"\u4E2D\u6587"},Qx={title:["BRUTAL DARK","BRUTAL DARK","BRUTAL DARK"],tag:["\uBCF4\uC774\uB294 \uAC74 \uC5BC\uAD74\uACFC \uC8FC\uBA39\uBFD0","All you see is a face and two fists","\u770B\u5F97\u89C1\u7684\u53EA\u6709\u8138\u548C\u62F3\u5934"],start:["\uB208\uC744 \uB72C\uB2E4","Open your eyes","\u7741\u5F00\u773C\u775B"],cont:["\uB2E4\uC2DC \uC5B4\uB460 \uC18D\uC73C\uB85C","Back into the dark","\u56DE\u5230\u9ED1\u6697\u4E2D"],fresh:["\uCC98\uC74C\uBD80\uD130","From the beginning","\u4ECE\u5934\u5F00\u59CB"],opts:["\uC124\uC815","Settings","\u8BBE\u7F6E"],how:["\uC870\uC791","Controls","\u64CD\u4F5C"],cred:["\uB9CC\uB4E0 \uAC83\uB4E4","Credits","\u81F4\u8C22"],back:["\uB3CC\uC544\uAC00\uAE30","Back","\u8FD4\u56DE"],resume:["\uACC4\uC18D","Resume","\u7EE7\u7EED"],quit:["\uCC98\uC74C \uD654\uBA74","Title screen","\u8FD4\u56DE\u6807\u9898"],paused:["\uBA48\uCDA4","Paused","\u6682\u505C"],skip:["\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uB118\uC5B4\uAC11\uB2C8\uB2E4","Tap to skip","\u70B9\u6309\u8DF3\u8FC7"],load:["\uC5B4\uB460\uC5D0 \uB208\uC774 \uC775\uB294 \uC911","Your eyes are getting used to the dark","\u773C\u775B\u6B63\u5728\u9002\u5E94\u9ED1\u6697"],fail:["\uC774 \uAE30\uAE30\uC758 \uBE0C\uB77C\uC6B0\uC800\uB294 WebGL 2\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 \uAC8C\uC784\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","This browser has no WebGL 2, so the game cannot run here.","\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2\uFF0C\u65E0\u6CD5\u8FD0\u884C\u6E38\u620F\u3002"],p1:["\uD1F4\uADFC\uAE38\uC774\uC5C8\uB2E4.","I was on my way home from work.","\u90A3\u662F\u4E0B\u73ED\u56DE\u5BB6\u7684\u8DEF\u4E0A\u3002"],p2:["\uB204\uAC00 \uB0B4 \uC774\uB984\uC744 \uBD88\uB800\uACE0","Somebody said my name,","\u6709\u4EBA\u53EB\u4E86\u6211\u7684\u540D\u5B57\uFF0C"],p3:["\uB3CC\uC544\uBCF8 \uAC83\uAE4C\uC9C0 \uAE30\uC5B5\uB09C\uB2E4.","and I remember turning round.","\u6211\u53EA\u8BB0\u5F97\u81EA\u5DF1\u56DE\u4E86\u5934\u3002"],wake1:["\uC815\uC2E0 \uCC28\uB824","Wake up","\u9192\u9192"],wake2:["\uC815\uC2E0 \uCC28\uB824!","WAKE UP","\u9192\u9192\uFF01"],n0:["\uCCAB \uBC88\uC9F8","The first","\u7B2C\u4E00\u4E2A"],n1:["\uB450 \uBC88\uC9F8","The second","\u7B2C\u4E8C\u4E2A"],n2:["\uC138 \uBC88\uC9F8","The third","\u7B2C\u4E09\u4E2A"],n3:["\uB124 \uBC88\uC9F8","The fourth","\u7B2C\u56DB\u4E2A"],n4:["\uB9C8\uC9C0\uB9C9","The last","\u6700\u540E\u4E00\u4E2A"],a:["\uCC98\uC74C\uC5D4 \uB2E4 \uADF8\uB807\uAC8C \uB5A8\uC5B4.","Everybody shakes like that at first.","\u4E00\u5F00\u59CB\u8C01\u90FD\u8FD9\u4E48\u6296\u3002"],b:["\uBA87 \uBC88\uC9F8\uC57C, \uB10C?","Which number are you?","\u4F60\u662F\u7B2C\u51E0\u4E2A\uFF1F"],c:["\uAE08\uBC29 \uB05D\uB0B4 \uC904\uAC8C.","I\u2019ll make it quick.","\u6211\u4F1A\u5F88\u5FEB\u7ED3\u675F\u7684\u3002"],d:["\uBBF8\uC548\uD558\uB124. \uB098\uB3C4 \uC9D1\uC5D0 \uAC00\uC57C \uD574\uC11C.","I\u2019m sorry, son. I have to get home too.","\u5BF9\u4E0D\u4F4F\u3002\u6211\u4E5F\u5F97\u56DE\u5BB6\u3002"],e:["\uC774\uAE30\uBA74 \uB098\uAC04\uB2E4\uACE0? \uB098\uB3C4 \uADF8 \uB9D0\uC744 \uBBFF\uC5C8\uC9C0.","Win and you walk free? I believed that too.","\u8D62\u4E86\u5C31\u80FD\u51FA\u53BB\uFF1F\u6211\u5F53\u5E74\u4E5F\u4FE1\u8FC7\u3002"],w0:["\uADF8\uAC00 \uB5A8\uC5B4\uC9C0\uB294 \uC18C\uB9AC\uB294 \uB05D\uB0B4 \uB4E4\uB9AC\uC9C0 \uC54A\uC558\uB2E4.","I never heard him land.","\u59CB\u7EC8\u6CA1\u6709\u542C\u89C1\u4ED6\u843D\u5730\u7684\u58F0\u97F3\u3002"],w1:["\uADF8\uC758 \uC8FC\uBA38\uB2C8\uC5D0\uC11C \uC9D1 \uC5F4\uC1E0\uAC00 \uB5A8\uC5B4\uC84C\uB2E4.","A house key fell out of his pocket.","\u4ED6\u7684\u53E3\u888B\u91CC\u6389\u51FA\u4E86\u4E00\u628A\u5BB6\u95E8\u94A5\u5319\u3002"],w2:["\uADF8\uB294 \uACE0\uB9D9\uB2E4\uACE0 \uD588\uB2E4.","He said thank you.","\u4ED6\u8BF4\u4E86\u58F0\u8C22\u8C22\u3002"],w3:["\uBC15\uC218 \uC18C\uB9AC\uAC00 \uC870\uAE08 \uB354 \uCEE4\uC84C\uB2E4.","The clapping was a little louder this time.","\u638C\u58F0\u6BD4\u521A\u624D\u66F4\u54CD\u4E86\u4E00\u4E9B\u3002"],dr0:["\uB208 \uB5A0. \uBD88\uBE5B \uB530\uB77C\uC640 \uBD10.","Open your eyes. Follow the light.","\u7741\u773C\u3002\u8DDF\u7740\u5149\u770B\u3002"],dr1:["\uB610 \uC654\uB124. \uC774\uAC78\uB85C {n}\uBC88\uC9F8\uC57C.","You again. That makes {n}.","\u53C8\u662F\u4F60\u3002\u8FD9\u662F\u7B2C {n} \u6B21\u4E86\u3002"],dr2:["\uD558\uB098\uB9CC \uD574 \uC904 \uC218 \uC788\uC5B4. \uACE8\uB77C.","I can do one thing for you. Choose.","\u6211\u53EA\u80FD\u5E2E\u4F60\u4E00\u6837\u3002\u9009\u5427\u3002"],dr3:["\uB0B4\uBCF4\uB0B4.","Send him back out.","\u9001\u4ED6\u51FA\u53BB\u3002"],loot:["\uB5A8\uC5B4\uC9C4 \uC790\uB9AC\uC5D0 \uB0A8\uC740 \uAC83 \u2014 \uD558\uB098\uB9CC \uCC59\uAE34\uB2E4","What he left behind \u2014 take one","\u4ED6\u7559\u4E0B\u7684\u4E1C\u897F\u2014\u2014\u53EA\u80FD\u62FF\u4E00\u6837"],pk_pow:["\uC8FC\uBA39\uC5D0 \uBD95\uB300\uB97C \uB354 \uAC10\uB294\uB2E4","More wrap on the fists","\u62F3\u5934\u518D\u7F20\u4E00\u5C42\u7EF7\u5E26"],pk_take:["\uCF54\uC5D0 \uC19C\uC744 \uCC44\uC6B4\uB2E4","Cotton up the nose","\u9F3B\u5B50\u585E\u4E0A\u68C9\u82B1"],pk_slow:["\uB3D9\uACF5\uC5D0 \uC57D\uC744 \uB123\uB294\uB2E4","Drops in the pupils","\u5F80\u77B3\u5B54\u91CC\u6EF4\u836F"],pk_wind:["\uAC15\uC2EC\uC81C\uB97C \uB9DE\uB294\uB2E4","A shot for the heart","\u6253\u4E00\u9488\u5F3A\u5FC3\u5242"],pk_foot:["\uBC1C\uBC14\uB2E5\uC5D0 \uC1A1\uC9C4\uC744 \uBC14\uB978\uB2E4","Resin on the soles","\u811A\u5E95\u62B9\u4E0A\u677E\u8102"],pk_sight:["\uBD80\uC740 \uB208\uC744 \uC9F8\uC11C \uD53C\uB97C \uBE80\uB2E4","Lance the swollen eye","\u5212\u5F00\u80BF\u773C\u653E\u8840"],pd_pow:["\uC8FC\uBA39\uC774 15% \uC138\uC9C4\uB2E4","Punches 15% harder","\u62F3\u529B +15%"],pd_take:["\uB9DE\uB294 \uD53C\uD574 12% \uC904\uC5B4\uB4E0\uB2E4","Take 12% less damage","\u53D7\u5230\u4F24\u5BB3 \u221212%"],pd_slow:["\uD53C\uD55C \uB4A4 \uB418\uBC1B\uC544\uCE60 \uD2C8\uC774 35% \uAE38\uC5B4\uC9C4\uB2E4","Counter window 35% longer","\u95EA\u907F\u540E\u7684\u53CD\u51FB\u65F6\u95F4 +35%"],pd_wind:["\uC228\uC774 25% \uB35C \uCC2C\uB2E4","Tire 25% slower","\u4F53\u529B\u6D88\u8017 \u221225%"],pd_foot:["\uB2E4\uB9AC \uC704\uC5D0\uC11C 30% \uB35C \uD718\uCCAD\uC778\uB2E4","Balance 30% steadier","\u5E73\u8861 +30%"],pd_sight:["\uC2DC\uC57C\uAC00 \uB3CC\uC544\uC624\uACE0 40% \uB35C \uBD93\uB294\uB2E4","Sight returns, swells 40% less","\u6062\u590D\u89C6\u91CE\uFF0C\u80BF\u80C0 \u221240%"],cueL:["\uC67C\uCABD\uC73C\uB85C","Left","\u5411\u5DE6"],cueR:["\uC624\uB978\uCABD\uC73C\uB85C","Right","\u5411\u53F3"],cueA:["\uC606\uC73C\uB85C \uD53C\uD574","Slip it","\u4FA7\u8EAB\u8EB2\u5F00"],cueB:["\uBC18\uB300\uB85C \uAE30\uC6B8\uC5EC","Lean the other way","\u5F80\u53CD\u65B9\u5411\u503E"],cueHit:["\uC9C0\uAE08 \uCCD0","Now","\u51FA\u62F3"],cueS:["\uB4A4\uB85C","Back","\u5411\u540E"],l_menu:["\uD29C\uD1A0\uB9AC\uC5BC","Tutorial","\u6559\u5B66"],l_skip:["\uAC74\uB108\uB6F0\uAE30","Skip","\u8DF3\u8FC7"],l_backn:["\uB4A4\uB85C \uBE60\uC9C0\uAE30","Step back","\u540E\u64A4"],l_countern:["\uD53C\uD558\uACE0 \uB418\uBC1B\uC544\uCE58\uAE30","Slip, then hit","\u95EA\u5F00\u518D\u53CD\u51FB"],l_footn:["\uADE0\uD615","Balance","\u5E73\u8861"],l_hi:["\uCC98\uC74C\uC774\uC9C0? \uAE30\uB2E4\uB824 \uC904 \uD14C\uB2C8 \uD558\uB098\uC529 \uD574 \uBD10.","First time? I\u2019ll wait. One thing at a time.","\u5934\u4E00\u56DE\u5427\uFF1F\u6211\u7B49\u4F60\uFF0C\u4E00\u6837\u4E00\u6837\u6765\u3002"],l_jab:["\uC67C\uC190, \uC624\uB978\uC190. \uD55C \uBC88\uC529 \uBED7\uC5B4 \uBD10.","Left hand, right hand. Once each.","\u5DE6\u624B\uFF0C\u53F3\u624B\u3002\u5404\u51FA\u4E00\u62F3\u3002"],l_hook:["\uC774\uBC88\uC5D4 \uC606\uC5D0\uC11C \uAC10\uC544 \uCCD0. \uC591\uC190 \uB2E4.","Now bring it round from the side. Both hands.","\u8FD9\u56DE\u4ECE\u4FA7\u9762\u62A1\u8FC7\u6765\u3002\u4E24\u53EA\u624B\u90FD\u6765\u3002"],l_up:["\uD131 \uBC11\uC774 \uBE44\uC5C8\uC796\uC544. \uC62C\uB824 \uCCD0.","My chin is open. Come up from under it.","\u4E0B\u5DF4\u5E95\u4E0B\u7A7A\u7740\u5462\u3002\u5F80\u4E0A\u6253\u3002"],l_weave:["\uC774\uC81C \uB0B4\uAC00 \uCE5C\uB2E4. \uC606\uC73C\uB85C \uD53C\uD574.","My turn. Get your head out of the way.","\u8BE5\u6211\u4E86\u3002\u5F80\u65C1\u8FB9\u8EB2\u3002"],l_back:["\uC606\uC73C\uB85C \uAC10\uC544 \uCE58\uB294 \uAC74 \uB4A4\uB85C \uBE60\uC838.","When it comes round the side, step back.","\u4FA7\u9762\u62A1\u6765\u7684\uFF0C\u5C31\u5F80\u540E\u64A4\u3002"],l_guard:["\uBABB \uD53C\uD558\uACA0\uC73C\uBA74 \uB9C9\uC544. \uC190\uC744 \uC62C\uB824.","If you can\u2019t slip it, cover up. Hands high.","\u8EB2\u4E0D\u5F00\u5C31\u6321\u3002\u628A\u624B\u62AC\u8D77\u6765\u3002"],l_counter:["\uB0B4 \uC8FC\uBA39\uC774 \uBE57\uB098\uAC14\uC744 \uB54C\uAC00 \uC81C\uC77C \uBE44\uC5B4 \uC788\uC5B4. \uD53C\uD558\uACE0, \uBC14\uB85C \uCCD0.","I\u2019m wide open when I miss. Slip it, then hit me.","\u6211\u6253\u7A7A\u7684\u65F6\u5019\u7834\u7EFD\u6700\u5927\u3002\u95EA\u5F00\uFF0C\u9A6C\u4E0A\u6253\u3002"],l_foot:["\uBC1C\uBC11\uC740 \uD1B5\uB098\uBB34 \uD558\uB098\uC57C. \uD718\uCCAD\uC774\uBA74 \uBC18\uB300\uB85C \uBC84\uD168.","There\u2019s one log under you. When you tip, lean the other way.","\u811A\u4E0B\u53EA\u6709\u4E00\u6839\u6728\u5934\u3002\u8981\u5012\u4E86\u5C31\u5F80\u53CD\u65B9\u5411\u9876\u4F4F\u3002"],l_ok1:["\uADF8\uB807\uC9C0.","That\u2019s it.","\u5BF9\u3002"],l_ok2:["\uC798\uD558\uB124.","Good.","\u4E0D\u9519\u3002"],l_ok3:["\uAE08\uBC29 \uBC30\uC6B0\uB294\uAD70.","You learn fast.","\u5B66\u5F97\u771F\u5FEB\u3002"],l_no:["\uAD1C\uCC2E\uC544. \uCC9C\uCC9C\uD788 \uB2E4\uC2DC.","It\u2019s all right. Slowly, again.","\u6CA1\u4E8B\u3002\u6162\u6162\u6765\uFF0C\u518D\u8BD5\u3002"],l_noguard:["\uC190\uC744 \uC62C\uB9B0 \uCC44\uB85C \uC788\uC5B4\uC57C \uB9C9\uD600.","Keep the hands up, or it gets through.","\u624B\u8981\u4E00\u76F4\u4E3E\u7740\u624D\u6321\u5F97\u4F4F\u3002"],l_end:["\u2026\uBBF8\uC548\uD558\uB124. \uC774\uC81C \uC9C4\uC9DC\uB85C \uD560\uAC8C.","\u2026I\u2019m sorry. From here on it\u2019s real.","\u2026\u2026\u5BF9\u4E0D\u4F4F\u3002\u63A5\u4E0B\u6765\u6211\u6765\u771F\u7684\u4E86\u3002"],i_c_jab:["\uB9C8\uC6B0\uC2A4 \uC67C\uCABD \uBC84\uD2BC = \uC67C\uC190, \uC624\uB978\uCABD \uBC84\uD2BC = \uC624\uB978\uC190","Left button = left hand, right button = right hand","\u9F20\u6807\u5DE6\u952E = \u5DE6\u624B\uFF0C\u53F3\u952E = \u53F3\u624B"],i_c_hook:["\uBC84\uD2BC\uC744 \uB204\uB978 \uCC44 \uB9C8\uC6B0\uC2A4\uB97C \uC606\uC73C\uB85C \uD719","Hold the button and flick the mouse sideways","\u6309\u4F4F\u6309\u952E\uFF0C\u628A\u9F20\u6807\u5411\u65C1\u8FB9\u4E00\u7529"],i_c_up:["\uBC84\uD2BC\uC744 \uB204\uB978 \uCC44 \uB9C8\uC6B0\uC2A4\uB97C \uC704\uB85C \uD719","Hold the button and flick the mouse up","\u6309\u4F4F\u6309\u952E\uFF0C\u628A\u9F20\u6807\u5411\u4E0A\u4E00\u7529"],i_c_weave:["A = \uC67C\uCABD, D = \uC624\uB978\uCABD","A = left, D = right","A = \u5411\u5DE6\uFF0CD = \u5411\u53F3"],i_c_back:["S = \uB4A4\uB85C","S = step back","S = \u5411\u540E"],i_c_guard:["\uC2A4\uD398\uC774\uC2A4\uB97C \uB204\uB974\uACE0 \uC788\uAE30","Hold Space","\u6309\u4F4F\u7A7A\u683C\u952E"],i_c_counter:["A\uB098 D\uB85C \uD53C\uD55C \uB2E4\uC74C \uBC14\uB85C \uB9C8\uC6B0\uC2A4 \uD074\uB9AD","A or D to slip, then click at once","\u7528 A \u6216 D \u95EA\u5F00\uFF0C\u7ACB\u523B\u70B9\u51FB\u9F20\u6807"],i_c_foot:["\uD654\uC0B4\uD45C\uAC00 \uB728\uB294 \uCABD \uD0A4(A\xB7D)\uB97C \uB204\uB974\uACE0 \uBC84\uD2F0\uAE30","Hold the key (A \xB7 D) on the side of the arrow","\u6309\u4F4F\u7BAD\u5934\u90A3\u4E00\u4FA7\u7684\u952E\uFF08A \xB7 D\uFF09"],i_m_jab:["\uD654\uBA74 \uC67C\uCABD\uC744 \uD1A1 = \uC67C\uC190, \uC624\uB978\uCABD\uC744 \uD1A1 = \uC624\uB978\uC190","Tap the left side = left hand, right side = right hand","\u70B9\u5DE6\u534A\u5C4F = \u5DE6\u624B\uFF0C\u70B9\u53F3\u534A\u5C4F = \u53F3\u624B"],i_m_hook:["\uD654\uBA74 \uAC00\uC6B4\uB370 \uCABD\uC73C\uB85C \uAE0B\uAE30","Swipe toward the middle","\u5411\u5C4F\u5E55\u4E2D\u95F4\u5212"],i_m_up:["\uC704\uB85C \uAE0B\uAE30","Swipe up","\u5411\u4E0A\u5212"],i_m_weave:["\uD654\uBA74 \uBC14\uAE65\uCABD\uC73C\uB85C \uAE0B\uAE30","Swipe outward","\u5411\u5C4F\u5E55\u5916\u4FA7\u5212"],i_mt_weave:["\uD734\uB300\uD3F0\uC744 \uC88C\uC6B0\uB85C \uAE30\uC6B8\uC774\uAE30","Tilt the phone left or right","\u5DE6\u53F3\u503E\u659C\u624B\u673A"],i_m_back:["\uD734\uB300\uD3F0 \uC717\uBCC0\uC744 \uBAB8 \uCABD\uC73C\uB85C \uB2F9\uAE30\uAE30","Tip the top edge toward you","\u628A\u624B\u673A\u4E0A\u6CBF\u62C9\u5411\u81EA\u5DF1"],i_m_guard:["\uC544\uB798\uB85C \uB2F9\uAE34 \uCC44 \uB204\uB974\uACE0 \uC788\uAE30","Pull down and keep holding","\u5411\u4E0B\u62C9\u4F4F\u4E0D\u653E"],i_m_counter:["\uD53C\uD55C \uB2E4\uC74C \uBC14\uB85C \uD1A1","Slip, then tap at once","\u95EA\u5F00\uFF0C\u7ACB\u523B\u70B9\u6309"],i_m_foot:["\uD654\uC0B4\uD45C\uAC00 \uB728\uB294 \uCABD \uBC14\uAE65\uC73C\uB85C \uAE0B\uACE0 \uBC84\uD2F0\uAE30","Swipe outward on the side of the arrow and hold","\u5728\u7BAD\u5934\u90A3\u4E00\u4FA7\u5411\u5916\u5212\u5E76\u6309\u4F4F"],i_mt_foot:["\uD654\uC0B4\uD45C\uAC00 \uB728\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B8\uC774\uACE0 \uBC84\uD2F0\uAE30","Tilt toward the arrow and hold","\u5411\u7BAD\u5934\u65B9\u5411\u503E\u659C\u5E76\u4FDD\u6301"],h_t:["","PC",""],h_mb:["\uD734\uB300\uD3F0","Phone","\u624B\u673A"],h_pc:["PC","PC","\u7535\u8111"],h_jab:["\uC7BD","Jab","\u523A\u62F3"],h_hook:["\uD6C5","Hook","\u52FE\u62F3"],h_up:["\uC5B4\uD37C\uCEF7","Uppercut","\u4E0A\u52FE\u62F3"],h_guard:["\uAC00\uB4DC","Guard","\u9632\u5B88"],h_weave:["\uC704\uBE59","Weave","\u6447\u95EA"],h_step:["\uC55E\uB4A4","Step","\u8FDB\u9000"],h_hand:["\uC67C\uC190 / \uC624\uB978\uC190","Left / right hand","\u5DE6\u624B / \u53F3\u624B"],m_jab:["\uD1A1 \uB204\uB974\uAE30","Tap","\u8F7B\u70B9"],m_hook:["\uC548\uCABD\uC73C\uB85C \uAE0B\uAE30","Swipe inward","\u5411\u5185\u4FA7\u5212"],m_up:["\uC704\uB85C \uAE0B\uAE30","Swipe up","\u5411\u4E0A\u5212"],m_guard:["\uC544\uB798\uB85C \uB2F9\uACA8 \uB204\uB974\uACE0 \uC788\uAE30","Pull down and hold","\u5411\u4E0B\u62C9\u4F4F\u4E0D\u653E"],m_weave:["\uC88C\uC6B0\uB85C \uAE30\uC6B8\uC774\uAE30 (\uB610\uB294 \uBC14\uAE65\uCABD\uC73C\uB85C \uAE0B\uAE30)","Tilt left / right (or swipe outward)","\u5DE6\u53F3\u503E\u659C\uFF08\u6216\u5411\u5916\u4FA7\u5212\uFF09"],m_step:["\uC717\uBCC0\uC744 \uBC00\uBA74 \uC55E\uC73C\uB85C, \uB2F9\uAE30\uBA74 \uB4A4\uB85C","Tip the top edge away: in \xB7 toward you: back","\u4E0A\u6CBF\u524D\u503E=\u524D\u8FDB\uFF0C\u62C9\u8FD1=\u540E\u9000"],m_hand:["\uD654\uBA74 \uC67C\uCABD \uC808\uBC18 / \uC624\uB978\uCABD \uC808\uBC18","Left half / right half","\u5C4F\u5E55\u5DE6\u534A / \u53F3\u534A"],c_jab:["\uD074\uB9AD","Click","\u5355\u51FB"],c_hook:["\uB204\uB978 \uCC44 \uC606\uC73C\uB85C","Hold and flick sideways","\u6309\u4F4F\u5411\u4FA7\u9762\u7529"],c_up:["\uB204\uB978 \uCC44 \uC704\uB85C","Hold and flick up","\u6309\u4F4F\u5411\u4E0A\u7529"],c_guard:["\uB204\uB978 \uCC44 \uB2F9\uAE30\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4","Hold and pull \xB7 Space","\u6309\u4F4F\u4E0B\u62C9 \xB7 \u7A7A\u683C"],c_weave:["A / D","A / D","A / D"],c_step:["W / S","W / S","W / S"],c_hand:["\uC67C\uCABD \uBC84\uD2BC / \uC624\uB978\uCABD \uBC84\uD2BC","Left button / right button","\u5DE6\u952E / \u53F3\u952E"],h_note:["\uACF5\uACA9\uC774 \uB2FF\uAE30 \uC9C1\uC804\uC5D0 \uD53C\uD558\uBA74 \uC2DC\uAC04\uC774 \uB290\uB824\uC9C0\uACE0, \uADF8\uB54C \uB418\uBC1B\uC544\uCE5C \uC8FC\uBA39\uC774 \uAC00\uC7A5 \uC544\uD504\uB2E4. \uD718\uCCAD\uC774\uBA74 \uD654\uC0B4\uD45C \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5EC \uBC84\uD2F4\uB2E4.","Slip a blow at the last moment and time slows: that counter hurts most. When you teeter, lean the way the arrow points.","\u5728\u6700\u540E\u4E00\u523B\u95EA\u5F00\uFF0C\u65F6\u95F4\u4F1A\u53D8\u6162\uFF0C\u6B64\u65F6\u53CD\u51FB\u6700\u75DB\u3002\u811A\u4E0B\u6253\u6643\u65F6\uFF0C\u671D\u7BAD\u5934\u65B9\u5411\u503E\u8EAB\u7A33\u4F4F\u3002"],o_now:["\uC9C0\uAE08 \uC18D\uB3C4","Current speed","\u5F53\u524D\u5E27\u7387"],o_fps:["\uCD08\uB2F9 {n}\uC7A5","{n} frames/s","\u6BCF\u79D2 {n} \u5E27"],o_notilt:["\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uC13C\uC11C\uB97C \uC4F8 \uC218 \uC5C6\uC74C \u2014 \uBC14\uAE65\uCABD\uC73C\uB85C \uADF8\uC5B4\uC11C \uD53C\uD558\uAE30","No motion sensor here \u2014 swipe outward to weave","\u6B64\u5904\u65E0\u6CD5\u4F7F\u7528\u4F20\u611F\u5668\u2014\u2014\u5411\u5916\u4FA7\u5212\u52A8\u95EA\u907F"],o_q:["\uD654\uC9C8","Picture","\u753B\u8D28"],o_auto:["\uC790\uB3D9","Auto","\u81EA\u52A8"],o_q0:["\uCD5C\uACE0","Highest","\u6700\u9AD8"],o_q1:["\uB192\uC74C","High","\u9AD8"],o_q2:["\uBCF4\uD1B5","Medium","\u4E2D"],o_q3:["\uB0AE\uC74C","Low","\u4F4E"],o_q4:["\uCD5C\uC800","Lowest","\u6700\u4F4E"],o_tilt:["\uAE30\uC6B8\uC5EC\uC11C \uC6C0\uC9C1\uC774\uAE30","Tilt to move","\u503E\u659C\u79FB\u52A8"],o_sens:["\uAE30\uC6B8\uAE30 \uBBFC\uAC10\uB3C4","Tilt sensitivity","\u503E\u659C\u7075\u654F\u5EA6"],o_cen:["\uC9C0\uAE08 \uC790\uC138\uB97C \uAC00\uC6B4\uB370\uB85C","Set this angle as centre","\u4EE5\u5F53\u524D\u89D2\u5EA6\u4E3A\u4E2D\u5FC3"],o_gore:["\uD53C","Blood","\u8840"],o_shake:["\uD654\uBA74 \uD754\uB4E4\uB9BC","Screen shake","\u753B\u9762\u9707\u52A8"],o_vib:["\uC9C4\uB3D9","Vibration","\u632F\u52A8"],o_vol:["\uC18C\uB9AC","Sound","\u97F3\u6548"],o_mus:["\uC74C\uC545","Music","\u97F3\u4E50"],o_lang:["\uC5B8\uC5B4","Language","\u8BED\u8A00"],on:["\uCF2C","On","\u5F00"],off:["\uB054","Off","\u5173"],now:["\uC9C0\uAE08","now","\u5F53\u524D"],e1:["\uB2E4\uC12F\uC744 \uB5A8\uC5B4\uB728\uB838\uB2E4.","Five men went over.","\u6211\u6253\u843D\u4E86\u4E94\u4E2A\u4EBA\u3002"],e2:["\uC774\uC81C \uBB38\uC774 \uC5F4\uB9B4 \uC904 \uC54C\uC558\uB2E4.","I thought a door would open.","\u6211\u4EE5\u4E3A\u95E8\u4F1A\u6253\u5F00\u3002"],e3:["\uB300\uC2E0 \uB2E4\uC74C \uC0AC\uB78C\uC774 \uB04C\uB824\uC654\uB2E4.","Instead they dragged in the next one.","\u53EF\u4ED6\u4EEC\u62D6\u6765\u4E86\u4E0B\u4E00\u4E2A\u4EBA\u3002"],e4:["\uBBF8\uC548\uD558\uB2E4. \uB098\uB3C4 \uC9D1\uC5D0 \uAC00\uC57C \uD574.","I\u2019m sorry. I have to get home too.","\u5BF9\u4E0D\u8D77\u3002\u6211\u4E5F\u5F97\u56DE\u5BB6\u3002"],st_t:["\uAC78\uB9B0 \uC2DC\uAC04","Time","\u7528\u65F6"],st_d:["\uC2E4\uB824 \uAC04 \uD69F\uC218","Times carried off","\u88AB\u62AC\u8D70\u6B21\u6570"],st_s:["\uD53C\uD55C \uC8FC\uBA39","Blows slipped","\u95EA\u5F00\u7684\u62F3"],st_c:["\uCD5C\uACE0 \uC5F0\uD0C0","Best combo","\u6700\u9AD8\u8FDE\u51FB"],again:["\uB2E4\uC2DC \uB208\uC744 \uB72C\uB2E4","Open your eyes again","\u518D\u6B21\u7741\u5F00\u773C\u775B"],tiltAsk:["\uAE30\uC6B8\uAE30 \uC13C\uC11C\uB97C \uC4F0\uB824\uBA74 \uD5C8\uC6A9\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694. \uAC70\uC808\uD574\uB3C4 \uBC14\uAE65\uCABD\uC73C\uB85C \uADF8\uC5B4\uC11C \uD53C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Allow motion access to weave by tilting. Without it, swipe outward to weave.","\u8BF7\u5141\u8BB8\u4F7F\u7528\u52A8\u4F5C\u4F20\u611F\u5668\u6765\u503E\u659C\u95EA\u907F\u3002\u4E0D\u5141\u8BB8\u4E5F\u53EF\u4EE5\u5411\u5916\u4FA7\u5212\u52A8\u95EA\u907F\u3002"]},qh=0,Xh=n=>{qh=Math.max(0,["ko","en","zh"].indexOf(n)),document.documentElement.lang=["ko","en","zh-Hans"][qh]};var Rd=()=>{let n=(navigator.language||"ko").toLowerCase();return n.startsWith("ko")?"ko":n.startsWith("zh")?"zh":"en"},Pt=(n,t)=>{let e=Qx[n]?.[qh]??n;if(t)for(let i in t)e=e.replace(`{${i}}`,t[i]);return e},Ko={pow:1.15,take:.88,slow:1.35,wind:1.25,foot:1.3,sight:1.4};var t_=[-1,1],e_=["jab","hook","up","weave","back","guard","counter","foot"],Zo=class{constructor(t,e,i){this.G=t,this.F=e,this.done=i,this.mb=t.input.touch,this.tilt=t.input.tilt.has&&t.set.tilt,this.list=e_.filter(s=>s!=="back"||!this.mb||this.tilt),this.i=-1,this.wait=0,this.t=0,e.lesson=!0,e.still=!0,this.say("l_hi"),this.pause=2.6,this.G.ui.lesson(null)}get id(){return this.list[this.i]}say(t){this.G.ui.sub(Pt(t)),this.sayT=3.4}next(){if(this.i++,this.t=0,this.n=0,this.side={[-1]:0,1:0},this.miss=0,this.wait=1.3,this.F.op.q=[],this.i>=this.list.length)return this.end();let t=this.id,e={jab:2,hook:2,up:2,weave:2,back:1,guard:2,counter:1,foot:1}[t];this.need=e,this.say("l_"+t),this.F.still=t!=="counter",this.G.ui.lesson({i:this.i+1,of:this.list.length,id:t,name:Pt({jab:"h_jab",hook:"h_hook",up:"h_up",weave:"h_weave",back:"l_backn",guard:"h_guard",counter:"l_countern",foot:"l_footn"}[t]),how:Pt("i_"+(this.mb?(t==="weave"||t==="foot")&&this.tilt?"mt_":"m_":"c_")+t),n:0,need:e,mb:this.mb,tilt:this.tilt})}good(t=1){this.n+=t,this.G.ui.lessonN(this.n),this.G.au.play("click",{g:.9,rate:1.4}),this.n>=this.need&&(this.pause=1.15,this.G.ui.lessonOk(),this.say(["l_ok1","l_ok2","l_ok3"][this.i%3]))}event(t){let e=this.id;if(this.pause>0||!e)return;let i={jab:"jab",hook:"hook",up:"upper"};if(i[e]&&t.type==="hit"&&t.who==="op")t.kind===i[e]&&!this.side[t.hand]&&(this.side[t.hand]=1,this.good());else if(i[e]&&t.type==="miss"&&t.who==="me"&&t.kind===i[e]&&!this.side[t.hand])this.side[t.hand]=1,this.good();else if(t.type==="slip"){let s=this.F.me.back>.4;e==="weave"&&!s?this.good():e==="back"&&s?this.good():e==="counter"&&(this.F.slipT=1.5,this.G.cueT={k:"cueHit",c:"c",t:0,l:1.4}),this.wait=e==="counter"?2.2:1.1}else t.type==="hit"&&t.who==="me"?(e==="guard"&&t.blocked?this.good():(this.miss++,(this.miss===1||this.miss%3===0)&&this.say(e==="guard"?"l_noguard":"l_no")),this.wait=1.3):t.type==="hit"&&t.who==="op"&&e==="counter"&&t.counter?this.good():t.type==="steady"&&e==="foot"?this.good():t.type==="slipoff"&&e==="foot"&&(this.say("l_no"),this.wait=1.2)}frame(t){let e=this.F,i=e.op,s=e.me;if(this.sayT>0&&(this.sayT-=t)<=0&&this.G.ui.sub(""),s.hp=Math.min(100,Math.max(s.hp,45)+t*9),i.hp=Math.min(i.max,Math.max(i.hp,i.max*.55)+t*6),s.st=Math.min(100,s.st+t*12),this.id!=="foot"&&(s.bal=Math.max(s.bal,.6)),i.bal=Math.max(i.bal,.6),i.guardT=0,this.pause>0){(this.pause-=t)<=0&&this.next();return}let r=this.id;if(!r)return;if(this.t+=t,/^(jab|hook|up)$/.test(r)){i.guardT=0,i.guard=0,this.t>14&&this.n&&this.good(this.need);return}if(i.state!=="rest"||s.wob>0||(this.wait-=t)>0)return;let a=1.25+.25*Math.min(2,this.miss),o=t_[(this.k=(this.k||0)+1)%2];r==="weave"?e.order(this.k%3?"cross":"hook",o,a):r==="back"?e.order("hook",o,a):r==="guard"?e.order("cross",o,a):r==="counter"?e.order("cross",o,a*.95):r==="foot"&&(s.bal=.55,s.wob=3.2,s.wobS=o,s.fix=0,s.guard=!1,s.p=null,e.emit("wobble",{side:o})),this.wait=1.2}end(){let t=this.F,e=t.op,i=t.me;t.lesson=!1,t.still=!1,i.hp=100,i.st=100,i.bal=1,e.hp=Math.min(e.max,this.hp0??e.max),e.bal=1,e.daze=0,e.eye={L:0,R:0},e.seen={},t.combo=0,t.t=0,t.stats={thrown:0,landed:0,taken:0,slips:0,best:0},t.set("rest",2.4),this.G.ui.lesson(null),this.done()}skip(){this.G.ui.sub(""),this.i=this.list.length,this.end()}};var i_={i2:Int16Array,u2:Uint16Array,u1:Uint8Array,i1:Int8Array,u4:Uint32Array,i4:Int32Array,f4:Float32Array};async function Yh(n,t){let e=await Kh(n,t),i=e,s=new Uint8Array(e,0,2);s[0]===31&&s[1]===139&&(i=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let r=new DataView(i).getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),o={meta:a.meta};for(let[l,[h,c,d]]of Object.entries(a.a))o[l]=new i_[h](i,8+r+c,d);return o}async function Kh(n,t){for(let e=0;;e++)try{let i=await fetch(n);if(!i.ok)throw new Error(n+" "+i.status);if(!t||!i.body)return await i.arrayBuffer();let s=i.body.getReader(),r=[],a=0;for(;;){let{done:h,value:c}=await s.read();if(h)break;r.push(c),a+=c.length,t(c.length)}let o=new Uint8Array(a),l=0;for(let h of r)o.set(h,l),l+=h.length;return o.buffer}catch(i){if(e>=3)throw i;await new Promise(s=>setTimeout(s,400*2**e))}}var Pd=`
precision highp float; uniform mat4 uM, uVP; uniform float uMir; in vec3 position, normal; in vec2 uv; out vec3 vW, vN, vP; out vec2 vUv;
void main(){ vec3 p=position, n=normal; p.y*=uMir; n.y*=uMir; vP=p; vUv=uv; vW=(uM*vec4(p,1.)).xyz; vN=normalize(mat3(uM)*n); gl_Position=uVP*vec4(vW,1.); }`,n_=`
precision highp float; precision highp int; ${Mi}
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
  col*=smoothstep(.240,.105,vP.z); o=vec4(min(col,vec3(4.)),1.); }`,s_="precision highp float; out vec4 o; void main(){ o=vec4(1.); }";function Zh(n,t=1){let{p:e,n:i,uv:s,t:r}=n;if(t>1){let o=e.length/3,l=new Map,h=new Uint32Array(o),c=new Float32Array(3*o);for(let E=0;E<o;E++){let M=Math.round(e[3*E]*2e4)+","+Math.round(e[3*E+1]*2e4)+","+Math.round(e[3*E+2]*2e4);l.has(M)||l.set(M,E),h[E]=l.get(M)}for(let E=0;E<r.length;E+=3){let[M,_,b]=[r[E],r[E+1],r[E+2]],f=[0,1,2].map(S=>e[3*_+S]-e[3*M+S]),y=[0,1,2].map(S=>e[3*b+S]-e[3*M+S]),P=[f[1]*y[2]-f[2]*y[1],f[2]*y[0]-f[0]*y[2],f[0]*y[1]-f[1]*y[0]];for(let S of[M,_,b])for(let C=0;C<3;C++)c[3*h[S]+C]+=P[C]}for(let E=0;E<o;E++)if(h[E]===E){let M=Math.hypot(c[3*E],c[3*E+1],c[3*E+2])||1;for(let _=0;_<3;_++)c[3*E+_]/=M}let d=Array.from(e),u=Array.from(i,E=>E/32767),p=Array.from(s,E=>E/65535),v=[],x=new Map,m=(E,M)=>{let _=E<M?E*1e5+M:M*1e5+E;if(x.has(_))return x.get(_);let b=d.length/3,f=3*h[E],y=3*h[M],P=0,S=0,C=[0,1,2].map(L=>e[3*M+L]-e[3*E+L]);for(let L=0;L<3;L++)P+=C[L]*c[f+L],S-=C[L]*c[y+L];c[f]*c[y]+c[f+1]*c[y+1]+c[f+2]*c[y+2]<.55&&(P=S=0);for(let L=0;L<3;L++)d.push((e[3*E+L]+e[3*M+L])/2-(P*c[f+L]+S*c[y+L])/8);let D=[0,1,2].map(L=>i[3*E+L]+i[3*M+L]),I=Math.hypot(...D)||1;return u.push(...D.map(L=>L/I)),p.push((s[2*E]+s[2*M])/131070,(s[2*E+1]+s[2*M+1])/131070),x.set(_,b),b};for(let E=0;E<r.length;E+=3){let[M,_,b]=[r[E],r[E+1],r[E+2]],f=m(M,_),y=m(_,b),P=m(b,M);v.push(M,f,P,f,_,y,P,y,b,f,y,P)}let g=(E,M)=>Int16Array.from(E,_=>Math.round(_*M)),A={p:new Float32Array(d),n:g(u,32767),uv:Uint16Array.from(p,E=>Math.round(E*65535)),t:d.length/3>65535?new Uint32Array(v):new Uint16Array(v)};return Zh(A,t-1)}let a=new Ce;return a.setAttribute("position",new ee(e,3)),a.setAttribute("normal",new ee(i,3,!0)),a.setAttribute("uv",new ee(s,2,!0)),a.setIndex(new ee(r,1)),a}var $o=class{constructor(t,e,i,s){this.M=new zt,this.right=s,this.u={...i,uM:{value:this.M},uMir:{value:s?1:-1},tA:{value:e.a},tN:{value:e.n},tM:{value:e.m},uBloodH:{value:0},uWetF:{value:0},uSkin:{value:new B(.5,.49,.48)}};let r=s?Xi:Oe;this.mat=new Ke({glslVersion:ei,uniforms:this.u,vertexShader:Pd,fragmentShader:n_,side:r}),this.mDepth=new Ke({glslVersion:ei,uniforms:this.u,vertexShader:Pd,fragmentShader:s_,side:ke}),this.mesh=new de(t,this.mat),this.mesh.frustumCulled=!1,this.pos=new B,this.q=new Fe,this.s=new B(1,1,1)}set(t,e,i,s=0){let r=this._z??=new B,a=this._x??=new B,o=this._y??=new B;r.copy(e).normalize().negate(),a.copy(i).addScaledVector(r,-i.dot(r)).normalize(),s&&a.applyAxisAngle(r,s),o.crossVectors(r,a);let l=this._R??=new zt;l.makeBasis(a,o,r);let h=this.k??=new B(.022,-.012,-.04),c=this._k??=new B;c.set(h.x,h.y*(this.right?1:-1),h.z).applyMatrix4(l),this.M.copy(l).setPosition(t.x-c.x,t.y-c.y,t.z-c.z),this.pos.copy(t)}};var Te=B,Jo=class{constructor(t,e){this.r=new No({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=Wn,this.r.info.autoReset=!1,this.r.debug.checkShaderErrors=!!e.debug,this.gl=this.r.getContext(),this.gl.getExtension("EXT_color_buffer_float"),this.gl.getExtension("EXT_color_buffer_half_float"),this.gl.getExtension("OES_texture_float_linear"),this.scene=new hn,this.scene.matrixWorldAutoUpdate=!1,this.cam=new We(42,1,.02,40),this.scale=1,this.q=e,this.vp=new zt,this.U={uVP:{value:this.vp},uCam:{value:new Te},uPx:{value:.001},uTime:{value:0},uLite:{value:0},uFog:{value:1},uKeyPos:{value:new Te(0,1.25,.55)},uKeyDir:{value:new Te(0,-1,0)},uKeyCol:{value:new Te(1,.91,.79).multiplyScalar(15)},uKeyCone:{value:new Bt(.965,.9)},uRimPos:{value:[new Te(-1.05,.55,-1.15),new Te(1.15,.35,-1.05)]},uRimCol:{value:[new Te(.42,.62,1).multiplyScalar(1.9),new Te(1,.42,.2).multiplyScalar(.9)]},uAmb:{value:new Te(.01,.011,.014)},uAmbUp:{value:new Te(.022,.024,.03)},uFlashPos:{value:new Te(0,0,.6)},uFlashCol:{value:new Te},uShadow:{value:null},uShadowM:{value:new zt},uShadowK:{value:new re(1/1024,.008,10,.0022)}},this.sCam=new We(27,1,1,3.2),this.casters=[],this.shadowRT=null,this.setShadow(e.shadow||1024),this.post=new Jh(this),this.fx=this.post.u,this.arena()}setShadow(t){if(this.shadowN===t)return;this.shadowN=t,this.shadowRT?.dispose();let e=this.shadowRT=new Me(t,t,{depthBuffer:!0,minFilter:ue,magFilter:ue,format:ts});e.depthTexture=new Ni(t,t,di),e.depthTexture.minFilter=e.depthTexture.magFilter=ue,this.U.uShadow.value=e.depthTexture,this.U.uShadowK.value.x=1/t,this.U.uShadowK.value.z=t>=1536?16:t>=1024?10:7}mat(t,e,i={}){let{uniforms:s,...r}=i;return new Ke({glslVersion:ei,uniforms:{...this.U,...s},vertexShader:t,fragmentShader:e,...r})}arena(){let t="precision highp float; uniform mat4 uVP, modelMatrix; in vec3 position, normal; in vec2 uv; out vec3 vW, vN; out vec2 vUv; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vUv=uv; gl_Position=uVP*w; }",e=new Cs(.17,.17,15,40,220,!0);e.rotateX(Math.PI/2);let i=e.attributes.position;for(let x=0;x<i.count;x++){let m=i.getX(x),g=i.getY(x),A=i.getZ(x),E=Math.atan2(g,m),M=1+.05*Math.sin(A*2.1+E*2)+.03*Math.sin(A*5.3-E*3)+.018*Math.sin(E*11+A*.7);m*=M,g*=M,g>.105&&(g=.105+(g-.105)*.12),i.setXYZ(x,m,g,A)}e.computeVertexNormals(),this.log=new de(e,this.mat(t,`precision highp float; precision highp int; ${Mi} in vec3 vW, vN; in vec2 vUv; out vec4 o; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); float a=atan(vN.y,vN.x); vec2 q=vec2(vW.x*9.+a*1.2,vW.z*.55); float g=fbm(q*vec2(3.,1.))+.35*fbm(q*vec2(17.,2.2)); float cr=smoothstep(.50,.47,abs(fract(vW.x*7.+.35*fbm(vW.xz*vec2(2.,1.1)))-.5))*.0+smoothstep(.62,.70,fbm(vec2(vW.x*24.,vW.z*1.1))); vec3 A=mix(vec3(.050,.032,.020),vec3(.155,.105,.066),g)*(1.-.75*cr); float bl=smoothstep(.60,.72,fbm(vW.xz*vec2(9.,4.)+4.))*smoothstep(1.4,.0,abs(vW.z-.4)); A=mix(A,vec3(.040,.003,.003),bl*.8); float e=.02; float gx=fbm((q+vec2(e,0.))*vec2(17.,2.2))-fbm(q*vec2(17.,2.2)); N=normalize(N+vec3(gx*5.,0.,0.)); float wet=smoothstep(.42,.62,fbm(vW.xz*vec2(5.,1.7)+9.)); float r=mix(.62,.14,wet); vec3 col=vec3(0.),L; float at=keyAtt(vW,L); { vec3 H=normalize(L+V); float nl=max(dot(N,L),0.); col+=uKeyCol*at*nl*(A+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.)))); } for(int i=0;i<2;i++){ vec3 Lr; vec3 c=rimAt(i,vW,Lr); vec3 H=normalize(Lr+V); float nl=max(dot(N,Lr),0.); col+=c*(A*nl+vec3(3.14*ggx(max(dot(N,H),0.),r)*vis(nl,max(dot(N,V),.05),r)*fres(.03,max(dot(V,H),0.))*nl)); } col+=uAmbUp*A*2.; float d=abs(vW.z); col*=exp(-max(0.,d-1.2)*.55); o=vec4(col,1.); }`)),this.log.position.set(0,-1.62,0),this.log.frustumCulled=!1,this.scene.add(this.log);let s=new Cs(.05,1,3.1,48,1,!0);s.translate(0,-1.55,0),this.cone=new de(s,this.mat(t,`precision highp float; ${Mi} in vec3 vW, vN; in vec2 vUv; out vec4 o; void main(){ vec3 V=normalize(cameraPosition-vW); float f=pow(abs(dot(normalize(vN),V)),2.2); float n=.55+.85*vnoise(vW.xy*3.4+vec2(uTime*.07,-uTime*.12)+vW.z); float a=f*n*(vUv.y)*vUv.y*.10; o=vec4(uKeyCol*.05*a,1.); }`,{side:Oe,blending:jn,depthWrite:!1,transparent:!0})),this.cone.frustumCulled=!1,this.scene.add(this.cone);let r=420,a=new Float32Array(3*r),o=new Float32Array(r);for(let x=0;x<r;x++)a[3*x]=Math.random(),a[3*x+1]=Math.random(),a[3*x+2]=Math.random(),o[x]=Math.random();let l=new Ce;l.setAttribute("position",new ee(a,3)),l.setAttribute("aS",new ee(o,1)),this.dust=new As(l,this.mat("precision highp float; uniform mat4 uVP; uniform float uTime; uniform vec3 uKeyPos,uKeyDir,uCam; uniform vec2 uKeyCone; uniform float uPR; in vec3 position; in float aS; out float vA; void main(){ vec3 p=fract(position+vec3(sin(uTime*.05+aS*40.)*.04+uTime*.004,-uTime*(.004+.008*aS),uTime*.006*(aS-.3))); p=(p-.5)*vec3(2.2,2.2,2.6)+vec3(0.,-.1,.2); vec3 d=uKeyPos-p; float r=length(d); float c=dot(-d/r,uKeyDir); float z=length(p-uCam); vA=smoothstep(uKeyCone.y,uKeyCone.x,c)/(r*r)*.22*(.3+aS)*smoothstep(.12,.35,z); gl_Position=uVP*vec4(p,1.); gl_PointSize=clamp(uPR*(1.1+2.4*aS)/z,1.,9.*uPR); }","precision highp float; uniform vec3 uKeyCol; in float vA; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(uKeyCol*vA*.05*smoothstep(1.,.1,d),1.); }",{uniforms:{uPR:{value:1}},blending:jn,depthWrite:!1,transparent:!0})),this.dust.frustumCulled=!1,this.scene.add(this.dust);let h=46,c=new Float32Array(3*h),d=new Float32Array(h);for(let x=0;x<h;x++){let m=Math.random()<.5?-1:1,g=(.35+Math.random()*1)*m,A=6+Math.random()*7;c[3*x]=Math.sin(g)*A,c[3*x+1]=-.9+Math.random()*1.5+(A-6)*.12,c[3*x+2]=-Math.cos(g)*A,d[x]=Math.random()}let u=new Ce;u.setAttribute("position",new ee(c,3)),u.setAttribute("aS",new ee(d,1)),this.crowd=new As(u,this.mat("precision highp float; uniform mat4 uVP; uniform float uTime,uPR,uExc; in vec3 position; in float aS; out float vA; out float vS; void main(){ float t=uTime*(.12+.2*aS)+aS*50.; float puff=pow(max(sin(t),0.),18.); vA=(.10+puff*1.6+uExc*.35)*step(.0,aS); vS=aS; vec3 p=position+vec3(sin(uTime*.5+aS*30.)*.03,sin(uTime*(1.+2.*uExc)+aS*20.)*(.015+.05*uExc),0.); gl_Position=uVP*vec4(p,1.); gl_PointSize=uPR*(2.2+1.8*puff); }","precision highp float; in float vA,vS; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.27,.06)*vA*.9*smoothstep(1.,.0,d),1.); }",{uniforms:{uPR:{value:1},uExc:{value:0}},blending:jn,depthWrite:!1,transparent:!0})),this.crowd.frustumCulled=!1,this.scene.add(this.crowd);let p=this.ward=new Ii;p.visible=!1,this.scene.add(p);let v=this.mat(t,"precision highp float; uniform float uK; in vec2 vUv; out vec4 o; void main(){ vec2 q=abs(vUv-.5)*2.; float a=smoothstep(1.,.86,q.x)*smoothstep(1.,.7,q.y); o=vec4(vec3(.86,1.,.90)*7.*a*uK,1.); }",{uniforms:{uK:{value:1}},side:ke});this.tubes=[];for(let x=0;x<7;x++){let m=new de(new Wi(1.15,.13),v.clone());m.material.uniforms={...v.uniforms,uK:{value:1}},m.frustumCulled=!1,p.add(m),this.tubes.push(m)}this.ceil=new de(new Wi(5,26),this.mat(t,"precision highp float; uniform float uTime,uOff; in vec3 vW; out vec4 o; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } void main(){ float z=mod(vW.z+uOff,2.2)-1.1; float d=length(vec2(max(abs(vW.x)-.5,0.),z)); vec2 g=abs(fract(vec2(vW.x,vW.z+uOff)*1.65)-.5); float s=smoothstep(.485,.47,max(g.x,g.y)); vec3 c=vec3(.10,.115,.10)*(.10+.55*exp(-d*3.2))*(.55+.45*s); c*=.8+.2*h(floor(vec2(vW.x,vW.z+uOff)*1.65)); o=vec4(c*exp(-abs(vW.z)*.35),1.); }",{uniforms:{uOff:{value:0}},side:ke})),this.ceil.rotation.x=Math.PI/2,this.ceil.position.y=1.32,this.ceil.frustumCulled=!1,p.add(this.ceil),this.pen=new de(new Zn(.0065,16,12),this.mat(t,"precision highp float; uniform float uK; out vec4 o; void main(){ o=vec4(vec3(1.,.97,.86)*uK,1.); }",{uniforms:{uK:{value:40}}})),this.pen.visible=!1,this.pen.frustumCulled=!1,this.scene.add(this.pen),this.drops=new $h(this)}size(t,e,i){this.W=t,this.H=e,this.pr=i,this.r.setPixelRatio(1),this.r.setSize(t*i|0,e*i|0,!1),this.cam.aspect=t/e,this.apply()}apply(){let t=Math.max(16,this.W*this.pr*this.scale|0),e=Math.max(16,this.H*this.pr*this.scale|0);this.post.size(t,e,this.r.domElement.width,this.r.domElement.height,this.q),this.rw=t,this.rh=e}snap(t,e){let i=this.r,s=this.U;t.updateProjectionMatrix(),t.updateMatrixWorld(!0),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uCam.value.setFromMatrixPosition(t.matrixWorld),this.scene.traverse(r=>{r.matrixAutoUpdate&&r.updateMatrix(),r.matrixWorld.copy(r.matrix)}),i.setRenderTarget(e),i.setClearColor(0,1),i.clear(!0,!0,!1),i.render(this.scene,t)}arenaOn(t){for(let e of[this.log,this.cone,this.dust,this.crowd])e.visible=t}lampK(t){this.U.uKeyCol.value.set(1,.91,.79).multiplyScalar(15*t)}lamp(t,e=1){let i=Math.sin(t*.83)*.055*e+Math.sin(t*2.1)*.012*e,s=Math.cos(t*.61)*.035*e,r=this.U.uKeyPos.value;r.set(-.22+3*Math.sin(i),1.95,.98+3*Math.sin(s)),this.U.uKeyDir.value.set(.02-r.x*.85,-.1-r.y,.02-r.z*.8).normalize(),this.cone.position.copy(r),this.cone.quaternion.setFromUnitVectors(new Te(0,-1,0),this.U.uKeyDir.value)}render(t){let e=this.U,i=this.cam,s=this.r;if(s.info.reset(),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),this.vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),e.uCam.value.setFromMatrixPosition(i.matrixWorld),e.uPx.value=2*Math.tan(i.fov*Math.PI/360)/this.rh,this.dust.material.uniforms.uPR.value=this.crowd.material.uniforms.uPR.value=this.rh/540,this.scene.traverse(r=>{r.matrixAutoUpdate&&r.updateMatrix(),r.matrixWorld.copy(r.matrix)}),this.q.shadow&&this.casters.length){let r=this.sCam;r.position.copy(e.uKeyPos.value),r.up.set(0,0,-1),r.lookAt(0,-.02,.18),r.updateMatrixWorld(!0),r.updateProjectionMatrix(),e.uShadowM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=this.vp.clone();this.vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),s.setRenderTarget(this.shadowRT),s.clear(!0,!0,!1),this.sScene??=new hn;for(let l of this.casters)if(l.mesh.visible&&l.mesh.parent){let h=l.mesh.material;l.mesh.material=l.depth,s.render(l.mesh,r),l.mesh.material=h}this.vp.copy(o)}s.setRenderTarget(this.post.hdr),s.setClearColor(0,1),s.clear(!0,!0,!1),s.render(this.scene,i),this.post.run(t)}},$h=class{constructor(t){let e=this.N=t.q?.many||1500;this.i=0;let i=this.g=new $n;i.setAttribute("position",new be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.a=new cn(new Float32Array(4*e),4),this.b=new cn(new Float32Array(4*e),4),this.c=new cn(new Float32Array(4*e),4),i.setAttribute("iA",this.a),i.setAttribute("iB",this.b),i.setAttribute("iC",this.c),i.instanceCount=e,this.m=new de(i,t.mat("precision highp float; uniform mat4 uVP; uniform vec3 uCam; uniform float uClock,uStk; in vec3 position; in vec4 iA,iB,iC; out vec2 vQ; out vec4 vC; out vec3 vW, vD, vS; out float vL, vR; void main(){ float t=uClock-iA.w; vQ=position.xy; vR=iB.w; vC=iC; if(t<0.||t>iC.w){ gl_Position=vec4(2.,2.,2.,1.); return; } float dr=mix(1.6,.5,iC.y); vec3 v0=iB.xyz; float k=(1.-exp(-dr*t))/dr; vec3 p=iA.xyz+v0*k+vec3(0.,-4.6*t*t,0.); vec3 v=v0*exp(-dr*t)+vec3(0.,-9.2*t,0.); vec3 V=normalize(uCam-p); float sp=length(v); vec3 d=normalize(v-V*dot(v,V)+1e-5); vec3 s=normalize(cross(d,V)); vD=d; vS=s; float R=iB.w; float st=1.+min(sp*1.1*iC.z*uStk,9.); vL=st; vW=p+(d*position.y*st+s*position.x)*R; gl_Position=uVP*vec4(vW,1.); }",`precision highp float; ${Mi} in vec2 vQ; in vec4 vC; in vec3 vW, vD, vS; in float vL, vR; out vec4 o; void main(){ bool w=vC.x>.5; vec3 V=normalize(cameraPosition-vW); vec3 L; float at=keyAtt(vW,L); float sd=vC.y*61.; float y=vQ.y,x=vQ.x,wd,nz; vec3 n;
  if(w){ float r=length(vQ); if(r>1.) discard; nz=sqrt(1.-r*r); n=normalize(vec3(vQ,nz)); }
  else { // a torn strand: beads joined by thin necks, never a clean ellipse
    float lg=smoothstep(1.6,4.5,vL); float env=sqrt(max(0.,1.-y*y)); float be=.5+.5*sin(y*(3.+4.*fract(sd*1.7))+sd); wd=env*mix(1.,.16+.84*be*be*(.6+.4*vnoise(vec2(y*4.,sd))),lg); float mid=.35*lg*sin(y*2.3+sd*2.)*env; float r=abs(x-mid)/max(wd,1e-3); if(r>1.) discard; nz=sqrt(1.-r*r); n=normalize(vec3((x-mid)/max(wd,.05),y*.35,nz+.05)); }
  vec3 N=normalize(vS*n.x+vD*n.y+V*n.z), H=normalize(L+V); vec3 c; float a;
  if(w){ float ed=smoothstep(.55,.98,length(vQ)); c=uKeyCol*at*(vec3(1.3)*pow(max(dot(N,H),0.),190.)+vec3(.030,.032,.034)*ed*smoothstep(.1,.9,dot(N,-L)*.5+.5)); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); c+=q*(vec3(1.4)*pow(max(dot(N,normalize(Lr+V)),0.),70.)+vec3(.10)*ed*max(dot(N,Lr),0.)); } a=clamp(.03+.10*ed+dot(c,vec3(.25)),0.,1.); }
  else { float ed=1.-nz; a=mix(.86,1.,smoothstep(.05,.4,nz)); float tk=clamp(vR*700.,0.,1.)*nz; vec3 A=mix(vec3(.170,.0045,.0034),vec3(.030,.0009,.0009),smoothstep(.15,.95,tk)); float nl=dot(N,L); c=uKeyCol*at*(A*(.10+.75*max(nl,0.)+.55*pow(max(-nl,0.),1.5)*(1.-nz*.5))+vec3(1.,.95,.90)*1.5*pow(max(dot(N,H),0.),420.)); for(int i=0;i<2;i++){ vec3 Lr; vec3 q=rimAt(i,vW,Lr); float nr=max(dot(N,Lr),0.); c+=q*(vec3(.17,.0042,.0030)*(.10+1.3*nr*ed+.8*max(-dot(V,Lr),0.)*ed)+vec3(.8)*pow(max(dot(N,normalize(Lr+V)),0.),140.)); } }
  vec3 d=uFlashPos-vW; c+=uFlashCol/dot(d,d)*((w?vec3(.02):vec3(.09,.002,.0015))+vec3(.35*pow(n.z,60.))); o=vec4(c*(w?1.:a),a); }`,{uniforms:{uClock:{value:0},uStk:{value:1}},transparent:!0,depthWrite:!1,blending:En,blendSrc:Di,blendDst:dr})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.scene.add(this.m),this.t=0}add(t,e,i,s,r=.9,a=1,o=0){let l=this.i=(this.i+1)%this.N;this.a.array.set([t.x,t.y,t.z,this.t-o],4*l),this.b.array.set([e.x,e.y,e.z,i],4*l),this.c.array.set([s,Math.random(),a,r],4*l),this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}burst(t,e,i,s,r,a=.5,o=.0022,l=.9){let h=new Te,c=new Te;for(let d=0;d<i;d++)h.set((Math.random()-.5)*2,(Math.random()-.35)*2,(Math.random()-.5)*2).multiplyScalar(a).add(e).multiplyScalar(s*(.25+Math.random())),c.copy(t).add(new Te((Math.random()-.5)*.03,(Math.random()-.5)*.025,(Math.random()-.5)*.015)),this.add(c,h,o*(.35+Math.random()*Math.random()*1.9),r,l*(.6+.6*Math.random()))}clear(){this.a.array.fill(-99),this.c.array.fill(0),this.a.needsUpdate=this.c.needsUpdate=!0}spray(t,e,i,s,r,a={}){let o=new Te,l=new Te,h=e.clone().normalize(),c=new Te(0,1,0).cross(h).normalize(),d=h.clone().cross(c),u=Array.from({length:7},()=>[(Math.random()-.5)*2,(Math.random()-.5)*2]);for(let p=0;p<i;p++){let v=u[Math.random()*7|0],x=Math.random()<.34,m=a.spread??.42,g=(x?(Math.random()-.5)*2.3:v[0]+(Math.random()-.5)*.22)*m,A=(x?(Math.random()-.5)*2.3:v[1]+(Math.random()-.5)*.22)*m,E=(a.speed??3)*(.16+1.05*Math.random()**1.25),M=Math.random();o.copy(h).addScaledVector(c,g).addScaledVector(d,A).normalize().multiplyScalar(E),l.copy(t).add(new Te(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(a.src??.016));let _=(a.size??1)*(M<.72?26e-5+45e-5*Math.random():M<.95?7e-4+9e-4*Math.random():.0016+.0016*Math.random());this.add(l,o,_,s,4,M<.72?.5+Math.random():.9+1.6*Math.random(),r*(.55+.6*Math.random()))}}thread(t,e,i={}){let s=e.clone().normalize(),r=14+(Math.random()*20|0),a=(i.speed??2.4)*(.35+.75*Math.random()),o=a*(.1+.3*Math.random()),l=(i.size??1)*(22e-5+42e-5*Math.random()),h=new Te(0,1,0).cross(s).normalize(),c=s.clone().cross(h),d=i.spread??.4,u=(Math.random()-.5)*2*d,p=(Math.random()-.5)*2*d,v=(Math.random()-.5)*.1,x=(Math.random()-.5)*.1,m=Math.random()*6,g=new Te,A=t.clone().add(new Te(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(i.src??.012)),E=Math.random()*r|0;for(let M=0;M<r;M++){let _=M/(r-1);g.copy(s).addScaledVector(h,u+v*_+.012*Math.sin(_*7+m)).addScaledVector(c,p+x*_+.012*Math.cos(_*5+m)).normalize().multiplyScalar(a+o*_);let b=M===r-1||M===E;this.add(A,g,l*(b?1.5+1.2*Math.random():.55+.35*Math.sin(M*.9+m)+.15*Math.random()),0,4,b?.35:1.5,i.age??0)}}step(t){this.t+=t,this.m.material.uniforms.uClock.value=this.t}},r_="precision highp float; in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Jh=class{constructor(t){this.S=t,this.scene=new hn,this.cam=new An(-1,1,1,-1,0,1);let e=new Ce;e.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new de(e),this.q.frustumCulled=!1,this.scene.add(this.q);let i=(r,a)=>new Ke({glslVersion:ei,uniforms:a,vertexShader:r_,fragmentShader:r,depthTest:!1,depthWrite:!1});this.down=i("precision highp float; uniform sampler2D t; uniform vec2 px; uniform float th; in vec2 vUv; out vec4 o; vec3 s(vec2 d){ return min(texture(t,vUv+d*px).rgb,vec3(24.)); } void main(){ vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625; if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th*.6,th*2.4,l); } o=vec4(c,1.); }",{t:{value:null},px:{value:new Bt},th:{value:0}}),this.up=i("precision highp float; uniform sampler2D t,b; uniform vec2 px; in vec2 vUv; out vec4 o; void main(){ vec3 c=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=texture(t,vUv+px*1.6*vec2(cos(a),sin(a))).rgb; } o=vec4(c*.125*.75+texture(b,vUv).rgb,1.); }",{t:{value:null},b:{value:null},px:{value:new Bt}});let s=()=>new Bt;this.u={t:{value:null},b:{value:null},px:{value:s()},asp:{value:1},time:{value:0},expo:{value:1.5},bloom:{value:.55},vig:{value:1},grain:{value:.05},ab:{value:0},dbl:{value:0},blur:{value:0},dir:{value:s()},zoom:{value:0},lid:{value:0},hurt:{value:0},blood:{value:0},swL:{value:0},swR:{value:0},desat:{value:0},white:{value:0},black:{value:0},wet:{value:0},wob:{value:0},letter:{value:0},warm:{value:0},sharp:{value:.25},edge:{value:0},soft:{value:0},eyL:{value:0},eyR:{value:0},s1:{value:null},s2:{value:null}},this.fin=i(`precision highp float; uniform sampler2D t,b,s1,s2; uniform vec2 px,dir; uniform float soft,eyL,eyR; uniform float asp,time,expo,bloom,vig,grain,ab,dbl,blur,zoom,lid,hurt,blood,swL,swR,desat,white,black,wet,wob,letter,warm,sharp,edge; in vec2 vUv; out vec4 o;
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
  col+=(h(gl_FragCoord.xy+fract(time*7.)*100.)-.5)*grain*(1.2-l); col=mix(col,vec3(1.,.97,.93),white); col*=1.-black; if(letter>0.) col*=step(letter,vUv.y)*step(letter,1.-vUv.y); o=vec4(max(col,0.),1.); }`,this.u)}size(t,e,i,s,r){if(this.w===t&&this.h===e&&this.ms===r.msaa&&this.lt===r.lite&&this.bl===r.bloom)return;this.w=t,this.h=e,this.ms=r.msaa,this.lt=r.lite,this.bl=r.bloom,this.u.edge.value=r.msaa?0:1;for(let h of[this.hdr,...this.b||[],...this.c||[],...this.sf||[]])h?.dispose();let o={...r.lite&&this.S.gl.getExtension("EXT_color_buffer_float")?{type:mr,format:gr,internalFormat:"R11F_G11F_B10F"}:{type:Ze,format:Ne},depthBuffer:!1,minFilter:Re,magFilter:Re};this.hdr=new Me(t,e,{...o,depthBuffer:!0,samples:r.msaa||0}),this.b=[],this.c=[],this.sf=[2,4,8,16].map(h=>new Me(Math.max(4,t/h|0),Math.max(4,e/h|0),o));let l=r.bloom??4;for(let h=0;h<l;h++){let c=Math.max(4,t>>h+1),d=Math.max(4,e>>h+1);this.b.push(new Me(c,d,o)),h<l-1&&this.c.push(new Me(c,d,o))}}pass(t,e){this.q.material=t;let i=this.S.r;i.setRenderTarget(e),i.render(this.scene,this.cam)}run(){let t=this.hdr;this.b.forEach((i,s)=>{this.down.uniforms.t.value=t.texture,this.down.uniforms.px.value.set(1/t.width,1/t.height),this.down.uniforms.th.value=s?0:.55,this.down.uniformsNeedUpdate=!0,this.pass(this.down,i),t=i});for(let i=this.c.length-1;i>=0;i--)this.up.uniforms.t.value=t.texture,this.up.uniforms.b.value=this.b[i].texture,this.up.uniforms.px.value.set(1/t.width,1/t.height),this.up.uniformsNeedUpdate=!0,this.pass(this.up,this.c[i]),t=this.c[i];let e=this.u;if(e.soft.value>.004){let i=this.hdr;for(let s=0;s<4;s++){let r=this.sf[s];this.down.uniforms.t.value=i.texture,this.down.uniforms.px.value.set(1/i.width,1/i.height),this.down.uniforms.th.value=0,this.down.uniformsNeedUpdate=!0,this.pass(this.down,r),i=r}e.s1.value=this.sf[1].texture,e.s2.value=this.sf[3].texture}e.t.value=this.hdr.texture,e.b.value=t.texture,e.px.value.set(1/this.w,1/this.h),e.asp.value=this.w/this.h,this.pass(this.fin,null)}};var jo=class{constructor(t,e,i){this.el=t,this.on=e,this.opt=i,this.enabled=!1,this.h={[-1]:null,1:null},this.keys=new Set,this.tilt={has:!1,on:!1,l:0,b:0,z:null},this.sw={l:0,lt:0,b:0,bt:0},this.rot=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.pad=null,this.padB=[];let s=t;s.addEventListener("contextmenu",a=>a.preventDefault()),s.addEventListener("pointerdown",a=>{if(a.pointerType==="mouse"||(this.touch=!0,!this.enabled))return;a.preventDefault();let[o,l]=this.xy(a),h=o<this.w/2?-1:1;try{s.setPointerCapture(a.pointerId)}catch{}this.begin(h,o,l,a.pointerId,!0)}),s.addEventListener("pointermove",a=>{if(a.pointerType==="mouse")return;let[o,l]=this.xy(a);for(let h of[-1,1])this.h[h]?.id===a.pointerId&&this.drag(h,o,l)});let r=a=>{if(a.pointerType!=="mouse")for(let o of[-1,1])this.h[o]?.id===a.pointerId&&this.end(o,a.type==="pointercancel")};s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("mousedown",a=>{!this.enabled||this.touch&&a.sourceCapabilities?.firesTouchEvents||(a.preventDefault(),this.lock(),a.button===0||a.button===2?(this.mx=this.my=0,this.begin(a.button?1:-1,0,0,"m"+a.button,!1)):a.button===1&&this.on.guard(!0))}),addEventListener("mousemove",a=>{for(let o of[-1,1]){let l=this.h[o];l&&l.mouse&&(l.mx+=a.movementX,l.my+=a.movementY,this.drag(o,l.mx,l.my))}}),addEventListener("mouseup",a=>{let o=a.button===0?-1:a.button===2?1:0;o&&this.h[o]?.mouse&&this.end(o),a.button===1&&this.on.guard(this.guarding())}),addEventListener("keydown",a=>{if(a.repeat)return;let o=a.code;if(o==="Escape"||o==="KeyP")return this.on.pause();if(!this.enabled)return;/^(Key[ADWSQEZXCJKLUIO]|Arrow|Space|Shift)/.test(o)&&a.preventDefault(),this.keys.add(o);let l={KeyJ:[-1,"jab"],KeyK:[1,"jab"],KeyQ:[-1,"hook"],KeyE:[1,"hook"],KeyU:[-1,"hook"],KeyI:[1,"hook"],KeyZ:[-1,"upper"],KeyC:[1,"upper"],KeyL:[1,"upper"]}[o];l&&this.on.punch(...l),(o==="Space"||o.startsWith("Shift"))&&this.on.guard(!0)}),addEventListener("keyup",a=>{this.keys.delete(a.code),(a.code==="Space"||a.code.startsWith("Shift"))&&this.on.guard(this.guarding())}),addEventListener("blur",()=>this.clear()),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.enabled&&this.locked?(this.locked=!1,this.on.pause(!0)):this.locked=!!document.pointerLockElement})}async frame(){try{let t=await window.claude?.use?.("permissions");t?.state&&(this.permS=await t.state("motion"),this.perm=t)}catch{}}get w(){return this.rot?innerHeight:innerWidth}get hgt(){return this.rot?innerWidth:innerHeight}xy(t){return this.rot?[t.clientY,innerWidth-t.clientX]:[t.clientX,t.clientY]}lock(){if(!this.touch&&!document.pointerLockElement&&this.el.requestPointerLock)try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}clear(){this.keys.clear(),this.h[-1]=this.h[1]=null,this.sw.l=this.sw.b=0,this.on.guard(!1)}begin(t,e,i,s,r){let a=this.h[t]={id:s,x0:e,y0:i,mx:0,my:0,t:performance.now(),done:!1,guard:!1,mouse:!r},o=r?Math.min(this.w,this.hgt):0;a.th=r?Math.max(20,o*.055):26,a.timer=setTimeout(()=>{this.h[t]===a&&!a.done&&(a.done=!0,this.on.punch(t,"jab"),a.late=!0)},r?130:115),this.on.press?.(t,!0)}drag(t,e,i){let s=this.h[t];if(!s)return;let r=e-s.x0,a=i-s.y0,o=Math.abs(r),l=Math.abs(a);if(s.guard){a<s.th*.3&&(s.guard=!1,this.on.guard(this.guarding()));return}if(!(s.done&&!s.late)&&!(Math.max(o,l)<s.th)){if(clearTimeout(s.timer),l>o*.9&&a>0){s.done=!0,s.late=!1,s.guard=!0,this.on.guard(!0);return}s.late&&performance.now()-s.t>330||(s.done=!0,s.late=!1,l>o&&a<0?this.on.punch(t,"upper"):s.mouse||r*t<0?this.on.punch(t,"hook"):(this.sw.l=t,this.sw.lt=.42,this.sw.hold=t,this.on.slip?.(t)))}}end(t,e){let i=this.h[t];this.h[t]=null,i&&(clearTimeout(i.timer),this.on.press?.(t,!1),this.sw.hold===t&&(this.sw.hold=0,this.sw.lt=Math.min(this.sw.lt,.12)),i.guard?this.on.guard(this.guarding()):!i.done&&!e&&this.on.punch(t,"jab"))}guarding(){return this.keys.has("Space")||[...this.keys].some(t=>t.startsWith("Shift"))||!!this.h[-1]?.guard||!!this.h[1]?.guard||(this.padB[1]??!1)}async askTilt(){try{let t=window.DeviceOrientationEvent;return!t||this.perm&&(/unavailable|denied/.test(this.permS)||this.permS!=="granted"&&(await this.perm.request(["motion"]),this.permS=await this.perm.state("motion"),this.permS!=="granted"))||t.requestPermission&&await t.requestPermission()!=="granted"?!1:(this.tilt.on||(this.tilt.on=!0,addEventListener("deviceorientation",e=>this.orient(e))),!0)}catch{return!1}}orient(t){if(t.beta==null)return;let e=Math.PI/180,i=t.beta*e,s=t.gamma*e,r=Math.cos(i)*Math.sin(s),a=-Math.sin(i),o=-Math.cos(i)*Math.cos(s),l=this.rot?90:screen.orientation?.angle??window.orientation??0,h=r,c=a;l===90?(h=a*-1,c=r,this.rot||(h=-a,c=r)):l===270||l===-90?(h=a,c=-r):l===180&&(h=-r,c=-a);let d=Math.atan2(h,Math.hypot(c,o))/e,u=Math.atan2(-o,-c)/e,p=this.tilt;p.has=!0,p.raw=[d,u],p.z||(p.z=[d,u])}center(){this.tilt.raw&&(this.tilt.z=[...this.tilt.raw])}poll(t){let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),s=(e.has("KeyS")||e.has("ArrowDown")?1:0)-(e.has("KeyW")||e.has("ArrowUp")?.5:0),r=this.tilt;if(r.has&&this.opt.tilt&&r.raw){let l=this.opt.sens??1,h=r.raw[0]-r.z[0],c=r.raw[1]-r.z[1];h>180&&(h-=360),h<-180&&(h+=360),c>180&&(c-=360),c<-180&&(c+=360);let d=(v,x,m)=>Math.abs(v)<x?0:Math.sign(v)*Math.min(1,(Math.abs(v)-x)/(m-x)),u=d(h,3/l,11/l),p=-d(c,7/l,18/l);Math.abs(u)>Math.abs(i)&&(i=u),Math.abs(p)>Math.abs(s)&&(s=p>0?p:p*.5),Math.abs(h)<7&&(r.z[0]+=h*Math.min(1,t*.25)),Math.abs(c)<10&&(r.z[1]+=c*Math.min(1,t*.25))}let a=this.sw;a.lt>0&&(a.hold||(a.lt-=t),i=a.l),a.bt>0&&(a.bt-=t,s=1);let o=navigator.getGamepads?[...navigator.getGamepads()].find(l=>l&&l.connected):null;if(o&&this.enabled){let l=o.buttons.map(p=>p.pressed),h=this.padB,c=p=>l[p]&&!h[p],d=o.axes[0]||0,u=o.axes[1]||0;Math.abs(d)>.25&&(i=d),Math.abs(u)>.3&&(s=u>0?u:u*.5),c(4)&&this.on.punch(-1,l[3]?"upper":"jab"),c(5)&&this.on.punch(1,l[3]?"upper":"jab"),c(6)&&this.on.punch(-1,"hook"),c(7)&&this.on.punch(1,"hook"),c(2)&&this.on.punch(-1,"upper"),c(3)&&this.on.punch(1,"upper"),l[1]!==!!h[1]&&(this.padB=l,this.on.guard(this.guarding())),c(9)&&this.on.pause(),this.padB=l}return{lean:i,back:s}}};var Un=[{name:4,pr:2,msaa:4,shadow:2048,hair:1,tex:2048,mesh:"hi",bloom:5,sub:8,R:.085},{name:3,pr:1.75,msaa:4,shadow:1536,hair:.7,tex:2048,mesh:"hi",bloom:5,sub:8,R:.078},{name:2,pr:1.4,msaa:2,shadow:1024,hair:.42,tex:1024,mesh:"hi",bloom:4,sub:6,R:.068},{name:1,pr:1.1,msaa:0,shadow:768,hair:.24,tex:1024,mesh:"lo",bloom:3,sub:5,R:.058},{name:0,pr:.85,msaa:0,shadow:512,hair:.13,tex:1024,mesh:"lo",bloom:3,sub:4,R:.05}],Qo=[2.3,1.55,1,.42,.24],tl=class{constructor(t,e){this.apply=t,this.i=2,this.scale=1,this.fixed=e??null,this.s=[],this.good=0,this.wait=0,this.log=[]}guess(t){let e=t.getExtension("WEBGL_debug_renderer_info"),i=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));this.gpu=i;let s=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),r=navigator.deviceMemory||4,a=2;return/RTX|Radeon RX|Arc|M[1-9]( |$)|Apple M/i.test(i)?a=0:/GTX|Radeon Pro|Iris Xe|Adreno \(TM\) (7[3-9]|8)|Apple GPU|Immortalis|Xclipse/i.test(i)?a=s?2:1:/Intel|UHD|HD Graphics|Adreno \(TM\) [3-5]|Mali-[TG][3-6]|PowerVR|SwiftShader|llvmpipe|Basic Render/i.test(i)&&(a=/SwiftShader|llvmpipe|Basic Render|HD Graphics [2-5]/i.test(i)?4:3),r<=3&&(a=Math.max(a,3)),this.mob=s,this.i=this.fixed??a}settle(t){if(this.fixed!=null)return this.i;let e=t/Qo[this.i],i=this.mob?9.5:12,s=0;for(;s<4&&e*Qo[s]>i;)s++;return this.mob&&(s=Math.max(s,1)),this.i=s,s===4&&e*Qo[4]>i&&(this.scale=Math.max(.6,Math.sqrt(i/(e*Qo[4])))),this.measured=t,s}watch(t){this.gl=t,this.f=[],this.owe=[]}pre(){let t=this.gl,e=this.f;for(;e.length&&t.getSyncParameter(e[0],t.SYNC_STATUS)===t.SIGNALED;)t.deleteSync(e.shift()),this.done=(this.done||0)+1;this.owe.push(e.length),this.owe.length>45&&this.owe.shift()}post(){if(this.f.length<12){let t=this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);t&&this.f.push(t)}}get late(){return this.owe.length?this.owe.reduce((t,e)=>t+e)/this.owe.length:0}set(t){this.fixed=t,t!=null&&(this.i=t,this.scale=1),this.apply(Un[this.i],this.scale)}clock(t){if(t>250||document.hidden)return;let e=this.c??=[];if(e.push(t),e.length<40)return;let i=e.sort((s,r)=>s-r)[20];this.c=[],this.hz=Math.min(this.hz??99,i)}tick(t,e){if(t>250||document.hidden||(this.s.push(t),this.s.length<45))return;let i=this.s.sort((l,h)=>l-h),s=i[22],r=i[38];this.s=[],this.now=s,this.wait--,this.hz??=16.7,this.hz=Math.min(this.hz,s);let a=Math.max(17.2,this.hz*1.08);if(this.fixed!=null&&this.scale<=.7)return;let o=this.late;if(s>a*1.13||r>a*1.7||o>3.2)this.bad=(this.bad||0)+1,this.good=0,this.bad>=2&&this.wait<=0&&(this.bad=0,this.wait=2,this.tried===this.i&&this.fixed==null?(this.cap=this.i,this.tried=-1,this.i++,this.scale=1):this.scale>.72?this.scale=Math.max(.7,this.scale*(s>a*1.6?.78:.88)):this.fixed==null&&this.i<4&&!e?(this.cap=this.i,this.i++,this.scale=1,this.wait=3,this.fell=(this.fell||0)+1):this.scale>.5&&(this.scale=Math.max(.5,this.scale*.9)),this.log.push([this.i,+this.scale.toFixed(2),+s.toFixed(1)]),this.apply(Un[this.i],this.scale,!0));else{if(this.bad=0,s>=a*1.05||o>2.2||this.wait>0)return;if(this.good++,this.scale<1){this.good>=4+4*(this.fell||0)&&(this.good=0,this.scale=Math.min(1,this.scale*1.12),this.wait=1,this.apply(Un[this.i],this.scale,!0));return}let l=this.i-1;if(e||this.fixed!=null||l<(this.mob?1:0)||l<=(this.cap??-1)||this.good<3)return;this.i=l,this.good=0,this.wait=1,this.tried=l,this.log.push(["up",l]),this.apply(Un[l],1)}}};function el(n){return()=>(n=n*16807%2147483647,n/10737418235e-1-1)}var Ht=class{constructor(t,e=1){this.n=Math.ceil(t*32e3),this.d=new Float32Array(this.n),this.r=el(e*7919+13)}tone(t,e,i,s,r,a,o=0){let l=0;for(let h=Math.floor(t*32e3);h<this.n;h++){let c=h/32e3-t,d=i+(e-i)*Math.exp(-c*Math.abs(s));l+=2*Math.PI*d/32e3;let u=Math.exp(-c/r)*Math.min(1,c*900);if(u<1e-4&&c>.02)break;let p=Math.sin(l);this.d[h]+=a*u*(o?Math.tanh(p*o)/Math.tanh(o):p)}return this}noise(t,e,i,s,r,a,o,l=12,h=1){let c=0,d=0;for(let u=Math.floor(t*32e3);u<this.n;u++){let p=u/32e3-t,v=i+(e-i)*Math.exp(-p*Math.abs(l)),x=Math.min(1.2,2*Math.sin(Math.PI*Math.min(v,32e3/5)/32e3)),m=this.r();c+=x*d;let g=m-c-d/s;d+=x*g;let A=p<r?p/r:Math.exp(-(p-r)/a);if(A<1e-4&&p>r)break;this.d[u]+=o*A*(h===1?d:h===0?c:g)}return this}grains(t,e,i,s,r,a,o){for(let l=0;l<i;l++){let h=t+(this.r()*.5+.5)**1.6*e,c=s*Math.pow(r/s,this.r()*.5+.5);this.tone(h,c*1.25,c,60,a*(.4+Math.abs(this.r())),o*Math.abs(this.r()))}return this}flap(t,e,i,s,r){let a=0;for(let o=0;o<this.n;o++){let l=o/32e3-t;if(l<0)continue;a+=2*Math.PI*(i+(e-i)*Math.exp(-l*9))/32e3;let h=r*Math.exp(-l/s);this.d[o]*=1-h+h*2*Math.max(0,Math.cos(a))**1.6}return this}crush(t){for(let e=0;e<this.n;e++)this.d[e]=Math.tanh(this.d[e]*t)/Math.tanh(t);return this}fade(t){let e=Math.floor(t*32e3);for(let i=0;i<e;i++)this.d[this.n-1-i]*=i/e;return this}norm(t){let e=0;for(let i of this.d)e=Math.max(e,Math.abs(i));if(e)for(let i=0;i<this.n;i++)this.d[i]*=t/e;return this}loop(t){let e=Math.floor(t*32e3);for(let i=0;i<e;i++){let s=i/e,r=this.n-e+i;this.d[i]=this.d[i]*Math.sqrt(s)+this.d[r]*Math.sqrt(1-s)}return this.d=this.d.slice(0,this.n-e),this.n=this.d.length,this}},Id={jab:n=>new Ht(.34,10+n).tone(0,170+14*n,62,46,.055,.9,1.2).noise(0,900+160*n,420,1.1,.001,.022,.85,40).noise(.001,3400+500*n,2600,.8,8e-4,.012,.55).crush(1.7).fade(.05).norm(.8),hook:n=>new Ht(.55,20+n).tone(0,150+10*n,44,30,.1,1.1,1.6).noise(0,620,260,1,.001,.042,1,30).noise(.002,2500+300*n,1500,.8,.001,.024,.7).noise(.03,1700,900,1.2,.004,.03,.28).crush(2.1).fade(.08).norm(.92),upper:n=>new Ht(.7,30+n).tone(0,140,38,24,.14,1.2,1.8).noise(0,700,220,.9,.001,.05,1,26).noise(.004,3100,1900,1,.001,.016,.6).tone(.012,1250+90*n,1130,30,.01,.35).tone(.016,2100,1980,30,.007,.22).crush(2.2).fade(.1).norm(.95),smack:n=>{let t=new Ht(.16,200+n),e=1250+170*n;return t.noise(0,5200,3e3,.7,3e-4,.0016,.9,300,2).noise(2e-4,e*1.5,e,.95,5e-4,.0085,1.15,160),[[.0032,.62],[.0071+.0011*n,.42],[.0125+.0016*n,.24],[.019,.12]].forEach(([i,s])=>t.noise(i,e*1.25,e*.8,1.1,5e-4,.006,s,140)),t.tone(0,390+26*n,190,95,.013,.55).crush(1.9).fade(.04).norm(.8)},flesh:n=>new Ht(.42,210+n).tone(0,148+9*n,57,40,.062,1.1,1.5).noise(0,430,170,.8,8e-4,.05,1.25,26,0).noise(.001,820,380,1,.001,.03,.55,34).flap(.018,46-3*n,24,.1,.75).crush(1.7).fade(.08).norm(.88),jowl:n=>{let t=new Ht(.34,220+n),e=0,i=1,s=.023+.002*n;for(let r=0;r<7;r++)t.noise(e,900-60*r,430,1.3,.0012,.0075,i,60).noise(e+.001,2300,1500,1.2,8e-4,.0035,i*.35,60).tone(e,170,105,50,.01,i*.45),e+=s,s*=1.13,i*=.66;return t.fade(.05).norm(.46)},bone:n=>new Ht(.14,230+n).tone(0,640+50*n,585+45*n,60,.012,1).tone(0,1180+70*n,1120,60,.0075,.6).tone(4e-4,1910,1850,60,.0045,.4).noise(0,3e3,2e3,1,3e-4,.0025,.7,200).tone(0,210,130,60,.022,.6).crush(1.4).fade(.03).norm(.58),gristle:n=>{let t=new Ht(.26,240+n);for(let e=0;e<17;e++){let i=.001+.085*Math.abs(t.r())**1.7,s=700+2300*Math.abs(t.r());t.tone(i,s*1.1,s,90,.0022+.003*Math.abs(t.r()),.5+.5*Math.abs(t.r())).noise(i,s*1.3,s,2.2,3e-4,.003,.5,90)}return t.noise(0,520,260,1,.001,.03,.8,30).crush(1.6).fade(.05).norm(.55)},teeth:n=>{let t=new Ht(.1,250+n);return[[0,1],[.0058+.001*n,.55],[.0135,.22]].forEach(([e,i])=>t.tone(e,2500+160*n,2440+160*n,90,.0036,i).tone(e,3900,3820,90,.0022,i*.6).tone(e,1350,1300,90,.005,i*.5)),t.fade(.02).norm(.36)},squelch:n=>{let t=new Ht(.24,260+n);t.noise(.002,2100,480,2.4,.006,.034,1,24).noise(.03,1300,420,3,.008,.03,.7,20);let e=0,i=1;for(let s=0;s<t.n;s++)s%70===0&&(i=.25+.75*Math.abs(t.r())),e+=(i-e)*.05,t.d[s]*=e;return t.fade(.05).norm(.46)},spit:n=>{let t=new Ht(.95,270+n).noise(.004,5200,3400,.7,.008,.055,.55,16,2);for(let e=0;e<15;e++){let i=.22+.62*Math.abs(t.r()),s=.16+.5*Math.abs(t.r());t.noise(i,1900+1500*Math.abs(t.r()),1e3,1.6,5e-4,.0045,s,60).tone(i,420+300*Math.abs(t.r()),260,60,.006,s*.4)}return t.fade(.1).norm(.3)},skull:()=>new Ht(.7,280).tone(0,86,36,17,.17,1.3,1.7).noise(0,210,90,.8,.001,.09,1,14,0).tone(.002,330,240,30,.02,.35).flap(.03,34,18,.16,.5).crush(1.8).fade(.15).norm(.95),crack:()=>new Ht(.3,41).tone(0,1900,1500,50,.006,.8).tone(.011,2700,2300,50,.005,.7).tone(.026,1500,1200,50,.008,.6).noise(0,3800,2600,1.4,6e-4,.014,.8).crush(2).norm(.55),block:n=>new Ht(.3,50+n).tone(0,120,70,40,.045,.9,1).noise(0,420,240,.9,.002,.035,.9,30).noise(0,1300,800,.7,.002,.014,.25).crush(1.4).norm(.62),whoosh:n=>new Ht(.36,60+n).noise(0,420,1500+200*n,1.6,.1,.06,.9,-4).norm(.34).fade(.06),whooshBig:()=>new Ht(.6,66).noise(0,220,900,1.3,.2,.1,1,-2).noise(.06,700,1900,2,.14,.06,.35,-3).norm(.5).fade(.08),step:n=>new Ht(.4,70+n).tone(0,105+12*n,58,30,.06,.9,1).noise(0,520,260,1.2,.003,.05,.55,20).tone(.02,330+40*n,290,8,.05,.1).norm(.5),creak:n=>{let t=new Ht(.9,80+n),e=0;for(let i=0;i<t.n;i++){let s=i/32e3,r=62+26*Math.sin(s*5+n)+18*s;e+=r/32e3;let a=e%1;t.d[i]=Math.exp(-a*9)*Math.sin(2*Math.PI*(420+60*n)*a/r*1)*Math.sin(Math.PI*Math.min(1,s/.85))*(.5+.5*Math.sin(s*23))}return t.norm(.26).fade(.1)},heart:()=>new Ht(.8,90).tone(0,78,42,22,.07,1,1).tone(.22,66,38,22,.06,.7,1).norm(.75),ring:()=>{let n=new Ht(5,91);for(let t=0;t<n.n;t++){let e=t/32e3;n.d[t]=Math.exp(-e/1.6)*Math.min(1,e*30)*(.6*Math.sin(2*Math.PI*6120*e)+.3*Math.sin(2*Math.PI*6190*e)+.18*Math.sin(2*Math.PI*4075*e))}return n.norm(.16)},breathIn:()=>new Ht(.8,92).noise(0,900,1700,1.4,.42,.1,1,-1).norm(.15).fade(.1),breathOut:()=>new Ht(1,93).noise(0,1100,500,1.1,.12,.26,1,2).norm(.19).fade(.2),grunt:n=>{let t=new Ht(.34,95+n),e=0,i=[[540-40*n,.06],[1050+60*n,.05],[2400,.03]],s=i.map(()=>[0,0]);for(let r=0;r<t.n;r++){let a=r/32e3,o=(118-9*n)*(1+.18*Math.exp(-a*14)-.25*a);e+=o/32e3;let l=e%1,h=(l<.6?Math.sin(Math.PI*l/.6)**2:0)-.3+t.r()*.22,c=Math.min(1,a*60)*Math.exp(-a/.085),d=0;i.forEach(([u,p],v)=>{let x=2*Math.sin(Math.PI*u/32e3),m=s[v];m[0]+=x*m[1];let g=h-m[0]-m[1]*p*2.4;m[1]+=x*g,d+=m[1]*[1,.6,.25][v]}),t.d[r]=d*c}return t.crush(1.2).norm(.4)},gasp:()=>new Ht(1.3,99).noise(0,700,2300,1.5,.55,.1,1,-1.6).noise(.05,1800,3200,2,.5,.08,.4,-1).norm(.42).fade(.2),splash:()=>new Ht(1.9,100).noise(0,2600,700,.7,.012,.16,1,7).noise(.03,5200,2600,.8,.02,.28,.5,4,2).grains(.03,1.7,420,420,2600,.012,.32).noise(0,240,120,1,.01,.11,.9,9,0).crush(1.4).fade(.3).norm(.92),drip:n=>new Ht(.3,110+n).tone(0,900+260*n,1500+300*n,40,.03,1).norm(.22),blood:()=>new Ht(.35,114).grains(0,.26,46,380,1700,.008,.6).norm(.26),drag:()=>new Ht(3,115).noise(0,300,240,.8,.5,1.2,1,1,0).grains(.1,2.6,160,180,700,.02,.18).norm(.34).fade(.6),hatch:()=>new Ht(1.6,116).tone(0,92,48,14,.34,1.1,2).noise(0,500,160,.8,.002,.16,1,10).tone(.01,311,308,3,.5,.16).tone(.01,467,463,3,.36,.1).crush(1.8).norm(.95).fade(.3),click:()=>new Ht(.06,117).tone(0,1800,1200,60,.008,1).norm(.2),lamp:()=>new Ht(.7,118).noise(0,2200,1200,2,.001,.02,.8).tone(.01,100,100,1,.3,.5,3).tone(.01,1204,1200,1,.12,.06).norm(.6).fade(.2),boom:()=>new Ht(3.4,119).tone(0,74,30,5,1,1.2,1.6).noise(0,260,80,.8,.004,.5,.8,5,0).norm(.95).fade(.8),riser:()=>new Ht(2.6,120).noise(0,180,1700,2.2,2.3,.06,1,-1.05).tone(0,48,110,-.35,3,.25).norm(.5).fade(.05),hum:()=>{let n=new Ht(4.5,130);for(let t=0;t<n.n;t++){let e=t/32e3;n.d[t]=.35*Math.sin(2*Math.PI*60*e)+.22*Math.sin(2*Math.PI*120*e+.4)+.07*Math.sin(2*Math.PI*180*e)}return n.noise(0,160,160,.7,.01,99,.4,0,0).loop(.5).norm(.13)},room:()=>{let n=new Ht(9,131),t=[.8,.55,.35];return[[210,.8],[430,1.2],[90,.7]].forEach(([e,i],s)=>{let r=new Ht(9,132+s).noise(0,e,e,i,.01,999,1,0,0);for(let a=0;a<n.n;a++){let o=a/32e3;n.d[a]+=r.d[a]*t[s]*(.6+.4*Math.sin(o*(.5+s*.37)+s))}}),n.loop(1).norm(.22)},murmur:()=>{let n=new Ht(8,140);for(let t=0;t<14;t++){let e=el(900+t*37),i=0,s=0,r=0,a=500,o=500,l=0,h=0,c=88+60*Math.abs(e());for(let d=0;d<n.n;d++){d%3200===0&&(r=e()>-.25?.4+.6*Math.abs(e()):0,o=350+550*Math.abs(e())),s+=(r-s)*.0012,a+=(o-a)*8e-4,i+=c*(1+.08*Math.sin(d/32e3*5+t))/32e3;let u=i%1,p=(u<.5?Math.sin(Math.PI*u*2):0)-.3,v=2*Math.sin(Math.PI*a/32e3);l+=v*h,h+=v*(p-l-h*.22),n.d[d]+=h*s*.1}}return n.loop(1).norm(.24)},roar:()=>{let n=new Ht(2.6,150);for(let t=0;t<12;t++){let e=el(500+t*91),i=0,s=0,r=0,a=130+110*Math.abs(e()),o=.12*Math.abs(e());for(let l=0;l<n.n;l++){let h=l/32e3-o;if(h<0)continue;let c=Math.min(1,h*6)*Math.exp(-Math.max(0,h-.5)/.55);i+=a*(1+.25*Math.min(1,h*4))/32e3;let d=i%1,u=(d<.5?Math.sin(Math.PI*d*2):0)-.3+e()*.35,p=2*Math.sin(Math.PI*(620+40*t)/32e3);s+=p*r,r+=p*(u-s-r*.3),n.d[l]+=r*c*.1}}return n.norm(.42).fade(.4)},drone:()=>{let n=new Ht(17,160),t=[36.7,55,73.4,77.8];for(let e=0;e<n.n;e++){let i=e/32e3,s=0;t.forEach((r,a)=>{let o=.5+.5*Math.sin(2*Math.PI*i/16*(a+1)+a*1.7),l=2*Math.PI*Math.round(r*16)/16*i;s+=o*(.6*Math.sin(l)+.25*Math.sin(2*l+Math.sin(i*.7))+.12*Math.sin(3*l))*[1,.6,.34,.16][a]}),n.d[e]=s}return n.loop(1).crush(1.2).norm(.42)},pulse:()=>{let n=new Ht(16,170),t=60/90;for(let e=0;e<24;e++){let i=e*t;n.tone(i,96,46,26,.12,e%4===0?1:.55,1.6),e%2&&n.noise(i,380,190,1.4,.003,.05,.32,14),n.noise(i+t/2,5200,4200,1.2,.001,.018,.07),e%8===6&&n.tone(i,146.8,138.6,1,.5,.14,2),e%8===7&&n.tone(i,138.6,130.8,1,.4,.12,2)}return n.norm(.62)}},Ld={jab:3,hook:3,upper:2,block:2,whoosh:3,step:3,creak:2,grunt:3,drip:3,smack:5,flesh:4,jowl:3,bone:3,gristle:3,teeth:3,squelch:3,spit:2},il=class{constructor(){this.B={},this.vol=1,this.mus=1,this.loops={},this.last={}}async init(){if(this.c)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});this.out=e.createGain(),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.Q.value=.4;let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=5,i.attack.value=.002,i.release.value=.16,this.lp.connect(i),i.connect(this.out),this.out.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.lp),this.music=e.createGain(),this.music.connect(this.lp);let s=Math.floor(e.sampleRate*1.9),r=e.createBuffer(2,s,e.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o),h=el(77+o),c=0;for(let d=0;d<s;d++){let u=d/s;c+=(h()-c)*(.55-.4*u),l[d]=c*Math.pow(1-u,3.2)*(d<900?d/900:1)}}this.rev=e.createConvolver(),this.rev.buffer=r;let a=e.createGain();a.gain.value=.55,this.rev.connect(a),a.connect(this.lp),this.level()}level(){this.c&&(this.fx.gain.value=this.vol,this.music.gain.value=this.mus,this.out.gain.value=1)}async build(t){let e=Object.keys(Id).flatMap(s=>Array.from({length:Ld[s]||1},(r,a)=>[s,a])),i=performance.now();this.raw={};for(let[s,[r,a]]of e.entries())(this.raw[r]??=[]).push(Id[r](a).d),performance.now()-i>14&&(t?.(s/e.length),await new Promise(o=>setTimeout(o,0)),i=performance.now());t?.(1)}buf(t,e){let i=t+e;if(!this.B[i]){let s=this.raw?.[t]?.[e];if(!s)return null;let r=this.c.createBuffer(1,s.length,32e3);r.copyToChannel(s,0),this.B[i]=r}return this.B[i]}play(t,{g:e=1,pan:i=0,rate:s=1,wet:r=.16,delay:a=0}={}){let o=this.c;if(!o||o.state!=="running")return;let l=Ld[t]||1,h=Math.floor(Math.random()*l);l>1&&h===this.last[t]&&(h=(h+1)%l),this.last[t]=h;let c=this.buf(t,h);if(!c)return;let d=o.createBufferSource();d.buffer=c,d.playbackRate.value=s;let u=o.createGain();u.gain.value=e,d.connect(u);let p=u;if(i&&o.createStereoPanner){let v=o.createStereoPanner();v.pan.value=i,u.connect(v),p=v}if(p.connect(this.fx),r){let v=o.createGain();v.gain.value=r*this.vol,p.connect(v),v.connect(this.rev)}return d.start(o.currentTime+a),d}hit(t,e,i,{pan:s=0,hurt:r=0,me:a=!1,slow:o=1,g:l=.72,wet:h=.14}={}){let c=e.replace(/[LR]$/,""),d=t==="jab",u=()=>.95+Math.random()*.11,p=d?.62:1,v=h+.12*i,x=(A,E,M=0,_=v)=>({g:l*A,rate:E*u()*o,delay:M/o,pan:s,wet:_}),m={cheek:1.12,lip:.92,jaw:.74,eye:.66,nose:.58}[c]??.8;this.play("smack",x(m*(.52+.55*i)*(a?.8:1),d?1.16:t==="hook"?.94:.86)),this.play("flesh",x((.42+.72*i)*p,d?1.26:t==="hook"?1.02:.88,8e-4)),d||this.play(t==="smash"?"upper":t==="cross"?"hook":t,x(.34+.34*i,1.04-.16*i)),c==="eye"?this.play("bone",x(.45+.55*i,1)):c==="cheek"&&i>.5?this.play("bone",x(.4*i,.86)):c==="nose"&&this.play("gristle",x(.3+.75*i,1.02-.1*i,.002)),(c==="jaw"||c==="lip"||t==="upper")&&i>.3&&this.play("teeth",x(.45+.65*i,1,.009,.05)),(c==="cheek"||c==="jaw")&&i>.32&&this.play("jowl",x(.3+.75*i,1.08-.18*i,.026));let g=Math.min(1,r*1.3);g>.15&&this.play("squelch",x((.25+.75*g)*(.45+.55*i),1.05,.004)),i>.45&&this.play("spit",x((.3+.6*g)*i,1,.012)),a&&this.play("skull",{g:l*(.45+.75*i),rate:.94+Math.random()*.1,wet:0})}loop(t,e,i,s=.6){let r=this.c;if(!r)return;let a=this.loops[t];if(!a){if(!e)return;let o=this.buf(t,0);if(!o)return;let l=r.createBufferSource();l.buffer=o,l.loop=!0;let h=r.createGain();h.gain.value=0,l.connect(h),h.connect(i?this.music:this.fx),l.start(),a=this.loops[t]={a:h}}a.g!==e&&(a.g=e,a.a.gain.setTargetAtTime(e,r.currentTime,s))}muffle(t,e=.08){this.c&&this.lp.frequency.setTargetAtTime(18e3*Math.pow(.018,t),this.c.currentTime,e)}wake(){this.c&&this.c.state!=="running"&&this.c.resume().catch(()=>{})}sleep(){this.c?.suspend().catch(()=>{})}};var Nd=n=>Y(...n.eyeC[0]),nl=class{constructor(t){this.G=t,this.rt=new Me(384,384,{samples:4,type:Ze,format:Ne,depthBuffer:!0,minFilter:Re,magFilter:Re}),this.rcam=new We(52,1,.02,20);for(let e of t.head.eyes)e.material.uniforms.tRefl.value=this.rt.texture}clean(){let t=this.G.S.fx;for(let e of["ab","dbl","blur","zoom","lid","hurt","blood","swL","swR","desat","white","black","wet","wob","letter","warm","soft","eyL","eyR"])t[e].value=0;t.vig.value=1,t.expo.value=1.5,t.bloom.value=.55,this.G.S.U.uFlashCol.value.set(0,0,0),this.G.view.cam.shake=0,this.G.S.pen.visible=!1}refl(t){for(let e of this.G.head.eyes)e.material.uniforms.uReflK.value=t}async say(t,e,i){let s=this.G;s.ui.sub(Pt(t,i)),await s.run(e,(r,a,o)=>this.idle?.(r,a,o)),s.ui.sub("")}async black(t){let e=this.G;await e.run(t,()=>{e.S.fx.black.value=1})}async opening(){let t=this.G,{S:e,view:i,head:s,au:r,ui:a}=t,o=e.fx;this.clean(),o.black.value=1,e.arenaOn(!0),await t.setFace("me"),i.use("me"),i.clearMe(),i.still(),i.hideFists(),t.tis.jaw(0,0),r.loop("hum",.12),r.loop("room",.4),r.loop("murmur",0),r.loop("drone",0,1),r.loop("pulse",0,1),s.u.uSweat.value=.16,a.sub("");for(let[_,b]of["p1","p2","p3"].entries()){let f=a.big(Pt(b),!0);_===1&&r.play("step",{g:.8,wet:.6}),_===2&&r.play("step",{g:1,wet:.6,delay:.5}),await t.run([1.9,1.7,2.2][_],(y,P)=>{o.black.value=1,f&&(f.style.opacity=st(0,.12,P)*(1-st(.86,1,P)))})}a.big(""),r.play("hatch",{g:1,wet:.5}),await this.black(.55),r.play("lamp",{g:.9});let l=Nd(s);i.placeHead(0,i.pose),s.lidL=s.lidR=1,e.lampK(1);let h=l.clone(),c=i.hisF[1],d=0;this.refl(0),await t.run(6.4,(_,b,f)=>{o.black.value=1-st(0,.5,_),d-=f,d<0&&(d=Gt(1.05,.62,b),r.play("heart",{g:.5+.5*b,wet:0}));let y=_<1?1-.55*st(.35,.6,_)+.5*st(.62,.85,_):1-st(1,1.5,_)+.85*Math.max(0,1-Math.abs(_-2.25)/.12),P={lid:Jt(y),wide:.8*st(2.6,3.6,_),fear:.7*st(2.4,3.4,_),pupil:Gt(.0036,.0018,st(1.1,2.2,_))+.0012*st(3.4,5.6,_),k:5};s.w.wide=P.wide,this.blink0();let S=st(2.2,6.2,_),C=1/Gt(1/2.2,1/.33,S**1.4);c.set(Y(Gt(.22,.012,S),Gt(-.14,.004,S),C).add(l),Y(-.12,.02,-1),Y(-.5,1,0)),c.mesh.visible=!0,s.group.visible=!1,this.rcam.position.copy(l),this.rcam.lookAt(l.x,l.y,l.z+1),e.snap(this.rcam,this.rt),s.group.visible=!0,c.mesh.visible=!1,this.refl(.55*st(1.6,3,_));let D=Gt(.27,.075,st(.2,5.2,_)),I=Gt(26,9,st(.4,5,_))*Gt(1,.035,Dn(st(5,6.4,_))),L=l.clone().add(Y(Gt(.05,0,st(0,4.6,_)),Gt(.012,0,b),D));i.shotCam(L,Y(Gt(l.x-.02,l.x,st(.4,3,_)),l.y,l.z),I,.03*Math.sin(_)),e.cam.fov=I,o.vig.value=.8,o.black.value=Math.max(o.black.value,st(6,6.35,_)),i.puppet(f,{},P,[0+.1*Math.sin(_*1.3)*(1-st(3,4,_)),0])}),this.refl(0),s.group.visible=!1,r.play("riser",{g:.8,wet:.3}),r.muffle(.55,.2);let u=!1;await t.run(3.7,(_,b,f)=>{let y=_<3.25?.72*(_/3.25)**1.25:.72+.28*Dn((_-3.25)/.45);_>3.2&&!u&&(u=!0,r.play("whooshBig",{g:1.2,wet:.1}),r.muffle(0,.05)),d-=f,d<0&&(d=.8,r.play("heart",{g:1,wet:0}));let P=Y(0,.012,.7),S=Y(Gt(.34,.012,y**.8),Gt(-.2,.002,y),0),C=1/Gt(1/1.75,1/.135,_<3.25?.46*(_/3.25)**1.5:.46+.54*Dn((_-3.25)/.45));S.z=.7-C,S.x=Gt(.2,.01,Jt(1-(C-.13)/1.6)**1.6),S.y=Gt(-.12,.004,Jt(1-(C-.13)/1.6)**1.6),t.tilt(f),e.U.uFlashPos.value.set(-.1,.16,.62),e.U.uFlashCol.value.set(1,.93,.84).multiplyScalar(.035*st(.3,2.4,_)),c.set(S,Y(.16-.1*y,.3-.1*y,1),Y(-.45+.3*y,1,0)),c.mesh.visible=!0,i.shotCam(P.add(Y(.004*Math.sin(_*9),.004*Math.sin(_*7.3),0)),Y(S.x*.35,S.y*.3,0),Gt(44,34,b)),o.black.value=1-st(0,.7,_),o.zoom.value=.02+.14*Dn(Jt((_-2.4)/1.3)),o.wob.value=.25,o.vig.value=1.1}),e.U.uFlashCol.value.set(0,0,0),s.group.visible=!0,c.mesh.visible=!1,o.white.value=1,r.hit("hook","cheekL",1,{me:!0,slow:.74,hurt:.5,wet:.3,g:.9}),t.vib([60,30,90]),i.still(),i.filmFist=i.hisF[1],i.rot.k=80;let p=Y(...s.Z.cheekL);i.hit(0,1,"hook","cheekL",1,!1),i.con.T=.058;let v=0,x=0;await t.run(3,(_,b,f)=>{let y=_<1.9?.055+.05*st(1.2,1.9,_):Gt(.1,.5,st(1.9,3,_)),P=f*y;if(t.world(P),o.white.value=Math.max(0,1-_*7),o.zoom.value=0,o.wob.value=0,!v&&_>.35){v=1;let C=p.clone().applyMatrix4(s.head);e.drops.burst(C,Y(-.7,.3,.5),46,1.7,1,.5,.0011,1.6),e.drops.burst(Y(-.01,-.06,.12).applyMatrix4(s.head),Y(-1,.25,.55),t.set.gore?46:0,1.7,0,.42,.0012,1.6),i.wound("cheekL",.8,"hook",1,10,0)}i.puppet(P,{},{pain:.55,slack:.5,lid:.35+.4*st(0,.5,b),k:60},[-.3,.1]);let S=Gt(.62,.34,st(0,3,_));i.shotCam(Y(Math.sin(S)*.4,-.02+.01*b,Math.cos(S)*.4),Y(-.012-.03*b,-.028,.035),Gt(32,27,b),-.06*b),i.cam.shake=Math.max(0,.5-_)*.9,this.quake(f),r.muffle(.6*(1-st(1.6,3,_)),.1)}),i.hideFists(),i.filmFist=null,i.rot.k=105,r.play("ring",{g:.9,wet:0});let m=0,g=Pt("wake1"),A=Pt("wake2"),E=null,M=0;await t.run(5,(_,b,f)=>{let y=f*Gt(.45,1,st(0,1.2,_));t.world(y);let P=1-st(3.9,5,_)*.3,S={slack:1,jaw:.35+.12*Math.sin(_*2.2),lid:.24+.13*Math.sin(_*2.9)+.06*Math.sin(_*7.1),pupil:.0036,k:7};if(i.puppet(y,{x:.03*Math.sin(_*1.9),y:-.012+.01*Math.sin(_*2.7),z:.012*Math.sin(_*1.3),yaw:-.16*Math.cos(_*1.15)*P,pitch:.1+.1*Math.sin(_*1.7+1),roll:.24*Math.sin(_*1.45+.5)*P},S,[.2*Math.sin(_*1.1),.3+.06*Math.sin(_*2.1)]),M-=y,M<0){M=.11;let D=Y(.004,-.07,.108).applyMatrix4(s.head);e.drops.add(D,Y(0,-.05,.05),.0011,1,1.1,2.4),t.set.gore&&Math.random()<.5&&e.drops.add(D,Y(.02,-.05,.06),.0013,0,1.1,2)}let C=1-st(0,4.6,_);if(i.shotCam(Y(.03+.05*Math.sin(_*.8),-.01,Gt(.5,.43,b)),Y(0,-.012,.02),34,.16*Math.sin(_*2.3)*C),i.cam.shake=Math.max(i.cam.shake,.16*C+(_<.3?.5:0)),this.quake(f),o.soft.value=Jt(.62-.5*st(.3,2.2,_)+.28*Math.sin(_*2.3)*st(.5,1.5,_))*(1-st(3.6,4.6,_)*.4),o.dbl.value=.4*(.5+.5*Math.sin(_*2.1-.4))*(1-st(3.6,4.6,_))+.06,o.wob.value=.8*C,o.ab.value=.02*C,o.desat.value=.25,!m&&_>1.15&&(m=1,E=a.big(g),E&&(E.style.opacity=0),r.play("heart",{g:1.2,wet:0})),m===1&&_>2.55&&(m=2,E=a.big(A),r.play("boom",{g:.55,wet:.1}),i.cam.shake=1,t.vib(60)),E){let D=m===1?(_-1.15)/1.3:(_-2.55)/1.7;E.style.opacity=m===1?.75*st(0,.3,D)*(1-st(.75,1,D)):1-st(.62,1,D);let I=m===1?4:13*Math.max(0,1-D*2.2);E.style.transform=`translate(${(Math.random()-.5)*I}px,${(Math.random()-.5)*I}px) scale(${m===1?.62+.03*D:1.28-.16*Ed(Jt(D*3))})`}o.lid.value=st(4.55,4.95,_)}),a.big(""),i.still(),o.black.value=1}blink0(){this.G.view.blinkT=1,this.G.view.blink=0}quake(t){this.G.view.shake(t,this.G.S.cam.quaternion)}async meet(t,e){let i=this.G,{S:s,view:r,au:a,ui:o,head:l}=i,h=s.fx,c=i.foe;if(this.clean(),h.black.value=1,o.sub(""),s.arenaOn(!0),await i.setFace(c.id),r.use("foe"),r.reset(c),r.still(),r.placeHead(0,r.pose),i.mark(c),a.loop("hum",.1),a.loop("room",.5),a.loop("murmur",.2),a.loop("drone",.34,1),a.loop("pulse",0,1),!e){let v=o.big(Pt("n"+t));v&&(v.style.opacity=0),await i.run(1.7,(x,m)=>{h.black.value=1,v&&(v.style.opacity=st(0,.25,m)*(1-st(.8,1,m)))}),o.big("")}s.lampK(0),a.play("lamp",{g:1,wet:.5});let d=i.newFight();d.hold=9;let u=0,p=0;return await i.run(e?6:4.6,(v,x,m)=>{i.world(m),i.tilt(m);let g=e?1.5:.3;s.lampK(v<.1?v*8:v<.22?.15:v<.3?.8:v<.42?.3:st(.42,.6,v)),h.black.value=e?0:1-st(0,.1,v),h.lid.value=e?Jt(1-.55*st(.1,.5,v)+.4*st(.55,.8,v)-.95*st(.9,1.5,v)):0;let A=e?1-st(.9,3.4,v):0,E=1-st(g+.2,g+1.6,v);!p&&v>g*.7&&(p=1,a.play("creak",{g:1,wet:.5})),d.step(m*.001),d.ev.length=0,r.frame(m,m,d),s.cam.quaternion.multiply(new Fe().setFromEuler(new qe(-.98*E,0,.1*E*Math.sin(v*2)))),h.dbl.value=A*.9,h.wob.value=A*.8,h.soft.value=A*(.85+.15*Math.sin(v*4));for(let M=0;M<2;M++)r.myF[M].mesh.visible=v>g+1;!u&&v>g+1.75&&(u=1,o.sub(Pt(c.id))),u&&(l.w.jaw=Math.max(l.w.jaw,.28*Math.abs(Math.sin(v*11))*(1-st(g+2.6,g+3,v))))}),o.sub(""),s.lampK(1),h.lid.value=0,h.black.value=0,h.soft.value=0,d}async win(t,e){let i=this.G,{S:s,view:r,au:a,ui:o,head:l}=i,h=s.fx,c=i.save.foe,d=s.cam.position.clone(),u=e.hand||1,p=e.kind==="upper"?.95*u:.75*u;o.tog("hud",0),a.loop("pulse",0,1),a.muffle(.4,.05);let v=0,x=0;r.con&&(r.con.T*=.9);let m=r.myF[u>0?1:0];r.filmFist=m;let g={...r.pose},A=-u;if(await i.run(5.4,(E,M,_)=>{let b=E<1.7?.07:Gt(.12,.72,st(1.7,2.8,E)),f=_*b;i.world(f),x+=f;let y=st(0,1.1,E),P=Gt(0,p,y),S=Gt(.7,.42,y);r.myF[u>0?0:1].mesh.visible=!1;for(let O of r.hisF)O.mesh.visible=!1;let C=Math.max(0,x-.26);!v&&C>.02&&(v=1,a.play("creak",{g:1,wet:.5}),a.play("roar",{g:1,wet:.4}),s.crowd.material.uniforms.uExc.value=1.6);let D={slack:st(.02,.2,x),pain:1-st(.1,.3,x),lid:.55+.3*st(.1,.4,x),jaw:.3,k:24};r.puppet(f,{x:g.x+A*(.1*C+.3*C*C),y:g.y-1.9*C*C,z:g.z-.08*C,yaw:g.yaw,pitch:g.pitch+.5*C,roll:g.roll-A*1.1*C-A*1.2*C*C},D,[0,.35]),v&&r.bodyRoll?.();let I=Y(Math.sin(P)*S,.012*(1-y),Math.cos(P)*S).lerp(d,1-y),L=Y(0,-.02,.02).applyMatrix4(l.head);r.shotCam(I,Y(0,-.02,.02).lerp(L,.3+.6*st(0,.3,C)),Gt(40,33,y),.1*y*u),this.quake(_),h.white.value=Math.max(0,h.white.value-_*6),h.desat.value=.25,h.dbl.value*=.9,h.wob.value*=.9,h.zoom.value*=.9,h.soft.value*=.9,h.eyL.value*=.9,h.eyR.value*=.9,h.blur.value*=.8,h.black.value=st(4.4,5.3,E),a.muffle(.4*(1-st(1.5,2.6,E)),.1)}),r.filmFist=null,s.crowd.material.uniforms.uExc.value=0,a.loop("murmur",.1),h.black.value=1,c<4){let E=o.big(Pt("w"+c),!0);E&&(E.style.opacity=0),await i.run(3.2,(M,_)=>{h.black.value=1,E&&(E.style.opacity=st(0,.2,_)*(1-st(.85,1,_)))}),o.big("")}}async lose(t,e){let i=this.G,{S:s,view:r,au:a,ui:o,head:l}=i,h=s.fx,c=++i.save.downs;i.store(),o.tog("hud",0),o.cue(""),a.loop("pulse",0,1);let d={...i.view.slots.foe.d};h.white.value=1,a.muffle(.7,.02),await i.run(.12,()=>{h.white.value=1}),this.clean(),h.white.value=1,await i.setFace("me"),r.use("me"),r.hideFists(),r.still();let u=-(e.hand||1),p=e.kind==="fall",v=e.kind;v==="smash"&&(v="hook"),p&&(v="hook");let x=v==="upper"?"lip":v==="hook"?u>0?"cheekL":"cheekR":"nose";r.filmFist=r.hisF[u>0?1:0],p?r.filmFist=null:(r.hit(0,u,v,x,1,!1),r.con.T=.06);let m=0,g=0;a.hit(v,x,1,{slow:.55,hurt:.7,wet:.4}),h.letter.value=.085,await i.run(4.6,(f,y,P)=>{let S=P*(f<2.1?.05+.03*st(1,2,f):Gt(.1,.75,st(2.1,3.1,f)));if(i.world(S),g+=S,h.white.value=Math.max(0,1-f*5),h.desat.value=.55,!m&&f>.4){m=1;let L=Y(...l.Z[x]).applyMatrix4(l.head);s.drops.burst(L,Y(-u*.8,.3,.5),44,1.8,1,.5,.0011,1.5),i.set.gore&&s.drops.burst(Y(0,-.05,.11).applyMatrix4(l.head),Y(-u,.3,.5),56,1.7,0,.5,.0013,1.5),r.wound(x,1,v,u,12,0)}let C=Math.max(0,g-.22);r.puppet(S,{x:-u*(.08*C+.25*C*C),y:-2*C*C,z:-.1*C,yaw:0,pitch:-.35*C,roll:u*(1*C+1.3*C*C)},{pain:.7*(1-st(.1,.25,g)),slack:st(.03,.2,g),lid:.4+.55*st(.1,.35,g),k:30},[0,.4]);let D=u*Gt(Gt(.34,.24,st(0,1.8,f)),.55,st(2.2,4,f)),I=Y(0,-.02,.02).applyMatrix4(l.head);r.shotCam(Y(Math.sin(D)*.42,-.02,Math.cos(D)*.42),Y(-u*.01,-.025,.03).lerp(I,.8*st(.05,.4,C)),32,u*.05),h.black.value=st(3.7,4.5,f),r.cam.shake=Math.max(r.cam.shake,f<.1?.5:0),this.quake(P)}),r.filmFist=null,r.hideFists(),h.letter.value=0,a.play("boom",{g:.5}),a.muffle(.75,.1),a.loop("murmur",.04),await this.black(1),r.still(),this.clean();let A=0,E=0,M={x:0,y:-.02,z:0,yaw:.1,pitch:.42,roll:.3};a.play("step",{g:.7,wet:.6}),await i.run(4.2,(f,y,P)=>{let S=f-.85,C=P*(S<0?1:S<1.2?.2:Gt(.2,1,st(1.2,1.7,S)));if(i.world(C),h.black.value=1-st(0,.35,f)+st(3.7,4.2,f),h.desat.value=.3,S>-.05&&A<26){for(let I=0;I<1+P*400&&A<26;I++,A++){let L=Y(.1+.02*Math.random(),.1+.06*Math.random(),.34),z=Y((Math.random()-.5)*.13,(Math.random()-.4)*.16,.08).sub(L).multiplyScalar(4.6+2*Math.random());for(let k=0;k<17;k++)s.drops.add(L.clone().add(Y((Math.random()-.5)*.05,(Math.random()-.5)*.05,(Math.random()-.5)*.08)),z.clone().multiplyScalar(.8+.4*Math.random()),8e-4+.0036*Math.random()**4,1,.5+.5*Math.random(),1.1)}A>=26&&(a.play("splash",{g:1.3,wet:.3}),i.vib(40))}if(S>.22&&!E){E=1,r.w.wet(1),l.u.uWetH.value=1,l.u.uWet.value=1,r.rot.v.add(Y(-7,2.4,1.5)),r.tis.wake([0,-.02,.1]);for(let I=0;I<120;I++){let L=Y((Math.random()-.5)*.15,-.09+.2*Math.random(),.1).applyMatrix4(l.head);s.drops.add(L,Y(L.x*9,1+Math.random()*1.2,.5+Math.random()),8e-4+.0024*Math.random()**3,1,.7+.5*Math.random(),1)}}if(E&&Math.random()<P*60){let I=Y((Math.random()-.5)*.07,-.105+.02*Math.random(),.09).applyMatrix4(l.head);s.drops.add(I,Y(0,-.1,0),.0018,1,.8,1.6)}let D=S>1.3?.22*Math.abs(Math.sin(f*9)):0;h.wet.value=S>.25?.22*Math.max(0,1-(S-.25)/2.6):0,r.puppet(C,M,{slack:.9-.3*st(.3,.5,S),pain:.5*st(.2,.35,S)*(1-st(1.4,2.6,S)),lid:1-D,k:18},[0,.3]),r.shotCam(Y(-.1,-.02,.47),Y(.012,-.015,.02),Gt(33,29,y),-.1),this.quake(P)}),h.black.value=1,r.still(),l.group.visible=!1,s.arenaOn(!1),s.ward.visible=!0,a.loop("room",.15),a.play("drag",{g:.8,wet:.4});let _=0,b=0;return await i.run(4.4,(f,y,P)=>{i.world(P);let S=f*1.75+.12*Math.sin(f*5);s.tubes.forEach((I,L)=>{let O=((L*2.2-S)%15.4+15.4)%15.4-6;I.position.set(.03,1.3,-O),I.rotation.set(Math.PI/2,0,0),I.material.uniforms.uK.value=L===3?Math.sin(f*47)>-.2?1:.1:1}),s.ceil.material.uniforms.uOff.value=-S;let C=Math.floor(S/2.2);C!==b&&(b=C,a.play("click",{g:.5,wet:.5})),_-=P,_<0&&(_=.52,a.play("step",{g:.5,wet:.5}));let D=s.cam;D.position.set(.02*Math.sin(f*6),0,0),D.quaternion.setFromEuler(new qe(Math.PI/2-.3+.05*Math.sin(f*2.1),.1*Math.sin(f*1.3),.12*Math.sin(f*1.7),"YXZ")),D.fov=62,h.lid.value=Jt(.62+.34*Math.sin(f*2.3+.6)+.35*st(3.4,4.2,f)),h.dbl.value=.9,h.wob.value=1,h.zoom.value=.05,h.desat.value=.35,h.wet.value=.55*(1-.5*y),h.soft.value=.45+.3*Math.sin(f*1.7),h.expo.value=1.15,h.black.value=1-st(0,.4,f)+st(3.9,4.4,f)}),s.ward.visible=!1,h.wet.value=0,h.soft.value=0,await this.doctor(c,"dr2",!0)}async doctor(t,e){let i=this.G,{S:s,view:r,au:a,ui:o,head:l}=i,h=s.fx,c=s.U;h.black.value=1,await i.setFace("doc"),r.use("foe");let d={...l.damage};for(let M in l.damage)l.damage[M]=0;let u=l.u.tD.value;l.u.tD.value=this.none??=new Me(4,4).texture,this.clearNone(),l.group.visible=!0,r.still(),s.arenaOn(!1);let p=c.uKeyPos.value.clone();this.lampOff=!0,a.muffle(.35,.3),a.loop("hum",.2);let v=0,x=(M,_,b)=>{i.world(_),s.lampK(.42),c.uKeyPos.value.set(.16,1.05,-.5),c.uKeyDir.value.set(-.16,-1.05,.56).normalize();let f=.1*Math.sin(M*1.5),y=.02*Math.sin(M*2.3)-.015;s.pen.visible=b>0,s.pen.position.set(f,y,.4),s.pen.material.uniforms.uK.value=46*b;let P=Math.exp(-((f/.035)**2));h.white.value=.3*P*b,c.uFlashPos.value.set(f*.6,y-.02,.3),c.uFlashCol.value.set(1,.95,.84).multiplyScalar(.01*b+.0035),r.puppet(_,{x:.004*Math.sin(M*.9),y:.004*Math.sin(M*1.3),z:0,yaw:.05*Math.sin(M*.7),pitch:.1,roll:.07},{lid:.14,anger:.1,k:6},[-.02,-.02]),r.shotCam(Y(.012*Math.sin(M*.8),-.035,.64),Y(0,-.008,0),34,-.12+.02*Math.sin(M*.6)),h.vig.value=1.1},m=M=>{l.w.jaw=Math.max(l.w.jaw,.3*Math.abs(Math.sin(M*10.5))*Math.abs(Math.sin(M*3.1)))};a.play("click",{g:.8,wet:.2}),o.sub(Pt(t>1?"dr1":"dr0",{n:t})),await i.run(3.6,(M,_,b)=>{h.black.value=1-st(0,.3,M),h.lid.value=Jt(1-.6*st(.1,.6,M)+.5*st(.7,.95,M)-.9*st(1,1.6,M)),h.dbl.value=.9*(1-st(1,3.4,M)),h.wob.value=.8*(1-st(1,3.4,M)),h.soft.value=1-st(1.2,3.5,M),h.desat.value=.2,x(M,b,1),m(M),v=M}),h.lid.value=0,h.dbl.value=0,h.wob.value=0,h.soft.value=0,a.muffle(0,.4),o.sub(Pt(e));let g=this.offer(),A=o.pick(g),E=null;for(A.then(M=>{E=M}),document.exitPointerLock?.(),i.noSkip=!0;!E;)await i.run(.25,(M,_,b)=>{v+=b,x(v,b,Math.max(0,1-(v-3.6)*2)),s.pen.visible=v<4.1});return i.noSkip=!1,o.sub(Pt("dr3")),a.play("click",{g:1}),await i.run(1.5,(M,_,b)=>{v+=b,x(v,b,0),M<.7&&m(M+.3),h.lid.value=st(.7,1.3,M)}),o.sub(""),this.lampOff=!1,c.uKeyPos.value.copy(p),s.lampK(1),c.uFlashCol.value.set(0,0,0),s.pen.visible=!1,l.u.tD.value=u,Object.assign(l.damage,d),h.black.value=1,E}clearNone(){let t=this.G.S.r}offer(){let t=this.G.save.perks,e=this.G.save.got||(this.G.save.got={});return Object.keys(Ko).map(s=>[s,Math.random()+(e[s]||0)*.35-(s==="sight"&&Math.max(...this.G.save.sw||[0])>.3?.6:0)]).sort((s,r)=>s[1]-r[1]).slice(0,3).map(s=>s[0])}async loot(){let t=this.G,e=t.S.fx,{ui:i,S:s,view:r}=t;this.clean(),r.hideFists(),t.head.group.visible=!1,s.arenaOn(!0),e.black.value=1,i.sub(Pt("loot"));let a=null;i.pick(this.offer()).then(h=>{a=h}),document.exitPointerLock?.(),t.noSkip=!0;let l=0;for(;!a;)await t.run(.25,(h,c,d)=>{l+=d,t.world(d),e.black.value=1-st(0,1,l),r.shotCam(Y(.05*Math.sin(l*.5),-.35,.75),Y(0,-1.55,-.35),46,.03*Math.sin(l*.7))});return t.noSkip=!1,i.sub(""),await t.run(.5,(h,c)=>{e.black.value=c}),t.head.group.visible=!0,a}async ending(){let t=this.G,{S:e,view:i,head:s,au:r,ui:a}=t,o=e.fx;this.clean(),o.black.value=1,r.loop("drone",.2,1),r.loop("murmur",0);for(let u of["e1","e2","e3"]){let p=a.big(Pt(u),!0);u==="e3"&&r.play("hatch",{g:1,wet:.5}),await t.run(2.8,(v,x)=>{o.black.value=1,p&&(p.style.opacity=st(0,.2,x)*(1-st(.85,1,x)))})}a.big(""),await t.setFace("new"),i.use("foe"),i.reset(null),i.still(),i.hideFists(),e.arenaOn(!0),e.lampK(1),r.play("lamp",{g:1});let l=Nd(s),h=i.myF[1],c=0;await t.run(5.6,(u,p,v)=>{t.world(v),o.black.value=1-st(0,.5,u),c-=v,c<0&&(c=1,r.play("heart",{g:.8,wet:0}));let x=st(1.2,5.2,u);h.set(Y(.14,-.1,Gt(.95,.42,x)).add(l),Y(-.12,.06,-1),Y(.5,1,0)),h.mesh.visible=!0,s.group.visible=!1,this.rcam.position.copy(l),this.rcam.lookAt(l.x,l.y,l.z+1),e.snap(this.rcam,this.rt),s.group.visible=!0,h.mesh.visible=!1,this.refl(.6);let m=Gt(.1,.3,st(.3,5,u)),g=Gt(7,27,st(.2,4.6,u));i.shotCam(l.clone().add(Y(.02*p,.004,m)),Y(Gt(l.x,0,st(2.4,5.4,u)),Gt(l.y,-.005,st(2.4,5.4,u)),.06),g),e.cam.fov=g,s.w.wide=1,i.puppet(v,{},{fear:1,lid:0,wide:1,jaw:.12,pupil:.0032,k:9},[.03*Math.sin(u*5),.02*Math.sin(u*4)])}),this.refl(0),a.sub(Pt("e4"));let d=0;h.mesh.visible=!0,i.cam.p.set(0,.012,.7),await t.run(4.4,(u,p,v)=>{t.world(v),s.w.wide=1;let x=Jt((u-3.6)/.3);!d&&u>3.45&&(d=1,a.sub(""),r.play("whooshBig",{g:1.1})),i.puppet(v,{x:.01*Math.sin(u*2),y:0,z:-.02,yaw:0,pitch:.04,roll:.02*Math.sin(u*1.4)},{fear:1,jaw:.15+.05*Math.sin(u*6),pupil:.0032,k:9}),i.shotCam(Y(0,.012+.004*Math.sin(u*1.7),.7),Y(0,-.02,0),40);let m=st(2.6,3.5,u);for(let g of[0,1]){let A=g?1:-1,E=Y(A*.16,-.07+.004*Math.sin(u*5+g),.31),M=Y(A*.35,-1,.1),_=Y(A*.55,.62,.55);g&&(E.add(Y(.02*m,.01*m,.05*m)),E.lerp(Y(0,-.022,.128),Dn(x)),_.lerp(Y(.2,1,0),x)),i.myF[g].set(E,Gs(i.shoulder(A,g?.13*x:0),E,M),_),i.myF[g].mesh.visible=!0}o.white.value=0,o.black.value=u>3.9?1:0,u>3.9&&d===1&&(d=2,r.hit("hook","jawL",1,{slow:.85,hurt:.4,wet:.4}),t.vib(90))}),a.sub(""),i.hideFists(),await this.black(1.4)}};var as=n=>document.querySelector(n),jh=(n,t)=>`<svg viewBox="0 0 ${n}" aria-hidden="true">${t}</svg>`;function a_(n,t,e){let i=d=>jh("64 60",'<rect x="17" y="6" width="30" height="46" rx="15"/><path d="M32 6v18M17 24h30"/><path class="f a" d="M32 6a15 15 0 0 0-15 15v3h15z"/><path class="f b" d="M32 6a15 15 0 0 1 15 15v3H32z"/>'+({x:'<path class="ax" d="M12 57h40M46 53l6 4-6 4"/>',y:'<path class="ay" d="M57 40V18M53 24l4-6 4 6"/>'}[d]||"")),s=(d,u="",p=34)=>jh(`${p+6} 40`,`<rect class="k ${u}" x="3" y="3" width="${p}" height="34" rx="5"/><text x="${3+p/2}" y="26">${d}</text>`),r=(d,u="")=>jh("104 60",`<g class="ph ${d}"><rect x="6" y="6" width="92" height="48" rx="7"/>${u}</g>`),a='<path class="d" d="M52 10v40"/>',o=(d,u,p)=>`<circle class="dot ${p}" cx="${d}" cy="${u}" r="6"/>`;if(!t)return{jab:i(),hook:i("x"),up:i("y"),weave:s("A","a")+s("D","b"),back:s("S","on"),guard:s("Space","on",92),counter:s("A","a")+s("D","b")+i(),foot:s("A","a")+s("D","b")}[n];let l=30,h=74,c=d=>a+o(l,32,d+" a l")+o(h,32,d+" b r");return{jab:r("",c("tap")),hook:r("",c("in")),up:r("",c("up")),guard:r("",c("down")),back:r("tb"),weave:e?r("tl"):r("",c("out")),foot:e?r("tl"):r("",c("out")),counter:(e?r("tl"):r("",c("out")))+r("",c("tap"))}[n]}var sl=class{constructor(t){this.on=t,this.e=Object.fromEntries(["stage","c","pads","padL","padR","hud","pause","cue","combo","big","sub","tip","skip","pick","menu","load","clip","les"].map(e=>[e,as("#"+e)])),this.h={me:as("#hud .me"),hp:as("#hud .me .hp b"),hpu:as("#hud .me .hp u"),st:as("#hud .me .st b"),op:as("#hud .op .hp b"),opu:as("#hud .op .hp u")},this.e.pause.onclick=e=>{e.stopPropagation(),t.pause()},this.lag=[1,1],this.seen={}}load(t){this.e.load.querySelector("p").textContent=Pt("load"),this.e.load.querySelector("b").style.width=(t*100|0)+"%"}loaded(){this.e.load.classList.add("off")}fail(){this.e.load.classList.remove("off"),this.e.load.querySelector("p").textContent=Pt("fail"),this.e.load.querySelector("i").style.display="none"}tog(t,e){this.e[t].classList.toggle("on",!!e)}sub(t){t&&(this.e.sub.textContent=t),this.tog("sub",!!t)}tip(t){t&&(this.e.tip.textContent=t),this.tog("tip",!!t)}big(t,e){let i=this.e.big;if(!t)return i.replaceChildren(),null;let s=document.createElement("span");return s.textContent=t,e&&(s.className="s"),i.replaceChildren(s),s.classList.add("on"),s}hud(t,e){let i=t.me,s=t.op,r=Math.max(0,i.hp/100),a=s.hp/s.max;this.lag[0]+=(r-this.lag[0])*Math.min(1,e*2.2),this.lag[1]+=(a-this.lag[1])*Math.min(1,e*2.2);let o=(l,h)=>{h=Math.max(0,Math.min(1,h));let c=h.toFixed(3);l._v!==c&&(l._v=c,l.style.transform=`scaleX(${c})`)};o(this.h.hp,r),o(this.h.hpu,this.lag[0]),o(this.h.st,i.st/100),o(this.h.op,a),o(this.h.opu,this.lag[1]),this.h.me.classList.toggle("low",r<.32)}cue(t,e){let i=t?t+e:"";if(this.cueK===i)return;if(this.cueK=i,!t){this.e.cue.replaceChildren();return}let s=document.createElement("div");s.className=e,s.textContent=t,this.e.cue.replaceChildren(s)}lesson(t){let e=this.e.les;if(this.tog("les",!!t),e.classList.remove("ok"),!t)return;let i=this.el("div","hd"),s=this.el("p","",t.how),r=this.el("div","ic"),a=this.el("span","n"),o=this.btn("l_skip",()=>this.on.skipLesson(),"sk");t.mb||(o.textContent+=" (Enter)"),r.innerHTML=a_(t.id,t.mb,t.tilt),a.append(...Array.from({length:t.need},()=>document.createElement("i"))),i.append(this.el("small","",`${t.i}/${t.of}`),this.el("b","",t.name),a);let l=this.el("div","tx");l.append(i,s),e.replaceChildren(r,l,o),o.addEventListener("pointerdown",h=>h.stopPropagation()),o.addEventListener("mousedown",h=>h.stopPropagation())}lessonN(t){[...this.e.les.querySelectorAll(".n i")].forEach((e,i)=>e.classList.toggle("on",i<t))}lessonOk(){this.e.les.classList.add("ok")}combo(t){t>2&&(this.e.combo.textContent=t,this.tog("combo",1),clearTimeout(this.ct),this.ct=setTimeout(()=>this.tog("combo",0),700))}pick(t,e){return new Promise(i=>{this.e.pick.replaceChildren(...t.map(r=>{let a=document.createElement("button"),o=document.createElement("b"),l=document.createElement("small");return o.textContent=Pt("pk_"+r),l.textContent=Pt("pd_"+r),a.append(o,l),a.dataset.k=r,a.onclick=h=>{h.stopPropagation(),this.tog("pick",0),this.on.click(),i(r)},a})),this.tog("pick",1)})}el(t,e,i){let s=document.createElement(t);return e&&(s.className=e),i!=null&&(s.textContent=i),s}btn(t,e,i){let s=this.el("button",i,Pt(t));return s.onclick=r=>{r.stopPropagation(),this.on.click(),e()},s}title(t){this.sheet="title";let e=this.el("div","t"),i=this.el("div","row");e.append(this.el("h1","",Pt("title")),this.el("div","log"),this.el("p","tag",Pt("tag"))),t.foe>0||t.downs>0?e.append(this.btn("cont",()=>this.on.start(!0)),this.btn("fresh",()=>this.on.start(!1),"m")):e.append(this.btn("start",()=>this.on.start(!1))),i.append(this.btn("l_menu",()=>this.on.practice(),"m"),this.btn("how",()=>this.how(),"m"),this.btn("opts",()=>this.options(),"m"),this.btn("cred",()=>this.credits(),"m")),e.append(i),this.e.menu.replaceChildren(e),this.tog("menu",1),this.ret=()=>this.title(t)}pause(t){this.sheet="pause";let e=this.el("div","p"),i=this.el("div","acts");e.append(this.el("h2","",Pt("paused")),...this.opts()),i.append(this.btn("resume",()=>this.on.resume()),this.btn("how",()=>this.how()),this.btn("quit",()=>this.on.quit())),e.append(i),this.e.menu.replaceChildren(e),this.tog("menu",1),this.ret=()=>this.pause()}close(){this.sheet=null,this.tog("menu",0)}page(t,...e){let i=this.el("div","p"),s=this.el("div","acts");s.append(this.btn("back",()=>this.ret())),i.append(this.el("h2","",Pt(t)),...e,s),this.e.menu.replaceChildren(i)}options(){this.sheet="opts",this.page("opts",...this.opts())}opts(){let t=this.on.set,e=(o,...l)=>{let h=this.el("div","o"),c=this.el("span","v");return c.append(...l),h.append(this.el("span","",Pt(o)),c),h},i=(o,l)=>l.map(([h,c])=>{let d=this.el("button",t[o]===h?"on":"",c);return d.onclick=u=>{u.stopPropagation(),t[o]=h,this.on.click(),this.on.changed(o);for(let p of d.parentNode.children)p.classList.toggle("on",p===d)},d}),s=[[!0,Pt("on")],[!1,Pt("off")]],r=(o,l,h,c)=>{let d=document.createElement("input");return d.type="range",d.min=l,d.max=h,d.step=c,d.value=t[o],d.oninput=()=>{t[o]=+d.value,this.on.changed(o)},d},a=[e("o_q",...i("q",[[null,`${Pt("o_auto")} (${Pt("now")} ${Pt("o_q"+this.on.tier())})`],...[0,1,2,3,4].map(o=>[o,Pt("o_q"+o)])])),e("o_now",this.speed()),e("o_vol",r("vol",0,1,.05)),e("o_mus",r("mus",0,1,.05)),e("o_gore",...i("gore",s)),e("o_shake",...i("shake",s))];return this.on.touch()&&(a.splice(1,0,this.on.tiltOk()?e("o_tilt",...i("tilt",s),this.btn("o_cen",()=>this.on.center())):e("o_tilt",this.el("small","spd",Pt("o_notilt"))),e("o_sens",r("sens",.5,1.8,.1))),a.push(e("o_vib",...i("vib",s)))),a.push(e("o_lang",...i("lang",Object.entries(Cd)))),a}speed(){let t=this.el("small","spd"),e=()=>{if(!t.isConnected&&t._on)return clearInterval(i);t._on=t.isConnected,t.textContent=this.on.speed()},i=setInterval(e,500);return e(),t}how(){let t=this.on.touch(),e=document.createElement("table"),i=this.el("tr");i.append(this.el("th"),this.el("th","",Pt(t?"h_mb":"h_pc")),this.el("th","",Pt(t?"h_pc":"h_mb"))),e.append(i);for(let s of["hand","jab","hook","up","guard","weave","step"]){let r=this.el("tr");r.append(this.el("td","",Pt("h_"+s)),this.el("td","",Pt((t?"m_":"c_")+s)),this.el("td","",Pt((t?"c_":"m_")+s))),e.append(r)}this.sheet="how",this.page("how",e,this.el("p","",Pt("h_note")))}async credits(){this.sheet="cred";let t=this.el("p"),e=this.el("pre","","");this.page("cred",t,e),t.textContent="nobody \u2014 realistic procedural head, skin, eyes, hair and flesh physics. \xA9 2026 Ediz Ege Mercan (MIT)",e.textContent=await fetch("assets/LICENSES.txt").then(i=>i.text()).catch(()=>"")}end(t){this.sheet="end";let e=this.el("div","end"),i=document.createElement("dl"),s=Math.floor(t.time/60),r=Math.floor(t.time%60);for(let[a,o]of[["st_t",`${s}:${String(r).padStart(2,"0")}`],["st_d",t.downs],["st_s",t.slips],["st_c",t.best]])i.append(this.el("dt","",Pt(a)),this.el("dd","",o));e.append(this.el("h1","",Pt("title")),i,this.btn("again",()=>this.on.quit())),this.e.menu.replaceChildren(e),this.tog("menu",1)}};var Fd="one-plank",Dr=Symbol("quit"),Dd=(n,t)=>{try{return{...t,...JSON.parse(localStorage.getItem(Fd+n)||"{}")}}catch{return{...t}}},Qh=(n,t)=>{try{localStorage.setItem(Fd+n,JSON.stringify(t))}catch{}},rl=()=>({foe:0,downs:0,perks:zh(),got:{},time:0,slips:0,best:0,dealt:0,eye:{L:0,R:0},sw:[0,0],cues:0}),Ud=bd,tc={set:Dd(".set",{q:null,tilt:!0,sens:1,gore:!0,shake:!0,vib:!0,vol:.9,mus:.7,lang:null}),save:{...rl(),...Dd(".save",{})},mode:"load",cur:null,wt:0,tex:{},faces:{},store(){Qh(".save",this.save)},vib(n){if(this.set.vib&&navigator.vibrate)try{navigator.vibrate(n)}catch{}},run(n,t){return new Promise((e,i)=>{if(this.quitting)return i(Dr);if(this.skipping&&!this.noSkip)return e();this.cur={sec:n,f:t,x:0,res:e,rej:i}})},world(n){this.wt+=n,this.S.drops.step(n)},tilt(n){this.input.poll(n)},async boot(){Xh(this.set.lang||=Rd());let n=this.ui=new sl({set:this.set,start:S=>this.start(S),practice:()=>this.practice(),skipLesson:()=>{this.mode==="pause"&&this.resume(),this.les?.skip()},teaching:()=>!!this.les,pause:()=>this.pause(),resume:()=>this.resume(),quit:()=>this.quit(),click:()=>this.au.play("click",{g:.5}),changed:S=>this.changed(S),tier:()=>this.auto.i,speed:()=>{let S=this.auto,C=/ANGLE \([^,]*, ([^,(]*)/.exec(S.gpu||"");return`${Pt("o_fps",{n:S.now?Math.round(1e3/S.now):"\u2013"})} \xB7 ${this.S.rw}\xD7${this.S.rh} \xB7 ${(C?C[1]:S.gpu||"").trim().slice(0,40)} \xB7 ${S.late.toFixed(1)}`},touch:()=>this.input.touch,center:()=>this.input.center(),tiltOk:()=>this.input.tilt.has||!/unavailable|denied/.test(this.input.permS||"")});document.title=Pt("title"),n.load(.02);let t;try{if(t=this.S=new Jo(n.e.c,{mesh:"hi",hair:.4,shadow:1024,msaa:2,bloom:4,debug:!1,many:0}),!t.gl||!(t.gl instanceof WebGL2RenderingContext))throw 0}catch(S){console.error(S),n.fail();return}n.e.c.addEventListener("webglcontextlost",S=>{S.preventDefault(),this.lost=!0}),n.e.c.addEventListener("webglcontextrestored",()=>location.reload()),this.auto=new tl((S,C,D)=>this.quality(S,C,D),this.set.q),this.auto.guess(t.gl),this.auto.watch(t.gl),this.au=new il,this.au.vol=this.set.vol,this.au.mus=this.set.mus,this.input=new jo(n.e.stage,{punch:(S,C)=>{this.F&&this.mode==="fight"&&this.F.punch(S,C)},guard:S=>{this.F&&(this.F.me.guard=S)},pause:S=>{this.mode==="fight"?this.pause():this.mode==="pause"&&!S&&this.resume()},press:(S,C)=>n.e[S<0?"padL":"padR"].classList.toggle("on",C)},this.set),addEventListener("keydown",S=>{S.code==="Enter"&&this.les&&this.mode==="fight"&&(S.preventDefault(),this.les.skip())}),this.input.frame(),this.fit(),addEventListener("resize",()=>this.fit()),addEventListener("orientationchange",()=>setTimeout(()=>this.fit(),250)),document.addEventListener("visibilitychange",()=>{document.hidden?(this.au.sleep(),this.mode==="fight"&&this.pause()):this.au.wake()});let e=0,i=13,s=S=>S.then(C=>(n.load(.05+.7*++e/i),C)),r=S=>s(Yh("assets/"+S)),[a,o,l,h,c,d,u,p,v,x,m]=await Promise.all([r("head.bin"),r("tissue.bin"),s(Kh("assets/tissue.wasm")),r("fist.bin"),r("morph.bin"),s(this.img("fist_a",{srgb:1})),s(this.img("fist_n")),s(this.img("fist_m")),s(this.img("iris_g",{srgb:1,wrap:1})),s(this.img("iris_b",{srgb:1,wrap:1})),s(this.img("veins",{wrap:1})),document.fonts?.load("900 40px P","\uC678\uB098\uBB34\uB2E4\uB9AC").catch(()=>{})]);this.iris={g:v,b:x},this.vein=m;let g=this.tis=await yd(l,o),A=a.meta.scale/32767,E=new Float32Array(3*a.cagehi.length);for(let S=0;S<a.cagehi.length;S++)for(let C=0;C<3;C++)E[3*S+C]=a.p58[3*a.cagehi[S]+C]*A;g.cage58=E;let M=this.head=new Wo(a,c,g,t.U,t.q);t.scene.add(M.group),t.casters.push({mesh:M.skin,depth:M.mDepth});let _=Zh(h,this.auto.i<=1?2:1),b=[0,1,2,3].map(S=>{let C=new $o(_,{a:d,n:u,m:p},t.U,!!(S%2));return C.mesh.visible=!1,t.scene.add(C.mesh),t.casters.push({mesh:C.mesh,depth:C.mDepth}),C}),f=this.view=new Yo(t,M,g,b,a,this.au);f.gore=this.set.gore,f.shakeK=this.set.shake?1:0,this.film=new nl(this),this.api={stop:(S,C,D=.024)=>{this.st={d:D,t:S,s:C}},slow:(S,C)=>{this.sl={t:S,d:S,s:C}},vib:S=>this.vib(S)},this.quality(Un[this.auto.i],1),await this.setFace("me"),n.load(.85),await this.bench(),n.load(.92),this.au.build(S=>n.load(.92+.08*S)).then(()=>{this.auReady=!0}),this.face(rs[Math.min(4,this.save.foe)].id).catch(()=>{}),addEventListener("pointermove",S=>{this.ptr=[S.clientX/innerWidth-.5,S.clientY/innerHeight-.5]}),addEventListener("pointerdown",S=>this.tap(S),!0),addEventListener("keydown",S=>{/Space|Enter|Escape/.test(S.code)&&this.tap(S)}),this.title(),n.loaded();let y=performance.now(),P=S=>{requestAnimationFrame(P);let C=S-y;if(y=S,!(this.lost||this.mode==="pause"||this.manual||document.hidden))try{this.frame(Math.min(.05,Math.max(.001,C/1e3)),C)}catch(D){this.err||(this.err=D,console.error(D))}};requestAnimationFrame(P)},async img(n,t={}){let e=await createImageBitmap(await(await fetch(n[0]==="/"?"."+n+".webp":`assets/tex/${n}.webp`)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=new ti(e);return i.flipY=!1,i.generateMipmaps=!0,i.minFilter=dn,i.anisotropy=4,t.srgb&&(i.colorSpace=si),t.red&&(i.format=ts),t.wrap&&(i.wrapS=bs),i.needsUpdate=!0,i},face(n){let t=Ud[n],e=Un[this.auto.i].tex,i=n+"_"+e;return this.faces[i]??=Promise.all([this.img(`a${t.tex}_${e}`,{srgb:1}),this.img(`n${t.tex}_${e}`,{red:1}),this.img(`m${t.tex}_1024`),Yh(`assets/hair/h${t.geo}.bin`).catch(()=>null)]).then(([s,r,a,o])=>({maps:{a:s,n:r,m:a},strands:o})).catch(s=>{throw delete this.faces[i],s})},async setFace(n){if(this.faceId===n){this.tis.jaw(0,0);return}this.wantFace=n;let t=Ud[n],e;try{if(e=await this.face(n),this.wantFace!==n)return}catch(a){console.warn("face",n,a.message);return}this.faceId=n,Object.assign(t,e,{irisT:this.iris[t.iris||"g"],vein:this.vein});let i=this.head.setFace(t);this.tis.shape(i.cage,i.l1),this.view.jaw?.zero(),this.head.update(this.tis);let s=Math.min(4,this.save.foe),r=new Set(["me",n,rs[s].id,rs[Math.min(4,s+1)].id]);for(let a of Object.keys(this.faces)){let o=a.split("_")[0];if(!r.has(o)){let l=this.faces[a];delete this.faces[a],l.then(h=>{h.maps.a.dispose(),h.maps.n.dispose(),h.maps.m.dispose()}).catch(()=>{})}}},mark(n){let t=this.view.w,e=this.head.damage,i=(s,r,a)=>t.uvAt([s,r,a]);if(this.save.dealt>0){for(let s in e)e[s]=Math.max(e[s],.3*Math.random()*this.save.dealt/n.hp*2);t.blow(t&&this.view.w.uvZ.cheekL,.35),t.blow(this.view.w.uvZ.eyeR,.3)}n.id==="a"&&t.stamp(t.add,i(-.045,-.01,.085),.035,.028,[.22,0,0,0]),n.id==="b"&&(t.stamp(t.max,i(.034,.036,.093),.02,.005,[0,.62,0,0],1,-.3),t.stamp(t.add,i(.034,.03,.093),.034,.02,[.16,0,.1,0])),n.id==="c"&&(e.eyeR=Math.max(e.eyeR,.22),t.stamp(t.add,i(-.034,.004,.088),.04,.026,[.34,0,.1,0]),t.stamp(t.max,i(-.012,-.06,.103),.012,.005,[0,.6,0,0],1,1.4)),n.id==="d"&&t.stamp(t.max,i(-.04,-.03,.084),.026,.0042,[0,.4,0,0],1,1.1),n.id==="e"&&(t.stamp(t.max,i(.03,.04,.096),.03,.0052,[0,.45,0,0],1,1.35),t.stamp(t.max,i(.036,-.018,.092),.034,.0056,[0,.46,0,0],1,1.25),t.stamp(t.max,i(-.02,-.062,.102),.018,.0044,[0,.42,0,0],1,1.7),e.eyeR=Math.max(e.eyeR,.1))},newFight(){let n=this.save,t=this.foe;return this.F=new Xo(t,n.perks,(Date.now()&16777215)+n.downs*7,{opHp:t.hp-Math.min(.45*t.hp,n.dealt),eye:{L:n.eye.L*.6,R:n.eye.R*.6},swL:n.sw[0],swR:n.sw[1]})},fit(){let n=this.ui.e.stage,t=innerHeight>innerWidth&&(this.input.touch||matchMedia("(pointer: coarse)").matches);this.input.rot=t,n.classList.toggle("rot",t);let e=t?innerHeight:innerWidth,i=t?innerWidth:innerHeight;this.W=e,this.H=i,this.qt?this.quality(this.qt,this.qs,!0):this.S.size(e,i,1)},quality(n,t,e){let i=this.S;this.qt=n,this.qs=t;let s=[52e5,32e5,17e5,1e6,5e5][4-n.name],r=Math.min(devicePixelRatio||1,n.pr,Math.sqrt(s/(this.W*this.H)));i.q={...i.q,msaa:n.msaa,bloom:n.bloom,shadow:n.shadow,lite:n.name<3},i.U.uLite.value=n.name<2?1:0,i.setShadow(n.shadow),i.scale=t,i.size(this.W,this.H,Math.max(.4,r)),this.head&&(this.head.setMesh(n.mesh),this.head.hairLOD(n.hair),this.head.u.uPore.value=n.name>=3?1:0),this.tis.sub=n.sub,this.tis.radius=n.R},async bench(){let n=this.S,t=this.view,e=n.gl,i=new Uint8Array(4);t.still(),t.hideFists(),t.shotCam(Y(0,0,.5),Y(0,0,0),40),this.head.update(this.tis);let s=()=>{n.render(1/60),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};n.lamp(0),s(),await new Promise(l=>setTimeout(l,0)),s();let r=[];for(let l=0;l<5;l++){let h=performance.now();if(s(),r.push(performance.now()-h),r.reduce((c,d)=>c+d)>700)break}r.sort((l,h)=>l-h);let a=r[r.length>>1],o=this.auto;a*=.5,o.settle(a),this.quality(Un[this.auto.i],this.auto.scale),s()},changed(n){let t=this.set;Qh(".set",t),n==="q"&&this.auto.set(t.q),n==="lang"&&(Xh(t.lang),document.title=Pt("title"),this.ui.sheet==="pause"?this.ui.pause():this.ui.options()),(n==="vol"||n==="mus")&&(this.au.vol=t.vol,this.au.mus=t.mus,this.au.level()),n==="gore"&&(this.view.gore=t.gore),n==="shake"&&(this.view.shakeK=t.shake?1:0),n==="tilt"&&t.tilt&&this.input.askTilt()},title(){this.mode="title",this.input.enabled=!1,this.F=null;let n=this.view;this.film.clean(),this.film.refl(0),this.film.lampOff=!1,this.S.ward.visible=!1,this.S.arenaOn(!0),this.head.group.visible=!0,this.S.lampK(1),n.use("foe"),n.reset(null),n.still(),n.hideFists();for(let t of["hud","pads","pause","pick","skip","tip","sub"])this.ui.tog(t,0);this.ui.big(""),this.ui.cue(""),this.ui.title(this.save),this.clip(1),this.setFace("me");for(let t of["pulse","murmur"])this.au.loop(t,0,t==="pulse");this.au.c&&(this.au.loop("room",.4),this.au.loop("drone",.3,1),this.au.muffle(0))},practice(){this.busy||(this.only=!0,this.start(!0))},async start(n){if(this.busy)return;this.busy=!0;let t=this.only;this.clip(0);{let i=this.view;i.hideFists(),i.filmFist=null,i.still(),i.bloodHis=0;for(let s of i.hisF)s.u.uBloodH.value=0}this.S.drops.clear(),this.S.cone.visible=!0,this.S.lampK(1),this.quitting=!1,this.skipping=!1,this.noSkip=!1;let e=this.au;if(await e.init(),e.wake(),e.level?.(),this.input.touch){this.set.tilt&&await Promise.race([this.input.askTilt(),new Promise(s=>setTimeout(s,9e3))]);let i=document.documentElement;try{await(i.requestFullscreen?.({navigationUI:"hide"})??0),await screen.orientation?.lock?.("landscape")}catch{}this.fit()}this.ui.close(),this.mode="film",t||(!n||this.save.foe>4)&&(this.save=rl(),this.view.clearMe(),this.store());try{let i=!n;if(i&&(this.can(),await this.film.opening()),t){let s=this.save;this.save=rl(),this.foe=rs[0],this.can(),this.input.enabled=!0;try{await this.fight(await this.film.meet(0,!1))}finally{this.save=s}throw Dr}for(;this.save.foe<5;){let s=this.save;this.foe=rs[s.foe],this.can(),this.input.enabled=!0;let r=await this.film.meet(s.foe,i);i=!1,s.foe<4&&this.face(rs[s.foe+1].id).catch(()=>{});let a=await this.fight(r);s.slips+=r.stats.slips,s.best=Math.max(s.best,r.stats.best),s.time+=r.t,this.can(),a==="win"?(await this.film.win(r,this.last),s.foe++,s.dealt=0,s.eye={L:0,R:0},s.sw=[r.me.sw.L*.5,r.me.sw.R*.5],s.foe<5&&(this.store(),this.can(),this.perk(await this.film.loot()))):(s.dealt=Math.max(0,(r.op.max-r.op.hp)*.45),s.eye={...r.op.eye},s.sw=[r.me.sw.L*.45,r.me.sw.R*.45],this.perk(await this.film.lose(r,this.last))),this.store()}this.can(),await this.film.ending(),this.mode="title",this.film.clean(),this.S.fx.black.value=1,this.ui.end(this.save),this.save=rl(),this.store(),this.busy=!1}catch(i){i!==Dr&&(console.error(i),this.err=i),this.busy=!1,this.quitting=!1,this.only=!1,this.title()}},can(){this.skipping=!1,this.mode="film",this.F=null,this.input.enabled=!1;for(let n of["hud","pads","pause"])this.ui.tog(n,0);this.les=null,this.ui.lesson(null),this.ui.cue(""),this.ui.tip("")},perk(n){let t=this.save.perks;t[n]=+(t[n]*Ko[n]).toFixed(4),this.save.got[n]=(this.save.got[n]||0)+1,n==="sight"&&(this.save.sw=[0,0])},fight(n){this.F=n,this.mode="fight",this.st=this.sl=null,n.hold=.5,n.ev.length=0,n.me.guard=this.input.guarding();let t=this.ui;t.lag=[1,n.op.hp/n.op.max];for(let e of["hud","pause"])t.tog(e,1);return t.tog("pads",this.input.touch),this.input.enabled=!0,this.input.center(),this.input.lock(),this.les=null,(this.only||this.save.foe===0&&!this.set.taught)&&(this.les=new Zo(this,n,()=>{if(this.les=null,this.set.taught=!0,Qh(".set",this.set),this.only){let e=this.rejFight;this.rejFight=null,this.mode="film",setTimeout(()=>e?.(Dr),0);return}n.hold=2.6,n.ev.length=0,this.ui.sub(Pt("l_end")),setTimeout(()=>this.ui.sub(""),2600),this.au.play("hatch",{g:.8,wet:.6}),this.ui.lag=[1,1]})),this.au.loop("pulse",.25,1),new Promise((e,i)=>{this.endFight=e,this.rejFight=i})},pause(){this.mode==="fight"&&(this.mode="pause",this.input.clear(),this.input.enabled=!1,document.exitPointerLock?.(),this.ui.pause(),this.au.sleep())},resume(){this.mode==="pause"&&(this.ui.close(),this.mode="fight",this.au.wake(),this.input.enabled=!0,this.input.lock(),this.F&&(this.F.hold=Math.max(this.F.hold,.8)))},quit(){if(this.ui.close(),this.au.wake(),this.mode==="pause"&&this.rejFight){let n=this.rejFight;this.rejFight=null,this.mode="film",n(Dr)}else this.title()},tap(n){if(!(this.mode!=="film"||this.noSkip||n.repeat))if(this.skipHint){this.skipping=!0,this.skipHint=0,this.ui.tog("skip",0);let t=this.cur;t&&(this.cur=null,t.res())}else this.ui.e.skip.textContent=Pt("skip"),this.ui.tog("skip",1),this.skipHint=2.6},frame(n,t){let e=this.S,i=this.view,s=this.ui;if(this.film.lampOff||e.lamp(this.wt),this.skipHint>0&&(this.skipHint-=n)<=0&&(this.skipHint=0,s.tog("skip",0)),this.mode==="title")this.titleFrame(n);else if(this.mode==="fight")this.fightFrame(n);else if(this.cur){let r=this.cur;r.x=Math.min(r.sec,r.x+n),r.f(r.x,r.x/r.sec,n),r.x>=r.sec&&this.cur===r&&(this.cur=null,r.res())}e.U.uTime.value=this.wt,e.fx.time.value=performance.now()/1e3%1e3,this.mode!=="pause"&&this.mode!=="title"&&!this.dry&&(this.auto.pre(),e.render(n),this.auto.post()),this.mode!=="title"?this.auto.tick(t,this.mode==="fight"):this.auto.clock(t)},clip(n){let t=this.ui.e.clip;if(this.ui.tog("clip",n),!n){t.pause();return}if(!t.src&&!t.children.length){let e=(s,r)=>{let a=document.createElement("source");a.src=s,a.type=r,t.append(a)};/slow-2g|2g|3g/.test(navigator.connection?.effectiveType||"")||navigator.connection?.saveData||(e("assets/title-av1.mp4",'video/mp4; codecs="av01.0.08M.08"'),e("assets/title.mp4","video/mp4")),t.load()}t.currentTime=0,t.play?.().catch(()=>{}),this.clipT=9},titleFrame(){this.S.fx.black.value=1,this.S.fx.white.value=0;let n=this.ui.e.clip,t=1.5;if(n.paused||this.ui.sheet==="end")return;let e=n.currentTime;e<this.clipT?this.clipT=e:this.clipT<t&&e>=t?(this.clipT=e,this.au.hit("hook","cheekL",.9,{slow:.5,g:.34,hurt:.5,wet:.7})):this.clipT=e},fightFrame(n){let t=this.F,e=this.view,i=this.ui,s=this.input.poll(n);t.lean(s.lean),t.step_(s.back),t.me.guard=this.input.guarding();let r=1;this.sl?.t>0&&(this.sl.t-=n,r=this.sl.s+(1-this.sl.s)*(1-st(0,.16,this.sl.t))),this.st&&(this.st.d>0?this.st.d-=n:this.st.t>0&&(this.st.t-=n,r=Math.min(r,this.st.s)));let a=n*r;for(let h=a;h>1e-6&&(t.step(Math.min(.02,h)),!t.over);h-=.02);for(let h of t.ev.splice(0))h.type==="ko"?this.last=h:h.type==="hit"&&h.who==="me"&&(this.lastHit=h),this.cueEvent(h),e.event(h,t,this.api),this.les?.event(h);this.world(a),e.frame(a,n,t),i.hud(t,n),this.les?.frame(n),this.hints(t,n);let o=Math.max(1-t.me.hp/100,1-t.op.hp/t.op.max);this.pl=(this.pl||0)-n,this.pl<0&&(this.pl=.7,this.au.loop("pulse",.2+.55*o,1),this.au.loop("murmur",.2+.35*o),t.me.hp<34&&this.au.play("heart",{g:.9,wet:0}));let l=this.S.crowd.material.uniforms.uExc;if(l.value=Math.max(.25*o,l.value-n*.5),t.over){let h=this.endFight;this.endFight=null,this.rejFight=null,this.mode="film",this.input.enabled=!1,i.cue(""),i.tip(""),i.tog("pads",0),i.tog("pause",0),h?.(t.over)}},cueEvent(n){let t=this.save;if(n.type==="tele"&&!n.feint&&(this.les?this.les.id!=="guard":t.cues<9&&t.foe===0||n.kind==="smash"&&t.cues<14)){t.cues++;let e=this.les?.id==="back"?["cueS","c"]:n.kind==="hook"?n.hand>0?["cueL","l"]:["cueR","r"]:["cueA","c"];this.cueT={k:e[0],c:e[1],t:n.dur*.28,l:n.dur*.72+.1}}n.type==="slip"&&(this.cueT=n.perfect&&(t.hitCue=(t.hitCue||0)+1)<6?{k:"cueHit",c:"c",t:0,l:.8}:null),n.type==="hit"&&(n.who==="op"&&this.ui.combo(n.combo),this.cueT=null)},hints(n,t){let e=this.ui,i=this.cueT;n.me.wob>0?e.cue(Pt("cueB"),(n.me.wobS>0?"l":"r")+" w"):i?(i.t-=t,i.t<=0&&(e.cue(Pt(i.k),i.c),(i.l-=t)<0&&(this.cueT=null))):e.cue("")}};tc.boot().catch(n=>{console.error(n),tc.err=n,tc.ui?.fail?.()});
