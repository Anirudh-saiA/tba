(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pe=0,me=1,ge=2,_e=3,xe=4,ve=5,ye=6,Me=7;var Se=300;var ie=1e3,ft=1001,se=1002;var Ve=1006;var He=1008;var Ge=1009;var We=1023;var gt=2300,Nt=2301,Dt=2302,re=2400,ae=2401,oe=2402;var be="",z="srgb",le="srgb-linear",ce="linear",Ut="srgb";var pt=2e3,he=2001;var _t=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},P=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Re=1234567,Xe=Math.PI/180,Ee=180/Math.PI;function Jt(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(P[c&255]+P[c>>8&255]+P[c>>16&255]+P[c>>24&255]+"-"+P[t&255]+P[t>>8&255]+"-"+P[t>>16&15|64]+P[t>>24&255]+"-"+P[e&63|128]+P[e>>8&255]+"-"+P[e>>16&255]+P[e>>24&255]+P[n&255]+P[n>>8&255]+P[n>>16&255]+P[n>>24&255]).toLowerCase()}function T(c,t,e){return Math.max(t,Math.min(e,c))}function Te(c,t){return(c%t+t)%t}function Ke(c,t,e,n,i){return n+(c-t)*(i-n)/(e-t)}function Qe(c,t,e){return c!==t?(e-c)/(t-c):0}function mt(c,t,e){return(1-e)*c+e*t}function je(c,t,e,n){return mt(c,t,1-Math.exp(-e*n))}function tn(c,t=1){return t-Math.abs(Te(c,t*2)-t)}function en(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*(3-2*c))}function nn(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*c*(c*(c*6-15)+10))}function sn(c,t){return c+Math.floor(Math.random()*(t-c+1))}function rn(c,t){return c+Math.random()*(t-c)}function an(c){return c*(.5-Math.random())}function on(c){c!==void 0&&(Re=c);let t=Re+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ln(c){return c*Xe}function cn(c){return c*Ee}function hn(c){return(c&c-1)===0&&c!==0}function un(c){return Math.pow(2,Math.ceil(Math.log(c)/Math.LN2))}function dn(c){return Math.pow(2,Math.floor(Math.log(c)/Math.LN2))}function fn(c,t,e,n,i){let s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),o=s((t+n)/2),h=r((t+n)/2),d=s((t-n)/2),f=r((t-n)/2),u=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":c.set(a*h,l*d,l*f,a*o);break;case"YZY":c.set(l*f,a*h,l*d,a*o);break;case"ZXZ":c.set(l*d,l*f,a*h,a*o);break;case"XZX":c.set(a*h,l*p,l*u,a*o);break;case"YXY":c.set(l*u,a*h,l*p,a*o);break;case"ZYZ":c.set(l*p,l*u,a*h,a*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(c,t){switch(t.constructor){case Float32Array:return c;case Uint32Array:return c/4294967295;case Uint16Array:return c/65535;case Uint8Array:return c/255;case Int32Array:return Math.max(c/2147483647,-1);case Int16Array:return Math.max(c/32767,-1);case Int8Array:return Math.max(c/127,-1);default:throw new Error("Invalid component type.")}}function mn(c,t){switch(t.constructor){case Float32Array:return c;case Uint32Array:return Math.round(c*4294967295);case Uint16Array:return Math.round(c*65535);case Uint8Array:return Math.round(c*255);case Int32Array:return Math.round(c*2147483647);case Int16Array:return Math.round(c*32767);case Int8Array:return Math.round(c*127);default:throw new Error("Invalid component type.")}}var Ae={DEG2RAD:Xe,RAD2DEG:Ee,generateUUID:Jt,clamp:T,euclideanModulo:Te,mapLinear:Ke,inverseLerp:Qe,lerp:mt,damp:je,pingpong:tn,smoothstep:en,smootherstep:nn,randInt:sn,randFloat:rn,randFloatSpread:an,seededRandom:on,degToRad:ln,radToDeg:cn,isPowerOfTwo:hn,ceilPowerOfTwo:un,floorPowerOfTwo:dn,setQuaternionFromProperEuler:fn,normalize:mn,denormalize:pn},k=class c{constructor(t=0,e=0){c.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=T(this.x,t.x,e.x),this.y=T(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=T(this.x,t,e),this.y=T(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(T(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(T(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},J=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],o=n[i+1],h=n[i+2],d=n[i+3],f=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(a===0){t[e+0]=l,t[e+1]=o,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=p,t[e+3]=m;return}if(d!==m||l!==f||o!==u||h!==p){let v=1-a,x=l*f+o*u+h*p+d*m,C=x>=0?1:-1,R=1-x*x;if(R>Number.EPSILON){let _=Math.sqrt(R),b=Math.atan2(_,x*C);v=Math.sin(v*b)/_,a=Math.sin(a*b)/_}let A=a*C;if(l=l*v+f*A,o=o*v+u*A,h=h*v+p*A,d=d*v+m*A,v===1-a){let _=1/Math.sqrt(l*l+o*o+h*h+d*d);l*=_,o*=_,h*=_,d*=_}}t[e]=l,t[e+1]=o,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],l=n[i+1],o=n[i+2],h=n[i+3],d=s[r],f=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+h*d+l*u-o*f,t[e+1]=l*p+h*f+o*d-a*u,t[e+2]=o*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-o*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,o=a(n/2),h=a(i/2),d=a(s/2),f=l(n/2),u=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*d+o*u*p,this._y=o*u*d-f*h*p,this._z=o*h*p+f*u*d,this._w=o*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+o*u*p,this._y=o*u*d-f*h*p,this._z=o*h*p-f*u*d,this._w=o*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-o*u*p,this._y=o*u*d+f*h*p,this._z=o*h*p+f*u*d,this._w=o*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-o*u*p,this._y=o*u*d+f*h*p,this._z=o*h*p-f*u*d,this._w=o*h*d+f*u*p;break;case"YZX":this._x=f*h*d+o*u*p,this._y=o*u*d+f*h*p,this._z=o*h*p-f*u*d,this._w=o*h*d-f*u*p;break;case"XZY":this._x=f*h*d-o*u*p,this._y=o*u*d-f*h*p,this._z=o*h*p+f*u*d,this._w=o*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-o)*u,this._z=(r-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+o)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-o)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+o)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(T(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,o=e._z,h=e._w;return this._x=n*h+r*a+i*o-s*l,this._y=i*h+r*l+s*a-n*o,this._z=s*h+r*o+n*l-i*a,this._w=r*h-n*a-i*l-s*o,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let o=Math.sqrt(l),h=Math.atan2(o,a),d=Math.sin((1-e)*h)/o,f=Math.sin(e*h)/o;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class c{constructor(t=0,e=0,n=0){c.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ie.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ie.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,o=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+l*o+r*d-a*h,this.y=n+l*h+a*o-s*d,this.z=i+l*d+s*h-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=T(this.x,t.x,e.x),this.y=T(this.y,t.y,e.y),this.z=T(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=T(this.x,t,e),this.y=T(this.y,t,e),this.z=T(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(T(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $t.copy(this).projectOnVector(t),this.sub($t)}reflect(t){return this.sub($t.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(T(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$t=new M,Ie=new J,S=class c{constructor(t,e,n,i,s,r,a,l,o){c.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,o)}set(t,e,n,i,s,r,a,l,o){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],o=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],m=i[0],v=i[3],x=i[6],C=i[1],R=i[4],A=i[7],_=i[2],b=i[5],y=i[8];return s[0]=r*m+a*C+l*_,s[3]=r*v+a*R+l*b,s[6]=r*x+a*A+l*y,s[1]=o*m+h*C+d*_,s[4]=o*v+h*R+d*b,s[7]=o*x+h*A+d*y,s[2]=f*m+u*C+p*_,s[5]=f*v+u*R+p*b,s[8]=f*x+u*A+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8];return e*r*h-e*a*o-n*s*h+n*a*l+i*s*o-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8],d=h*r-a*o,f=a*l-h*s,u=o*s-r*l,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=d*m,t[1]=(i*o-h*n)*m,t[2]=(a*n-i*r)*m,t[3]=f*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=u*m,t[7]=(n*l-o*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(n*l,n*o,-n*(l*r+o*a)+r+t,-i*o,i*l,-i*(-o*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kt.makeScale(t,e)),this}rotate(t){return this.premultiply(Kt.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kt.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kt=new S;function ue(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}var Pe={};function de(c){c in Pe||(Pe[c]=!0,console.warn(c))}var Le=new S().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),De=new S().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gn(){let c={enabled:!0,workingColorSpace:le,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ut&&(i.r=Z(i.r),i.g=Z(i.g),i.b=Z(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ut&&(i.r=ct(i.r),i.g=ct(i.g),i.b=ct(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===be?ce:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return de("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),c.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return de("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),c.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return c.define({[le]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Le,fromXYZ:De,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:z},outputColorSpaceConfig:{drawingBufferColorSpace:z}},[z]:{primaries:t,whitePoint:n,transfer:Ut,toXYZ:Le,fromXYZ:De,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:z}}}),c}var B=gn();function Z(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function ct(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var rt,Ft=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rt===void 0&&(rt=ue("canvas")),rt.width=t.width,rt.height=t.height;let i=rt.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=rt}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ue("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Z(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Z(e[n]/255)*255):e[n]=Z(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_n=0,Ot=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=Jt(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Qt(i[r].image)):s.push(Qt(i[r]))}else s=Qt(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Qt(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?Ft.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xn=0,jt=new M,ht=class c extends _t{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,n=ft,i=ft,s=Ve,r=He,a=We,l=Ge,o=c.DEFAULT_ANISOTROPY,h=be){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=Jt(),this.name="",this.source=new Ot(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new S,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jt).x}get height(){return this.source.getSize(jt).y}get depth(){return this.source.getSize(jt).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Se)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ie:t.x=t.x-Math.floor(t.x);break;case ft:t.x=t.x<0?0:1;break;case se:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ie:t.y=t.y-Math.floor(t.y);break;case ft:t.y=t.y<0?0:1;break;case se:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ht.DEFAULT_IMAGE=null;ht.DEFAULT_MAPPING=Se;ht.DEFAULT_ANISOTROPY=1;var q=class c{constructor(t,e,n,i,s,r,a,l,o,h,d,f,u,p,m,v){c.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,o,h,d,f,u,p,m,v)}set(t,e,n,i,s,r,a,l,o,h,d,f,u,p,m,v){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=l,x[2]=o,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=p,x[11]=m,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/at.setFromMatrixColumn(t,0).length(),s=1/at.setFromMatrixColumn(t,1).length(),r=1/at.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),o=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=r*h,u=r*d,p=a*h,m=a*d;e[0]=l*h,e[4]=-l*d,e[8]=o,e[1]=u+p*o,e[5]=f-m*o,e[9]=-a*l,e[2]=m-f*o,e[6]=p+u*o,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=o*h,m=o*d;e[0]=f+m*a,e[4]=p*a-u,e[8]=r*o,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=m+f*a,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=o*h,m=o*d;e[0]=f-m*a,e[4]=-r*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=m-f*a,e[2]=-r*o,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,u=r*d,p=a*h,m=a*d;e[0]=l*h,e[4]=p*o-u,e[8]=f*o+m,e[1]=l*d,e[5]=m*o+f,e[9]=u*o-p,e[2]=-o,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,u=r*o,p=a*l,m=a*o;e[0]=l*h,e[4]=m-f*d,e[8]=p*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-o*h,e[6]=u*d+p,e[10]=f-m*d}else if(t.order==="XZY"){let f=r*l,u=r*o,p=a*l,m=a*o;e[0]=l*h,e[4]=-d,e[8]=o*h,e[1]=f*d+m,e[5]=r*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vn,t,yn)}lookAt(t,e,n){let i=this.elements;return F.subVectors(t,e),F.lengthSq()===0&&(F.z=1),F.normalize(),$.crossVectors(n,F),$.lengthSq()===0&&(Math.abs(n.z)===1?F.x+=1e-4:F.z+=1e-4,F.normalize(),$.crossVectors(n,F)),$.normalize(),Rt.crossVectors(F,$),i[0]=$.x,i[4]=Rt.x,i[8]=F.x,i[1]=$.y,i[5]=Rt.y,i[9]=F.y,i[2]=$.z,i[6]=Rt.z,i[10]=F.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],o=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],m=n[6],v=n[10],x=n[14],C=n[3],R=n[7],A=n[11],_=n[15],b=i[0],y=i[4],D=i[8],V=i[12],N=i[1],W=i[5],X=i[9],H=i[13],st=i[2],St=i[6],bt=i[10],Et=i[14],Tt=i[3],At=i[7],wt=i[11],Ct=i[15];return s[0]=r*b+a*N+l*st+o*Tt,s[4]=r*y+a*W+l*St+o*At,s[8]=r*D+a*X+l*bt+o*wt,s[12]=r*V+a*H+l*Et+o*Ct,s[1]=h*b+d*N+f*st+u*Tt,s[5]=h*y+d*W+f*St+u*At,s[9]=h*D+d*X+f*bt+u*wt,s[13]=h*V+d*H+f*Et+u*Ct,s[2]=p*b+m*N+v*st+x*Tt,s[6]=p*y+m*W+v*St+x*At,s[10]=p*D+m*X+v*bt+x*wt,s[14]=p*V+m*H+v*Et+x*Ct,s[3]=C*b+R*N+A*st+_*Tt,s[7]=C*y+R*W+A*St+_*At,s[11]=C*D+R*X+A*bt+_*wt,s[15]=C*V+R*H+A*Et+_*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],o=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],m=t[7],v=t[11],x=t[15];return p*(+s*l*d-i*o*d-s*a*f+n*o*f+i*a*u-n*l*u)+m*(+e*l*u-e*o*f+s*r*f-i*r*u+i*o*h-s*l*h)+v*(+e*o*d-e*a*u-s*r*d+n*r*u+s*a*h-n*o*h)+x*(-i*a*h-e*l*d+e*a*f+i*r*d-n*r*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],m=t[13],v=t[14],x=t[15],C=d*v*o-m*f*o+m*l*u-a*v*u-d*l*x+a*f*x,R=p*f*o-h*v*o-p*l*u+r*v*u+h*l*x-r*f*x,A=h*m*o-p*d*o+p*a*u-r*m*u-h*a*x+r*d*x,_=p*d*l-h*m*l-p*a*f+r*m*f+h*a*v-r*d*v,b=e*C+n*R+i*A+s*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/b;return t[0]=C*y,t[1]=(m*f*s-d*v*s-m*i*u+n*v*u+d*i*x-n*f*x)*y,t[2]=(a*v*s-m*l*s+m*i*o-n*v*o-a*i*x+n*l*x)*y,t[3]=(d*l*s-a*f*s-d*i*o+n*f*o+a*i*u-n*l*u)*y,t[4]=R*y,t[5]=(h*v*s-p*f*s+p*i*u-e*v*u-h*i*x+e*f*x)*y,t[6]=(p*l*s-r*v*s-p*i*o+e*v*o+r*i*x-e*l*x)*y,t[7]=(r*f*s-h*l*s+h*i*o-e*f*o-r*i*u+e*l*u)*y,t[8]=A*y,t[9]=(p*d*s-h*m*s-p*n*u+e*m*u+h*n*x-e*d*x)*y,t[10]=(r*m*s-p*a*s+p*n*o-e*m*o-r*n*x+e*a*x)*y,t[11]=(h*a*s-r*d*s-h*n*o+e*d*o+r*n*u-e*a*u)*y,t[12]=_*y,t[13]=(h*m*i-p*d*i+p*n*f-e*m*f-h*n*v+e*d*v)*y,t[14]=(p*a*i-r*m*i-p*n*l+e*m*l+r*n*v-e*a*v)*y,t[15]=(r*d*i-h*a*i+h*n*l-e*d*l-r*n*f+e*a*f)*y,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,o=s*r,h=s*a;return this.set(o*r+n,o*a-i*l,o*l+i*a,0,o*a+i*l,h*a+n,h*l-i*r,0,o*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,o=s+s,h=r+r,d=a+a,f=s*o,u=s*h,p=s*d,m=r*h,v=r*d,x=a*d,C=l*o,R=l*h,A=l*d,_=n.x,b=n.y,y=n.z;return i[0]=(1-(m+x))*_,i[1]=(u+A)*_,i[2]=(p-R)*_,i[3]=0,i[4]=(u-A)*b,i[5]=(1-(f+x))*b,i[6]=(v+C)*b,i[7]=0,i[8]=(p+R)*y,i[9]=(v-C)*y,i[10]=(1-(f+m))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=at.set(i[0],i[1],i[2]).length(),r=at.set(i[4],i[5],i[6]).length(),a=at.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],G.copy(this);let o=1/s,h=1/r,d=1/a;return G.elements[0]*=o,G.elements[1]*=o,G.elements[2]*=o,G.elements[4]*=h,G.elements[5]*=h,G.elements[6]*=h,G.elements[8]*=d,G.elements[9]*=d,G.elements[10]*=d,e.setFromRotationMatrix(G),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=pt,l=!1){let o=this.elements,h=2*s/(e-t),d=2*s/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(a===pt)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===he)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=d,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=pt,l=!1){let o=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(a===pt)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===he)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=d,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},at=new M,G=new q,vn=new M(0,0,0),yn=new M(1,1,1),$=new M,Rt=new M,F=new M,Ue=new q,Ne=new J,xt=class c{constructor(t=0,e=0,n=0,i=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],o=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(T(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-T(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(T(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-T(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(T(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-T(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ue.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ue,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ne.setFromEuler(this),this.setFromQuaternion(Ne,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xt.DEFAULT_ORDER="XYZ";var Bt=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mn=0,Fe=new M,ot=new J,Y=new q,It=new M,dt=new M,Sn=new M,bn=new J,Oe=new M(1,0,0),Be=new M(0,1,0),ze=new M(0,0,1),ke={type:"added"},En={type:"removed"},lt={type:"childadded",child:null},te={type:"childremoved",child:null},et=class c extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mn++}),this.uuid=Jt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new M,e=new xt,n=new J,i=new M(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new S}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ot.setFromAxisAngle(t,e),this.quaternion.multiply(ot),this}rotateOnWorldAxis(t,e){return ot.setFromAxisAngle(t,e),this.quaternion.premultiply(ot),this}rotateX(t){return this.rotateOnAxis(Oe,t)}rotateY(t){return this.rotateOnAxis(Be,t)}rotateZ(t){return this.rotateOnAxis(ze,t)}translateOnAxis(t,e){return Fe.copy(t).applyQuaternion(this.quaternion),this.position.add(Fe.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oe,t)}translateY(t){return this.translateOnAxis(Be,t)}translateZ(t){return this.translateOnAxis(ze,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Y.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?It.copy(t):It.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Y.lookAt(dt,It,this.up):Y.lookAt(It,dt,this.up),this.quaternion.setFromRotationMatrix(Y),i&&(Y.extractRotation(i.matrixWorld),ot.setFromRotationMatrix(Y),this.quaternion.premultiply(ot.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ke),lt.child=t,this.dispatchEvent(lt),lt.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(En),te.child=t,this.dispatchEvent(te),te.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Y.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Y.multiply(t.parent.matrixWorld)),t.applyMatrix4(Y),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ke),lt.child=t,this.dispatchEvent(lt),lt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,t,Sn),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,bn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,h=l.length;o<h;o++){let d=l[o];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),o=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let o in a){let h=a[o];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};et.DEFAULT_UP=new M(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},K={h:0,s:0,l:0},Pt={h:0,s:0,l:0};function ee(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var I=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=z){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,B.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=B.workingColorSpace){return this.r=t,this.g=e,this.b=n,B.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=B.workingColorSpace){if(t=Te(t,1),e=T(e,0,1),n=T(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ee(r,s,t+1/3),this.g=ee(r,s,t),this.b=ee(r,s,t-1/3)}return B.colorSpaceToWorking(this,i),this}setStyle(t,e=z){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=z){let n=qe[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Z(t.r),this.g=Z(t.g),this.b=Z(t.b),this}copyLinearToSRGB(t){return this.r=ct(t.r),this.g=ct(t.g),this.b=ct(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=z){return B.workingToColorSpace(L.copy(this),t),Math.round(T(L.r*255,0,255))*65536+Math.round(T(L.g*255,0,255))*256+Math.round(T(L.b*255,0,255))}getHexString(t=z){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=B.workingColorSpace){B.workingToColorSpace(L.copy(this),e);let n=L.r,i=L.g,s=L.b,r=Math.max(n,i,s),a=Math.min(n,i,s),l,o,h=(a+r)/2;if(a===r)l=0,o=0;else{let d=r-a;switch(o=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=o,t.l=h,t}getRGB(t,e=B.workingColorSpace){return B.workingToColorSpace(L.copy(this),e),t.r=L.r,t.g=L.g,t.b=L.b,t}getStyle(t=z){B.workingToColorSpace(L.copy(this),t);let e=L.r,n=L.g,i=L.b;return t!==z?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(K),this.setHSL(K.h+t,K.s+e,K.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(K),t.getHSL(Pt);let n=mt(K.h,Pt.h,e),i=mt(K.s,Pt.s,e),s=mt(K.l,Pt.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},L=new I;I.NAMES=qe;function Ye(c){let t={};for(let e in c){t[e]={};for(let n in c[e]){let i=c[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function U(c){let t={};for(let e=0;e<c.length;e++){let n=Ye(c[e]);for(let i in n)t[i]=n[i]}return t}var vt=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}};var zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,l=s-1,o;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),o=n[i]-r,o<0)a=i+1;else if(o>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],f=n[i+1]-h,u=(r-h)/f;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new k:new M);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new M,i=[],s=[],r=[],a=new M,l=new q;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new M)}s[0]=new M,r[0]=new M;let o=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=o&&(o=h,n.set(1,0,0)),d<=o&&(o=d,n.set(0,1,0)),f<=o&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(T(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(T(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Tn(c,t){let e=1-c;return e*e*t}function An(c,t){return 2*(1-c)*c*t}function wn(c,t){return c*c*t}function ne(c,t,e,n){return Tn(c,t)+An(c,e)+wn(c,n)}var yt=class extends zt{constructor(t=new M,e=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new M){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ne(t,i.x,s.x,r.x),ne(t,i.y,s.y,r.y),ne(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};function Lt(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function Cn(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}var nt=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kt=class extends nt{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:re,endingEnd:re}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ae:s=t,a=2*e-n;break;case oe:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ae:r=t,l=2*n-e;break;case oe:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let o=(n-e)*.5,h=this.valueSize;this._weightPrev=o/(e-a),this._weightNext=o/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),m=p*p,v=m*p,x=-f*v+2*f*m-f*p,C=(1+f)*v+(-1.5-2*f)*m+(-.5+f)*p+1,R=(-1-u)*v+(1.5+u)*m+.5*p,A=u*v-u*m;for(let _=0;_!==a;++_)s[_]=x*r[h+_]+C*r[o+_]+R*r[l+_]+A*r[d+_];return s}},Vt=class extends nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)s[f]=r[o+f]*d+r[l+f]*h;return s}},Ht=class extends nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},O=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lt(e,this.TimeBufferType),this.values=Lt(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lt(t.times,Array),values:Lt(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ht(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vt(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kt(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gt:e=this.InterpolantFactoryMethodDiscrete;break;case Nt:e=this.InterpolantFactoryMethodLinear;break;case Dt:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gt;case this.InterpolantFactoryMethodLinear:return Nt;case this.InterpolantFactoryMethodSmooth:return Dt}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&Cn(i))for(let a=0,l=i.length;a!==l;++a){let o=i[a];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dt,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=t[a],h=t[a+1];if(o!==h&&(a!==1||o!==t[0]))if(i)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let m=e[d+p];if(m!==e[f+p]||m!==e[u+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*n,f=r*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,l=r*n,o=0;o!==n;++o)e[l+o]=e[a+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};O.prototype.ValueTypeName="";O.prototype.TimeBufferType=Float32Array;O.prototype.ValueBufferType=Float32Array;O.prototype.DefaultInterpolation=Nt;var Q=class extends O{constructor(t,e,n){super(t,e,n)}};Q.prototype.ValueTypeName="bool";Q.prototype.ValueBufferType=Array;Q.prototype.DefaultInterpolation=gt;Q.prototype.InterpolantFactoryMethodLinear=void 0;Q.prototype.InterpolantFactoryMethodSmooth=void 0;var Gt=class extends O{constructor(t,e,n,i){super(t,e,n,i)}};Gt.prototype.ValueTypeName="color";var Wt=class extends O{constructor(t,e,n,i){super(t,e,n,i)}};Wt.prototype.ValueTypeName="number";var Xt=class extends nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),o=t*a;for(let h=o+a;o!==h;o+=4)J.slerpFlat(s,0,r,o-a,r,o,l);return s}},Mt=class extends O{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Xt(this.times,this.values,this.getValueSize(),t)}};Mt.prototype.ValueTypeName="quaternion";Mt.prototype.InterpolantFactoryMethodSmooth=void 0;var j=class extends O{constructor(t,e,n){super(t,e,n)}};j.prototype.ValueTypeName="string";j.prototype.ValueBufferType=Array;j.prototype.DefaultInterpolation=gt;j.prototype.InterpolantFactoryMethodLinear=void 0;j.prototype.InterpolantFactoryMethodSmooth=void 0;var qt=class extends O{constructor(t,e,n,i){super(t,e,n,i)}};qt.prototype.ValueTypeName="vector";var Yt=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,l,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return o.push(h,d),this},this.removeHandler=function(h){let d=o.indexOf(h);return d!==-1&&o.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=o.length;d<f;d+=2){let u=o[d],p=o[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ze=new Yt,Zt=class{constructor(t){this.manager=t!==void 0?t:Ze,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zt.DEFAULT_MATERIAL_NAME="__DEFAULT";var we="\\[\\]\\.:\\/",Rn=new RegExp("["+we+"]","g"),Ce="[^"+we+"]",In="[^"+we.replace("\\.","")+"]",Pn=/((?:WC+[\/:])*)/.source.replace("WC",Ce),Ln=/(WCOD+)?/.source.replace("WCOD",In),Dn=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ce),Un=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ce),Nn=new RegExp("^"+Pn+Ln+Dn+Un+"$"),Fn=["material","materials","bones","map"],fe=class{constructor(t,e,n){let i=n||w.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},w=class c{constructor(t,e,n){this.path=e,this.parsedPath=n||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,n):new c(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rn,"")}static parseTrackName(t){let e=Nn.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Fn.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[i];if(r===void 0){let o=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};w.Composite=fe;w.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};w.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};w.prototype.GetterByBindingType=[w.prototype._getValue_direct,w.prototype._getValue_array,w.prototype._getValue_arrayElement,w.prototype._getValue_toArray];w.prototype.SetterByBindingTypeAndVersioning=[[w.prototype._setValue_direct,w.prototype._setValue_direct_setNeedsUpdate,w.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[w.prototype._setValue_array,w.prototype._setValue_array_setNeedsUpdate,w.prototype._setValue_array_setMatrixWorldNeedsUpdate],[w.prototype._setValue_arrayElement,w.prototype._setValue_arrayElement_setNeedsUpdate,w.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[w.prototype._setValue_fromArray,w.prototype._setValue_fromArray_setNeedsUpdate,w.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xr=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var On=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bn=`#ifdef USE_ALPHAHASH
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
#endif`,zn=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kn=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vn=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hn=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gn=`#ifdef USE_AOMAP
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
#endif`,Wn=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xn=`#ifdef USE_BATCHING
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
#endif`,qn=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yn=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zn=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jn=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$n=`#ifdef USE_IRIDESCENCE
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
#endif`,Kn=`#ifdef USE_BUMPMAP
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
#endif`,Qn=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jn=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ti=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ei=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ni=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ii=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,si=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ri=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ai=`#define PI 3.141592653589793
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
} // validated`,oi=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,li=`vec3 transformedNormal = objectNormal;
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
#endif`,ci=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hi=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ui=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,di=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fi="gl_FragColor = linearToOutputTexel( gl_FragColor );",pi=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mi=`#ifdef USE_ENVMAP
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
#endif`,gi=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_i=`#ifdef USE_ENVMAP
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
#endif`,xi=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vi=`#ifdef USE_ENVMAP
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
#endif`,yi=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mi=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Si=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bi=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ei=`#ifdef USE_GRADIENTMAP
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
}`,Ti=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ai=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wi=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ci=`uniform bool receiveShadow;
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
#endif`,Ri=`#ifdef USE_ENVMAP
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
#endif`,Ii=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pi=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Li=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Di=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ui=`PhysicalMaterial material;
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
#endif`,Ni=`struct PhysicalMaterial {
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
}`,Fi=`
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
#endif`,Oi=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bi=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zi=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ki=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vi=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hi=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gi=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wi=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xi=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qi=`#if defined( USE_POINTS_UV )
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
#endif`,Yi=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zi=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ji=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$i=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ki=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qi=`#ifdef USE_MORPHTARGETS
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
#endif`,ji=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ts=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,es=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ns=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,is=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ss=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rs=`#ifdef USE_NORMALMAP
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
#endif`,as=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,os=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ls=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cs=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hs=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,us=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ds=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fs=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ps=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ms=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gs=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_s=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ys=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ms=`float getShadowMask() {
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
}`,Ss=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bs=`#ifdef USE_SKINNING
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
#endif`,Es=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ts=`#ifdef USE_SKINNING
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
#endif`,As=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ws=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rs=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Is=`#ifdef USE_TRANSMISSION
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
#endif`,Ps=`#ifdef USE_TRANSMISSION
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
#endif`,Ls=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ds=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Us=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ns=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fs=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Os=`uniform sampler2D t2D;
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
}`,Bs=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zs=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ks=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vs=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hs=`#include <common>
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
}`,Gs=`#if DEPTH_PACKING == 3200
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
}`,Ws=`#define DISTANCE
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
}`,Xs=`#define DISTANCE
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
}`,qs=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ys=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zs=`uniform float scale;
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
}`,Js=`uniform vec3 diffuse;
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
}`,$s=`#include <common>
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
}`,Ks=`uniform vec3 diffuse;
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
}`,Qs=`#define LAMBERT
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
}`,js=`#define LAMBERT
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
}`,tr=`#define MATCAP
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
}`,er=`#define MATCAP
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
}`,nr=`#define NORMAL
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
}`,ir=`#define NORMAL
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
}`,sr=`#define PHONG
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
}`,rr=`#define PHONG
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
}`,ar=`#define STANDARD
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
}`,or=`#define STANDARD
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
}`,lr=`#define TOON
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
}`,cr=`#define TOON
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
}`,hr=`uniform float size;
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
}`,ur=`uniform vec3 diffuse;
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
}`,dr=`#include <common>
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
}`,fr=`uniform vec3 color;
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
}`,pr=`uniform float rotation;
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
}`,mr=`uniform vec3 diffuse;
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
}`,E={alphahash_fragment:On,alphahash_pars_fragment:Bn,alphamap_fragment:zn,alphamap_pars_fragment:kn,alphatest_fragment:Vn,alphatest_pars_fragment:Hn,aomap_fragment:Gn,aomap_pars_fragment:Wn,batching_pars_vertex:Xn,batching_vertex:qn,begin_vertex:Yn,beginnormal_vertex:Zn,bsdfs:Jn,iridescence_fragment:$n,bumpmap_pars_fragment:Kn,clipping_planes_fragment:Qn,clipping_planes_pars_fragment:jn,clipping_planes_pars_vertex:ti,clipping_planes_vertex:ei,color_fragment:ni,color_pars_fragment:ii,color_pars_vertex:si,color_vertex:ri,common:ai,cube_uv_reflection_fragment:oi,defaultnormal_vertex:li,displacementmap_pars_vertex:ci,displacementmap_vertex:hi,emissivemap_fragment:ui,emissivemap_pars_fragment:di,colorspace_fragment:fi,colorspace_pars_fragment:pi,envmap_fragment:mi,envmap_common_pars_fragment:gi,envmap_pars_fragment:_i,envmap_pars_vertex:xi,envmap_physical_pars_fragment:Ri,envmap_vertex:vi,fog_vertex:yi,fog_pars_vertex:Mi,fog_fragment:Si,fog_pars_fragment:bi,gradientmap_pars_fragment:Ei,lightmap_pars_fragment:Ti,lights_lambert_fragment:Ai,lights_lambert_pars_fragment:wi,lights_pars_begin:Ci,lights_toon_fragment:Ii,lights_toon_pars_fragment:Pi,lights_phong_fragment:Li,lights_phong_pars_fragment:Di,lights_physical_fragment:Ui,lights_physical_pars_fragment:Ni,lights_fragment_begin:Fi,lights_fragment_maps:Oi,lights_fragment_end:Bi,logdepthbuf_fragment:zi,logdepthbuf_pars_fragment:ki,logdepthbuf_pars_vertex:Vi,logdepthbuf_vertex:Hi,map_fragment:Gi,map_pars_fragment:Wi,map_particle_fragment:Xi,map_particle_pars_fragment:qi,metalnessmap_fragment:Yi,metalnessmap_pars_fragment:Zi,morphinstance_vertex:Ji,morphcolor_vertex:$i,morphnormal_vertex:Ki,morphtarget_pars_vertex:Qi,morphtarget_vertex:ji,normal_fragment_begin:ts,normal_fragment_maps:es,normal_pars_fragment:ns,normal_pars_vertex:is,normal_vertex:ss,normalmap_pars_fragment:rs,clearcoat_normal_fragment_begin:as,clearcoat_normal_fragment_maps:os,clearcoat_pars_fragment:ls,iridescence_pars_fragment:cs,opaque_fragment:hs,packing:us,premultiplied_alpha_fragment:ds,project_vertex:fs,dithering_fragment:ps,dithering_pars_fragment:ms,roughnessmap_fragment:gs,roughnessmap_pars_fragment:_s,shadowmap_pars_fragment:xs,shadowmap_pars_vertex:vs,shadowmap_vertex:ys,shadowmask_pars_fragment:Ms,skinbase_vertex:Ss,skinning_pars_vertex:bs,skinning_vertex:Es,skinnormal_vertex:Ts,specularmap_fragment:As,specularmap_pars_fragment:ws,tonemapping_fragment:Cs,tonemapping_pars_fragment:Rs,transmission_fragment:Is,transmission_pars_fragment:Ps,uv_pars_fragment:Ls,uv_pars_vertex:Ds,uv_vertex:Us,worldpos_vertex:Ns,background_vert:Fs,background_frag:Os,backgroundCube_vert:Bs,backgroundCube_frag:zs,cube_vert:ks,cube_frag:Vs,depth_vert:Hs,depth_frag:Gs,distanceRGBA_vert:Ws,distanceRGBA_frag:Xs,equirect_vert:qs,equirect_frag:Ys,linedashed_vert:Zs,linedashed_frag:Js,meshbasic_vert:$s,meshbasic_frag:Ks,meshlambert_vert:Qs,meshlambert_frag:js,meshmatcap_vert:tr,meshmatcap_frag:er,meshnormal_vert:nr,meshnormal_frag:ir,meshphong_vert:sr,meshphong_frag:rr,meshphysical_vert:ar,meshphysical_frag:or,meshtoon_vert:lr,meshtoon_frag:cr,points_vert:hr,points_frag:ur,shadow_vert:dr,shadow_frag:fr,sprite_vert:pr,sprite_frag:mr},g={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new S},alphaMap:{value:null},alphaMapTransform:{value:new S},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new S}},envmap:{envMap:{value:null},envMapRotation:{value:new S},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new S}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new S}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new S},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new S},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new S},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new S}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new S}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new S}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new S},alphaTest:{value:0},uvTransform:{value:new S}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new S},alphaMap:{value:null},alphaMapTransform:{value:new S},alphaTest:{value:0}}},Je={basic:{uniforms:U([g.common,g.specularmap,g.envmap,g.aomap,g.lightmap,g.fog]),vertexShader:E.meshbasic_vert,fragmentShader:E.meshbasic_frag},lambert:{uniforms:U([g.common,g.specularmap,g.envmap,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.fog,g.lights,{emissive:{value:new I(0)}}]),vertexShader:E.meshlambert_vert,fragmentShader:E.meshlambert_frag},phong:{uniforms:U([g.common,g.specularmap,g.envmap,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.fog,g.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30}}]),vertexShader:E.meshphong_vert,fragmentShader:E.meshphong_frag},standard:{uniforms:U([g.common,g.envmap,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.roughnessmap,g.metalnessmap,g.fog,g.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:E.meshphysical_vert,fragmentShader:E.meshphysical_frag},toon:{uniforms:U([g.common,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.gradientmap,g.fog,g.lights,{emissive:{value:new I(0)}}]),vertexShader:E.meshtoon_vert,fragmentShader:E.meshtoon_frag},matcap:{uniforms:U([g.common,g.bumpmap,g.normalmap,g.displacementmap,g.fog,{matcap:{value:null}}]),vertexShader:E.meshmatcap_vert,fragmentShader:E.meshmatcap_frag},points:{uniforms:U([g.points,g.fog]),vertexShader:E.points_vert,fragmentShader:E.points_frag},dashed:{uniforms:U([g.common,g.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:E.linedashed_vert,fragmentShader:E.linedashed_frag},depth:{uniforms:U([g.common,g.displacementmap]),vertexShader:E.depth_vert,fragmentShader:E.depth_frag},normal:{uniforms:U([g.common,g.bumpmap,g.normalmap,g.displacementmap,{opacity:{value:1}}]),vertexShader:E.meshnormal_vert,fragmentShader:E.meshnormal_frag},sprite:{uniforms:U([g.sprite,g.fog]),vertexShader:E.sprite_vert,fragmentShader:E.sprite_frag},background:{uniforms:{uvTransform:{value:new S},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:E.background_vert,fragmentShader:E.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new S}},vertexShader:E.backgroundCube_vert,fragmentShader:E.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:E.cube_vert,fragmentShader:E.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:E.equirect_vert,fragmentShader:E.equirect_frag},distanceRGBA:{uniforms:U([g.common,g.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:E.distanceRGBA_vert,fragmentShader:E.distanceRGBA_frag},shadow:{uniforms:U([g.lights,g.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:E.shadow_vert,fragmentShader:E.shadow_frag}};Je.physical={uniforms:U([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new S},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new S},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new S},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new S},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new S},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new S},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new S},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new S},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new S},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new S},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new S},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new S}}]),vertexShader:E.meshphysical_vert,fragmentShader:E.meshphysical_frag};var it=(1+Math.sqrt(5))/2,ut=1/it,ed=[new M(-it,ut,0),new M(it,ut,0),new M(-ut,0,it),new M(ut,0,it),new M(0,it,-ut),new M(0,it,ut),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);var rd={[pe]:me,[ge]:ye,[xe]:Me,[_e]:ve,[me]:pe,[ye]:ge,[Me]:xe,[ve]:_e};var $e=[[-142.11,-80],[-132.63,-80],[-123.16,-80],[-113.68,-80],[-104.21,-80],[-94.74,-80],[-85.26,-80],[-47.37,-80],[-28.42,-80],[-18.95,-80],[-9.47,-80],[0,-80],[9.47,-80],[18.95,-80],[28.42,-80],[37.89,-80],[47.37,-80],[56.84,-80],[66.32,-80],[75.79,-80],[85.26,-80],[94.74,-80],[104.21,-80],[113.68,-80],[123.16,-80],[132.63,-80],[142.11,-80],[151.58,-80],[-155.45,-78.35],[-147.27,-78.35],[-139.09,-78.35],[-130.91,-78.35],[-122.73,-78.35],[-114.55,-78.35],[-106.36,-78.35],[-98.18,-78.35],[-90,-78.35],[-81.82,-78.35],[-49.09,-78.35],[-32.73,-78.35],[-24.55,-78.35],[-16.36,-78.35],[-8.18,-78.35],[0,-78.35],[8.18,-78.35],[16.36,-78.35],[24.55,-78.35],[32.73,-78.35],[40.91,-78.35],[49.09,-78.35],[57.27,-78.35],[65.45,-78.35],[73.64,-78.35],[81.82,-78.35],[90,-78.35],[98.18,-78.35],[106.36,-78.35],[114.55,-78.35],[122.73,-78.35],[130.91,-78.35],[139.09,-78.35],[147.27,-78.35],[155.45,-78.35],[163.64,-78.35],[-144,-76.7],[-136.8,-76.7],[-129.6,-76.7],[-122.4,-76.7],[-115.2,-76.7],[-108,-76.7],[-100.8,-76.7],[-93.6,-76.7],[-86.4,-76.7],[-79.2,-76.7],[-28.8,-76.7],[-21.6,-76.7],[-14.4,-76.7],[-7.2,-76.7],[0,-76.7],[7.2,-76.7],[14.4,-76.7],[21.6,-76.7],[28.8,-76.7],[36,-76.7],[43.2,-76.7],[50.4,-76.7],[57.6,-76.7],[64.8,-76.7],[72,-76.7],[79.2,-76.7],[86.4,-76.7],[93.6,-76.7],[100.8,-76.7],[108,-76.7],[115.2,-76.7],[122.4,-76.7],[129.6,-76.7],[136.8,-76.7],[144,-76.7],[151.2,-76.7],[158.4,-76.7],[-135,-75.05],[-128.57,-75.05],[-122.14,-75.05],[-115.71,-75.05],[-109.29,-75.05],[-102.86,-75.05],[-96.43,-75.05],[-90,-75.05],[-83.57,-75.05],[-77.14,-75.05],[-70.71,-75.05],[-64.29,-75.05],[-12.86,-75.05],[-6.43,-75.05],[0,-75.05],[6.43,-75.05],[12.86,-75.05],[19.29,-75.05],[25.71,-75.05],[32.14,-75.05],[38.57,-75.05],[45,-75.05],[51.43,-75.05],[57.86,-75.05],[64.29,-75.05],[70.71,-75.05],[77.14,-75.05],[83.57,-75.05],[90,-75.05],[96.43,-75.05],[102.86,-75.05],[109.29,-75.05],[115.71,-75.05],[122.14,-75.05],[128.57,-75.05],[135,-75.05],[141.43,-75.05],[147.86,-75.05],[154.29,-75.05],[160.71,-75.05],[-121.94,-73.4],[-98.71,-73.4],[-92.9,-73.4],[-87.1,-73.4],[-69.68,-73.4],[-63.87,-73.4],[-11.61,-73.4],[-5.81,-73.4],[0,-73.4],[5.81,-73.4],[11.61,-73.4],[17.42,-73.4],[23.23,-73.4],[29.03,-73.4],[34.84,-73.4],[40.65,-73.4],[46.45,-73.4],[52.26,-73.4],[58.06,-73.4],[63.87,-73.4],[69.68,-73.4],[75.48,-73.4],[81.29,-73.4],[87.1,-73.4],[92.9,-73.4],[98.71,-73.4],[104.52,-73.4],[110.32,-73.4],[116.13,-73.4],[121.94,-73.4],[127.74,-73.4],[133.55,-73.4],[139.35,-73.4],[145.16,-73.4],[150.97,-73.4],[156.77,-73.4],[162.58,-73.4],[168.39,-73.4],[-74.12,-71.75],[-68.82,-71.75],[-63.53,-71.75],[-10.59,-71.75],[-5.29,-71.75],[0,-71.75],[5.29,-71.75],[10.59,-71.75],[15.88,-71.75],[21.18,-71.75],[26.47,-71.75],[31.76,-71.75],[37.06,-71.75],[42.35,-71.75],[47.65,-71.75],[52.94,-71.75],[58.24,-71.75],[63.53,-71.75],[74.12,-71.75],[79.41,-71.75],[84.71,-71.75],[90,-71.75],[95.29,-71.75],[100.59,-71.75],[105.88,-71.75],[111.18,-71.75],[116.47,-71.75],[121.76,-71.75],[127.06,-71.75],[132.35,-71.75],[137.65,-71.75],[142.94,-71.75],[148.24,-71.75],[153.53,-71.75],[158.82,-71.75],[164.12,-71.75],[169.41,-71.75],[-68.11,-70.1],[-63.24,-70.1],[14.59,-70.1],[19.46,-70.1],[34.05,-70.1],[38.92,-70.1],[43.78,-70.1],[48.65,-70.1],[53.51,-70.1],[58.38,-70.1],[63.24,-70.1],[68.11,-70.1],[77.84,-70.1],[82.7,-70.1],[87.57,-70.1],[92.43,-70.1],[97.3,-70.1],[102.16,-70.1],[107.03,-70.1],[111.89,-70.1],[116.76,-70.1],[121.62,-70.1],[126.49,-70.1],[131.35,-70.1],[136.22,-70.1],[141.08,-70.1],[145.95,-70.1],[150.81,-70.1],[155.68,-70.1],[-67.5,-68.45],[45,-68.45],[49.5,-68.45],[54,-68.45],[58.5,-68.45],[63,-68.45],[67.5,-68.45],[81,-68.45],[85.5,-68.45],[90,-68.45],[94.5,-68.45],[99,-68.45],[103.5,-68.45],[108,-68.45],[112.5,-68.45],[117,-68.45],[121.5,-68.45],[126,-68.45],[130.5,-68.45],[135,-68.45],[139.5,-68.45],[144,-68.45],[148.5,-68.45],[-66.98,-66.8],[54.42,-66.8],[87.91,-66.8],[104.65,-66.8],[113.02,-66.8],[125.58,-66.8],[129.77,-66.8],[133.95,-66.8],[-62.61,-65.15],[-57.53,-63.5],[-69.68,-55.25],[-71.16,-53.6],[-68.37,-53.6],[-72.54,-51.95],[-69.85,-51.95],[-59.1,-51.95],[-73.81,-50.3],[-71.22,-50.3],[-75,-48.65],[-72.5,-48.65],[-70,-48.65],[-67.5,-48.65],[-73.69,-47],[-71.28,-47],[-68.86,-47],[-74.12,-45.35],[-71.76,-45.35],[-69.41,-45.35],[-67.06,-45.35],[168.24,-45.35],[170.59,-45.35],[-72.91,-43.7],[-70.63,-43.7],[-68.35,-43.7],[-66.08,-43.7],[170.89,-43.7],[-73.33,-42.05],[-71.11,-42.05],[-68.89,-42.05],[-66.67,-42.05],[146.67,-42.05],[173.33,-42.05],[-73.73,-40.4],[-71.57,-40.4],[-69.4,-40.4],[-67.23,-40.4],[-65.06,-40.4],[-62.89,-40.4],[175.66,-40.4],[-72,-38.75],[-69.88,-38.75],[-67.76,-38.75],[-65.65,-38.75],[-63.53,-38.75],[-61.41,-38.75],[146.12,-38.75],[175.76,-38.75],[177.88,-38.75],[-72.41,-37.1],[-70.34,-37.1],[-68.28,-37.1],[-66.21,-37.1],[-64.14,-37.1],[-62.07,-37.1],[-60,-37.1],[-57.93,-37.1],[140.69,-37.1],[142.76,-37.1],[144.83,-37.1],[146.9,-37.1],[148.97,-37.1],[175.86,-37.1],[-70.79,-35.45],[-68.76,-35.45],[-66.74,-35.45],[-64.72,-35.45],[-62.7,-35.45],[-60.67,-35.45],[-58.65,-35.45],[139.55,-35.45],[141.57,-35.45],[143.6,-35.45],[145.62,-35.45],[147.64,-35.45],[149.66,-35.45],[173.93,-35.45],[-70.61,-33.8],[-68.62,-33.8],[-66.63,-33.8],[-64.64,-33.8],[-62.65,-33.8],[-60.66,-33.8],[-58.67,-33.8],[-56.69,-33.8],[-54.7,-33.8],[18.9,-33.8],[20.88,-33.8],[22.87,-33.8],[24.86,-33.8],[116.35,-33.8],[118.34,-33.8],[120.33,-33.8],[122.32,-33.8],[136.24,-33.8],[138.23,-33.8],[140.22,-33.8],[142.21,-33.8],[144.2,-33.8],[146.19,-33.8],[148.18,-33.8],[150.17,-33.8],[-71.03,-32.15],[-69.08,-32.15],[-67.14,-32.15],[-65.19,-32.15],[-63.24,-32.15],[-61.3,-32.15],[-59.35,-32.15],[-57.41,-32.15],[-55.46,-32.15],[-53.51,-32.15],[18.49,-32.15],[20.43,-32.15],[22.38,-32.15],[24.32,-32.15],[26.27,-32.15],[28.22,-32.15],[117.73,-32.15],[119.68,-32.15],[121.62,-32.15],[123.57,-32.15],[125.51,-32.15],[127.46,-32.15],[133.3,-32.15],[135.24,-32.15],[137.19,-32.15],[139.14,-32.15],[141.08,-32.15],[143.03,-32.15],[144.97,-32.15],[146.92,-32.15],[148.86,-32.15],[150.81,-32.15],[-70.85,-30.5],[-68.94,-30.5],[-67.02,-30.5],[-65.11,-30.5],[-63.19,-30.5],[-61.28,-30.5],[-59.36,-30.5],[-57.45,-30.5],[-55.53,-30.5],[-53.62,-30.5],[-51.7,-30.5],[19.15,-30.5],[21.06,-30.5],[22.98,-30.5],[24.89,-30.5],[26.81,-30.5],[28.72,-30.5],[116.81,-30.5],[118.72,-30.5],[120.64,-30.5],[122.55,-30.5],[124.47,-30.5],[126.38,-30.5],[128.3,-30.5],[130.21,-30.5],[132.13,-30.5],[134.04,-30.5],[135.96,-30.5],[137.87,-30.5],[139.79,-30.5],[141.7,-30.5],[143.62,-30.5],[145.53,-30.5],[147.45,-30.5],[149.36,-30.5],[151.28,-30.5],[-70.68,-28.85],[-68.8,-28.85],[-66.91,-28.85],[-65.03,-28.85],[-63.14,-28.85],[-61.26,-28.85],[-59.37,-28.85],[-57.49,-28.85],[-55.6,-28.85],[-53.72,-28.85],[-51.83,-28.85],[-49.95,-28.85],[17.91,-28.85],[19.79,-28.85],[21.68,-28.85],[23.56,-28.85],[25.45,-28.85],[27.33,-28.85],[29.21,-28.85],[31.1,-28.85],[115.92,-28.85],[117.8,-28.85],[119.69,-28.85],[121.57,-28.85],[123.46,-28.85],[125.34,-28.85],[127.23,-28.85],[129.11,-28.85],[130.99,-28.85],[132.88,-28.85],[134.76,-28.85],[136.65,-28.85],[138.53,-28.85],[140.42,-28.85],[142.3,-28.85],[144.19,-28.85],[146.07,-28.85],[147.96,-28.85],[149.84,-28.85],[151.73,-28.85],[-70.52,-27.2],[-68.66,-27.2],[-66.8,-27.2],[-64.95,-27.2],[-63.09,-27.2],[-61.24,-27.2],[-59.38,-27.2],[-57.53,-27.2],[-55.67,-27.2],[-53.81,-27.2],[-51.96,-27.2],[-50.1,-27.2],[16.7,-27.2],[18.56,-27.2],[20.41,-27.2],[22.27,-27.2],[24.12,-27.2],[25.98,-27.2],[27.84,-27.2],[29.69,-27.2],[31.55,-27.2],[115.05,-27.2],[116.91,-27.2],[118.76,-27.2],[120.62,-27.2],[122.47,-27.2],[124.33,-27.2],[126.19,-27.2],[128.04,-27.2],[129.9,-27.2],[131.75,-27.2],[133.61,-27.2],[135.46,-27.2],[137.32,-27.2],[139.18,-27.2],[141.03,-27.2],[142.89,-27.2],[144.74,-27.2],[146.6,-27.2],[148.45,-27.2],[150.31,-27.2],[152.16,-27.2],[-70.36,-25.55],[-68.53,-25.55],[-66.7,-25.55],[-64.87,-25.55],[-63.05,-25.55],[-61.22,-25.55],[-59.39,-25.55],[-57.56,-25.55],[-55.74,-25.55],[-53.91,-25.55],[-52.08,-25.55],[-50.25,-25.55],[-48.43,-25.55],[15.53,-25.55],[17.36,-25.55],[19.19,-25.55],[21.02,-25.55],[22.84,-25.55],[24.67,-25.55],[26.5,-25.55],[28.32,-25.55],[30.15,-25.55],[31.98,-25.55],[114.21,-25.55],[116.04,-25.55],[117.87,-25.55],[119.7,-25.55],[121.52,-25.55],[123.35,-25.55],[125.18,-25.55],[127.01,-25.55],[128.83,-25.55],[130.66,-25.55],[132.49,-25.55],[134.31,-25.55],[136.14,-25.55],[137.97,-25.55],[139.8,-25.55],[141.62,-25.55],[143.45,-25.55],[145.28,-25.55],[147.11,-25.55],[148.93,-25.55],[150.76,-25.55],[152.59,-25.55],[-69.65,-23.9],[-67.84,-23.9],[-66.03,-23.9],[-64.22,-23.9],[-62.41,-23.9],[-60.6,-23.9],[-58.79,-23.9],[-56.98,-23.9],[-55.18,-23.9],[-53.37,-23.9],[-51.56,-23.9],[-49.75,-23.9],[-47.94,-23.9],[-46.13,-23.9],[15.38,-23.9],[17.19,-23.9],[18.99,-23.9],[20.8,-23.9],[22.61,-23.9],[24.42,-23.9],[26.23,-23.9],[28.04,-23.9],[29.85,-23.9],[31.66,-23.9],[33.47,-23.9],[35.28,-23.9],[44.32,-23.9],[46.13,-23.9],[114.87,-23.9],[116.68,-23.9],[118.49,-23.9],[120.3,-23.9],[122.11,-23.9],[123.92,-23.9],[125.73,-23.9],[127.54,-23.9],[129.35,-23.9],[131.16,-23.9],[132.96,-23.9],[134.77,-23.9],[136.58,-23.9],[138.39,-23.9],[140.2,-23.9],[142.01,-23.9],[143.82,-23.9],[145.63,-23.9],[147.44,-23.9],[149.25,-23.9],[151.06,-23.9],[-69.5,-22.25],[-67.72,-22.25],[-65.94,-22.25],[-64.16,-22.25],[-62.38,-22.25],[-60.59,-22.25],[-58.81,-22.25],[-57.03,-22.25],[-55.25,-22.25],[-53.47,-22.25],[-51.68,-22.25],[-49.9,-22.25],[-48.12,-22.25],[-46.34,-22.25],[-44.55,-22.25],[-42.77,-22.25],[16.04,-22.25],[17.82,-22.25],[19.6,-22.25],[21.39,-22.25],[23.17,-22.25],[24.95,-22.25],[26.73,-22.25],[28.51,-22.25],[30.3,-22.25],[32.08,-22.25],[33.86,-22.25],[44.55,-22.25],[46.34,-22.25],[114.06,-22.25],[115.84,-22.25],[117.62,-22.25],[119.41,-22.25],[121.19,-22.25],[122.97,-22.25],[124.75,-22.25],[126.53,-22.25],[128.32,-22.25],[130.1,-22.25],[131.88,-22.25],[133.66,-22.25],[135.45,-22.25],[137.23,-22.25],[139.01,-22.25],[140.79,-22.25],[142.57,-22.25],[144.36,-22.25],[146.14,-22.25],[147.92,-22.25],[-68.82,-20.6],[-67.06,-20.6],[-65.29,-20.6],[-63.53,-20.6],[-61.76,-20.6],[-60,-20.6],[-58.24,-20.6],[-56.47,-20.6],[-54.71,-20.6],[-52.94,-20.6],[-51.18,-20.6],[-49.41,-20.6],[-47.65,-20.6],[-45.88,-20.6],[-44.12,-20.6],[-42.35,-20.6],[-40.59,-20.6],[14.12,-20.6],[15.88,-20.6],[17.65,-20.6],[19.41,-20.6],[21.18,-20.6],[22.94,-20.6],[24.71,-20.6],[26.47,-20.6],[28.24,-20.6],[30,-20.6],[31.76,-20.6],[33.53,-20.6],[44.12,-20.6],[45.88,-20.6],[47.65,-20.6],[118.24,-20.6],[120,-20.6],[121.76,-20.6],[123.53,-20.6],[125.29,-20.6],[127.06,-20.6],[128.82,-20.6],[130.59,-20.6],[132.35,-20.6],[134.12,-20.6],[135.88,-20.6],[137.65,-20.6],[139.41,-20.6],[141.18,-20.6],[142.94,-20.6],[144.71,-20.6],[146.47,-20.6],[148.24,-20.6],[-69.9,-18.95],[-68.16,-18.95],[-66.41,-18.95],[-64.66,-18.95],[-62.91,-18.95],[-61.17,-18.95],[-59.42,-18.95],[-57.67,-18.95],[-55.92,-18.95],[-54.17,-18.95],[-52.43,-18.95],[-50.68,-18.95],[-48.93,-18.95],[-47.18,-18.95],[-45.44,-18.95],[-43.69,-18.95],[-41.94,-18.95],[-40.19,-18.95],[13.98,-18.95],[15.73,-18.95],[17.48,-18.95],[19.22,-18.95],[20.97,-18.95],[22.72,-18.95],[24.47,-18.95],[26.21,-18.95],[27.96,-18.95],[29.71,-18.95],[31.46,-18.95],[33.2,-18.95],[34.95,-18.95],[45.44,-18.95],[47.18,-18.95],[48.93,-18.95],[122.33,-18.95],[124.08,-18.95],[125.83,-18.95],[127.57,-18.95],[129.32,-18.95],[131.07,-18.95],[132.82,-18.95],[134.56,-18.95],[136.31,-18.95],[138.06,-18.95],[139.81,-18.95],[141.55,-18.95],[143.3,-18.95],[145.05,-18.95],[-70.96,-17.3],[-69.23,-17.3],[-67.5,-17.3],[-65.77,-17.3],[-64.04,-17.3],[-62.31,-17.3],[-60.58,-17.3],[-58.85,-17.3],[-57.12,-17.3],[-55.38,-17.3],[-53.65,-17.3],[-51.92,-17.3],[-50.19,-17.3],[-48.46,-17.3],[-46.73,-17.3],[-45,-17.3],[-43.27,-17.3],[-41.54,-17.3],[-39.81,-17.3],[12.12,-17.3],[13.85,-17.3],[15.58,-17.3],[17.31,-17.3],[19.04,-17.3],[20.77,-17.3],[22.5,-17.3],[24.23,-17.3],[25.96,-17.3],[27.69,-17.3],[29.42,-17.3],[31.15,-17.3],[32.88,-17.3],[34.62,-17.3],[36.35,-17.3],[38.08,-17.3],[45,-17.3],[46.73,-17.3],[48.46,-17.3],[122.88,-17.3],[124.62,-17.3],[126.35,-17.3],[128.08,-17.3],[129.81,-17.3],[131.54,-17.3],[133.27,-17.3],[135,-17.3],[136.73,-17.3],[138.46,-17.3],[141.92,-17.3],[143.65,-17.3],[145.38,-17.3],[-73.71,-15.65],[-72,-15.65],[-70.29,-15.65],[-68.57,-15.65],[-66.86,-15.65],[-65.14,-15.65],[-63.43,-15.65],[-61.71,-15.65],[-60,-15.65],[-58.29,-15.65],[-56.57,-15.65],[-54.86,-15.65],[-53.14,-15.65],[-51.43,-15.65],[-49.71,-15.65],[-48,-15.65],[-46.29,-15.65],[-44.57,-15.65],[-42.86,-15.65],[-41.14,-15.65],[-39.43,-15.65],[12,-15.65],[13.71,-15.65],[15.43,-15.65],[17.14,-15.65],[18.86,-15.65],[20.57,-15.65],[22.29,-15.65],[24,-15.65],[25.71,-15.65],[27.43,-15.65],[29.14,-15.65],[30.86,-15.65],[32.57,-15.65],[34.29,-15.65],[36,-15.65],[37.71,-15.65],[39.43,-15.65],[48,-15.65],[125.14,-15.65],[126.86,-15.65],[128.57,-15.65],[130.29,-15.65],[132,-15.65],[133.71,-15.65],[135.43,-15.65],[142.29,-15.65],[144,-15.65],[-74.72,-14],[-73.02,-14],[-71.32,-14],[-69.62,-14],[-67.92,-14],[-66.23,-14],[-64.53,-14],[-62.83,-14],[-61.13,-14],[-59.43,-14],[-57.74,-14],[-56.04,-14],[-54.34,-14],[-52.64,-14],[-50.94,-14],[-49.25,-14],[-47.55,-14],[-45.85,-14],[-44.15,-14],[-42.45,-14],[-40.75,-14],[-39.06,-14],[13.58,-14],[15.28,-14],[16.98,-14],[18.68,-14],[20.38,-14],[22.08,-14],[23.77,-14],[25.47,-14],[27.17,-14],[28.87,-14],[30.57,-14],[32.26,-14],[33.96,-14],[35.66,-14],[37.36,-14],[39.06,-14],[49.25,-14],[130.75,-14],[132.45,-14],[134.15,-14],[135.85,-14],[142.64,-14],[-76.9,-12.35],[-75.21,-12.35],[-73.52,-12.35],[-71.83,-12.35],[-70.14,-12.35],[-68.45,-12.35],[-66.76,-12.35],[-65.07,-12.35],[-63.38,-12.35],[-61.69,-12.35],[-60,-12.35],[-58.31,-12.35],[-56.62,-12.35],[-54.93,-12.35],[-53.24,-12.35],[-51.55,-12.35],[-49.86,-12.35],[-48.17,-12.35],[-46.48,-12.35],[-44.79,-12.35],[-43.1,-12.35],[-41.41,-12.35],[-39.72,-12.35],[-38.03,-12.35],[14.37,-12.35],[16.06,-12.35],[17.75,-12.35],[19.44,-12.35],[21.13,-12.35],[22.82,-12.35],[24.51,-12.35],[26.2,-12.35],[27.89,-12.35],[29.58,-12.35],[31.27,-12.35],[32.96,-12.35],[34.65,-12.35],[36.34,-12.35],[38.03,-12.35],[39.72,-12.35],[130.99,-12.35],[132.68,-12.35],[134.37,-12.35],[136.06,-12.35],[142.82,-12.35],[-77.38,-10.7],[-75.7,-10.7],[-74.02,-10.7],[-72.34,-10.7],[-70.65,-10.7],[-68.97,-10.7],[-67.29,-10.7],[-65.61,-10.7],[-63.93,-10.7],[-62.24,-10.7],[-60.56,-10.7],[-58.88,-10.7],[-57.2,-10.7],[-55.51,-10.7],[-53.83,-10.7],[-52.15,-10.7],[-50.47,-10.7],[-48.79,-10.7],[-47.1,-10.7],[-45.42,-10.7],[-43.74,-10.7],[-42.06,-10.7],[-40.37,-10.7],[-38.69,-10.7],[-37.01,-10.7],[15.14,-10.7],[16.82,-10.7],[18.5,-10.7],[20.19,-10.7],[21.87,-10.7],[23.55,-10.7],[25.23,-10.7],[26.92,-10.7],[28.6,-10.7],[30.28,-10.7],[31.96,-10.7],[33.64,-10.7],[35.33,-10.7],[37.01,-10.7],[38.69,-10.7],[40.37,-10.7],[-77.86,-9.05],[-76.19,-9.05],[-74.51,-9.05],[-72.84,-9.05],[-71.16,-9.05],[-69.49,-9.05],[-67.81,-9.05],[-66.14,-9.05],[-64.47,-9.05],[-62.79,-9.05],[-61.12,-9.05],[-59.44,-9.05],[-57.77,-9.05],[-56.09,-9.05],[-54.42,-9.05],[-52.74,-9.05],[-51.07,-9.05],[-49.4,-9.05],[-47.72,-9.05],[-46.05,-9.05],[-44.37,-9.05],[-42.7,-9.05],[-41.02,-9.05],[-39.35,-9.05],[-37.67,-9.05],[-36,-9.05],[14.23,-9.05],[15.91,-9.05],[17.58,-9.05],[19.26,-9.05],[20.93,-9.05],[22.6,-9.05],[24.28,-9.05],[25.95,-9.05],[27.63,-9.05],[29.3,-9.05],[30.98,-9.05],[32.65,-9.05],[34.33,-9.05],[36,-9.05],[37.67,-9.05],[39.35,-9.05],[124.74,-9.05],[141.49,-9.05],[143.16,-9.05],[148.19,-9.05],[-78.33,-7.4],[-76.67,-7.4],[-75,-7.4],[-73.33,-7.4],[-71.67,-7.4],[-70,-7.4],[-68.33,-7.4],[-66.67,-7.4],[-65,-7.4],[-63.33,-7.4],[-61.67,-7.4],[-60,-7.4],[-58.33,-7.4],[-56.67,-7.4],[-55,-7.4],[-53.33,-7.4],[-51.67,-7.4],[-50,-7.4],[-48.33,-7.4],[-46.67,-7.4],[-45,-7.4],[-43.33,-7.4],[-41.67,-7.4],[-40,-7.4],[-38.33,-7.4],[-36.67,-7.4],[-35,-7.4],[13.33,-7.4],[15,-7.4],[16.67,-7.4],[18.33,-7.4],[20,-7.4],[21.67,-7.4],[23.33,-7.4],[25,-7.4],[26.67,-7.4],[28.33,-7.4],[30,-7.4],[31.67,-7.4],[33.33,-7.4],[35,-7.4],[36.67,-7.4],[38.33,-7.4],[106.67,-7.4],[108.33,-7.4],[110,-7.4],[111.67,-7.4],[140,-7.4],[141.67,-7.4],[143.33,-7.4],[145,-7.4],[146.67,-7.4],[158.33,-7.4],[-80.46,-5.75],[-78.8,-5.75],[-77.14,-5.75],[-75.48,-5.75],[-73.82,-5.75],[-72.17,-5.75],[-70.51,-5.75],[-68.85,-5.75],[-67.19,-5.75],[-65.53,-5.75],[-63.87,-5.75],[-62.21,-5.75],[-60.55,-5.75],[-58.89,-5.75],[-57.24,-5.75],[-55.58,-5.75],[-53.92,-5.75],[-52.26,-5.75],[-50.6,-5.75],[-48.94,-5.75],[-47.28,-5.75],[-45.62,-5.75],[-43.96,-5.75],[-42.3,-5.75],[-40.65,-5.75],[-38.99,-5.75],[-37.33,-5.75],[-35.67,-5.75],[12.44,-5.75],[14.1,-5.75],[15.76,-5.75],[17.42,-5.75],[19.08,-5.75],[20.74,-5.75],[22.4,-5.75],[24.06,-5.75],[25.71,-5.75],[27.37,-5.75],[29.03,-5.75],[30.69,-5.75],[32.35,-5.75],[34.01,-5.75],[35.67,-5.75],[37.33,-5.75],[105.35,-5.75],[138.53,-5.75],[140.18,-5.75],[141.84,-5.75],[143.5,-5.75],[145.16,-5.75],[148.48,-5.75],[150.14,-5.75],[155.12,-5.75],[-80.46,-4.1],[-78.8,-4.1],[-77.14,-4.1],[-75.48,-4.1],[-73.82,-4.1],[-72.17,-4.1],[-70.51,-4.1],[-68.85,-4.1],[-67.19,-4.1],[-65.53,-4.1],[-63.87,-4.1],[-62.21,-4.1],[-60.55,-4.1],[-58.89,-4.1],[-57.24,-4.1],[-55.58,-4.1],[-53.92,-4.1],[-52.26,-4.1],[-50.6,-4.1],[-48.94,-4.1],[-47.28,-4.1],[-45.62,-4.1],[-43.96,-4.1],[-42.3,-4.1],[-40.65,-4.1],[-38.99,-4.1],[12.44,-4.1],[14.1,-4.1],[15.76,-4.1],[17.42,-4.1],[19.08,-4.1],[20.74,-4.1],[22.4,-4.1],[24.06,-4.1],[25.71,-4.1],[27.37,-4.1],[29.03,-4.1],[30.69,-4.1],[32.35,-4.1],[34.01,-4.1],[35.67,-4.1],[37.33,-4.1],[38.99,-4.1],[103.69,-4.1],[105.35,-4.1],[120.28,-4.1],[121.94,-4.1],[135.21,-4.1],[136.87,-4.1],[138.53,-4.1],[140.18,-4.1],[141.84,-4.1],[143.5,-4.1],[-79.27,-2.45],[-77.61,-2.45],[-75.96,-2.45],[-74.31,-2.45],[-72.66,-2.45],[-71.01,-2.45],[-69.36,-2.45],[-67.71,-2.45],[-66.06,-2.45],[-64.4,-2.45],[-62.75,-2.45],[-61.1,-2.45],[-59.45,-2.45],[-57.8,-2.45],[-56.15,-2.45],[-54.5,-2.45],[-52.84,-2.45],[-51.19,-2.45],[-49.54,-2.45],[-47.89,-2.45],[-46.24,-2.45],[-44.59,-2.45],[9.91,-2.45],[11.56,-2.45],[13.21,-2.45],[14.86,-2.45],[16.51,-2.45],[18.17,-2.45],[19.82,-2.45],[21.47,-2.45],[23.12,-2.45],[24.77,-2.45],[26.42,-2.45],[28.07,-2.45],[29.72,-2.45],[31.38,-2.45],[33.03,-2.45],[34.68,-2.45],[36.33,-2.45],[37.98,-2.45],[39.63,-2.45],[102.39,-2.45],[104.04,-2.45],[110.64,-2.45],[112.29,-2.45],[113.94,-2.45],[115.6,-2.45],[120.55,-2.45],[137.06,-2.45],[138.72,-2.45],[-79.27,-.8],[-77.61,-.8],[-75.96,-.8],[-74.31,-.8],[-72.66,-.8],[-71.01,-.8],[-69.36,-.8],[-67.71,-.8],[-66.06,-.8],[-64.4,-.8],[-62.75,-.8],[-61.1,-.8],[-59.45,-.8],[-57.8,-.8],[-56.15,-.8],[-54.5,-.8],[-52.84,-.8],[-51.19,-.8],[-49.54,-.8],[-47.89,-.8],[9.91,-.8],[11.56,-.8],[13.21,-.8],[14.86,-.8],[16.51,-.8],[18.17,-.8],[19.82,-.8],[21.47,-.8],[23.12,-.8],[24.77,-.8],[26.42,-.8],[28.07,-.8],[29.72,-.8],[31.38,-.8],[33.03,-.8],[34.68,-.8],[36.33,-.8],[37.98,-.8],[39.63,-.8],[41.28,-.8],[100.73,-.8],[102.39,-.8],[110.64,-.8],[112.29,-.8],[113.94,-.8],[115.6,-.8],[117.25,-.8],[132.11,-.8],[133.76,-.8],[-79.27,.85],[-77.61,.85],[-75.96,.85],[-74.31,.85],[-72.66,.85],[-71.01,.85],[-69.36,.85],[-67.71,.85],[-66.06,.85],[-64.4,.85],[-62.75,.85],[-61.1,.85],[-59.45,.85],[-57.8,.85],[-56.15,.85],[-54.5,.85],[-52.84,.85],[-51.19,.85],[9.91,.85],[11.56,.85],[13.21,.85],[14.86,.85],[16.51,.85],[18.17,.85],[19.82,.85],[21.47,.85],[23.12,.85],[24.77,.85],[26.42,.85],[28.07,.85],[29.72,.85],[31.38,.85],[33.03,.85],[34.68,.85],[36.33,.85],[37.98,.85],[39.63,.85],[41.28,.85],[42.94,.85],[99.08,.85],[100.73,.85],[102.39,.85],[110.64,.85],[112.29,.85],[113.94,.85],[115.6,.85],[117.25,.85],[120.55,.85],[122.2,.85],[123.85,.85],[-77.61,2.5],[-75.96,2.5],[-74.31,2.5],[-72.66,2.5],[-71.01,2.5],[-69.36,2.5],[-67.71,2.5],[-66.06,2.5],[-64.4,2.5],[-62.75,2.5],[-61.1,2.5],[-59.45,2.5],[-57.8,2.5],[-56.15,2.5],[-54.5,2.5],[-52.84,2.5],[-51.19,2.5],[9.91,2.5],[11.56,2.5],[13.21,2.5],[14.86,2.5],[16.51,2.5],[18.17,2.5],[19.82,2.5],[21.47,2.5],[23.12,2.5],[24.77,2.5],[26.42,2.5],[28.07,2.5],[29.72,2.5],[31.38,2.5],[33.03,2.5],[34.68,2.5],[36.33,2.5],[37.98,2.5],[39.63,2.5],[41.28,2.5],[42.94,2.5],[44.59,2.5],[99.08,2.5],[102.39,2.5],[112.29,2.5],[113.94,2.5],[115.6,2.5],[117.25,2.5],[-77.14,4.15],[-75.48,4.15],[-73.82,4.15],[-72.17,4.15],[-70.51,4.15],[-68.85,4.15],[-67.19,4.15],[-65.53,4.15],[-63.87,4.15],[-62.21,4.15],[-60.55,4.15],[-58.89,4.15],[-57.24,4.15],[-55.58,4.15],[-53.92,4.15],[-52.26,4.15],[9.12,4.15],[10.78,4.15],[12.44,4.15],[14.1,4.15],[15.76,4.15],[17.42,4.15],[19.08,4.15],[20.74,4.15],[22.4,4.15],[24.06,4.15],[25.71,4.15],[27.37,4.15],[29.03,4.15],[30.69,4.15],[32.35,4.15],[34.01,4.15],[35.67,4.15],[37.33,4.15],[38.99,4.15],[40.65,4.15],[42.3,4.15],[43.96,4.15],[45.62,4.15],[47.28,4.15],[97.05,4.15],[102.03,4.15],[115.3,4.15],[116.96,4.15],[-77.14,5.8],[-75.48,5.8],[-73.82,5.8],[-72.17,5.8],[-70.51,5.8],[-68.85,5.8],[-67.19,5.8],[-65.53,5.8],[-63.87,5.8],[-62.21,5.8],[-60.55,5.8],[-58.89,5.8],[-57.24,5.8],[-55.58,5.8],[-9.12,5.8],[-7.47,5.8],[-5.81,5.8],[-4.15,5.8],[-2.49,5.8],[-.83,5.8],[5.81,5.8],[7.47,5.8],[9.12,5.8],[10.78,5.8],[12.44,5.8],[14.1,5.8],[15.76,5.8],[17.42,5.8],[19.08,5.8],[20.74,5.8],[22.4,5.8],[24.06,5.8],[25.71,5.8],[27.37,5.8],[29.03,5.8],[30.69,5.8],[32.35,5.8],[34.01,5.8],[35.67,5.8],[37.33,5.8],[38.99,5.8],[40.65,5.8],[42.3,5.8],[43.96,5.8],[45.62,5.8],[47.28,5.8],[100.37,5.8],[102.03,5.8],[116.96,5.8],[125.25,5.8],[-76.67,7.45],[-75,7.45],[-73.33,7.45],[-71.67,7.45],[-70,7.45],[-68.33,7.45],[-66.67,7.45],[-65,7.45],[-63.33,7.45],[-61.67,7.45],[-60,7.45],[-11.67,7.45],[-10,7.45],[-8.33,7.45],[-6.67,7.45],[-5,7.45],[-3.33,7.45],[-1.67,7.45],[0,7.45],[1.67,7.45],[3.33,7.45],[5,7.45],[6.67,7.45],[8.33,7.45],[10,7.45],[11.67,7.45],[13.33,7.45],[15,7.45],[16.67,7.45],[18.33,7.45],[20,7.45],[21.67,7.45],[23.33,7.45],[25,7.45],[26.67,7.45],[28.33,7.45],[30,7.45],[31.67,7.45],[33.33,7.45],[35,7.45],[36.67,7.45],[38.33,7.45],[40,7.45],[41.67,7.45],[43.33,7.45],[45,7.45],[46.67,7.45],[48.33,7.45],[80,7.45],[81.67,7.45],[100,7.45],[125,7.45],[-82.88,9.1],[-79.53,9.1],[-76.19,9.1],[-74.51,9.1],[-72.84,9.1],[-71.16,9.1],[-69.49,9.1],[-67.81,9.1],[-66.14,9.1],[-64.47,9.1],[-62.79,9.1],[-61.12,9.1],[-12.56,9.1],[-10.88,9.1],[-9.21,9.1],[-7.53,9.1],[-5.86,9.1],[-4.19,9.1],[-2.51,9.1],[-.84,9.1],[.84,9.1],[2.51,9.1],[4.19,9.1],[5.86,9.1],[7.53,9.1],[9.21,9.1],[10.88,9.1],[12.56,9.1],[14.23,9.1],[15.91,9.1],[17.58,9.1],[19.26,9.1],[20.93,9.1],[22.6,9.1],[24.28,9.1],[25.95,9.1],[27.63,9.1],[29.3,9.1],[30.98,9.1],[32.65,9.1],[34.33,9.1],[36,9.1],[37.67,9.1],[39.35,9.1],[41.02,9.1],[42.7,9.1],[44.37,9.1],[46.05,9.1],[47.72,9.1],[49.4,9.1],[77.86,9.1],[99.63,9.1],[118.05,9.1],[123.07,9.1],[-84.11,10.75],[-74.02,10.75],[-72.34,10.75],[-70.65,10.75],[-68.97,10.75],[-13.46,10.75],[-11.78,10.75],[-10.09,10.75],[-8.41,10.75],[-6.73,10.75],[-5.05,10.75],[-3.36,10.75],[-1.68,10.75],[0,10.75],[1.68,10.75],[3.36,10.75],[5.05,10.75],[6.73,10.75],[8.41,10.75],[10.09,10.75],[11.78,10.75],[13.46,10.75],[15.14,10.75],[16.82,10.75],[18.5,10.75],[20.19,10.75],[21.87,10.75],[23.55,10.75],[25.23,10.75],[26.92,10.75],[28.6,10.75],[30.28,10.75],[31.96,10.75],[33.64,10.75],[35.33,10.75],[37.01,10.75],[38.69,10.75],[40.37,10.75],[42.06,10.75],[43.74,10.75],[47.1,10.75],[48.79,10.75],[50.47,10.75],[77.38,10.75],[79.07,10.75],[99.25,10.75],[104.3,10.75],[105.98,10.75],[107.66,10.75],[119.44,10.75],[-87.04,12.4],[-85.35,12.4],[-83.66,12.4],[-16.06,12.4],[-14.37,12.4],[-12.68,12.4],[-10.99,12.4],[-9.3,12.4],[-7.61,12.4],[-5.92,12.4],[-4.23,12.4],[-2.54,12.4],[-.85,12.4],[.85,12.4],[2.54,12.4],[4.23,12.4],[5.92,12.4],[7.61,12.4],[9.3,12.4],[10.99,12.4],[12.68,12.4],[14.37,12.4],[16.06,12.4],[17.75,12.4],[19.44,12.4],[21.13,12.4],[22.82,12.4],[24.51,12.4],[26.2,12.4],[27.89,12.4],[29.58,12.4],[31.27,12.4],[32.96,12.4],[34.65,12.4],[36.34,12.4],[38.03,12.4],[39.72,12.4],[41.41,12.4],[43.1,12.4],[75.21,12.4],[76.9,12.4],[78.59,12.4],[98.87,12.4],[102.25,12.4],[103.94,12.4],[105.63,12.4],[107.32,12.4],[109.01,12.4],[-91.28,14.05],[-89.57,14.05],[-87.87,14.05],[-86.16,14.05],[-84.45,14.05],[-16.21,14.05],[-14.5,14.05],[-12.8,14.05],[-11.09,14.05],[-9.38,14.05],[-7.68,14.05],[-5.97,14.05],[-4.27,14.05],[-2.56,14.05],[-.85,14.05],[.85,14.05],[2.56,14.05],[4.27,14.05],[5.97,14.05],[7.68,14.05],[9.38,14.05],[11.09,14.05],[12.8,14.05],[14.5,14.05],[16.21,14.05],[17.91,14.05],[19.62,14.05],[21.33,14.05],[23.03,14.05],[24.74,14.05],[26.45,14.05],[28.15,14.05],[29.86,14.05],[31.56,14.05],[33.27,14.05],[34.98,14.05],[36.68,14.05],[38.39,14.05],[40.09,14.05],[43.51,14.05],[45.21,14.05],[46.92,14.05],[48.63,14.05],[75.92,14.05],[77.63,14.05],[79.34,14.05],[98.1,14.05],[99.81,14.05],[101.52,14.05],[103.22,14.05],[104.93,14.05],[106.64,14.05],[108.34,14.05],[121.99,14.05],[-92.57,15.7],[-90.86,15.7],[-89.14,15.7],[-87.43,15.7],[-85.71,15.7],[-15.43,15.7],[-13.71,15.7],[-12,15.7],[-10.29,15.7],[-8.57,15.7],[-6.86,15.7],[-5.14,15.7],[-3.43,15.7],[-1.71,15.7],[0,15.7],[1.71,15.7],[3.43,15.7],[5.14,15.7],[6.86,15.7],[8.57,15.7],[10.29,15.7],[12,15.7],[13.71,15.7],[15.43,15.7],[17.14,15.7],[18.86,15.7],[20.57,15.7],[22.29,15.7],[24,15.7],[25.71,15.7],[27.43,15.7],[29.14,15.7],[30.86,15.7],[32.57,15.7],[34.29,15.7],[36,15.7],[37.71,15.7],[39.43,15.7],[42.86,15.7],[44.57,15.7],[46.29,15.7],[48,15.7],[49.71,15.7],[51.43,15.7],[75.43,15.7],[77.14,15.7],[78.86,15.7],[97.71,15.7],[99.43,15.7],[101.14,15.7],[102.86,15.7],[104.57,15.7],[106.29,15.7],[108,15.7],[120,15.7],[-100.38,17.35],[-98.65,17.35],[-96.92,17.35],[-95.19,17.35],[-93.46,17.35],[-91.73,17.35],[-90,17.35],[-88.27,17.35],[-15.58,17.35],[-13.85,17.35],[-12.12,17.35],[-10.38,17.35],[-8.65,17.35],[-6.92,17.35],[-5.19,17.35],[-3.46,17.35],[-1.73,17.35],[0,17.35],[1.73,17.35],[3.46,17.35],[5.19,17.35],[6.92,17.35],[8.65,17.35],[10.38,17.35],[12.12,17.35],[13.85,17.35],[15.58,17.35],[17.31,17.35],[19.04,17.35],[20.77,17.35],[22.5,17.35],[24.23,17.35],[25.96,17.35],[27.69,17.35],[29.42,17.35],[31.15,17.35],[32.88,17.35],[34.62,17.35],[36.35,17.35],[38.08,17.35],[43.27,17.35],[45,17.35],[46.73,17.35],[48.46,17.35],[50.19,17.35],[51.92,17.35],[53.65,17.35],[74.42,17.35],[76.15,17.35],[77.88,17.35],[79.62,17.35],[81.35,17.35],[95.19,17.35],[96.92,17.35],[98.65,17.35],[100.38,17.35],[102.12,17.35],[103.85,17.35],[105.58,17.35],[121.15,17.35],[-103.11,19],[-101.36,19],[-99.61,19],[-97.86,19],[-96.12,19],[-90.87,19],[-89.13,19],[-71.65,19],[-69.9,19],[-15.73,19],[-13.98,19],[-12.23,19],[-10.49,19],[-8.74,19],[-6.99,19],[-5.24,19],[-3.5,19],[-1.75,19],[0,19],[1.75,19],[3.5,19],[5.24,19],[6.99,19],[8.74,19],[10.49,19],[12.23,19],[13.98,19],[15.73,19],[17.48,19],[19.22,19],[20.97,19],[22.72,19],[24.47,19],[26.21,19],[27.96,19],[29.71,19],[31.46,19],[33.2,19],[34.95,19],[36.7,19],[41.94,19],[43.69,19],[45.44,19],[47.18,19],[48.93,19],[50.68,19],[52.43,19],[54.17,19],[55.92,19],[57.67,19],[73.4,19],[75.15,19],[76.89,19],[78.64,19],[80.39,19],[82.14,19],[83.88,19],[94.37,19],[96.12,19],[97.86,19],[99.61,19],[101.36,19],[103.11,19],[104.85,19],[110.1,19],[-104.12,20.65],[-102.35,20.65],[-100.59,20.65],[-98.82,20.65],[-90,20.65],[-88.24,20.65],[-75.88,20.65],[-15.88,20.65],[-14.12,20.65],[-12.35,20.65],[-10.59,20.65],[-8.82,20.65],[-7.06,20.65],[-5.29,20.65],[-3.53,20.65],[-1.76,20.65],[0,20.65],[1.76,20.65],[3.53,20.65],[5.29,20.65],[7.06,20.65],[8.82,20.65],[10.59,20.65],[12.35,20.65],[14.12,20.65],[15.88,20.65],[17.65,20.65],[19.41,20.65],[21.18,20.65],[22.94,20.65],[24.71,20.65],[26.47,20.65],[28.24,20.65],[30,20.65],[31.76,20.65],[33.53,20.65],[35.29,20.65],[40.59,20.65],[42.35,20.65],[44.12,20.65],[45.88,20.65],[47.65,20.65],[49.41,20.65],[51.18,20.65],[52.94,20.65],[54.71,20.65],[56.47,20.65],[58.24,20.65],[74.12,20.65],[75.88,20.65],[77.65,20.65],[79.41,20.65],[81.18,20.65],[82.94,20.65],[84.71,20.65],[86.47,20.65],[93.53,20.65],[95.29,20.65],[97.06,20.65],[98.82,20.65],[100.59,20.65],[102.35,20.65],[104.12,20.65],[105.88,20.65],[-105.15,22.3],[-103.37,22.3],[-101.58,22.3],[-99.8,22.3],[-98.02,22.3],[-83.76,22.3],[-81.98,22.3],[-80.2,22.3],[-78.42,22.3],[-16.04,22.3],[-14.26,22.3],[-12.48,22.3],[-10.69,22.3],[-8.91,22.3],[-7.13,22.3],[-5.35,22.3],[-3.56,22.3],[-1.78,22.3],[0,22.3],[1.78,22.3],[3.56,22.3],[5.35,22.3],[7.13,22.3],[8.91,22.3],[10.69,22.3],[12.48,22.3],[14.26,22.3],[16.04,22.3],[17.82,22.3],[19.6,22.3],[21.39,22.3],[23.17,22.3],[24.95,22.3],[26.73,22.3],[28.51,22.3],[30.3,22.3],[32.08,22.3],[33.86,22.3],[35.64,22.3],[39.21,22.3],[40.99,22.3],[42.77,22.3],[44.55,22.3],[46.34,22.3],[48.12,22.3],[49.9,22.3],[51.68,22.3],[53.47,22.3],[55.25,22.3],[57.03,22.3],[58.81,22.3],[69.5,22.3],[71.29,22.3],[73.07,22.3],[74.85,22.3],[76.63,22.3],[78.42,22.3],[80.2,22.3],[81.98,22.3],[83.76,22.3],[85.54,22.3],[87.33,22.3],[89.11,22.3],[92.67,22.3],[94.46,22.3],[96.24,22.3],[98.02,22.3],[99.8,22.3],[101.58,22.3],[103.37,22.3],[105.15,22.3],[106.93,22.3],[108.71,22.3],[110.5,22.3],[112.28,22.3],[-105.83,23.95],[-104.02,23.95],[-102.21,23.95],[-100.4,23.95],[-98.59,23.95],[-15.38,23.95],[-13.57,23.95],[-11.76,23.95],[-9.95,23.95],[-8.14,23.95],[-6.33,23.95],[-4.52,23.95],[-2.71,23.95],[-.9,23.95],[.9,23.95],[2.71,23.95],[4.52,23.95],[6.33,23.95],[8.14,23.95],[9.95,23.95],[11.76,23.95],[13.57,23.95],[15.38,23.95],[17.19,23.95],[18.99,23.95],[20.8,23.95],[22.61,23.95],[24.42,23.95],[26.23,23.95],[28.04,23.95],[29.85,23.95],[31.66,23.95],[33.47,23.95],[35.28,23.95],[38.89,23.95],[40.7,23.95],[42.51,23.95],[44.32,23.95],[46.13,23.95],[47.94,23.95],[49.75,23.95],[51.56,23.95],[53.37,23.95],[55.18,23.95],[56.98,23.95],[67.84,23.95],[69.65,23.95],[71.46,23.95],[73.27,23.95],[75.08,23.95],[76.88,23.95],[78.69,23.95],[80.5,23.95],[82.31,23.95],[84.12,23.95],[85.93,23.95],[87.74,23.95],[89.55,23.95],[91.36,23.95],[93.17,23.95],[94.97,23.95],[96.78,23.95],[98.59,23.95],[100.4,23.95],[102.21,23.95],[104.02,23.95],[105.83,23.95],[107.64,23.95],[109.45,23.95],[111.26,23.95],[113.07,23.95],[114.87,23.95],[116.68,23.95],[-108.73,25.6],[-106.9,25.6],[-105.08,25.6],[-103.25,25.6],[-101.42,25.6],[-99.59,25.6],[-97.77,25.6],[-13.71,25.6],[-11.88,25.6],[-10.05,25.6],[-8.22,25.6],[-6.4,25.6],[-4.57,25.6],[-2.74,25.6],[-.91,25.6],[.91,25.6],[2.74,25.6],[4.57,25.6],[6.4,25.6],[8.22,25.6],[10.05,25.6],[11.88,25.6],[13.71,25.6],[15.53,25.6],[17.36,25.6],[19.19,25.6],[21.02,25.6],[22.84,25.6],[24.67,25.6],[26.5,25.6],[28.32,25.6],[30.15,25.6],[31.98,25.6],[33.81,25.6],[37.46,25.6],[39.29,25.6],[41.12,25.6],[42.94,25.6],[44.77,25.6],[46.6,25.6],[48.43,25.6],[55.74,25.6],[59.39,25.6],[61.22,25.6],[63.05,25.6],[64.87,25.6],[66.7,25.6],[68.53,25.6],[70.36,25.6],[72.18,25.6],[74.01,25.6],[75.84,25.6],[77.66,25.6],[79.49,25.6],[81.32,25.6],[83.15,25.6],[84.97,25.6],[86.8,25.6],[88.63,25.6],[90.46,25.6],[92.28,25.6],[94.11,25.6],[95.94,25.6],[97.77,25.6],[99.59,25.6],[101.42,25.6],[103.25,25.6],[105.08,25.6],[106.9,25.6],[108.73,25.6],[110.56,25.6],[112.39,25.6],[114.21,25.6],[116.04,25.6],[117.87,25.6],[-113.2,27.25],[-109.48,27.25],[-107.63,27.25],[-105.77,27.25],[-103.92,27.25],[-102.06,27.25],[-100.21,27.25],[-98.35,27.25],[-81.65,27.25],[-12.99,27.25],[-11.13,27.25],[-9.28,27.25],[-7.42,27.25],[-5.57,27.25],[-3.71,27.25],[-1.86,27.25],[0,27.25],[1.86,27.25],[3.71,27.25],[5.57,27.25],[7.42,27.25],[9.28,27.25],[11.13,27.25],[12.99,27.25],[14.85,27.25],[16.7,27.25],[18.56,27.25],[20.41,27.25],[22.27,27.25],[24.12,27.25],[25.98,27.25],[27.84,27.25],[29.69,27.25],[31.55,27.25],[33.4,27.25],[37.11,27.25],[38.97,27.25],[40.82,27.25],[42.68,27.25],[44.54,27.25],[46.39,27.25],[48.25,27.25],[53.81,27.25],[55.67,27.25],[57.53,27.25],[59.38,27.25],[61.24,27.25],[63.09,27.25],[64.95,27.25],[66.8,27.25],[68.66,27.25],[70.52,27.25],[72.37,27.25],[74.23,27.25],[76.08,27.25],[77.94,27.25],[79.79,27.25],[81.65,27.25],[83.51,27.25],[85.36,27.25],[87.22,27.25],[89.07,27.25],[90.93,27.25],[92.78,27.25],[94.64,27.25],[96.49,27.25],[98.35,27.25],[100.21,27.25],[102.06,27.25],[103.92,27.25],[105.77,27.25],[107.63,27.25],[109.48,27.25],[111.34,27.25],[113.2,27.25],[115.05,27.25],[116.91,27.25],[118.76,27.25],[-114.03,28.9],[-112.15,28.9],[-110.26,28.9],[-108.38,28.9],[-106.49,28.9],[-104.61,28.9],[-102.72,28.9],[-100.84,28.9],[-98.95,28.9],[-97.07,28.9],[-81.99,28.9],[-10.37,28.9],[-8.48,28.9],[-6.6,28.9],[-4.71,28.9],[-2.83,28.9],[-.94,28.9],[.94,28.9],[2.83,28.9],[4.71,28.9],[6.6,28.9],[8.48,28.9],[10.37,28.9],[12.25,28.9],[14.14,28.9],[16.02,28.9],[17.91,28.9],[19.79,28.9],[21.68,28.9],[23.56,28.9],[25.45,28.9],[27.33,28.9],[29.21,28.9],[31.1,28.9],[32.98,28.9],[34.87,28.9],[36.75,28.9],[38.64,28.9],[40.52,28.9],[42.41,28.9],[44.29,28.9],[46.18,28.9],[48.06,28.9],[51.83,28.9],[53.72,28.9],[55.6,28.9],[57.49,28.9],[59.37,28.9],[61.26,28.9],[63.14,28.9],[65.03,28.9],[66.91,28.9],[68.8,28.9],[70.68,28.9],[72.57,28.9],[74.45,28.9],[76.34,28.9],[78.22,28.9],[80.1,28.9],[81.99,28.9],[83.87,28.9],[85.76,28.9],[87.64,28.9],[89.53,28.9],[91.41,28.9],[93.3,28.9],[95.18,28.9],[97.07,28.9],[98.95,28.9],[100.84,28.9],[102.72,28.9],[104.61,28.9],[106.49,28.9],[108.38,28.9],[110.26,28.9],[112.15,28.9],[114.03,28.9],[115.92,28.9],[117.8,28.9],[119.69,28.9],[121.57,28.9],[-114.89,30.55],[-112.98,30.55],[-111.06,30.55],[-109.15,30.55],[-107.23,30.55],[-105.32,30.55],[-103.4,30.55],[-101.49,30.55],[-99.57,30.55],[-97.66,30.55],[-95.74,30.55],[-93.83,30.55],[-91.91,30.55],[-90,30.55],[-88.09,30.55],[-86.17,30.55],[-84.26,30.55],[-82.34,30.55],[-9.57,30.55],[-7.66,30.55],[-5.74,30.55],[-3.83,30.55],[-1.91,30.55],[0,30.55],[1.91,30.55],[3.83,30.55],[5.74,30.55],[7.66,30.55],[9.57,30.55],[11.49,30.55],[13.4,30.55],[15.32,30.55],[17.23,30.55],[21.06,30.55],[22.98,30.55],[24.89,30.55],[26.81,30.55],[28.72,30.55],[30.64,30.55],[32.55,30.55],[34.47,30.55],[36.38,30.55],[38.3,30.55],[40.21,30.55],[42.13,30.55],[44.04,30.55],[45.96,30.55],[47.87,30.55],[49.79,30.55],[51.7,30.55],[53.62,30.55],[55.53,30.55],[57.45,30.55],[59.36,30.55],[61.28,30.55],[63.19,30.55],[65.11,30.55],[67.02,30.55],[68.94,30.55],[70.85,30.55],[72.77,30.55],[74.68,30.55],[76.6,30.55],[78.51,30.55],[80.43,30.55],[82.34,30.55],[84.26,30.55],[86.17,30.55],[88.09,30.55],[90,30.55],[91.91,30.55],[93.83,30.55],[95.74,30.55],[97.66,30.55],[99.57,30.55],[101.49,30.55],[103.4,30.55],[105.32,30.55],[107.23,30.55],[109.15,30.55],[111.06,30.55],[112.98,30.55],[114.89,30.55],[116.81,30.55],[118.72,30.55],[120.64,30.55],[-115.43,32.2],[-113.48,32.2],[-111.52,32.2],[-109.57,32.2],[-107.61,32.2],[-105.65,32.2],[-103.7,32.2],[-101.74,32.2],[-99.78,32.2],[-97.83,32.2],[-95.87,32.2],[-93.91,32.2],[-91.96,32.2],[-90,32.2],[-88.04,32.2],[-86.09,32.2],[-84.13,32.2],[-82.17,32.2],[-7.83,32.2],[-5.87,32.2],[-3.91,32.2],[-1.96,32.2],[0,32.2],[1.96,32.2],[3.91,32.2],[5.87,32.2],[7.83,32.2],[9.78,32.2],[11.74,32.2],[13.7,32.2],[21.52,32.2],[35.22,32.2],[37.17,32.2],[39.13,32.2],[41.09,32.2],[43.04,32.2],[45,32.2],[46.96,32.2],[48.91,32.2],[50.87,32.2],[52.83,32.2],[54.78,32.2],[56.74,32.2],[58.7,32.2],[60.65,32.2],[62.61,32.2],[64.57,32.2],[66.52,32.2],[68.48,32.2],[70.43,32.2],[72.39,32.2],[74.35,32.2],[76.3,32.2],[78.26,32.2],[80.22,32.2],[82.17,32.2],[84.13,32.2],[86.09,32.2],[88.04,32.2],[90,32.2],[91.96,32.2],[93.91,32.2],[95.87,32.2],[97.83,32.2],[99.78,32.2],[101.74,32.2],[103.7,32.2],[105.65,32.2],[107.61,32.2],[109.57,32.2],[111.52,32.2],[113.48,32.2],[115.43,32.2],[117.39,32.2],[119.35,32.2],[121.3,32.2],[131.09,32.2],[-118.34,33.85],[-116.35,33.85],[-114.36,33.85],[-112.38,33.85],[-110.39,33.85],[-108.4,33.85],[-106.41,33.85],[-104.42,33.85],[-102.43,33.85],[-100.44,33.85],[-98.45,33.85],[-96.46,33.85],[-94.48,33.85],[-92.49,33.85],[-90.5,33.85],[-88.51,33.85],[-86.52,33.85],[-84.53,33.85],[-82.54,33.85],[-80.55,33.85],[-6.96,33.85],[-4.97,33.85],[-2.98,33.85],[-.99,33.85],[.99,33.85],[2.98,33.85],[4.97,33.85],[6.96,33.85],[8.95,33.85],[36.8,33.85],[38.78,33.85],[40.77,33.85],[42.76,33.85],[44.75,33.85],[46.74,33.85],[48.73,33.85],[50.72,33.85],[52.71,33.85],[54.7,33.85],[56.69,33.85],[58.67,33.85],[60.66,33.85],[62.65,33.85],[64.64,33.85],[66.63,33.85],[68.62,33.85],[70.61,33.85],[72.6,33.85],[74.59,33.85],[76.57,33.85],[78.56,33.85],[80.55,33.85],[82.54,33.85],[84.53,33.85],[86.52,33.85],[88.51,33.85],[90.5,33.85],[92.49,33.85],[94.48,33.85],[96.46,33.85],[98.45,33.85],[100.44,33.85],[102.43,33.85],[104.42,33.85],[106.41,33.85],[108.4,33.85],[110.39,33.85],[112.38,33.85],[114.36,33.85],[116.35,33.85],[118.34,33.85],[120.33,33.85],[134.25,33.85],[136.24,33.85],[-121.02,35.5],[-118.98,35.5],[-116.95,35.5],[-114.92,35.5],[-112.88,35.5],[-110.85,35.5],[-108.81,35.5],[-106.78,35.5],[-104.75,35.5],[-102.71,35.5],[-100.68,35.5],[-98.64,35.5],[-96.61,35.5],[-94.58,35.5],[-92.54,35.5],[-90.51,35.5],[-88.47,35.5],[-86.44,35.5],[-84.41,35.5],[-82.37,35.5],[-80.34,35.5],[-78.31,35.5],[-76.27,35.5],[-5.08,35.5],[-1.02,35.5],[1.02,35.5],[3.05,35.5],[5.08,35.5],[7.12,35.5],[9.15,35.5],[37.63,35.5],[39.66,35.5],[41.69,35.5],[43.73,35.5],[45.76,35.5],[47.8,35.5],[49.83,35.5],[51.86,35.5],[53.9,35.5],[55.93,35.5],[57.97,35.5],[60,35.5],[62.03,35.5],[64.07,35.5],[66.1,35.5],[68.14,35.5],[70.17,35.5],[72.2,35.5],[74.24,35.5],[76.27,35.5],[78.31,35.5],[80.34,35.5],[82.37,35.5],[84.41,35.5],[86.44,35.5],[88.47,35.5],[90.51,35.5],[92.54,35.5],[94.58,35.5],[96.61,35.5],[98.64,35.5],[100.68,35.5],[102.71,35.5],[104.75,35.5],[106.78,35.5],[108.81,35.5],[110.85,35.5],[112.88,35.5],[114.92,35.5],[116.95,35.5],[118.98,35.5],[127.12,35.5],[129.15,35.5],[133.22,35.5],[135.25,35.5],[137.29,35.5],[139.32,35.5],[-122.07,37.15],[-120,37.15],[-117.93,37.15],[-115.86,37.15],[-113.79,37.15],[-111.72,37.15],[-109.66,37.15],[-107.59,37.15],[-105.52,37.15],[-103.45,37.15],[-101.38,37.15],[-99.31,37.15],[-97.24,37.15],[-95.17,37.15],[-93.1,37.15],[-91.03,37.15],[-88.97,37.15],[-86.9,37.15],[-84.83,37.15],[-82.76,37.15],[-80.69,37.15],[-78.62,37.15],[-76.55,37.15],[-8.28,37.15],[-6.21,37.15],[-4.14,37.15],[-2.07,37.15],[14.48,37.15],[22.76,37.15],[28.97,37.15],[31.03,37.15],[33.1,37.15],[35.17,37.15],[37.24,37.15],[39.31,37.15],[41.38,37.15],[43.45,37.15],[45.52,37.15],[47.59,37.15],[49.66,37.15],[55.86,37.15],[57.93,37.15],[60,37.15],[62.07,37.15],[64.14,37.15],[66.21,37.15],[68.28,37.15],[70.34,37.15],[72.41,37.15],[74.48,37.15],[76.55,37.15],[78.62,37.15],[80.69,37.15],[82.76,37.15],[84.83,37.15],[86.9,37.15],[88.97,37.15],[91.03,37.15],[93.1,37.15],[95.17,37.15],[97.24,37.15],[99.31,37.15],[101.38,37.15],[103.45,37.15],[105.52,37.15],[107.59,37.15],[109.66,37.15],[111.72,37.15],[113.79,37.15],[115.86,37.15],[117.93,37.15],[120,37.15],[122.07,37.15],[128.28,37.15],[138.62,37.15],[140.69,37.15],[-122.82,38.8],[-120.71,38.8],[-118.59,38.8],[-116.47,38.8],[-114.35,38.8],[-112.24,38.8],[-110.12,38.8],[-108,38.8],[-105.88,38.8],[-103.76,38.8],[-101.65,38.8],[-99.53,38.8],[-97.41,38.8],[-95.29,38.8],[-93.18,38.8],[-91.06,38.8],[-88.94,38.8],[-86.82,38.8],[-84.71,38.8],[-82.59,38.8],[-80.47,38.8],[-78.35,38.8],[-76.24,38.8],[-8.47,38.8],[-6.35,38.8],[-4.24,38.8],[-2.12,38.8],[0,38.8],[21.18,38.8],[27.53,38.8],[29.65,38.8],[31.76,38.8],[33.88,38.8],[36,38.8],[38.12,38.8],[40.24,38.8],[42.35,38.8],[44.47,38.8],[46.59,38.8],[48.71,38.8],[55.06,38.8],[57.18,38.8],[59.29,38.8],[61.41,38.8],[63.53,38.8],[65.65,38.8],[67.76,38.8],[69.88,38.8],[72,38.8],[74.12,38.8],[76.24,38.8],[78.35,38.8],[80.47,38.8],[82.59,38.8],[84.71,38.8],[86.82,38.8],[88.94,38.8],[91.06,38.8],[93.18,38.8],[95.29,38.8],[97.41,38.8],[99.53,38.8],[101.65,38.8],[103.76,38.8],[105.88,38.8],[108,38.8],[110.12,38.8],[112.24,38.8],[114.35,38.8],[116.47,38.8],[127.06,38.8],[139.76,38.8],[-123.61,40.45],[-121.45,40.45],[-119.28,40.45],[-117.11,40.45],[-114.94,40.45],[-112.77,40.45],[-110.6,40.45],[-108.43,40.45],[-106.27,40.45],[-104.1,40.45],[-101.93,40.45],[-99.76,40.45],[-97.59,40.45],[-95.42,40.45],[-93.25,40.45],[-91.08,40.45],[-88.92,40.45],[-86.75,40.45],[-84.58,40.45],[-82.41,40.45],[-80.24,40.45],[-78.07,40.45],[-75.9,40.45],[-8.67,40.45],[-6.51,40.45],[-4.34,40.45],[-2.17,40.45],[0,40.45],[8.67,40.45],[15.18,40.45],[17.35,40.45],[19.52,40.45],[21.69,40.45],[23.86,40.45],[30.36,40.45],[32.53,40.45],[34.7,40.45],[36.87,40.45],[39.04,40.45],[41.2,40.45],[43.37,40.45],[45.54,40.45],[47.71,40.45],[49.88,40.45],[54.22,40.45],[56.39,40.45],[58.55,40.45],[60.72,40.45],[62.89,40.45],[65.06,40.45],[67.23,40.45],[69.4,40.45],[71.57,40.45],[73.73,40.45],[75.9,40.45],[78.07,40.45],[80.24,40.45],[82.41,40.45],[84.58,40.45],[86.75,40.45],[88.92,40.45],[91.08,40.45],[93.25,40.45],[95.42,40.45],[97.59,40.45],[99.76,40.45],[101.93,40.45],[104.1,40.45],[106.27,40.45],[108.43,40.45],[110.6,40.45],[112.77,40.45],[114.94,40.45],[117.11,40.45],[119.28,40.45],[123.61,40.45],[125.78,40.45],[127.95,40.45],[140.96,40.45],[-122.22,42.1],[-120,42.1],[-117.78,42.1],[-115.56,42.1],[-113.33,42.1],[-111.11,42.1],[-108.89,42.1],[-106.67,42.1],[-104.44,42.1],[-102.22,42.1],[-100,42.1],[-97.78,42.1],[-95.56,42.1],[-93.33,42.1],[-91.11,42.1],[-88.89,42.1],[-86.67,42.1],[-84.44,42.1],[-82.22,42.1],[-80,42.1],[-77.78,42.1],[-75.56,42.1],[-73.33,42.1],[-71.11,42.1],[-8.89,42.1],[-6.67,42.1],[-4.44,42.1],[-2.22,42.1],[0,42.1],[2.22,42.1],[8.89,42.1],[13.33,42.1],[20,42.1],[22.22,42.1],[24.44,42.1],[26.67,42.1],[42.22,42.1],[44.44,42.1],[46.67,42.1],[53.33,42.1],[55.56,42.1],[57.78,42.1],[60,42.1],[62.22,42.1],[64.44,42.1],[66.67,42.1],[68.89,42.1],[71.11,42.1],[73.33,42.1],[75.56,42.1],[77.78,42.1],[80,42.1],[82.22,42.1],[84.44,42.1],[86.67,42.1],[88.89,42.1],[91.11,42.1],[93.33,42.1],[95.56,42.1],[97.78,42.1],[100,42.1],[102.22,42.1],[104.44,42.1],[106.67,42.1],[108.89,42.1],[111.11,42.1],[113.33,42.1],[115.56,42.1],[117.78,42.1],[120,42.1],[122.22,42.1],[124.44,42.1],[126.67,42.1],[128.89,42.1],[140,42.1],[-122.68,43.75],[-120.38,43.75],[-118.09,43.75],[-115.8,43.75],[-113.5,43.75],[-111.21,43.75],[-108.92,43.75],[-106.62,43.75],[-104.33,43.75],[-102.04,43.75],[-99.75,43.75],[-97.45,43.75],[-95.16,43.75],[-92.87,43.75],[-90.57,43.75],[-88.28,43.75],[-85.99,43.75],[-83.69,43.75],[-81.4,43.75],[-79.11,43.75],[-76.82,43.75],[-74.52,43.75],[-72.23,43.75],[-69.94,43.75],[-65.35,43.75],[-1.15,43.75],[1.15,43.75],[3.44,43.75],[5.73,43.75],[10.32,43.75],[12.61,43.75],[17.2,43.75],[19.49,43.75],[21.78,43.75],[24.08,43.75],[26.37,43.75],[40.13,43.75],[42.42,43.75],[44.71,43.75],[47.01,43.75],[51.59,43.75],[53.89,43.75],[56.18,43.75],[58.47,43.75],[60.76,43.75],[63.06,43.75],[65.35,43.75],[67.64,43.75],[69.94,43.75],[72.23,43.75],[74.52,43.75],[76.82,43.75],[79.11,43.75],[81.4,43.75],[83.69,43.75],[85.99,43.75],[88.28,43.75],[90.57,43.75],[92.87,43.75],[95.16,43.75],[97.45,43.75],[99.75,43.75],[102.04,43.75],[104.33,43.75],[106.62,43.75],[108.92,43.75],[111.21,43.75],[113.5,43.75],[115.8,43.75],[118.09,43.75],[120.38,43.75],[122.68,43.75],[124.97,43.75],[127.26,43.75],[129.55,43.75],[131.85,43.75],[134.14,43.75],[143.31,43.75],[-123.53,45.4],[-121.18,45.4],[-118.82,45.4],[-116.47,45.4],[-114.12,45.4],[-111.76,45.4],[-109.41,45.4],[-107.06,45.4],[-104.71,45.4],[-102.35,45.4],[-100,45.4],[-97.65,45.4],[-95.29,45.4],[-92.94,45.4],[-90.59,45.4],[-88.24,45.4],[-85.88,45.4],[-83.53,45.4],[-81.18,45.4],[-78.82,45.4],[-76.47,45.4],[-74.12,45.4],[-71.76,45.4],[-69.41,45.4],[-67.06,45.4],[-64.71,45.4],[-62.35,45.4],[-1.18,45.4],[1.18,45.4],[3.53,45.4],[5.88,45.4],[8.24,45.4],[10.59,45.4],[15.29,45.4],[17.65,45.4],[20,45.4],[22.35,45.4],[24.71,45.4],[27.06,45.4],[29.41,45.4],[34.12,45.4],[36.47,45.4],[38.82,45.4],[41.18,45.4],[43.53,45.4],[45.88,45.4],[55.29,45.4],[57.65,45.4],[60,45.4],[62.35,45.4],[64.71,45.4],[67.06,45.4],[69.41,45.4],[71.76,45.4],[74.12,45.4],[76.47,45.4],[78.82,45.4],[81.18,45.4],[83.53,45.4],[85.88,45.4],[88.24,45.4],[90.59,45.4],[92.94,45.4],[95.29,45.4],[97.65,45.4],[100,45.4],[102.35,45.4],[104.71,45.4],[107.06,45.4],[109.41,45.4],[111.76,45.4],[114.12,45.4],[116.47,45.4],[118.82,45.4],[121.18,45.4],[123.53,45.4],[125.88,45.4],[128.24,45.4],[130.59,45.4],[132.94,45.4],[135.29,45.4],[-122.01,47.05],[-119.6,47.05],[-117.18,47.05],[-114.77,47.05],[-112.35,47.05],[-109.93,47.05],[-107.52,47.05],[-105.1,47.05],[-102.68,47.05],[-100.27,47.05],[-97.85,47.05],[-95.44,47.05],[-93.02,47.05],[-90.6,47.05],[-88.19,47.05],[-85.77,47.05],[-83.36,47.05],[-80.94,47.05],[-78.52,47.05],[-76.11,47.05],[-73.69,47.05],[-71.28,47.05],[-68.86,47.05],[-66.44,47.05],[-1.21,47.05],[1.21,47.05],[3.62,47.05],[6.04,47.05],[8.46,47.05],[10.87,47.05],[13.29,47.05],[15.7,47.05],[18.12,47.05],[20.54,47.05],[22.95,47.05],[25.37,47.05],[27.79,47.05],[30.2,47.05],[32.62,47.05],[35.03,47.05],[37.45,47.05],[39.87,47.05],[42.28,47.05],[44.7,47.05],[47.11,47.05],[49.53,47.05],[51.95,47.05],[54.36,47.05],[56.78,47.05],[59.19,47.05],[61.61,47.05],[64.03,47.05],[66.44,47.05],[68.86,47.05],[71.28,47.05],[73.69,47.05],[76.11,47.05],[78.52,47.05],[80.94,47.05],[83.36,47.05],[85.77,47.05],[88.19,47.05],[90.6,47.05],[93.02,47.05],[95.44,47.05],[97.85,47.05],[100.27,47.05],[102.68,47.05],[105.1,47.05],[107.52,47.05],[109.93,47.05],[112.35,47.05],[114.77,47.05],[117.18,47.05],[119.6,47.05],[122.01,47.05],[124.43,47.05],[126.85,47.05],[129.26,47.05],[131.68,47.05],[134.09,47.05],[136.51,47.05],[-125,48.7],[-122.5,48.7],[-120,48.7],[-117.5,48.7],[-115,48.7],[-112.5,48.7],[-110,48.7],[-107.5,48.7],[-105,48.7],[-102.5,48.7],[-100,48.7],[-97.5,48.7],[-95,48.7],[-92.5,48.7],[-90,48.7],[-87.5,48.7],[-85,48.7],[-82.5,48.7],[-80,48.7],[-77.5,48.7],[-75,48.7],[-72.5,48.7],[-70,48.7],[-67.5,48.7],[-65,48.7],[-57.5,48.7],[-55,48.7],[-2.5,48.7],[0,48.7],[2.5,48.7],[5,48.7],[7.5,48.7],[10,48.7],[12.5,48.7],[15,48.7],[17.5,48.7],[20,48.7],[22.5,48.7],[25,48.7],[27.5,48.7],[30,48.7],[32.5,48.7],[35,48.7],[37.5,48.7],[40,48.7],[42.5,48.7],[45,48.7],[47.5,48.7],[50,48.7],[52.5,48.7],[55,48.7],[57.5,48.7],[60,48.7],[62.5,48.7],[65,48.7],[67.5,48.7],[70,48.7],[72.5,48.7],[75,48.7],[77.5,48.7],[80,48.7],[82.5,48.7],[85,48.7],[87.5,48.7],[90,48.7],[92.5,48.7],[95,48.7],[97.5,48.7],[100,48.7],[102.5,48.7],[105,48.7],[107.5,48.7],[110,48.7],[112.5,48.7],[115,48.7],[117.5,48.7],[120,48.7],[122.5,48.7],[125,48.7],[127.5,48.7],[130,48.7],[132.5,48.7],[135,48.7],[137.5,48.7],[140,48.7],[142.5,48.7],[-128.2,50.35],[-123.02,50.35],[-120.43,50.35],[-117.84,50.35],[-115.25,50.35],[-112.66,50.35],[-110.07,50.35],[-107.48,50.35],[-104.89,50.35],[-102.3,50.35],[-99.71,50.35],[-97.12,50.35],[-94.53,50.35],[-91.94,50.35],[-89.35,50.35],[-86.76,50.35],[-84.17,50.35],[-81.58,50.35],[-78.99,50.35],[-76.4,50.35],[-73.81,50.35],[-71.22,50.35],[-68.63,50.35],[-66.04,50.35],[-63.45,50.35],[-60.86,50.35],[-3.88,50.35],[3.88,50.35],[6.47,50.35],[9.06,50.35],[11.65,50.35],[14.24,50.35],[16.83,50.35],[19.42,50.35],[22.01,50.35],[24.6,50.35],[27.19,50.35],[29.78,50.35],[32.37,50.35],[34.96,50.35],[37.55,50.35],[40.14,50.35],[42.73,50.35],[45.32,50.35],[47.91,50.35],[50.5,50.35],[53.09,50.35],[55.68,50.35],[58.27,50.35],[60.86,50.35],[63.45,50.35],[66.04,50.35],[68.63,50.35],[71.22,50.35],[73.81,50.35],[76.4,50.35],[78.99,50.35],[81.58,50.35],[84.17,50.35],[86.76,50.35],[89.35,50.35],[91.94,50.35],[94.53,50.35],[97.12,50.35],[99.71,50.35],[102.3,50.35],[104.89,50.35],[107.48,50.35],[110.07,50.35],[112.66,50.35],[115.25,50.35],[117.84,50.35],[120.43,50.35],[123.02,50.35],[125.61,50.35],[128.2,50.35],[130.79,50.35],[133.38,50.35],[135.97,50.35],[138.56,50.35],[143.74,50.35],[-126.27,52],[-123.58,52],[-120.9,52],[-118.21,52],[-115.52,52],[-112.84,52],[-110.15,52],[-107.46,52],[-104.78,52],[-102.09,52],[-99.4,52],[-96.72,52],[-94.03,52],[-91.34,52],[-88.66,52],[-85.97,52],[-83.28,52],[-77.91,52],[-75.22,52],[-72.54,52],[-69.85,52],[-67.16,52],[-64.48,52],[-61.79,52],[-59.1,52],[-56.42,52],[-8.06,52],[-2.69,52],[0,52],[5.37,52],[8.06,52],[10.75,52],[13.43,52],[16.12,52],[18.81,52],[21.49,52],[24.18,52],[26.87,52],[29.55,52],[32.24,52],[34.93,52],[37.61,52],[40.3,52],[42.99,52],[45.67,52],[48.36,52],[51.04,52],[53.73,52],[56.42,52],[59.1,52],[61.79,52],[64.48,52],[67.16,52],[69.85,52],[72.54,52],[75.22,52],[77.91,52],[80.6,52],[83.28,52],[85.97,52],[88.66,52],[91.34,52],[94.03,52],[96.72,52],[99.4,52],[102.09,52],[104.78,52],[107.46,52],[110.15,52],[112.84,52],[115.52,52],[118.21,52],[120.9,52],[123.58,52],[126.27,52],[128.96,52],[131.64,52],[134.33,52],[137.01,52],[139.7,52],[142.39,52],[-132.56,53.65],[-126.98,53.65],[-124.19,53.65],[-121.4,53.65],[-118.6,53.65],[-115.81,53.65],[-113.02,53.65],[-110.23,53.65],[-107.44,53.65],[-104.65,53.65],[-101.86,53.65],[-99.07,53.65],[-96.28,53.65],[-93.49,53.65],[-90.7,53.65],[-87.91,53.65],[-85.12,53.65],[-82.33,53.65],[-76.74,53.65],[-73.95,53.65],[-71.16,53.65],[-68.37,53.65],[-65.58,53.65],[-62.79,53.65],[-60,53.65],[-57.21,53.65],[-6.98,53.65],[-1.4,53.65],[9.77,53.65],[12.56,53.65],[15.35,53.65],[18.14,53.65],[20.93,53.65],[23.72,53.65],[26.51,53.65],[29.3,53.65],[32.09,53.65],[34.88,53.65],[37.67,53.65],[40.47,53.65],[43.26,53.65],[46.05,53.65],[48.84,53.65],[51.63,53.65],[54.42,53.65],[57.21,53.65],[60,53.65],[62.79,53.65],[65.58,53.65],[68.37,53.65],[71.16,53.65],[73.95,53.65],[76.74,53.65],[79.53,53.65],[82.33,53.65],[85.12,53.65],[87.91,53.65],[90.7,53.65],[93.49,53.65],[96.28,53.65],[99.07,53.65],[101.86,53.65],[104.65,53.65],[107.44,53.65],[110.23,53.65],[113.02,53.65],[115.81,53.65],[118.6,53.65],[121.4,53.65],[124.19,53.65],[126.98,53.65],[129.77,53.65],[132.56,53.65],[135.35,53.65],[138.14,53.65],[157.67,53.65],[-162.58,55.3],[-130.65,55.3],[-127.74,55.3],[-124.84,55.3],[-121.94,55.3],[-119.03,55.3],[-116.13,55.3],[-113.23,55.3],[-110.32,55.3],[-107.42,55.3],[-104.52,55.3],[-101.61,55.3],[-98.71,55.3],[-95.81,55.3],[-92.9,55.3],[-90,55.3],[-87.1,55.3],[-75.48,55.3],[-72.58,55.3],[-69.68,55.3],[-66.77,55.3],[-63.87,55.3],[-60.97,55.3],[-2.9,55.3],[8.71,55.3],[11.61,55.3],[23.23,55.3],[26.13,55.3],[29.03,55.3],[31.94,55.3],[34.84,55.3],[37.74,55.3],[40.65,55.3],[43.55,55.3],[46.45,55.3],[49.35,55.3],[52.26,55.3],[55.16,55.3],[58.06,55.3],[60.97,55.3],[63.87,55.3],[66.77,55.3],[69.68,55.3],[72.58,55.3],[75.48,55.3],[78.39,55.3],[81.29,55.3],[84.19,55.3],[87.1,55.3],[90,55.3],[92.9,55.3],[95.81,55.3],[98.71,55.3],[101.61,55.3],[104.52,55.3],[107.42,55.3],[110.32,55.3],[113.23,55.3],[116.13,55.3],[119.03,55.3],[121.94,55.3],[124.84,55.3],[127.74,55.3],[130.65,55.3],[133.55,55.3],[156.77,55.3],[159.68,55.3],[-158.82,56.95],[-131.6,56.95],[-128.57,56.95],[-125.55,56.95],[-122.52,56.95],[-119.5,56.95],[-116.47,56.95],[-113.45,56.95],[-110.42,56.95],[-107.39,56.95],[-104.37,56.95],[-101.34,56.95],[-98.32,56.95],[-95.29,56.95],[-92.27,56.95],[-74.12,56.95],[-71.09,56.95],[-68.07,56.95],[-65.04,56.95],[-62.02,56.95],[-4.54,56.95],[13.61,56.95],[22.69,56.95],[25.71,56.95],[28.74,56.95],[31.76,56.95],[34.79,56.95],[37.82,56.95],[40.84,56.95],[43.87,56.95],[46.89,56.95],[49.92,56.95],[52.94,56.95],[55.97,56.95],[58.99,56.95],[62.02,56.95],[65.04,56.95],[68.07,56.95],[71.09,56.95],[74.12,56.95],[77.14,56.95],[80.17,56.95],[83.19,56.95],[86.22,56.95],[89.24,56.95],[92.27,56.95],[95.29,56.95],[98.32,56.95],[101.34,56.95],[104.37,56.95],[107.39,56.95],[110.42,56.95],[113.45,56.95],[116.47,56.95],[119.5,56.95],[122.52,56.95],[125.55,56.95],[128.57,56.95],[131.6,56.95],[134.62,56.95],[137.65,56.95],[158.82,56.95],[161.85,56.95],[-154.74,58.6],[-135.79,58.6],[-132.63,58.6],[-129.47,58.6],[-126.32,58.6],[-123.16,58.6],[-120,58.6],[-116.84,58.6],[-113.68,58.6],[-110.53,58.6],[-107.37,58.6],[-104.21,58.6],[-101.05,58.6],[-97.89,58.6],[-94.74,58.6],[-75.79,58.6],[-72.63,58.6],[-69.47,58.6],[-66.32,58.6],[-63.16,58.6],[-3.16,58.6],[6.32,58.6],[12.63,58.6],[15.79,58.6],[25.26,58.6],[28.42,58.6],[31.58,58.6],[34.74,58.6],[37.89,58.6],[41.05,58.6],[44.21,58.6],[47.37,58.6],[50.53,58.6],[53.68,58.6],[56.84,58.6],[60,58.6],[63.16,58.6],[66.32,58.6],[69.47,58.6],[72.63,58.6],[75.79,58.6],[78.95,58.6],[82.11,58.6],[85.26,58.6],[88.42,58.6],[91.58,58.6],[94.74,58.6],[97.89,58.6],[101.05,58.6],[104.21,58.6],[107.37,58.6],[110.53,58.6],[113.68,58.6],[116.84,58.6],[120,58.6],[123.16,58.6],[126.32,58.6],[129.47,58.6],[132.63,58.6],[135.79,58.6],[138.95,58.6],[161.05,58.6],[-166.67,60.25],[-163.33,60.25],[-160,60.25],[-156.67,60.25],[-153.33,60.25],[-150,60.25],[-143.33,60.25],[-140,60.25],[-136.67,60.25],[-133.33,60.25],[-130,60.25],[-126.67,60.25],[-123.33,60.25],[-120,60.25],[-116.67,60.25],[-113.33,60.25],[-110,60.25],[-106.67,60.25],[-103.33,60.25],[-100,60.25],[-96.67,60.25],[-76.67,60.25],[-73.33,60.25],[-70,60.25],[-43.33,60.25],[6.67,60.25],[10,60.25],[13.33,60.25],[16.67,60.25],[23.33,60.25],[30,60.25],[33.33,60.25],[36.67,60.25],[40,60.25],[43.33,60.25],[46.67,60.25],[50,60.25],[53.33,60.25],[56.67,60.25],[60,60.25],[63.33,60.25],[66.67,60.25],[70,60.25],[73.33,60.25],[76.67,60.25],[80,60.25],[83.33,60.25],[86.67,60.25],[90,60.25],[93.33,60.25],[96.67,60.25],[100,60.25],[103.33,60.25],[106.67,60.25],[110,60.25],[113.33,60.25],[116.67,60.25],[120,60.25],[123.33,60.25],[126.67,60.25],[130,60.25],[133.33,60.25],[136.67,60.25],[140,60.25],[143.33,60.25],[146.67,60.25],[150,60.25],[153.33,60.25],[163.33,60.25],[166.67,60.25],[170,60.25],[-162.52,61.9],[-159.03,61.9],[-155.53,61.9],[-152.04,61.9],[-148.54,61.9],[-145.05,61.9],[-141.55,61.9],[-138.06,61.9],[-134.56,61.9],[-131.07,61.9],[-127.57,61.9],[-124.08,61.9],[-120.58,61.9],[-117.09,61.9],[-113.59,61.9],[-110.1,61.9],[-106.6,61.9],[-103.11,61.9],[-99.61,61.9],[-96.12,61.9],[-75.15,61.9],[-47.18,61.9],[-43.69,61.9],[5.24,61.9],[8.74,61.9],[12.23,61.9],[15.73,61.9],[22.72,61.9],[26.21,61.9],[29.71,61.9],[33.2,61.9],[36.7,61.9],[40.19,61.9],[43.69,61.9],[47.18,61.9],[50.68,61.9],[54.17,61.9],[57.67,61.9],[61.17,61.9],[64.66,61.9],[68.16,61.9],[71.65,61.9],[75.15,61.9],[78.64,61.9],[82.14,61.9],[85.63,61.9],[89.13,61.9],[92.62,61.9],[96.12,61.9],[99.61,61.9],[103.11,61.9],[106.6,61.9],[110.1,61.9],[113.59,61.9],[117.09,61.9],[120.58,61.9],[124.08,61.9],[127.57,61.9],[131.07,61.9],[134.56,61.9],[138.06,61.9],[141.55,61.9],[145.05,61.9],[148.54,61.9],[152.04,61.9],[155.53,61.9],[159.03,61.9],[162.52,61.9],[166.02,61.9],[169.51,61.9],[173.01,61.9],[-157.73,63.55],[-154.02,63.55],[-150.31,63.55],[-146.6,63.55],[-142.89,63.55],[-139.18,63.55],[-135.46,63.55],[-131.75,63.55],[-128.04,63.55],[-124.33,63.55],[-120.62,63.55],[-116.91,63.55],[-113.2,63.55],[-109.48,63.55],[-105.77,63.55],[-102.06,63.55],[-98.35,63.55],[-94.64,63.55],[-90.93,63.55],[-68.66,63.55],[-64.95,63.55],[-50.1,63.55],[-46.39,63.55],[-42.68,63.55],[9.28,63.55],[12.99,63.55],[16.7,63.55],[24.12,63.55],[27.84,63.55],[31.55,63.55],[35.26,63.55],[38.97,63.55],[42.68,63.55],[46.39,63.55],[50.1,63.55],[53.81,63.55],[57.53,63.55],[61.24,63.55],[64.95,63.55],[68.66,63.55],[72.37,63.55],[76.08,63.55],[79.79,63.55],[83.51,63.55],[87.22,63.55],[90.93,63.55],[94.64,63.55],[98.35,63.55],[102.06,63.55],[105.77,63.55],[109.48,63.55],[113.2,63.55],[116.91,63.55],[120.62,63.55],[124.33,63.55],[128.04,63.55],[131.75,63.55],[135.46,63.55],[139.18,63.55],[142.89,63.55],[146.6,63.55],[150.31,63.55],[154.02,63.55],[157.73,63.55],[161.44,63.55],[165.15,63.55],[168.87,63.55],[172.58,63.55],[176.29,63.55],[-180,65.2],[-176.04,65.2],[-164.18,65.2],[-160.22,65.2],[-156.26,65.2],[-152.31,65.2],[-148.35,65.2],[-144.4,65.2],[-140.44,65.2],[-136.48,65.2],[-132.53,65.2],[-128.57,65.2],[-124.62,65.2],[-120.66,65.2],[-116.7,65.2],[-112.75,65.2],[-108.79,65.2],[-104.84,65.2],[-100.88,65.2],[-96.92,65.2],[-92.97,65.2],[-89.01,65.2],[-85.05,65.2],[-77.14,65.2],[-73.19,65.2],[-69.23,65.2],[-49.45,65.2],[-45.49,65.2],[-41.54,65.2],[-21.76,65.2],[-17.8,65.2],[-13.85,65.2],[13.85,65.2],[17.8,65.2],[25.71,65.2],[29.67,65.2],[33.63,65.2],[41.54,65.2],[45.49,65.2],[49.45,65.2],[53.41,65.2],[57.36,65.2],[61.32,65.2],[65.27,65.2],[69.23,65.2],[73.19,65.2],[77.14,65.2],[81.1,65.2],[85.05,65.2],[89.01,65.2],[92.97,65.2],[96.92,65.2],[100.88,65.2],[104.84,65.2],[108.79,65.2],[112.75,65.2],[116.7,65.2],[120.66,65.2],[124.62,65.2],[128.57,65.2],[132.53,65.2],[136.48,65.2],[140.44,65.2],[144.4,65.2],[148.35,65.2],[152.31,65.2],[156.26,65.2],[160.22,65.2],[164.18,65.2],[168.13,65.2],[172.09,65.2],[176.04,65.2],[-180,66.85],[-175.81,66.85],[-159.07,66.85],[-154.88,66.85],[-150.7,66.85],[-146.51,66.85],[-142.33,66.85],[-138.14,66.85],[-133.95,66.85],[-129.77,66.85],[-125.58,66.85],[-121.4,66.85],[-117.21,66.85],[-113.02,66.85],[-108.84,66.85],[-104.65,66.85],[-100.47,66.85],[-96.28,66.85],[-92.09,66.85],[-87.91,66.85],[-83.72,66.85],[-71.16,66.85],[-66.98,66.85],[-62.79,66.85],[-50.23,66.85],[-46.05,66.85],[-41.86,66.85],[-37.67,66.85],[16.74,66.85],[20.93,66.85],[25.12,66.85],[29.3,66.85],[33.49,66.85],[37.67,66.85],[50.23,66.85],[54.42,66.85],[58.6,66.85],[62.79,66.85],[66.98,66.85],[71.16,66.85],[75.35,66.85],[79.53,66.85],[83.72,66.85],[87.91,66.85],[92.09,66.85],[96.28,66.85],[100.47,66.85],[104.65,66.85],[108.84,66.85],[113.02,66.85],[117.21,66.85],[121.4,66.85],[125.58,66.85],[129.77,66.85],[133.95,66.85],[138.14,66.85],[142.33,66.85],[146.51,66.85],[150.7,66.85],[154.88,66.85],[159.07,66.85],[163.26,66.85],[167.44,66.85],[171.63,66.85],[175.81,66.85],[-180,68.5],[-166.5,68.5],[-162,68.5],[-157.5,68.5],[-153,68.5],[-148.5,68.5],[-144,68.5],[-139.5,68.5],[-135,68.5],[-130.5,68.5],[-126,68.5],[-121.5,68.5],[-117,68.5],[-108,68.5],[-90,68.5],[-85.5,68.5],[-72,68.5],[-49.5,68.5],[-45,68.5],[-40.5,68.5],[-36,68.5],[-31.5,68.5],[18,68.5],[22.5,68.5],[27,68.5],[31.5,68.5],[36,68.5],[58.5,68.5],[63,68.5],[72,68.5],[76.5,68.5],[81,68.5],[85.5,68.5],[90,68.5],[94.5,68.5],[99,68.5],[103.5,68.5],[108,68.5],[112.5,68.5],[117,68.5],[121.5,68.5],[126,68.5],[130.5,68.5],[135,68.5],[139.5,68.5],[144,68.5],[148.5,68.5],[153,68.5],[157.5,68.5],[162,68.5],[166.5,68.5],[171,68.5],[175.5,68.5],[-160.54,70.15],[-155.68,70.15],[-150.81,70.15],[-111.89,70.15],[-107.03,70.15],[-102.16,70.15],[-92.43,70.15],[-82.7,70.15],[-77.84,70.15],[-72.97,70.15],[-68.11,70.15],[-53.51,70.15],[-48.65,70.15],[-43.78,70.15],[-38.92,70.15],[-34.05,70.15],[-29.19,70.15],[-24.32,70.15],[24.32,70.15],[29.19,70.15],[68.11,70.15],[77.84,70.15],[82.7,70.15],[87.57,70.15],[92.43,70.15],[97.3,70.15],[102.16,70.15],[107.03,70.15],[111.89,70.15],[116.76,70.15],[121.62,70.15],[126.49,70.15],[131.35,70.15],[136.22,70.15],[141.08,70.15],[145.95,70.15],[150.81,70.15],[155.68,70.15],[-121.76,71.8],[-116.47,71.8],[-111.18,71.8],[-105.88,71.8],[-95.29,71.8],[-90,71.8],[-84.71,71.8],[-79.41,71.8],[-52.94,71.8],[-47.65,71.8],[-42.35,71.8],[-37.06,71.8],[-31.76,71.8],[-26.47,71.8],[52.94,71.8],[68.82,71.8],[74.12,71.8],[79.41,71.8],[84.71,71.8],[90,71.8],[95.29,71.8],[100.59,71.8],[105.88,71.8],[111.18,71.8],[116.47,71.8],[121.76,71.8],[127.06,71.8],[132.35,71.8],[142.94,71.8],[148.24,71.8],[-121.94,73.45],[-116.13,73.45],[-98.71,73.45],[-92.9,73.45],[-87.1,73.45],[-52.26,73.45],[-46.45,73.45],[-40.65,73.45],[-34.84,73.45],[-29.03,73.45],[-23.23,73.45],[81.29,73.45],[87.1,73.45],[92.9,73.45],[98.71,73.45],[104.52,73.45],[110.32,73.45],[116.13,73.45],[-115.71,75.1],[-109.29,75.1],[-96.43,75.1],[-90,75.1],[-83.57,75.1],[-57.86,75.1],[-51.43,75.1],[-45,75.1],[-38.57,75.1],[-32.14,75.1],[-25.71,75.1],[57.86,75.1],[90,75.1],[96.43,75.1],[102.86,75.1],[109.29,75.1],[141.43,75.1],[147.86,75.1],[-93.6,76.75],[-86.4,76.75],[-79.2,76.75],[-64.8,76.75],[-57.6,76.75],[-50.4,76.75],[-43.2,76.75],[-36,76.75],[-28.8,76.75],[-21.6,76.75],[-98.18,78.4],[-90,78.4],[-81.82,78.4],[-65.45,78.4],[-57.27,78.4],[-49.09,78.4],[-40.91,78.4],[-32.73,78.4],[-24.55,78.4],[16.36,78.4],[-94.74,80.05],[-85.26,80.05],[-75.79,80.05],[-66.32,80.05],[-56.84,80.05],[-47.37,80.05],[-37.89,80.05],[-28.42,80.05],[-18.95,80.05],[18.95,80.05],[94.74,80.05],[-87.1,81.7],[-75.48,81.7],[-52.26,81.7],[-40.65,81.7],[-29.03,81.7],[-17.42,81.7],[-36,83.35]];var tt=document.querySelector("#atlas");if(tt){let c=tt.getContext("2d");c&&_r(c)}function _r(c){let t=new vt,e=Ae.degToRad;function n(_,b){let y=e(_-77),D=e(b);return new M(Math.sin(y)*Math.cos(D),Math.sin(D),Math.cos(y)*Math.cos(D))}let i=$e.map(_=>n(..._)),s=[];for(let _=-180;_<180;_+=20)s.push(Array.from({length:91},(b,y)=>n(_,y*2-90)));for(let _=-80;_<=80;_+=20)s.push(Array.from({length:181},(b,y)=>n(y*2-180,_)));let r=n(72.88,19.08),a=[[0,51],[139,36],[103,1],[151,-34],[18,-34],[55,25],[12,42]].map(_=>{let b=n(..._),y=b.clone().add(r).normalize().multiplyScalar(1.14+b.distanceTo(r)*.48);return new yt(r,y,b).getPoints(95)}),l=new M,o=_=>l.copy(_).applyMatrix4(t.matrixWorld);function h(_,b,y){c.moveTo(_+y,b),c.arc(_,b,y,0,Math.PI*2)}function d(_){let b=!1;for(let y of _){let{x:D,y:V,z:N}=o(y);if(N<0&&D*D+V*V<1){b=!1;continue}b?c.lineTo(D,V):c.moveTo(D,V),b=!0}}let f=matchMedia("(prefers-reduced-motion: reduce)"),u=!1,p=0,m=0,v=0,x=0;function C(_){let b=tt.width;c.setTransform(b*.355,0,0,-b*.355,b*.5,tt.height*.53),c.clearRect(-2,-2,4,4),t.rotation.set(.31,Math.sin(_*.19)*.27+x,-.19,"ZXY"),t.updateMatrixWorld(),c.beginPath(),h(0,0,1),c.fillStyle="#e2e5e4",c.fill(),c.strokeStyle="#354450",c.lineWidth=.003,c.stroke(),c.beginPath(),s.forEach(d),c.lineWidth=.0016,c.strokeStyle="#99a5a9",c.stroke(),c.fillStyle="#1c303c",c.beginPath();for(let N of i){let{x:W,y:X,z:H}=o(N);H>0&&h(W,X,.004+H*.005)}c.fill(),c.strokeStyle="#b57400",c.lineWidth=.004,c.beginPath(),a.forEach(d),c.stroke();function y(N,W){let{x:X,y:H,z:st}=o(N);st<0&&X*X+H*H<1||(c.beginPath(),h(X,H,W),c.fillStyle="#ffb81c",c.fill(),c.strokeStyle="#17212b",c.lineWidth=.004,c.stroke())}a.forEach((N,W)=>{y(N.at(-1),.016),y(N[Math.floor((_*.18+W*.31)%1*95)],.013)}),y(r,.029);let{x:D,y:V}=o(r);c.save(),c.translate(D+.04,V-.02),c.scale(1,-1),c.fillStyle="#17212b",c.fillRect(0,0,.33,.096),c.fillStyle="#f5f4ec",c.font="600 .062px sans-serif",c.fillText("MUMBAI",.034,.071),c.restore()}function R(_){!u||document.hidden||f.matches||(_-v>=40&&(m+=Math.min(.08,(_-v)/1e3),v=_,C(m)),p=requestAnimationFrame(R))}function A(){cancelAnimationFrame(p),f.matches?(x=0,C(0)):R(performance.now())}new IntersectionObserver(([_])=>{u=_.isIntersecting,A()}).observe(tt),tt.addEventListener("pointermove",_=>{!f.matches&&_.pointerType==="mouse"&&(x=(_.offsetX/tt.clientWidth-.5)*.38)}),f.addEventListener("change",A),document.addEventListener("visibilitychange",A),C(0),tt.parentElement.classList.add("drawn")}})();
