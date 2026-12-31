var at=1e3,sc=1001,xc=1002,Sc=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1014,d=1015,f=1016,p=1023,m=1026,h=1027,g=1030,_=2300,v=2301,y=2400,b=2401,x=2402,S=`srgb`,C=`srgb-linear`,w=`linear`,T=`srgb`;function E(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var D={};function O(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function k(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function A(...e){e=k(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function j(...e){e=k(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function M(...e){let t=e.join(` `);t in D||(D[t]=!0,A(...e))}var ee={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},N=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},P=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),F=1234567,te=Math.PI/180,ne=180/Math.PI;function re(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(P[e&255]+P[e>>8&255]+P[e>>16&255]+P[e>>24&255]+`-`+P[t&255]+P[t>>8&255]+`-`+P[t>>16&15|64]+P[t>>24&255]+`-`+P[n&63|128]+P[n>>8&255]+`-`+P[n>>16&255]+P[n>>24&255]+P[r&255]+P[r>>8&255]+P[r>>16&255]+P[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function ie(e,t){return(e%t+t)%t}function ae(e,t,n){return(1-n)*e+n*t}function oe(e){return 2**Math.floor(Math.log2(e))}function se(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ce(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=se(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function le(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=se(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ue={DEG2RAD:te,RAD2DEG:ne,generateUUID:re,clamp:I,euclideanModulo:ie,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ae,damp:function(e,t,n,r){return ae(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ie(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(F=e);let t=F+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*te},radToDeg:function(e){return e*ne},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:oe,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:A(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:le,denormalize:ce},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:A(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pe.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pe.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fe.copy(this).projectOnVector(e),this.sub(fe)}reflect(e){return this.sub(fe.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fe=new R,pe=new de,z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return M(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(me.makeScale(e,t)),this}rotate(e){return M(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(me.makeRotation(-e)),this}translate(e,t){return M(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(me.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},me=new z,he=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ge=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_e=function(){let e={enabled:!0,workingColorSpace:C,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ve(e.r),e.g=ve(e.g),e.b=ve(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ye(e.r),e.g=ye(e.g),e.b=ye(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?w:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[C]:{primaries:t,whitePoint:r,transfer:w,toXYZ:he,fromXYZ:ge,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:S},outputColorSpaceConfig:{drawingBufferColorSpace:S}},[S]:{primaries:t,whitePoint:r,transfer:T,toXYZ:he,fromXYZ:ge,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:S}}}),e}();function ve(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ye(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var be,xe=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{be===void 0&&(be=E(`canvas`)),be.width=e.width,be.height=e.height;let t=be.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=be}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=E(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ve(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ve(t[e]/255)*255):t[e]=ve(t[e]);return{data:t,width:e.width,height:e.height}}return A(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Se=0,Ce=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Se++}),this.uuid=re(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(we(r[t].image)):e.push(we(r[t]))}else e=we(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xe.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(A(`Texture: Unable to serialize Texture.`),{})}var Te=0,Ee=new R,et=class e extends N{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=sc,i=sc,a=o,s=c,u=p,d=l,f=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Te++}),this.uuid=re(),this.name=``,this.source=new Ce(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ee).x}get height(){return this.source.getSize(Ee).y}get depth(){return this.source.getSize(Ee).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){A(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?A(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case at:e.x-=Math.floor(e.x);break;case sc:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case at:e.y-=Math.floor(e.y);break;case sc:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};et.DEFAULT_IMAGE=null,et.DEFAULT_MAPPING=300,et.DEFAULT_ANISOTROPY=1;var tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=I(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nt=class extends N{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new et({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ce(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rt=class extends nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},it=class extends et{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sc,this.minFilter=Sc,this.wrapR=sc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends et{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sc,this.minFilter=Sc,this.wrapR=sc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},B=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ot.setFromMatrixColumn(e,0).length(),i=1/ot.setFromMatrixColumn(e,1).length(),a=1/ot.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(st,e,ct)}lookAt(e,t,n){let r=this.elements;return ut.subVectors(e,t),ut.lengthSq()===0&&(ut.z=1),ut.normalize(),lt.crossVectors(n,ut),lt.lengthSq()===0&&(Math.abs(n.z)===1?ut.x+=1e-4:ut.z+=1e-4,ut.normalize(),lt.crossVectors(n,ut)),lt.normalize(),H.crossVectors(ut,lt),r[0]=lt.x,r[4]=H.x,r[8]=ut.x,r[1]=lt.y,r[5]=H.y,r[9]=ut.y,r[2]=lt.z,r[6]=H.z,r[10]=ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ot.set(r[0],r[1],r[2]).length(),o=ot.set(r[4],r[5],r[6]).length(),s=ot.set(r[8],r[9],r[10]).length();i<0&&(a=-a),V.copy(this);let c=1/a,l=1/o,u=1/s;return V.elements[0]*=c,V.elements[1]*=c,V.elements[2]*=c,V.elements[4]*=l,V.elements[5]*=l,V.elements[6]*=l,V.elements[8]*=u,V.elements[9]*=u,V.elements[10]*=u,t.setFromRotationMatrix(V),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ot=new R,V=new B,st=new R(0,0,0),ct=new R(1,1,1),lt=new R,H=new R,ut=new R,dt=new B,ft=new de,pt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:A(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ft.setFromEuler(this),this.setFromQuaternion(ft,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pt.DEFAULT_ORDER=`XYZ`;var mt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ht=0,gt=new R,_t=new de,vt=new B,yt=new R,bt=new R,xt=new R,St=new de,Ct=new R(1,0,0),wt=new R(0,1,0),Tt=new R(0,0,1),Et={type:`added`},en={type:`removed`},tn={type:`childadded`,child:null},nn={type:`childremoved`,child:null},rn=!0,an=!0,on=class e extends N{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ht++}),this.uuid=re(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new pt,r=new de,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new z}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=rn,this.matrixWorldAutoUpdate=an,this.matrixWorldNeedsUpdate=!1,this.layers=new mt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _t.setFromAxisAngle(e,t),this.quaternion.multiply(_t),this}rotateOnWorldAxis(e,t){return _t.setFromAxisAngle(e,t),this.quaternion.premultiply(_t),this}rotateX(e){return this.rotateOnAxis(Ct,e)}rotateY(e){return this.rotateOnAxis(wt,e)}rotateZ(e){return this.rotateOnAxis(Tt,e)}translateOnAxis(e,t){return gt.copy(e).applyQuaternion(this.quaternion),this.position.add(gt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ct,e)}translateY(e){return this.translateOnAxis(wt,e)}translateZ(e){return this.translateOnAxis(Tt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yt.copy(e):yt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vt.lookAt(bt,yt,this.up):vt.lookAt(yt,bt,this.up),this.quaternion.setFromRotationMatrix(vt),r&&(vt.extractRotation(r.matrixWorld),_t.setFromRotationMatrix(vt),this.quaternion.premultiply(_t.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?j(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Et),tn.child=e,this.dispatchEvent(tn),tn.child=null):j(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vt.multiply(e.parent.matrixWorld)),e.applyMatrix4(vt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Et),tn.child=e,this.dispatchEvent(tn),tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bt,e,xt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bt,St,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return M(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){M(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),rn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return M(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),an}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){M(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),an=e}};on.DEFAULT_UP=new R(0,1,0);var sn=class extends on{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cn={type:`move`},ln=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},un={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},dn={h:0,s:0,l:0},fn={h:0,s:0,l:0};function pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=S){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_e.workingColorSpace){return this.r=e,this.g=t,this.b=n,_e.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_e.workingColorSpace){if(e=ie(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pn(i,r,e+1/3),this.g=pn(i,r,e),this.b=pn(i,r,e-1/3)}return _e.colorSpaceToWorking(this,r),this}setStyle(e,t=S){function n(t){t!==void 0&&parseFloat(t)<1&&A(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:A(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);A(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=S){let n=un[e.toLowerCase()];return n===void 0?A(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ve(e.r),this.g=ve(e.g),this.b=ve(e.b),this}copyLinearToSRGB(e){return this.r=ye(e.r),this.g=ye(e.g),this.b=ye(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=S){return _e.workingToColorSpace(mn.copy(this),e),Math.round(I(mn.r*255,0,255))*65536+Math.round(I(mn.g*255,0,255))*256+Math.round(I(mn.b*255,0,255))}getHexString(e=S){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_e.workingColorSpace){_e.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,i=mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_e.workingColorSpace){return _e.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=S){_e.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(fn),dn.s===0&&(dn.h=fn.h),fn.s===0&&(fn.h=dn.h);let n=ae(dn.h,fn.h,t),r=ae(dn.s,fn.s,t),i=ae(dn.l,fn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new U;U.NAMES=un;var hn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},gn=class extends on{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pt,this.environmentIntensity=1,this.environmentRotation=new pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new R,vn=new R,yn=new R,bn=new R,xn=new R,Sn=new R,Cn=new R,wn=new R,Tn=new R,En=new R,er=new tt,tr=new tt,nr=new tt,rr=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_n.subVectors(e,t),r.cross(_n);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_n.subVectors(r,t),vn.subVectors(n,t),yn.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(vn),s=_n.dot(yn),c=vn.dot(vn),l=vn.dot(yn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bn)!==null&&bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bn.x),s.addScaledVector(a,bn.y),s.addScaledVector(o,bn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return er.setScalar(0),tr.setScalar(0),nr.setScalar(0),er.fromBufferAttribute(e,t),tr.fromBufferAttribute(e,n),nr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(er,i.x),a.addScaledVector(tr,i.y),a.addScaledVector(nr,i.z),a}static isFrontFacing(e,t,n,r){return _n.subVectors(n,t),vn.subVectors(e,t),_n.cross(vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),_n.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xn.subVectors(r,n),Sn.subVectors(i,n),wn.subVectors(e,n);let s=xn.dot(wn),c=Sn.dot(wn);if(s<=0&&c<=0)return t.copy(n);Tn.subVectors(e,r);let l=xn.dot(Tn),u=Sn.dot(Tn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xn,a);En.subVectors(e,i);let f=xn.dot(En),p=Sn.dot(En);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xn,a).addScaledVector(Sn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ir=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,or):or.fromBufferAttribute(r,t),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),hr.subVectors(this.max,mr),cr.subVectors(e.a,mr),lr.subVectors(e.b,mr),ur.subVectors(e.c,mr),!yr(vr,cr,lr,ur,hr)))return!1;dr.subVectors(lr,cr),fr.subVectors(ur,lr),pr.subVectors(cr,ur);let t=[0,-dr.z,dr.y,0,-fr.z,fr.y,0,-pr.z,pr.y,dr.z,0,-dr.x,fr.z,0,-fr.x,pr.z,0,-pr.x,-dr.y,dr.x,0,-fr.y,fr.x,0,-pr.y,pr.x,0];return yr(t,cr,lr,ur,hr)?(gr.crossVectors(dr,fr),t=[gr.x,gr.y,gr.z],yr(t,cr,lr,ur,hr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new R,new R,new R,new R,new R,new R,new R,new R],or=new R,sr=new ir,cr=new R,lr=new R,ur=new R,dr=new R,fr=new R,pr=new R,mr=new R,hr=new R,gr=new R,_r=new R,vr=[1,0,0,0,1,0,0,0,1];function yr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_r.fromArray(e,a);let o=i.x*Math.abs(_r.x)+i.y*Math.abs(_r.y)+i.z*Math.abs(_r.z),s=t.dot(_r),c=n.dot(_r),l=r.dot(_r);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var br=new R,xr=new L,Sr=0,Cr=class extends N{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=d,this.version=0,this._normalizationScale=e===void 0?void 0:se(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix4(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyNormalMatrix(e),this.setXYZ(t,br.x,br.y,br.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.transformDirection(e),this.setXYZ(t,br.x,br.y,br.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ce(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?le(e,this.array):Math.round(e*t)}},wr=class extends Cr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tr=class extends Cr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends Cr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Er=new ir,ei=new R,ti=new R,ni=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ei.subVectors(e,this.center);let t=ei.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ei,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ti.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ei.copy(e.center).add(ti)),this.expandByPoint(ei.copy(e.center).sub(ti)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=0,ii=new B,ai=new on,oi=new R,si=new ir,ci=new ir,li=new R,ui=new R,di=new R,fi=class e extends N{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=re(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Tr:wr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return ai.lookAt(e),ai.updateMatrix(),this.applyMatrix4(ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&A(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)j(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];si.setFromBufferAttribute(n),this.morphTargetsRelative?(ui.addVectors(this.boundingBox.min,si.min),di.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(ui),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&j(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)j(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ci.setFromBufferAttribute(n),this.morphTargetsRelative?(ui.addVectors(si.min,ci.min),di.addVectors(si.max,ci.max),si.expandByPoint(ui),si.expandByPoint(di)):(si.expandByPoint(ci.min),si.expandByPoint(ci.max))}si.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)li.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(li));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)li.fromBufferAttribute(a,t),o&&(oi.fromBufferAttribute(e,t),li.add(oi)),r=Math.max(r,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&j(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){j(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cr(a,r,i)}if(this.index===null)return A(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=re()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=re()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var hi=new R,gi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:se(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){O(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){O(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ce(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?le(e,this.data.array):Math.round(e*t)}},_i=new R,vi=new R,yi=new z,bi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_i.subVectors(n,t).cross(vi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_i),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yi.getNormalMatrix(e),r=this.coplanarPoint(_i).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xi=0,Si=class extends N{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xi++}),this.uuid=re(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){A(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?A(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wi,Ti=new R,Ei=new R,ea=new R,ta=new L,na=new L,ra=new B,ia=new R,aa=new R,oa=new R,sa=new L,ca=new L,la=new L,ua=class extends on{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type=`Sprite`,wi===void 0){wi=new fi;let e=new pi(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute(`position`,new gi(e,3,0,!1)),wi.setAttribute(`uv`,new gi(e,2,3,!1))}this.geometry=wi,this.material=e,this.center=new L(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&j(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ei.setFromMatrixScale(this.matrixWorld),ra.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-ea.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;da(ia.set(-.5,-.5,0),ea,a,Ei,r,i),da(aa.set(.5,-.5,0),ea,a,Ei,r,i),da(oa.set(.5,.5,0),ea,a,Ei,r,i),sa.set(0,0),ca.set(1,0),la.set(1,1);let o=e.ray.intersectTriangle(ia,aa,oa,!1,Ti);if(o===null&&(da(aa.set(-.5,.5,0),ea,a,Ei,r,i),ca.set(0,1),(o=e.ray.intersectTriangle(ia,oa,aa,!1,Ti))===null))return;let s=e.ray.origin.distanceTo(Ti);s<e.near||s>e.far||t.push({distance:s,point:Ti.clone(),uv:rr.getInterpolation(Ti,ia,aa,oa,sa,ca,la,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function da(e,t,n,r,i,a){ta.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?na.copy(ta):(na.x=a*ta.x-i*ta.y,na.y=i*ta.x+a*ta.y),e.copy(t),e.x+=na.x,e.y+=na.y,e.applyMatrix4(ra)}var fa=new R,pa=new R,ma=new R,ha=new R,ga=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fa.copy(this.origin).addScaledVector(this.direction,t),fa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pa.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(pa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ma),o=ha.dot(this.direction),s=-ha.dot(ma),c=ha.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pa).addScaledVector(ma,d),f}intersectSphere(e,t){if(e.radius<0)return null;fa.subVectors(e.center,this.origin);let n=fa.dot(this.direction),r=fa.dot(fa)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fa)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,I=k-P*A,ie=j-N*ee,ae=M-P*ee,oe=ie*I-ae*re,se=te*ae-ne*ie,ce=re*ne-I*te;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=F*(oe*D+se*A+ce*ee);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_a=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},va=new B,ya=new ga,ba=new ni,xa=new R,Sa=new R,Ca=new R,wa=new R,Ta=new R,Ea=new R,eo=new R,to=new L,no=new L,ro=new L,io=new tt,ao=new tt,oo=new R,so=new R,co=class extends on{constructor(e=new fi,t=new _a){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ao.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(io.fromBufferAttribute(a[e],t),o?ao.addScaledVector(io,r):ao.addScaledVector(io.sub(n),r))}n.add(ao)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ya.copy(e.ray).recast(e.near),ba.containsPoint(ya.origin)===!1&&(ya.intersectSphere(ba,xa)===null||ya.origin.distanceToSquared(xa)>(e.far-e.near)**2)||(va.copy(i).invert(),ya.copy(e.ray).applyMatrix4(va),(n.boundingBox===null||ya.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ya)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=lo(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=lo(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=lo(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=lo(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lo(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Sa),e.getVertexAttribute(`position`,c,Ca),e.getVertexAttribute(`position`,l,wa);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;so.copy(s),so.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(so);return c<n.near||c>n.far?null:{distance:c,point:so.clone(),object:e}}(e,t,n,r,Sa,Ca,wa,oo);if(u){let t=new R;rr.getBarycoord(oo,Sa,Ca,wa,t),i&&(e.getVertexAttribute(`uv`,s,to),e.getVertexAttribute(`uv`,c,no),e.getVertexAttribute(`uv`,l,ro),u.uv=new L().addScaledVector(to,t.x).addScaledVector(no,t.y).addScaledVector(ro,t.z)),a&&(e.getVertexAttribute(`uv1`,s,to),e.getVertexAttribute(`uv1`,c,no),e.getVertexAttribute(`uv1`,l,ro),u.uv1=new L().addScaledVector(to,t.x).addScaledVector(no,t.y).addScaledVector(ro,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ta),e.getVertexAttribute(`normal`,c,Ea),e.getVertexAttribute(`normal`,l,eo),u.normal=new R().addScaledVector(Ta,t.x).addScaledVector(Ea,t.y).addScaledVector(eo,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};rr.getNormal(Sa,Ca,wa,n.normal),u.face=n,u.barycoord=t}return u}var uo=new tt,fo=new tt,po=new tt,mo=new tt,ho=new tt,go=new R,_o=new ni,vo=new B,yo=new ga,bo=class extends co{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new B,this.bindMatrixInverse=new B,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ir),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,go),this.boundingBox.expandByPoint(go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,go),this.boundingSphere.expandByPoint(go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(r),e.ray.intersectsSphere(_o)!==!1&&(vo.copy(r).invert(),yo.copy(e.ray).applyMatrix4(vo),this.boundingBox===null||yo.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,yo))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ho.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ho),n.x=ho.x,n.y=ho.y,n.z=ho.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():A(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fo.fromBufferAttribute(r.attributes.skinIndex,e),po.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(uo.copy(t),t.set(0,0,0,0)):(uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),uo.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=po.getComponent(e);if(r!==0){let i=fo.getComponent(e);mo.copy(uo).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(mo,r)}}return t.isVector4&&(t.w=uo.w),t.applyMatrix4(this.bindMatrixInverse)}},xo=class extends on{constructor(){super(),this.isBone=!0,this.type=`Bone`}},So=class extends et{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sc,l=Sc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Co=new B,wo=new B,To=class e{constructor(e=[],t=[]){this.uuid=re(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){A(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new B)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new B;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:wo;Co.multiplyMatrices(i,t[r]),Co.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new So(t,e,e,p,d);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(A(`Skeleton: No bone found with UUID:`,r),i=new xo),this.bones.push(i),this.boneInverses.push(new B().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Eo=class extends Cr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new B,ts=new B,ns=[],rs=new ir,is=new B,as=new co,os=new ni,ss=class extends co{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,is)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),rs.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(rs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),os.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,es),ts.multiplyMatrices(n,es),as.matrixWorld=ts,as.raycast(e,ns);for(let e=0,n=ns.length;e<n;e++){let n=ns[e];n.instanceId=i,n.object=this,t.push(n)}ns.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(r*this.count),r,this.count,1028,d));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new ni,ls=new L(.5,.5),us=new R,ds=class{constructor(e=new bi,t=new bi,n=new bi,r=new bi,i=new bi,a=new bi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476+ls.distanceTo(e.center),cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(us.x=r.normal.x>0?e.max.x:e.min.x,us.y=r.normal.y>0?e.max.y:e.min.y,us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fs=new B,ps=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ds),n[e].setFromProjectionMatrix(fs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ds),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ms=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hs=new R,gs=new R,_s=new B,vs=new ga,ys=new ni,bs=new R,xs=new R,Ss=class extends on{constructor(e=new fi,t=new ms){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)hs.fromBufferAttribute(t,e-1),gs.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=hs.distanceTo(gs);e.setAttribute(`lineDistance`,new W(n,1))}else A(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),ys.radius+=i,e.ray.intersectsSphere(ys)===!1)return;_s.copy(r).invert(),vs.copy(e.ray).applyMatrix4(_s);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Cs(this,e,vs,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Cs(this,e,vs,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Cs(this,e,vs,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Cs(this,e,vs,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cs(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(hs.fromBufferAttribute(s,i),gs.fromBufferAttribute(s,a),n.distanceSqToSegment(hs,gs,bs,xs)>r)return;bs.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(bs);if(!(c<t.near||c>t.far))return{distance:c,point:xs.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ws=new R,Ts=new R,Es=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ws.fromBufferAttribute(t,e),Ts.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ws.distanceTo(Ts);e.setAttribute(`lineDistance`,new W(n,1))}else A(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ec=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tc=new B,nc=new ga,rc=new ni,ic=new R,ac=class extends on{constructor(e=new fi,t=new ec){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),rc.radius+=i,e.ray.intersectsSphere(rc)===!1)return;tc.copy(r).invert(),nc.copy(e.ray).applyMatrix4(tc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ic.fromBufferAttribute(l,n),oc(ic,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ic.fromBufferAttribute(l,a),oc(ic,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function oc(e,t,n,r,i,a,o){let s=nc.distanceSqToPoint(e);if(s<n){let n=new R;nc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var t=class extends et{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},cc=class extends et{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends et{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},uc=class extends et{constructor(e,t,n=u,r,i,a,o=Sc,s=Sc,c,l=m,d=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ce(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dc=class extends uc{constructor(e,t=u,n=301,r,i,a=Sc,o=Sc,s,c=m){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fc=class extends et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pc=class e extends fi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mc=class e extends fi{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hc=class e extends fi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gc=class e extends hc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class e extends fi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vc=class e extends _c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){A(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new L:new R);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new B;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(I(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(I(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bc=class extends yc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends bc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Cc=new R,wc=new R,Tc=new r,Ec=new r,el=new r,tl=class extends yc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(wc.subVectors(n[0],n[1]).add(n[0]),s=wc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Cc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Cc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Tc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Ec.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),el.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Tc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Ec.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),el.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Tc.calc(o),Ec.calc(o),el.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function rl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function il(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var al=class extends yc{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(il(e,n.x,r.x,i.x,a.x),il(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends yc{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(il(e,n.x,r.x,i.x,a.x),il(e,n.y,r.y,i.y,a.y),il(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends yc{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends yc{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new R){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends yc{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2;return t.set(rl(e,n.x,r.x,i.x),rl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends yc{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2;return t.set(rl(e,n.x,r.x,i.x),rl(e,n.y,r.y,i.y),rl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends yc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(nl(a,o.x,s.x,c.x,l.x),nl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:tl,CubicBezierCurve:al,CubicBezierCurve3:ol,EllipseCurve:bc,LineCurve:sl,LineCurve3:cl,QuadraticBezierCurve:ll,QuadraticBezierCurve3:ul,SplineCurve:dl}),pl=class extends yc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ml=class extends pl{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sl(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ll(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new al(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new dl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new bc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hl=class extends ml{constructor(e){super(e),this.uuid=re(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ml().fromJSON(n))}return this}};function gl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_l(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_l(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(tu(o))}i.sort(wl);for(let e=0;e<i.length;e++)n=Tl(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return yl(a,o,n,s,c,l,0),o}function _l(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fu(i/r|0,e[i],e[i+1],a);return a&&ou(a,a.next)&&(pu(a),a=a.next),a}function vl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ou(n,n.next)||au(n.prev,n,n.next)===0)){if(pu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function yl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=eu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xl(e,r,i,a):bl(e))t.push(c.i,e.i,l.i),pu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Sl(vl(e),t),yl(e,t,n,r,i,a,2)):o===2&&Cl(e,t,n,r,i,a):yl(vl(e),t,n,r,i,a,1);break}}}function bl(e){let t=e.prev,n=e.next;if(au(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ru(r,o,i,s,a,c,p.x,p.y)&&au(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xl(e,t,n,r){let i=e.prev,a=e.next;if(au(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=eu(f,p,t,n,r),_=eu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ru(o,l,s,u,c,d,v.x,v.y)&&au(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ru(o,l,s,u,c,d,y.x,y.y)&&au(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ru(o,l,s,u,c,d,v.x,v.y)&&au(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ru(o,l,s,u,c,d,y.x,y.y)&&au(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ou(r,i)&&su(r,n,n.next,i)&&uu(r,i)&&uu(i,r)&&(t.push(r.i,n.i,i.i),pu(n),pu(n.next),n=e=i),n=n.next}while(n!==e);return vl(n)}function Cl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&iu(o,e)){let s=du(o,e);o=vl(o,o.next),s=vl(s,s.next),yl(o,t,n,r,i,a,0),yl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Tl(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ou(e,n))return n;do{if(ou(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&nu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);uu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&El(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=du(n,e);return vl(r,r.next),vl(n,n.next)}function El(e,t){return au(e.prev,e,t.prev)<0&&au(t.next,e,e.next)<0}function eu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function tu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function nu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ru(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&nu(e,t,n,r,i,a,o,s)}function iu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&su(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(uu(e,t)&&uu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(au(e.prev,e,t.prev)||au(e,t.prev,t))||ou(e,t)&&au(e.prev,e,e.next)>0&&au(t.prev,t,t.next)>0)}function au(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ou(e,t){return e.x===t.x&&e.y===t.y}function su(e,t,n,r){let i=lu(au(e,t,n)),a=lu(au(e,t,r)),o=lu(au(n,r,e)),s=lu(au(n,r,t));return!!(i!==a&&o!==s||i===0&&cu(e,n,t)||a===0&&cu(e,r,t)||o===0&&cu(n,e,r)||s===0&&cu(n,t,r))}function cu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function lu(e){return e>0?1:e<0?-1:0}function uu(e,t){return au(e.prev,e,e.next)<0?au(e,t,e.next)>=0&&au(e,e.prev,t)>=0:au(e,t,e.prev)<0||au(e,e.next,t)<0}function du(e,t){let n=mu(e.i,e.x,e.y),r=mu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fu(e,t,n,r){let i=mu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var hu=class{static triangulate(e,t,n=2){return gl(e,t,n)}},gu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_u(e),vu(n,e);let a=e.length;t.forEach(_u);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vu(n,t[e]);let o=hu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _u(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yu=class e extends fi{constructor(e=new hl([new L(.5,.5),new L(-.5,.5),new L(-.5,-.5),new L(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?bu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new R,b=new R,x=new R}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;gu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];gu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||j(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new L(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new L(r/a,i/a)}let M=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),M[e]=A(D[e],D[n],D[r]);let ee=[],N,P=M.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);ee.push(N),P=P.concat(N)}let F;if(p===0)F=gu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],M[t],a);I(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);I(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=gu.triangulateShape(e,t)}let te=F.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),I(x.x,x.y,x.z)):I(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),I(x.x,x.y,x.z)):I(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],M[e],r);I(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?I(i.x,i.y+g[s-1].y,g[s-1].x+n):I(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function I(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fl[i.type]().fromJSON(i)),new e(r,t.options)}},bu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new L(a,o),new L(s,c),new L(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new L(o,1-c),new L(l,1-d),new L(f,1-m),new L(h,1-_)]:[new L(s,1-c),new L(u,1-d),new L(p,1-m),new L(g,1-_)]}},xu=class e extends _c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Su=class e extends fi{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=I(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Cu=class e extends fi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wu=class e extends fi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new R,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Tu=class e extends fi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Eu=class e extends fi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ed=class e extends fi{constructor(e=new ul(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,s=new R,c=new L,l=new R,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},td=class extends Si{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new U(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function nd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(id(i))i.isRenderTargetTexture?(A(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(id(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rd(e){let t={};for(let n=0;n<e.length;n++){let r=nd(e[n]);for(let e in r)t[e]=r[e]}return t}function id(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ad(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var od={clone:nd,merge:rd},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ld=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new B().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ud=class extends ld{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},dd=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fd=class extends dd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return I(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return M(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){M(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pd=class extends Si{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new U(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},md=class extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _d(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function yd(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function bd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var xd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sd=class extends xd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:y,endingEnd:y}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case b:i=e,o=2*t-n;break;case x:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case b:a=e,s=2*n-t;break;case x:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cd=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wd=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Td=class extends xd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tf(n,t,g,y,r);i[p]=Ed(x,o,_,b,m)}return i}};function Ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ef(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ef(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_d(t,this.TimeBufferType),this.values=_d(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_d(e.times,Array),values:_d(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vd(e.settings)&&(n.settings={inTangents:_d(e.settings.inTangents,Array),outTangents:_d(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _:t=this.InterpolantFactoryMethodDiscrete;break;case v:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return A(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _;case this.InterpolantFactoryMethodLinear:return v;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vd(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(j(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(j(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){j(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){j(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){j(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nf.prototype.ValueTypeName=``,nf.prototype.TimeBufferType=Float32Array,nf.prototype.ValueBufferType=Float32Array,nf.prototype.DefaultInterpolation=v;var of=class extends nf{constructor(e,t,n){super(e,t,n)}};of.prototype.ValueTypeName=`bool`,of.prototype.ValueBufferType=Array,of.prototype.DefaultInterpolation=_,of.prototype.InterpolantFactoryMethodLinear=void 0,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`color`;var cf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`number`;var lf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)de.slerpFlat(i,0,a,c-o,a,c,s);return i}},uf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}};uf.prototype.ValueTypeName=`quaternion`,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends nf{constructor(e,t,n){super(e,t,n)}};df.prototype.ValueTypeName=`string`,df.prototype.ValueBufferType=Array,df.prototype.DefaultInterpolation=_,df.prototype.InterpolantFactoryMethodLinear=void 0,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`vector`;var pf=class{constructor(e=``,t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=re(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(mf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(nf.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=yd(o);o=bd(o,1,c),s=bd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new cf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return cf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ff;case`color`:return sf;case`quaternion`:return uf;case`bool`:case`boolean`:return of;case`string`:return df}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),vd(e.settings)&&(n.settings={inTangents:_d(e.settings.inTangents,Float32Array),outTangents:_d(e.settings.outTangents,Float32Array)}),n}var hf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(gf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!gf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var _f=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},vf=class{constructor(e){this.manager=e===void 0?_f:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var yf={},bf=class extends Error{constructor(e,t){super(e),this.response=t}},xf=class extends vf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=hf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(yf[e]!==void 0){yf[e].push({onLoad:t,onProgress:n,onError:r});return}yf[e]=[],yf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&A(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=yf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new bf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{hf.add(`file:${e}`,t);let n=yf[e];delete yf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=yf[e];if(n===void 0)throw this.manager.itemError(e),t;delete yf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sf=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cf=class extends Sf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wf=new B,Tf=new R,Ef=new R,ep=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new B,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tp=new R,np=new de,rp=new R,ip=class extends on{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tp,np,rp),rp.x===1&&rp.y===1&&rp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tp,np,rp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tp,np,rp),rp.x===1&&rp.y===1&&rp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tp,np,rp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ap=new R,op=new L,sp=new L,cp=class extends ip{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ne*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(te*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ne*2*Math.atan(Math.tan(te*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ap.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ap.x,ap.y).multiplyScalar(-e/ap.z),ap.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ap.x,ap.y).multiplyScalar(-e/ap.z)}getViewSize(e,t){return this.getViewBounds(e,op,sp),t.subVectors(sp,op)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(te*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lp=class extends ep{constructor(){super(new cp(90,1,.5,500)),this.isPointLightShadow=!0}},up=class extends Sf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new lp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dp=class extends ip{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fp=class extends ep{constructor(){super(new dp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pp=class extends Sf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new fp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mp=class extends fi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hp=-90,gp=1,_p=class extends on{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cp(hp,gp,e,t);r.layers=this.layers,this.add(r);let i=new cp(hp,gp,e,t);i.layers=this.layers,this.add(i);let a=new cp(hp,gp,e,t);a.layers=this.layers,this.add(a);let o=new cp(hp,gp,e,t);o.layers=this.layers,this.add(o);let s=new cp(hp,gp,e,t);s.layers=this.layers,this.add(s);let c=new cp(hp,gp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vp=class extends cp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yp=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){de.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;de.multiplyQuaternionsFlat(e,a,e,t,e,n),de.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},bp=RegExp(`[\\[\\]\\.:\\/]`,`g`),xp=`[^\\[\\]\\.:\\/]`,Sp=`((?:WC+[\\/:])*)`.replace(`WC`,xp),Cp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xp),wp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xp),Tp=RegExp(`^`+Sp+`([^\\[\\]:\\/]+)?`+Cp+wp+`$`),Ep=[`material`,`materials`,`bones`,`map`],em=[`__proto__`,`constructor`,`prototype`],tm=class{constructor(e,t,n){let r=n||nm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bp,``)}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ep.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){A(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(em.includes(r)||em.includes(n.objectIndex)||em.includes(i)||em.includes(a)){j(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){j(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){j(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){j(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){j(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){j(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){j(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){j(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){j(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){j(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){j(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){j(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nm.Composite=tm,nm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nm.prototype.GetterByBindingType=[nm.prototype._getValue_direct,nm.prototype._getValue_array,nm.prototype._getValue_arrayElement,nm.prototype._getValue_toArray],nm.prototype.SetterByBindingTypeAndVersioning=[[nm.prototype._setValue_direct,nm.prototype._setValue_direct_setNeedsUpdate,nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_array,nm.prototype._setValue_array_setNeedsUpdate,nm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_arrayElement,nm.prototype._setValue_arrayElement_setNeedsUpdate,nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_fromArray,nm.prototype._setValue_fromArray_setNeedsUpdate,nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rm=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:y,endingEnd:y};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;if(this.blendMode===2501)for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);else for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===2202;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=b,r.endingEnd=b):(r.endingStart=e?this.zeroSlopeAtStart?b:y:x,r.endingEnd=t?this.zeroSlopeAtEnd?b:y:x),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},im=new Float32Array(1),am=class extends N{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new yp(nm.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Cd(new Float32Array(2),new Float32Array(2),1,im),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?pf.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?2500:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new rm(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?pf.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},om=new B,sm=class{constructor(e,t,n=0,r=1/0){this.ray=new ga(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):j(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,n=[]){return lm(e,this,n,t),n.sort(cm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)lm(e[r],this,n,t);return n.sort(cm),n}};function cm(e,t){return e.distance-t.distance}function lm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)lm(r[e],t,n,!0)}}var um=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=I(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(I(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var dm=class extends Es{constructor(e=10,t=10,n=4473924,r=8947848){n=new U(n),r=new U(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new fi;l.setAttribute(`position`,new W(s,3)),l.setAttribute(`color`,new W(c,3));let u=new ms({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},fm=class extends N{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function pm(e,t,n,r){let i=function(e){switch(e){case l:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case f:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case u:case 1013:case d:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/i.components*i.byteLength;case g:case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case p:case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?A(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var gm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},_m=class extends rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pc(5,5,5),i=new ld({name:`CubemapFromEquirect`,uniforms:nd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new co(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new _p(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _p(1,10,null),this._boxMesh=new co(new pc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ym(e,t,n){return new _m(e,{minFilter:c,generateMipmaps:t,type:f,colorSpace:C,depthBuffer:n})}function bm(e,t,n){return new ld({name:e,uniforms:t,vertexShader:gm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xm(e){return bm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sm(e){return bm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cm=256,wm=256,Tm=512,Em=class{constructor(e){this._cubeMapGenerator=new vm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(oe(6/i),16),Cm),s=Math.min(2*a,wm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ym(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oe(n),wm),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ym(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},eh={basic:{uniforms:rd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:gm.meshbasic_vert,fragmentShader:gm.meshbasic_frag},lambert:{uniforms:rd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:gm.meshlambert_vert,fragmentShader:gm.meshlambert_frag},phong:{uniforms:rd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gm.meshphong_vert,fragmentShader:gm.meshphong_frag},standard:{uniforms:rd([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gm.meshphysical_vert,fragmentShader:gm.meshphysical_frag},toon:{uniforms:rd([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:gm.meshtoon_vert,fragmentShader:gm.meshtoon_frag},matcap:{uniforms:rd([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:gm.meshmatcap_vert,fragmentShader:gm.meshmatcap_frag},points:{uniforms:rd([G.points,G.fog]),vertexShader:gm.points_vert,fragmentShader:gm.points_frag},dashed:{uniforms:rd([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gm.linedashed_vert,fragmentShader:gm.linedashed_frag},depth:{uniforms:rd([G.common,G.displacementmap]),vertexShader:gm.depth_vert,fragmentShader:gm.depth_frag},normal:{uniforms:rd([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:gm.meshnormal_vert,fragmentShader:gm.meshnormal_frag},sprite:{uniforms:rd([G.sprite,G.fog]),vertexShader:gm.sprite_vert,fragmentShader:gm.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gm.background_vert,fragmentShader:gm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:gm.backgroundCube_vert,fragmentShader:gm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gm.cube_vert,fragmentShader:gm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gm.equirect_vert,fragmentShader:gm.equirect_frag},distance:{uniforms:rd([G.common,G.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gm.distance_vert,fragmentShader:gm.distance_frag},shadow:{uniforms:rd([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:gm.shadow_vert,fragmentShader:gm.shadow_frag}};eh.physical={uniforms:rd([eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:gm.meshphysical_vert,fragmentShader:gm.meshphysical_frag};var th={r:0,b:0,g:0},nh=new B,rh=new z;rh.set(-1,0,0,0,1,0,0,0,1);function ih(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Em(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(th,ad(e)),n.buffers.color.setClear(th.r,th.g,th.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new co(new pc(1,1,1),new ld({name:`BackgroundCubeMaterial`,uniforms:nd(eh.backgroundCube.uniforms),vertexShader:eh.backgroundCube.vertexShader,fragmentShader:eh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rh),l.material.toneMapped=_e.getTransfer(i.colorSpace)!==T,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new co(new Cu(2,2),new ld({name:`BackgroundMaterial`,uniforms:nd(eh.background.uniforms),vertexShader:eh.background.vertexShader,fragmentShader:eh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_e.getTransfer(i.colorSpace)!==T,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ah(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function oh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(A(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&A(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&A(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ch(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bi,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lh=256,uh=3,dh=20,fh=256,ph=16,mh=3,hh=new R,gh=new U,_h=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gh));let h=new _p(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lh,oe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ym(e,!1,!1),n=Math.log2(e)-uh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ym(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`),this._integrationMaterial=bm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ph);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _m(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&M(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tr:wr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:j(`WebGLInfo: Unknown draw mode:`,r)}}}}function Ch(e,t,n){let r=new WeakMap,i=new tt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new it(g,m,h,u);_.type=d,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}f={count:u,texture:_,size:new L(m,h)},r.set(o,f),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function wh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Th={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eh(e,t,n,r,i,a){let o=new rt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fi;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new ud({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new co(u,d),m=new dp(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rt(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}),c=new rt(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new uc(t,n),a===!0&&(l.format=h,l.type=1020)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,d.defines={},_e.getTransfer(g)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Th[_];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var eg=new et,tg=new uc(1,1),ng=new dc(1),rg=new it,ig=new e,ag=new cc,og=[],sg=[],cg=new Float32Array(16),lg=new Float32Array(9),ug=new Float32Array(4);function dg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=og[i];if(a===void 0&&(a=new Float32Array(i),og[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mg(e,t){let n=sg[t];n===void 0&&(n=new Int32Array(t),sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2fv(this.addr,t),pg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fg(n,t))return;e.uniform3fv(this.addr,t),pg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4fv(this.addr,t),pg(n,t)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;ug.set(r),e.uniformMatrix2fv(this.addr,!1,ug),pg(n,r)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;lg.set(r),e.uniformMatrix3fv(this.addr,!1,lg),pg(n,r)}}function xg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;cg.set(r),e.uniformMatrix4fv(this.addr,!1,cg),pg(n,r)}}function Sg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2iv(this.addr,t),pg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3iv(this.addr,t),pg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4iv(this.addr,t),pg(n,t)}}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2uiv(this.addr,t),pg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3uiv(this.addr,t),pg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4uiv(this.addr,t),pg(n,t)}}function r_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r_(tg):eg,n.setTexture2D(t||a,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ig,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r_(ng):ag,n.setTextureCube(t||a,i)}function s_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rg,i)}function c_(e,t){e.uniform1fv(this.addr,t)}function l_(e,t){let n=dg(t,this.size,2);e.uniform2fv(this.addr,n)}function u_(e,t){let n=dg(t,this.size,3);e.uniform3fv(this.addr,n)}function d_(e,t){let n=dg(t,this.size,4);e.uniform4fv(this.addr,n)}function f_(e,t){let n=dg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p_(e,t){let n=dg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m_(e,t){let n=dg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h_(e,t){e.uniform1iv(this.addr,t)}function g_(e,t){e.uniform2iv(this.addr,t)}function __(e,t){e.uniform3iv(this.addr,t)}function v_(e,t){e.uniform4iv(this.addr,t)}function y_(e,t){e.uniform1uiv(this.addr,t)}function b_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function S_(e,t){e.uniform4uiv(this.addr,t)}function C_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r_(tg):eg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ig,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r_(ng):ag;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rg,a[e])}var e1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return s_}}(t.type)}},t1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return h_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return b_;case 36295:return x_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}(t.type)}},n1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r1=/(\w+)(\])?(\[|\.)?/g;function i1(e,t){e.seq.push(t),e.map[t.id]=t}function a1(e,t,n){let r=e.name,i=r.length;for(r1.lastIndex=0;;){let a=r1.exec(r),o=r1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i1(n,l===void 0?new e1(s,e,t):new t1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n1(s),i1(n,e)),n=e}}}var o1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c1=37297,l1=0,u1=new z;function d1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p1=new R;function m1(e){return e!==``}function h1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function v1(e){return e.replace(_1,y1)}function y1(e,t){let n=gm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v1(n)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x1(e){return e.replace(b1,S1)}function S1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T1={302:`ENVMAP_MODE_REFRACTION`},E1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m1).join(`
`)).length>0&&(g+=`
`)):(h=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m1).join(`
`),g=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f1[t];return n===void 0?(A(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gm.colorspace_pars_fragment,function(e,t){let n=function(e){_e._getMatrix(u1,_e.workingColorSpace,e);let t=`mat3( ${u1.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(e)){case w:return[t,`LinearTransferOETF`];case T:return[t,`sRGBTransferOETF`];default:return A(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_e.getLuminanceCoefficients(p1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p1.x.toFixed(4)}, ${p1.y.toFixed(4)}, ${p1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m1).join(`
`)),o=v1(o),o=h1(o,n),o=g1(o,n),s=v1(s),s=h1(s,n),s=g1(s,n),o=x1(o),s=x1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s1(i,i.VERTEX_SHADER,v),x=s1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d1(i,b,`vertex`),n=d1(i,x,`fragment`);j(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):A(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o1(i,m),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,c1)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t0=0,n0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r0(e),t.set(e,n)),n}},r0=class{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}};function i0(e,t,n,r,i,a){let o=new mt,s=new n0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&A(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,j;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,j=t.id}let M=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,I=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,L=i.anisotropy>0,de=i.clearcoat>0,R=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,z=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=L&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,ye=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,xe=R&&!!i.diffuseRoughnessMap,Se=z&&!!i.iridescenceMap,Ce=z&&!!i.iridescenceThicknessMap,we=me&&!!i.sheenColorMap,Te=me&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=he&&!!i.transmissionMap,rt=he&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,B=i.alphaTest>0,ot=!!i.alphaHash,V=!!i.extensions,st=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ct.length-1:null,envMapSize:re?ct[0].width:null,aoMap:I,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:L,anisotropyMap:ge,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:R,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:z,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:me,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:he,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:B,alphaHash:ot,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||L),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&_e.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&_e.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:V&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(V&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eh[t];n=od.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o0),r.length>1&&r.sort(t||s0),i.length>1&&i.sort(t||s0)}}}function l0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c0,e.set(t,[i])):n>=r.length?(i=new c0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new U};break;case`SpotLight`:n={position:new R,direction:new R,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var d0=0;function f0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p0(e){let t=new u0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new B,o=new B;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m0(e){let t=new p0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m0(e),t.set(n,[a])):r>=i.length?(a=new m0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`,v0=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],y0=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],b0=new B,x0=new R,S0=new R;function C0(e,t,n){let r=new ds,i=new L,a=new L,s=new tt,c=new hd,l=new gd,p={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new ld({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let b=new fi;b.setAttribute(`position`,new Cr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new co(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(t,n,c){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(A(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),p=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=C!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,p=t.length;l<p;l++){let p=t[l],_=p.shadow;if(_===void 0){A(`WebGLShadowMap:`,p,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;i.copy(_.mapSize);let b=_.getFrameExtents();i.multiply(b),a.copy(_.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/b.x),i.x=a.x*b.x,_.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/b.y),i.y=a.y*b.y,_.mapSize.y=a.y));let x=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=x,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(p.isPointLight){A(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new rt(i.x,i.y,{format:g,type:f,minFilter:o,magFilter:o,generateMipmaps:!1}),_.map.texture.name=p.name+`.shadowMap`,_.map.depthTexture=new uc(i.x,i.y,d),_.map.depthTexture.name=p.name+`.shadowMapDepth`,_.map.depthTexture.format=m,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=Sc,_.map.depthTexture.magFilter=Sc}else p.isPointLight?(_.map=new _m(i.x),_.map.depthTexture=new dc(i.x,u)):(_.map=new rt(i.x,i.y),_.map.depthTexture=new uc(i.x,i.y,u)),_.map.depthTexture.name=p.name+`.shadowMap`,_.map.depthTexture.format=m,this.type===1?(_.map.depthTexture.compareFunction=x?518:515,_.map.depthTexture.minFilter=o,_.map.depthTexture.magFilter=o):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=Sc,_.map.depthTexture.magFilter=Sc);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==i.x||_.map.height!==i.y)&&_.map.setSize(i.x,i.y);let S=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();p.isPointLight!==!0&&_.updateMatrices(p,c);let C=_.camera.layers.mask&0xfffffffe?_.camera.layers:c.layers;for(let t=0;t<S;t++){let i=_.getCamera(t);if(p.isPointLight){let e=_.camera,n=_.matrix,r=p.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x0.setFromMatrixPosition(p.matrixWorld),e.position.copy(x0),S0.copy(e.position),S0.add(v0[t]),e.up.copy(y0[t]),e.lookAt(S0),e.updateMatrixWorld(),n.makeTranslation(-x0.x,-x0.y,-x0.z),b0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(b0,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),v.viewport(s)}r=_.getFrustum(t),E(n,c,i,p,C,this.type)}_.isPointLightShadow!==!0&&this.type===3&&w(_,c),_.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(l,p,_)};function w(n,r){let a=t.update(x);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new rt(i.x,i.y,{format:g,type:f}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,v,x,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,y,x,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w0(e,t){let n=new function(){let t=!1,n=new tt,r=null,i=new tt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ee[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),A=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),A=M>=1);let P=null,F={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new tt().fromArray(te),I=new tt().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),L(!1),de(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:j(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:j(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:j(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:j(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function L(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function R(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),L(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:R,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),P!==t&&(e.activeTexture(t),P=t)},bindTexture:function(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+k-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){j(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){j(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){j(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){j(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){j(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){j(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){j(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){j(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){j(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){j(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},P=null,F={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new L,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):E(`canvas`)}function T(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),A(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&A(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];A(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||A(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?w:_e.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,A(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function ne(e){I(e.target)}function re(e){ie(e.target)}function I(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],d.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)A(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)A(`WebGLRenderer: Texture marked for update but image is incomplete`);else{z(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_e.getPrimaries(_e.workingColorSpace),r=i.colorSpace===``?null:_e.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let g=m[0],_=u.convert(i.format,i.colorSpace),v=u.convert(i.type),y=ee(i.internalFormat,_,v,i.normalized,i.colorSpace),b=i.isVideoTexture!==!0,x=c.__version===void 0||o===!0,S=s.dataReady,C=P(i,g),w;if(R(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(y=N(i.format===h,i.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,g.width,g.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let a=w[r];i.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?A(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(w=i.mipmaps,b&&x){w.length>0&&C++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,_,v,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,_,v,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,m[t]);for(let r=0;r<w.length;r++){let i=w[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}D(i)&&i.mipmapsAutoUpdate===!0&&O(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[at]:e.REPEAT,[sc]:e.CLAMP_TO_EDGE,[xc]:e.MIRRORED_REPEAT},ue={[Sc]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&M(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Sc),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),F(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_e.getPrimaries(_e.workingColorSpace),r=i.colorSpace===``?null:_e.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=T(i.image,!1,l.maxTextureSize);r=Se(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=ee(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);R(o,i);let g,v=i.mipmaps,y=i.isVideoTexture!==!0,b=d.__version===void 0||s===!0,x=c.dataReady,S=P(i,r);if(i.isDepthTexture)m=N(i.format===h,i.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,m,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)g=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,f,p,g.data);i.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,m,r.width,r.height),x&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,v[0].width,v[0].height,r.depth);for(let t=0,a=v.length;t<a;t++)if(g=v[t],i.format!==1023){if(f!==null){if(y){if(x){if(i.layerUpdates.size>0){let r=pm(g.width,g.height,i.format,i.type);for(let a of i.layerUpdates){let i=g.data.subarray(a*r/g.data.BYTES_PER_ELEMENT,(a+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,g.width,g.height,r.depth,0,g.data,0,0)}else A(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,g.width,g.height,r.depth,0,f,p,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,m,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)g=v[t],i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,f,p,g.data):f===null?A(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,r.width,r.height,r.depth),x){if(i.layerUpdates.size>0){let t=pm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,m,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<S;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=Ce(v[0]);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)g=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,g):n.texImage2D(e.TEXTURE_2D,t,m,f,p,g);i.generateMipmaps=!1}else if(y){if(b){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);D(i)&&i.mipmapsAutoUpdate===!0&&O(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=ee(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(l.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_e.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&A(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):j(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=oe;return e>=l.maxTextures&&A(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),F(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);D(i)?O(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),R(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),D(o)&&O(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);D(i)?O(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(D(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),O(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):I(t))}b.clear(),_.clear()}}function E0(e,t){return{convert:function(n,r=``){let i,a=_e.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,nv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ld({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new co(new Cu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rv=class extends N{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,d=null,f=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new nv,x={},S=t.getContextAttributes(),C=null,w=null,T=[],E=[],D=new L,O=null,k=null,j=new cp;j.viewport=new tt;let M=new cp;M.viewport=new tt;let ee=[j,M],N=new vp,P=null,F=null;function te(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,I);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}P=null,F=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(C),_=null,g=null,f=null,r=null,w=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function I(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new ln,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new ln,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new ln,T[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&A(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&A(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,I),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;S.depth&&(o=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?h:m,a=S.stencil?1020:u);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),g=f.createProjectionLayer(s),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),w=new rt(g.textureWidth,g.textureHeight,{format:p,type:l,depthTexture:new uc(g.textureWidth,g.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new rt(_.framebufferWidth,_.framebufferHeight,{format:p,type:l,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ne*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(g!==null||_!==null)return s},this.setFoveation=function(e){s=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)},this.getCameraTexture=function(e){return x[e]};let ae=null,oe=new mm;oe.setAnimationLoop(function(t,i){if(d=i.getViewerPose(c||a),v=i,d!==null){let t=d.views;_!==null&&(e.setRenderTargetFramebuffer(w,_.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=f.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=ee[n];o===void 0&&(o=new cp,o.layers.enable(n),o.viewport=new tt,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new fc,x[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},iv=new B,av=new z;av.set(-1,0,0,0,1,0,0,0,1);function ov(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(av),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ad(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?A(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):A(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lv=null,uv=class{constructor(e={}){let{canvas:t=function(){let e=E(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:_=!1,outputBufferType:v=l}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=a;let b=v,x=new Set([1033,1031,1029]),C=new Set([l,u,1012,1020,1017,1018]),w=new Uint32Array(4),T=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,M=null,ee=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,I=null,ie=null;this._outputColorSpace=S;let ae=0,oe=0,se=null,ce=-1,le=null,ue=new tt,L=new tt,de=null,fe=new U(0),pe=0,z=t.width,me=t.height,he=1,ge=null,ve=null,ye=new tt(0,0,z,me),be=new tt(0,0,z,me),xe=!1,Se=new ds,Ce=new ps,we=!1,Te=!1,Ee=new B,et=new R,nt=new tt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return se===null?he:1}let V=n;function st(e,n){return t.getContext(e,n)}let ct,lt,H,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),V===null){let t=`webgl2`;if((V=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),j(`WebGLRenderer: `+e.message),e}function rn(){ct=new yh(V),ct.init(),en=new E0(V,ct),lt=new sh(V,ct,e,en),H=new w0(V,ct),lt.reversedDepthBuffer&&_&&H.buffers.depth.setReversed(!0),re=V.createFramebuffer(),I=V.createFramebuffer(),ie=V.createFramebuffer(),ut=new Sh(V),dt=new a0,ft=new T0(V,ct,H,dt,lt,en,ut),pt=new vh(F),mt=new hm(V),tn=new ah(V,mt),ht=new bh(V,mt,ut,tn),gt=new wh(V,ht,mt,tn,ut),wt=new Ch(V,lt,ft),xt=new ch(dt),_t=new i0(F,pt,ct,lt,tn,xt),vt=new ov(F,dt),yt=new l0,bt=new h0(ct),Ct=new ih(F,pt,H,gt,y,d),St=new C0(F,gt,lt),nn=new sv(V,ut,lt,H),Tt=new oh(V,ct,ut),Et=new xh(V,ct,ut),ut.programs=_t.programs,F.capabilities=lt,F.extensions=ct,F.properties=dt,F.renderLists=yt,F.shadowMap=St,F.state=H,F.info=ut}b!==1009&&(P=new Eh(b,t.width,t.height,s,r,i));let an=new rv(F,V);function on(e){e.preventDefault(),O(`WebGLRenderer: Context Lost.`),te=!0}function sn(){O(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;rn(),ut.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function cn(e){j(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),dt.remove(e)}(t)}function un(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),we===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=an,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(z,me,!1))},this.getSize=function(e){return e.set(z,me)},this.setSize=function(e,n,r=!0){an.isPresenting?A(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)j(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){A(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),H.viewport(ue.copy(ye).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),H.scissor(L.copy(be).multiplyScalar(ot()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){H.setScissorTest(xe=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=x.has(t)}if(e){let e=se.texture.type,t=C.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,V.clearBufferuiv(V.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,V.clearBufferiv(V.COLOR,0,T))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),P!==null&&P.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),ft.dispose(),dt.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),tn.dispose(),nn.dispose(),_t.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=it),ft.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=se===null?F.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:_e.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,_=!!n.morphAttributes.color,v=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(v=F.toneMapping);let y=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,b=y===void 0?0:y.length,x=dt.get(r),S=M.state.lights;if(we===!0&&(Te===!0||e!==le)){let t=e===le&&r.id===ce;xt.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||i.isBatchedMesh&&x.batching===!1||!i.isBatchedMesh&&x.batching===!0||i.isBatchedMesh&&x.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&x.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&x.instancing===!1||!i.isInstancedMesh&&x.instancing===!0||i.isSkinnedMesh&&x.skinning===!1||!i.isSkinnedMesh&&x.skinning===!0||i.isInstancedMesh&&x.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&x.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&x.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&x.instancingMorph===!1&&i.morphTexture!==null?C=!0:x.envMap===u?r.fog===!0&&x.fog!==a||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==xt.numPlanes||x.numIntersection!==xt.numIntersection)?C=!0:x.vertexAlphas===d&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===_&&x.morphTargetsCount===b&&x.numLightProbeGrids===bn(M.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==v)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,v):xn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,T,x));let E=!1,O=!1,k=!1,A=T.getUniforms(),j=x.uniforms;if(H.useProgram(T.program)&&(k=O=E=!0),r.id!==ce&&(ce=r.id,O=!0),E||le!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,et.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,k=O=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,S.state.sunShadowMap,ft),S.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,S.state.directionalShadowMap,ft),S.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,S.state.spotShadowMap,ft),S.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,S.state.pointShadowMap,ft)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,ft),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,ft),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,ft));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&wt.update(i,n,T),(O||x.receiveShadow!==i.receiveShadow)&&(x.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(lv===null&&(lv=new So(cv,16,16,g,f),lv.name=`DFG_LUT`,lv.minFilter=o,lv.magFilter=o,lv.wrapS=sc,lv.wrapT=sc,lv.generateMipmaps=!1,lv.needsUpdate=!0),lv)),O){if(A.setValue(V,`toneMappingExposure`,F.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&vt.refreshFogUniforms(j,a),vt.refreshMaterialUniforms(j,r,he,me,M.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}o1.upload(V,Sn(x),j,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o1.upload(V,Sn(x),j,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,T),nn.bind(n,T)}}return T}(e,t,n,r,i);H.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,p=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let _=h-m;if(_<0||_===1/0)return;tn.setup(i,r,c,n,l);let v,y=Tt;if(l!==null&&(v=mt.get(l),(y=Et).setIndex(v)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*ot()),y.setMode(V.LINES)):y.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*ot()),i.isLineSegments?y.setMode(V.LINES):i.isLineLoop?y.setMode(V.LINE_LOOP):y.setMode(V.LINE_STRIP)}else i.isPoints?y.setMode(V.POINTS):i.isSprite&&y.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))y.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),y.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)y.renderInstances(m,_,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);y.renderInstances(m,_,t)}else y.render(m,_)},this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=bt.get(n),M.init(t),N.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,(we=xt.init(this.clippingPlanes,Te))===!0&&xt.setGlobalState(this.clippingPlanes,t),ne!==null&&St.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),M=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new mm;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=gt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,nt.z,s,t)}}else a.visible&&k.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),we===!0&&xt.setGlobalState(F.clippingPlanes,n),r&&H.viewport(ue.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new rt(1,1,{generateMipmaps:!0,type:e?f:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),(pe=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&Ct.render(n);let p=F.toneMapping;F.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),we===!0&&xt.setGlobalState(F.clippingPlanes,r),vn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(fe,pe),m!==void 0&&(r.viewport=m),F.toneMapping=p}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=it);let r=dt.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=_t.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){j(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=P!==null&&(se===null||n)&&P.begin(F,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,se),M=bt.get(e,N.length),M.init(t),M.state.textureUnits=ft.getTextureUnits(),N.push(M),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,2e3,t.reversedDepth),Te=this.localClippingEnabled,we=xt.init(this.clippingPlanes,Te),k=yt.get(e,ee.length),k.init(),ee.push(k),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,F.sortObjects)}hn(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(ge,ve),(at=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&Ct.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&xt.beginShadows();let i=M.state.shadowsArray;if(St.render(i,e,t),we===!0&&xt.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);at&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(k,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),at&&Ct.render(e),gn(k,e,t)}se!==null&&oe===0&&(ft.updateMultisampleRenderTarget(se),ft.updateRenderTargetMipmap(se)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),tn.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(M=N[N.length-1],ft.setTextureUnits(M.state.textureUnits),we===!0&&xt.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,ee.pop(),k=ee.length>0?ee[ee.length-1]:null,ne!==null&&ne.renderEnd()},this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),L.copy(e.scissor),de=e.scissorTest,H.viewport(ue),H.scissor(L),H.setScissorTest(de),ce=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),L.copy(e.scissor),de=e.scissorTest}else ue.copy(ye).multiplyScalar(he).round(),L.copy(be).multiplyScalar(he).round(),de=xe;if(n!==0&&(r=re),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ue),H.scissor(L),H.setScissorTest(de),i){let r=dt.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=dt.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=dt.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){j(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){j(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){j(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,I),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,H.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(e),t.unpackColorSpace=_e._getUnpackColorSpace()}},dv={none:{t:`ಸಹಜ`,sat:1,con:1,warm:[1,1,1],cool:[1,1,1],edge:0},bright:{t:`ಉಜ್ವಲ (ಹಾಸ್ಯ, ಮಕ್ಕಳು)`,sat:1.22,con:1,warm:[1.04,1.03,1],cool:[1.04,1.03,1.02],edge:-.12},gold:{t:`ಹೊನ್ನಿನ ಬಣ್ಣ (ರಾಜರ ಕಾಲ, ಭಕ್ತಿ)`,sat:1.05,con:1.1,warm:[1.1,1,.82],cool:[1.04,.97,.86],edge:.2},dust:{t:`ಧೂಳು (ಯುದ್ಧ)`,sat:.78,con:1.35,warm:[1.08,1,.84],cool:[.94,.98,1],edge:.35},cold:{t:`ತಣ್ಣನೆ ನೀಲಿ (ಭಯ)`,sat:.6,con:1,warm:[1,1.12,1.22],cool:[.95,1.2,1.5],edge:.4},teal:{t:`ಸಾಹಸ (ಕಿತ್ತಳೆ, ನೀಲಿ)`,sat:1.08,con:1.25,warm:[1.08,.99,.88],cool:[.8,1,1.1],edge:.3},dream:{t:`ಕನಸು (ಪ್ರೇಮ)`,sat:1.05,con:.8,warm:[1.08,1,1.01],cool:[1.06,.97,1.08],edge:0},old:{t:`ಹಳೆಯ ನೆನಪು`,sat:.32,con:1.05,warm:[1.12,1,.78],cool:[1.05,.95,.78],edge:.5},bw:{t:`ಕಪ್ಪು ಬಿಳುಪು`,sat:0,con:1.3,warm:[1,1,1],cool:[1,1,1],edge:.35}},fv={war:{t:`ಯುದ್ಧ`,d:`ಸೇನೆ, ಕೋಟೆ, ಕತ್ತಿ, ಬಿಲ್ಲು`,music:`war`,grade:`dust`,four:`strong`,story:`ಗಡಿಯ ವೀರ

ಅರಮನೆಯಲ್ಲಿ ವಿಕ್ರಮ ಎಂಬ ರಾಜ ಇದ್ದನು. ಅವನ ಬಳಿ ಭೀಮ ಎಂಬ ಸೈನಿಕ ಬಂದನು.
ಭೀಮ: "ಮಹಾರಾಜ, ಶತ್ರುಗಳು ಗಡಿ ದಾಟಿದ್ದಾರೆ!"
ವಿಕ್ರಮ: "ಹೆದರಬೇಡ ಭೀಮ. ನಾನೇ ಮುಂದೆ ಬರುತ್ತೇನೆ."

ಯುದ್ಧಭೂಮಿಯಲ್ಲಿ ವಿಕ್ರಮ ಮತ್ತು ಭೀಮ ನಿಂತರು. ಎದುರಿಗೆ ದುರ್ಜಯ ಎಂಬ ರಾಜ ಬಂದನು.
ವಿಕ್ರಮ: "ನಮ್ಮ ನಾಡಿಗಾಗಿ ಮುನ್ನುಗ್ಗಿ!"
ಭೀಮ ಬಿಲ್ಲಿನಿಂದ ಬಾಣ ಬಿಟ್ಟನು. ಭೀಮ ಮತ್ತು ದುರ್ಜಯ ಕತ್ತಿಯಿಂದ ಹೋರಾಡಿದರು. ವಿಕ್ರಮ ಯುದ್ಧವನ್ನು ಗೆದ್ದನು.

ಕೋಟೆಯಲ್ಲಿ ಭೀಮ ಡೋಲು ಬಾರಿಸಿದನು.
ವಿಕ್ರಮ: "ಇದು ನನ್ನ ಗೆಲುವಲ್ಲ, ನಮ್ಮೆಲ್ಲರ ಗೆಲುವು."`},village:{t:`ಹಳ್ಳಿ, ಕೆಲಸ`,d:`ಹೊಲ, ಅಡುಗೆ, ಸಂತೆ`,music:`folk`,grade:`none`,four:`none`,story:`ಬೆವರಿನ ಫಲ

ಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ರಾಮಣ್ಣ ಎಂಬ ರೈತ ಇದ್ದನು. ರಾಮಣ್ಣ ಗುದ್ದಲಿಯಿಂದ ಹೊಲ ಅಗೆದನು.
ರಾಮಣ್ಣ: "ಈ ಸಲ ಮಳೆ ಚೆನ್ನಾಗಿ ಬರುತ್ತದೆ."

ಮನೆಯಲ್ಲಿ ಲಕ್ಷ್ಮಿ ಎಂಬ ಮಹಿಳೆ ತರಕಾರಿ ಹೆಚ್ಚಿದಳು. ಲಕ್ಷ್ಮಿ ಒಲೆಯ ಮೇಲೆ ಅಡುಗೆ ಮಾಡಿದಳು.
ಲಕ್ಷ್ಮಿ: "ಊಟ ಸಿದ್ಧವಾಗಿದೆ, ಬೇಗ ಬನ್ನಿ."

ಸಂತೆಯಲ್ಲಿ ಲಕ್ಷ್ಮಿ ಬುಟ್ಟಿ ಹೊತ್ತು ನಡೆದಳು.
ರಾಮಣ್ಣ: "ನಮ್ಮ ಬೆಳೆಗೆ ಒಳ್ಳೆಯ ಬೆಲೆ ಸಿಕ್ಕಿತು!"
ಲಕ್ಷ್ಮಿ: "ಕಷ್ಟಪಟ್ಟರೆ ಫಲ ಸಿಗುತ್ತದೆ."`},family:{t:`ಕುಟುಂಬ`,d:`ಮನೆ, ಪ್ರೀತಿ, ಕಣ್ಣೀರು`,music:`sad`,grade:`none`,four:`none`,story:`ಅಮ್ಮನ ಪತ್ರ

ಮನೆಯಲ್ಲಿ ಸಾವಿತ್ರಿ ಎಂಬ ತಾಯಿ ಇದ್ದಳು. ರವಿ ಎಂಬ ಯುವಕ ದೂರದ ಊರಿಗೆ ಹೊರಟನು.
ಸಾವಿತ್ರಿ: "ಮಗನೇ, ಊಟ ಮಾಡುವುದನ್ನು ಮರೆಯಬೇಡ."
ರವಿ: "ಅಮ್ಮಾ, ಬೇಗ ಮರಳಿ ಬರುತ್ತೇನೆ."

ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಸಾವಿತ್ರಿ ಒಬ್ಬಳೇ ಇದ್ದಳು. ಸಾವಿತ್ರಿ ಫೋನ್ ಮಾಡಿದಳು.
ಸಾವಿತ್ರಿ: "ರವಿ, ನಿನ್ನನ್ನು ನೋಡಬೇಕು ಅನಿಸುತ್ತಿದೆ."

ರವಿ ಓಡಿ ಬಂದು ಕಣ್ಣೀರು ಹಾಕಿದನು.
ರವಿ: "ಅಮ್ಮಾ, ಇನ್ನು ನಿನ್ನನ್ನು ಬಿಟ್ಟು ಹೋಗುವುದಿಲ್ಲ."
ಸಾವಿತ್ರಿ: "ನೀನು ಬಂದೆಯಲ್ಲ, ಅಷ್ಟೇ ಸಾಕು."`},comedy:{t:`ಹಾಸ್ಯ`,d:`ನಗು, ತಮಾಷೆ`,music:`comedy`,grade:`bright`,four:`none`,story:`ಮರೆವಿನ ಅಜ್ಜ

ಮನೆಯಲ್ಲಿ ಶಾಮಣ್ಣ ಎಂಬ ಅಜ್ಜ ಇದ್ದನು. ಅವನ ಮೊಮ್ಮಗ ಚಿಂಟು ಎಂಬ ಹುಡುಗ ಅಲ್ಲೇ ಇದ್ದನು.
ಶಾಮಣ್ಣ: "ಚಿಂಟು, ನನ್ನ ಕನ್ನಡಕ ಎಲ್ಲಿದೆ?"
ಚಿಂಟು: "ಅಜ್ಜ, ಅದು ನಿಮ್ಮ ತಲೆ ಮೇಲಿದೆ!"
ಶಾಮಣ್ಣ ಯೋಚಿಸಿದನು.
ಶಾಮಣ್ಣ: "ಹಾಗಾದರೆ ನನ್ನ ತಲೆ ಎಲ್ಲಿದೆ?"
ಚಿಂಟು ಜೋರಾಗಿ ನಕ್ಕನು.
ಚಿಂಟು: "ಅಯ್ಯೋ ಅಜ್ಜ, ಅದು ಕನ್ನಡಕದ ಕೆಳಗಿದೆ!"`},horror:{t:`ಭಯಾನಕ`,d:`ಪಾಳು ಮನೆ, ರಾತ್ರಿ, ಗುಡುಗು`,music:`horror`,grade:`cold`,four:`strong`,story:`ಪಾಳು ಮನೆಯ ರಹಸ್ಯ

ರಾತ್ರಿ ಗುಡುಗು ಮಳೆಯಲ್ಲಿ ಪಾಳು ಮನೆಯ ಒಳಗೆ ಕಿರಣ್ ಎಂಬ ಹುಡುಗ ಬಂದನು. ಮೀನಾ ಎಂಬ ಹುಡುಗಿ ಜೊತೆಗಿದ್ದಳು.
ಮೀನಾ: "ಅಣ್ಣಾ, ಇಲ್ಲಿ ಯಾರೋ ಇದ್ದಾರೆ."
ಮೀನಾ ಭಯದಿಂದ ನಡುಗಿದಳು.
ಕಿರಣ್: "ಶ್! ಆ ಶಬ್ದ ಕೇಳಿಸಿತಾ?"
ಆಗ ಕತ್ತಲಿನಿಂದ ಒಬ್ಬ ಅಜ್ಜ ಬಂದನು.
ಅಜ್ಜ: "ಮಕ್ಕಳೇ, ಹೆದರಬೇಡಿ. ಇದು ನನ್ನ ಮನೆ."
ಕಿರಣ್: "ಆದರೆ ಈ ಮನೆ ನೂರು ವರ್ಷದಿಂದ ಖಾಲಿ ಇದೆ!"`},crime:{t:`ಅಪರಾಧ, ತನಿಖೆ`,d:`ಪೊಲೀಸ್, ನ್ಯಾಯಾಲಯ`,music:`suspense`,grade:`teal`,four:`soft`,story:`ಕಾಣೆಯಾದ ಕಿರೀಟ

ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಅರ್ಜುನ್ ಎಂಬ ಪೊಲೀಸ್ ಇದ್ದನು. ಅರ್ಜುನ್ ಫೋನ್ ಮಾಡಿದನು.
ಅರ್ಜುನ್: "ಕಿರೀಟ ಕಾಣೆಯಾಗಿದೆ. ಎಲ್ಲ ದಾರಿ ಮುಚ್ಚಿ."

ನಗರದಲ್ಲಿ ಮಂಜ ಎಂಬ ಕಳ್ಳ ಓಡಿದನು.
ಅರ್ಜುನ್: "ನಿಲ್ಲು! ತಪ್ಪಿಸಿಕೊಳ್ಳಲು ಆಗುವುದಿಲ್ಲ."
ಅರ್ಜುನ್ ಮತ್ತು ಮಂಜ ಹೊಡೆದಾಡಿದರು.

ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಮಂಜ ತಲೆ ತಗ್ಗಿಸಿ ನಿಂತನು.
ಮಂಜ: "ತಪ್ಪಾಯಿತು. ಕಿರೀಟ ಮರಳಿ ಕೊಡುತ್ತೇನೆ."
ಅರ್ಜುನ್: "ಸತ್ಯ ಒಪ್ಪಿಕೊಳ್ಳುವುದೇ ಮೊದಲ ಹೆಜ್ಜೆ."`},love:{t:`ಪ್ರೇಮ, ಮದುವೆ`,d:`ಮಂಟಪ, ಹಬ್ಬ, ಕುಣಿತ`,music:`love`,grade:`dream`,four:`none`,story:`ಮಲ್ಲಿಗೆ ಮದುವೆ

ನದಿ ದಡದಲ್ಲಿ ಅರುಣ ಎಂಬ ಯುವಕ ಇದ್ದನು. ಅಲ್ಲಿಗೆ ಸಂಧ್ಯಾ ಎಂಬ ಯುವತಿ ಬಂದಳು.
ಅರುಣ: "ಸಂಧ್ಯಾ, ನನ್ನನ್ನು ಮದುವೆ ಆಗುತ್ತೀಯಾ?"
ಸಂಧ್ಯಾ: "ಮೊದಲು ನಮ್ಮ ಅಪ್ಪನನ್ನು ಕೇಳು!"

ಮದುವೆ ಮಂಟಪದಲ್ಲಿ ಅರುಣ ಮತ್ತು ಸಂಧ್ಯಾ ನಿಂತರು.
ಅರುಣ: "ಇಂದಿನಿಂದ ನಮ್ಮ ದಾರಿ ಒಂದೇ."
ಸಂಧ್ಯಾ: "ಸುಖ ದುಃಖದಲ್ಲಿ ಜೊತೆಯಾಗಿರೋಣ."
ಎಲ್ಲರೂ ಚಪ್ಪಾಳೆ ತಟ್ಟಿದರು.`},devotion:{t:`ಭಕ್ತಿ`,d:`ದೇವಸ್ಥಾನ, ಗುರು, ಪ್ರಾರ್ಥನೆ`,music:`devotion`,grade:`gold`,four:`none`,story:`ನಿಜವಾದ ಪೂಜೆ

ಬೆಳಿಗ್ಗೆ ದೇವಸ್ಥಾನದಲ್ಲಿ ಶಂಕರ ಎಂಬ ಗುರು ಇದ್ದನು. ಅಲ್ಲಿಗೆ ಸೋಮ ಎಂಬ ರೈತ ಬಂದನು. ಸೋಮ ಕೈ ಮುಗಿದನು.
ಸೋಮ: "ಗುರುಗಳೇ, ದೇವರಿಗೆ ಕೊಡಲು ನನ್ನ ಬಳಿ ಏನೂ ಇಲ್ಲ."
ಶಂಕರ: "ಹಸಿದವನಿಗೆ ಊಟ ಕೊಟ್ಟೆಯಲ್ಲ, ಅದೇ ನಿಜವಾದ ಪೂಜೆ."
ಸೋಮ: "ಹಾಗಾದರೆ ದೇವರು ಎಲ್ಲರಲ್ಲೂ ಇದ್ದಾನೆ!"
ಶಂಕರ: "ಹೌದು ಮಗು. ಸೇವೆಯೇ ಭಕ್ತಿ."`},children:{t:`ಮಕ್ಕಳ ಕಥೆ`,d:`ಪ್ರಾಣಿಗಳು, ನೀತಿ`,music:`happy`,grade:`bright`,four:`none`,story:`ಸಿಂಹ ಮತ್ತು ಇಲಿ

ಒಂದು ಕಾಡಿನಲ್ಲಿ ಸಿಂಹ ಮಲಗಿತ್ತು. ಅಲ್ಲಿಗೆ ಒಂದು ಇಲಿ ಓಡಿ ಬಂತು.
ಸಿಂಹ: "ಯಾರು ನನ್ನ ನಿದ್ದೆ ಕೆಡಿಸಿದ್ದು?"
ಇಲಿ: "ಕ್ಷಮಿಸಿ ರಾಜ! ಮುಂದೆ ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ."
ಸಿಂಹ: "ಇಷ್ಟು ಚಿಕ್ಕವನು ನನಗೆ ಸಹಾಯವೇ? ಸರಿ, ಹೋಗು."

ಮರುದಿನ ಕಾಡಿನಲ್ಲಿ ಸಿಂಹ ಬಲೆಗೆ ಬಿದ್ದಿತು. ಇಲಿ ಬಲೆಯನ್ನು ಕಚ್ಚಿ ಬಿಡಿಸಿತು.
ಸಿಂಹ: "ಚಿಕ್ಕವರೂ ದೊಡ್ಡ ಸಹಾಯ ಮಾಡಬಲ್ಲರು!"`},adventure:{t:`ಸಾಹಸ`,d:`ಕಾಡು, ಬೆಟ್ಟ, ನಿಧಿ`,music:`suspense`,grade:`teal`,four:`soft`,story:`ಬೆಟ್ಟದ ನಿಧಿ

ಕಾಡಿನಲ್ಲಿ ವೀರು ಎಂಬ ಹುಡುಗ ನಡೆದನು. ಅವನ ಜೊತೆ ತಾರಾ ಎಂಬ ಹುಡುಗಿ ಇದ್ದಳು. ವೀರು ಯೋಚಿಸಿದನು.
ವೀರು: "ನಕ್ಷೆಯ ಪ್ರಕಾರ ನಿಧಿ ಬೆಟ್ಟದ ಮೇಲಿದೆ."
ತಾರಾ: "ಆದರೆ ದಾರಿಯಲ್ಲಿ ಹುಲಿ ಇದೆಯಂತೆ!"

ಬೆಟ್ಟದ ಮೇಲೆ ವೀರು ಗುದ್ದಲಿಯಿಂದ ಅಗೆದನು.
ತಾರಾ: "ಸಿಕ್ಕಿತು! ಇದು ಪುಸ್ತಕಗಳ ಪೆಟ್ಟಿಗೆ!"
ವೀರು: "ಜ್ಞಾನವೇ ನಿಜವಾದ ನಿಧಿ."`}},pv=(e,t)=>{let n=fv[t];return n?{...e,genre:t,music:n.music,grade:n.grade===`none`?void 0:n.grade,four:n.four}:{...e,genre:void 0}},mv=new dp(-1,1,1,-1,0,1),hv=new class extends fi{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},gv=class{constructor(e){this._mesh=new co(hv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},_v={uFc:{value:new U(0,0,0)},uFr:{value:new U(0,0,0)},uSun:{value:new R(-.4,.7,.6).normalize()},uSc:{value:new U(1,.94,.85)}};function vv(e,t,n){_v.uFc.value.copy(e),_v.uFr.value.copy(t),_v.uSc.value.copy(n)}function yv(e,t){_v.uSun.value.copy(e).transformDirection(t.matrixWorldInverse)}var bv={cloth:``,skin:`float s0 = dot(gN, uSun); reflectedLight.directDiffuse += diffuseColor.rgb * uSc * vec3(.16, .035, .015) * exp(-s0 * s0 * 7.); reflectedLight.indirectDiffuse += uFc * vec3(.07, .02, .01) * (1. - gW);`,hair:`vec3 gT = normalize(vec3(viewMatrix[1].xyz) - gN * dot(vec3(viewMatrix[1].xyz), gN) + 1e-4); float gS = fract(sin(floor(vMapUv.x * 190.) * 12.9898) * 43758.5453), gA = dot(gT, normalize(uSun + gV)) + (gS - .5) * .3, gB = dot(gT, normalize(vec3(-.35, .5, .8) + gV)) + (gS - .5) * .3; reflectedLight.directSpecular += (diffuseColor.rgb * .8 + .035) * (uSc * pow(max(0., 1. - gA * gA), 40.) * max(0., dot(gN, uSun) * .7 + .3) * .55 + uFc * pow(max(0., 1. - gB * gB), 30.) * .8) * (.45 + gS);`,leaf:`reflectedLight.indirectDiffuse += uFc * .3 * diffuseColor.rgb; reflectedLight.directDiffuse += diffuseColor.rgb * uSc * vec3(1., .95, .45) * .1 * (.35 + pow(max(0., dot(-gV, uSun)), 3.) * 2.2);`};function xv(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,_v),r.fragmentShader=`uniform vec3 uFc, uFr, uSun, uSc;
`+r.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
    { vec3 gN = normalize(normal), gV = normalize(vViewPosition); float gW = dot(gN, vec3(-.36, .42, .83)) * .5 + .5; gW *= gW; ${t===`leaf`?``:`reflectedLight.indirectDiffuse += uFc * gW * diffuseColor.rgb; reflectedLight.indirectSpecular += uFr * pow(1. - max(0., dot(gN, gV)), 3.5) * (.45 + .55 * gN.y) * (.25 + .75 * diffuseColor.rgb);`} ${bv[t]||``} }`)};let i=n.toString().length;return e.customProgramCacheKey=()=>`${r()}|lit-${t}|${i}`,e}var Sv=`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Cv=`uniform highp sampler2D tD; uniform vec4 cam; float dist(vec2 u){ return cam.x * cam.y / (cam.y - (cam.y - cam.x) * texture2D(tD, u).x); }`,wv=(e,t,n=!1)=>new gv(new ld({vertexShader:Sv,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:n})),Tv={warm:new U(1.02,1,.97),cool:new U(.98,1,1.03),glow:.2},Ev=class{r;grade=dv.none;main=null;ao;ao2;b=[];size=new L;works;w=0;h=0;cam=new tt;uD={value:null};uC={value:null};px=new L;step=new L;qAo;qSoft;qBright;qBlur;qEnd;constructor(e){this.r=e,this.works=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);let t={tD:this.uD,cam:{value:this.cam}};this.qAo=wv(`${Cv} uniform vec2 px; varying vec2 v; vec3 at(vec2 u){ float d = dist(u); return vec3((u * 2. - 1.) * cam.zw * d, -d); }
      void main(){ vec3 p = at(v); float d = -p.z; if (d > 90.) { gl_FragColor = vec4(1.); return; } vec3 l = p - at(v - vec2(px.x, 0.)), r = at(v + vec2(px.x, 0.)) - p, b = p - at(v - vec2(0., px.y)), t = at(v + vec2(0., px.y)) - p; vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
        float R = clamp(d * .16, .12, .75), sr = min(.13, R / (d * cam.w * 2.)), a0 = 6.2832 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))), s = 0.; vec2 asp = vec2(cam.w / cam.z, 1.);
        for (int i = 0; i < 14; i++) { float k = (float(i) + .5) / 14., a = a0 + float(i) * 2.39996; vec3 q = at(v + vec2(cos(a), sin(a)) * asp * sr * k) - p; float dd = dot(q, q), f = max(0., 1. - dd / (R * R * 1.6)); s += f * max(0., dot(q, n) - .012 * d * .4 - .004) / (sqrt(dd) + .004); }
        gl_FragColor = vec4(vec3(mix(pow(clamp(1. - s / 14. * 1.9, 0., 1.), 1.25), 1., smoothstep(30., 90., d))), 1.); }`,{...t,px:{value:this.px}}),this.qSoft=wv(`${Cv} uniform sampler2D tA; uniform vec2 px; varying vec2 v; void main(){ float d = dist(v), s = 0., w = 0.; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 u = v + (vec2(float(x), float(y)) + .5) * px; float q = exp(-abs(dist(u) - d) / (d * .02 + .01)) + 1e-4; s += texture2D(tA, u).r * q; w += q; } gl_FragColor = vec4(vec3(s / w), 1.); }`,{...t,tA:{value:null},px:{value:this.px}}),this.qBright=wv(`uniform sampler2D tC; uniform float ex, from; uniform vec2 px; varying vec2 v; vec3 g(vec2 u){ vec3 c = min(texture2D(tC, u).rgb, vec3(40.)) * ex; float l = max(c.r, max(c.g, c.b)); return c * max(0., l - from) / (l + 1e-4) / (1. + l * .12); } void main(){ gl_FragColor = vec4((g(v + px) + g(v - px) + g(v + vec2(px.x, -px.y)) + g(v + vec2(-px.x, px.y))) * .25, 1.); }`,{tC:{value:null},ex:{value:1},from:{value:1},px:{value:this.px}}),this.qBlur=wv(`uniform sampler2D tC; uniform vec2 st; varying vec2 v; void main(){ vec3 c = texture2D(tC, v).rgb * .2; for (int i = 1; i < 6; i++) { float w = i == 1 ? .165 : i == 2 ? .115 : i == 3 ? .068 : i == 4 ? .035 : .017; c += (texture2D(tC, v + st * float(i)).rgb + texture2D(tC, v - st * float(i)).rgb) * w; } gl_FragColor = vec4(c, 1.); }`,{tC:{value:null},st:{value:this.step}}),this.qEnd=wv(`${Cv} uniform sampler2D tC, tA, b0, b1; uniform vec2 px; uniform float full, glow, sat, con, edge; uniform vec3 gw, gc; uniform vec3 warm, cool; varying vec2 v;
      vec3 pic(vec2 u){ vec3 c = min(texture2D(tC, u).rgb, vec3(60.)); if (full > .5) { float a = texture2D(tA, u).r; c *= mix(vec3(1.), mix(vec3(a), vec3(a) * vec3(1.06, 1., .95), .6), .9); } return c; }
      /* fine lines a little stronger, never beyond what stands around them, so no bright edges appear */
      vec3 low(vec3 c){ return c / (1. + max(c.r, max(c.g, c.b))); }
      vec3 crisp(vec3 c){ vec3 m = low(c), a = low(pic(v + vec2(px.x, 0.))), b = low(pic(v - vec2(px.x, 0.))), d = low(pic(v + vec2(0., px.y))), e = low(pic(v - vec2(0., px.y))), lo = min(m, min(min(a, b), min(d, e))), hi = max(m, max(max(a, b), max(d, e))), k = (hi - lo) * .08; m = clamp(m + (m - (a + b + d + e) * .25) * .7, max(vec3(0.), lo - k), min(vec3(.985), hi + k)); return m / (1. - max(m.r, max(m.g, m.b))); }
      void main(){ vec3 c = crisp(pic(v));
        c += (texture2D(b0, v).rgb * .55 + texture2D(b1, v).rgb * .8) * glow; vec2 e = v - .5; c *= max(0., 1. - dot(e, e) * (.42 + edge)); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
        c = gl_FragColor.rgb; float l = dot(c, vec3(.2126, .7152, .0722)); c = max(vec3(0.), mix(vec3(l), c, 1.1 * sat)); c *= mix(cool * gc, warm * gw, smoothstep(.02, .55, l)); vec3 q = sqrt(max(c, 0.)); q = mix(q, q * q * (3. - 2. * q), .22 * con + .4 * max(0., con - 1.)); gl_FragColor = vec4(q * q, 1.);
#include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) - .5) / 255.; }`,{...t,tC:this.uC,tA:{value:null},b0:{value:null},b1:{value:null},px:{value:this.px},full:{value:1},glow:{value:.4},warm:{value:Tv.warm},cool:{value:Tv.cool},sat:{value:1},con:{value:1},edge:{value:0},gw:{value:new R(1,1,1)},gc:{value:new R(1,1,1)}},!0)}fit(e,t){if(this.main&&this.w===e&&this.h===t)return;this.drop(),this.w=e,this.h=t;let n={type:f,depthBuffer:!1},r=(r,i=f)=>new rt(Math.max(1,Math.ceil(e/r)),Math.max(1,Math.ceil(t/r)),{...n,type:i});this.main=new rt(e,t,{type:f,samples:4,depthTexture:new uc(e,t,u)}),this.ao=r(2,l),this.ao2=r(2,l),this.b=[r(4),r(4),r(12),r(12)],this.uC.value=this.main.texture,this.uD.value=this.main.depthTexture}render(e,t,n,r){let i=this.r;if(!this.works){i.render(e,t);return}i.getDrawingBufferSize(this.size);let a=this.size.x,o=this.size.y;this.fit(a,o);let s=Math.tan(t.fov*Math.PI/360);this.cam.set(t.near,t.far,s*t.aspect,s),i.setRenderTarget(this.main),i.clear(),i.render(e,t);let c=e=>e.material.uniforms,l=(e,t)=>{i.setRenderTarget(t),e.render(i)};r&&(this.px.set(2/a,2/o),l(this.qAo,this.ao),c(this.qSoft).tA.value=this.ao.texture,l(this.qSoft,this.ao2)),c(this.qEnd).tA.value=this.ao2.texture;let[u,d,f,p]=this.b;this.px.set(1.5/a,1.5/o),c(this.qBright).tC.value=this.main.texture,c(this.qBright).ex.value=1,c(this.qBright).from.value=1.45/i.toneMappingExposure,l(this.qBright,u);let m=(e,t,n)=>{c(this.qBlur).tC.value=n.texture,this.step.set(1/e.width,0),l(this.qBlur,t),c(this.qBlur).tC.value=t.texture,this.step.set(0,1/e.height),l(this.qBlur,e)};m(u,d,u),m(f,p,u),m(f,p,f);let h=c(this.qEnd);h.b0.value=u.texture,h.b1.value=f.texture,h.full.value=+!!r,h.glow.value=n.glow,h.warm.value=n.warm,h.cool.value=n.cool;let g=this.grade;h.sat.value=g.sat,h.con.value=g.con,h.edge.value=g.edge,h.gw.value.fromArray(g.warm),h.gc.value.fromArray(g.cool),this.px.set(1/a,1/o),l(this.qEnd,null)}drop(){this.main&&=(this.main.depthTexture?.dispose(),this.main.dispose(),this.ao.dispose(),this.ao2.dispose(),this.b.forEach(e=>e.dispose()),null)}dispose(){this.drop();for(let e of[this.qAo,this.qSoft,this.qBright,this.qBlur,this.qEnd])e.material.dispose(),e.dispose()}},ey=new R;function ty(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ey.copy(t),ey[r]=0,ey.normalize();let l=.5*o/(o+s),u=1-ey.angleTo(e)/c;return Math.sign(ey[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ny=class e extends pc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new R,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ty(m,c,`z`,`y`,i,n),f[a+1]=1-ty(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ty(m,c,`z`,`y`,i,n),f[a+1]=1-ty(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ty(m,c,`x`,`z`,i,e),f[a+1]=ty(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ty(m,c,`x`,`z`,i,e),f[a+1]=1-ty(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ty(m,c,`x`,`y`,i,e),f[a+1]=1-ty(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ty(m,c,`x`,`y`,i,e),f[a+1]=1-ty(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},{sin:ry,cos:iy,PI:ay,min:oy}=Math,sy=(e,t,n,r,i,a,o,s,c=.06,l=0,u=0)=>e.add(new ny(n,r,i,3,oy(c,n/2.01,r/2.01,i/2.01)),t,a,o,s,l,u),cy=e=>q(e,.95),ly=()=>q(`#ffe2b0`,.5,0,1.6),uy=()=>K(`wood`,{color:`#ffe0bd`,rep:1.1,bump:1,rough:.55}),dy=()=>q(`#f4ede2`,.6),fy=()=>q(`#c9ccce`,.28,.85),py=`#e39a1f`,my=[`hall`,`kitchen`];function hy(e,t,n,r,i,a=1){let o=new Tu(t,28,20),s=o.attributes.position;for(let e=0;e<s.count;e++){let n=s.getX(e)/t,r=s.getY(e)/t,i=s.getZ(e)/t,o=1+.045*ry(n*11+a)*iy(r*12)+.035*ry(i*14+r*7);s.setXYZ(e,s.getX(e)*o,s.getY(e)*o,s.getZ(e)*o)}o.computeVertexNormals(),e.add(o,q(py,.75),n,r,i)}var gy={sofa:()=>{let e=new J,t=cy(`#d9c3a5`),n=cy(`#cdb491`);sy(e,n,2.1,.3,.9,0,.25,0,.08);for(let r of[-1,1]){sy(e,t,.92,.2,.74,r*.46,.47,.06,.08),sy(e,t,.92,.5,.2,r*.46,.73,-.32,.09,0,-.14),sy(e,n,.22,.42,.9,r*1.03,.45,0,.09);for(let t of[-.35,.35])e.cyl(uy(),.025,.02,.12,r*.95,.06,t,10)}return sy(e,cy(`#c2543f`),.42,.42,.13,-.66,.74,-.1,.06,.1,-.3),sy(e,cy(`#3f7f7a`),.42,.42,.13,.64,.74,-.1,.06,-.15,-.3),e.done()},teapoy:()=>{let e=new J;return e.cyl(uy(),.5,.5,.05,0,.4,0,40).cyl(uy(),.32,.36,.04,0,.03,0,32).cyl(uy(),.06,.08,.36,0,.21,0,20),e.done()},plant:()=>{let e=new J,t=q(`#3f7d3a`,.6),n=q(`#5a9a48`,.6);t.side=n.side=2,e.lathe(dy(),[[0,0],[.15,0],[.2,.36],[.18,.36],[.16,.31],[0,.31]],0,0,0,28);for(let r=0;r<15;r++){let i=r*2.4,a=.5+r%5*.17,o=.28+r%3*.08,s=new Cu(.17,.42,4,6),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=(c.getY(e)+.21)/.42;c.setXYZ(e,c.getX(e)*ry(ay*(.12+.86*t)),c.getY(e)+.21,Math.abs(c.getX(e))*.5-t*t*.1)}s.computeVertexNormals(),e.cyl(t,.008,.012,a,iy(i)*o*.35,.3+a/2,ry(i)*o*.35,6,ry(i)*.25,-iy(i)*.25),e.add(s,r%2?t:n,iy(i)*o*.62,.3+a*.96,ry(i)*o*.62,-i+ay/2,.75)}return e.done()},fridge:()=>{let e=new J;sy(e,q(`#b9c4c9`,.35,.4),.78,1.85,.7,0,.95,0,.05),e.box(q(`#59646a`,.5),.775,.012,.01,0,1.28,.352);for(let[t,n]of[[1.52,.32],[.95,.46]])e.box(fy(),.03,n,.03,-.3,t,.38);return e.done()},laddus:()=>{let e=new J;for(let t=0;t<9;t++){let n=t*2.4,r=.12+t*.075;hy(e,.05,iy(n)*r,.048,ry(n)*r*.8,t)}for(let t=0;t<40;t++){let n=t*1.7,r=.1+t*37%60/75;e.ball(q(py,.8),.008+t%3*.003,iy(n)*r,.006,ry(n)*r*.8,.7,6)}return e.done(!1)},plate:()=>{let e=new J;e.lathe(fy(),[[0,.004],[.17,.008],[.21,.035],[.215,.035],[.175,0],[0,0]],0,0,0,40);for(let t=0;t<6;t++)hy(e,.048,iy(t*ay/3)*.095,.054,ry(t*ay/3)*.095,t);hy(e,.048,0,.054,0,7);for(let t=0;t<3;t++)hy(e,.048,iy(t*2.09+.5)*.056,.128,ry(t*2.09+.5)*.056,t+9);return hy(e,.048,0,.196,0,13),e.done(!1)}},_y={laddu:{t:`ಲಡ್ಡು`,make:e=>hy(e,.041,0,.038,0)},tin:{t:`ತಿಂಡಿ ಡಬ್ಬಿ`,two:!0,make:e=>{e.cyl(fy(),.12,.12,.15,0,.01,0,40).cyl(fy(),.126,.126,.03,0,.095,0,40).ball(fy(),.02,0,.125,0,.8,14),e.cyl(q(`#c2412f`,.6),.1215,.1215,.035,0,0,0,40)}},empty:{t:`ಖಾಲಿ ಡಬ್ಬಿ`,two:!0,make:e=>{e.lathe(fy(),[[0,-.065],[.12,-.065],[.12,.085],[.114,.085],[.114,-.055],[0,-.055]],0,0,0,40),e.lathe(q(`#c2412f`,.6),[[.12,-.0175],[.1215,-.0175],[.1215,.0175],[.12,.0175]],0,0,0,40);for(let t=0;t<5;t++)e.ball(q(py,.8),.008,iy(t*2)*.06,-.05,ry(t*2)*.06,1,6)}},ball:{t:`ಚೆಂಡು`,two:!0,make:e=>{e.ball(q(`#d8402f`,.45),.12,0,0,0,1,32);for(let t of[0,ay/2])e.add(new Eu(.1185,.006,8,48),dy(),0,0,0,t)}},teddy:{t:`ಗೊಂಬೆ ಕರಡಿ`,two:!0,make:e=>{let t=cy(`#a8713f`),n=cy(`#e3bd8c`),r=q(`#17110d`,.2);e.ball(t,.085,0,-.03,0,1.1,22).ball(t,.075,0,.1,.01,.95,22).ball(n,.055,0,-.03,.045,1.1).ball(n,.032,0,.085,.07,.8).ball(r,.011,0,.098,.098);for(let i of[-1,1])e.ball(t,.028,i*.055,.162,0).ball(r,.009,i*.028,.118,.077).ball(t,.036,i*.085,.01,.03).ball(t,.042,i*.055,-.115,.05).ball(n,.024,i*.055,-.115,.078)}},bag:{t:`ಕೈಚೀಲ`,two:!0,make:e=>{sy(e,cy(`#b5563c`),.3,.2,.11,0,-.02,0,.035),sy(e,cy(`#9a4530`),.31,.09,.12,0,.045,0,.035),e.box(q(`#d9a53a`,.28,1),.035,.03,.01,0,.01,.063),e.add(new Eu(.075,.009,10,30,ay),cy(`#7a3422`),0,.085,0)}},phone:{t:`ಫೋನ್`,make:e=>{sy(e,q(`#17191d`,.3,.3),.075,.155,.01,0,.08,0,.005,0,-.25)}},cup:{t:`ಕಾಫಿ ಲೋಟ`,make:e=>{e.lathe(fy(),[[0,0],[.03,0],[.038,.09],[.043,.095],[.035,.09],[.028,.07]],0,0,0,26),e.cyl(q(`#6b3d20`,.35),.033,.033,.003,0,.08,0,22)}},spoon:{t:`ಸೌಟು`,make:e=>{e.cyl(fy(),.006,.008,.32,0,.12,0,10).ball(fy(),.04,0,.29,.015,.55,18)}}};function vy(e){let t=new J;return _y[e].make(t),t.done(!1)}var{sin:yy,cos:by,PI:xy}=Math,Sy=()=>K(`wood`,{rep:.8,bump:2}),Cy=()=>q(`#4a2d1b`,.75),wy=()=>q(`#c4c8ca`,.32,.6),Ty=()=>q(`#c9973a`,.3,.9),Ey=()=>q(`#1b1c1f`,.8),e2=()=>q(`#25323c`,.12,.3),t2=()=>q(`#eef0ee`,.55),n2=(e,t,n,r,i,a,o,s,c=.05,l=0,u=0)=>e.add(new ny(n,r,i,3,Math.min(c,n/2.01,r/2.01,i/2.01)),t,a,o,s,l,u),r2=e=>{let t=q(e,.92);return t.side=2,t},i2=(e,t,n,r,i,a)=>{e.cyl(Ey(),i,i,a,t,n,r,32,0,xy/2).cyl(wy(),i*.6,i*.6,a+.02,t,n,r,24,0,xy/2).cyl(q(`#6b7075`,.5,.4),i*.18,i*.18,a+.04,t,n,r,14,0,xy/2)},a2=(e,t,n,r,i=0,a=.05)=>{let o=new hl(n.map(([e,t])=>new L(e,t)));e.add(new yu(o,{depth:r-a*2,bevelEnabled:!0,bevelThickness:a,bevelSize:a,bevelSegments:4}).translate(0,0,-r/2+a),t,0,i,0,-xy/2)};function o2(e,t=!1){let n=new J,r=q(e,.28,.25),i=e2();a2(n,r,[[-1.95,.42],[-1.95,.82],[-1.75,.92],[.85,.94],[1.75,.8],[1.95,.66],[1.95,.42]],1.62),a2(n,i,[[-1.5,.93],[-1.15,1.36],[.2,1.38],[.85,.93]],1.42),a2(n,r,[[-1.16,1.36],[-1.05,1.43],[.15,1.44],[.26,1.37]],1.44,0,.03);for(let e of[-1,1]){for(let t of[-1.2,1.2])i2(n,e*.72,.32,t,.32,.2),n.cyl(Ey(),.39,.39,.03,e*.8,.36,t,30,0,xy/2);for(let[t,i]of[[-1.32,-1.1],[-.35,-.35],[.55,.2]])n.add(new hc(.035,.035,.46,8),r,e*.71,1.14,(t+i)/2,0,(i-t)*.9);n.box(wy(),.02,.03,.14,e*.865,.82,-.5).box(wy(),.02,.03,.14,e*.865,.82,.35),n2(n,r,.16,.12,.1,e*.93,1,.62,.03),n.ball(q(`#fff4d8`,.2,0,.5),.13,e*.58,.68,1.96,.7,18).box(q(`#b3201c`,.3,0,.4),.3,.12,.05,e*.6,.74,-2)}if(n.box(wy(),1.6,.1,.08,0,.45,2.02).box(wy(),1.6,.1,.08,0,.45,-2.02).box(Ey(),.75,.13,.04,0,.66,2).box(t2(),.42,.11,.03,0,.45,2.08),t){n.box(q(`#c21f1a`,.3,0,1.2),.5,.12,.2,-.27,1.52,-.4).box(q(`#1d4fd0`,.3,0,1.2),.5,.12,.2,.27,1.52,-.4);for(let e of[-1,1])n.box(q(`#1f3f8f`,.5),.01,.2,3.2,e*.868,.66,-.1)}return n.done()}var s2=(e,t,n,r,i,a,o=34)=>{let s=[`#e8871e`,`#f2c22b`,`#d9541e`];for(let c=0;c<=o;c++){let l=c/o;e.ball(q(s[c%3],.9),.052,t+(n-t)*l,r-yy(l*xy)*a,i,.9,8)}},c2={car:()=>o2(`#b3262b`),jeep:()=>o2(`#e9ebec`,!0),auto:function(){let e=new J,t=q(`#e3b11c`,.4,.1),n=q(`#1d5c36`,.45,.1),r=Ey();a2(e,n,[[-1.15,.3],[-1.15,.85],[-.45,.85],[-.45,.42],[.55,.42],[.72,.95],[.98,.9],[1.12,.5],[.95,.3]],1.2),a2(e,t,[[-1.2,1.62],[-1.05,1.76],[.4,1.78],[.72,1.62]],1.24,0,.04),a2(e,t,[[-1.2,.86],[-1.2,1.64],[-1.12,1.64],[-1.1,.86]],1.2,0,.03);for(let t of[-1,1])e.cyl(r,.022,.022,.78,t*.56,1.26,.72,10,-.12).cyl(r,.022,.022,.8,t*.56,1.25,-.3,10),i2(e,t*.5,.23,-.75,.23,.12);return i2(e,0,.23,.9,.23,.12),e.add(new Cu(1.02,.6),q(`#9fb6c2`,.08,.2),0,1.3,.77,0,-.12),n2(e,r,1,.14,.42,0,.72,-.72),n2(e,r,1,.5,.12,0,1,-.98),n2(e,r,.5,.12,.3,0,.72,.08),e.ball(q(`#fff4d8`,.2,0,.5),.1,0,.82,1.02,.9,18).cyl(wy(),.015,.015,.62,0,1,.55,8,0,xy/2),e.done()},bike:function(){let e=new J,t=q(`#8a1a1c`,.25,.3),n=wy(),r=Ey();for(let i of[-.68,.7]){e.add(new Eu(.29,.055,12,40),r,0,.34,i,xy/2).add(new Eu(.235,.014,8,36),n,0,.34,i,xy/2).cyl(n,.05,.05,.14,0,.34,i,16,0,xy/2);for(let t=0;t<9;t++)e.cyl(n,.004,.004,.48,0,.34,i,5,t*xy/9);e.add(new Eu(.35,.045,8,24,2.1),t,0,.34,i,xy/2,0,0)}e.add(new Tu(.2,24,16).scale(.62,.62,1.35),t,0,.86,.17),n2(e,r,.26,.1,.72,0,.8,-.38,.05),n2(e,q(`#4c5054`,.4,.7),.26,.34,.36,0,.42,.02);for(let t of[-1,1])e.cyl(n,.022,.022,.78,t*.085,.66,.57,10,-.42).cyl(r,.018,.018,.16,t*.33,1.06,.36,10,0,xy/2);return e.cyl(n,.014,.014,.66,0,1.04,.38,10,0,xy/2).ball(n,.1,0,.93,.5,1,20).ball(q(`#fff4d8`,.2,0,.5),.085,0,.93,.535,1,20).cyl(n,.035,.045,.85,.16,.3,-.45,14,xy/2+.08).cyl(n,.012,.012,.34,-.14,.17,.05,8,0,.5).box(Cy(),.05,.04,.9,0,.6,-.25,0,-.1),e.done()},mandapa:function(){let e=new J,t=q(`#a3182c`,.8),n=Ty();e.box(t,4.7,.16,3.3000000000000003,0,.08,0).box(n,4.74,.03,3.3400000000000003,0,.15,0);for(let t of[-2,2])for(let r of[-1.35,1.35]){e.lathe(n,[[.17,0],[.17,.12],[.1,.2],[.12,.6],[.085,1],[.085,2.1],[.13,2.25],[.16,2.45]],t,.16,r,22);for(let n=0;n<26;n++){let i=n*.72;e.ball(q(n%2?`#e8871e`:`#f2c22b`,.9),.045,t+by(i)*.12,.55+n*.075,r+yy(i)*.12,.9,8)}}e.box(t,4.5,.3,3.2,0,2.72,0).box(n,4+.56,.05,3.2600000000000002,0,2.58,0).box(n,4+.56,.05,3.2600000000000002,0,2.87,0),e.add(new gc(1.5,.75,4).scale(1.25,1,.85),t,0,3.25,0,xy/4),e.add(new gc(.09,.4,14),n,0,3.78,0).ball(n,.12,0,3.6,0,.8,16);for(let t=0;t<3;t++){let n=-2+t*2*2/3;s2(e,n,n+4/3,2.52,1.62,.28,18)}for(let t of[-2,2])s2(e,t+.001,t,2.5,1.55,0,2);for(let t of[-1,1])for(let n=0;n<11;n++)e.cyl(r2(n%2?`#d99a26`:`#c22f45`),.045,.06,2.35,t*(1.82-n*.075),1.33,-1.35+n%2*.05,8);return e.done()},havan:function(){let e=new J,t=K(`brick`,{rep:.7,bump:3});for(let n=0;n<3;n++)e.box(t,.8-n*.14,.09,.8-n*.14,0,.045+n*.09,0);for(let t=0;t<6;t++)e.cyl(Cy(),.022,.026,.36,0,.33,0,8,xy/2-.2,t*1.05);let n=e.done();for(let e=0;e<4;e++)n.add(ob(.34,by(e*1.6)*.07,.3,yy(e*1.6)*.07));return n.add(sb(`#ff9a45`,3,5,0,.7,0)),n},bed:function(){let e=new J,t=t2(),n=wy();for(let t of[-.95,.95]){for(let r of[-.42,.42])e.cyl(n,.02,.02,t<0?1.1:.85,r,t<0?.55:.43,t,10);e.cyl(n,.02,.02,.84,0,t<0?1.1:.85,t,10,0,xy/2);for(let r=0;r<5;r++)e.cyl(n,.01,.01,t<0?.6:.35,-.28+r*.14,t<0?.8:.67,t,8)}return e.box(n,.88,.05,1.9,0,.45,0),n2(e,t,.86,.16,1.86,0,.56,0),n2(e,q(`#dfe8ea`,.9),.56,.12,.34,0,.68,-.7),n2(e,q(`#7fb4b0`,.95),.92,.1,1.15,0,.62,.34,.04),e.done()},drip:function(){let e=new J,t=wy();for(let n=0;n<4;n++)e.cyl(t,.012,.012,.3,by(n*xy/2)*.14,.04,yy(n*xy/2)*.14,8,xy/2,-n*xy/2+xy/2);return e.cyl(t,.012,.012,1.85,0,.93,0,10).cyl(t,.008,.008,.3,0,1.84,0,8,0,xy/2),n2(e,q(`#dfeef2`,.2),.13,.22,.05,.13,1.7,0,.03),e.cyl(q(`#e8f2f4`,.3),.004,.004,.9,.13,1.15,0,6),e.done()},desk:function(){let e=new J;e.box(Sy(),1.6,.06,.8,0,.76,0).box(Sy(),1.5,.62,.04,0,.42,.34);for(let t of[-1,1])e.box(Sy(),.34,.73,.7,t*.58,.37,0);for(let t=0;t<4;t++)e.box(q([`#e8dfc8`,`#c98f4a`,`#e8dfc8`,`#7d8f9a`][t],.9),.3,.035,.22,-.5+t%2*.02,.81+t*.036,.05,.1*t);return e.box(Ey(),.2,.07,.2,.52,.825,.02).box(Ey(),.24,.04,.06,.52,.89,.02).cyl(Ty(),.03,.04,.1,.15,.84,.15,14).cyl(q(`#1f3f8f`,.5),.006,.006,.18,.15,.93,.15,6,.2,.2),e.done()},cell:function(){let e=new J,t=q(`#3a3f44`,.5,.6);for(let n=0;n<17;n++)e.cyl(t,.018,.018,2.5,-1.2+n*.15,1.25,0,10);for(let n of[.05,.9,1.7,2.48])e.box(t,2.5,.06,.03,0,n,0);return e.box(t,.16,.2,.09,.42,1.15,.02),e.done()},grave:function(){let e=new J,t=K(`stone`,{color:`#8d8f8c`,rep:1.6,bump:4});return e.box(t,.62,.8,.14,0,.4,0,0,.05).cyl(t,.31,.31,.14,0,.8,.02,26,xy/2+.05).box(t,.8,.14,.3,0,.07,0).box(K(`mud`,{color:`#8a7058`}),.72,.16,1.5,0,.04,.9),e.done()},cupboard:function(){let e=new J,t=q(`#6d7c78`,.45,.3);e.box(t,1,1.9,.5,0,.98,0).box(Ey(),.008,1.8,.01,0,.98,.253).box(wy(),.02,.16,.04,.07,1,.27);for(let t of[-1,1])for(let n of[-.2,.2])e.box(Ey(),.05,.05,.05,t*.44,.02,n);return e.done()},chest:function(){let e=new J,t=Ty();e.box(Sy(),.9,.42,.55,0,.21,0).add(new hc(.275,.275,.9,26,1,!1,0,xy),Sy(),0,.44,-.12,0,-.9,xy/2);for(let n of[-.34,0,.34])e.box(t,.06,.43,.57,n,.21,0);for(let t=0;t<34;t++)e.cyl(q(`#f2c23a`,.25,.9),.035,.035,.008,yy(t*2.4)*.36,.43+t%4*.02,by(t*2.4)*.18,14,.4*yy(t),.4*by(t));return e.done()}};function l2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new fi;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=u2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=u2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function u2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?d:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var d2=new Float64Array(1),f2=new Int32Array(d2.buffer);function p2(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)d2[0]=u[e+t],n^=f2[0]^f2[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,m2(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>m2(e,y,b));return x.setIndex(v>65535?new Tr(_.buffer,1):new wr(_,1)),x}function m2(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var{sin:h2,cos:g2,PI:_2,max:v2,min:y2,abs:b2,sqrt:x2,floor:S2,round:C2}=Math,w2=(e,t,n)=>e+(t-e)*n,T2=(e,t,n)=>new R(e,t,n),E2={value:0},e4={value:.35};function t4(e,t){return e.onBeforeCompile=e=>{e.uniforms.uT=E2,e.uniforms.uG=e4,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT, uG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  { vec4 wp = vec4(position, 1.); 
#ifdef USE_INSTANCING
 wp = instanceMatrix * wp; 
#endif
 float a = ${t.toFixed(3)} * uG * max(0., position.y); transformed.x += a * (sin(uT * 1.7 + wp.x * .35 + wp.z * .3) + .5 * sin(uT * 4.1 + wp.x * 2.3 + wp.y * 1.7)); transformed.z += a * .6 * sin(uT * 2.3 + wp.z * .5 + wp.x * 1.9); }`)},e.customProgramCacheKey=()=>`sway`+t,e}var n4=.45,r4={},i4=new Map,a4=(e,t,n=`#ffffff`)=>{let r=e+t+n,i=i4.get(r);return i||(i=xv(t4(new dd({map:function(e){if(r4[e])return r4[e];let t=/grass|crop|one|petal/.test(e)?512:1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=s6([...e].reduce((e,t)=>e*31+t.charCodeAt(0),11)),a=(e,n,i,a,o,s,c,l,u=`long`)=>{r.save(),r.translate(e,n),r.rotate(i);let d=e=>{r.beginPath(),r.moveTo(0,0),u===`heart`?(r.bezierCurveTo(-a*.16,e*o*.75,a*.12,e*o*1.25,a*.42,e*o*.85),r.quadraticCurveTo(a*.72,e*o*.42,a,0)):u===`oval`?r.bezierCurveTo(a*.12,e*o*1.25,a*.85,e*o*1.25,a,0):r.bezierCurveTo(a*.2,e*o*1.1,a*.62,e*o*1.05,a,0),r.closePath()};r.shadowColor=`hsl(${s+14} ${c}% ${l*.3}% / .75)`,r.shadowBlur=t/130,r.shadowOffsetX=t/340,r.shadowOffsetY=t/200,d(1),r.fillStyle=`hsl(${s} ${c}% ${l}%)`,r.fill(),r.shadowColor=`transparent`;for(let e of[-1,1]){let t=r.createLinearGradient(0,0,a,e*o);if(t.addColorStop(0,`hsl(${s} ${c}% ${l+(e<0?4:-7)}%)`),t.addColorStop(1,`hsl(${s-6} ${c}% ${l+(e<0?11:1)}%)`),d(e),r.fillStyle=t,r.fill(),u!==`thin`&&o>5){r.save(),r.clip(),r.strokeStyle=`hsl(${s-8} ${c-6}% ${l+17}% / .5)`,r.lineWidth=v2(.8,o*.045);for(let t=1;t<7;t++)r.beginPath(),r.moveTo(a*t*.13,0),r.quadraticCurveTo(a*(t*.13+.12),e*o*.4,a*(t*.13+.2),e*o*1.1),r.stroke();r.restore()}}r.strokeStyle=`hsl(${s-10} ${c}% ${l+22}% / .85)`,r.lineWidth=v2(1,o*.09),r.beginPath(),r.moveTo(-a*.06,0),r.lineTo(a*.95,0),r.stroke(),r.restore()},s=(e,t,n,a,o,s,c=5,l=`#f6d64a`)=>{let u=i()*6;for(let l=0;l<c;l++){let d=u+l/c*_2*2;r.save(),r.translate(e,t),r.rotate(d);let f=r.createLinearGradient(0,0,n,0);f.addColorStop(0,`hsl(${a} ${o}% ${s-14}%)`),f.addColorStop(1,`hsl(${a} ${o}% ${s+8*i()}%)`),r.fillStyle=f,r.strokeStyle=`hsl(${a} ${o}% ${s-20}% / .5)`,r.lineWidth=1,r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(n*.3,-n*.55,n,-n*.5,n,0),r.bezierCurveTo(n,n*.5,n*.3,n*.55,0,0),r.fill(),r.stroke(),r.restore()}r.fillStyle=l,r.beginPath(),r.arc(e,t,n*.17,0,7),r.fill()},l=(e,t)=>{r.strokeStyle=`#6a5236`,r.lineCap=`round`,r.lineWidth=t,r.beginPath(),r.moveTo(e[0],e[1]),r.quadraticCurveTo(e[2],e[3],e[4],e[5]),r.stroke()},u=(e,n,r,o,s,c,u,d,f=.9)=>{let p=t/2;for(let m=0;m<2;m++)for(let h=0;h<e;h++){let g=h/e*6.28+m*.3+i()*.3,_=t*(m?.3:.4),v=g+(i()-.5)*.9,y=[p,p,p+g2(g)*_*.5,p+h2(g)*_*.5,p+g2(v)*_,p+h2(v)*_];l(y,t/170);for(let e=0;e<n;e++){let l=.16+.84*e/(n-1),h=1-l,g=h*h*y[0]+2*h*l*y[2]+l*l*y[4],_=h*h*y[1]+2*h*l*y[3]+l*l*y[5],b=e===n-1?0:(e%2?1:-1)*f*(.75+i()*.5),x=.78+i()*.4,S=y2(1,(t*.485-x2((g-p)**2+(_-p)**2))/(t*r)+.12);a(g,_,v+b,t*r*x*S,t*o*x*S,c+i()*16-8,u+i()*8,d+m*6+i()*9-4,s)}}};if(e===`mango`)u(9,9,.165,.021,`long`,88,44,28);else if(e===`peepal`)u(8,7,.135,.046,`heart`,86,48,32);else if(e===`banyan`)u(8,8,.13,.034,`oval`,92,42,27);else if(e===`bush`)u(9,9,.105,.029,`oval`,90,46,30);else if(e===`hibiscus`||e===`bougain`){if(u(8,8,.115,.034,e===`bougain`?`heart`:`oval`,96,44,28),e===`hibiscus`)for(let e=0;e<7;e++){let n=e*2.4,r=t*(.1+.28*i());s(t/2+g2(n)*r,t/2+h2(n)*r,t*.062,354,82,46)}else for(let e=0;e<105;e++){let n=e*2.4,r=t*.43*x2((e+1)/105);s(t/2+g2(n)*r,t/2+h2(n)*r,t*.045,318+i()*10,92,46,3,`#fff3d0`)}}else if(e===`neem`||e===`gulmohar`){let n=t/2,r=e===`gulmohar`;for(let e=0;e<17;e++){let o=e/17*6.28+i()*.25,s=t*(.36+.1*i()),c=o+(i()-.5)*.5,u=[n,n,n+g2(o)*s*.55,n+h2(o)*s*.55,n+g2(c)*s,n+h2(c)*s];l(u,t/320);for(let e=2;e<13;e++)for(let n of[-1,1]){let o=e/12.5,s=1-o;a(s*s*u[0]+2*s*o*u[2]+o*o*u[4],s*s*u[1]+2*s*o*u[3]+o*o*u[5],c+n*1,t*(r?.05:.07)*(1.1-o*.4),t*(r?.012:.0125),84+i()*14,46,30+i()*10,`thin`)}}if(r)for(let e=0;e<15;e++){let r=e*2.4,a=t*.38*x2((e+.6)/15);for(let e=0;e<4;e++)s(n+g2(r)*a+(i()-.5)*t*.11,n+h2(r)*a+(i()-.5)*t*.11,t*(.034+.016*i()),3+i()*14,95,46)}}else if(e===`frond`||e===`fern`){let n=e===`fern`,o=n?30:44;for(let e=0;e<o;e++)for(let r of[-1,1]){let s=e/o,c=t*.43*(n?1-s*.9:h2(_2*y2(1,.2+s*.82))**.55);a(t*(.02+s*.94),t/2,r*((n?1.35:1.15)-s*(n?.35:.72)),c,t*(n?.0125:.0088),78+i()*12,44,(n?34:31)+i()*12-(e%5==0?5:0),`thin`)}r.strokeStyle=n?`#7f9444`:`#a9a355`,r.lineWidth=t/(n?130:80),r.beginPath(),r.moveTo(0,t/2),r.lineTo(t*.97,t/2),r.stroke()}else if(e===`banana`){let e=r.createLinearGradient(0,0,0,t);e.addColorStop(0,`#77a83c`),e.addColorStop(.49,`#4f8a2e`),e.addColorStop(.51,`#43782a`),e.addColorStop(1,`#6b9d38`),r.fillStyle=e,r.beginPath(),r.moveTo(0,t/2),r.bezierCurveTo(t*.1,t*.02,t*.8,t*.04,t*.995,t/2),r.bezierCurveTo(t*.8,t*.96,t*.1,t*.98,0,t/2),r.fill(),r.globalCompositeOperation=`source-atop`;for(let e=0;e<150;e++)for(let n of[-1,1]){r.strokeStyle=e%2?`hsl(84 48% 56% / .22)`:`hsl(104 50% 18% / .2)`,r.lineWidth=1+i()*3;let a=e/150*t;r.beginPath(),r.moveTo(a,t/2),r.quadraticCurveTo(a+t*.03,t*(.5+n*.2),a+t*.1,t*(.5+n*.47)),r.stroke()}r.globalCompositeOperation=`destination-out`;for(let e=0;e<5;e++){let n=e%2?1:-1,a=t*(.2+i()*.65),o=.2+i()*.12;r.beginPath(),r.moveTo(a,t*(.5+n*o)),r.lineTo(a+t*.05,t*(.5+n*.5)),r.lineTo(a+t*.085,t*(.5+n*.5)),r.fill()}r.globalCompositeOperation=`source-over`,r.strokeStyle=`#c3d080`,r.lineWidth=t/62,r.beginPath(),r.moveTo(0,t/2),r.lineTo(t*.99,t/2),r.stroke()}else if(e===`one`)a(t*.05,t/2,0,t*.92,t*.42,92,46,34,`heart`);else if(e===`petal`)s(t/2,t/2,t*.46,0,0,90,5,`#ffe9a0`);else if(e===`marigold`){let e=t/2;for(let e=0;e<70;e++)a(t*(.12+.76*i()),t*(.42+.56*i()),-_2/2+(i()-.5)*2.4,t*.11,t*.014,100,42,26+i()*14,`thin`);for(let n=0;n<11;n++){let a=t*(.14+.72*i()),o=t*(.12+.4*i()),c=n%3?32:46;r.strokeStyle=`#5f8238`,r.lineWidth=t/150,r.beginPath(),r.moveTo(a,o),r.quadraticCurveTo(a,t*.7,w2(a,e,.4),t),r.stroke();for(let e=4;e>0;e--)s(a,o,t*.014*e+t*.012,c-(4-e)*3,98,42+(4-e)*2,9,`hsl(${c-8} 98% 40%)`)}}else{let n=e===`crop`,a=(e,n,i,a,o,s,c)=>{let l=r.createLinearGradient(0,t,0,t-n);l.addColorStop(0,`hsl(${o+8} ${s}% ${c*.45}%)`),l.addColorStop(.5,`hsl(${o} ${s}% ${c}%)`),l.addColorStop(1,`hsl(${o-10} ${s}% ${c+14}%)`),r.fillStyle=l,r.beginPath(),r.moveTo(e-a,t),r.quadraticCurveTo(e-a*.6,t-n*.6,e+i,t-n),r.quadraticCurveTo(e+a*1.3,t-n*.55,e+a,t),r.fill()};for(let e=0;e<(n?40:44);e++){let o=t*(.12+i()*.76),s=t*(n?.6+i()*.34:.3+i()*.62*(1-b2(o/t-.5))),c=(i()-.5)*t*(n?.2:.42);if(a(o,s,c,t*(n?.008:.0095),n?72:82,n?44:46,(n?32:33)+i()*12),n&&e%2==0){let e=o+c,n=t-s;for(let a=0;a<13;a++)r.save(),r.translate(e+(a%2?1:-1)*t*.011,n+a*t*.0125),r.rotate(a%2?.5:-.5),r.fillStyle=`hsl(${40+i()*6} 62% ${48+i()*16}%)`,r.beginPath(),r.ellipse(0,0,t*.0085,t*.016,0,0,7),r.fill(),r.restore();r.strokeStyle=`hsl(44 50% 68% / .8)`,r.lineWidth=1;for(let i=-2;i<3;i++)r.beginPath(),r.moveTo(e,n),r.lineTo(e+i*t*.012,n-t*.05),r.stroke()}}}return r4[e]=function(e){let t=e.width,n=new Uint8Array(e.getContext(`2d`).getImageData(0,0,t,t).data.buffer),r=[0,0,0],i=0,a=0;for(let e=0;e<n.length;e+=4)n[e+3]>200&&(r[0]+=n[e],r[1]+=n[e+1],r[2]+=n[e+2],i++);let s=r.map(e=>e/v2(1,i));for(let e=0;e<n.length;e+=4)n[e+3]>255*n4&&a++,n[e+3]<24&&(n[e]=s[0],n[e+1]=s[1],n[e+2]=s[2]);let l=a/(t*t),u=[{data:n,width:t,height:t}],d=n,f=t;for(;f>1;){let e=f>>1,t=new Uint8Array(e*e*4),n=new Uint32Array(256);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=(r*e+i)*4,o=(r*2*f+i*2)*4,s=[o,o+4,o+f*4,o+f*4+4],c=0,l=0,u=0,p=0;for(let e of s){let t=d[e+3]+1;c+=d[e+3],l+=d[e]*t,u+=d[e+1]*t,p+=d[e+2]*t}let m=c+4;t[a]=l/m,t[a+1]=u/m,t[a+2]=p/m,t[a+3]=c/4,n[t[a+3]]++}let r=255,i=0;for(;r>1&&i<l*e*e;)i+=n[r--];let a=y2(3,255*n4/v2(1,r)),o=t.slice();if(a>1)for(let e=3;e<o.length;e+=4)o[e]=y2(255,o[e]*a);u.push({data:o,width:e,height:e}),d=t,f=e}let m=new So(n,t,t,p);return m.mipmaps=u,m.flipY=!0,m.generateMipmaps=!1,m.minFilter=c,m.magFilter=o,m.colorSpace=S,m.anisotropy=8,m.needsUpdate=!0,m}(n)}(e),alphaTest:n4,alphaToCoverage:!0,side:2,roughness:.7,envMapIntensity:.7,color:n}),t),`leaf`),i.name=`leaf-`+e,i4.set(r,i)),i},o4=()=>{let e=i4.get(`blade`);return e||(e=xv(t4(new dd({vertexColors:!0,side:2,roughness:1,envMapIntensity:.45}),.22),`leaf`),e.name=`leaf-blade`,i4.set(`blade`,e)),e},s4=new Map;function c4(e,t){let n=e.attributes.position,r=e.attributes.normal,i=T2(0,0,0);for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).sub(t),i.y+=.4,i.normalize(),r.setXYZ(e,i.x,i.y,i.z);return e}function l4(e,t,n,r=8,i=.9){let a=new tl(e),o=new ed(a,e.length*(t>.19||e.length>8?3:2),1,r),s=o.attributes.position,c=o.attributes.uv,l=a.getLength(),u=T2(0,0,0),d=T2(0,0,0),f=i*v2(1,C2(2*_2*t/i));for(let e=0;e<s.count;e++){let r=c.getX(e);a.getPointAt(y2(1,r),d),u.fromBufferAttribute(s,e).sub(d).multiplyScalar(w2(t,n,r)).add(d),s.setXYZ(e,u.x,u.y,u.z),c.setXY(e,c.getY(e)*f,r*l)}return o.computeVertexNormals(),o.toNonIndexed()}var u4=(e,t,n,r,i=!1,a=0)=>{let o=new Cu(e,t,a?2:1,a?2:1);if(a){let t=o.attributes.position;for(let n=0;n<t.count;n++)t.setZ(n,-a*(t.getX(n)**2+t.getY(n)**2)/e)}return i&&o.translate(0,t/2,0),o.applyMatrix4(new B().makeRotationFromEuler(r).setPosition(n)),o.toNonIndexed()},d4=e=>l2(e.map(e=>{for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`].includes(t)||e.deleteAttribute(t);return e}));function f4(e,t,n,r,i,a,o,s=0){let c=new Cu(e,t,10,2).translate(e/2,0,0),l=c.attributes.position;for(let t=0;t<l.count;t++){let a=l.getX(t),o=l.getY(t),c=a/e;l.setXYZ(t,a*g2(n*(1-c*.35)),a*h2(n)-c*c*e*r-b2(o)*i+(o?h2(t*2.7)*s:0),o*(1-.08*c))}return c.rotateY(o),c.translate(a.x,a.y,a.z),c.computeVertexNormals(),c.toNonIndexed()}function p4(e,t,n,r,i){let a=[],o=[],s=[],c=new U;for(let l=0;l<e;l++){let e=t()*6.28,l=n*x2(t()),u=g2(e)*l,d=h2(e)*l,f=w2(r,i,t()),p=t()*6.28,m=.0075+t()*.005,h=f*(.25+.55*t()),g=g2(p),_=h2(p),v=-_*m,y=g*m,b=.225+t()*.035,x=t()<.12,S=[[u-v,0,d-y],[u+v,0,d+y],[u+g*h*.3-v*.8,f*.55,d+_*h*.3-y*.8],[u+g*h*.3+v*.8,f*.55,d+_*h*.3+y*.8],[u+g*h,f,d+_*h]],C=[.1,.1,.27,.27,.42].map(e=>c.setHSL(x?.13:b-e*.09,x?.5:.74,e*(x?1.1:.82)).toArray());for(let e of[0,1,2,2,1,3,2,3,4])a.push(...S[e]),o.push(...C[e]),s.push(g*.25,.95,_*.25)}let l=new fi;return l.setAttribute(`position`,new W(a,3)),l.setAttribute(`normal`,new W(s,3)),l.setAttribute(`color`,new W(o,3)),l}function m4(e,t,n){let r=u4(.007,n,T2(e,0,t),new pt(0,e*40,0),!0);r.deleteAttribute(`uv`);let i=r.attributes.position.count;return r.setAttribute(`color`,new W(Array.from({length:i},()=>[.12,.26,.05]).flat(),3)),r}var h4={tree1:[`mango`,`#ffeeb8`,1],tree2:[`gulmohar`,`#ffffff`,1.1],tree3:[`neem`,`#f8eeb0`,1],big1:[`banyan`,`#ffedb4`,1],big2:[`peepal`,`#fff0c0`,1],big3:[`neem`,`#fff0b4`,1]},g4={bush1:[`bush`,1],bush2:[`hibiscus`,1.25],bush3:[`bougain`,1.4]};function _4(e){let t=s4.get(e);if(t)return t;let n=s6([...e].reduce((e,t)=>e*31+t.charCodeAt(0),7)),r=[],i=[],a=e.replace(/\d/,``),o=(e,t,n)=>T2(e,t,n),s=(e,t,n)=>new pt(e,t,n);if(h4[e]){let[c,l]=h4[e],u=a===`big`,d=e===`tree2`,f=u?9:5.6,p=u?.42:.2,m=o((n()-.5)*.7,f*.42,(n()-.5)*.7);r.push(l4([o(0,-.2,0),o(m.x*.2,f*.12,m.z*.3),o(m.x*.7,f*.28,m.z*.6),m],p*1.25,p*.7,16));for(let e=0;e<6;e++){let t=e*1.05+n();r.push(l4([o(g2(t)*p*.4,p*2.4,h2(t)*p*.4),o(g2(t)*p*1.25,p*.7,h2(t)*p*1.25),o(g2(t)*p*2.6,-.12,h2(t)*p*2.6)],p*.42,p*.12,7))}let h=[],g=u?8:7;for(let e=0;e<g;e++){let t=e/g*6.28+n()*.7,i=f*(d?.66+.16*n():.62+.34*n()),a=f*(d?.28+.2*n():.17+.2*n()),s=o(m.x+g2(t)*a,i,m.z+h2(t)*a),c=m.clone().lerp(s,.5).add(o(0,f*.05*n(),0)),l=o(m.x*.8,f*(.3+.12*n()),m.z*.8);r.push(l4([l,c,s],p*.42,p*.1,7)),h.push(s,c.clone().lerp(s,.4));for(let e=0;e<2;e++){let e=t+(n()-.5)*2,i=c.clone().add(o(g2(e)*f*.16,f*(.08+.12*n()),h2(e)*f*.16));r.push(l4([c,c.clone().lerp(i,.5).add(o(0,.1,0)),i],p*.16,p*.05,5)),h.push(i)}}h.push(o(m.x,f*(d?.8:.9),m.z));let _=o(m.x,f*.6,m.z);for(let e of h)for(let t=0;t<(u?11:8);t++){let t=(u?1.45:1.15)*(.85+.45*n()),r=e.clone().add(o((n()-.5)*f*.22,(n()-.5)*f*.15,(n()-.5)*f*.22));i.push(u4(t,t,r,s(n()*3,n()*6,n()*6),!1,.22))}t={wood:d4(r),leaf:c4(d4(i),_),woodMat:K(`bark`,{rep:.9,bump:5,rough:.95}),leafMat:a4(c,.018,l)}}else if(a===`palm`){let e=.9*(n()-.3),a=[o(0,-.2,0),o(e*.15,2.28,0),o(e*.5,7.6*.65,.1),o(e,7.6,.15)];r.push(l4(a,.2,.11,14,1.6)),r.push(l4([o(0,-.15,0),o(0,.15,0),o(e*.03,.6,0)],.33,.17,14,1.6));let s=a[3];for(let e=0;e<9;e++){let t=e*.72;r.push(new Tu(.12,14,10).scale(1,1.2,1).translate(s.x+g2(t)*.21,s.y-.18-e%3*.1,s.z+h2(t)*.21).toNonIndexed())}for(let e=0;e<24;e++)i.push(f4(2.9+n()*.5,1.5,1.05-e/24*1.5,.5,.42,o(s.x,s.y+.05,s.z),e*2.4+n()*.3));t={wood:d4(r),leaf:d4(i),woodMat:K(`palmbark`,{rep:1.6,bump:4}),leafMat:a4(`frond`,.012,`#fff0c0`)}}else if(a===`banana`){r.push(l4([o(0,-.1,0),o(.03,.9,0),o(.05,1.85,0)],.14,.075,14,.5));for(let e=0;e<11;e++){let t=e*2.4,r=1.75+n()*.5,a=1.25-e*.085;i.push(f4(r,.66,a,.5-e*.012,.3,o(.05,1.72+e%3*.04,0),t,.014))}t={wood:d4(r),leaf:d4(i),woodMat:K(`stalk`,{rep:.5,bump:1.5,rough:.6}),leafMat:a4(`banana`,.04)}}else if(g4[e]){let[a,c]=g4[e];for(let e=0;e<6;e++){let t=e*1.05+n();r.push(l4([o(0,-.05,0),o(g2(t)*.15,.3*c,h2(t)*.15),o(g2(t)*.4,.7*c,h2(t)*.4)],.02,.007,5))}for(let e=0;e<40;e++){let e=n()*6.28,t=x2(n())*.55,r=.5+n()*.28;i.push(u4(r,r,o(g2(e)*t,.24+n()*.72*c*(1-t*.6),h2(e)*t),s((n()-.5)*1.4,n()*6,n()*6),!1,.2))}t={wood:d4(r),leaf:c4(d4(i),o(0,.1,0)),woodMat:K(`bark`,{rep:.9,bump:5,rough:.95}),leafMat:a4(a,.05,`#fff2cc`)}}else if(a===`fern`){for(let e=0;e<13;e++)i.push(f4(.62+n()*.3,.26,1.15-e%4*.2,.42,.25,o(0,.02,0),e*2.4+n()*.4));t={wood:null,leaf:d4(i),woodMat:null,leafMat:a4(`fern`,.08,`#fff0c0`)}}else if(a===`marigold`){for(let e=0;e<4;e++)i.push(u4(.52,.52,o((n()-.5)*.08,-.02,(n()-.5)*.08),s(0,e*_2/4,0),!0));let e=d4(i),r=e.attributes.normal;for(let e=0;e<r.count;e++)r.setXYZ(e,r.getX(e)*.4,.85,r.getZ(e)*.4);t={wood:null,leaf:e,woodMat:null,leafMat:a4(`marigold`,.1)}}else if(a===`wild`){let e=[p4(9,n,.1,.09,.2)];for(let t=0;t<4;t++){let r=t*1.7+n(),a=.03+.08*n(),c=.16+.14*n(),l=.05+.02*n();i.push(u4(l,l,o(g2(r)*a,c,h2(r)*a),s(-1.1+n()*.5,n()*6,0))),e.push(m4(g2(r)*a,h2(r)*a,c))}t={wood:l2(e),leaf:d4(i),woodMat:o4(),leafMat:a4(`petal`,.16),many:[`#ffffff`,`#ffd23a`,`#c7a2ff`,`#ff9ec2`,`#ffffff`,`#ff8a4a`]}}else if(a===`blade`)t={wood:null,leaf:p4(15,n,.13,.13,.32),woodMat:null,leafMat:o4()};else if(a===`reed`)t={wood:null,leaf:p4(26,n,.22,.7,1.35),woodMat:null,leafMat:o4()};else{let e=a===`crop`;for(let t=0;t<3;t++)i.push(u4(e?.62:.5,e?.95:.3,o(0,-.02,0),s(0,t*1.05+.2,0),!0));let n=d4(i),r=n.attributes.normal;for(let e=0;e<r.count;e++)r.setXYZ(e,0,1,0);t={wood:null,leaf:n,woodMat:null,leafMat:a4(e?`crop`:`grass`,e?.09:.2,e?`#fff0c8`:`#dcd49a`)}}return s4.set(e,t),t}function v4(e,t,n,r=!0,i=.25,a=1){let o=_4(e),s=new sn,c=new B,l=new de,u=new U,d=T2(0,1,0),f=s6(t.length+3);for(let[e,p,m]of[[o.wood,o.woodMat,0],[o.leaf,o.leafMat,1]]){if(!e||!t.length)continue;let h=new ss(e,p,t.length);t.forEach(([e,t,r,s],p)=>{if(h.setMatrixAt(p,c.compose(T2(e,n(e,t),t),l.setFromAxisAngle(d,s),T2(r,r,r))),m||a<1){let e=1-i*f(),t=f();m&&o.many?u.set(o.many[S2(t*o.many.length)]):u.setRGB(e*(1+i*.5*t),e,e*(1-i*.5*t)),h.setColorAt(p,a<1?u.setRGB(u.r*a*.8,u.g*a*.75,u.b*a*1.25):u)}}),h.castShadow=r,h.receiveShadow=!0,h.computeBoundingSphere(),h.userData.solid=!m&&!o.many,s.add(h)}return s}var y4=e=>{let t=_4(e),n=new sn;for(let[e,r]of[[t.wood,t.woodMat],[t.leaf,t.leafMat]])if(e){let t=new co(e,r);t.castShadow=t.receiveShadow=!0,n.add(t)}return n};function b4(e,t={}){let n=s6(t.seed||5),r=[],i=[],a=[],o=t.leaf||.12,s=t.spread??.13,c=e.map(e=>e.map(e=>T2(e[0],e[1],e[2]))),l=(e,t,r=.9)=>i.push(u4(t,t,e,new pt(r*(n()-.35),n()*6.28,-_2/2+(n()-.5)*1.3,`YXZ`),!1,.25));if(t.hang)for(let e of[...c]){let r=new tl(e),i=C2(r.getLength()*2.2);for(let e=0;e<i;e++){let e=r.getPointAt(n()),i=t.hang*(.4+.8*n());c.push([e,e.clone().add(T2((n()-.5)*.1,-i*.5,(n()-.5)*.1)),e.clone().add(T2((n()-.5)*.16,-i,(n()-.5)*.16))])}}for(let[i,u]of c.entries()){let c=new tl(u),d=c.getLength(),f=i<e.length;r.push(l4(u,(t.stem||.018)*(f?1:.4),(t.stem||.018)*.3,f?7:4));let p=C2(d*(t.thick||45)*(f?1:.5));for(let e=0;e<p;e++){let e=n(),r=c.getPointAt(e),i=f?s:s*.35;if(r.add(T2((n()-.5)*2*i,(n()-.5)*2*i,(n()-.5)*2*i)),l(r,o*(.65+.6*n())),t.bloom&&n()<(t.blooms??.12)){let e=o*(.75+.4*n());r.add(T2((n()-.5)*i,(n()-.5)*i,(n()-.5)*i)).multiplyScalar(1),a.push(u4(e,e,r,new pt((n()-.5)*1.2,(n()-.5)*2,n()*6),!1,.2),u4(e,e,r,new pt(-1.2,n()*6,0),!1,.2))}}}let u=new sn,d=(e,t)=>{if(!e.length)return;let n=new co(d4(e),t);n.castShadow=n.receiveShadow=!0,u.add(n)};return d(r,K(`bark`,{rep:.9,bump:5,rough:.95})),d(i,a4(`one`,.012,`#fff0c4`)),t.bloom&&d(a,a4(`petal`,.012,t.bloom)),u}var x4=(e,t,n,r={},i=0,a=0,o=0)=>{let s=[],c=(r.seed||0)*1.3;for(let r=0;r<=n*8;r++){let l=r/(n*8),u=c+l*n*6.28;s.push([i+g2(u)*e,o+l*t,a+h2(u)*e])}return b4([s],r)},S4=(...e)=>{let t=new sn;return t.add(...e),t},C4=(e,t,n,r=1,i=0)=>(e.position.set(t,0,n),e.scale.setScalar(r),e.rotation.y=i,e),w4=(e,t,n,r,i,a=3)=>{let o=s6(a);return v4(e,Array.from({length:t},()=>[(o()-.5)*n,(o()-.5)*r,i*(.75+o()*.5),o()*6]),()=>0)},T4=(e,t,n,r)=>{let i=s6(n),a=[];for(let n=0;n<5;n++){let r=(i()-.5)*e*.5,o=[];for(let a=0;a<6;a++)r=v2(-e/2+.06,y2(e/2-.06,r)),o.push([r,t*a/5*(.75+.25*i()),0]),r+=(i()-.5)*e*.32+(n-2)*e*.05;a.push(o)}return b4(a,{seed:n,thick:48,spread:.1,bloom:r,blooms:.1})},E4={gulmohar:()=>y4(`tree2`),neem:()=>y4(`tree3`),peepal:()=>{let e=K(`stone`,{rep:1.6}),t=new co(new hc(1.75,1.85,.55,40),e);return t.position.y=.27,t.castShadow=t.receiveShadow=!0,S4(y4(`big2`),t)},hibiscus:()=>y4(`bush2`),bougain:()=>y4(`bush3`),fern:()=>w4(`fern1`,5,1.1,.8,1),flowers:()=>S4(w4(`marigold1`,22,2.2,.8,.95),w4(`wild1`,16,2.4,1,1.2,5)),lawn:()=>S4(w4(`blade1`,170,2.6,1.8,.85),w4(`wild1`,12,2.4,1.6,1,9)),bower:function(){let e=new sn,t=K(`wood`,{rep:1.2,bump:2,rough:.7}),n=(n,r,i,a,o,s,c=.035)=>{let l=new co(l4([T2(n,r,i),T2((n+a)/2,(r+o)/2,(i+s)/2),T2(a,o,s)],c,c,9),t);l.castShadow=l.receiveShadow=!0,e.add(l)};for(let e of[-1.2,1.2])for(let t of[-.8,.8])n(e,0,t,e,2.3,t,.045);for(let e of[-.8,0,.8])n(-1.4,2.3,e,1.4,2.3,e);for(let e=0;e<6;e++)n(-1.25+e*.5,2.36,-1,-1.25+e*.5,2.36,1,.022);let r=[-.8,-.3,.2,.7].map((e,t)=>[[-1.4,2.42,e],[-.5,2.5,e+.12],[.5,2.46,e-.1],[1.4,2.42,e+(t%2?.1:-.1)]]);return e.add(b4(r,{seed:9,leaf:.15,thick:95,spread:.24,bloom:`#ffd84a`,blooms:.05,hang:.4}),x4(.07,2.35,4,{seed:2,leaf:.13,thick:30,spread:.08},-1.2,.8),x4(.07,2.35,4,{seed:4,leaf:.13,thick:30,spread:.08},1.2,.8),x4(.07,2.35,3,{seed:6,leaf:.13,thick:30,spread:.08},1.2,-.8)),e},lotus:function(){let e=q(`#4c8a45`,.45),t=new sn,n=s6(8),r=[],i=[[],[]],a=q(`#f3a3c0`,.55),o=q(`#f9d3de`,.55);e.side=a.side=o.side=2;for(let e=0;e<9;e++){let t=e*2.4,i=.25+.28*x2(e),a=new mc(.2+.1*n(),26,.25,5.9).rotateX(-_2/2).rotateY(n()*6).translate(g2(t)*i,.012+e*.002,h2(t)*i);r.push(a.toNonIndexed())}for(let[e,t,n]of[[0,0,1],[.55,.25,.75],[-.5,.35,.8]])for(let r=0;r<3;r++){let a=8-r,o=[];for(let e=0;e<a;e++){let t=new Cu(.075,.19,4,6),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getY(e)/.19+.5,i=h2(_2*(.14+.86*t))**.8,a=t*.19,o=.95-r*.36;n.setXYZ(e,n.getX(e)*i,a*g2(o)+t*t*.03,a*h2(o)-b2(n.getX(e))*.5*i)}t.computeVertexNormals(),t.rotateY((e+r*.5)/a*_2*2),o.push(t.toNonIndexed())}i[+(r===1)].push(d4(o).scale(n,n,n).translate(e,.05,t))}for(let[n,s]of[[r,e],[i[0],a],[i[1],o]]){let r=new co(d4(n),s);r.castShadow=s!==e,r.receiveShadow=!0,t.add(r)}return t},reeds:()=>w4(`reed1`,9,1.3,.7,1),creeper:()=>{let e=new sn,t=K(`wood`,{rep:1.2,bump:2,rough:.7});for(let n=0;n<7;n++){let r=new co(new hc(.018,.02,1.9,8).translate(-.9+n*.3,.95,0),t);e.add(r)}for(let n=0;n<5;n++){let r=new co(new hc(.014,.014,2,8).rotateZ(_2/2).translate(0,.3+n*.38,.02),t);e.add(r)}return e.traverse(e=>{e.castShadow=e.receiveShadow=!0}),S4(e,T4(2,1.9,12,`#b59bff`))},tulsi:()=>{let e=K(`brick`,{rep:1.2,bump:3}),t=K(`plaster`,{color:`#d9774a`,rep:2}),n=new sn,r=(e,t,r,i)=>{let a=new co(new pc(e,t,e),i);a.position.y=r,a.castShadow=a.receiveShadow=!0,n.add(a)};r(.95,.16,.08,e),r(.62,.66,.48,t),r(.74,.1,.84,q(`#f2e2bd`,.8));let i=C4(y4(`bush1`),0,0,.62);return i.position.y=.86,n.add(i),n}},{sin:e3,cos:t3,PI:n3,floor:r3}=Math,i3=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},a3=`float h1(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float h3(vec3 q){ return fract(sin(dot(q, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float n3(vec3 q){ vec3 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + 1.), f.x), f.y), f.z); } float F3(vec3 p){ return n3(p) * .5 + n3(p * 2.03 + 3.) * .25 + n3(p * 4.1 + 7.) * .13 + n3(p * 8.3) * .07 + n3(p * 17.) * .05; }`,o3=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function s3(e,t,n,r={}){let i=new ld({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uT:{value:0}},vertexShader:`varying vec2 u; varying vec3 p, N, w; void main(){ u = uv; p = position; N = normalize(mat3(modelMatrix) * normal); w = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`uniform float uT; varying vec2 u; varying vec3 p, N, w; ${a3} ${n.replace(`/*end*/`,o3)}`,...r});return e.push(i),t.push(e=>{i.uniforms.uT.value=e}),i}var c3=(e,t,n,r,i,a=!1)=>{let o=new pp(t,n);o.position.set(...r),o.target.position.set(...i),a&&(o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.03,o.shadow.radius=5,Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-5,near:.5,far:22})),e.add(o,o.target)};function l3(e=2.2){let t=new J,n=q(`#1a222e`,.42,.7),r=q(`#3a4656`,.38,.75),i=q(`#49b4ff`,.4,0,3.2),a=q(`#ff3b2a`,.4,0,2.6),o=r3(e/.19);t.box(n,e,.78,.5,0,.4,0).box(r,e+.06,.07,.72,0,.84,.02,0,.1).box(r,e+.06,.05,.56,0,.03,0).box(i,e-.1,.012,.012,0,.74,.262).box(i,e-.1,.012,.012,0,.74,-.262);for(let e=0;e<o;e++){let r=(e-(o-1)/2)*.19,s=e%5==4;t.cyl(n,.034,.04,.05,r,.895,-.17,16).cyl(s?a:i,.027,.027,.012,r,.925,-.17,16),e%2&&t.box(n,.13,.02,.07,r,.875,.2,0,.1)}for(let r=0;r<e/.6-.5;r++)t.box(n,.5,.42,.02,(r-(r3(e/.6)-1)/2)*.6,.45,.255);return t.done()}function u3({group:e,own:t,ticks:n}){let r=new J,i=q(`#141b27`,.55,.5),a=q(`#232d3c`,.4,.7),o=q(`#dfeaff`,.4,0,3.4),s=q(`#ff2a1c`,.4,0,3.6),c=q(`#3aa4ff`,.4,0,2.6);r.cyl(q(`#141b27`,.4,.5),12,12,.2,0,-.1,-2,64);for(let[e,t]of[[3.4,c],[3.5,a],[6.2,a],[6.3,c]])r.add(new wu(e,e+.03,96),t,0,.006,-2,0,-n3/2);let l=e=>t3(e)>.86;for(let e=0;e<40;e++){let t=(e+.5)/40*2*n3,n=e3(t)*11,c=-2+t3(t)*11;if(!l(t)){r.box(i,2*n3*11/40+.1,6,.2,n,3,c,t).box(a,.16,6,.4,e3(t+n3/40)*10.9,3,-2+t3(t+n3/40)*10.9,t+n3/40).box(a,1.5,.8,.12,e3(t)*10.86,.7,-2+t3(t)*10.86,t);for(let[n,i]of[[3.1,0],[3.9,1],[4.7,0],[5.4,1]])(e*7+i*3+r3(n))%5&&t3(t)>-.72&&r.box(o,1.28,.055,.05,e3(t)*10.83,n,-2+t3(t)*10.83,t);e%6==2&&r.box(s,.13,.5,.06,e3(t)*10.8,2.1,-2+t3(t)*10.8,t)}}let u=new J;u.cyl(q(`#0a0f17`,.7,.4),11.2,11.2,.2,0,6.1,-2,48);for(let e of[3.2,6.4,9])for(let t=0;t<24;t++)if(t%4){let n=t/24*2*n3;u.box(e===6.4?c:o,2*n3*e/24*.8,.03,.07,e3(n)*e,5.98,-2+t3(n)*e,n)}let d=u.done();d.traverse(e=>{e.castShadow=!1}),e.add(d),e.add(r.done());let f=(t,n,r,i)=>{let a=l3(i);a.position.set(t,0,n),a.rotation.y=r,e.add(a)};f(-4.7,-.9,1.05,2.4),f(4.7,-.9,-1.05,2.4),f(-7.4,1.4,1.3,2),f(7.4,1.4,-1.3,2),f(-2.2,-9.6,.15,2.4),f(2.2,-9.6,-.15,2.4),f(-6.4,-5,.9,2),f(6.4,-5,-.9,2);let p=new J;p.cyl(a,3.7,3.9,.34,0,.17,-5.6,64).cyl(c,3.72,3.72,.03,0,.36,-5.6,64).cyl(i,3.6,3.6,.04,0,.36,-5.6,64),e.add(p.done());let m=e=>s3(t,n,`const float uK = ${e}; void main(){ vec2 q = (u - .5) * 2.; float r = length(q), a = atan(q.y, q.x) / 6.28318 + .5; if (r > 1.) discard; vec3 c = vec3(0.); float px = fwidth(r) + .0015;
    for (int i = 0; i < 9; i++) { float k = float(i), R = .13 + k * .098 + .02 * h1(vec2(k, 2.)), W = .006 + .02 * step(.5, h1(vec2(k, 5.))) , sp = (h1(vec2(k, 9.)) - .5) * .12, n = 8. + floor(h1(vec2(k, 3.)) * 44.), s = fract(a + uT * sp) * n, on = step(.38, h1(vec2(floor(s), k))) * smoothstep(0., .06, fract(s)) * smoothstep(1., .9, fract(s)), b = smoothstep(W + px, W, abs(r - R)); vec3 t = h1(vec2(floor(s), k + 40.)) > .9 ? vec3(1., .22, .16) : k < 3. ? vec3(1., .72, .38) : mix(vec3(.12, .42, 1.), vec3(.5, .85, 1.), h1(vec2(floor(s), k + 7.))); c += t * b * on * 1.7 + vec3(.1, .35, .9) * smoothstep(px * 2., 0., abs(r - R - W - .012)) * .9; }
    c += vec3(1., .7, .35) * exp(-r * r * 60.) * 1.6 + vec3(.05, .2, .65) * (.32 - .2 * r); float g = max(smoothstep(.97, 1., cos(q.x * 90.)), smoothstep(.97, 1., cos(q.y * 90.))); c += vec3(.06, .22, .6) * g * .35; float sw = fract(a - uT * .09); c += vec3(.15, .5, 1.) * pow(sw, 14.) * .5; gl_FragColor = vec4(c * uK * smoothstep(1., .96, r), 1.);/*end*/ }`),h=m(.55),g=m(.2),_=new Cu(7.6,7.6),v=new co(_,h);t.push(_),v.rotation.x=-n3/2,v.position.set(0,1.02,-5.6),e.add(v);let y=new Cu(13,13),b=new co(y,g);t.push(y),b.rotation.set(-.42,0,0),b.position.set(0,3.2,-11.2),b.scale.set(1.2,.62,1),e.add(b);let x=s3(t,n,`void main(){ float k = pow(max(0., 1. - u.y), 1.6), s = .6 + .4 * n3(vec3(u.x * 40., u.y * 3. - uT * .4, 1.)); gl_FragColor = vec4(vec3(.16, .48, 1.) * k * s * .09, 1.);/*end*/ }`),S=new hc(3.4,.7,3.4,64,1,!0);t.push(S);let C=new co(S,x);C.position.set(0,2.7,-5.6),e.add(C);let w=s3(t,n,`void main(){ vec2 q = u * vec2(16., 9.); float row = floor(q.y * 2.), l = step(h1(vec2(row, floor(uT * .5 + row))) * .8 + .1, u.x) < .5 ? 1. : 0.; vec3 c = vec3(.03, .12, .3); c += vec3(.2, .6, 1.) * l * step(.35, fract(q.y * 2.)) * step(.3, h1(vec2(floor(q.x * 6.), row))) * .55 * step(u.x, .42); float gph = .3 + .35 * n3(vec3(u.x * 9. + uT * .3, 2., 1.)); c += vec3(.3, .8, 1.) * smoothstep(.012, 0., abs(u.y - gph)) * step(.5, u.x); c += vec3(.1, .4, .8) * step(u.y, gph) * step(.5, u.x) * .25; vec2 b = min(u, 1. - u); c += vec3(.25, .65, 1.) * smoothstep(.012, .004, min(b.x * 1.7, b.y)); gl_FragColor = vec4(c, 1.);/*end*/ }`),T=new Cu(1.5,.85);t.push(T);for(let[t,n,r]of[[-4.95,-1.25,1.05],[4.95,-1.25,-1.05],[-7.7,1.2,1.3],[7.7,1.2,-1.3],[-6.7,-5.3,.9],[6.7,-5.3,-.9]]){let i=new co(T,w);i.position.set(t,1.5,n),i.rotation.set(0,r,0),e.add(i)}c3(e,`#dfe8ff`,3.6,[-3.2,4.4,4.6],[0,1.2,0],!0),c3(e,`#3f8cff`,2.8,[-3.5,6.5,-5],[0,1.4,0]),c3(e,`#ff4a38`,1.1,[4.5,2.4,-7],[0,1.4,0]);for(let t of[-3,3]){let n=new up(`#3f9cff`,5,9,1.8);n.position.set(t,1.9,-5),e.add(n)}}function d3({group:e,own:t,ticks:n}){let r=i3(17),i=new J,a=q(`#4a5260`,.3,.85),o=q(`#222a36`,.38,.8),s=q(`#5fd8ff`,.4,0,3),c=q(`#d9a441`,.3,.9);i.cyl(q(`#75808f`,.45,.35),9,9,.24,0,-.12,-1.5,96).cyl(o,9.5,8.2,.7,0,-.6,-1.5,96);for(let e of[1.5,1.7,3.2,5.2,5.35,7.6])i.add(new wu(e,e+(e===3.2?.1:.045),128),e===3.2||e===7.6?q(`#ffbf60`,.4,0,1.5):c,0,.004,-1.5,0,-n3/2);for(let e=0;e<32;e++){let t=e/32*2*n3;i.box(o,.02,.006,2.2,e3(t)*6.5,.004,-1.5+t3(t)*6.5,t)}for(let e=0;e<30;e++){let t=e/30*2*n3,n=t3(t);if(n>.55)continue;let r=e3(t)*8.6,c=-1.5+n*8.6;i.box(a,1.9,.09,.14,r,.95,c,t).box(o,1.9,.05,.08,r,.5,c,t).box(a,.14,1,.2,e3(t+n3/30)*8.6,.5,-1.5+t3(t+n3/30)*8.6,t),e%2&&i.box(s,.7,.035,.03,r*.985,.8,-1.5+n*8.47,t)}for(let[e,t,n]of[[-7.4,-6.2,4.2],[7.6,-5.8,3.8],[-9,-1.6,5.4],[9.1,-1.4,5],[-2.9,-10,2.4],[3.3,-10.1,2.1]])for(let[r,o]of[[0,1],[.55,.62],[-.55,.7]])i.add(new gc(.34*(.6+o*.4),n*o,4).scale(1,1,.55),a,e+r,n*o/2-.1,t,.78).box(s,.05,n*o*.42,.05,e+r,n*o*.28,t+.25);e.add(i.done());let l={transparent:!1,depthWrite:!0,side:0,blending:1},u=new Tu(1,128,96);t.push(u);let d=new co(u,s3(t,n,`void main(){ vec3 n = normalize(N), q = normalize(p), V = normalize(cameraPosition - w), s = normalize(vec3(-.5, .75, .35)); float day = smoothstep(-.1, .5, dot(n, s)), f = F3(q * 3.2 + 4.), land = smoothstep(.5, .53, f), rim = pow(1. - max(0., dot(n, V)), 3.2); vec3 c = mix(mix(vec3(.01, .05, .2), vec3(.03, .2, .45), F3(q * 9.)), mix(vec3(.07, .15, .05), vec3(.34, .26, .13), F3(q * 14. + 2.)), land); float cl = .8 * smoothstep(.53, .74, F3(q * vec3(6., 11., 6.) + vec3(uT * .006, 0., 9.))); c = mix(c, vec3(.92), cl * .9) * (day * .95 + .03); c += vec3(1., .62, .25) * land * (1. - day) * smoothstep(.62, .8, n3(q * 160.)) * smoothstep(.5, .6, n3(q * 18.)) * 1.6; c += vec3(.2, .55, 1.) * rim * (.35 + 1.3 * day); gl_FragColor = vec4(c, 1.);/*end*/ }`,l));d.scale.setScalar(95),d.position.set(14,-88,-92),e.add(d);let f=new co(u,s3(t,n,`void main(){ vec3 V = normalize(cameraPosition - w); float k = pow(max(0., dot(normalize(N), -V)), 2.4); gl_FragColor = vec4(vec3(.16, .48, 1.) * k * 2.4, 1.);/*end*/ }`,{side:1}));f.scale.setScalar(99),f.position.copy(d.position),e.add(f);let p=new xu(1,1),m=p.attributes.position;t.push(p);for(let e=0;e<m.count;e++){let t=.75+.45*Math.abs(e3(m.getX(e)*7.1+m.getY(e)*5.3+m.getZ(e)*9.7));m.setXYZ(e,m.getX(e)*t,m.getY(e)*t,m.getZ(e)*t)}p.computeVertexNormals(),[[-34,31,-95,13,`.05, .22, .28`],[9,34,-110,11,`.2, .19, .2`],[47,27,-115,7.5,`.3, .24, .18`]].forEach(([i,a,o,s,c],d)=>{let f=s3(t,n,`void main(){ vec3 q = normalize(p), n = normalize(N), s = normalize(vec3(-.6, .5, .6)); float f = F3(q * 5. + ${d}.), e = abs(F3(q * 1.7 + ${d*3+2}.) - .5) + .02 * F3(q * 14.) - .008, near = smoothstep(.1, 1., dot(q, normalize(vec3(.6, .35, .7)))), cr = smoothstep(.03 * near + .002, 0., e) * near, glow = smoothstep(.09, 0., e) * near; vec3 c = vec3(${c}) * (.4 + 1.4 * f) * (.05 + 1.5 * max(0., dot(n, s))); c = mix(c, vec3(3.4, 1.25, .28) * (.8 + .3 * sin(uT * 2. + f * 20.)), cr) + vec3(1., .3, .05) * glow * .5; gl_FragColor = vec4(c, 1.);/*end*/ }`,l),m=new co(u,f);m.scale.setScalar(s),m.position.set(i,a,o),e.add(m),n.push(e=>{m.rotation.y=e*.012});let h=new ss(p,q(`#77706a`,.9),34),g=new B,_=new de,v=Array.from({length:34},()=>[r(),r(),r(),r(),r()]);h.frustumCulled=!1,e.add(h),n.push(e=>{v.forEach(([t,n,r,c,l],u)=>{let d=s*(.95+t*1.3+(e*.006+l)%1*.5),f=(n-.5)*1.5,p=(r-.5)*1.4,m=Math.hypot(1,f,.45);_.setFromEuler(new pt(t*6+e*.2*c,n*6+e*.13,0)),g.compose(new R(i+d/m*t3(p*.4),a+d*(f*.6+.3)/m,o+d*.45/m),_,new R().setScalar(s*(.02+.085*c*c))),h.setMatrixAt(u,g)}),h.instanceMatrix.needsUpdate=!0})});for(let t=0;t<6;t++){let i=new J;i.add(new gc(.5,5,6).rotateZ(-n3/2).scale(1,.5,1),a,1.4,0,0).box(o,3,.5,1.4,-1.6,0,0).box(a,1.4,.12,3.6,-1.9,0,0).box(a,.9,.8,.12,-2.3,.5,0).ball(s,.3,-3.15,0,.35).ball(s,.3,-3.15,0,-.35);let c=i.done(!1),l=-60+t*22,u=9+r()*15,d=-45-r()*35,f=t%3==2?-1:1;c.rotation.y=f<0?n3:0,c.scale.setScalar(.8+r()*.5),e.add(c),n.push(e=>{c.position.set((l+f*e*1.3+700)%140-70,u,d)})}let h=[];for(let e=0;e<1500;e++){let e=r()*2*n3,t=r()*1.6-.6,n=Math.sqrt(Math.max(0,1-t*t));h.push(t3(e)*n*270,t*270,e3(e)*n*270)}let g=new fi,_=new ec({color:`#dfe8ff`,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.85});g.setAttribute(`position`,new W(h,3)),t.push(g,_);let v=new ac(g,_);v.frustumCulled=!1,e.add(v),c3(e,`#fff6ec`,3.8,[-4,5.5,5],[0,1,0],!0),c3(e,`#4a94ff`,2.8,[3,5.5,-5],[0,1.2,0]),c3(e,`#ffb27a`,.9,[-6,5,-5],[0,1.3,0])}var f3=512,p3=new tt,m3=class e extends co{constructor(){let t=e.SkyShader,n=new ld({name:t.name,uniforms:od.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new pc(1,1,1),n),function(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{M(t),n=e}})}(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new rt(f3,f3,{type:f,format:1028,depthBuffer:!1,generateMipmaps:!0,minFilter:c,magFilter:o,wrapS:at,wrapT:at});let r=new fi;r.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute(`uv`,new W([0,2,0,0,2,0],2)),this._noiseMesh=new co(r,new ld({name:h3.name,vertexShader:h3.vertexShader,fragmentShader:h3.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new dp(-1,1,1,-1,0,1),a=this._noiseTarget,s=this._noiseMesh,l=!0;n.uniforms.noiseMap.value=a.texture,n.onBeforeRender=function(e,t,r){l===!0&&(l=!1,function(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),o=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(a),e.render(s,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,o);let u=t.viewport;u!==void 0&&e.state.viewport(u)}(e,r)),e.getCurrentViewport(p3),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*p3.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},h3={name:`SkyNoiseShader`,vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = 32.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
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

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};m3.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new U(.451084,.681483,1)},mieAlbedo:{value:new U(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new U(.3125,1,.04375)},sunPosition:{value:new R},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new R(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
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
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${f3}.0;
		const float NOISE_CELLS = 32.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var g3=[`battle`,`fort`,`workshop`,`market`,`wedding`,`graveyard`],_3=[`hospital`,`police`,`court`,`haunted`],v3={battle:`ಯುದ್ಧಭೂಮಿ`,fort:`ಕೋಟೆ`,workshop:`ಕೆಲಸದ ಶಾಲೆ (ಕಮ್ಮಾರ, ಬಡಗಿ)`,hearth:`ಹಳ್ಳಿ ಅಡುಗೆಮನೆ`,market:`ಸಂತೆ, ಮಾರುಕಟ್ಟೆ`,wedding:`ಮದುವೆ ಮಂಟಪ`,hospital:`ಆಸ್ಪತ್ರೆ`,police:`ಪೊಲೀಸ್ ಠಾಣೆ`,court:`ನ್ಯಾಯಾಲಯ`,haunted:`ಪಾಳು ಮನೆ`,graveyard:`ಸ್ಮಶಾನ`},y3={gulmohar:`ಕೆಂಪು ಹೂವಿನ ಮರ`,neem:`ಬೇವಿನ ಮರ`,peepal:`ಅಶ್ವತ್ಥ ಮರ`,hibiscus:`ದಾಸವಾಳ ಗಿಡ`,bougain:`ಬೋಗನ್‌ವಿಲ್ಲಾ`,flowers:`ಹೂವಿನ ಗಿಡಗಳು`,tulsi:`ತುಳಸಿ ಕಟ್ಟೆ`,bower:`ಬಳ್ಳಿ ಚಪ್ಪರ`,creeper:`ಹೂವಿನ ಬಳ್ಳಿ`,fern:`ಜರಿಗಿಡ`,lawn:`ಹುಲ್ಲು`,reeds:`ಜೊಂಡು`,lotus:`ತಾವರೆ`,tent:`ಸೇನಾ ಡೇರೆ`,cannon:`ಫಿರಂಗಿ`,rack:`ಆಯುಧಗಳ ಸಾಲು`,banner:`ಸೇನಾ ಪತಾಕೆ`,wall:`ಕೋಟೆ ಗೋಡೆ`,stove:`ಮಣ್ಣಿನ ಒಲೆ`,bigpot:`ಹಬ್ಬದ ಅಡುಗೆ ಪಾತ್ರೆ`,grinder:`ರುಬ್ಬುವ ಕಲ್ಲು`,veggies:`ತರಕಾರಿ ಬುಟ್ಟಿಗಳು`,sacks:`ಧಾನ್ಯದ ಚೀಲಗಳು`,anvil:`ಅಡಿಗಲ್ಲು`,forge:`ಕಮ್ಮಾರನ ಕುಲುಮೆ`,logs:`ಸೌದೆ ರಾಶಿ`,bricks:`ಇಟ್ಟಿಗೆ ರಾಶಿ`,carpentry:`ಬಡಗಿ ಮೇಜು`,loom:`ಮಗ್ಗ`,stall:`ಅಂಗಡಿ`,car:`ಕಾರು`,jeep:`ಪೊಲೀಸ್ ಕಾರು`,auto:`ಆಟೋ ರಿಕ್ಷಾ`,bike:`ಬೈಕ್`,mandapa:`ಮದುವೆ ಮಂಟಪ`,havan:`ಹೋಮಕುಂಡ`,bed:`ಆಸ್ಪತ್ರೆ ಹಾಸಿಗೆ`,drip:`ಸಲೈನ್ stand`,desk:`ಕಚೇರಿ ಮೇಜು`,cell:`ಜೈಲು ಕಂಬಿ`,cupboard:`ಬೀರು`,chest:`ನಿಧಿ ಪೆಟ್ಟಿಗೆ`,grave:`ಸಮಾಧಿ`},b3={village:`ಹಳ್ಳಿ`,forest:`ಕಾಡು`,home:`ಮನೆ ಒಳಗೆ`,palace:`ಅರಮನೆ`,river:`ನದಿ ದಡ`,field:`ಹೊಲ`,hill:`ಬೆಟ್ಟ`,city:`ನಗರ`,school:`ಶಾಲೆ`,temple:`ದೇವಸ್ಥಾನ`,beach:`ಸಮುದ್ರ ದಡ`,command:`ಸೇನಾ ನಿಯಂತ್ರಣ ಕೊಠಡಿ`,space:`ಬಾಹ್ಯಾಕಾಶ ವೇದಿಕೆ`,hall:`ಹೊಸ ಮನೆಯ ಹಾಲ್`,kitchen:`ಅಡುಗೆಮನೆ`,...v3},x3={morning:`ಬೆಳಿಗ್ಗೆ`,day:`ಹಗಲು`,evening:`ಸಂಜೆ`,night:`ರಾತ್ರಿ`},S3={none:`ಸ್ಪಷ್ಟ`,rain:`ಮಳೆ`,storm:`ಗುಡುಗು ಮಿಂಚು`,wind:`ಗಾಳಿ, ಎಲೆಗಳು`,fog:`ಮಂಜು`,snow:`ಹಿಮ`},C3={house:`ಹೆಂಚಿನ ಮನೆ`,hut:`ಗುಡಿಸಲು`,tree:`ಮರ`,palm:`ತೆಂಗಿನ ಮರ`,banana:`ಬಾಳೆ ಗಿಡ`,bush:`ಪೊದೆ`,rock:`ಬಂಡೆ`,well:`ಬಾವಿ`,cart:`ಎತ್ತಿನ ಗಾಡಿ`,hay:`ಹುಲ್ಲಿನ ಬಣವೆ`,fence:`ಬೇಲಿ`,cot:`ಮಂಚ`,table:`ಮೇಜು`,chair:`ಕುರ್ಚಿ`,bench:`ಬೆಂಚು`,pots:`ಮಡಕೆಗಳು`,lamp:`ದೀಪ`,fire:`ಬೆಂಕಿ`,pillar:`ಕಂಬ`,throne:`ಸಿಂಹಾಸನ`,temple:`ಗೋಪುರ`,building:`ಕಟ್ಟಡ`,boat:`ದೋಣಿ`,flag:`ಧ್ವಜ`,console:`ನಿಯಂತ್ರಣ ಮೇಜು`,sofa:`ಸೋಫಾ`,teapoy:`ಚಿಕ್ಕ ದುಂಡು ಮೇಜು`,plant:`ಕುಂಡದ ಗಿಡ`,fridge:`ಫ್ರಿಜ್`,laddus:`ಚೆಲ್ಲಿದ ಲಡ್ಡುಗಳು`,plate:`ಲಡ್ಡು ತಟ್ಟೆ`,...y3},w3=[`home`,`palace`,`command`,`space`,`hall`,`kitchen`,`hearth`,..._3],T3=[`command`,`space`],{sin:E3,cos:e6,PI:t6,max:n6,min:r6,abs:i6,floor:a6,sqrt:o6}=Math,s6=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},c6=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},l6=(e,t,n=0,r=n)=>{let i=a6(e),a=a6(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(e,t)=>n?c6((e%n+n)%n,(t%r+r)%r):c6(e,t);return(u(i,a)*(1-c)+u(i+1,a)*c)*(1-l)+(u(i,a+1)*(1-c)+u(i+1,a+1)*c)*l},u6=(e,t,n=4,r=0,i=r)=>{let a=0,o=.5,s=0;for(let c=0;c<n;c++)a+=o*l6(e,t,r,i),s+=o,e*=2,t*=2,r*=2,i*=2,o*=.5;return a/s},d6=(e,t,n)=>e+(t-e)*n,f6=(e,t,n)=>{let r=n6(0,r6(1,(n-e)/(t-e)));return r*r*(3-2*r)},p6=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},m6=(e,t,n)=>[d6(e[0],t[0],n),d6(e[1],t[1],n),d6(e[2],t[2],n)],h6=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],g6=new Map;function _6(e,t,n=512){let r=g6.get(e);if(r)return r;let i=new ImageData(n,n),a=new ImageData(n,n);for(let e=0,r=0;e<n;e++)for(let o=0;o<n;o++,r+=4){let[s,c]=t(o/n,e/n);i.data[r]=s[0],i.data[r+1]=s[1],i.data[r+2]=s[2],i.data[r+3]=255,a.data[r]=a.data[r+1]=a.data[r+2]=c*255,a.data[r+3]=255}let o=(e,t)=>{let r=document.createElement(`canvas`);r.width=r.height=n,r.getContext(`2d`).putImageData(e,0,0);let i=new lc(r);return i.wrapS=i.wrapT=at,i.anisotropy=8,t&&(i.colorSpace=S),i};return r={map:o(i,!0),bump:o(a,!1)},g6.set(e,r),r}var v6={plaster:()=>_6(`plaster`,(e,t)=>{let n=u6(e*6,t*6,5,6),r=u6(e*24+9,t*24,3,24);return[h6(m6([238,232,220],[196,180,155],f6(.55,.8,u6(e*10+3,t*3,4,10))*.55),.82+.2*n+.06*r),.4+.4*n+.25*r]}),mud:()=>_6(`mud`,(e,t)=>{let n=u6(e*5,t*5,5,5),r=l6(e*90,t*24,0);return[h6([176,124,82],.7+.42*n+.08*r),n*.6+r*.3]}),tiles:()=>_6(`tiles`,(e,t)=>{let n=a6(t*10),r=e*12+n%2*0,i=a6(r),a=i6(E3((r-i)*t6)),o=t*10-n;return[h6(m6([166,88,58],[112,66,50],c6(i,n)*.7+.3*u6(e*8,t*8,4,8)),.42+.5*a+.16*o),a*.7+o*.3]}),thatch:()=>_6(`thatch`,(e,t)=>{let n=l6(e*160,t*6,0)*.6+l6(e*60,t*12,0)*.4,r=t*6%1;return[h6([190,158,98],(.42+.65*n)*(.62+.42*r)),n]}),wood:()=>_6(`wood`,(e,t)=>{let n=u6(e*3,t*3,3,3)*.35,r=.5+.5*E3((e+n*.25)*90+n*9),i=l6(e*140,t*7,0);return[h6(m6([112,70,40],[74,44,25],r*.6),.75+.38*i),r*.4+i*.5]}),bark:()=>_6(`bark`,(e,t)=>{let n=u6(e*6,t*3,4,6,3)-.5,r=i6(l6(e*13+n*5,t*3+n*1.5,13,3)-.5)*2,i=i6(l6(e*26+n*6,t*7,26,7)-.5)*2,a=u6(e*60,t*30,3,60,30),o=f6(.02,.42,r)*(.6+.4*f6(0,.4,i)),s=f6(.56,.72,u6(e*5+2,t*5,4,5,5));return[h6(m6(m6([58,42,30],[148,122,92],o),[122,128,82],s*o*.55),.66+.5*a),o*.8+a*.2]},1024),stalk:()=>_6(`stalk`,(e,t)=>{let n=l6(e*40,t*2,40,2),r=f6(.55,.75,u6(e*6,t*3,4,6,3));return[h6(m6([150,172,84],[122,92,56],r*.75),.72+.35*n),.4+n*.4-r*.2]}),palmbark:()=>_6(`palmbark`,(e,t)=>{let n=u6(e*8,t*30,3,8,30),r=t*9+.05*E3(e*t6*4),i=r-a6(r),a=f6(0,.1,i)*(1-f6(.86,1,i)*.55),o=l6(e*90,t*12,90,12);return[h6(m6([92,76,58],[172,154,128],a),.62+.36*n+.14*o),a*.6+n*.3+o*.1]},1024),stone:()=>_6(`stone`,(e,t)=>{let n=a6(t*6),r=e*3+n%2*.5,i=a6(r),a=f6(.01,.05,r6(r6(r-i,1-r+i)*2.4,r6(t*6-n,1-t*6+n))),o=u6(e*12,t*12,5,12),s=c6(i%3,n);return[h6([164,152,134],(.55+.42*o+.12*s)*(.5+.5*a)),a*.6+o*.4]}),brick:()=>_6(`brick`,(e,t)=>{let n=a6(t*16),r=e*6+n%2*.5,i=a6(r),a=f6(.04,.14,r6(r6(r-i,1-r+i)*2.4,r6(t*16-n,1-t*16+n))),o=u6(e*24,t*24,3,24);return[m6([176,166,152],h6([158,74,50],.65+.3*c6(i%6,n)+.25*o),a),a*.7+o*.3]}),floor:()=>_6(`floor`,(e,t)=>{let n=f6(.004,.016,r6(r6(e*4%1,1-e*4%1),r6(t*4%1,1-t*4%1)));return[h6([146,58,42],(.72+.36*u6(e*7,t*7,5,7))*(.6+.4*n)),.4+.6*n]}),marble:()=>_6(`marble`,(e,t)=>{let n=a6(e*3),r=a6(t*3),i=r6(r6(e*3%1,1-e*3%1),r6(t*3%1,1-t*3%1)),a=1-f6(0,.035,i6(u6(e*5,t*5,5,5)-.5));return[m6(m6((n+r)%2?[226,216,196]:[236,230,218],[150,138,122],a*.45),[120,104,84],i<.008?.7:0),.5]}),road:()=>_6(`road`,(e,t)=>{let n=u6(e*40,t*40,3,40),r=u6(e*5,t*5,4,5);return[h6([84,84,86],.62+.4*n+.2*r),n]}),soil:()=>_6(`soil`,(e,t)=>{let n=u6(e*8,t*8,5,8),r=u6(e*50,t*50,2,50),i=l6(e*90+5,t*90,90),a=f6(.78,.86,l6(e*46,t*46,46)),o=f6(.8,.86,i),s=u6(e*150,t*150,2,150);return[h6(m6(m6([255,246,232],[236,232,228],a),[250,236,214],o),.5+.3*n+.2*r+.16*s+.12*a),n*.35+r*.3+s*.12+a*.45+o*.2]},1024),cane:()=>_6(`cane`,(e,t)=>{let n=(a6(e*24)+a6(t*24))%2?e*24%1:t*24%1;return[h6([206,178,124],.55+.5*E3(n*t6)),E3(n*t6)]},256)},y6=new Map;function K(e,t={}){let n=e+JSON.stringify(t),r=y6.get(n);if(r)return r;let i=v6[e]?.();if(r=new dd({color:t.color||`#ffffff`,roughness:t.rough??.88,metalness:t.metal||0,side:t.side??0}),r.name=e,i){let e=1/(t.rep||2);r.map=i.map.clone(),r.bumpMap=i.bump.clone(),r.map.repeat.set(e,e),r.bumpMap.repeat.set(e,e),r.bumpScale=t.bump??2}return y6.set(n,r),r}var q=(e,t=.6,n=0,r=0)=>{let i=`c${e}${t}${n}${r}`,a=y6.get(i);return a||(a=new dd({color:e,roughness:t,metalness:n}),r&&(a.emissive.set(e),a.emissiveIntensity=r),y6.set(i,a)),a},J=class{parts=new Map;m=new B;add(e,t,n=0,r=0,i=0,a=0,o=0,s=0){e.applyMatrix4(this.m.makeRotationFromEuler(new pt(o,a,s,`YXZ`)).setPosition(n,r,i));let c=e.index?e.toNonIndexed():e;for(let e of Object.keys(c.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||c.deleteAttribute(e);return this.parts.set(t,[...this.parts.get(t)||[],c]),this}box(e,t,n,r,i=0,a=0,o=0,s=0,c=0,l=0){let u=new pc(t,n,r),d=u.attributes.uv;for(let e=0;e<24;e++){let i=a6(e/4),[a,o]=i<2?[r,n]:i<4?[t,r]:[t,n];d.setXY(e,d.getX(e)*a,d.getY(e)*o)}return this.add(u,e,i,a,o,s,c,l)}cyl(e,t,n,r,i=0,a=0,o=0,s=18,c=0,l=0){let u=new hc(t,n,r,s),d=u.attributes.uv;for(let e=0;e<d.count;e++)d.setXY(e,d.getX(e)*t6*2*n6(t,n),d.getY(e)*r);return this.add(u,e,i,a,o,0,c,l)}ball(e,t,n=0,r=0,i=0,a=1,o=18){return this.add(new Tu(t,o,a6(o*.7)).scale(1,a,1),e,n,r,i)}lathe(e,t,n=0,r=0,i=0,a=24){return this.add(new Su(t.map(([e,t])=>new L(e,t)),a),e,n,r,i)}sheet(e,t,n,r,i){let a=new fi,o=[t,n,r,i].map(e=>new R(...e)),s=o[0].distanceTo(o[1]),c=(o[0].distanceTo(o[3])+o[1].distanceTo(o[2]))/2,l=(s-o[3].distanceTo(o[2]))/2;return a.setAttribute(`position`,new W([...t,...n,...r,...t,...r,...i],3)),a.setAttribute(`uv`,new W([0,0,s,0,s-l,c,0,0,s-l,c,l,c],2)),a.computeVertexNormals(),this.add(a,e)}done(e=!0){let t=new sn;for(let[n,r]of this.parts){let i=new co(l2(r.map(e=>(e.attributes.uv||e.setAttribute(`uv`,new W(new Float32Array(e.attributes.position.count*2),2)),e))),n);i.castShadow=i.receiveShadow=!0,i.userData.solid=e,t.add(i)}return t}},b6=null;function x6(e){return(b6||=[1,2,3].map(e=>{let t=new xu(1,7);t.deleteAttribute(`uv`),t.deleteAttribute(`normal`);let n=p2(t,1e-4),r=n.attributes.position,i=new R;for(let t=0;t<r.count;t++){i.fromBufferAttribute(r,t);let n=i6(u6(i.x*2.4+e*3+i.y,i.z*2.4+i.y*1.7+e,3)-.5)*2,a=.6+.55*u6(i.x*1.3+e*9+i.z,i.y*1.3+i.z*.8+e*5,4)+.1*n+.06*u6(i.x*7+i.y*3,i.z*7+e,2);i.multiplyScalar(a),i.y=n6(-.3,i.y*.72),r.setXYZ(t,i.x,i.y,i.z)}n.computeVertexNormals();let a=n.toNonIndexed(),o=a.attributes.position,s=a.attributes.normal,c=[];for(let e=0;e<o.count;e+=3){let t=[0,0,0];for(let n=0;n<3;n++)t[0]+=i6(s.getX(e+n)),t[1]+=i6(s.getY(e+n)),t[2]+=i6(s.getZ(e+n));let n=t[1]>=t[0]&&t[1]>=t[2]?1:t[0]>t[2]?0:2;for(let t=0;t<3;t++){let r=o.getX(e+t),i=o.getY(e+t),a=o.getZ(e+t);c.push(...n===1?[r,a]:n===0?[a,i]:[r,i])}}return a.setAttribute(`uv`,new W(c,2)),a}))[e%3]}var S6=()=>K(`soil`,{color:`#b3a898`,rep:1.1,bump:5,rough:.95}),C6=()=>K(`wood`,{rep:1.2,bump:2,rough:.7}),w6=()=>K(`wood`,{color:`#a9866a`,rep:1.2,bump:2,rough:.7}),T6=()=>q(`#d9a53a`,.28,1),E6=()=>q(`#1b1512`,.9);function eb(e,t,n,r=1,i=2,a=0){e.box(w6(),r+.24,.13,.16,t,a+i+.06,n).box(w6(),.12,i,.16,t-r/2-.06,a+i/2,n).box(w6(),.12,i,.16,t+r/2+.06,a+i/2,n);for(let o of[-1,1]){e.box(C6(),r/2-.01,i,.06,t+o*r/4,a+i/2,n);for(let s of[.28,.72])e.box(w6(),r/2-.16,i*.32,.035,t+o*r/4,a+i*s,n+.03);e.ball(T6(),.025,t+o*.06,a+i*.5,n+.05)}}function tb(e,t,n,r,i=.8,a=.9,o=!1){e.box(o?q(`#ffcf7a`,.6,0,1.4):E6(),i,a,.05,t,n,r-.01).box(w6(),i+.16,.08,.14,t,n+a/2+.04,r).box(w6(),i+.24,.08,.2,t,n-a/2-.04,r);for(let o of[-1,1])e.box(w6(),.08,a,.14,t+o*(i/2+.04),n,r);for(let o=1;o<6;o++)e.cyl(C6(),.013,.013,a,t-i/2+i*o/6,n,r+.03,8)}function nb(e={}){let t=new J,n=e.w||6.4,r=e.d||4.6,i=K(`plaster`,{color:e.color||`#f4ead6`,rep:3,bump:2}),a=K(`plaster`,{color:e.band||`#a4512e`,rep:3}),o=K(e.roof||`tiles`,{rep:e.roof?2:2.6,bump:6,side:2});t.box(K(`stone`,{rep:1.6}),n+.5,.42,r+1.7+.4,0,.2,.85).box(i,n,2.7,r,0,1.75,0).box(a,n+.03,.6,r+.03,0,.7,0);for(let e of[-1,0,1])t.box(K(`stone`,{rep:1.6}),1.5,.14*(2+e),.3,0,.07*(2+e),r/2+1.7+.75-(e+1)*.28);eb(t,0,r/2+.02,1.05,2.05,.41),tb(t,-n*.31,1.85,r/2+.03,.85,.95,e.lit),tb(t,n*.31,1.85,r/2+.03,.85,.95,e.lit);for(let r of[-1,1]){let i=new J;tb(i,0,1.85,0,.85,.95,e.lit);for(let[e,a]of i.parts)a.forEach(i=>t.add(i,e,r*(n/2+.03),0,0,r*t6/2))}for(let e=0;e<4;e++){let i=-n/2+.25+e*(n-.5)/3;t.cyl(C6(),.075,.085,2.15,i,1.48,r/2+1.7-.12,14).box(w6(),.34,.1,.2,i,2.52,r/2+1.7-.12).cyl(K(`stone`,{rep:1}),.12,.15,.16,i,.48,r/2+1.7-.12,14)}t.box(w6(),n,.13,.13,0,2.62,r/2+1.7-.12),t.box(a,n-.2,.42,.42,0,.62,r/2+.24-.02);let s=4.85,c=2.98,l=n/2+.55,u=r/2+.55,d=n/2-r*.28;return t.sheet(o,[-l,c,u],[l,c,u],[d,s,0],[-d,s,0]).sheet(o,[l,c,-u],[-l,c,-u],[-d,s,0],[d,s,0]).sheet(o,[l,c,u],[l,c,-u],[d,s,0],[d,s,.001]).sheet(o,[-l,c,-u],[-l,c,u],[-d,s,0],[-d,s,.001]),t.sheet(o,[-l,2.42,r/2+1.7+.45],[l,2.42,r/2+1.7+.45],[l,3.05,r/2+.05],[-l,3.05,r/2+.05]),t.cyl(K(`mud`,{color:`#c98a66`}),.1,.1,d*2+.1,0,s,0,10,0,t6/2),t.box(w6(),l*2,.12,.05,0,2.38,r/2+1.7+.44),t.done()}var rb={house:()=>nb(),tree:()=>y4(`tree1`),palm:()=>y4(`palm1`),banana:()=>y4(`banana1`),bush:()=>y4(`bush1`),hut:()=>{let e=new J,t=K(`mud`,{rep:2.4,bump:3}),n=K(`thatch`,{rep:1.4,bump:8,side:2});e.cyl(t,2,2.08,2.1,0,1.05,0,40).box(K(`mud`,{color:`#d8b08c`}),1.5,2,.5,0,1,1.86),eb(e,0,2.13,.95,1.75);for(let t of[-1,1])e.box(E6(),.45,.45,.12,t*1.3,1.3,1.55,t*.68);let r=[];for(let e=0;e<=14;e++){let t=e/14;r.push([2.95*(1-t)+.05,1.72+2.2*t+.16*E3(t*t6)+e%2*.035])}let i=new Su(r.map(([e,t])=>new L(e,t)),60),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*14,a.getY(e)*3.2);return e.add(i,n),e.cyl(n,.05,.22,.5,0,4.1,0,12),e.done()},rock:()=>{let e=new co(x6(1),S6());e.scale.setScalar(.8),e.position.y=.12,e.castShadow=e.receiveShadow=!0,e.userData.solid=!0;let t=new sn;return t.add(e),t},well:()=>{let e=new J,t=K(`stone`,{rep:1.5,bump:4});e.lathe(t,[[1,0],[1,.8],[1.06,.82],[1.06,.92],[.76,.92],[.76,0]]),e.cyl(q(`#1c2b2e`,.05),.77,.77,.02,0,.3,0,30);for(let t of[-1,1])e.box(C6(),.14,2.2,.14,t*.98,1.1,0);return e.cyl(C6(),.06,.06,2.3,0,2.1,0,12,0,t6/2).cyl(w6(),.17,.17,.1,0,2,0,20,0,t6/2).cyl(q(`#b99b63`,.9),.014,.014,.8,.15,1.55,0,6).lathe(q(`#a9793a`,.35,.9),[[0,0],[.13,.02],[.17,.12],[.1,.22],[.12,.27]],.15,.93,0),e.done()},cart:()=>{let e=new J,t=C6(),n=w6();for(let r of[-1,1]){e.add(new Eu(.62,.055,8,36),n,r*.82,.68,0,t6/2),e.cyl(n,.12,.12,.2,r*.82,.68,0,14,0,t6/2);for(let n=0;n<6;n++)e.box(t,.045,1.2,.05,r*.82,.68,0,0,n*t6/6)}e.cyl(n,.045,.045,1.8,0,.68,0,10,0,t6/2).box(t,1.35,.07,2.3,0,.86,0);for(let r of[-1,1]){e.box(n,.07,.07,4.4,r*.45,.8,.9);for(let n=0;n<6;n++)e.cyl(t,.025,.025,.6,r*.65,1.15,-1.05+n*.42,8);e.box(t,.05,.06,2.3,r*.65,1.45,0)}return e.cyl(n,.05,.05,1.7,0,.87,3.05,10,0,t6/2),e.done()},hay:()=>{let e=new J,t=K(`thatch`,{rep:1.6,bump:9}),n=new Su([[1.25,0],[1.45,.7],[1.38,1.3],[.95,1.95],[.4,2.5],[.02,2.75]].map(([e,t])=>new L(e,t)),40),r=n.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*9,r.getY(e)*3.4);return e.add(n,t),e.done()},fence:()=>{let e=new J,t=s6(4);for(let n=0;n<12;n++)e.cyl(C6(),.028,.035,1.15+t()*.2,-1.5+n*.27,.55,0,7,0,(t()-.5)*.1);for(let t of[.4,.85])e.cyl(w6(),.025,.025,3.2,0,t,.03,7,0,t6/2+.01);return e.done()},cot:()=>{let e=new J,t=w6();for(let n of[-.45,.45])for(let r of[-.95,.95])e.lathe(t,[[.03,0],[.045,.06],[.035,.2],[.05,.4],[.05,.52],[.02,.56]],n,0,r,12);for(let n of[-.45,.45])e.cyl(t,.035,.035,1.9,n,.42,0,10,t6/2);for(let n of[-.95,.95])e.cyl(t,.035,.035,.9,0,.42,n,10,0,t6/2);return e.box(K(`cane`,{rep:.5,bump:3}),.88,.03,1.88,0,.44,0),e.box(q(`#a23b46`,.95),.86,.05,.9,0,.475,.45).ball(q(`#efe6d4`,.95),.24,0,.52,-.68,.35),e.done()},table:()=>{let e=new J;e.box(C6(),1.4,.05,.75,0,.75,0).box(w6(),1.3,.09,.65,0,.69,0);for(let t of[-.62,.62])for(let n of[-.3,.3])e.box(w6(),.06,.7,.06,t,.35,n);return e.done()},chair:()=>{let e=new J;e.box(K(`cane`,{rep:.4}),.42,.04,.42,0,.45,0);for(let t of[-.2,.2])e.box(w6(),.04,.45,.04,t,.225,.2).box(w6(),.04,.95,.04,t,.475,-.2).box(w6(),.05,.03,.44,t*1.05,.66,0).box(w6(),.03,.2,.03,t*1.05,.56,.18);e.box(w6(),.4,.07,.03,0,.92,-.2);for(let t=0;t<4;t++)e.box(C6(),.03,.42,.02,-.12+t*.08,.7,-.2);return e.done()},bench:()=>{let e=new J;e.box(K(`stone`,{rep:1.2}),1.7,.1,.48,0,.45,0);for(let t of[-.6,.6])e.box(K(`stone`,{rep:1.2}),.18,.42,.4,t,.2,0);return e.done()},pots:()=>{let e=new J,t=K(`mud`,{color:`#e0906a`,rep:.7,bump:1,rough:.75}),n=q(`#b98236`,.3,.95),r=(t,n,r,i,a=0)=>e.lathe(t,[[0,0],[.12*n,.01*n],[.22*n,.1*n],[.25*n,.2*n],[.2*n,.32*n],[.1*n,.38*n],[.1*n,.42*n],[.14*n,.45*n]],r,a,i,28);return r(t,1.1,0,0),r(t,.8,0,0,.47),r(n,.75,.48,.1),r(t,.7,-.42,.14),r(n,.45,.22,.4),e.done()},lamp:()=>{let e=new J,t=T6();e.lathe(t,[[0,0],[.16,.01],[.15,.05],[.05,.09],[.03,.2],[.05,.3],[.025,.4],[.03,.75],[.05,.8],[.16,.86],[.17,.89],[.03,.87],[.02,1],[.04,1.05],[0,1.12]]);let n=e.done();for(let e=0;e<5;e++)n.add(ob(.05,e6(e*1.257)*.14,.9,E3(e*1.257)*.14));return n.add(sb(`#ff9d42`,3,6,0,1.1,0)),n},fire:()=>{let e=new J,t=s6(5);for(let n=0;n<9;n++){let r=n*.7;e.cyl(E6(),.045,.055,.8,e6(r)*.16,.16,E3(r)*.16,8,e6(r)*.9,E3(r)*.9+t()*.2)}for(let t=0;t<9;t++)e.add(x6(t).clone().scale(.13,.13,.13),S6(),e6(t*.7)*.52,.03,E3(t*.7)*.52);let n=e.done();for(let e=0;e<7;e++)n.add(ob(.36+t()*.25,(t()-.5)*.3,.12,(t()-.5)*.3));return n.add(sb(`#ff7a2a`,14,14,0,.9,0)),n},pillar:()=>{let e=new J,t=K(`stone`,{color:`#f0dfc0`,rep:1.4,bump:2});e.box(t,.8,.3,.8,0,.15,0).lathe(t,[[.36,.3],[.38,.4],[.27,.5],[.25,1.6],[.29,1.7],[.29,1.8],[.24,1.9],[.23,3.5],[.28,3.6],[.4,3.85],[.42,3.95]],0,0,0,28).box(t,.95,.22,.95,0,4.06,0);for(let t of[.55,1.75,3.62])e.add(new Eu(t>3?.29:.285,.025,8,36),T6(),0,t,0,0,t6/2);return e.done()},console:()=>l3(),throne:()=>{let e=new J,t=T6(),n=q(`#8e1526`,.75);e.box(K(`marble`,{rep:2}),2.4,.16,1.9,0,.08,.1).box(t,1.1,.4,.8,0,.36,0).box(n,.92,.13,.68,0,.61,.04).box(t,1.1,1.3,.12,0,1.2,-.38).box(n,.85,1.05,.05,0,1.2,-.3);for(let n of[-1,1])e.box(t,.13,.12,.78,n*.53,.88,0).cyl(t,.045,.06,.32,n*.53,.72,.32,12).ball(t,.09,n*.53,.98,.36).cyl(t,.055,.055,1.6,n*.55,1.25,-.38,14).ball(t,.1,n*.55,2.1,-.38);return e.lathe(t,[[.5,0],[.42,.14],[.18,.3],[.05,.42],[0,.55]],0,1.84,-.38,24),e.done()},temple:()=>{let e=new J,t=K(`stone`,{color:`#e6d2ac`,rep:1.8,bump:4}),n=[`#d8a24a`,`#b2573c`,`#5f8c86`,`#c9b27a`];e.box(t,7.4,.5,5.4,0,.25,0);for(let n of[-1,1])e.box(t,2.4,3.6,4.2,n*2.25,2.3,0);e.box(t,6.9,.9,4.2,0,4.2,0).box(E6(),2.1,3,.2,0,2,-1.2).box(t,7.3,.25,4.6,0,4.7,0),eb(e,0,1.4,1.6,2.9,.5);let r=4.8,i=6.2,a=3.9;for(let o=0;o<6;o++){let s=1.05-o*.07,c=K(`stone`,{color:n[o%4],rep:1.3,bump:4});e.box(c,i,s,a,0,r+s/2,0).box(t,i+.25,.13,a+.25,0,r+s,0);let l=7-o;for(let n of[-1,1])for(let o=0;o<l;o++){let s=-i/2+i*(o+.5)/l;e.lathe(o%2?t:c,[[.13,0],[.16,.25],[.09,.42],[.12,.52],[.08,.66],[0,.76]],s,r+.08,n*(a/2+.09),10)}r+=s+.1,i*=.84,a*=.84}e.add(new hc(.75,.95,i*.95,22,1,!1,0,t6),t,0,r,0,0,0,t6/2);for(let t=-2;t<=2;t++)e.lathe(T6(),[[0,0],[.12,.03],[.15,.16],[.06,.28],[.08,.34],[0,.55]],t*i*.19,r+.85,0,14);return e.done()},building:()=>ib(9,5,7,`#e8d9c0`,3),boat:()=>{let e=new J,t=new Tu(1,28,14,0,t6*2,t6/2,t6/2),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getZ(e);n.setXYZ(e,n.getX(e)*.62,n.getY(e)*.5+.5+t*t*.32,t*2.2)}t.computeVertexNormals(),e.add(t,K(`wood`,{rep:.4,side:2,bump:3}));for(let t of[-.9,.1,1])e.box(w6(),1.05,.05,.22,0,.42,t);return e.cyl(C6(),.022,.022,2.6,.35,.62,.1,8,t6/2-.12),e.done()},flag:()=>{let e=new J;e.box(K(`stone`,{rep:1}),1.2,.25,1.2,0,.12,0).box(K(`stone`,{rep:1}),.8,.25,.8,0,.36,0).cyl(q(`#d9d9d6`,.35,.7),.035,.05,6,0,3.4,0,12).ball(T6(),.09,0,6.45,0);let t=e.done(),n=new Cu(1.5,1,20,6).translate(.75,0,0),r=document.createElement(`canvas`);r.width=300,r.height=200;let i=r.getContext(`2d`);[`#ff9933`,`#ffffff`,`#138808`].forEach((e,t)=>{i.fillStyle=e,i.fillRect(0,t*66.7,300,67)}),i.strokeStyle=`#000080`,i.lineWidth=3,i.beginPath(),i.arc(150,100,28,0,7),i.stroke(),i.lineWidth=1.2;for(let e=0;e<24;e++)i.beginPath(),i.moveTo(150,100),i.lineTo(150+28*e6(e*t6/12),100+28*E3(e*t6/12)),i.stroke();let a=new lc(r);a.colorSpace=S;let o=new co(n,new dd({map:a,side:2,roughness:.8}));return o.position.set(.04,5.75,0),o.castShadow=!0,o.userData.tick=e=>{let t=n.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n);t.setZ(n,E3(r*4-e*4.5)*.09*r)}t.needsUpdate=!0,n.computeVertexNormals()},t.add(o),t}};function ib(e,t,n,r,i,a=0){let o=new J,s=s6(i),c=K(`plaster`,{color:r,rep:4,bump:1}),l=t*3.1;o.box(c,e,l,n,0,l/2,0).box(K(`plaster`,{color:`#cfc4b2`,rep:3}),e+.3,.7,n+.3,0,l+.2,0);let u=a6(e/2.1),d=q(`#3b4c58`,.12,.3),f=q(`#ffc873`,.5,0,1.1),p=K(`plaster`,{color:`#d9d2c4`,rep:2});for(let r=0;r<t;r++)for(let t=0;t<u;t++){let i=-e/2+e*(t+.5)/u,c=r*3.1+1.6;if(!r)o.box(q([`#2f5d7c`,`#7c3b2f`,`#3f6b45`,`#8a7a3a`][a6(s()*4)],.5,.2),e/u-.35,2.4,.08,i,1.25,n/2+.03).box(q([`#c8382f`,`#e0a52c`,`#2f7f9a`,`#3c8a4c`][a6(s()*4)],.7),e/u-.25,.5,.18,i,2.72,n/2+.1);else{for(let e of[1,-1])o.box(s()<a?f:d,1.15,1.35,.06,i,c,e*n/2).box(p,1.35,.1,.24,i,c-.72,e*(n/2+.07)).box(p,1.35,.1,.34,i,c+.75,e*(n/2+.1)).box(p,.05,1.35,.1,i,c,e*n/2);if(s()<.45){o.box(p,e/u-.2,.12,.95,i,r*3.1+.35,n/2+.45);for(let t=0;t<9;t++)o.cyl(q(`#55504a`,.5,.6),.014,.014,.85,i-(e/u-.3)/2+t*(e/u-.3)/8,r*3.1+.82,n/2+.88,6);o.box(q(`#55504a`,.5,.6),e/u-.2,.05,.05,i,r*3.1+1.26,n/2+.88)}}}return o.cyl(q(`#22272b`,.6),.8,.8,1.3,e*.25,l+1.2,0,20),o.done()}var ab=null;function ob(e,t,n,r){if(!ab){let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`);for(let[e,n,r]of[[30,1,`rgba(255,70,10,.55)`],[21,.8,`rgba(255,150,30,.75)`],[12,.55,`rgba(255,240,180,1)`]])t.filter=`blur(5px)`,t.fillStyle=r,t.beginPath(),t.moveTo(32,122-112*n),t.bezierCurveTo(32+e*.4,122-70*n,32+e,80,32+e*.6,108),t.quadraticCurveTo(32,124,32-e*.6,108),t.bezierCurveTo(32-e,80,32-e*.4,122-70*n,32,122-112*n),t.fill();ab=new lc(e),ab.colorSpace=S}let i=new ua(new Ci({map:ab,blending:2,depthWrite:!1,color:`#ffd9a0`}));i.center.set(.5,.05),i.position.set(t,n,r);let a=t*37+r*91;return i.userData.tick=t=>{let n=.82+.18*E3(t*13+a)+.1*E3(t*23+a*2);i.scale.set(e*.62*(1.1-.15*n),e*1.25*n,1)},i.userData.tick(0),i}function sb(e,t,n,r,i,a){let o=new up(e,t,n,1.8);return o.position.set(r,i,a),o.userData.tick=e=>{o.intensity=t*(.88+.08*E3(e*11)+.06*E3(e*17.3))},o}function cb(e){return(rb[e]||E4[e]||gy[e]||a8[e]||c2[e]||rb.rock)()}var lb={morning:{el:17,az:-52,sun:`#ffdca8`,power:3.9,sky:`#c9d8ea`,ground:`#8a7a5c`,hemi:.5,fog:`#d2cdc0`,expo:.78,turb:5,ray:1.6},day:{el:52,az:-38,sun:`#fff4e0`,power:4.2,sky:`#cfe2fa`,ground:`#8f8568`,hemi:.54,fog:`#b9cfe2`,expo:.62,turb:3,ray:1},evening:{el:9,az:122,sun:`#ff9d55`,power:3.1,sky:`#a8a2c4`,ground:`#7a5a48`,hemi:.8,fog:`#d9a88a`,expo:.98,turb:8,ray:2.6},night:{el:40,az:-40,sun:`#9db8ff`,power:2.3,sky:`#6f88c8`,ground:`#343c54`,hemi:2.1,fog:`#1a2540`,expo:1.45,turb:1,ray:1}},ub=class{r;scene;place;time;weather;group=new sn;height=()=>0;ticks=[];sun=new pp;hemi=new Cf;own=[];flash=0;inside;env=null;constructor(e,t,n,r,i,a=1){this.r=e,this.scene=t,this.place=n,this.time=r,this.weather=i;let o=T3.includes(n)?lb.night:lb[r]||lb.day,s=i===`rain`||i===`storm`||i===`fog`||i===`snow`,c=r===`night`||T3.includes(n);this.inside=w3.includes(n),e4.value=i===`storm`?2.2:i===`wind`?1.9:i===`rain`?.9:.4;let l=o.el*t6/180,u=o.az*t6/180,d=new R(E3(u)*e6(l),E3(l),e6(u)*e6(l));this.sun.color.set(o.sun),this.sun.intensity=o.power*(i===`none`||i===`wind`?1:i===`snow`?.45:.28),this.sun.castShadow=!0;let f=this.sun.shadow;f.mapSize.set(2048,2048),f.radius=4,f.bias=-3e-4,f.normalBias=.05,Object.assign(f.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:90}),this.sun.userData.dir=d,this.hemi.color.set(o.sky),this.hemi.groundColor.set(o.ground),this.hemi.intensity=o.hemi*(s?1.15:1)*(n===`forest`&&!c?1.9:1),e.toneMappingExposure=this.inside?.8:s&&!c?.72:o.expo,this.group.add(this.sun,this.sun.target,this.hemi);let p=new U(s&&!c?i===`snow`?`#cfd6dd`:`#9aa5ab`:o.fog);t.fog=this.inside?null:new hn(p,i===`fog`?.055:s?.02:n===`forest`?.016:.0048),this.sky(d,o,s,c,p),this.inside?this.room(n,c,d):this.land(n,c,a),this.group.traverse(e=>{e.userData.tick&&this.ticks.push(e.userData.tick)}),this.inside||this.fall(i,a),c&&!this.inside&&this.stars(!s),t.add(this.group),this.group.updateMatrixWorld(!0)}sky(e,t,n,r,i){this.lamps(t,n,r,i);let a=new gn,o;if(n||r){let e=new ld({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new U(r?`#070c1c`:`#6d7980`)},b:{value:i},uT:{value:0},cl:{value:n?.55:.12}},vertexShader:`varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w; }`,fragmentShader:`uniform vec3 a, b; uniform float cl, uT; varying vec3 p; float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
      void main(){ vec3 d = normalize(p); float k = smoothstep(-.02, .5, d.y); vec3 c = mix(b, a, k); vec2 q = d.xz / max(.08, d.y + .12) * 1.4 + uT * .02; float f = n(q) * .5 + n(q * 2.1) * .27 + n(q * 4.3) * .15 + n(q * 8.7) * .08; c *= 1. + cl * (f - .5) * 1.7 * smoothstep(0., .15, d.y); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`});o=new co(new Tu(300,32,20),e),this.ticks.push(t=>{e.uniforms.uT.value=t}),this.own.push(e)}else{let n=new m3;n.scale.setScalar(300);let r=n.material.uniforms;r.rayleigh.value=t.ray,r.mieCoefficient.value=.002*t.turb,r.cloudCoverage.value=0,r.cloudDensity.value=0,r.mieDirectionalG.value=.8,r.sunPosition.value.copy(e),o=n,this.group.add(this.clouds(t.sun,e,i))}o.frustumCulled=!1,o.renderOrder=-10,a.add(o);let s=new _h(this.r),c=this.r.toneMappingExposure,l=o.material.uniforms.showSunDisc;l&&(l.value=0),this.env=s.fromScene(a,.02,1,1e3),l&&(l.value=1),s.dispose(),this.r.toneMappingExposure=c,this.scene.environment=this.env.texture,this.scene.environmentIntensity=this.inside?.07:r?.4:n||this.time===`evening`?.5:.28,this.group.add(o),this.ticks.push((e,t)=>{o.position.copy(t.position)})}lamps(e,t,n,r){if(T3.includes(this.place)){let e=this.place===`command`;vv(new U(e?`#c4d4ff`:`#f3f0f0`).multiplyScalar(e?.52:.46),new U(e?`#3f86ff`:`#6fb0ff`).multiplyScalar(.75),new U(`#ffffff`).multiplyScalar(.34)),this.mood={warm:new U(1.03,1,.97),cool:new U(.86,.97,1.2),glow:e?.68:.7};return}let i=this.inside?n?.42:this.time===`evening`?.36:.18:n?.42:t?.22:this.time===`evening`?.72:this.time===`morning`?.2:.12,a=new U(e.sun);vv(new U(n?`#b9c6f0`:this.time===`evening`?`#ffe6d2`:`#fff1de`).multiplyScalar(i),a.clone().lerp(new U(n?`#8fb0ff`:`#ffffff`),.3).multiplyScalar(this.inside?.12:n?.3:t?.15:.32),a.clone().multiplyScalar(this.sun.intensity*(this.inside?.12:n?.08:.26))),this.mood=n?{warm:new U(1.04,1,.94),cool:new U(.9,.98,1.14),glow:.75}:this.time===`evening`?{warm:new U(1.06,1,.9),cool:new U(1,.98,1.05),glow:.5}:this.time===`morning`?{warm:new U(1.05,1.01,.93),cool:new U(.97,1,1.04),glow:.45}:Tv}mood=Tv;get light(){return this.sun.userData.dir}clouds(e,t,n){let r=new ld({transparent:!0,depthWrite:!1,fog:!1,side:1,uniforms:{uT:{value:0},c:{value:new U(e).lerp(new U(`#ffffff`),.45)},hz:{value:n},sun:{value:t},lum:{value:this.time===`evening`?.95:1.5}},vertexShader:`varying vec3 q; void main(){ q = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }`,fragmentShader:`uniform float uT, lum; uniform vec3 c, hz, sun; varying vec3 q; float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); } float F(vec2 p){ return n(p) * .46 + n(p * 2.03 + 3.) * .26 + n(p * 4.1 + 7.) * .15 + n(p * 8.3) * .08 + n(p * 17.) * .05; }
      void main(){ vec3 d = normalize(q); vec2 p = d.xz / (d.y + .22) * 2.1 + vec2(uT * .004 + 4.3, 1.7); float f = F(p), a = smoothstep(.49, .66, f) * smoothstep(.0, .09, d.y); vec2 s = normalize(sun.xz + 1e-3) * .16; float l = clamp(.62 + (f - F(p + s)) * 2.6, 0., 1.), thick = smoothstep(.5, .85, f); vec3 col = mix(c * .56 + hz * .2, c * 1.08, l) * (1. - thick * .16) * lum; col = mix(hz * lum * .9, col, smoothstep(.02, .22, d.y)); gl_FragColor = vec4(col, a * .93);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`});this.own.push(r);let i=new co(new Tu(290,32,20),r);return i.renderOrder=-9,i.frustumCulled=!1,this.ticks.push((e,t)=>{r.uniforms.uT.value=e,i.position.copy(t.position)}),i}stars(e){let t=s6(9),n=[];if(e)for(let e=0;e<900;e++){let e=t()*6.28,r=t()*.95+.04,i=o6(1-r*r);n.push(e6(e)*i*280,r*280,E3(e)*i*280)}let r=new fi;r.setAttribute(`position`,new W(n,3));let i=new ac(r,new ec({color:`#e8eeff`,size:1.7,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85})),a=new co(new mc(8,40),new _a({color:`#fdf6df`,fog:!1})),o=new R(-70,88,-235);i.frustumCulled=!1,e&&this.group.add(i,a),this.ticks.push((e,t)=>{i.position.copy(t.position),a.position.copy(t.position).add(o),a.lookAt(t.position)})}land(e,t,n){let r=this.group,i=s6([...e].reduce((e,t)=>e*31+t.charCodeAt(0),3)),a=(e,t,n=9,r=26)=>f6(n,r,o6(e*e*.55+t*t)),o={village:1.2,forest:2.2,river:1.4,field:.5,hill:5,city:0,school:.5,temple:.8,beach:.6,battle:1.5,fort:.2,workshop:.8,market:.3,wedding:.3,graveyard:1},s=e=>-8.5+E3(e*.09)*1.6,c=this.height=(t,n)=>{let r=(u6(t*.03+7,n*.03+3,4)-.4)*o[e]*2.4*a(t,n)+(u6(t*.35,n*.35,3)-.5)*.12*(e===`city`?0:f6(3,8,i6(n)+i6(t)*.3));e===`river`&&(r-=2.2*f6(0,3.4,s(t)-n)*f6(-22,-17.5,n)),e===`beach`&&(r-=n6(0,-4-n)*.085*(n<-4)),e===`hill`&&(r-=f6(6,40,n*-1)*5);let i=o6(t*t+n*n);return e!==`beach`&&e!==`city`&&(r+=f6(70,150,i)*(e===`hill`?30:13)*u6(t*.012+3,n*.012+9,4)*(n>40?.4:1)),r},l=new Cu(2,2,200,200).rotateX(-t6/2),u=l.attributes.position,d=[],f=[],p={dirt:p6(`#ab8b66`),red:p6(`#a2714e`),grass:p6(`#6f8a3a`),dry:p6(`#a59a56`),wet:p6(`#6b5238`),sand:p6(`#e2cda2`),leaf:p6(`#7a6238`),road:p6(`#7d7a76`),green:p6(`#4f6e33`),rock:p6(`#8d8478`)},m=new U,h=(t,n)=>{let r=u6(t*.22+4,n*.22,4),i=u6(t*.05,n*.05+8,3),a=m6(p.grass,p.dry,f6(.35,.65,r)*.8);if(a=m6(a,p.green,f6(20,60,o6(t*t+n*n))*.7),e===`village`||e===`school`||e===`temple`||e===`workshop`||e===`wedding`){let e=i6(n-1.5+E3(t*.12)*1.2+(r-.5)*2),i=o6(t*t*.35+(n+2)**2);a=m6(a,p.red,1-f6(2.6,4.2,e)),a=m6(a,p.dirt,1-f6(5,8.5,i+(r-.5)*4))}return e===`forest`&&(a=m6(p.leaf,p.green,f6(.4,.7,r)),a=m6(a,p.dirt,(1-f6(1,2.4,i6(t-E3(n*.2)*1.5+(r-.5)*2)))*.7)),e===`battle`&&(a=m6(m6(p.dry,p.dirt,f6(.38,.56,r)),p.green,f6(30,70,o6(t*t+n*n))*.5)),(e===`fort`||e===`market`)&&(a=m6(m6(p.dirt,p.sand,.35+.3*r),p.grass,f6(18,26,o6(t*t+n*n)))),e===`river`&&(a=m6(a,p.wet,(1-f6(.3,2.2,n-s(t)+(r-.5)*2))*f6(-25,-21,n+(r-.5)*3)),a=m6(a,p.dirt,(1-f6(2,3.5,i6(n-2+(r-.5)*3)))*.6)),e===`field`&&(a=m6(a,p.wet,f6(.3,.6,n<-4&&n>-31&&i6(t)<28?.8:0)),a=m6(a,p.dirt,1-f6(2,3.4,i6(n-.5+(r-.5))))),e===`hill`&&(a=m6(a,p.rock,f6(.45,.62,i*.6+r*.45))),e===`beach`&&(a=m6(p.sand,p.wet,f6(-6.5,-9,n)*.5),n>14&&(a=m6(a,p.grass,f6(14,20,n+(r-.5)*6)))),e===`city`&&(a=p.road),a};for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getZ(e),r=e=>Math.sign(e)*(i6(e)*24+i6(e)**4*226),i=r(t),a=r(n);u.setXYZ(e,i,c(i,a),a),d.push(i,a);let o=h(i,a),s=.92+.16*l6(i*1.7,a*1.7);m.setRGB(o[0]/255*s,o[1]/255*s,o[2]/255*s,S),f.push(m.r,m.g,m.b)}l.setAttribute(`uv`,new W(d,2)),l.setAttribute(`color`,new W(f,3)),l.computeVertexNormals();let g=K(`soil`,{rep:2.7,bump:1.1,rough:.97}).clone();g.vertexColors=!0,g.color.setScalar(1.3),(this.weather===`rain`||this.weather===`storm`)&&(g.color.multiplyScalar(.62),g.roughness=.45),this.weather===`snow`&&(g.color.setScalar(1.6),g.vertexColors=!1),g.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      { vec3 far = texture2D(map, vMapUv * .137).rgb, mid = texture2D(map, vMapUv.yx * .43 + .3).rgb; diffuseColor.rgb *= clamp(far / .55, .6, 1.45) * mix(vec3(1.), mid / .58, .55); vec3 near = texture2D(map, vMapUv * 4.3 + .17).rgb / .58; diffuseColor.rgb *= mix(vec3(1.), clamp(near, .45, 1.6), .62 * (1. - smoothstep(6., 24., vViewPosition.z))); }`)},g.customProgramCacheKey=()=>`ground`,this.own.push(l,g);let _=new co(l,g);_.receiveShadow=!0,_.userData.ground=!0,r.add(_);let v=(e,t,n,i=0,a=1,o=0)=>{let s=typeof e==`string`?cb(e):e;return s.position.set(t,c(t,n)+o,n),s.rotation.y=i,s.scale.setScalar(a),r.add(s),s},y={},b=(e,t,n,r=1)=>(y[e]||=[]).push([t,n,r,i()*6.28]),x=(t,n,r,a,o=.25)=>{for(let c=0;c<t;c++){let t=i()*6.28,c=d6(n,r,o6(i())),l=E3(t)*c*1.15,u=e6(t)*c;u>0&&i()>o||u>-n*.8&&i6(l)<9||e===`river`&&u<s(l)+1&&u>-23||e===`field`&&u<-4&&u>-40&&i6(l)<30||b(a[a6(i()*a.length)],l,u,.75+i()*.6)}},C=(e,t,n,a,o)=>{let s=new ss(x6(a6(i()*3)),S6(),e),l=new B;for(let r=0;r<e;r++){let e=0,u=0;do{let r=i()*6.28,a=d6(t,n,i());e=E3(r)*a,u=e6(r)*a}while(u>2&&i6(e)<7);let d=d6(a,o,i()**3);l.compose(new R(e,c(e,u)+d*.05,u),new de().setFromEuler(new pt(i()*.4,i()*6,i()*.4)),new R(d,d*(.7+i()*.5),d)),s.setMatrixAt(r,l)}s.castShadow=s.receiveShadow=!0,s.userData.solid=!0,s.computeBoundingSphere(),r.add(s)},w=[`#f4ead6`,`#cfe0d6`,`#ecd3a8`,`#d9c9e0`];if(e===`village`){v(nb({color:w[0],lit:t}),-8.6,-9.5,.32),v(nb({color:w[1],band:`#4f7a6a`,lit:t,w:7}),7.8,-11,-.28),v(nb({color:w[2],band:`#8a3a2a`,lit:t}),-1,-20,.05),v(`hut`,17,-5,-.9),v(nb({color:w[3],band:`#6a4a7a`,lit:t}),-19,-4,.9),v(`well`,3.1,-5.2),v(`hay`,-14,-2.5,0,.9),v(`cart`,11.8,-3.6,-1.1),v(`pots`,-5.2,-4.8,.4,.9),v(`fence`,-3.6,-8.8,.1),b(`big1`,1.6,-12.6,1.05);for(let[e,t]of[[-13.5,-9],[13,-13.5],[-5,-15],[20,-13],[5,-19]])b(`palm1`,e,t,.9+i()*.3);for(let[e,t]of[[-4.9,-10.8],[-5.6,-11.6],[12.6,-8.8],[13.3,-8]])b(`banana1`,e,t,1+i()*.3);x(70,24,80,[`tree1`,`big1`,`tree2`,`palm1`])}if(g3.includes(e)&&(function(e,t,n,r,i){let a=s6(11);if(e===`battle`){let e=(e,t,n,r,i)=>Array.from({length:e},(o,s)=>[t+(n-t)*(s%9+a()*.6)/9,r+(i-r)*(mb(s/9)+a()*.4)/Math.ceil(e/9),a()]);i.add(d8(e(40,-22,-4.8,-8.5,-17),`#a8391f`,pb/2-.3,n),d8(e(40,5.6,23,-9,-17.5),`#2f4a6b`,-pb/2+.3,n));for(let[e,n,r,i]of[[-6.2,-7.4,`#c8641c`,`#f0c35a`],[-13,-9,`#b8321f`,`#f0c35a`],[-9.5,-14,`#c8641c`,`#f0c35a`],[8,-8,`#274d7a`,`#d9dfe6`],[14,-10,`#274d7a`,`#d9dfe6`],[11,-15,`#1f3a5c`,`#d9dfe6`]])t(Tb(r,i,4.6),e,n,.1);t(`tent`,-17,-22,.5,1.4),t(o8(`#d9cdb4`,`#a8391f`),-10,-25,.25,1.3),t(o8(`#dfe0d6`,`#274d7a`),19,-23,-.5,1.4),t(`cannon`,-3.9,-5.6,1.1,.95),t(`cannon`,5.2,-5.9,-1.2,.95);let o=new J,s=bb(`#bda685`,2.6);n8(o,-18,18,0,7,1.6,s);for(let e of[-19,-6,6,19])t8(o,e,.2,2.4,9,s);t(o.done(),2,-58);let c=new J;for(let e=0;e<9;e++){let t=(a()-.5)*16,r=-2.8-a()*4;if(Math.abs(t)<1.2)continue;let i=n(t,r);e%3?e8(c,.27,t,i+.05,r,-pb/2+.12,0,e%2?`#6e2a22`:`#2f4a5c`):c.cyl(hb(),.014,.014,1.7,t,i+.72,r,7,.35,.3)}i.add(c.done());for(let[e,n,i]of[[-15,-30,16],[4,-38,20],[24,-32,15]])t(u8(0,0,0,i,r?`#4a4650`:`#6b6159`,3.4,8,.4),e,n);if(r)for(let e of[-5.5,6.4])t(`fire`,e,-5,0,.9)}if(e===`fort`){let e=new J,n=bb(`#d2b78d`,2.4),a=hb();n8(e,-17,-2.6,-12,5.6,1.6,n),n8(e,2.6,17,-12,5.6,1.6,n),e.box(n,5.4,2,1.6,0,6.2,-12);for(let t of[-1,1]){t8(e,t*3.9,-11.4,1.5,7.4,n),t8(e,t*17,-12,2.3,7,n),e.box(n,1.6,5.2,24,t*17,2.6,0);for(let r=0;r<14;r++)e.box(n,.36,.7,.8,t*16.4,5.5,-10+r*1.6);e.box(a,2.62,5,.2,t*1.325,2.5,-11.6);for(let n=0;n<5;n++){e.box(_b(),2.62,.12,.05,t*1.325,.6+n*.95,-11.48);for(let r=0;r<4;r++)e.ball(yb(),.06,t*(.3+r*.52),.6+n*.95,-11.43,1,10)}}e.add(new Eu(2.45,.28,8,30,pb),n,0,4.6,-11.2),i.add(e.done());for(let e of[-1,1]){t(Tb(`#c8641c`,`#f0c35a`,3.4),e*3.9,-11.4,0,1,7.4),t(Tb(`#b8321f`,`#f0c35a`,3),e*17,-12,0,1,7);let n=new sn,i=new J;i.cyl(gb(),.03,.045,.7,0,0,0,8,.4),n.add(i.done(),ob(.42,0,.28,.12)),r&&n.add(sb(`#ff8a3a`,16,13,0,.6,.6)),t(n,e*5.8,-10.9,0,1,2.9)}t(`cannon`,-9.5,-7.5,.9),t(`rack`,6.6,-8.6,-.25),t(`rack`,-5.9,-9,.2),t(`sacks`,10.4,-8.3,-.4),t(`tent`,-12.4,-4.4,.9),t(`cart`,12.2,-4,-.7,.9)}if(e===`workshop`){let e=new J,n=K(`tiles`,{rep:2.4,bump:6,side:2}),r=Sb(`#e3c9a4`);e.box(r,10.4,2.9,.25,0,1.45,-6.6).box(r,.25,2.9,3,-5.1,1.45,-5.2).box(r,.25,2.9,3,5.1,1.45,-5.2);for(let t=0;t<5;t++)e.box(hb(),.17,3,.17,-5+t*2.5,1.5,-2.5);e.box(hb(),10.6,.16,.18,0,3.02,-2.5).sheet(n,[-5.7,2.85,-1.7],[5.7,2.85,-1.7],[5.7,4.6,-4.7],[-5.7,4.6,-4.7]).sheet(n,[5.7,2.85,-7.6],[-5.7,2.85,-7.6],[-5.7,4.6,-4.7],[5.7,4.6,-4.7]);for(let t=0;t<9;t++){let n=-1+t*.32;t%3==0?e.box(hb(),.03,.5,.03,n,1.75,-6.42).box(_b(),.16,.06,.06,n,2,-6.42):t%3==1?e.add(new Eu(.1,.014,8,24,5),_b(),n,1.85,-6.42):Eb(e,n,1.95,-6.42,pb)}e.box(hb(),3.1,.06,.05,.3,2.12,-6.44),i.add(e.done()),t(`forge`,-3.3,-5.4,.1),t(`carpentry`,3.2,-4.9,-.15),t(`logs`,7.5,-3.8,.5),t(`bricks`,-7.1,-3.6,.3);let a=new J;a.add(new Eu(.6,.055,8,36),hb(),0,.64,0,0,-.18);for(let e=0;e<6;e++)a.box(hb(),.045,1.16,.04,0,.64,0,0,-.18,e*pb/6);t(a.done(),.95,-5.9),t(`pots`,-5.9,-2,0,.8),t(`hut`,-13,-10,.6),t(`hut`,12.5,-11.5,-.4),t(`cart`,10.5,-5.5,-.9)}if(e===`market`){for(let e=0;e<5;e++)t(c8(e),-7.2+e*3.55,-5.2-e%2*.5,(e-2)*-.07);for(let e=0;e<4;e++)t(c8(e+1),-12.5-e%2*.6,-1.5+e*3.4,pb/2-.1),t(c8(e+2),12.5+e%2*.6,-1.5+e*3.4,-pb/2+.1);t(`veggies`,-3.9,-3,.2),t(`sacks`,4.1,-3.2,-.2),t(`pots`,6.9,-3.2,.4),t(`cart`,-8.2,-2.6,.8,.85);for(let e=0;e<7;e++)t(`house`,-27+e*9,-17-e%2*2.5,0);let e=[`#d8402f`,`#e8b52c`,`#2f8a6b`,`#e0733a`,`#31608e`],n=new J;for(let t=0;t<3;t++)for(let r=0;r<30;r++){let i=r/29,a=-9+18*i,o=4.1-db(i*pb)*.9,s=-4-t*2.4;n.sheet(Cb(e[(r+t)%5]),[a-.13,o,s],[a+.13,o,s],[a+.01,o-.32,s],[a-.01,o-.32,s])}for(let e of[-9,9])for(let t=0;t<3;t++)n.cyl(hb(),.05,.06,4.2,e,2.1,-4-t*2.4,10);i.add(n.done())}}(e,v,c,t,r),function(e,t,n,r){if(e===`wedding`||e===`graveyard`){if(e===`wedding`){t(`mandapa`,0,-4.6,0,1.15),t(`havan`,0,-2.75,0,.8);for(let e of[-1,1]){t(`lamp`,e*3,-3,0,1.7);for(let n=0;n<5;n++)for(let r=0;r<2;r++)t(`chair`,e*(5+r*1),-3.6+n*1.25,-e*xy/2,.95);t(`banana`,e*3.8,-5.6,0,1),t(`stall`,e*10.5,-8,-e*.4)}let e=new J,i=[`#ffd27a`,`#ff8a6a`,`#8ad0ff`,`#a8f08a`],a=[[-7.6,-7],[-2.6,-8.4],[2.6,-8.4],[7.6,-7]];for(let[t,n]of a)e.cyl(Sy(),.05,.06,4.6,t,2.3,n,10);for(let t=0;t<3;t++){let[r,o]=[a[t],a[t+1]];for(let t=0;t<22;t++){let a=t/21;e.ball(q(i[t%4],.5,0,n?3:.7),.05,r[0]+(o[0]-r[0])*a,4.5-yy(a*xy)*.7,r[1]+(o[1]-r[1])*a,1,8)}s2(e,r[0],o[0],4.15,r[1]+(o[1]-r[1])/2,.6,40)}e.box(q(`#a3182c`,.95),2.2,.02,7,0,.012,1);for(let t of[-1,1])e.box(Ty(),.07,.024,7,t*1.04,.014,1);r.add(e.done()),n&&r.add(sb(`#ffc98a`,14,14,0,3.6,-1))}else{for(let e=0;e<16;e++)t(`grave`,-9+e%6*3.4+yy(e*5)*.8,-4.2-Math.floor(e/6)*3.2+by(e*3)*.6,yy(e*7)*.4,.8+e%3*.15);for(let e=0;e<9;e++)t(`fence`,-14+e*3.5,-15);t(`temple`,12,-14,-.4,.45),n&&r.add(sb(`#7fa8ff`,5,12,-3,2.5,-5))}}}(e,v,t,r),e===`workshop`&&(b(`big1`,8.5,-11,1.1),b(`palm1`,-9.5,-9),b(`banana1`,-6.8,-7.4)),e===`battle`&&C(30,9,40,.15,1.3),e===`market`&&(b(`big1`,-15,-11,1.1),b(`palm1`,14,-10.5),b(`palm1`,1.5,-12,1.1)),x(e===`battle`?50:70,e===`battle`?62:27,95,[`tree1`,`big1`,`tree2`,`palm1`])),e===`forest`){for(let e=0;e<26;e++){let e=(i()-.5)*34,t=-6-i()*16;i6(e)<2.2&&t>-14||b([`big1`,`big2`,`tree1`,`tree3`][a6(i()*4)],e,t,.9+i()*.6)}x(170,13,75,[`big1`,`big2`,`tree1`,`tree3`,`big3`],.5);for(let e=0;e<70;e++){let e=(i()-.5)*40,t=-3.5-i()*24;i6(e)<3&&t>-9||b(`bush1`,e,t,.6+i())}C(26,6,30,.2,1.5)}if(e===`river`){b(`big1`,-9,-5,1),b(`tree1`,9.5,-5.5,1.1),b(`palm1`,12,-4.5,1),v(`boat`,5,-8.9,1.2,1.1,.2),x(110,24,80,[`big1`,`tree1`,`tree3`,`palm1`]);for(let e=0;e<30;e++){let e=(i()-.5)*50;b(`bush1`,e,s(e)+1.6+i()*1.4+(i6(e)<6?.4:0),.35+i()*.4)}C(40,7,24,.12,.8)}if(e===`field`){v(`hut`,-13,-13,.6,.9),b(`big1`,11,-11,1),b(`palm1`,-16,-9),b(`palm1`,-9.5,-15.5),x(80,40,90,[`tree1`,`big1`,`palm1`,`tree2`]);let e=[];for(let t=-26;t<26;t+=.42/n)for(let n=-5;n>-30;n-=.8)o6((t+13)**2+(n+13)**2)<4||i6(t-2.5)<.7||e.push([t+(i()-.5)*.2,n+(i()-.5)*.22,.85+i()*.3,i()*6]);r.add(v4(`crop`,e,c,!1,.3))}if(e===`hill`&&(C(110,5,45,.25,3.4),x(60,14,70,[`tree1`,`tree2`,`bush1`,`bush1`]),this.mountains(i),this.ghats(c,t,1)),e===`school`){let e=new J,n=K(`plaster`,{color:`#f3e3b8`,rep:3}),r=K(`plaster`,{color:`#3f6f9a`,rep:3}),i=K(`tiles`,{rep:2.6,bump:6,side:2});e.box(K(`stone`,{rep:1.6}),22,.5,8,0,.22,.8).box(n,21,3.2,5,0,2.05,-.5).box(r,21.03,.9,5.03,0,.9,-.5);for(let n=0;n<4;n++){let r=-7.8+n*5.2;eb(e,r-1.1,2.02,1,2.1,.47),tb(e,r+.9,2,2.03,1.2,1.1,t)}for(let t=0;t<9;t++)e.box(r,.24,2.7,.24,-10.2+t*20.4/8,1.8,4.2);let a=11.2;e.sheet(i,[-11.2,3.05,4.9],[a,3.05,4.9],[a,5.5,-.4],[-11.2,5.5,-.4]).sheet(i,[a,3.35,-3.9],[-11.2,3.35,-3.9],[-11.2,5.5,-.4],[a,5.5,-.4]);for(let t of[-1,1])e.sheet(n,[t*21/2,3.4,-t*3],[t*21/2,3.4,t*2],[t*21/2,5.3,-.4],[t*21/2,5.3,-.401]);e.box(q(`#24405c`,.7),4.6,.8,.1,0,3.4,4.75,0,-.05),v(e.done(),0,-14),v(`flag`,6.8,-5.8),v(`bench`,-7,-5.5,.4),b(`big1`,-12,-6,.9),b(`tree1`,13,-8),b(`tree2`,15.5,-4,.9),x(70,26,80,[`tree1`,`big1`,`palm1`])}if(e===`temple`){v(`temple`,0,-15.5,0,1.15);for(let e of[-1,1])for(let t=0;t<3;t++)v(`pillar`,e*5.4,-6.4-t*3,0,.72);v(`lamp`,-2.4,-6.6,0,1.4),v(`lamp`,2.4,-6.6,0,1.4);let e=new J;e.box(K(`stone`,{rep:2.4,bump:3}),9.6,.06,17,0,.02,-4.4),r.add(e.done()),b(`big1`,-12,-9,1.1),b(`palm1`,11,-9),b(`palm1`,13.4,-12,1.1),x(80,24,80,[`big1`,`tree1`,`palm1`,`tree2`])}if(e===`beach`){for(let[e,t,n]of[[-8,-2.5,1],[-10.6,-1,1.1],[9.5,-2.2,.95],[13,0,1.15],[16,-3,1]])b(`palm1`,e,t,n);v(`boat`,5.2,-5.4,.7,1.25,-.05),C(16,8,22,.15,1),x(40,20,60,[`palm1`,`bush1`],1)}if(e===`city`){v(`auto`,-6.4,-4.3,-t6/2),v(`car`,5.6,-4.3,t6/2),v(`bike`,2.1,-4.5,t6/2+.15);let e=[`#e8d9c0`,`#d9b8a0`,`#bcc9d2`,`#e0cf9a`,`#cfd8c4`,`#d4c2d6`],n=-44;for(let r=0;r<9;r++){let a=8+i()*4;v(ib(a,2+a6(i()*5),8,e[r%6],r+2,t?.6:0),n+a/2,-14-i()*1.5),n+=a+.7}for(let n of[-1,1])for(let r=0;r<3;r++)v(ib(9,3+a6(i()*4),8,e[(r+2)%6],r*7+n+9,t?.6:0),n*27,-2+r*10,-n*t6/2);let a=new J,o=K(`stone`,{color:`#cfcac0`,rep:1.6});a.box(o,120,.16,4,0,.06,-7.6).box(K(`road`,{rep:3,bump:3}),120,.04,8,0,0,-1.2);for(let e=-20;e<20;e++)a.box(q(`#e9e4d2`,.8),1.3,.012,.12,e*2.8,.024,-1.4);a.box(o,120,.1,12,0,0,8.9),r.add(a.done());for(let e=-4;e<5;e++){let n=new J;n.cyl(q(`#4a4d50`,.5,.7),.05,.08,5,0,2.5,0,12).box(q(`#4a4d50`,.5,.7),.06,.06,1.4,0,4.95,.6).box(t?q(`#ffe2a8`,.5,0,3):q(`#dcdcd6`,.4),.2,.08,.5,0,4.92,1.15);let r=v(n.done(),e*8+3,-6.1);t&&i6(e)<2&&r.add(new up(`#ffcf8a`,26,16,1.8).translateY(4.6).translateZ(1.2))}for(let e=-5;e<6;e++)b(`tree1`,e*8-1,-7.8,.6+i()*.15)}this.garden(e,v,c,b,s,t);for(let[e,n]of Object.entries(y))r.add(v4(e,n,c,!0,.22,t?.85:1));e!==`city`&&e!==`beach`&&this.grass(e,c,h,i,n,t),(e===`river`||e===`beach`)&&this.water(e,t,c),e!==`hill`&&e!==`city`&&e!==`beach`&&(this.mountains(i,.62),this.ghats(c,t,e===`forest`?.75:.62))}garden(e,t,n,r,i,a){let o=s6(77),s=this.group,c=(e,t,r,i,c=.5,l=0,u=0,d=0)=>{let f=[];for(let n=0;n<i;n++){let n=d6(e,t,o()),i=r+(o()-.5)*c;f.push([u+n*e6(l)+i*E3(l),d-n*E3(l)+i*e6(l),.7+o()*.5,o()*6])}s.add(v4(`marigold1`,f,n,!0,.15,a?.7:1))},l=(e,n,r,i,a,o,s)=>{let l=a/2+1.7,u=-i/2+.25;t(b4([[[u-.1,.1,l+.12],[u+.1,.9,l-.04],[u-.1,1.6,l-.03],[u,2.45,l+.2],[u+.7,2.62,l+.3],[u+1.6,2.66,l+.25],[u+2.7,2.7,l+.2]],[[u,2.5,l+.25],[u+.5,2.85,l-.4],[u+1.3,2.95,l-.6]]],{seed:s,leaf:.14,thick:75,spread:.17,bloom:o,blooms:.2,hang:.35}),e,n,r),c(-i/2+.3,-1.1,l+.55,16,.4,r,e,n),c(1.1,i/2-.3,l+.55,16,.4,r,e,n)};if(e===`village`&&(l(-8.6,-9.5,.32,6.4,4.6,`#ff5fa8`,3),l(7.8,-11,-.28,7,4.6,`#ffd24a`,8),t(`tulsi`,-4.4,-6.2,.2),r(`bush3`,-12.4,-6.4,1.5),r(`bush2`,4.9,-7.4,1),r(`bush2`,11.4,-6.6,1.1),r(`bush1`,-5.4,-9.9,.8),r(`tree2`,14.6,-10,1.05),t(T4(2.8,1.25,6,`#c9b2ff`),-3.6,-8.72,.1)),e===`forest`){for(let[e,t,n]of[[-4.6,-5.2,1.1],[4.8,-5.6,1],[6.6,-3.4,1.2],[-7.2,-3.2,1.2],[-3.4,-7.4,.9],[3.2,-8.4,1],[8.4,-6.6,1.3],[-9,-6,1.3]])r(`fern1`,e,t,n),r(`fern1`,e+.7,t+.4,n*.8);for(let e=0;e<26;e++)r(`fern1`,(o()-.5)*36,-9-o()*14,.8+o()*.8);for(let[e,n,i,a,o]of[[-5,-7.5,5.4,3.6,1],[5.6,-8,5.6,3.8,2],[-9,-9,5.8,3.4,3],[9.6,-9.5,5.6,3.9,4]])r(`big`+(o>2?2:1),e,n,1.1),t(x4(.52,4.2,2.6,{seed:o,leaf:.17,thick:34,spread:.13,stem:.03,bloom:o%2?`#ffffff`:void 0,blooms:.05}),e,n),t(b4([[[.9,i-1,.6],[.95,i-a*.6,.8],[.8,i-a,.9]],[[-1,i-.8,.8],[-1.1,i-a*.5,1],[-.95,i-a*.85,1]],[[-.95,i-1,.8],[0,i-2.1,1.1],[.95,i-1,.7]]],{seed:o+9,leaf:.15,thick:22,spread:.07,stem:.028}),e,n);r(`bush2`,5.4,-4.4,.9),r(`bush3`,-11,-8,1.3)}if(e===`river`){let e=[];for(let t=0;t<60;t++){let t=(o()-.5)*44;i6(t-5)<3||e.push([t,i(t)+.1-o()*.7,.6+o()*.55,o()*6])}s.add(v4(`reed1`,e,n,!0,.3,a?.6:1));for(let[e,t]of[[-4.6,2.6],[-2.6,3.4],[-7,3.2],[.4,3],[10.5,3]]){let n=cb(`lotus`);n.position.set(e,-.48,i(e)-t),n.rotation.y=e,n.scale.setScalar(1.35),s.add(n)}r(`tree2`,-14,-4,1.1),r(`bush2`,-6.6,-5.6,.9)}if(e===`field`&&(c(-9,9,-4.1,46,.45),r(`tree2`,15,-8,1),t(b4([[[-1.6,0,1.75],[-1.7,1,1.7],[-1.2,1.9,1.5],[-.4,2.4,1.1],[.5,2.5,1.05]]],{seed:5,leaf:.2,thick:55,spread:.2,bloom:`#ffc62e`,blooms:.09}),-13,-13,.6,.9)),e===`school`&&(c(-9.6,-1.2,-8.6,60),c(1.2,9.6,-8.6,60),r(`tree2`,-14.5,-9,1.1),r(`bush3`,10.6,-8.6,1.4),r(`bush2`,-10.6,-8.4,1.1)),e===`temple`){for(let e of[-1,1])c(5.9,7,-7,22,7,0,e<0?-12.9:0),r(`bush2`,e*7.4,-4.6,1),t(x4(.23,2.7,3,{seed:3+e,leaf:.12,thick:38,spread:.08,bloom:`#ffffff`,blooms:.25}),e*5.4,-6.4);r(`tree2`,9.4,-13,1.05)}if(e===`hill`)for(let e=0;e<26;e++){let t=(o()-.5)*30,n=-4-o()*16;i6(t)<2||r(e%4?`fern1`:`bush2`,t,n,.7+o()*.5)}if(e===`city`){let e=[];for(let t=-5;t<6;t++)for(let n=0;n<5;n++)e.push([t*8-1+(o()-.5)*.9,-7.8+(o()-.5)*.9,.6+o()*.3,o()*6]);s.add(v4(`marigold1`,e,n,!0,.15,a?.7:1))}if(e===`market`&&(t(`tulsi`,-8.6,-3.6),r(`bush3`,-11.5,-9.5,1.4)),e===`wedding`)for(let e of[-1,1])c(-3.4,3.4,0,40,.35,t6/2,e*1.55,1.2),r(`bush3`,e*9.4,-5.6,1.4),r(`bush2`,e*7.2,-6.6,1.1);if(e===`graveyard`){t(x4(.5,3.6,2.4,{seed:3,leaf:.15,thick:30,stem:.03}),-7.5,-8),r(`big2`,-7.5,-8,1);for(let e=0;e<10;e++)r(`fern1`,(o()-.5)*20,-4-o()*9,.8+o()*.5)}if(e===`beach`)for(let e=0;e<9;e++)r(`bush1`,-16+e*4.1,2.5-o()*3-(i6(e-4)<2?40:0),.6+o()*.4)}ghats(e,t,n){let r=s6(61),i=[],a=[],o=[],s=this.weather===`snow`,c=e=>new U(e),l=c(s?`#dfe6ea`:`#7d8c42`),u=c(s?`#aebbb4`:`#3c5a24`),d=c(s?`#c9ccd0`:`#93887a`),f=t?.5:1,p=new U,m=(t,r)=>{let i=o6(t*t+r*r),a=Math.atan2(t,-r),o=f6(92,140,i),s=1-i6(u6(t*.021+31,r*.021+17,4)-.5)*2.6;return e(t,r)*(1-o)-.8*(1-o)+o*n*(6+34*n6(0,.35+.65*E3(a*3.1+.8)*e6(a*1.7+.3))*n6(.25,s)+9*u6(t*.06,r*.06,3))};for(let e=0;e<=30;e++)for(let t=0;t<=260;t++){let n=t%260/260*t6*2,r=d6(92,190,e/30),s=E3(n)*r,c=-e6(n)*r,h=m(s,c),g=Math.hypot(m(s+3,c)-h,m(s,c+3)-h)/3,_=u6(s*.05+5,c*.05,3);if(i.push(s,h,c),p.copy(l).lerp(u,f6(.4,.6,_)).lerp(d,f6(.75,1.1,g+(_-.5)*.5)).multiplyScalar(f*(.85+.3*l6(s*.4,c*.4))),a.push(p.r,p.g,p.b),t<260&&e<30){let n=e*261+t;o.push(n,n+260+1,n+1,n+1,n+260+1,n+260+2)}}let h=`#ifdef USE_FOG
 gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * ${this.weather===`fog`||this.weather===`none`||this.weather===`wind`?`1.`:`.8`}, min(${this.weather===`fog`?`1.`:`.84`}, 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth)));
#endif`,g=(e,t)=>(e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vO = position${t?` * 3.4 + instanceMatrix[3].xyz * 1.7`:``};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vO; float h3(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + 1.), f.x), f.y), f.z); }`).replace(`#include <fog_fragment>`,h).replace(`#include <color_fragment>`,`#include <color_fragment>
`+(t?`float q = n3(vO) * .6 + n3(vO * 2.3) * .4; if (abs(dot(normalize(vNormal), normalize(vViewPosition))) < q * 1.05 - .06) discard; diffuseColor.rgb *= .3 + 1.35 * q * q + .25 * q;`:`float q = n3(vO * .35) * .4 + n3(vO * vec3(1.1, .5, 1.1)) * .35 + n3(vO * 2.6) * .25; diffuseColor.rgb *= .45 + 1.1 * q;`))},e.customProgramCacheKey=()=>(t?`fartree`:`farhill`)+this.weather,e),_=new fi;_.setAttribute(`position`,new W(i,3)),_.setAttribute(`color`,new W(a,3)),_.setIndex(o),_.computeVertexNormals();let v=g(new dd({vertexColors:!0,roughness:1,side:2}),!1);this.own.push(_,v),this.group.add(new co(_,v));let y=new B,b=new de,x=new xu(1,1),S=g(new dd({roughness:1}),!0),C=new ss(x,S,2600);this.own.push(x,S);for(let e=0;e<2600;e++){let t=0,n=0,i=0;do{let e=r()*t6*2,i=d6(98,178,r());t=E3(e)*i,n=-e6(e)*i}while(u6(t*.05+5,n*.05,3)<.45&&++i<6);let a=d6(1.1,2.7,r());y.compose(new R(t,m(t,n)+a*.4,n),b,new R(a,a*d6(.75,1.15,r()),a)),C.setMatrixAt(e,y),C.setColorAt(e,p.copy(u).lerp(l,r()*.55).multiplyScalar(f*d6(.75,1.15,r())))}this.group.add(C);let w=S6().clone();w.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,h)},w.customProgramCacheKey=()=>`dome`+this.weather,this.own.push(w);let T=new ss(x6(1),w,16);for(let e=0;e<16;e++){let t=e*2.39996+.5,i=d6(98,128,r()),a=E3(t)*i,o=-e6(t)*i,s=d6(5,13,r())*(.5+n*.6);y.compose(new R(a,m(a,o)-s*.2,o),b.setFromEuler(new pt(r()*.3,r()*6,r()*.3)),new R(s*1.15,s*d6(.8,1.25,r()),s)),T.setMatrixAt(e,y)}T.computeBoundingSphere(),C.computeBoundingSphere(),this.group.add(T)}mountains(e,t=1){for(let e=1;e<3;e++){let n=150+e*40,r=[],i=[],a=(26+e*17)*t;for(let t=0;t<=160;t++){let o=d6(-t6*.95,t6*.95,t/160),s=E3(o)*n,c=-e6(o)*n,l=a*(.25+.95*u6(t*.075+e*40,e*7,5))*(.7+.3*e6(o));r.push(s,-4,c,s,l,c),t&&i.push(t*2-2,t*2,t*2-1,t*2-1,t*2,t*2+1)}let o=new fi;o.setAttribute(`position`,new W(r,3)),o.setIndex(i),o.computeVertexNormals();let s=this.scene.fog?.color||new U(`#99aabb`),c=new ld({side:2,fog:!1,uniforms:{a:{value:new U(this.time===`night`?`#0f1a26`:`#4d6b3f`)},b:{value:new U(this.time===`night`?`#182436`:`#8f9a62`)},f:{value:s},k:{value:.4+e*.2},H:{value:a},sun:{value:this.sun.color.clone().multiplyScalar(this.time===`night`?.5:1)}},vertexShader:`varying vec3 w; varying float y; void main(){ w = position; y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 a, b, f, sun; uniform float k, H; varying vec3 w; varying float y; float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); } float F(vec2 p){ return n(p) * .5 + n(p * 2.1) * .27 + n(p * 4.3) * .15 + n(p * 9.) * .08; }
      void main(){ vec2 p = vec2(atan(w.x, -w.z) * 26., y * .16); vec2 q = p + vec2(y * .05, 0.); float e = F(q), g = F(q + vec2(.35, .25)), r = clamp(.5 + (e - g) * 3.2, 0., 1.), t = n(p * vec2(9., 7.)) * .5 + n(p * vec2(23., 17.)) * .5; vec3 c = mix(a, b, smoothstep(.42, .7, F(p * .8 + 9.))) * (.45 + .75 * r) * (.75 + .5 * t) * sun; c = mix(c, f, clamp(k + .34 * (1. - smoothstep(0., H * .8, y)), 0., .96)); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`});this.own.push(o,c),this.group.add(new co(o,c))}}grass(e,t,n,r,i,a){let o=[],s=[],c=[],l=a?.62:1,u=a6((e===`forest`?16e3:e===`hill`?12e3:26e3)*i),d=(n,r)=>t(n,r)>(e===`river`?-.35:-.6)&&!(e===`wedding`&&i6(n)<1.5&&r>-9&&r<4.8)&&!(e===`temple`&&i6(n)<4.9&&r>-13&&r<4.2);for(let t=0;t<u*2&&o.length<u;t++){let t=r()*6.28,a=2+30*r()**.62,l=E3(t)*a,u=e6(t)*a*.95-3,f=n(l,u),p=f[1]>=f[0]*.98;if(!p&&r()>.012||!d(l,u))continue;let m=(.38+r()*.62)*(f[1]<f[0]*1.08?.7:1);a<(i<.7?7.5:11)&&s.length<7e3*i?(s.push([l,u,m*1.05,r()*6]),p&&r()<.5&&s.push([l+(r()-.5)*.3,u+(r()-.5)*.3,m,r()*6])):o.push([l,u,m,r()*6]),p&&a<20&&l6(l*.5+40,u*.5)>.58&&r()<.09&&e!==`battle`&&e!==`graveyard`&&c.push([l,u,.8+r()*.6,r()*6])}this.group.add(v4(`grass`,o,t,!1,.3,l),v4(`blade1`,s,t,!1,.3,l)),c.length&&this.group.add(v4(`wild1`,c,t,!1,.2,l));let f=new xu(1,1),p=a6(260*i),m=new ss(f,q(`#8f8272`,.95),p),h=new B,g=new U;this.own.push(f);for(let e=0;e<p;e++){let n=r()*6.28,i=1.2+11*o6(r()),a=E3(n)*i,o=e6(n)*i-2,s=d(a,o)?.012+.04*r()**3:0;h.compose(new R(a,t(a,o)+s*.2,o),new de().setFromEuler(new pt(r()*6,r()*6,0)),new R(s*(1+r()),s*.7,s)),m.setMatrixAt(e,h),m.setColorAt(e,g.setScalar(.7+r()*.7))}m.castShadow=m.receiveShadow=!0,m.computeBoundingSphere(),this.group.add(m)}water(e,t,n){let r=e===`beach`,i=this.scene.fog.color,a={uT:{value:0},deep:{value:new U(t?`#0a1626`:r?`#1f6a7a`:`#3c5a4a`)},sky:{value:i.clone().lerp(new U(t?`#1a2a4a`:`#8fb8d8`),.45)},sun:{value:this.sun.color.clone().multiplyScalar(this.sun.intensity*.6)},dir:{value:this.sun.userData.dir},fd:{value:this.scene.fog.density},fc:{value:i}},o=new Cu(320,r?200:26,160,r?100:26).rotateX(-t6/2).translate(0,r?-.55:-.5,r?-106:-14),s=o.attributes.position,c=new Float32Array(s.count);for(let e=0;e<s.count;e++)c[e]=s.getY(e)-n(s.getX(e),s.getZ(e));o.setAttribute(`deepth`,new Cr(c,1));let l=new ld({transparent:!0,uniforms:a,vertexShader:`attribute float deepth; varying float D; varying vec3 w; uniform float uT; void main(){ D = deepth; vec3 q = position; ${r?`q.y += (sin(q.z * .55 + uT * 1.1) * .11 + sin(q.x * .23 + q.z * .31 + uT * .8) * .09) * smoothstep(-6., -20., q.z) + sin(uT * .8) * .05;`:``} w = q; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }`,fragmentShader:`uniform float uT, fd; uniform vec3 deep, sky, sun, dir, fc; varying float D; varying vec3 w; float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
      float W(vec2 p){ return n(p * 1.3 + vec2(uT * .5, uT * .2)) * .5 + n(p * 3.1 - vec2(uT * .4, uT * .7)) * .3 + n(p * 7.3 + uT * .9) * .16; }
      void main(){ vec3 V = normalize(cameraPosition - w); float ds = length(cameraPosition - w), k = 1. / (1. + ds * .06); vec2 p = w.xz * ${r?`.7`:`.9`}; float a = W(p); vec3 N = normalize(vec3((a - W(p + vec2(.06, 0.))) * 5. * k, 1., (a - W(p + vec2(0., .06))) * 5. * k)); float F = .03 + .97 * pow(1. - max(0., dot(N, V)), 4.); vec3 c = mix(deep * (.8 + .5 * a), sky, min(.92, F)); c += sun * pow(max(0., dot(reflect(-dir, N), V)), 220.) * 1.3; float foam = smoothstep(.34, .0, D + (n(p * 4. + uT * .3) - .5) * .28 + sin(uT * .8 + w.x * .2) * .05) * .75; c = mix(c, vec3(.92) * (sky * .5 + .5), foam * ${r?`1.`:`.35`}); float al = smoothstep(-.02, .25, D) * .9 + foam * .1; c = mix(fc, c, exp(-fd * fd * ds * ds)); gl_FragColor = vec4(c, clamp(al, 0., 1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`});this.own.push(o,l);let u=new co(o,l);u.renderOrder=2,u.frustumCulled=!1,this.group.add(u),this.ticks.push(e=>{a.uT.value=e})}room(e,t,n){if(T3.includes(e)){let t=[];(e===`command`?u3:d3)({group:this.group,own:this.own,ticks:t}),this.ticks.push(...t),this.sun.intensity=0,this.sun.castShadow=!1,this.hemi.color.set(`#6f8fd0`),this.hemi.groundColor.set(`#20283a`),this.hemi.intensity=.55,n.set(-.5,.6,.62).normalize(),this.scene.environmentIntensity=.5;return}if(e===`hearth`){this.group.add(function(e,t){let n=new J,r=new J,i=new sn,a=Sb(`#ecd6b4`),o=Sb(`#a9573c`),s=(e,t,n,r=0,a=1,o=0)=>{let s=cb(e);s.position.set(t,o,n),s.rotation.y=r,s.scale.setScalar(a),i.add(s)};n.box(Sb(`#a8705a`),14.4,.2,20.6,0,-.1,6.9).box(a,5.35,3,.25,(1.15-4.2)/2,1.5,e).box(a,4.2-2.25,3,.25,3.225,1.5,e).box(a,1.1,1.2,.25,1.7,.6,e).box(a,1.1,.8999999999999999,.25,1.7,2.55,e).box(o,8.4,.7,.03,0,.35,-3.27);for(let t=0;t<6;t++)n.cyl(gb(),.018,.018,.9000000000000001,1.15+1.1*(t+.5)/6,1.65,e,8);for(let t of[1.2,2.1])n.box(gb(),1.3,.08,.34,1.7,t,e);for(let e of[-1,1])n.box(a,.25,3,9.6,e*8.4/2,1.5,1.4).box(o,.28,.7,9.6,e*8.4/2,.35,1.4);let c=q(`#f1e8d8`,.95);for(let e=0;e<26;e++){let t=-4+e*.32;t>.95&&t<2.45||n.add(new mc(.03,10),c,t,.82,-3.266).add(new gc(.05,.1,3).scale(1,1,.05),c,t+.16,.82,-3.266)}n.box(Sb(`#c08a68`),2.7,.42,.9,-1.6,.21,-2.78),s(`stove`,-2.3,-2.78,pb,1.1,.42),s(`stove`,-1.05,-2.78,pb,1.1,.42),n.box(q(`#8a6a52`,1),1.9,1.2,.02,-1.6,1.5,-3.265),n.box(gb(),2.6,.05,.32,-1.6,2.2,-3.1).box(gb(),1.4,.05,.3,3.35,1.55,-3.11);let l=(e,t,r,i)=>n.lathe(e,[[0,0],[.07*i,0],[.12*i,.07*i],[.12*i,.13*i],[.07*i,.2*i],[.095*i,.24*i]],t,r,-3.1,20);for(let e=0;e<9;e++)l(e%3==0?q(`#c9c9c6`,.3,.9):e%3==1?yb():xb(`#d98058`),-2.75+e*.29,2.225,.8+e%2*.35);for(let e=0;e<5;e++)l(e%2?yb():xb(`#d98058`),2.8+e*.27,1.575,.9);for(let e=0;e<5;e++){let t=.15+e*.13;n.cyl(vb(),.007,.007,.36,t,1.72,-3.24,8).ball(vb(),.045,t,1.52,-3.23,.6,14)}n.box(gb(),.8,.05,.04,.4,1.9,-3.25),s(`pots`,3.2,-2.55,-.3,.95),s(`grinder`,.55,-2.6799999999999997),s(`veggies`,1.75,-2.75,0,.8),s(`sacks`,-3.55,-1,1.3,.85),s(`logs`,3.5,-.6999999999999997,.05,.62);for(let e=0;e<13;e++)r.cyl(gb(),.05,.05,8.4,0,2.94,-2.9+e*.75,10,0,pb/2);for(let e=0;e<2;e++)for(let t=0;t<9;t++)n.ball(q(e?`#e8dcc6`:`#a8432f`,.6),.04,1-e*3.6+.045*db(t*2.2),2.75-t*.055,-2.4+.045*fb(t*2.2),1,10);r.box(K(`thatch`,{rep:1.4,bump:5}),8.4,.14,9.6,0,3.07,1.4);let u=r.done(!1);return u.traverse(e=>{e.castShadow=!1}),i.add(u,n.done()),t&&s(`lamp`,.95,-2.05,0,.8),i}(-3.4,t)),this.indoor(-3.4,!1,t,n);return}if(_3.includes(e)){this.group.add(function(e,t,n){let[r,i,a]={hospital:[`#dfeae6`,`#8fbdb4`,`#d9dedb`],police:[`#e4d9b8`,`#8a6a48`,`#a3968a`],court:[`#e9dcc0`,`#6b3f26`,`#b9a58a`],haunted:[`#8d8a7c`,`#5b5348`,`#6a5a4a`]}[e],o=e===`haunted`,s=new J,c=new J,l=new sn,u=o?K(`plaster`,{color:r,rep:2,bump:5}):q(r,.9),d=o?K(`plaster`,{color:i,rep:2,bump:5}):q(i,.7),f=(e,t,n,r=0,i=1,a=0)=>{let o=cb(e);o.position.set(t,a,n),o.rotation.y=r,o.scale.setScalar(i),l.add(o)},p=(e,t,n,r,i,a,o)=>{let s=function(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=1024,a.height=Math.round(1024*n/t);let o=a.getContext(`2d`);o.fillStyle=r,o.fillRect(0,0,a.width,a.height),o.strokeStyle=i,o.lineWidth=10,o.strokeRect(14,14,a.width-28,a.height-28),o.fillStyle=i,o.textAlign=`center`,o.textBaseline=`middle`;let s=a.height*.52;do o.font=`700 ${s}px "Noto Sans Kannada", sans-serif`,s-=4;while(o.measureText(e).width>a.width*.88&&s>12);o.fillText(e,a.width/2,a.height*.53);let c=new lc(a);return c.colorSpace=S,c.anisotropy=8,new co(new pc(t,n,.04),new dd({map:c,roughness:.7}))}(e,t,n,a,o);s.position.set(r,i,-3.24),l.add(s)},m=e===`court`?99:e===`police`?-2.7:1.9,h=1.05,g=m-.7,_=m+.7;if(s.box(o?K(`wood`,{rep:1.2,bump:3,color:`#8d8076`}):e===`court`?K(`marble`,{rep:3,rough:.3,bump:0}):q(a,.35),14.4,.2,20.6,0,-.1,6.9),!o&&e!==`court`){let e=q(`#9aa09c`,.6);for(let t=-10;t<=10;t++)s.box(e,.007,.004,20.6,t*.6,.001,6.9);for(let t=0;t<32;t++)s.box(e,14.4,.004,.007,0,.001,-3.1+t*.6)}if(m>9)s.box(u,8.4,3.1,.25,0,1.55,t);else{s.box(u,g+4.2,3.1,.25,(g-4.2)/2,1.55,t).box(u,4.2-_,3.1,.25,(_+4.2)/2,1.55,t).box(u,1.4,h,.25,m,h/2,t).box(u,1.4,.8000000000000003,.25,m,2.7,t);let e=o?Cy():t2();for(let n of[g,m,_])s.box(e,.06,1.2499999999999998,.14,n,1.6749999999999998,t);for(let n of[h,1.6749999999999998,2.3])s.box(e,1.5,.06,.18,m,n,t,0,0,o&&n>h&&n<2.3?.12:0)}s.box(d,8.4,1,.03,0,.5,-3.27);for(let e of[-1,1])s.box(u,.25,3.1,9.6,e*8.4/2,1.55,1.4).box(d,.28,1,9.6,e*8.4/2,.5,1.4);if(c.box(o?K(`wood`,{rep:1,bump:3,color:`#75685e`}):q(`#f0efe9`,.95),8.4,.15,9.6,0,3.17,1.4),o)for(let e=0;e<6;e++)c.box(Cy(),8.4,.2,.16,0,3,-2.7+e*1.7,0,0,e===2?.05:0);else for(let e of[-1.9,1.9])c.box(q(`#ffffff`,.5,0,1.4),1.3,.04,.12,e,3.0700000000000003,-1.1999999999999997);if(e===`hospital`){for(let e of[-3.1,-.65])f(`bed`,e,-2.0999999999999996),f(`drip`,e+.62,-2.8499999999999996);let e=r2(`#9fd0c8`);for(let t=0;t<24;t++)s.cyl(e,.04,.045,1.9,-1.85+t%2*.04,1.25,-3.05+t*.085,8);s.cyl(wy(),.012,.012,2.2,-1.83,2.22,-2.0999999999999996,8,xy/2),s.box(wy(),.42,.75,.4,.45,.38,-2.9499999999999997).box(t2(),.44,.03,.42,.45,.77,-2.9499999999999997);for(let e=0;e<4;e++)s.cyl(q([`#c9652f`,`#3f7fae`,`#e9ecec`,`#6b3f7a`][e],.3),.03,.03,.12,.33+e*.08,.84,-2.98,14);n2(s,Ey(),.5,.36,.08,-3.75,1.55,-3.17,.02);let t=q(`#39e07a`,.5,0,2),n=[[-3.96,0],[-3.84,0],[-3.81,.025],[-3.78,0],[-3.765,-.02],[-3.745,.105],[-3.72,-.06],[-3.705,0],[-3.66,.035],[-3.62,0],[-3.54,0]];for(let e=0;e<n.length-1;e++){let[r,i]=[n[e],n[e+1]],a=i[0]-r[0],o=i[1]-r[1];s.box(t,Math.hypot(a,o)+.006,.008,.004,(r[0]+i[0])/2,1.55+(r[1]+i[1])/2,-3.1270000000000002,0,0,Math.atan2(o,a))}f(`cupboard`,3.55,-2.8499999999999996,0,.98),p(`ಆಸ್ಪತ್ರೆ`,1.5,.42,.2,2.45,`#f7faf9`,`#127a68`);let r=q(`#cf2a2a`,.6);s.box(r,.36,.11,.03,2.95,1.75,-3.25).box(r,.11,.36,.032,2.95,1.75,-3.25)}else if(e===`police`){f(`desk`,.4,-2.3),f(`chair`,.4,-2.9),f(`cell`,2.9,-1.9),s.box(u,.2,3.1,1.5,1.62,1.55,-2.65).box(Ey(),2.5,2.5,.02,2.95,1.25,-3.25),f(`cupboard`,-3.65,-2.8499999999999996),f(`bench`,-3.5,-.19999999999999973,xy/2,.85),p(`ಪೊಲೀಸ್ ಠಾಣೆ`,2.1,.45,.3,2.5,`#17305f`,`#f3d27a`),s.box(q(`#c9b48a`,.95),.95,.65,.03,-1.3,1.65,-3.25);for(let e=0;e<6;e++)s.box(q(e%3?`#f4f1e6`:`#e6d58a`,.9),.22,.24,.012,-1.62+e%3*.31,1.8-Math.floor(e/3)*.3,-3.225,0,0,.05*yy(e*3));s.cyl(q(`#b09a68`,.8),.16,.16,.05,-.3,2,-3.17,24,xy/2)}else if(e===`court`){s.box(Sy(),4.6,.32,1.7,0,.16,-2.45).box(Sy(),3.4,1.05,.12,0,.84,-1.9).box(Sy(),3.6,.07,.7,0,1.39,-2.0999999999999996);for(let e=0;e<5;e++)s.box(Cy(),.52,.74,.03,-1.36+e*.68,.84,-1.8299999999999998);n2(s,q(`#7a1f24`,.8),.8,1.2,.14,0,1.55,-2.8,.06),s.box(Sy(),.95,1.55,.1,0,1.4,-2.9),s.cyl(Sy(),.035,.035,.12,.75,1.5,-2.05,14,0,xy/2).cyl(Cy(),.01,.01,.22,.75,1.5,-1.93,8,xy/2).cyl(Sy(),.07,.07,.03,.75,1.435,-2.05,20);for(let e=0;e<5;e++)s.box(q(e%2?`#6d2430`:`#2f4a5c`,.8),.3,.05,.22,-.9,1.45+e*.052,-2.0999999999999996,.1*yy(e*2));for(let e of[-1,1]){let t=e*3.1;s.box(Sy(),1.15,.14,1.15,t,.07,-1).box(Sy(),1.15,.07,.07,t,1.05,-1+.55);for(let e of[-1,1])s.box(Sy(),.07,.07,1.15,t+e*.55,1.05,-1).box(Sy(),.08,1,.08,t+e*.55,.57,-1+.55);for(let e=0;e<7;e++)s.cyl(Cy(),.018,.018,.9,t-.42+e*.14,.58,-1+.55,8);for(let t=0;t<6;t++)s.box(Sy(),.62,1.9,.05,e*.95+e*t*.62,1.95,-3.25)}s.box(Sy(),1.3,1.9,.05,0,1.95,-3.255),p(`ನ್ಯಾಯಾಲಯ`,1.9,.42,0,2.72,`#4a2614`,`#f0cf7a`);let e=Ty();s.cyl(e,.012,.018,.5,-1.35,1.66,-2.05,10).box(e,.46,.014,.014,-1.35,1.88,-2.05).cyl(e,.09,.11,.03,-1.35,1.44,-2.05,20);for(let t of[-1,1]){s.lathe(e,[[0,0],[.06,.01],[.085,.035]],-1.35+t*.22,1.68,-2.05,20);for(let n of[-1,1])s.cyl(e,.003,.003,.2,-1.35+t*.22+n*.035,1.78,-2.05,5,0,n*.36)}}else{let e=q(`#c9c8c0`,1);e.transparent=!0,e.opacity=.35,e.side=2;for(let[t,n,r]of[[-4.2+.14,-3.25,1],[4.2-.14,-3.25,-1]])for(let i=1;i<7;i++)for(let a=0;a<6;a++){let o=a*xy/10,c=(a+1)*xy/10,l=i*.17,u=[t+r*yy(o)*l,3.0500000000000003-by(o)*l,n+.3*(1-yy(o))],d=[t+r*yy(c)*l,3.0500000000000003-by(c)*l,n+.3*(1-yy(c))],f=a<5?d:u;s.sheet(e,u,f,[f[0],f[1]-.006,f[2]],[u[0],u[1]-.006,u[2]])}f(`cot`,-2.7,-1.9,.12,1),f(`chair`,.7,-2.2,.8,1),f(`table`,-.2,-2.7,.1,.8),s.box(Cy(),1.05,2.15,.08,3.35,1.07,-3.25,.06).ball(Ty(),.04,2.98,1.05,-3.17),s.box(Ty(),.95,1.2,.05,-.2,1.85,-3.25,0,0,.09).box(q(`#28221e`,.7),.8,1.05,.06,-.2,1.85,-3.248,0,0,.09),s.ball(q(`#7a6a58`,.9),.15,-.21,1.98,-3.22,1.25,20).box(q(`#4a2430`,.9),.5,.42,.02,-.18,1.6,-3.22,0,0,.09);for(let e=0;e<9;e++)s.box(Sy(),.14,.025,1.1+e%3*.3,1.6+yy(e*2.3)*1.1,.02+e%3*.02,-1.1999999999999997+by(e*1.7)*.7,e*1.3);let t=r2(`#5d2a30`);for(let e of[-1,1])for(let n=0;n<6;n++)s.cyl(t,.04,.055,1.5+n%3*.25,m+e*(.75+n*.06),1.9-n%3*.1,-3.19+n%2*.03,8);for(let e=0;e<3;e++)s.cyl(q(`#efe6d0`,.6),.025,.03,.12+e*.05,-.45+e*.13,.76+e*.02,-2.65,12);for(let e=0;e<3;e++)l.add(ob(.07,-.45+e*.13,.83+e*.045,-2.65));if(l.add(sb(`#ff9a45`,n?3.4:1.4,6,-.3,1.2,-2.3)),n){let e=new pp(`#8fb2ff`,1.5);e.position.set(3.5,4,5),e.target.position.set(0,.8,-1.5),l.add(e,e.target)}}let v=c.done(!1);return v.traverse(e=>{e.castShadow=!1}),l.add(v,s.done()),l}(e,-3.4,t)),this.indoor(-3.4,!1,t,n);return}if(my.includes(e)){this.group.add(function(e,t,n){let r=new J,i=new J,a=new sn,o=e===`hall`,s=q(o?`#ecd9c0`:`#eee3cf`,.92),c=(e,t,n,r=0,i=1,o=0)=>{let s=cb(e);s.position.set(t,o,n),s.rotation.y=r,s.scale.setScalar(i),a.add(s)};r.box(q(o?`#dcc3a0`:`#e3d9c8`,.3),14.4,.2,20.6,0,-.1,6.9);let l=q(o?`#b99b74`:`#bfb39f`,.6);for(let e=-8;e<=8;e++)r.box(l,.008,.004,20.6,e*.8,.001,6.9);for(let e=0;e<25;e++)r.box(l,14.4,.004,.008,0,.001,-3.1+e*.8);let[u,d,f,p]=o?[.9,2.6,.35,2.4]:[-.2,1.5,1.25,2.2],m=u-d/2,h=u+d/2;r.box(s,m+4.2,3,.25,(m-4.2)/2,1.5,t).box(s,4.2-h,3,.25,(h+4.2)/2,1.5,t).box(s,d,f,.25,u,f/2,t).box(s,d,3-p,.25,u,(3+p)/2,t);for(let e of[m,u,h])r.box(dy(),.06,p-f,.14,e,(f+p)/2,t);for(let e of[f,p])r.box(dy(),d+.06,.06,.16,u,e,t);for(let e of[-1,1])r.box(s,.25,3,9.6,e*8.4/2,1.5,1.4).box(dy(),.27,.1,9.6,e*8.4/2,.05,1.4);r.box(dy(),8.4,.1,.27,0,.05,t),i.box(dy(),8.4,.15,9.6,0,3.07,1.4).box(dy(),8.4,.12,.5,0,2.9,-3.05),i.box(ly(),8,.03,.04,0,2.95,-2.77);for(let e=0;e<4;e++)i.cyl(ly(),.07,.07,.02,-2.7+e*1.8,2.99,-1.5,20);if(o){let e=cy(`#e9d6bd`);for(let t of[-1,1])for(let n=0;n<9;n++)r.cyl(e,.05,.06,2.5,u+t*(d/2+.02+n*.065),1.3,-3.17+n%2*.035,10);r.cyl(uy(),.02,.02,d+1.5,u,2.56,-3.14,10,0,ay/2),c(`sofa`,.9,-2.45),c(`teapoy`,2.75,-2.2),c(`plate`,2.75,-2.2,0,1,.425),c(`plant`,3.6,-2.75,.4,1.25),c(`plant`,-3.75,-.2999999999999998,1.4,1.05);for(let e=0;e<16;e++)r.box(uy(),.09,2.5,.05,-3.85+e*.15,1.35,-3.24);sy(r,q(`#0c0e12`,.18,.4),1.5,.86,.05,-2.7,1.45,-3.17,.02),sy(r,dy(),2.3,.34,.42,-2.7,.35,-3.0300000000000002,.03),r.box(uy(),2.34,.03,.44,-2.7,.535,-3.0300000000000002);for(let e=0;e<5;e++)r.box(q([`#b5463a`,`#31606e`,`#d9a441`,`#5d7a4a`,`#7a4b68`][e],.8),.04,.2+e%3*.03,.15,-3.62+e*.05,.65+e%3*.015,-3.0300000000000002);r.cyl(cy(`#cfae8f`),1.5,1.5,.004,0,.002,.05,56).cyl(cy(`#efe2cd`),1.42,1.42,.006,0,.003,.05,56).cyl(cy(`#c98f6b`),1.05,1.05,.008,0,.004,.05,56).cyl(cy(`#efe2cd`),.99,.99,.01,0,.005,.05,56);for(let[e,t,n,i,a]of[[-4.05,1.7,.7,.9,`#d98a5a`],[-4.05,1.7,.7,.9,`#6f9a94`]]){let o=a===`#d98a5a`?-1.6:-.6;r.box(uy(),.04,i,n,e,t,o).box(dy(),.045,i-.08,n-.08,e,t,o),r.add(new mc(.2,30),q(a,.9),e+.026,t+.08,o,ay/2),r.box(q(a,.9),.05,.1,n-.2,e,t-.28,o)}r.cyl(uy(),.15,.15,.03,-1.05,.015,-2.8,24).cyl(uy(),.015,.015,1.5,-1.05,.77,-2.8,10).cyl(q(`#ffe9c4`,.9,0,n?1.2:.35),.13,.2,.28,-1.05,1.6,-2.8,28)}else{let e=q(`#5f8f86`,.55),t=q(`#efe8dc`,.22),n=q(`#e9dcc6`,.35);r.box(n,8.1,.62,.02,0,1.2,-3.2600000000000002);for(let e=0;e<27;e++)r.box(dy(),.008,.62,.024,-4+e*.3,1.2,-3.259);for(let e of[1.05,1.2,1.35])r.box(dy(),8.1,.008,.024,0,e,-3.259);r.box(e,6.6,.8,.58,-.65,.46,-2.97).box(q(`#2e3a38`,.8),6.6,.07,.5,-.65,.035,-3).box(t,6.66,.045,.64,-.65,.88,-2.95);for(let t=0;t<11;t++){let n=-3.65+t*.6;sy(r,e,.57,.74,.03,n,.47,-2.67,.012),r.box(q(`#d9a53a`,.28,1),.16,.015,.02,n,.76,-2.64)}for(let[e,t]of[[-3.65,4],[1.05,3]])for(let n=0;n<t;n++)sy(r,dy(),.58,.72,.34,e+n*.6,2.2,-3.09,.015),r.box(q(`#d9a53a`,.28,1),.015,.14,.02,e+n*.6+(n%2?-.22:.22),1.95,-2.91);r.box(ly(),2.3,.015,.03,-2.75,1.83,-3.07).box(ly(),1.7,.015,.03,1.65,1.83,-3.07),sy(r,q(`#16181b`,.2,.4),.74,.03,.46,-2.4,.915,-2.95,.01);for(let e of[-1,1])r.add(new Eu(.085,.01,8,28),q(`#3a3d40`,.5,.6),-2.4+e*.19,.94,-2.95,0,ay/2);r.lathe(fy(),[[0,0],[.13,0],[.15,.04],[.15,.17],[.165,.18],[.14,.18],[.1,.2],[0,.215]],-2.21,.95,-2.95,32).ball(fy(),.018,-2.21,1.175,-2.95),r.box(fy(),.6,.012,.4,-.2,.904,-2.95).box(q(`#7d8386`,.35,.7),.5,.014,.3,-.2,.906,-2.94).cyl(fy(),.013,.013,.3,-.2,1.05,-3.17,12).cyl(fy(),.012,.012,.18,-.2,1.2,-3.09,12,ay/2);for(let e=0;e<5;e++)r.cyl(q([`#c2412f`,`#d9a02c`,`#7a4a2a`,`#e4d6b4`,`#5d7a3a`][e],.5),.05,.05,.14,-1.55+e*.13,.975,-3.09,20).cyl(uy(),.052,.052,.025,-1.55+e*.13,1.06,-3.09,20);r.lathe(uy(),[[0,0],[.09,0],[.18,.08],[.17,.08],[.08,.015],[0,.015]],1,.905,-2.95,30);for(let e=0;e<6;e++)r.ball(q([`#d8402f`,`#e8912a`,`#e6c433`][e%3],.5),.05,1+iy(e*1.05)*.08,.975,-2.95+ry(e*1.05)*.08,.95,16);c(`plate`,1.75,-2.95,0,.9,.905),c(`fridge`,3.3,-2.88,0,1.06),c(`plant`,-3.7,-1,.4,1),sy(r,cy(`#d9a87c`),2.2,.006,1.2,0,.003,.1,.006),sy(r,cy(`#f1e4cf`),2.04,.01,1.04,0,.005,.1,.006)}let g=i.done(!1);return g.traverse(e=>{e.castShadow=!1}),a.add(g,r.done()),a}(e,-3.4,t)),this.indoor(-3.4,!1,t,n);return}let r=new J,i=this.group,a=e===`palace`,o=a?15:8.4,s=a?12:6.6,c=a?5.4:3.1,l=a?-7:-3.4,u=a?K(`stone`,{color:`#f2dfb8`,rep:2.6,bump:1}):K(`plaster`,{color:`#dfe6cf`,rep:3}),d=K(`plaster`,{color:a?`#8a2f2a`:`#7c9a8a`,rep:3}),f=(e,t,n,r=0,a=1)=>{let o=cb(e);o.position.set(t,0,n),o.rotation.y=r,o.scale.setScalar(a),i.add(o)};r.box(a?K(`marble`,{rep:3.4,rough:.22,bump:0}):K(`floor`,{rep:2.8,rough:.42,bump:1}),o+6,.2,s+14,0,-.1,l+(s+14)/2);let p=a?[-4.6,4.6]:[-2.1],m=a?1.7:1.2,h=a?1:.95,g=a?3.7:2.15,_=-o/2;for(let e of[...p,99]){let t=r6(o/2,e-m/2);if(t>_&&r.box(u,t-_,c,.25,(_+t)/2,c/2,l),e<90){r.box(u,m,h,.25,e,h/2,l).box(u,m,c-g,.25,e,(c+g)/2,l);for(let t=1;t<7;t++)r.cyl(w6(),.018,.018,g-h,e-m/2+m*t/7,(h+g)/2,l,8);r.box(w6(),m+.2,.09,.36,e,h,l).box(w6(),m+.2,.09,.36,e,g,l).box(w6(),.09,g-h,.36,e-m/2,(h+g)/2,l).box(w6(),.09,g-h,.36,e+m/2,(h+g)/2,l)}_=e+m/2}for(let e of[-1,1])r.box(u,.25,c,s+3,e*o/2,c/2,l+(s+3)/2).box(d,.27,.85,s+3,e*o/2,.42,l+(s+3)/2+.01);r.box(d,o,.85,.27,0,.42,l+.012);let v=new J;v.box(a?u:K(`plaster`,{color:`#e9e2d0`}),o,.15,s+3,0,c+.1,l+(s+3)/2);for(let e=0;e<(a?6:5);e++)v.box(w6(),o,.2,.18,0,c-.08,l+.8+e*(s+1)/(a?5:4));let y=v.done();if(y.traverse(e=>{e.castShadow=!1}),i.add(y),a){for(let e of[-1,1])for(let t=0;t<3;t++)f(`pillar`,e*5.6,l+1.6+t*3.4,0,1.24);f(`throne`,0,l+1.5,0,1.15);let e=q(`#8c1a26`,.95);r.box(e,2.5,.025,s,0,.013,l+s/2+.6);for(let t of[-1,1]){r.box(T6(),.09,.03,s,t*1.2,.015,l+s/2+.6),f(`lamp`,t*2.3,l+1.5,0,1.5);for(let n=0;n<13;n++)r.cyl(e,.12,.15,4,t*1.9+t*n*.12,3,l+.3+n%2*.08,10);r.add(new mc(.55,32),T6(),t*7.35,3.4,-2.5,-t*t6/2)}r.box(T6(),o,.12,.1,0,c-.5,l+.18)}else{eb(r,1.5,l+.16,1,2.05),f(`cot`,-2.9,l+1.75,0,1),f(`pots`,3.35,l+.75,0,.95),f(`lamp`,2.7,l+.6,0,.85),f(`table`,-.35,l+.6,0,.8),r.box(C6(),1.5,.05,.3,3.2,1.65,l+.28);for(let e=0;e<6;e++)r.lathe(e%2?q(`#b98236`,.3,.95):q(`#c9c9c6`,.3,.9),[[0,0],[.07,0],[.09,.08],[.06,.16],[.075,.19]],2.6+e*.24,1.68,l+.28,16);r.box(w6(),.62,.8,.04,-.35,1.75,l+.15).box(q(`#d9b56a`,.8),.5,.68,.05,-.35,1.75,l+.155),r.box(q(`#a5653a`,.95),2.4,.015,1.5,.2,.012,.2).box(q(`#e0c07a`,.95),2.2,.018,1.3,.2,.012,.2).box(q(`#8a2f2a`,.95),2.02,.021,1.12,.2,.012,.2)}i.add(r.done()),this.indoor(l,a,t,n)}indoor(e,t,n,r){let i=this.group,a=new pp(n?`#ffb978`:`#ffeed6`,n?1.1:1.7);a.position.set(t?5:3,4.6,6.5),a.target.position.set(0,1,-1),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.04,a.shadow.radius=7,Object.assign(a.shadow.camera,{left:-9,right:9,top:8,bottom:-7,near:.5,far:24}),i.add(a,a.target),this.hemi.color.set(n?`#c8a888`:`#f3ead8`),this.hemi.groundColor.set(`#8a7060`),this.hemi.intensity=n?.4:.95,this.sun.intensity*=n?.6:1.3,r.set(-.32,.62,-.72).normalize();let o=new co(new Cu(40,16),new _a({color:n?`#101a30`:`#dcebf2`}));o.position.set(0,2,e-9),i.add(o)}fall(e,t){if(e===`rain`||e===`storm`||e===`snow`||e===`wind`){let n=e===`snow`,r=e===`wind`,i=a6((r?160:n?3500:5200)*t),a=s6(3),o=new mp,s=r?new Cu(.1,.06):n?new Cu(.03,.03):new Cu(.007,.42);o.index=s.index,o.setAttribute(`position`,s.attributes.position);let c=new Float32Array(i*4);for(let e=0;e<i*4;e++)c[e]=a();o.setAttribute(`seed`,new Eo(c,4)),o.instanceCount=i;let l=new ld({transparent:!0,depthWrite:r,side:2,uniforms:{uT:{value:0},col:{value:new U(this.time===`night`?`#8fa0c0`:n?`#ffffff`:`#dfe8ee`)}},vertexShader:`attribute vec4 seed; uniform float uT; varying vec4 s; void main(){ s = seed; vec3 b = vec3(18., 11., 18.); vec3 o = seed.xyz * b; ${r?`o.x += uT * (2.5 + seed.w * 2.); o.y += sin(uT * 1.3 + seed.w * 30.) * .8 - uT * .35; o.z += sin(uT + seed.x * 20.) * .7;`:n?`o.y -= uT * (.7 + seed.w * .5); o.x += sin(uT * .8 + seed.w * 30.) * .4;`:`o.y -= uT * (8.5 + seed.w * 2.); o.x += uT * ${e===`storm`?`2.4`:`.6`};`} vec3 c = floor(cameraPosition / b) * b; o = mod(o - cameraPosition + b * .5, b) - b * .5 + cameraPosition; ${r?`float a = uT * 5. + seed.w * 40.; vec3 p = position; p = vec3(p.x * cos(a), p.y, p.x * sin(a)); p = vec3(p.x, p.y * cos(a * .7) - p.z * sin(a * .7), p.y * sin(a * .7) + p.z * cos(a * .7)); vec4 v = viewMatrix * vec4(o + p, 1.);`:`vec4 v = viewMatrix * vec4(o, 1.); v.xy += position.xy${n?``:` + vec2(position.y * ${e===`storm`?`-.25`:`-.07`}, 0.)`};`} gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform vec3 col; varying vec4 s; void main(){ gl_FragColor = ${r?`vec4(mix(vec3(.45, .3, .08), vec3(.35, .4, .1), s.w), 1.)`:`vec4(col, ${n?`.9`:`.34`})`};
#include <colorspace_fragment>
 }`});this.own.push(o,l);let u=new co(o,l);u.frustumCulled=!1,u.renderOrder=5,this.group.add(u),this.ticks.push(e=>{l.uniforms.uT.value=e+5})}if(e===`storm`){let e=new pp(`#cfe0ff`,0);e.position.set(-6,14,5),this.group.add(e),this.ticks.push(t=>{let n=t%3.2;this.flash=n<.32?Math.exp(-n*9)*(n<.09||n>.15?1:.2):0,e.intensity=7*this.flash})}}tick(e,t,n){E2.value=e;for(let n of this.ticks)n(e,t);let r=this.sun.userData.dir,i=26/2048,a=a6(n.x/i)*i,o=a6(n.z/i)*i;this.sun.target.position.set(a,0,o),this.sun.position.set(a,0,o).addScaledVector(r,42)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{e instanceof ss&&e.dispose(),e.isDirectionalLight&&e.shadow.dispose(),e instanceof co&&!(e=>[...s4.values()].some(t=>t.wood===e||t.leaf===e))(e.geometry)&&!b6?.includes(e.geometry)&&e.geometry.dispose()}),this.own.forEach(e=>e.dispose()),this.env?.dispose(),this.scene.fog=null}},{sin:db,cos:fb,PI:pb,floor:mb}=Math,hb=()=>K(`wood`,{rep:.8,bump:2}),gb=()=>q(`#4a2d1b`,.75),_b=()=>q(`#4b4a48`,.55,.35),vb=()=>q(`#c9c9c6`,.32,.6),yb=()=>q(`#c9973a`,.3,.9),bb=(e=`#cdbb9c`,t=1.8)=>K(`stone`,{color:e,rep:t,bump:4}),xb=(e=`#c98f68`)=>K(`mud`,{color:e,rep:1.2,bump:1}),Sb=e=>K(`plaster`,{color:e,rep:2.6,bump:1.5}),Cb=e=>{let t=q(e,.95);return t.side=2,t};function wb(e,t,n,r,i=!0){let a=new Cu(e,t,18,6).translate(e/2,0,0),o=a.attributes.position,s=document.createElement(`canvas`);s.width=256,s.height=160;let c=s.getContext(`2d`);c.fillStyle=n,c.fillRect(0,0,256,160),c.fillStyle=r,c.fillRect(0,0,256,14),c.fillRect(0,146,256,14),c.save(),c.translate(100,80);for(let e=0;e<16;e++)c.rotate(pb/8),c.beginPath(),c.moveTo(-7,30),c.lineTo(0,52),c.lineTo(7,30),c.fill();if(c.beginPath(),c.arc(0,0,26,0,7),c.fill(),c.restore(),i)for(let t=0;t<o.count;t++){let n=o.getX(t)/e;o.setY(t,o.getY(t)*(1-.72*Math.max(0,n-.25)))}let l=new lc(s);l.colorSpace=S;let u=new co(a,new dd({map:l,side:2,roughness:.9}));return u.castShadow=!0,u.userData.tick=e=>{for(let t=0;t<o.count;t++){let n=o.getX(t);o.setZ(t,db(n*3.6-e*4.8)*.1*n)}o.needsUpdate=!0,a.computeVertexNormals()},u.userData.tick(0),u}function Tb(e,t,n=4.2){let r=new J;r.cyl(hb(),.03,.04,n,0,n/2,0,10),r.add(new gc(.05,.24,10),yb(),0,n+.12,0);let i=r.done(),a=wb(1.7,.95,e,t);return a.position.set(.03,n-.55,0),i.add(a),i}function Eb(e,t,n,r,i){let a=new B().makeRotationZ(i).setPosition(t,n,r),o=(t,n)=>e.add(t.applyMatrix4(a),n);o(new pc(.045,.72,.012).translate(0,.42,0),vb()),o(new pc(.17,.025,.035),yb()),o(new hc(.016,.016,.14,10).translate(0,-.08,0),gb())}var e8=(e,t,n,r,i,a=0,o=0,s=`#6e2a22`)=>{e.add(new hc(t,t*.97,.04,34),q(s,.6),n,r,i,o,pb/2+a).add(new Eu(t,.022,8,40),yb(),n,r,i,o,a)},t8=(e,t,n,r,i,a)=>{e.cyl(a,r,r*1.12,i,t,i/2,n,26).cyl(a,r*1.16,r*1.02,.5,t,i+.25,n,26);for(let o=0;o<12;o++){let s=o*pb/6;e.box(a,r*.34,.62,.32,t+db(s)*r*1.03,i+.8,n+fb(s)*r*1.03,s)}},n8=(e,t,n,r,i,a,o)=>{e.box(o,n-t,i,a,(t+n)/2,i/2,r).box(o,n-t,.22,a+.3,(t+n)/2,i,r);let s=mb((n-t)/1.15);for(let c=0;c<s;c++)e.box(o,.7,.7,.36,t+(c+.5)*(n-t)/s,i+.45,r+a/2-.1)},r8=(e,t,n,r=.27,i=0)=>{e.lathe(K(`cane`,{rep:.3,bump:3,side:2}),[[0,.01],[r*.7,.01],[r,r*.8],[r*1.05,r*.82],[r*.96,r*.76]],t,i,n,30)},i8=(e,t,n,r,i,a,o=.045,s=1)=>{for(let c=0;c<26;c++){let l=c*2.4,u=Math.sqrt(c/26)*a;e.ball(q(t,.55),o,n+fb(l)*u,r+(1-u/a)*a*.55+o*.5,i+db(l)*u,s,10)}},a8={tent:()=>o8(`#e6d9bb`,`#9c2f2a`),cannon:()=>{let e=new J,t=q(`#4a4238`,.4,.85),n=new Su([[0,-.72],[.05,-.7],[.05,-.64],[.19,-.58],[.2,-.4],[.17,-.36],[.155,.1],[.17,.12],[.17,.18],[.135,.22],[.12,.95],[.155,1.02],[.155,1.1],[.09,1.1],[.085,.8],[0,.8]].map(([e,t])=>new L(e,t)),32);e.add(n,t,0,.86,0,0,pb/2-.16);for(let t of[-1,1]){e.add(new Eu(.5,.05,10,40),hb(),t*.42,.55,0,pb/2).add(new Eu(.555,.012,6,40),_b(),t*.42,.55,0,pb/2).cyl(gb(),.09,.09,.16,t*.42,.55,0,16,0,pb/2);for(let n=0;n<6;n++)e.box(hb(),.045,1,.05,t*.42,.55,0,0,n*pb/6);e.box(hb(),.08,.2,1.7,t*.2,.52,-.5,0,-.28)}e.cyl(_b(),.04,.04,.95,0,.55,0,12,0,pb/2);for(let n=0;n<10;n++)e.ball(t,.085,.95+n%3*.17+(n>5?.085:0),.085+(n>5?.14:0),.3+mb(n%6/3)*.17,1,16);return e.done()},rack:()=>{let e=new J;for(let t of[-1,1])e.box(hb(),.08,1.35,.08,t,.67,0).box(hb(),.08,.08,.6,t,.04,0);for(let t of[.35,1.1])e.box(hb(),2.1,.07,.06,0,t,0);for(let t=0;t<4;t++){let n=-.82+t*.22;e.cyl(hb(),.014,.014,2,n,1,.09,8,-.06).add(new gc(.035,.22,8).scale(1,1,.35),vb(),n,2.08,.03,0,-.06)}for(let t=0;t<3;t++)Eb(e,.12+t*.2,.95,.07,pb);return e8(e,.3,.42,.36,.28,-.25),e8(e,.27,-.5,.33,.3,-.25,0,`#2f4a5c`),e.done()},banner:()=>Tb(`#c8641c`,`#f0c35a`),wall:()=>{let e=new J,t=bb(`#cdb590`);return n8(e,-4.5,4.5,0,3.4,1,t),t8(e,-5.2,0,1.3,4.4,t),t8(e,5.2,0,1.3,4.4,t),e.done()},stove:()=>{let e=new J,t=xb(),n=q(`#241a16`,.95);for(let n of[-1,1]){e.add(new Eu(.155,.045,10,28),t,n*.24,.235,0,0,pb/2);for(let r=0;r<3;r++)e.ball(t,.035,n*.24+fb(r*2.09+.5)*.15,.28,db(r*2.09+.5)*.15)}e.box(t,.92,.23,.06,0,.115,.2).box(t,.05,.23,.42,0,.115,0).box(n,.8,.02,.36,0,.01,0);for(let n of[-1,1])e.box(t,.05,.23,.42,n*.44,.115,0);e.box(t,.92,.05,.05,0,.215,-.19);let r=q(`#6b625a`,.35,.75),i=yb();e.lathe(r,[[0,0],[.08,.005],[.15,.06],[.165,.12],[.14,.2],[.13,.215],[.165,.235],[.16,.24],[.12,.215]],-.24,.29,0,32),e.lathe(i,[[0,0],[.08,0],[.17,.05],[.185,.14],[.2,.15],[.175,.14],[.16,.06],[0,.03]],.24,.29,0,34).cyl(q(`#d9922f`,.4),.172,.172,.006,.24,.39,0,30);for(let t=0;t<9;t++)e.ball(q([`#c9402b`,`#5a8f3a`,`#f0d9a0`][t%3],.5),.016,.24+fb(t*2.4)*.05*Math.sqrt(t),.395,db(t*2.4)*.05*Math.sqrt(t),.7,8);for(let t of[-1,1])for(let n=0;n<3;n++)e.cyl(gb(),.02,.025,.4,t*.24+(n-1)*.06,.05+n%2*.03,-.22,8,pb/2+.1,0);let a=e.done(!1);for(let e of[-1,1])for(let t=0;t<3;t++)a.add(ob(.17,e*.24+(t-1)*.07,.04,-.06+t%2*.05));return a.add(sb(`#ff8a3a`,.35,2.2,0,.12,-.42)),a.add(u8(.24,.45,0,.5)),a},bigpot:()=>{let e=new J,t=q(`#c9a24e`,.3,.9);for(let t=0;t<3;t++){let n=t*2.09+.5;e.add(new vc(.2),bb(`#9a8f80`,.6),fb(n)*.42,.13,db(n)*.42,t)}e.lathe(t,[[0,0],[.3,.02],[.52,.16],[.56,.34],[.5,.52],[.6,.57],[.6,.59],[.47,.53],[.5,.34]],0,.27,0,44).cyl(q(`#efe6cf`,.9),.49,.49,.02,0,.72,0,40).cyl(hb(),.02,.022,1.3,.2,1.1,-.1,10,.12,-.25);for(let t=0;t<7;t++){let n=t*.9;e.cyl(gb(),.035,.045,.7,fb(n)*.35,.06,db(n)*.35,8,pb/2,n)}let n=e.done();for(let e=0;e<6;e++)n.add(ob(.3,fb(e*1.05)*.24,.04,db(e*1.05)*.24));return n.add(sb(`#ff8a3a`,5,7,0,.4,.7),u8(0,.8,0,1.2)),n},grinder:()=>{let e=new J,t=bb(`#a59b8d`,.8);return e.cyl(t,.36,.33,.3,0,.15,0,34).lathe(bb(`#857c70`,.8),[[.17,.3],[.13,.22],[0,.18]],0,.005,0,28).lathe(t,[[0,0],[.08,.02],[.115,.12],[.09,.28],[.045,.4],[0,.43]],0,.22,0,26),e.done()},veggies:()=>{let e=new J;return r8(e,0,0),i8(e,`#cf3a2c`,0,.12,0,.23),r8(e,.62,.08),i8(e,`#6b3f7a`,.62,.12,.08,.22,.042,1.5),r8(e,-.6,.1),i8(e,`#5d9a3c`,-.6,.12,.1,.23,.05,.8),r8(e,.3,.55,.25),lx(e,.3,.12,.55,.2),r8(e,-.3,.58,.25),i8(e,`#e0872a`,-.3,.12,.58,.2,.038,1.3),e.done()},sacks:()=>{let e=new J,t=(t,n,r,i,a=``)=>{e.lathe(K(`cane`,{color:`#d8c39a`,rep:.35,bump:2}),a?[[0,0],[.2,0],[.26,.1],[.27,.35],[.24,.5],[.27,.53],[.22,.51]]:[[0,0],[.2,0],[.26,.1],[.27,.35],[.2,.52],[.06,.6],[.08,.66],[0,.65]],t,r,n,24),a&&e.ball(q(a,.95),.225,t,r+.47,n,.32)};return t(-.55,0,0,0),t(0,-.05,0,0),t(.55,0,0,0),t(-.28,.45,0,0,`#e8d9a8`),t(.3,.45,0,0,`#c9803a`),e.done()},anvil:()=>{let e=new J,t=q(`#4d5258`,.35,.85);return e.box(t,.22,.05,.17,0,.025,0).box(t,.13,.1,.1,0,.09,0).box(t,.26,.07,.14,.01,.165,0),e.add(new gc(.06,.2,18).scale(1,1,.9),t,-.22,.168,0,0,0,pb/2),e.box(q(`#ff6a1f`,.5,.2,1.6),.05,.022,.2,.02,.211,-.06),e.done(!1)},forge:()=>{let e=new J,t=bb(`#9d6048`,.9);e.box(t,1.3,.75,.95,0,.375,0).box(t,1.3,.16,.14,0,.83,-.4).box(t,.14,.16,.95,-.58,.83,0).box(t,.14,.16,.95,.58,.83,0),e.add(new hc(.2,.75,.9,4,1,!0),Cb(`#4a4038`),0,2,-.1,pb/4).box(t,.32,1.6,.32,0,3.1,-.1);for(let n of[-.6,.6])e.box(t,.1,.9,.1,n,1.25,-.42);for(let t=0;t<40;t++)e.add(new xu(.045+t%3*.012),t%3?q(`#1d1816`,.95):q(`#ff5a16`,.7,0,2.2),(t*37%40/40-.5)*.95,.78+t%4*.018,(t*17%40/40-.5)*.65,t);e.add(new gc(.26,.7,20),q(`#5a3524`,.85),.98,.5,0,0,0,pb/2).box(hb(),.05,.5,.6,1.3,.5,0);let n=e.done();for(let e=0;e<5;e++)n.add(ob(.3,(e-2)*.14,.8,e%2*.12-.05));return n.add(sb(`#ff7a2a`,9,9,0,1.2,.5)),n},logs:()=>{let e=new J,t=K(`bark`,{rep:.8,bump:3}),n=q(`#d3a876`,.9);for(let r=0;r<4;r++)for(let i=0;i<6-r;i++){let a=(i-(5-r)/2)*.23,o=.115+r*.2;e.cyl(t,.11,.115,1.3,a,o,0,14,pb/2);for(let t of[-.652,.652])e.cyl(n,.1,.1,.006,a,o,t,14,pb/2)}return e.done()},bricks:()=>{let e=new J,t=q(`#a5492e`,.92),n=q(`#b9593c`,.92);for(let r=0;r<6;r++)for(let i=0;i<5;i++)for(let a=0;a<2;a++)r===5&&i>2||e.box((i+r+a)%2?t:n,.22,.095,.24,(i-2)*.232+r%2*.02,.05+r*.101,a*.25-.125);return e.done()},carpentry:()=>{let e=new J,t=K(`wood`,{color:`#ffdcae`,rep:.7});e.box(hb(),1.8,.09,.7,0,.8,0);for(let t of[-.78,.78])for(let n of[-.26,.26])e.box(hb(),.1,.78,.1,t,.38,n);e.box(hb(),1.6,.05,.5,0,.22,0).box(t,1.4,.04,.2,-.05,.865,.05).box(gb(),.22,.07,.07,.35,.92,.05).box(vb(),.5,.1,.004,-.45,.9,-.2,0,pb/2-.02).box(gb(),.12,.13,.03,-.76,.87,-.2);for(let n=0;n<22;n++)e.add(new Eu(.025+n%3*.008,.005,5,12,5),t,db(n*5.1)*.95,.03,.55+fb(n*3.7)*.3,n,n*.7);for(let n=0;n<4;n++)e.box(t,.16,2.2,.035,1.15+n*.1,1.08,-.2-n*.04,.2,-.12);return e.done()},loom:()=>{let e=new J,t=q(`#a8283a`,.9),n=q(`#e6b93c`,.8);for(let t of[-.75,.75]){for(let n of[-.7,.7])e.box(hb(),.09,1.5,.09,t,.75,n);e.box(hb(),.09,.09,1.5,t,1.45,0).box(hb(),.09,.09,1.5,t,.4,0)}for(let t of[-.7,.7])e.box(hb(),1.6,.09,.09,0,1.45,t);e.cyl(hb(),.07,.07,1.6,0,.72,.68,18,0,pb/2).cyl(t,.095,.095,1.15,0,.72,.68,22,0,pb/2).cyl(hb(),.07,.07,1.6,0,.72,-.68,18,0,pb/2).box(t,1.15,.008,.62,0,.8,.36);for(let t of[-.52,.52])e.box(n,.08,.01,.62,t,.801,.36);for(let r=0;r<46;r++)e.box(r%5?t:n,.005,.005,.72,-.56+r*.025,.795,-.32);for(let t of[-.05,-.18])e.box(hb(),1.3,.04,.03,0,1.02,t).box(hb(),1.3,.04,.03,0,.62,t);return e.done()},stall:()=>c8(0)};function o8(e,t){let n=new J,r=Cb(e),i=Cb(t);for(let e of[-1,1])n.sheet(r,[e*1.7,0,1.9],[e*1.7,0,-1.9],[e*1.7*.86,1.5,-1.9],[e*1.7*.86,1.5,1.9]).sheet(r,[e*1.642,1.38,2],[e*1.642,1.38,-2],[0,2.7,-2],[0,2.7,2]).sheet(i,[e*1.652,1.15,2],[e*1.652,1.15,-2],[e*1.652,1.4,-2],[e*1.652,1.4,2]).sheet(r,[e*1.7,0,1.9],[e*.45,0,2.02],[e*.1,2.6,1.9],[e*1.7*.86,1.5,1.9]),n.cyl(gb(),.012,.012,1.9,e*2.15,.7,1.7,6,0,e*.72);n.sheet(r,[-1.7,0,-1.9],[1.7,0,-1.9],[1.462,1.5,-1.9],[-1.462,1.5,-1.9]).sheet(r,[-1.462,1.5,-1.9],[1.462,1.5,-1.9],[.01,2.7,-1.9],[-.01,2.7,-1.9]).box(q(`#2a1f18`,1),2.8,.02,3.4,0,.01,0);for(let e of[-1.9,1.9])n.cyl(hb(),.04,.04,2.95,0,1.475,e,10).ball(yb(),.07,0,3,e);return n.done()}var s8=[[`#c8402f`,`#f1e6cf`],[`#2f7d6b`,`#f1e6cf`],[`#d99a26`,`#fbf0d6`],[`#31608e`,`#eef0ea`]];function c8(e){let t=new J,[n,r]=s8[e%4];for(let e of[-1.25,1.25])for(let n of[-.7,.7])t.cyl(hb(),.035,.04,n>0?2.05:2.45,e,n>0?1.02:1.22,n,10);for(let e=0;e<10;e++){let i=-1.4+e*.28;t.sheet(Cb(e%2?n:r),[i,1.98,1],[i+.28,1.98,1],[i+.28,2.48,-.8],[i,2.48,-.8]).sheet(Cb(e%2?n:r),[i,1.78,1.01],[i+.28,1.78,1.01],[i+.28,1.99,1.01],[i,1.99,1.01])}if(t.box(hb(),2.5,.06,.95,0,.72,.2).box(K(`wood`,{rep:.9,bump:2,color:`#d9b48a`}),2.46,.68,.05,0,.36,.62),e%4==2){let e=[`#b8324a`,`#2f6f9a`,`#d9a02c`,`#5a8a3c`,`#7a3f8a`,`#e0733a`];for(let n=0;n<6;n++)for(let r=0;r<4;r++)t.box(q(e[(n+r*2)%6],.95),.34,.06,.4,-1+n*.4,.785+r*.065,.2,.03*(r-1));for(let n=0;n<5;n++)t.box(q(e[(n*2+1)%6],.95),.4,1,.015,-1+n*.5,1.75,-.66)}else if(e%4==3){let e=(e,n,r,i)=>t.lathe(e,[[0,0],[.12*i,.01*i],[.22*i,.1*i],[.25*i,.2*i],[.2*i,.32*i],[.1*i,.38*i],[.14*i,.45*i]],n,.75,r,24);for(let t=0;t<8;t++)e(t%3==1?yb():xb(`#d98058`),-1.05+t*.3,.05+t%2*.32,.55+t%3*.12)}else{let n=e%4?[`#e8a02c`,`#d8402f`,`#8fb03a`,`#e6c433`]:[`#cf3a2c`,`#5d9a3c`,`#6b3f7a`,`#e0872a`];for(let e=0;e<4;e++)r8(t,-.92+e*.61,.22,.25,.75),i8(t,n[e],-.92+e*.61,.87,.22,.21,.045,e===2?1.3:.95)}return t.done()}var l8=null;function u8(e,t,n,r,i=`#f4efe6`,a=.16,o=5,s=.16){if(!l8){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),l8=new lc(e)}let c=new sn,l=Array.from({length:o},()=>{let e=new ua(new Ci({map:l8,color:i,transparent:!0,depthWrite:!1}));return c.add(e),e});return c.position.set(e,t,n),c.userData.tick=e=>l.forEach((t,n)=>{let i=((e*.22+n/o)%1+1)%1;t.position.set(db(i*5+n*2)*r*.09+i*i*r*.25,i*r,fb(n*3)*r*.04),t.scale.setScalar(a*(.7+i*2.6)),t.material.opacity=s*db(pb*i)}),c.userData.tick(0),c}function d8(e,t,n,r){let i=new J,a=q(`#7a4c30`,.8),o=q(t,.9),s=q(`#2e221b`,.9);for(let e of[-1,1])i.cyl(s,.075,.065,.8,e*.1,.42,0,8).cyl(o,.06,.05,.55,e*.25,1.15,.08,8,.45).ball(a,.05,e*.25,.93,.2,1,8).box(s,.1,.07,.24,e*.1,.035,.05);i.lathe(o,[[.26,.62],[.19,1],[.24,1.36],[.15,1.46],[.06,1.5]],0,0,0,12).ball(a,.115,0,1.61,.01,1.15,12).ball(o,.145,0,1.71,-.015,.6,12).cyl(yb(),.215,.215,.06,0,1,0,12).cyl(gb(),.015,.015,2.2,-.27,1.12,.22,6).add(new gc(.04,.22,6),vb(),-.27,2.32,.22),e8(i,.27,.28,1.05,.28,0,.25,`#6e2a22`);let c=new sn,l=i.done(),u=[],d=new B,f=new de,p=new pt,m=new R(1,1,1),h=new R;l.children.forEach(t=>{let n=new ss(t.geometry,t.material,e.length);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,c.add(n),u.push(n)});let g=e.map(([e,t])=>r(e,t));return c.userData.tick=t=>{e.forEach(([e,r,i],a)=>{let o=t*3.2+i*40;p.set(.03*db(o),n+(i-.5)*.7+.06*db(o*.5),.04*db(o*.7)),d.compose(h.set(e+.05*db(o*.4),g[a]+.03*Math.abs(db(o)),r),f.setFromEuler(p),m.setScalar(.96+i*.1));for(let e of u)e.setMatrixAt(a,d)});for(let e of u)e.instanceMatrix.needsUpdate=!0},c.userData.tick(0),c}var Y=(e=0,t=0,n=0)=>new R(e,t,n),{sin:f8,cos:p8,PI:m8,min:h8,max:g8,abs:_8}=Math,v8=e=>(e=g8(0,h8(1,e)))*e*(3-2*e),y8={sword:`ಕತ್ತಿ ಯುದ್ಧ`,bow:`ಬಾಣ ಬಿಡು`,spear:`ಈಟಿ ಯುದ್ಧ`,punch:`ಗುದ್ದಾಟ`,cheer:`ಜಯಘೋಷ`,dig:`ಗುದ್ದಲಿಯಿಂದ ಅಗೆ`,chop:`ಮರ ಕಡಿ`,hammer:`ಸುತ್ತಿಗೆ ಕೆಲಸ`,sweep:`ಕಸ ಗುಡಿಸು`,stir:`ಅಡುಗೆ ಮಾಡು`,cut:`ತರಕಾರಿ ಹೆಚ್ಚು`,roll:`ಚಪಾತಿ ಲಟ್ಟಿಸು`,read:`ಪುಸ್ತಕ ಓದು`,drum:`ಡೋಲು ಬಾರಿಸು`,clap:`ಚಪ್ಪಾಳೆ ತಟ್ಟು`,cry:`ಅಳು`,think:`ಯೋಚಿಸು`,phone:`ಫೋನ್ ನಲ್ಲಿ ಮಾತು`,salute:`ಸೆಲ್ಯೂಟ್`,afraid:`ಭಯದಿಂದ ನಡುಗು`},b8=[`kitchen`,`hall`,`city`],x8=e=>e.toon&&e.clay!==!1?1.3:1,S8=e=>Object.hasOwn(y8,e),C8=[`sword`,`bow`,`spear`,`punch`,`dig`,`chop`,`hammer`,`sweep`,`stir`,`cut`,`roll`,`drum`],w8=[`sword`,`bow`,`spear`,`punch`,`dig`,`chop`,`sweep`],T8=[`sword`,`bow`,`spear`,`punch`],E8=()=>q(`#cfcfcc`,.28,.65),ex=()=>q(`#57565a`,.5,.45),tx=()=>q(`#c9973a`,.3,.9),nx=()=>K(`wood`,{rep:.5,bump:1}),rx=()=>q(`#4a2d1b`,.7),ix=()=>q(`#c8a45a`,.95),ax=()=>q(`#5a2f1e`,.75),ox=(e,t,n,r,i=0,a=0,o=0)=>{let s=new hl(n.map(([e,t])=>new L(e,t)));e.add(new yu(s,{depth:r,bevelEnabled:!0,bevelThickness:r*.6,bevelSize:.003,bevelSegments:1}).translate(0,0,-r/2),t,i,a,o,-m8/2)},sx=e=>{e.cyl(ax(),.016,.016,.15,0,0,0,12).ball(tx(),.026,0,-.09,0,.8,14).box(tx(),.035,.025,.17,0,.09,0),ox(e,E8(),[[-.022,0],[.026,0],[.034,.45],[.028,.62],[-.012,.76],[-.022,.6]],.006,0,.1,0)},cx={sword:{t:`ಕತ್ತಿ`,fit:`fist`,make:sx},shield:{t:`ಕತ್ತಿ ಮತ್ತು ಗುರಾಣಿ`,fit:`fist`,make:sx,left:e=>{e.add(new Tu(.42,36,10,0,m8*2,0,.75),ax(),0,0,-.24,0,m8/2).add(new Eu(.286,.014,10,44),tx(),0,0,.066).ball(tx(),.055,0,0,.17,1,18);for(let t=0;t<6;t++)e.ball(tx(),.016,p8(t*m8/3)*.19,f8(t*m8/3)*.19,.133,1,10)}},spear:{t:`ಈಟಿ`,fit:`pole`,make:e=>{e.cyl(nx(),.014,.017,1.9,0,0,0,12).cyl(tx(),.02,.02,.07,0,.95,0,12),ox(e,E8(),[[-.008,0],[.008,0],[.034,.08],[0,.26],[-.034,.08]],.008,0,.97,0)}},bow:{t:`ಬಿಲ್ಲು ಬಾಣ`,fit:`bow`,make:e=>{e.add(new ed(new tl([Y(0,-.62,-.17),Y(0,-.52,-.1),Y(0,-.27,.02),Y(0,0,0),Y(0,.27,.02),Y(0,.52,-.1),Y(0,.62,-.17)]),40,.013,8),nx()).cyl(ax(),.018,.018,.12,0,0,0,10)}},axe:{t:`ಕೊಡಲಿ`,fit:`pole`,make:e=>{e.cyl(nx(),.015,.018,.8,0,.18,0,12),ox(e,ex(),[[-.035,0],[.03,0],[.13,-.045],[.145,.03],[.13,.1],[.03,.06],[-.035,.06]],.018,0,.5,0)}},hoe:{t:`ಗುದ್ದಲಿ`,fit:`pole`,make:e=>{e.cyl(nx(),.016,.019,1.1,0,.33,0,12).cyl(ex(),.028,.028,.06,0,.86,0,14).box(ex(),.17,.012,.24,0,.86,.13,0,.12)}},hammer:{t:`ಸುತ್ತಿಗೆ`,fit:`fist`,make:e=>{e.cyl(nx(),.013,.016,.32,0,.08,0,12).box(ex(),.045,.045,.13,0,.24,.005)}},broom:{t:`ಪೊರಕೆ`,fit:`pole`,make:e=>{e.cyl(nx(),.012,.012,.95,0,.12,0,10).cyl(q(`#9c3b2c`,.8),.028,.03,.07,0,.58,0,14);for(let t=0;t<46;t++){let n=t*2.4,r=Math.sqrt(t/46);e.cyl(ix(),.0035,.0035,.32,p8(n)*r*.055,.76,f8(n)*r*.03,4,f8(n)*r*.12,-p8(n)*r*.32)}}},ladle:{t:`ಉದ್ದ ಸೌಟು`,fit:`down`,make:e=>{e.cyl(nx(),.009,.011,.42,0,.13,0,10).ball(nx(),.036,0,.35,.01,.6,16)}},knife:{t:`ಚಾಕು`,fit:`fist`,make:e=>{e.box(rx(),.02,.11,.028,0,0,0),ox(e,E8(),[[-.014,0],[.026,0],[.024,.1],[-.012,.18]],.003,0,.055,0)}},pin:{t:`ಲಟ್ಟಣಿಗೆ`,fit:`flat`,make:e=>{e.cyl(nx(),.024,.024,.26,0,0,0,20,0,m8/2).cyl(nx(),.011,.011,.42,0,0,0,12,0,m8/2)}},mobile:{t:`ಮೊಬೈಲ್ ಫೋನ್`,fit:`fist`,make:e=>{e.add(new ny(.014,.15,.072,2,.006),q(`#15171b`,.25,.4),0,.02,0).box(q(`#9fc4e8`,.3,0,.5),.002,.13,.062,.0075,.02,0)}},book:{t:`ಪುಸ್ತಕ`,fit:`book`,make:e=>{for(let t of[-1,1]){e.box(q(`#7c2f35`,.7),.16,.012,.23,t*.078,.012,0,0,0,t*.16).box(q(`#f3ecdb`,.9),.15,.016,.215,t*.076,.024,0,0,0,t*.16);for(let n=0;n<8;n++)e.box(q(`#8b8272`,.9),.11,.001,.005,t*.076,.0333,-.08+n*.022,0,0,t*.16)}}},drum:{t:`ಡೋಲು`,fit:`belly`,make:e=>{let t=q(`#efe2c6`,.85),n=q(`#9d2f22`,.55);e.add(new Su([[.13,-.24],[.155,-.12],[.165,0],[.155,.12],[.13,.24]].map(([e,t])=>new L(e,t)),36),n,0,0,0,0,0,m8/2);for(let n of[-1,1])e.cyl(t,.132,.132,.012,n*.243,0,0,36,0,m8/2).add(new Eu(.135,.011,8,36),ix(),n*.236,0,0,m8/2);for(let t=0;t<12;t++){let n=t*m8/6;e.cyl(ix(),.004,.004,.46,0,p8(n)*.163,f8(n)*.163,5,0,m8/2+(t%2?.05:-.05))}}},pot:{t:`ಬಿಂದಿಗೆ (ತಲೆ ಮೇಲೆ)`,fit:`head`,make:e=>{e.add(new Eu(.075,.025,10,28),q(`#b8443a`,.95),0,.02,0,0,m8/2),e.lathe(tx(),[[0,.03],[.07,.035],[.15,.1],[.165,.18],[.12,.26],[.06,.3],[.058,.33],[.095,.36],[.09,.36],[.05,.33]],0,0,0,36)}},basket:{t:`ತರಕಾರಿ ಬುಟ್ಟಿ (ತಲೆ ಮೇಲೆ)`,fit:`head`,make:e=>{e.add(new Eu(.075,.025,10,28),q(`#3f7f7a`,.95),0,.02,0,0,m8/2),e.lathe(K(`cane`,{rep:.3,bump:3,side:2}),[[0,.04],[.15,.045],[.25,.17],[.262,.18],[.24,.17]],0,0,0,36),lx(e,0,.12,0,.17)}},bricks:{t:`ಇಟ್ಟಿಗೆ (ತಲೆ ಮೇಲೆ)`,fit:`head`,make:e=>{e.add(new Eu(.075,.025,10,28),q(`#c79a3a`,.95),0,.02,0,0,m8/2).box(nx(),.44,.02,.26,0,.055,0);for(let t=0;t<6;t++)e.box(q(t%2?`#a5492e`:`#b4553a`,.9),.2,.062,.1,(t%2?1:-1)*.104,.1+Math.floor(t/2)*.066,0,.03*(t%3-1))}}};function lx(e,t,n,r,i){let a=[`#c9352b`,`#4d8a35`,`#e0872a`,`#6b3f7a`,`#d8c23c`];for(let o=0;o<16;o++){let s=o*2.4,c=Math.sqrt(o/16)*i,l=i*(.24+o%3*.03);e.ball(q(a[o%5],.5),l,t+p8(s)*c,n+(1-c/i)*i*.45+l*.4,r+f8(s)*c,o%5==3?1.5:.92,14)}}var ux=1.4,dx=(e,t)=>e===`spear`?t?1.12:1:e===`broom`?t?ux:1.3:t?ux:1,fx={sword:`sword`,bow:`bow`,spear:`spear`,dig:`hoe`,chop:`axe`,hammer:`hammer`,sweep:`broom`,stir:`ladle`,cut:`knife`,roll:`pin`,read:`book`,drum:`drum`,phone:`mobile`},px=(e,t=``)=>S8(e)?e===`sword`&&t===`shield`?`shield`:e===`cheer`&&/sword|shield/.test(t)?t:fx[e]||``:Object.hasOwn(cx,t)?t:``,mx=e=>{let t=cx[e]?.fit;return t?t===`head`||t===`book`||t===`belly`?t:`fist`:``},hx=Y(1,0,0),gx=Y(0,1,0);function _x(e,t){let n=t.findIndex(([t])=>t>e);n<0&&(n=t.length);let r=t[g8(0,n-1)],i=t[h8(t.length-1,n)],a=i[0]>r[0]?v8((e-r[0])/(i[0]-r[0])):0;return r[1].map((e,t)=>e+(i[1][t]-e)*a)}var vx={sword:1.5,bow:2.6,spear:1.3,punch:.9,dig:1.9,chop:1.7,hammer:.85},yx=(e,t)=>(t/vx[e]%1+1)%1,bx={stir:[-1.72,.95],cut:[-.86,.86],roll:[-.86,.86],hammer:[-.95,.95]};function xx(e,t,n=``){let{h:r,t:i,turn:a,reach:o,fingers:s,sh:c,L:l,toon:u}=t,d=e=>{e(`l`,1),e(`r`,-1)},f=(e,t,n,r)=>Y((e===`l`?1:-1)*(c.x+t*l),c.y+n*l,c.z+r*l),p=(e,t,n,r,i=1.15)=>{n=n.clone().normalize(),r=r.clone().addScaledVector(n,-r.dot(n)).normalize();let a=e===`r`?n.clone().cross(r):r.clone().cross(n);o(e,t,Y(e===`l`?.7:-.7,-1,-.25),r,a),s(e,i)},m=(e,t,n,r,i=!1)=>{t=t.clone().normalize();let a=i?t.clone().negate():t;p(`r`,e.clone(),a,r),p(`l`,e.clone().addScaledVector(t,-n*l),a,r)},h=(e,t,n)=>{let r=e===`l`?`r`:`l`;a(`thigh_`+e,hx,-t-n),a(`calf_`+e,hx,n*1.5+t*.35),a(`foot_`+e,hx,t*.65-n*.5),a(`thigh_`+r,hx,t-n*.6),a(`calf_`+r,hx,n),a(`foot_`+r,hx,-t-n*.4)},g=(e,t=.6)=>{a(`spine_01`,hx,e*.4),a(`spine_02`,hx,e*.35),a(`spine_03`,hx,e*.25),a(`neck_01`,hx,-e*t*.5),a(`head`,hx,-e*t*.5)},_=e=>{a(`spine_01`,gx,e*.4),a(`spine_02`,gx,e*.35),a(`spine_03`,gx,e*.25),a(`neck_01`,gx,-e*.5),a(`head`,gx,-e*.35)},v=u?.55:0,y=bx[e],b=y?c.y+y[0]*l:0,x=y?c.z+y[1]*l:0;if(e===`sword`){let e=_x(yx(`sword`,i),[[0,[.05,-.25,.62,.1,1,.3,0,-.3,1,0]],[.3,[.3+v,.52-v*.5,.12,u?-.9:-.15,.75,u?-.3:-.75,0,.7,.75,-.38]],[.4,[.32+v,.56-v*.5,.1,u?-1:-.15,.6,u?-.35:-.9,0,.8,.6,-.42]],[.56,[-.4,-.05,.86,.3,.2,1,.3,-1,.1,.3]],[.68,[-.75,-.55,.52,.9,-.35,.55,.2,-.9,-.3,.42]],[1,[.05,-.25,.62,.1,1,.3,0,-.3,1,0]]]);h(`l`,.3,.18+.1*_8(e[9])),g(.12+.18*g8(0,e[9])),_(e[9]*.8),n===`shield`?(o(`l`,f(`l`,-.1,-.18,.62),Y(.9,-.7,0),Y(-1,.15,.25),Y(0,0,-1)),s(`l`,1.1)):(o(`l`,f(`l`,.45,-.3,.45),Y(.8,-.8,-.3),Y(.2,.6,.7),Y(-.3,0,1)),s(`l`,.3)),p(`r`,f(`r`,e[0],e[1],e[2]),Y(e[3],e[4],e[5]),Y(e[6],e[7],e[8]))}else if(e===`bow`){let e=yx(`bow`,i),t=Cx(e);h(`l`,.24,.06),_(-.75),a(`head`,gx,.35),p(`l`,Y(c.x*.1,c.y+.02*l,c.z+.98*l),gx,Y(0,0,1),1);let n=Y(-c.x*(u?2.1:.9),c.y+(u?-.1:.07)*l,c.z+.06*l);o(`r`,Y(-c.x*.25,c.y+.02*l,c.z+.62*l).lerp(n,t),Y(-1,.1,-.3),Y(.15,0,1),Y(.9,-.2,0)),s(`r`,e>.7&&e<.86?.35:1.05)}else if(e===`spear`){let[e,t]=_x(yx(`spear`,i),[[0,[0,0]],[.25,[-.28,-.25]],[.45,[.34,.35]],[.6,[.32,.3]],[1,[0,0]]]);h(`l`,.34,.2+.15*g8(0,t)),g(.16+.15*g8(0,t)),_(-.25-t*.5);let n=Y(.12,.06,1).normalize();p(`r`,f(`r`,-.2,-.52,.1+e),n,Y(0,-1,0)),p(`l`,f(`r`,-.2,-.52,.1+e).addScaledVector(n,.62*l),n,Y(0,-1,0))}else if(e===`punch`){let e=i/vx.punch*m8,t=g8(0,f8(e))**3,n=g8(0,-f8(e))**3;h(`l`,.24,.2+.03*f8(i*9)),g(.14),_((t-n)*.45),d((e,r)=>{let i=r<0?t:n;o(e,f(e,-.18+v*.5*(1-i)-.18*i,.02+.02*i-(u?.25:0),.42+.56*i),Y(r*.7,-1,0),Y(-r*.1,.25*(1-i),1),Y(-r*(1-i),-i,0).normalize()),s(e,1.35)})}else if(e===`cheer`){let e=f8(i*7);h(`l`,.05,.12*_8(f8(i*3.5))),g(-.08,.2),d((t,r)=>{let i=f(t,.22+v+.05*e*r,.8+.12*e,.12);t===`r`&&n?p(`r`,i,Y(-.1+.12*e,1,.1),Y(0,0,1)):(o(t,i,Y(r,-.4,-.2),Y(r*.12,1,.05),Y(0,0,1)),s(t,1.3))})}else if(e===`dig`||e===`chop`){let t=e===`dig`,n=dx(`hoe`,u),[a,o]=_x(yx(e,i),[[0,[.35,.1]],[.36,[1,-.12]],[.44,[1,-.14]],[.62,[0,1]],[.74,[0,1]],[1,[.35,.1]]]);h(`l`,.26,t?.12+.24*g8(0,o):.14+.1*g8(0,o)),g((t?u?.62:.95:.36)*o+.06,.25),r.root.updateMatrixWorld(!0);let s=r.root.worldToLocal(r.bones.upperarm_r.getWorldPosition(Y())),c=l/.52,d=Y(0,s.y-(t?u?.66:.82:.6)*l,s.z+(t?.5:.62)*l),f=Y(-.04*l,s.y+(u?.42:.55)*l,s.z+(u?.6:.3)*l),p=d.clone().lerp(f,a),_=wx(r),v=t?Math.acos(g8(-1,h8(.2,-(d.y-_)/(.86*c*n)))):1.92,y=v+(-.75-v)*a;m(p,Y(0,p8(y),f8(y)),t?.5:.36,Y(0,-f8(y),p8(y)))}else if(e===`hammer`){let[e]=_x(yx(`hammer`,i),[[0,[.2]],[.45,[1]],[.7,[0]],[.8,[.08]],[1,[.2]]]);h(`l`,.14,.1),g(.2+.1*(1-e),.1);let t=1.5-1.75*e;p(`r`,Y(-c.x*.55-v*.4*l*e,b+(.12+.75*e)*l,x-(.34+.2*e)*l),Y(.05,p8(t),f8(t)),Y(0,-f8(t),p8(t))),o(`l`,Y(c.x*1.05,b+.24*l,x-.16*l),Y(1,-.5,-.2),Y(-.75,-.25,.55),Y(-.2,-1,0)),s(`l`,.75)}else if(e===`sweep`){let e=f8(i*3.4),t=l/.52,n=.92*t*dx(`broom`,u);h(`l`,.16,.12),g(.34,.15),_(.16*e),r.root.updateMatrixWorld(!0);let a=r.root.worldToLocal(r.bones.upperarm_r.getWorldPosition(Y())),o=Y(-c.x*.35+.1*l*e,a.y-.68*l,a.z+.5*l),s=o.y-wx(r),d=(.1+.34*e)*t;m(o,Y(d,-h8(s,n*.98),Math.sqrt(g8(.02,n*n-d*d-s*s))),.62,Y(0,-.2,1),!0)}else if(e===`stir`){let e=i*2.6;g(.16,-.4),p(`r`,Y(-.45*l+.12*l*p8(e),b+1.2*l,x-.12*l+.11*l*f8(e)),Y(.12-.12*p8(e),1,-.22-.1*f8(e)),Y(.25,0,1)),a(`head`,gx,.08*f8(i*.7))}else if(e===`cut`){let e=_8(f8(i*7)),t=.12*f8(i*.8);g(.24,-.5),p(`r`,Y(-c.x*.62+t*l*.5,b+(.14+.16*e)*l,x-.2*l),Y(.5,-.02+.2*e,.86),Y(.1,-1,.1)),o(`l`,Y(c.x*.62,b+.15*l,x-.14*l),Y(1,-.5,-.2),Y(-.7,-.3,.65),Y(-.1,-1,-.1)),s(`l`,.6)}else if(e===`roll`){let e=.13*f8(i*4.2);g(.26+.05*f8(i*4.2),-.4),d((t,n)=>{o(t,Y(n*.3*l,b+.17*l,x-.2*l+e*l),Y(n,-.45,-.3),Y(-n*.15,-.12,1),Y(0,-1,0)),s(t,.35)})}else if(e===`clap`){let e=.5+.5*p8(i*9);d((t,n)=>{o(t,Y(n*(.05+.34*e)*l,c.y-.42*l,c.z+.72*l),Y(n,-.7,-.1),Y(-n*.05,.75,.75),Y(-n,0,0)),s(t,.06)}),a(`head`,hx,-.04),a(`spine_02`,hx,.03*e)}else if(e===`cry`||e===`think`||e===`phone`||e===`salute`||e===`afraid`){let t=f8(i*8.4)*g8(0,f8(i*2.1));e===`cry`?(g((u?.42:.3)+.03*t,-.9),a(`spine_03`,hx,.02*t)):e===`think`?(a(`head`,hx,.08+.03*f8(i*.8)),a(`head`,gx,.12*f8(i*.5)),a(`neck_01`,hx,.04)):e===`phone`?(a(`head`,gx,.1*f8(i*.6)),a(`spine_02`,gx,.04*f8(i*.7))):e===`afraid`&&(h(`r`,.12,.16),g(-.12,.3),a(`spine_02`,gx,.012*f8(i*31)),a(`head`,gx,.05*f8(i*27)*_8(f8(i)))),r.root.updateMatrixWorld(!0);let n=r.eye.clone().sub(r.rest.head),f=(e,t,i)=>r.root.worldToLocal(r.bones.head.localToWorld(n.clone().add(Y(e,t,i).multiplyScalar(u?2.2*l/.52:1)))),m=.012*l*f8(i*29);e===`cry`?d((e,t)=>{o(e,u?f(t*.075,-.05,.1):f(t*.055,-.065,.065),Y(t,-1,.1),Y(-t*.25,1,0),Y(0,0,-1)),s(e,.25)}):e===`think`?(o(`r`,f(-.03,-.17,.05),Y(-.5,-1,.2),Y(.45,.9,0),Y(.3,0,-1)),s(`r`,.9),o(`l`,Y(-.02*l,c.y-.68*l,c.z+.42*l),Y(1,-.6,-.3),Y(-1,.05,.1),Y(0,-.3,-1)),s(`l`,.4)):e===`phone`?p(`r`,u?f(-.15,-.12,.03):f(-.1,-.045,-.085),u?Y(-.35,1,-.1):Y(.12,1,-.28),Y(-.1,.25,1).normalize(),.75):e===`salute`?(o(`r`,u?f(-.15,-.03,.06):f(-.15,0,0),Y(-1,-.25,.1),Y(.7,.45,.4),Y(.25,-.75,.45)),s(`r`,.02,0)):d((e,t)=>{let n=f(t*.12,-.17,.13);n.x+=m*t,n.y+=.008*l*f8(i*33+t),o(e,n,Y(t*.8,-1,-.1),Y(-t*.2,1,.1),Y(-t*.2,0,1)),s(e,.3)})}else(e===`read`||e===`drum`)&&Sx(e===`read`?`book`:`belly`,t)}function Sx(e,t,n=!0){let{h:r,t:i,turn:a,reach:o,fingers:s,sh:c,L:l,toon:u}=t;if(e===`fist`)o(`r`,Y(-(c.x+.12*l),c.y-.52*l,c.z+.5*l),Y(-.6,-1,-.4),Y(.1,0,1),Y(1,0,0)),s(`r`,1.15);else if(e===`head`){r.root.updateMatrixWorld(!0);let e=r.root.worldToLocal(Tx(r));o(`r`,Y(e.x-(u?.62:.4)*l,e.y+(u?-.35:.05)*l,e.z+.1*l),Y(-1,-.2,.1),Y(.35,1,0),Y(1,-.2,0).normalize()),s(`r`,.35)}else if(e===`book`){a(`neck_01`,hx,.16+.02*f8(i*.9)),a(`head`,hx,.14),a(`head`,gx,.07*f8(i*1.1));for(let[e,t]of[[`l`,1],[`r`,-1]])o(e,Y(t*.24*l,c.y-.52*l,c.z+.62*l),Y(t,-1,-.2),Y(-t*.45,.35,.8),Y(-t*.35,.9,-.35).normalize()),s(e,.35)}else{let e=l/.52,t=r.rest.spine_01.y+(u?.04:.02)*e;for(let[r,a]of[[`l`,1],[`r`,-1]]){let l=n?.5+.5*f8(i*10+(a>0?0:m8)):.9;o(r,Y(a*(.33+.14*l)*e,t+.1*e,c.z+.2*e),Y(a,-.6,-.5),Y(-a*(.35-.25*l),-.25,.9),Y(-a,0,0)),s(r,.12)}}}var Cx=e=>e<.12?0:e<.5?v8((e-.12)/.38):e<.7?1:e<.88?1.08:1.08*(1-v8((e-.88)/.12));function wx(e){e.root.updateMatrixWorld(!0);let t=1e9;for(let n of[`foot_l`,`foot_r`,`ball_l`,`ball_r`])t=h8(t,e.root.worldToLocal(e.bones[n].getWorldPosition(Y())).y-(e.rest[n].y-e.floor));return t}function Tx(e){let t=e.rest.head,n=e.spec.toon?t.y*1.583984375:e.floor+e.tall;return e.bones.head.localToWorld(Y(0,n-t.y+(e.spec.extras?.includes(`turban`)?.045*e.tall:0),e.spec.toon?0:-.005))}var Ex={stir:{base:()=>{let e=new J;return e.box(K(`plaster`,{color:`#c08a68`,rep:2,bump:1.5}),1.05,1,.62,0,.5,0),e.done()},top:()=>{let e=cb(`stove`);return e.position.y=-.02,e}},gas:{base:()=>{let e=new J;return e.box(q(`#5f8f86`,.55),1.05,.96,.58,0,.52,0).box(q(`#efe8dc`,.25),1.1,.05,.64,0,.99,0),e.done()},top:()=>{let e=new J,t=q(`#c9ccce`,.28,.85),n=q(`#3a3d40`,.5,.6);e.box(q(`#16181b`,.2,.4),.8,.05,.42,0,.025,0);for(let t of[-.21,.21]){e.add(new Eu(.1,.009,8,28),n,t,.075,0,0,m8/2);for(let n=0;n<12;n++)e.ball(q(`#4f8dff`,.5,0,2),.009,t+p8(n*m8/6)*.07,.066,f8(n*m8/6)*.07,1.5,8);for(let r of[0,m8/2])e.box(n,.24,.012,.012,t,.082,0,r)}e.lathe(t,[[0,0],[.12,0],[.14,.03],[.14,.15],[.152,.16],[.134,.15],[.134,.02],[0,.015]],-.21,.09,0,36).cyl(q(`#d9922f`,.4),.133,.133,.006,-.21,.19,0,30).lathe(t,[[0,0],[.12,0],[.15,.05],[.155,.05],[.12,-.005]],.21,.09,0,34);let r=e.done(!1);return r.add(u8(-.21,.26,0,.5)),r}},cut:{base:e5,top:()=>{let e=new J;e.box(nx(),1.15,.045,.62,0,-.022,0).box(K(`wood`,{color:`#ffdcae`,rep:.5}),.4,.025,.26,0,.0125,-.03);for(let t=0;t<7;t++)e.cyl(q(`#e0872a`,.5),.02,.02,.012,-.13+t%4*.045,.032,-.09+t*37%5*.014,14);return e.cyl(q(`#e0872a`,.5),.014,.024,.17,.1,.045,-.06,14,0,m8/2+.05),e.lathe(E8(),[[0,0],[.09,0],[.15,.07],[.145,.07],[.085,.01],[0,.01]],.4,0,.08,30),lx(e,.4,.03,.08,.11),lx(e,-.4,0,.1,.12),e.done()}},roll:{base:e5,top:()=>{let e=new J,t=q(`#ecd9ae`,.9);e.box(nx(),1.15,.045,.62,0,-.022,0).cyl(K(`wood`,{color:`#ffdcae`,rep:.5}),.2,.2,.03,0,.015,-.06,40).cyl(t,.145,.15,.008,0,.034,-.06,36);for(let n=0;n<5;n++)e.ball(t,.036,.34+n%3*.075,.03,.02+Math.floor(n/3)*.08,.85,16);for(let t=0;t<6;t++)e.cyl(q(t%2?`#d9b36c`:`#e4c484`,.9),.13,.13,.008,-.38+t%3*.008,.005+t*.009,.05+t%2*.01,32);return e.done()}},hammer:{base:()=>{let e=new J;return e.cyl(K(`bark`,{rep:.8,bump:3}),.27,.3,1,0,.5,0,26),e.done()},top:()=>cb(`anvil`)},chop:{top:()=>{let e=new J,t=K(`bark`,{rep:.8,bump:3}),n=q(`#d3a876`,.9);e.cyl(t,.24,.28,.42,0,.21,0,24).cyl(n,.235,.235,.012,0,.423,0,24).cyl(t,.075,.08,.3,0,.575,0,16).cyl(n,.073,.073,.008,0,.727,0,16);for(let n=0;n<6;n++)e.cyl(t,.06,.065,.42,.5+n%3*.13+(n>2?.06:0),.065+Math.floor(n/3)*.11,.05,12,m8/2);return e.done()}},dig:{top:()=>{let e=new J,t=q(`#5f4029`,1),n=q(`#74502f`,1);for(let r=0;r<34;r++){let i=r*2.4,a=.075*Math.sqrt(r);e.add(new vc(.03+r%5*.012,0).scale(1.2,.7,1),r%2?t:n,p8(i)*a*1.2,.01,.12+f8(i)*a*.6,i,r)}return e.done()}}};function e5(){let e=new J;for(let t of[-.52,.52])for(let n of[-.26,.26])e.box(rx(),.06,1,.06,t,.5,n);return e.box(rx(),1.04,.1,.04,0,.9,.26).box(rx(),1.04,.03,.5,0,.25,0),e.done()}var t5=e=>{e&&(e.removeFromParent(),e.traverse(e=>{e.isMesh&&e.geometry.dispose()}))},n5=e=>{let t=new J;return e(t),t.done(!1)};function r5(e,t,n,r,i=``,a=``){let o=t.userData.gear||={front:``,tool:``,ticks:[]},s=n===`stir`&&b8.includes(a)?`gas`:Object.hasOwn(Ex,n)?n:``,c=px(n,i),l=e.rest,u=l.lowerarm_l.distanceTo(l.upperarm_l)+l.hand_l.distanceTo(l.lowerarm_l),d=u/.52,f=l.upperarm_l;if(o.front!==s&&(t5(o.stand),o.stand=o.base=void 0,o.ticks=[],o.front=s,s)){let e=Ex[s],n=o.stand=new sn,r=e.top();r.name=`top`,n.add(r),e.base&&n.add(o.base=e.base()),n.traverse(e=>{e.userData.tick&&o.ticks.push(e.userData.tick)}),t.add(n)}if(o.stand){let t=bx[n],i=t?f.y+t[0]*u-e.floor:0;o.stand.scale.setScalar(d),o.stand.position.set(0,0,f.z+(t?t[1]:s===`chop`?1.55:1.45)*u),o.stand.getObjectByName(`top`).position.y=i/d,o.base&&(o.base.scale.y=g8(.05,i/d-.02)),o.ticks.forEach(e=>e(r)),s===`dig`&&(o.stand.position.z=f.z+(e.spec.toon?1.85:2)*u)}if(o.tool!==c&&([o.r,o.l,o.arrow,...o.line||[]].forEach(t5),o.r=o.l=o.arrow=o.line=void 0,o.tool=c,c)){let e=cx[c];o.r=n5(e.make),t.add(o.r),e.left&&(o.l=n5(e.left),t.add(o.l)),e.fit===`bow`&&(o.line=[0,1].map(()=>n5(e=>{e.cyl(q(`#efe8d6`,.8),.0025,.0025,1,0,.5,0,5)})),o.arrow=n5(e=>{e.cyl(nx(),.006,.006,.74,0,.37,0,8).add(new gc(.014,.05,10),E8(),0,.765,0);for(let t=0;t<3;t++)e.box(q(`#b8342c`,.9),.002,.1,.03,f8(t*2.09)*.016,.07,p8(t*2.09)*.016,t*2.09)}),t.add(...o.line,o.arrow))}if(!o.r)return!!o.stand;e.root.updateMatrixWorld(!0),t.updateWorldMatrix(!0,!1);let p=cx[c].fit,m=d*(p===`pole`?dx(c,!!e.spec.toon):e.spec.toon?1.12:1),h=t.getWorldQuaternion(new de).invert(),g=n=>t.worldToLocal(e.bones[n].getWorldPosition(Y())),_=new de,v=(t,n)=>n.clone().applyQuaternion(e.bones[t].getWorldQuaternion(_)).applyQuaternion(h),y=t=>{let n=`hand_`+t,r=l[`middle_01_`+t].clone().sub(l[n]).normalize(),i=l[`index_01_`+t].clone().sub(l[`pinky_01_`+t]),a=i.addScaledVector(r,-i.dot(r)).normalize(),o=t===`r`?r.clone().cross(a):a.clone().cross(r),s=v(n,r),c=v(n,a),u=v(n,o).negate();return{f:s,up:c,palm:u,at:g(`middle_01_`+t).addScaledVector(u,(e.spec.toon?.028*x8(e.spec):.03)*m).addScaledVector(s,(e.spec.toon?.012*x8(e.spec):-.012)*m)}},b=(e,t,n,r)=>{n=n.clone().normalize();let i=r.clone().addScaledVector(n,-r.dot(n)).normalize();e.position.copy(t),e.quaternion.setFromRotationMatrix(new B().makeBasis(n.clone().cross(i),n,i)),e.scale.setScalar(m)},x=y(`r`),S=y(`l`),C=S8(n);if(o.l){let e=Y(0,.05,1);b(o.l,C?S.at.clone().add(Y(0,0,.05*m)):S.at.clone().add(Y(.05*m,0,0)),gx,C?e:Y(1,0,.15))}if(p===`pole`&&C&&n!==`cheer`){let e=n===`spear`?S.at.clone().sub(x.at):x.at.clone().sub(S.at);b(o.r,x.at,e,n===`spear`?gx:x.f)}else if(p===`fist`||p===`pole`)b(o.r,x.at,C?x.up:x.up.clone().lerp(gx,.6),x.f);else if(p===`down`)b(o.r,x.at,C?x.up.clone().negate():x.up,x.f);else if(p===`flat`){let t=S.at.clone().add(x.at).multiplyScalar(.5);C?t.y=f.y-e.floor+bx.roll[0]*u+.062*m:t.copy(x.at),o.r.position.copy(t),o.r.rotation.set(C?f8(r*4.2)*2.5:0,0,C?0:m8/2),o.r.scale.setScalar(m)}else if(p===`book`)o.r.position.copy(S.at.clone().add(x.at).multiplyScalar(.5)).add(Y(0,(e.spec.toon?x8(e.spec)>1?.1:.045:.015)*m,.02*m)),o.r.rotation.set(.62,0,0),o.r.scale.setScalar(m);else if(p===`belly`){let t=g(`spine_01`);o.r.position.set(t.x,t.y+.02*d,f.z+(e.spec.toon?.34:.31)*d),o.r.rotation.set(0,0,.1),o.r.scale.setScalar(d)}else if(p===`head`){let n=t.worldToLocal(Tx(e));o.r.position.copy(n).add(Y(0,(e.spec.toon?.03:-.012)*d,0)),o.r.quaternion.copy(e.bones.head.getWorldQuaternion(_)).premultiply(h).slerp(new de,.6),o.r.scale.setScalar(d*(e.spec.toon?1.75:1))}else{let e=Y(C?0:.2,0,1),t=yx(`bow`,r),n=C&&t>.1&&t<.7,i=C?S:x;b(o.r,i.at,C?gx:i.up.clone().lerp(gx,.6),e),o.r.updateMatrix();let a=[.62,-.62].map(e=>Y(0,e,-.17).applyMatrix4(o.r.matrix)),s=n?x.at:Y(0,0,-.17).applyMatrix4(o.r.matrix);o.line.forEach((e,t)=>{let n=s.clone().sub(a[t]);e.position.copy(a[t]),e.quaternion.setFromUnitVectors(gx,n.clone().normalize()),e.scale.set(1,n.length(),1)});let c=C&&t>=.7&&t<.84,l=o.arrow;if(l.visible=n||c,l.visible){let e=S.at.clone().add(Y(-.012*m,.02*m,0)).sub(n?x.at:Y(S.at.x,S.at.y,S.at.z-.5)).normalize();l.quaternion.setFromUnitVectors(gx,n?e:Y(0,0,1)),l.scale.setScalar(m),l.position.copy(n?x.at:S.at.clone().add(Y(0,.02*m,-.4*m+(t-.7)*vx.bow*26)))}}return!0}var i5=e=>{let t=e?.userData.gear;return t?[t.r,t.l,t.arrow].filter(e=>!!e):[]},a5=(e=0,t=0,n=0)=>new R(e,t,n),{sin:o5,cos:s5,PI:c5,max:l5,min:u5,abs:d5,floor:f5,sqrt:p5,exp:m5}=Math,h5=(e,t,n)=>(n=l5(0,u5(1,(n-e)/(t-e))))*n*(3-2*n),g5=(e,t,n)=>e+(t-e)*n,_5=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},v5=(e,t=e)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},y5=class{t;constructor(e,t,n,r=.1,i){let a=[];for(let o=0;o<t.length;o+=3){let s=[0,1,2].map(e=>n?n[t[o+e]]:t[o+e]);if(!i||s.every(i))for(let t of s)a.push(e[t*3]*r,e[t*3+1]*r,e[t*3+2]*r)}this.t=new Float32Array(a)}out(e,t,n=9){let r=this.t,i=0;for(let a=0;a<r.length;a+=9){let o=r[a],s=r[a+1],c=r[a+2],l=r[a+3]-o,u=r[a+4]-s,d=r[a+5]-c,f=r[a+6]-o,p=r[a+7]-s,m=r[a+8]-c,h=t.y*m-t.z*p,g=t.z*f-t.x*m,_=t.x*p-t.y*f,v=l*h+u*g+d*_;if(d5(v)<1e-12)continue;let y=e.x-o,b=e.y-s,x=e.z-c,S=(y*h+b*g+x*_)/v;if(S<-1e-4||S>1.0001)continue;let C=b*d-x*u,w=x*l-y*d,T=y*u-b*l,E=(t.x*C+t.y*w+t.z*T)/v;if(E<-1e-4||S+E>1.0001)continue;let D=(f*C+p*w+m*T)/v;D>i&&D<n&&(i=D)}return i}};function b5(e,t,n,r=!1){let i=0,a=a5(),o=a5();for(let e=0;e+1<t.length;e++)for(let r=0;r+1<t[e].length;r++)a.copy(t[e][r+1]).sub(t[e][r]).cross(o.copy(t[e+1][r]).sub(t[e][r])),i+=a.dot(o.copy(t[e][r]).sub(Array.isArray(n)?n[e]:n||a5(t[e][r].x,t[e][r].y,t[e][r].z-1)));let s=i<0!==r,c=e.pos.length/3,l=t[0].length;t.forEach((n,r)=>n.forEach((n,i)=>{e.pos.push(n.x,n.y,n.z),e.uv.push(i/(l-1),r/(t.length-1))}));for(let n=0;n+1<t.length;n++)for(let t=0;t+1<l;t++){let r=c+n*l+t,i=c+n*l+(t+1)%l,a=r+l,o=i+l;s?e.tri.push(r,a,i,i,a,o):e.tri.push(r,i,a,i,o,a)}}function x5(e,t,n,r=6,i=0,a=!1){let o=a5(.13,.2,1),s=t.map((e,s)=>{let c=t.length,l=t[a?(s+c-1)%c:l5(0,s-1)],u=t[a?(s+1)%c:u5(c-1,s+1)].clone().sub(l).normalize(),d=u.clone().cross(o).normalize(),f=u.clone().cross(d);return Array.from({length:r+1},(t,a)=>{let o=a/r*2*c5,c=n*(i?1+.3*o5(o*2+s*i):1);return e.clone().addScaledVector(d,s5(o)*c).addScaledVector(f,o5(o)*c)})});a&&s.push(s[0]),b5(e,s,a?[...t,t[0]]:t)}function S5(e,t,n=5){let r=[],i=e*(n===5?.4:.5),a=t=>{let r=t/n*c5+c5/2,a=t%2?i:e;return[s5(r)*a,o5(r)*a,0]};for(let e=0;e<n*2;e++)r.push(0,0,t,...a(e),...a(e+1));let o=new fi;return o.setAttribute(`position`,new W(r,3)),o}function C5(e,t,n){t.applyMatrix4(n);let r=e.pos.length/3,i=t.attributes.position,a=t.attributes.uv;for(let t=0;t<i.count;t++)e.pos.push(i.getX(t),i.getY(t),i.getZ(t)),e.uv.push(a?a.getX(t):0,a?a.getY(t):0);let o=t.index;for(let t=0,n=o?o.count:i.count;t<n;t++)e.tri.push(r+(o?o.getX(t):t));t.dispose()}function w5(e,t,n,r,i,a,o=!0){let s=new Float32Array(e*e*3).fill(NaN);for(let c=0;c<n.length;c+=3){let[l,u,d]=[0,1,2].map(a=>{let s=n[c+a],l=r[s]*3;return[i[s*2]*e,(o?1-i[s*2+1]:i[s*2+1])*e,t[l]/10,t[l+1]/10,t[l+2]/10]});if(a&&!a(l[2],l[3],l[4]))continue;let f=(u[0]-l[0])*(d[1]-l[1])-(d[0]-l[0])*(u[1]-l[1]);if(!(d5(f)<1e-9))for(let t=l5(0,f5(u5(l[1],u[1],d[1])-1.5));t<=u5(e-1,l5(l[1],u[1],d[1])+1.5);t++)for(let n=l5(0,f5(u5(l[0],u[0],d[0])-1.5));n<=u5(e-1,l5(l[0],u[0],d[0])+1.5);n++){let r=n+.5-l[0],i=t+.5-l[1],a=(r*(d[1]-l[1])-i*(d[0]-l[0]))/f,o=(i*(u[0]-l[0])-r*(u[1]-l[1]))/f,c=1-a-o,p=(t*e+n)*3,m=-1.5/p5(d5(f));if(!(c<m||a<m||o<m||(c<0||a<0||o<0)&&s[p]===s[p]))for(let e=0;e<3;e++)s[p+e]=c*l[2+e]+a*u[2+e]+o*d[2+e]}}return s}var T5=null,E5=1024;function e7(){if(T5)return T5;let e=v5(E5).getContext(`2d`),t=_5(21);e.fillStyle=`#000`,e.fillRect(0,0,E5,E5),e.strokeStyle=`#fff`,e.lineCap=`round`;let n=(t,n,r=1.7)=>{for(let i of[0,.17]){e.lineWidth=i?t*.045:t*.075,e.beginPath();for(let a=0;a<=50;a++){let o=a/50,s=o*r*2*c5,c=t*(1-o*.86)*(1-i);e.lineTo(n*s5(s)*c,o5(s)*c)}e.stroke()}};for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=(i+(r&1?.5:0))*E5/4+60+t()*40,o=r*E5/4+110+t()*40;for(let[t,s]of[[0,0],[E5,0],[-1024,0],[0,E5],[0,-1024]]){e.save(),e.translate(a+t,o+s),e.rotate(((i*7+r*3)%5-2)*.13);let c=i+r&1?1:-1;n(46,c),e.translate(c*62,22),n(34,-c),e.translate(-c*128,8),n(30,c),e.lineWidth=3.4;for(let t of[0,9])e.beginPath(),e.moveTo(-c*20,38+t),e.bezierCurveTo(c*40,60+t,c*90,10+t,c*176,34+t),e.stroke();e.restore()}}return T5=e.getImageData(0,0,E5,E5).data}var t7=(e,t,n)=>{let r=f5((t-f5(t))*E5);return e[(f5((n-f5(n))*E5)*E5+r)*4]/255},n7=null;function r7(){if(n7)return n7;let e=v5(256),t=e.getContext(`2d`),n=_5(4),r=Array.from({length:420},()=>[n()*256,n()*256]),i=t.createImageData(256,256);for(let e=0;e<65536;e++){let t=e%256,n=f5(e/256),a=1e9,o=1e9;for(let[e,i]of r){let r=d5(e-t),s=d5(i-n);r=u5(r,256-r),s=u5(s,256-s);let c=r*r+s*s;c<a?(o=a,a=c):c<o&&(o=c)}let s=120+110*u5(1,(p5(o)-p5(a))/5);i.data.set([s,s,s,255],e*4)}return t.putImageData(i,0,0),n7=e}var i7=(e,t,n=0)=>{let r=new lc(e);return t&&(r.colorSpace=S),r.anisotropy=8,n&&(r.wrapS=r.wrapT=at,r.repeat.set(n,n)),r},a7={sheen:.22,sheenRoughness:.55,sheenColor:new U(`#4a556e`)},o7=()=>new URL(`lib/humans/`,document.baseURI).href,s7=new Map,c7=new Map,l7=(e,t,n)=>{let r=e.get(t);return r||((r=n()).catch(()=>e.delete(t)),e.set(t,r)),r};async function u7(e){let t=await fetch(o7()+e);if(!t.ok)throw Error(e);return t}var d7=e=>l7(s7,e,async()=>{let t=await u7(e+`.bin`),n=await new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a={},o={f4:Float32Array,u2:Uint16Array,i2:Int16Array,u1:Uint8Array};for(let[e,[t,s,c]]of Object.entries(i.arrays))a[e]=new o[t](n,4+r+s,c);return{meta:i,a}}),f7=e=>l7(c7,e,async()=>createImageBitmap(await(await u7(e+`.webp`)).blob()));function p7(e,t){let n=new Float32Array(e.a.v),r=e.meta.targets,i=e.a.ti,a=e.a.tx,o=(e,t)=>{let o=r[e];if(!(!o||Math.abs(t)<1e-4)){t*=.002;for(let e=o[0],r=o[0]+o[1];e<r;e++){let r=i[e]*3;n[r]+=a[e*3]*t,n[r+1]+=a[e*3+1]*t,n[r+2]+=a[e*3+2]*t}}},s=Math.max(4,Math.min(85,t.age)),c=s<10?[[`baby`,(10-s)/9],[`child`,(s-1)/9]]:s<22?[[`child`,(22-s)/12],[`young`,(s-10)/12]]:[[`young`,1-Math.max(0,(s-26)/54)],[`old`,Math.max(0,(s-26)/54)]],l=t.race[0]+t.race[1]+t.race[2]||1,u=e=>e<0?`min`:`max`;for(let[e,n]of[[`male`,1-t.sex],[`female`,t.sex]])for(let[r,i]of c){let a=n*i;if(a<=0)continue;if([`caucasian`,`asian`,`african`].forEach((n,i)=>o(`race/${n}/${e}/${r}`,a*t.race[i]/l)),r===`baby`){o(`avg/${e}/${r}`,a);continue}let s=Math.abs(t.muscle),c=Math.abs(t.weight);o(`avg/${e}/${r}`,a*(1-s-c)),o(`mus/${u(t.muscle)}/${e}/${r}`,a*s*1.5),o(`wei/${u(t.weight)}/${e}/${r}`,a*c*(t.weight>0?3.4:1.8)),o(`hei/${u(t.height)}/${e}/${r}`,a*Math.abs(t.height)*.24)}let d={...t.face},f=t.sex*(t.age<15?.4:1);for(let[e,t]of[[`jaw`,-.5],[`chinWide`,-.45],[`noseWidth`,-.25],[`noseHump`,-.35],[`eyeSize`,.35],[`lipFull`,.25],[`faceLong`,-.2],[`eyeTilt`,.2]])d[e]=(d[e]||0)+t*f;d.faceFat=(d.faceFat||0)+t.weight*.55;for(let[e,t]of Object.entries(d))t&&o(`face/${e}${t<0?`-`:`+`}`,Math.abs(t));return n}var m7=[];function h7(e,t,n){let r=new Float32Array(e.length);for(let i=0;i<t.length;i+=3){let a=t[i],o=t[i+1],s=t[i+2];n&&(a=n[a],o=n[o],s=n[s]),a*=3,o*=3,s*=3;let c=e[o]-e[a],l=e[o+1]-e[a+1],u=e[o+2]-e[a+2],d=e[s]-e[a],f=e[s+1]-e[a+1],p=e[s+2]-e[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;for(let e of[a,o,s])r[e]+=m,r[e+1]+=h,r[e+2]+=g}for(let e=0;e<r.length;e+=3){let t=Math.hypot(r[e],r[e+1],r[e+2])||1;r[e]/=t,r[e+1]/=t,r[e+2]/=t}return r}var g7=(e,t)=>{let n=new Float32Array(t.length*3);for(let r=0;r<t.length;r++){let i=t[r]*3;n[r*3]=e[i],n[r*3+1]=e[i+1],n[r*3+2]=e[i+2]}return n};function _7(e,t,n=!0){let{ref:r,bary:i,off:a}=e.a,o=r.length/3,s=new Float32Array(o*3),c=e.meta.scale,l=[0,1,2].map(e=>n?c[e]?Math.abs(t[c[e][0]*3+e]-t[c[e][1]*3+e])/c[e][2]:1:0);for(let e=0;e<o*3;e++){let n=Math.floor(e/3)*3,o=e%3;s[e]=t[r[n]*3+o]*i[n]+t[r[n+1]*3+o]*i[n+1]+t[r[n+2]*3+o]*i[n+2]+a[e]*l[o]}return s}var v7=(e,t=e)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},y7=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4,b7=[`#f0cfb4`,`#ddb08c`,`#c8946c`,`#ab7650`,`#8d5a3a`,`#6b4129`,`#4a2c1d`],x7=e=>{let t=Math.max(0,Math.min(1,e))*(b7.length-1),n=Math.min(b7.length-2,Math.floor(t));return new U(b7[n]).lerp(new U(b7[n+1]),t-n)};function S7(e,t=!0,n=0){let r=new et(e);return t&&(r.colorSpace=S),r.anisotropy=8,r.wrapS=r.wrapT=n?at:sc,n&&r.repeat.set(1/n,1/n),e instanceof ImageBitmap&&(r.flipY=!1),r.needsUpdate=!0,r}function C7(e){let t=v7(e.width,e.height);return t.getContext(`2d`).drawImage(e,0,0),t}async function w7(e,t){let n=e.sex>.5?`female`:`male`,r=e.age<38?`young`:e.age<58?`middle`:`old`,i=2048,[a,o,s,c]=await Promise.all([f7(`skin-light-${r}-${n}`),f7(`skin-dark-${r}-${n}`),f7(`mask`),f7(`lips`)]),l=e.lines&&r!==`old`?await Promise.all([f7(`skin-light-old-${n}`),f7(`skin-dark-old-${n}`)]):null,u=v7(i),d=u.getContext(`2d`,{willReadFrequently:!0});if(d.drawImage(a,0,0,i,i),d.globalAlpha=Math.max(0,Math.min(1,(e.skin-.35)*1.1)),d.drawImage(o,0,0,i,i),l){let t=Math.min(1,e.lines),n=d.globalAlpha;d.globalAlpha=t,d.drawImage(l[0],0,0,i,i),d.globalAlpha=n*t,d.drawImage(l[1],0,0,i,i)}d.globalAlpha=1;let f=d.getImageData(0,0,i,i),p=f.data,m=v7(i).getContext(`2d`,{willReadFrequently:!0});m.drawImage(s,0,0,i,i);let h=m.getImageData(0,0,i,i).data;m.globalCompositeOperation=`copy`,m.drawImage(c,0,0,i,i);let g=m.getImageData(0,0,i,i).data,_=0,v=0,y=0,b=0;for(let e=0;e<p.length;e+=3988)p[e]<20||(_+=y7(p[e]),v+=y7(p[e+1]),y+=y7(p[e+2]),b++);let x=x7(e.skin),S=new U(e.hairColor),C=[x.r,x.g,x.b],w=[_/b,v/b,y/b],T=[S.r,S.g,S.b],E=C.map((e,t)=>{let n=new Uint8ClampedArray(256),r=Math.min(3,e/w[t]);for(let e=0;e<256;e++){let t=y7(e)*r;n[e]=255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)}return n}),D=[.8,.95,.4,.66].map(e=>Math.round(e*i)),O=[0,0,0],k=0;for(let e=D[2];e<D[3];e+=5)for(let t=D[0];t<D[1];t+=5){let n=(e*i+t)*4;if(!(p[n]<90)){for(let e=0;e<3;e++)O[e]+=y7(p[n+e])*Math.min(3,C[e]/w[e]);k++}}let A=C.map((e,t)=>Math.max(.6,Math.min(1.25,e*1.05/(O[t]/Math.max(1,k))))**(1/2.3));for(let e=532;e<.8*i;e++)for(let t=1270;t<i;t++){let n=1-oS((Math.hypot((t/i-.88)*1.15,e/i-.53)-.12)/.13);if(n<=0)continue;let r=(e*i+t)*4;for(let e=0;e<3;e++)p[r+e]=Math.min(255,p[r+e]*(1+(A[e]-1)*n))}let j=e.age<15,M=j?0:e.beard===`none`?n===`male`?.1:0:e.beard===`stubble`?.34:.72,ee=j?0:e.beard.startsWith(`beard`)?.72:e.beard===`stubble`?.3:n===`male`?.07:0,N=e.hair===`none`?.08:.8,P=[150,32,44],F=e.lips*.55,te=T.map(e=>255*(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055));for(let e=0;e<p.length;e+=4){let t=Math.max(h[e]/255*M,h[e+1]/255*ee,h[e+2]/255*N),n=g[e]/255*F;for(let r=0;r<3;r++){let i=E[r][p[e+r]];i+=(P[r]*(.55+i/510)-i)*n,p[e+r]=i+(te[r]*.8-i)*t}}return d.putImageData(f,0,0),t?.(d,i),u}async function T7(e,t,n=1){let r=await f7(e),i=v7(r.width,r.height),a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(r,0,0);let o=a.getImageData(0,0,i.width,i.height),s=o.data,c=new U(t).convertLinearToSRGB(),l=[c.r,c.g,c.b];for(let e=0;e<s.length;e+=4)for(let t=0;t<3;t++)s[e+t]=Math.min(255,s[e+t]*l[t]*n+6);return a.putImageData(o,0,0),i}var E7=null;function e9(){if(E7)return E7;let e=v7(128),t=e.getContext(`2d`),n=t.createImageData(128,128);for(let e=0;e<16384;e++){let t=e%128,r=e>>7,i=128+60*Math.sin(t*Math.PI/4)*(((r>>3)+(t>>3))%2?1:.2)+60*Math.sin(r*Math.PI/4)*(((r>>3)+(t>>3))%2?.2:1)+(Math.random()-.5)*40;n.data.set([i,i,i,255],e*4)}return t.putImageData(n,0,0),E7=e}var t9={plain:`ಸರಳ`,stripes:`ಗೆರೆ`,checks:`ಚೌಕಳಿ`,butta:`ಬುಟ್ಟಾ`,flowers:`ಹೂವು`,dots:`ಚುಕ್ಕೆ`};function n9(e,t,n){let r=v7(1024),i=r.getContext(`2d`);i.scale(2,2),i.fillStyle=t,i.fillRect(0,0,512,512),i.fillStyle=n,i.strokeStyle=n;let a=(e,t)=>{for(let n=-1;n<=t;n++)for(let r=-1;r<=t;r++)e((n+(r&1?.5:0))*512/t,(r+.5)*512/t)};if(e===`stripes`)for(let e=0;e<8;e++)i.globalAlpha=.75,i.fillRect(e*64+26,0,9,512);if(e===`checks`){i.globalAlpha=.4;for(let e=0;e<4;e++)i.fillRect(e*128+30,0,44,512),i.fillRect(0,e*128+30,512,44)}return e===`dots`&&a((e,t)=>{i.beginPath(),i.arc(e,t,9,0,7),i.fill()},8),e===`butta`&&a((e,t)=>{i.save(),i.translate(e,t);for(let e=0;e<8;e++)i.rotate(Math.PI/4),i.beginPath(),i.ellipse(0,-17,6,13,0,0,7),i.fill();i.beginPath(),i.arc(0,0,6,0,7),i.fill(),i.restore()},4),e===`flowers`&&a((e,r)=>{let a=.7+((e*7+r*13)%60+60)%60/100;i.save(),i.translate(e,r),i.rotate(e+r),i.scale(a,a),i.globalAlpha=.9;for(let e=0;e<5;e++)i.rotate(Math.PI*.4),i.beginPath(),i.ellipse(0,-20,13,19,0,0,7),i.fill();i.fillStyle=t,i.beginPath(),i.arc(0,0,8,0,7),i.fill(),i.fillStyle=n,i.globalAlpha=.5,i.beginPath(),i.ellipse(38,26,7,20,.9,0,7),i.fill(),i.restore()},4),r}var r9=`#d4a02c`,i9=(e,t,n,r)=>[e,{color:t,edge:n,print:r}],a9={panche:{t:`ಅಂಗಿ, ಪಂಚೆ`,for:`m`,wear:[`shirt`,`panche`],slots:{shirt:i9(`ಅಂಗಿ`,`#e9e4d6`,void 0,`plain`),panche:i9(`ಪಂಚೆ`,`#f4f0e4`,r9,`plain`)}},raitha:{t:`ಅಂಗಿ, ಪಂಚೆ, ಶಲ್ಯ`,for:`m`,wear:[`shirt`,`panche`,`towel`],slots:{shirt:i9(`ಅಂಗಿ`,`#9db7c9`,void 0,`plain`),panche:i9(`ಪಂಚೆ`,`#efe9da`,`#1f6b3a`,`plain`),towel:i9(`ಶಲ್ಯ`,`#2f7d43`,`#e9d9a0`,`plain`)}},kurta:{t:`ಕುರ್ತಾ, ಪೈಜಾಮ`,for:`m`,wear:[`kurta`,`pyjama`],slots:{kurta:i9(`ಕುರ್ತಾ`,`#c46a1d`,r9,`plain`),pyjama:i9(`ಪೈಜಾಮ`,`#f1ece0`,void 0,`plain`)}},jeans:{t:`ಅಂಗಿ, ಜೀನ್ಸ್`,for:`m`,wear:[`shirt`,`jeans`],slots:{shirt:i9(`ಅಂಗಿ`,`#8c2f39`,void 0,`stripes`),jeans:i9(`ಜೀನ್ಸ್`,`#ffffff`)}},tee:{t:`T-shirt, ಜೀನ್ಸ್`,for:`m`,wear:[`tee`,`jeans`],slots:{tee:i9(`T-shirt`,`#2a6f6b`),jeans:i9(`ಜೀನ್ಸ್`,`#ffffff`)}},school:{t:`ಅಂಗಿ, ಚಡ್ಡಿ`,for:`m`,wear:[`shirt`,`shorts`],slots:{shirt:i9(`ಅಂಗಿ`,`#eef2f6`,void 0,`plain`),shorts:i9(`ಚಡ್ಡಿ`,`#26345c`,void 0,`plain`)}},suit:{t:`ಸೂಟು`,for:`m`,wear:[`suit`,`suit-legs`],slots:{suit:i9(`ಸೂಟು`,`#ffffff`),tie:i9(`Tie`,`#a8431f`,`#5b6fa8`)}},officer:{t:`ಸೇನಾಧಿಕಾರಿ uniform`,for:`m`,wear:[`suit`,`suit-legs`],slots:{officer:i9(`Uniform`,`#171b28`,`#a8854c`),inner:i9(`ಒಳ ಅಂಗಿ`,`#18233f`)}},saree:{t:`ಸೀರೆ`,for:`f`,wear:[`blouse`,`saree`,`pallu`],slots:{saree:i9(`ಸೀರೆ`,`#8e1330`,r9,`butta`),blouse:i9(`ರವಿಕೆ`,`#1d5b45`,r9,`plain`)}},kameez:{t:`ಸಲ್ವಾರ್ ಕಮೀಜ್`,for:`f`,wear:[`churidar`,`kameez`,`dupatta`],slots:{kameez:i9(`ಕಮೀಜ್`,`#1f6f8b`,`#f0c75e`,`flowers`),churidar:i9(`ಚೂಡಿದಾರ್`,`#f0e6d2`,`#f0c75e`,`plain`),dupatta:i9(`ದುಪಟ್ಟಾ`,`#f0c75e`,`#1f6f8b`,`plain`)}},langa:{t:`ಲಂಗ ದಾವಣಿ`,for:`f`,wear:[`blouse`,`langa`,`pallu`],slots:{langa:i9(`ಲಂಗ`,`#1b7a4b`,r9,`butta`),blouse:i9(`ರವಿಕೆ`,`#b01e4f`,r9,`plain`),pallu:i9(`ದಾವಣಿ`,`#c92a5e`,r9,`plain`)}},frock:{t:`ಫ್ರಾಕ್`,for:`f`,wear:[`frock`,`churidar`],slots:{frock:i9(`ಫ್ರಾಕ್`,`#e0567a`,`#ffffff`,`dots`),churidar:i9(`ಲೆಗಿಂಗ್ಸ್`,`#ffffff`,`#ffffff`,`plain`)}},teef:{t:`T-shirt, ಜೀನ್ಸ್`,for:`f`,wear:[`tee-f`,`jeans-f`],slots:{"tee-f":i9(`T-shirt`,`#b3476a`),"jeans-f":i9(`ಜೀನ್ಸ್`,`#ffffff`)}}},o9={short02:[`ಸಣ್ಣ ಕೂದಲು`,`m`],swept:[`ಹಿಂದಕ್ಕೆ ಬಾಚಿದ ಕೂದಲು`,`m`],short04:[`ಬೈತಲೆ ಕೂದಲು`,`m`],short01:[`ದಟ್ಟ ಕೂದಲು`,`m`],afro01:[`ಗುಂಗುರು`,`mf`],braid01:[`ಜಡೆ`,`f`],bun:[`ತುರುಬು`,`f`],long01:[`ಉದ್ದ ಕೂದಲು`,`f`],ponytail01:[`Ponytail`,`f`],bob02:[`Bob`,`f`],none:[`ಬೋಳು ತಲೆ`,`mf`]},s9={none:`ಇಲ್ಲ`,stubble:`ಕುರುಚಲು`,tache1:`ಮೀಸೆ`,tache2:`ದೊಡ್ಡ ಮೀಸೆ`,beard1:`ಗಡ್ಡ`,beard2:`ಉದ್ದ ಗಡ್ಡ`},c9={bindi:[`ಬಿಂದಿ`,`f`],tilaka:[`ತಿಲಕ`,`mf`],vibhuti:[`ವಿಭೂತಿ`,`mf`],necklace:[`ಸರ`,`f`],earrings:[`ಜುಮುಕಿ`,`f`],bangles:[`ಬಳೆ`,`f`],flowers:[`ಮಲ್ಲಿಗೆ ಹೂವು`,`f`],turban:[`ಪೇಟ`,`m`]},l9={brown:`ಕಂದು`,brownlight:`ತಿಳಿ ಕಂದು`,green:`ಹಸಿರು`,blue:`ನೀಲಿ`,grey:`ಬೂದು`},u9={toon:`Cartoon`,anime:`Anime`,real:`ನಿಜ ಮನುಷ್ಯ`},d9=e=>e.toon?`toon`:e.anime?`anime`:`real`,f9=e=>({toon:e===`toon`||void 0,anime:e===`anime`||void 0}),p9=[`calm`,`blink`,`smile`,`sad`,`angry`,`surprise`,`fear`,`disgust`,`aa`,`ee`,`oo`,`oh`,`mm`,`ff`],m9=new Set([`teeth`,`tongue`,`lashes`,`brows1`,`brows2`,`brows3`,`brows4`,`tache1`,`tache2`,`beard1`,`beard2`,`bindi`,`tilaka`,`vibhuti`]),h9={braid01:[`hair-cap`,`hair-braid`],bun:[`hair-cap`,`hair-knot`]},g9={"hair-cap":`hair-ponytail01`,"hair-braid":`hair-braid01`,"hair-knot":`hair-braid01`},_9={pyjama:`kurta`,churidar:`kameez`};function v9(e,t,n){let r=new Map,i=-1e9,a=(e,t)=>Math.round(t/.3)*1e3+(e%40+40)%40;for(let e=0;e<t.length;e+=3){let n=t[e],o=t[e+2]-.2,s=Math.round(Math.atan2(n,o)/2/Math.PI*40),c=Math.hypot(n,o);i=Math.max(i,t[e+1]);for(let n of[-1,0,1])for(let i of[-.3,0,.3]){let o=a(s+n,t[e+1]+i);r.set(o,Math.max(r.get(o)||0,c))}}for(let t=0;t<e.length;t+=3){let o=e[t],s=e[t+1],c=e[t+2]-.2,l=Math.max(0,s-i);if(l>.8)continue;let u=Math.hypot(o,c),d=r.get(a(Math.round(Math.atan2(o,c)/2/Math.PI*40),Math.min(s,i)));if(!d||u>d+.6)continue;let f=Math.max(u,d+n-l*.35)/u;if(e[t]=o*f,e[t+2]=c*f+.2,c>.5&&Math.abs(e[t])<.6){let n=oS((i+.8-s)/.5)*.14,r=Math.abs(e[t]);e[t]=Math.sign(o)*(r-n*(1-r/.6))}}}var y9=class{spec;low=!1;root=new sn;bones={};rest={};meshes=[];tall=1.7;floor=0;eye=new R;n=0;skin=null;constructor(e){this.spec=e}async build(e){let t=++this.n,n=await d7(`base`),r=[...(a9[e.outfit]||a9.panche).wear];e.feet===`sandals`&&r.push(`sandals`),e.feet===`shoes`&&r.push(`shoes`);let i=e.age<15,a=[`eyes`,`teeth`,`tongue`,`lashes`,`brows`+e.brows],o=e.hair===`swept`,s=e.outfit===`officer`,c=e.lines||0;e.hair!==`none`&&a.push(...o?[`hair-short04`]:h9[e.hair]||[`hair-`+e.hair]),!i&&/^(tache|beard)/.test(e.beard)&&a.push(e.beard),a.push(...e.extras.filter(e=>c9[e]&&e!==`flowers`));let l=[...r,...a],u=await Promise.all(l.map(d7)),d=p7(n,e),f=JSON.stringify([e.sex>.5,e.age<38?0:e.age<58?1:2,i,e.skin,e.hairColor,e.beard,e.hair===`none`,e.lips,c&&[c,e.age,e.sex,e.weight,e.height,e.muscle,e.race,e.face]]),p=this.skin?.k===f?this.skin:{k:f,t:S7(await w7(e,c?(e,t)=>{let r=_7(u[l.indexOf(`teeth`)],d),i=n.meta.bones.length,[a,o]=n.meta.joints[i],s=new R;for(let e=a;e<a+o;e++)s.add(new R(d[n.a.jv[e]*3],d[n.a.jv[e]*3+1],d[n.a.jv[e]*3+2]));let f=0;for(let e=1;e<r.length;e+=3)f+=r[e];{let i=d,a=n.a.tri,l=n.a.src,u=Float32Array.from(n.a.uv,e=>e/65535),p=s.divideScalar(o*10).setX(Math.abs(s.x)),m=f/(r.length/3)/10,h=c,g=w5(t,i,a,l,u,(e,t,n)=>t>m-.05&&t<p.y+.09&&n>p.z-.05),_=e.getImageData(0,0,t,t),v=_.data,y=p.y,b=p.x,x=(e,t)=>m5(-((e/t)**2)),S=e=>{let t=o5(e*127.1)*43758.5;return t-f5(t)};for(let e=0;e<t*t;e++){let t=g[e*3];if(t!==t)continue;let n=g[e*3+1]-y,r=d5(t),i=.0012*o5(t*210)+7e-4*o5(t*480+2),a=0;for(let[e,o]of[[.041,.85],[.05,1],[.059,.7]])a+=o*.34*x(n-e-.0035*s5(t*55)-i,.0017)*h5(.05,.03,r);a+=.55*x(r-.0085-l5(0,n-.02)*.12,.0019)*h5(.009,.019,n)*h5(.036,.024,n),a+=.2*x(n-.012-.001*s5(t*200),.001)*h5(.011,.006,r);for(let e=0;e<4;e++){let t=(e-1.4)*.34,i=r-b-.019,o=n+.002-t*i;a+=.38*x(o,.001)*h5(0,.004,i)*h5(.017,.007,i)}a+=.6*x(n+.0155-((r-b)/.03)**2*.006,.0011)*h5(.021,.013,d5(r-b)),a+=.4*x(n+.0215+(r-b)*.18-((r-b)/.03)**2*.006,.0014)*h5(.018,.01,d5(r-b));{let t=g[e*3+1],n=(y-.034-t)/(y-.034-(m-.012));n>-.15&&n<1.15&&(a+=(.42*x(r-g5(.0205,.0305,l5(0,n)**.8),.0018)+.3*x(r-g5(.019,.0285,l5(0,n)**.8),.0045))*h5(-.12,.2,n)*h5(1.02,.7,n));let i=t-m;a+=.25*x(r-.031-i*-.12,.0014)*h5(-.03,-.016,i)*h5(.001,-.005,i)}if(a+=.12*S(f5(t*3e3)+f5(n*3e3)*57)*h5(.06,.02,r),(a=u5(1,a*h*.42))<.004)continue;let o=e*4;v[o]*=1-.42*a,v[o+1]*=1-.52*a,v[o+2]*=1-.55*a}e.putImageData(_,0,0)}}:void 0))},m=await Promise.all(l.map(t=>this.paint(t,e))),h=o?(await this.paint(`hair-swept`,e))[0]:null;if(t!==this.n)return!1;let g=n.a.jv,_=n.meta.joints,v=[...n.meta.bones],y=v.findIndex(e=>e[0]===`head`);v.push([`eye_l`,y],[`eye_r`,y]);let b=_.map(([e,t])=>{let n=new R;for(let r=e;r<e+t;r++)n.add(new R(d[g[r]*3],d[g[r]*3+1],d[g[r]*3+2]));return n.divideScalar(t*10)}),x=1e9,S=-1e9;for(let e=1;e<40140;e+=3)x=Math.min(x,d[e]),S=Math.max(S,d[e]);this.floor=x/10-(e.feet===`sandals`?.018:e.feet===`shoes`?.02:0),this.tall=(S-x)/10;let C=v.map(([e],t)=>{let n=new xo;return n.name=e,this.rest[e]=b[t],n});v.forEach(([,e],t)=>{C[t].position.copy(b[t]),e>=0&&(C[t].position.sub(b[e]),C[e].add(C[t]))});let w=new To(C,b.map(e=>new B().makeTranslation(-e.x,-e.y,-e.z))),T=this.meshes,E=[],D=p9.map(e=>{let t=new Float32Array(d.length),[r,i]=n.meta.targets[`look/`+e];for(let e=r;e<r+i;e++)for(let r=0;r<3;r++)t[n.a.ti[e]*3+r]=n.a.tx[e*3+r]*.002;return t}),O=(e,t,n,r,i,a,o,s,c,l,u)=>{let d=new fi,f=g7(t,r);for(let e=0;e<f.length;e++)f[e]/=10;d.setAttribute(`position`,new Cr(f,3)),d.setAttribute(`normal`,new Cr(g7(h7(t,n,r),r),3)),d.setAttribute(`uv`,new Cr(i,2)),d.setAttribute(`skinIndex`,new Cr(new Uint8Array(a),4)),d.setAttribute(`skinWeight`,new Cr(new Uint8Array(o),4,!0)),d.setIndex(new Cr(new Uint16Array(n),1));let p=0;s.forEach((e,t)=>{d.addGroup(p*3,e*3,t),p+=e}),l&&(d.morphTargetsRelative=!0,d.morphAttributes.position=D.map(e=>{let t=g7(l(e),r);for(let e=0;e<t.length;e++)t[e]/=10;return new Cr(t,3)}),d.morphAttributes.normal=D.map(e=>{let i=l(e),a=new Float32Array(t.length);for(let e=0;e<a.length;e++)a[e]=t[e]+i[e];let o=h7(a,n,r),s=h7(t,n,r);for(let e=0;e<o.length;e++)o[e]-=s[e];return new Cr(g7(o,r),3)}));let m=new bo(d,c.length>1||u?c:c[0]);return m.name=e,m.bind(w,new B),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,l&&(m.updateMorphTargets(),p9.forEach((e,t)=>{m.morphTargetDictionary[e]=t})),E.push(m),m},k=new Uint8Array(19158);for(let e of n.a.core)k[e]=1;r.forEach((e,t)=>{for(let e of u[t].a.hide)k[e]=1});let A=n.a.src,j=n.a.tri,M=[];for(let e=0;e<j.length;e+=3)k[A[j[e]]]&&k[A[j[e+1]]]&&k[A[j[e+2]]]||M.push(j[e],j[e+1],j[e+2]);let ee=Float32Array.from(n.a.uv,e=>e/65535),N=new Uint8Array(A.length*4),P=new Uint8Array(A.length*4);for(let e=0;e<A.length;e++)for(let t=0;t<4;t++)N[e*4+t]=n.a.si[A[e]*4+t],P[e*4+t]=n.a.sw[A[e]*4+t];let F=new fd({map:p.t,roughness:.52,bumpMap:p.t,bumpScale:.6+c*.9,specularIntensity:.45,sheen:.25,sheenRoughness:.5,sheenColor:new U(`#ff9a7a`).multiply(x7(e.skin))});xv(F,`skin`);let te=O(`body`,d,new Uint16Array(M),A,ee,N,P,[],[F],e=>e);{let e=D[p9.indexOf(`blink`)],t=new Float32Array(A.length*3).fill(1);for(let n=0;n<A.length;n++){let r=oS((-e[A[n]*3+1]-.008)/.03);r>0&&(t[n*3]=1+.75*r,t[n*3+1]=1+1.15*r,t[n*3+2]=1+1.3*r)}te.geometry.setAttribute(`color`,new Cr(t,3)),F.vertexColors=!0}let ne=u.map(e=>_7(e,d)),re=e=>l.includes(e)?ne[l.indexOf(e)]:null;{let e=re(`teeth`),t=_7(u[l.indexOf(`teeth`)],D[p9.indexOf(`aa`)],!1);for(let n=1;n<e.length;n+=3)e[n]-=.054-.012*oS(-t[n]/.05),e[n-1]*=1-.08*oS((Math.abs(e[n-1])-.06)/.14),e[n+1]-=.02}u.forEach((e,t)=>{let r=e.meta.sewn;if(r===void 0)return;let i=ne[t],a=_7(e,((e,t)=>m7[t]||=p7(e,{sex:t,age:24,height:0,weight:0,muscle:0,race:[.5,.15,.35],face:{}}))(n,r)),o=i.length/3,s=new Float32Array(o),c=e.a.tri,l=e.a.src,u=new Float32Array(i.length);for(let e=0;e<u.length;e++)u[e]=i[e]-a[e];for(let e=0;e<c.length;e++)s[l[c[e]]]+=2;for(let e=0;e<14;e++){let e=new Float32Array(u.length);for(let t=0;t<c.length;t+=3){let n=l[c[t]]*3,r=l[c[t+1]]*3,i=l[c[t+2]]*3;for(let t=0;t<3;t++){let a=u[n+t],o=u[r+t],s=u[i+t];e[n+t]+=o+s,e[r+t]+=a+s,e[i+t]+=a+o}}for(let t=0;t<u.length;t++){let n=s[t/3|0];n&&(u[t]=e[t]/n)}}for(let e=0;e<i.length;e++)i[e]=a[e]+u[e]});for(let[e,t]of[[`shirt`,`panche`],[`shirt`,`shorts`],[`kurta`,`panche`]])re(e)&&re(t)&&v9(re(e),re(t),.16);for(let e of[`pyjama`,`churidar`]){let t=re(e),n=t&&(re(_9[e])||re(`frock`));if(!t||!n)continue;let r=u[l.indexOf(e)],i=h7(t,r.a.tri,r.a.src),a=1e9;for(let e=1;e<n.length;e+=3)a=Math.min(a,n[e]);for(let e=0;e<t.length;e+=3){let n=.16*oS((t[e+1]-a-.2)/.8);for(let r=0;r<3;r++)t[e+r]-=i[e+r]*n}}let I={uv:new Float32Array,i:-1};if(l.forEach((t,n)=>{let r=u[n],i=ne[n],[a,c,l,d]=r.meta.uv,f=r.a.uv,p=new Float32Array(f.length);for(let e=0;e<f.length;e+=2)p[e]=a+f[e]/65535*(l-a),p[e+1]=c+f[e+1]/65535*(d-c);let h=r.a.si,g=r.a.sw;if(t===`eyes`){h=new Uint8Array(h.length),g=new Uint8Array(g.length);for(let e=0;e<r.a.src.length;e++)h[e*4]=v.length-(i[r.a.src[e]*3]>0?2:1),g[e*4]=255}if(/^(panche|raitha|saree|langa|pallu|dupatta|towel|kurta|kameez|frock|blouse|churidar|pyjama|shorts|turban)$/.test(t)){let[e,t]=function(e,t,n,r){let i=0,a=0,o=0;for(let s=0;s<t.length;s+=3){let[c,l,u]=[n[t[s]]*3,n[t[s+1]]*3,n[t[s+2]]*3],[d,f,p]=[t[s]*2,t[s+1]*2,t[s+2]*2],m=r[f]-r[d],h=r[f+1]-r[d+1],g=r[p]-r[d],_=r[p+1]-r[d+1],v=m*_-g*h;if(Math.abs(v)<1e-5)continue;let y=0,b=0;for(let t=0;t<3;t++){let n=e[l+t]-e[c+t],r=e[u+t]-e[c+t];y+=((n*_-r*h)/v)**2,b+=((r*m-n*g)/v)**2}let x=Math.abs(v);i+=x,a+=x*Math.min(3,Math.sqrt(y)),o+=x*Math.min(3,Math.sqrt(b))}return i?[a/i,o/i]:[1,1]}(i,r.a.tri,r.a.src,p);for(let n=0;n<p.length;n+=2)p[n]*=e,p[n+1]*=t}if(o&&t===`hair-short04`){let e=this.rest.head,t=this.rest.eye_l;for(let n=0;n<i.length;n+=3){let r=i[n]/10,a=i[n+1]/10-e.y-.075,o=i[n+2]/10-e.z,s=Math.hypot(r,a,o)||1,c=.12*oS((i[n+1]/10-t.y-.07)/.05);i[n]+=r/s*c*.5,i[n+1]+=a/s*c,i[n+2]+=o/s*c*.6}}if(t===`suit`&&s){for(let e=0;e<i.length;e+=3){let t=this.tall/1.75,n=this.rest.upperarm_l,r=oS(1-Math.hypot(Math.abs(i[e])/10-n.x*.94,i[e+1]/10-n.y-.03*t,(i[e+2]/10-n.z)*.7)/t/.13)*.21*t;i[e]+=Math.sign(i[e])*r*.95,i[e+1]+=r*.55}I.uv=p,I.i=n;let[t,a]=this.army(e);m[n]=[function(e,t,n,r,i,a,o,s,c){let l=matchMedia(`(pointer: coarse)`).matches?1024:2048,u=w5(l,t,n,r,i),d=e7(),f=r7().getContext(`2d`).getImageData(0,0,256,256).data,p=[v5(l),v5(l),v5(l)],m=p.map(e=>e.getContext(`2d`)),h=m.map(e=>e.createImageData(l,l)),g=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),_=g(o),v=g(s),y=g(c),b=(a.head.y-a.pelvis.y)/.62,x=a.neck_01.y;for(let e=0;e<l*l;e++){let t=u[e*3],n=u[e*3+1],r=u[e*3+2],i=e*4;if(t!==t){for(let e=0;e<3;e++)h[0].data[i+e]=_[e];h[0].data[i+3]=h[1].data[i+3]=h[2].data[i+3]=255,h[1].data[i+1]=130,h[2].data[i]=h[2].data[i+1]=h[2].data[i+2]=110;continue}let o=d5(t),s=+(r>a.spine_03.z),c=s*h5(.043*b,.038*b,o)*h5(x+.03,x,n),l=h5(a.upperarm_l.x-.01*b,a.upperarm_l.x+.03*b,o),p=l>.5?t7(d,(r*.6+o*.45)*4.6/b,(n+o*.5)*4.6/b):t7(d,(c>.5?t+.11:o)*4.6/b+.13,(n-x)*-4.6/b+.07),m=s*(1-c)*h5(x-.15*b,x-.13*b,n)*h5(.1*b,.112*b,o),g=p*(l>.5?h5(.45,.6,h5(a.lowerarm_l.x,a.upperarm_l.x,o)+.25):c>.5?.8:l5(m,.35)),S=s*(1-l)*(m5(-(((n-(x-.14*b))/(.0016*b))**2))*h5(.1*b,.112*b,o)),C=f[((f5(n*1100)&255)*256+(f5((t+r)*1100)&255))*4]/255,w=.86+.2*C;for(let e=0;e<3;e++){let t=g5(_[e],v[e],c)*w*(1-.35*S);h[0].data[i+e]=g5(t,y[e]*.82,g*.72)}h[1].data[i]=0,h[1].data[i+1]=255*g5(g5(.5,.42,c)+(1-C)*.2,.42,g),h[1].data[i+2]=255*g*.75;let T=100+C*26+p*(g>.01?90:0)*u5(1,g*2)-S*60;h[2].data[i]=h[2].data[i+1]=h[2].data[i+2]=T,h[0].data[i+3]=h[1].data[i+3]=h[2].data[i+3]=255}m.forEach((e,t)=>e.putImageData(h[t],0,0));let S=i7(p[1],!1);return e({map:i7(p[0],!0),roughnessMap:S,metalnessMap:S,metalness:1,roughness:1,bumpMap:i7(p[2],!1),bumpScale:2.2,...a7,clearcoat:.12,clearcoatRoughness:.45})}(this.mat,i,r.a.tri,r.a.src,p,this.rest,t.color,a.color,t.edge||r9)]}let _=O(t,i,r.a.tri,r.a.src,p,h,g,r.meta.groups.length>1?r.meta.groups:[],r.meta.groups.length>1?m[n]:[m[n][0]],m9.has(t)?e=>_7(r,e,!1):void 0,r.meta.groups.length>1);if(t===`teeth`){let e=-1e9;for(let t=2;t<i.length;t+=3)e=Math.max(e,i[t]);let t=r.a.src,n=new Float32Array(t.length*3);for(let r=0;r<t.length;r++)n.fill(1-.94*oS((e-i[t[r]*3+2]-.05)/.13),r*3,r*3+3);_.geometry.setAttribute(`color`,new Cr(n,3))}if(/^hair-(?!braid|knot)/.test(t)){let e=E[E.length-1],n=e.geometry.attributes.normal,r=e.geometry.attributes.position,i=this.rest.head,a=new R,o=new R;for(let e=0;e<n.count;e++)a.fromBufferAttribute(r,e),a.x-=i.x,a.z-=i.z,a.y=Math.max(0,a.y-i.y-.05),a.normalize(),o.fromBufferAttribute(n,e),o.dot(a)<0&&o.negate(),o.addScaledVector(a,t===`hair-long01`?2:.7).normalize(),n.setXYZ(e,o.x,o.y,o.z)}}),I.i>=0){let t=u[I.i],n=ne[I.i],r=new y5(d,j,A),i=new Set(v.flatMap(([e],t)=>/arm|hand|thumb|index|middle|ring|pinky/.test(e)?[t]:[])),a=n.length/3,o=new Int32Array(a).fill(-1),s=t.a.src;for(let e=0;e<s.length;e++)o[s[e]]=e;let c=e=>{let n=0;for(let r=0;r<4;r++)i.has(t.a.si[o[e]*4+r])&&(n+=t.a.sw[o[e]*4+r]);return n<120},[l,f]=this.army(e),p=function(e,t,n,r){let i=new U(r),a=new U(t),o=()=>i7(r7(),!1,3),s=v5(248,120),c=s.getContext(`2d`),l=_5(5),u=[`#9c1f28`,`#1f3f86`,`#d9d6cc`,`#c9a13a`,`#2c6b46`,`#3b2a5a`,`#6f8fb8`];for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=Array.from({length:4},()=>u[f5(l()*u.length)]);[0,1,2,3,2,1,0].forEach((r,i)=>{c.fillStyle=n[r],c.fillRect(t*62+i*62/7,e*30,9.4,30)}),c.strokeStyle=`#0b0b0f`,c.lineWidth=3,c.strokeRect(t*62,e*30,62,30)}let d=v5(256,512),f=d.getContext(`2d`);f.fillStyle=`#`+i.clone().multiplyScalar(.6).getHexString(),f.fillRect(0,0,256,512),f.fillStyle=`#`+a.clone().multiplyScalar(.7).getHexString(),f.fillRect(92,0,72,512),f.strokeStyle=`#`+i.clone().multiplyScalar(.28).getHexString(),f.lineWidth=5;for(let e=-4;e<20;e++)for(let t of[0,172])f.beginPath(),f.moveTo(t,e*32),f.lineTo(t+84,e*32+44),f.moveTo(t,e*32+44),f.lineTo(t+84,e*32),f.stroke();let p=v5(1024,512),m=p.getContext(`2d`),h=e7(),g=m.createImageData(1024,512),_=a.clone().lerp(new U(`#3a2414`),.45).convertLinearToSRGB(),v=i.clone().convertLinearToSRGB();for(let e=0;e<524288;e++){let t=t7(h,e%1024/640,f5(e/1024)/640)*.75;g.data.set([g5(_.r,v.r,t)*255,g5(_.g,v.g,t)*255,g5(_.b,v.b,t)*255,255],e*4)}m.putImageData(g,0,0);let y=a7;return{gold:e({color:i.clone().multiplyScalar(1.35),metalness:.62,roughness:.34,emissive:i,emissiveIntensity:.05}),silver:e({color:`#a3a7ae`,metalness:.8,roughness:.42}),leather:e({...y,color:new U(`#2a1a12`).lerp(a,.35),roughness:.48,bumpMap:o(),bumpScale:1,clearcoat:.2,clearcoatRoughness:.4}),cloth:e({...y,color:a.clone().multiplyScalar(.9),roughness:.5,bumpMap:o(),bumpScale:.8,clearcoat:.12,clearcoatRoughness:.45}),inner:e({...y,color:n,roughness:.5,bumpMap:o(),bumpScale:.6}),board:e({map:i7(d,!0),metalness:.55,roughness:.42}),cuff:e({map:i7(p,!0),roughness:.44,metalness:.25,bumpMap:i7(p,!1),bumpScale:1.5}),ribbon:e({map:i7(s,!0),roughness:.7})}}(this.mat,l.color,f.color,l.edge||r9),m=function(e){let{suit:t,torso:n,body:r,rest:i}=e,a=e.tall/1.75,o=[],s=(e,t)=>{let n={pos:[],uv:[],tri:[],mat:e,bone:t};return o.push(n),n},c=i.upperarm_l,l=i.neck_01,u=i.spine_03.z,d=i.pelvis.y,f=(e,t,r=.004)=>{let i=n.out(a5(e,t,u),a5(0,0,1));return a5(e,t,u+(i||.1*a)+r)},p=s(`gold`),m=s(`leather`),h=s(`cloth`),g=s(`inner`),_=(e,t,n,o,s,c)=>{let u=a5(0,e,g5(l.z,i.head.z,l5(0,u5(1,(e-l.y)/(i.head.y-l.y)))));return Array.from({length:o+1},(e,i)=>{let l=g5(t,n,i/o),d=a5(o5(l),0,s5(l)),f=r.out(u,d,.13*a)||.06*a;return f=l5(.045*a,u5(.075*a,f)),u.clone().addScaledVector(d,f+s(l)*a).add(a5(0,c(l)*a,0))})},v=(e,t=3)=>{for(let n=0;n<t;n++)e=e.map((t,n)=>n&&n<e.length-1?t.clone().multiplyScalar(2).add(e[n-1]).add(e[n+1]).multiplyScalar(.25):t);return e},y=l.y+.004*a,b=.014,x=e=>h5(1.5,.2,d5(e>c5?e-2*c5:e));{let e=v(_(y,b,2*c5-b,40,()=>.018,e=>-.03*x(e))),t=v(_(y+.03*a,b,2*c5-b,40,()=>.0085,e=>.012-.018*x(e)));b5(g,[e,e.map((e,n)=>e.clone().lerp(t[n],.5)),t],l),x5(p,t,.0016*a),x5(p,[e[0],t[0]],.0014*a),x5(p,[e[40],t[40]],.0014*a)}{let e=v(_(y-.004*a,.52,2*c5-.52,44,e=>.036+.006*x(e),e=>-.012-.05*x(e))),t=v(_(y+.03*a,.52,2*c5-.52,44,e=>.026+.014*x(e),e=>.036-.012*x(e))),n=e.map((e,n)=>e.clone().lerp(t[n],.55).add(a5(e.x,0,e.z-l.z).normalize().multiplyScalar(-.003*a))),r=e=>e.map(e=>e.clone().add(a5(e.x,0,e.z-l.z).normalize().multiplyScalar(-.004*a)));b5(h,[e,n,t],l),b5(h,[r(e),r(n),r(t)],l,!0),x5(p,[e[0],n[0],...t,n[44],e[44]],.0024*a,7)}let S=l.y-.045*a,C=d+.07*a;for(let e of[1,-1]){let t=[];for(let n=0;n<=26;n++){let r=n/26,i=g5(S-.055*a,C,r),o=g5(.036,.03,r)*a,s=g5(.105,.058,r)*a;t.push(Array.from({length:6},(t,n)=>{let c=n/5,l=g5(o,s,c);return f(e*l,i+(1-r)**6*(c-.5)*.022*a,.0075*a+.002*a*o5(c*c5))}))}for(let e of t)for(let t=0;t<2;t++)for(let t=1;t<5;t++)e[t].z=(e[t].z*2+e[t-1].z+e[t+1].z)/4;for(let e=0;e<3;e++)for(let e=1;e<26;e++)for(let n=0;n<6;n++)t[e][n].z=l5(t[e][n].z,(t[e-1][n].z+t[e+1][n].z)/2);b5(h,t),x5(p,[...[...t].reverse().map(e=>e[0]),...t[0].slice(1,5),...t.map(e=>e[5])],.0021*a,6);let n=t[1][4];C5(p,new yu(new hl([new L(-.007,.008),new L(.007,.008),new L(0,-.012)]),{depth:.0015,bevelSize:8e-4,bevelThickness:8e-4,bevelSegments:1}),new B().makeScale(a,a,a).setPosition(n.x-e*.006*a,n.y-.012*a,n.z+.001))}x5(p,Array.from({length:24},(e,t)=>f(0,g5(l.y-.03*a,C,t/23),.0035*a)),.0012*a,5);for(let e=0;e<4;e++){let t=f(0,l.y-(.075+e*.085)*a,.006*a);C5(p,new Tu(.0062*a,12,8),new B().setPosition(t));for(let e of[1,-1])x5(p,[t.clone(),f(e*.008*a,t.y,.005*a),f(e*.018*a,t.y,.005*a)],.0024*a,6)}for(let e of[1,-1]){let n=.076*a,r=c.x+.012*a,i=c.z,o=.03*a,u=Array.from({length:15},(s,c)=>{let u=e*g5(n,r,c/14),d=0;for(let e of[-.8,0,.8])d=l5(d,t.out(a5(u,l.y-.25*a,i+e*o),a5(0,1,0),.5*a));return l.y-.25*a+d});for(let e=0;e<4;e++)for(let e=1;e<14;e++)u[e]=l5(u[e],(u[e-1]+u[e+1])/2);let d=e=>o*(e===0?.45:e===1?.82:1),f=(t,o,s)=>a5(e*g5(n,r,t/14),u[t]+(.004+s-.004*o*o)*a,i+o*d(t)),p=s(`board`,`clavicle_${e>0?`l`:`r`}`),m=[-1,-.6,-.2,.2,.6,1],h=s(`gold`,p.bone),g=s(`silver`,p.bone);b5(p,Array.from({length:15},(e,t)=>m.map(e=>f(t,e,.008))),a5(c.x*e*.7,-9,i)),x5(h,[...Array.from({length:15},(e,t)=>f(t,-1,.005)),...Array.from({length:15},(e,t)=>f(14-t,1,.005))],.0034*a,6,0,!0),x5(h,[0,1,2].map(e=>f(14,e-1,.006)),.0032*a);let _=(t,n)=>{let r=f(l5(0,f5(t)-1),0,0),i=f(u5(14,f5(t)+1),0,0).sub(r).normalize().multiplyScalar(e),o=a5(0,0,1).cross(i).normalize();return new B().makeBasis(i,a5(0,0,1).multiplyScalar(-1),o).scale(a5(a,a,a)).setPosition(f(f5(t),0,n))};C5(h,new Tu(.0085,14,8,0,2*c5,0,c5/2).rotateX(c5/2),_(2,.008));for(let e of[6,11])C5(g,S5(.0155,.007),_(e,.009))}{let e=a5(-.088*a,l.y-.02*a,0),t=a5(.15*a,d+.03*a,0),r=a5((e.x+t.x)/2,(e.y+t.y)/2,u),i=e.clone().sub(t).normalize(),o=a5(i.y,-i.x,0),s=.021*a,c=Array.from({length:90},(e,t)=>{let c=t/90*2*c5,l=i.clone().multiplyScalar(s5(c)).add(a5(0,0,o5(c)));return l5(...[-1,0,1].map(e=>n.out(r.clone().addScaledVector(o,e*s),l,.5*a)))});for(let e=0;e<90;e++)c[e]||(c[e]=c[(e+90-1)%90]||.2);let f=(e,t)=>{let n=e/90*2*c5;return new L(s5(n)*t,o5(n)*t)};for(let e=0;e<10;e++)for(let e=0;e<90;e++){let t=f(e-1,c[(e+90-1)%90]).add(f(e+1,c[(e+1)%90])).multiplyScalar(.5).length();t>c[e]&&(c[e]=t)}let h=(e,t,n)=>{let l=e%90/90*2*c5,u=i.clone().multiplyScalar(s5(l)).add(a5(0,0,o5(l)));return r.clone().addScaledVector(o,t*s).addScaledVector(u,c[e%90]+n*a)};b5(m,Array.from({length:91},(e,t)=>[h(t,-1,.006),h(t,-.96,.0105),h(t,0,.0115),h(t,.96,.0105),h(t,1,.006)]),r);for(let e of[-.86,.86])x5(p,Array.from({length:90},(t,n)=>h(n,e,.0108)),9e-4*a,4,0,!0);let g=f5(90*.335),_=[[-1.35,-1.2],[1.35,-1.2],[1.35,1.2],[-1.35,1.2]].map(([e,t])=>{let n=g+t,r=h(f5(n),e,.014),i=h(f5(n)+1,e,.014);return r.lerp(i,n-f5(n))});x5(p,_.flatMap((e,t)=>[0,1,2,3].map(n=>e.clone().lerp(_[(t+1)%4],n/4))),.0027*a,6,0,!0),x5(p,[_[0].clone().lerp(_[3],.5),_[1].clone().lerp(_[2],.5)],.002*a)}for(let e=0;e<3;e++){let t=-(c.x-.012*a-e*.009*a),n=c.y+.012*a,r=-.082*a,i=l.y-(.15+e*.006)*a,o=(.24+e*.03-(e===2?.09:0))*a,s=[];for(let l=0;l<=90;l++){let u=l/90,d=g5(t,r,u**1.25),p=g5(n,i,u)-o*o5(c5*u**1.15)*.8;s.push(f(l5(d,-(c.x-.02*a)),p,(.009+e*.0025)*a))}for(let e=0;e<6;e++)for(let e=1;e<90;e++)s[e].z=l5(s[e].z,(s[e-1].z+s[e+1].z)/2);x5(p,s,.0031*a,8,.75)}{let e=.128*a,t=l.y-.165*a,n=f(e,t,0),r=f(e+.025*a,t,0).sub(f(e-.025*a,t,0)).normalize(),i=f(e,t+.03*a,0).sub(f(e,t-.03*a,0)).normalize(),o=r.clone().cross(i).normalize(),c=o.clone().cross(r).normalize(),u=(e,t,i,s=a)=>new B().makeBasis(r,c,o).scale(a5(s,s,s)).setPosition(n.clone().addScaledVector(r,e*a).addScaledVector(c,t*a).addScaledVector(o,i*a)),d=new hl;d.moveTo(0,-.004),d.lineTo(.012,-.002),d.lineTo(.036,.0125),d.lineTo(.03,.004),d.lineTo(.024,.0015),d.lineTo(.02,-.003),d.lineTo(.012,-.008),d.lineTo(0,-.012);let m={depth:.002,bevelSize:9e-4,bevelThickness:.001,bevelSegments:1};for(let e of[1,-1])C5(p,new yu(d,m).applyMatrix4(new B().makeScale(e,1,1)),u(0,.036,.008));C5(p,S5(.0125,.006),u(0,.036,.0105)),C5(s(`ribbon`),new pc(.062,.03,.004),u(0,.004,.0095)),C5(p,S5(.0165,.007,8),u(-.012,-.034,.0095)),C5(s(`silver`),S5(.009,.0045),u(-.012,-.034,.013))}for(let e of[`l`,`r`]){let n=i[`lowerarm_`+e],r=i[`hand_`+e].clone().sub(n),o=r.length();r.normalize();let c=r.clone().cross(a5(0,0,1)).normalize(),l=r.clone().cross(c),u=`lowerarm_`+e,d=s(`cuff`,u),f=s(`gold`,u),p=[.6,.601,.7,.8,.9,.96,.962].map((e,i,s)=>{let u=n.clone().addScaledVector(r,e*o);return Array.from({length:29},(n,r)=>{let o=r/28*2*c5,d=c.clone().multiplyScalar(s5(o)).addScaledVector(l,o5(o)),f=t.out(u,d,.12*a)||.045*a;return u.clone().addScaledVector(d,f*.4+.0282*a+(i===0||i===s.length-1?.001:.0075+.006*(e-.6))*a)})});b5(d,p,[.6,.601,.7,.8,.9,.96,.962].map(e=>n.clone().addScaledVector(r,e*o)));for(let e of[1,5])x5(f,p[e].slice(0,28),.0023*a,6,0,!0);x5(f,p[2].slice(0,28),.0012*a,5,0,!0)}return o}({suit:new y5(n,t.a.tri,s),torso:new y5(n,t.a.tri,s,.1,c),body:r,rest:this.rest,tall:this.tall}),h=new Set;for(let e of m){if(!e.tri.length)continue;h.add(e.mat);let r=e.pos.length/3,i=Float32Array.from(e.pos,e=>e*10),s=new Uint8Array(r*4),c=new Uint8Array(r*4),l=Uint16Array.from({length:r},(e,t)=>t);for(let l=0;l<r;l++){if(e.bone){s[l*4]=v.findIndex(t=>t[0]===e.bone),c[l*4]=255;continue}let r=0,u=1e9;for(let e=0;e<a;e++){if(o[e]<0)continue;let t=(n[e*3]-i[l*3])**2+(n[e*3+1]-i[l*3+1])**2+(n[e*3+2]-i[l*3+2])**2;t<u&&(u=t,r=o[e])}for(let e=0;e<4;e++)s[l*4+e]=t.a.si[r*4+e],c[l*4+e]=t.a.sw[r*4+e]}O(`uniform-`+e.mat,i,Uint16Array.from(e.tri),l,Float32Array.from(e.uv),s,c,[],[p[e.mat].clone()])}for(let e of Object.values(p))e.dispose()}if(o){let e=function(e,t){let n=a5(0,t.head.y+.075,t.head.z+.005),r=t.eye_l,i=new Float32Array(1323),a=_5(12),o={pos:[],uv:[],tri:[],nor:[]},s=(e,t)=>a5(o5(e)*s5(t),o5(t),s5(e)*s5(t));for(let t=0;t<=26;t++)for(let r=0;r<48;r++)i[t*49+r]=e.out(n,s(r/48*2*c5,g5(-.9,c5/2,t/26)),.2)||.09;for(let e=0;e<=26;e++)i[e*49+48]=i[e*49];{let t=e.out(n,s(c5,0),.2)||.1,r=(e.out(n,s(c5/2,.42),.2)||.085)*.97;for(let e=0;e<=26;e++)for(let n=0;n<=48;n++){let a=n/48*2*c5,o=d5(a-c5),s=g5(-.9,c5/2,e/26);d5(o-c5/2)<.75&&s<.42&&(i[e*49+n]=u5(i[e*49+n],1/p5((o5(a)/r)**2+(s5(a)/t)**2)*g5(.93,1,h5(-.5,.2,s))))}}let c=e=>{let t=Math.atan2(e.x,e.z);t<0&&(t+=2*c5);let n=Math.asin(l5(-1,u5(1,e.y))),r=t/2/c5*48,a=l5(0,u5(25.999,(n+.9)/(c5/2+.9)*26)),o=u5(47,f5(r)),s=f5(a),c=r-o,l=a-s;return g5(g5(i[s*49+o],i[s*49+o+1],c),g5(i[(s+1)*49+o],i[(s+1)*49+o+1],c),l)},l=Array.from({length:21},(e,t)=>{let i=(t-10)/10,a=r.y+.068-.006*h5(.35,.75,d5(i))-.02*h5(.8,1,d5(i)),o=.1,s=1.5;for(let e=0;e<14;e++){let e=(o+s)/2,t=a5(i*.72,o5(e),s5(e)).normalize();n.y+t.y*c(t)<a?o=e:s=e}return o}),u=e=>{let t=(e+1)*10,n=u5(19,f5(t));return g5(l[n],l[n+1],t-n)},d=(e,t,r,i,s)=>{let l=o.pos.length/3,u=f5(a()*4)/4,d=(a()-.5)*.5,f=e.clone();for(let e=0;e<=9;e++){let a=e/9,p=t(f,a),m=p.clone().cross(f).normalize().addScaledVector(f,d).normalize(),h=n.clone().addScaledVector(f,c(f)+i(a)),g=s*(.55+.45*o5(c5*u5(1,a*1.1+.12)))*(1-.55*a**4);for(let e of[-1,1]){let t=h.clone().addScaledVector(m,e*g);o.pos.push(t.x,t.y,t.z),o.uv.push(u+(e+1)/8,a*.86);let n=f.clone().addScaledVector(m,e*.45).normalize();o.nor.push(n.x,n.y,n.z)}if(e){let t=l+e*2;o.tri.push(t-2,t-1,t,t-1,t+1,t)}f=f.clone().addScaledVector(p,r/9/.1).normalize()}},f=(e,t)=>t.clone().addScaledVector(e,-t.dot(e)).normalize(),p=t.eye_l.y+.012;for(let e=0;e<900;e++){let e=a()<.5?1:-1,r=g5(1.02,c5,a()),i=g5(-.7,.95,a()),o=s(e*r,i),l=n.y+o.y*c(o);(r<1.5?l<p-.02+(1.5-r)*.11:r<2.12?l<p+.004:l<t.head.y-.035+.03*h5(2.7,2.1,r))||d(o,e=>f(e,a5(e.x*-.1,-.8,-.8)),g5(.022,.036,a())*(r<2?.8:1),e=>g5(.0012,.003,e)+a()*6e-4+.004*h5(.1,.7,i),.0042)}for(let e=0;e<1300;e++){let e=a(),t=(a()-.5)*2,n=t*.92,r=g5(u(t)+a()*.05,c5/2+.55,e**1.35),i=a5(n*.78,o5(r),s5(r)).normalize(),o=(a()-.5)*.35+t*.12,s=g5(.026,.017,e)*g5(.75,1.1,a())*(1-.62*t*t),c=a()*6;d(i,(e,t)=>f(e,a5(o+.18*o5(t*5+c),.05-t*.25,-1)),g5(.075,.115,a())*(1-.35*e),e=>.002+s*(h5(0,.24,e)*(1-.72*h5(.4,1,e)))+a()*8e-4,g5(.006,.0085,a()))}return o}(new y5(d,j,A),this.rest),t=e.pos.length/3,n=new Uint8Array(t*4),r=new Uint8Array(t*4);for(let e=0;e<t;e++)n[e*4]=y,r[e*4]=255;O(`hair-swept`,Float32Array.from(e.pos,e=>e*10),Uint16Array.from(e.tri),Uint16Array.from({length:t},(e,t)=>t),Float32Array.from(e.uv),n,r,[],[h]).geometry.setAttribute(`normal`,new Cr(Float32Array.from(e.nor),3))}if(e.extras.includes(`flowers`)&&e.hair!==`none`){let e=l.flatMap((e,t)=>/^hair-/.test(e)?[ne[t]]:[]),t=re(`hair-knot`),n=new ir,r=[],i=[],a=new xu(1,1),o=a.attributes.position,s=this.rest.head,c=(e,t,n,a)=>{let s=r.length/3;for(let c=0;c<o.count;c++)r.push((e+o.getX(c)*a)*10,(t+o.getY(c)*a)*10,(n+o.getZ(c)*a)*10),i.push(s+c)};if(t){for(let e=0;e<t.length;e+=3)n.expandByPoint(new R(t[e]/10,t[e+1]/10,t[e+2]/10));let e=n.getCenter(new R),r=n.getSize(new R);for(let t=0;t<64;t++){let n=t/32*Math.PI,i=t%2;c(e.x+Math.cos(n)*(r.x/2+.002+i*.004),e.y+Math.sin(n)*(r.y/2+.002+i*.004),e.z+r.z*.12+i*.009,.0062)}}else for(let t=0;t<66;t++){let n=(t/65*2-1)*1.15,r=t%3-1,i=new R(Math.sin(n),.28*Math.cos(n)+.42+r*.045,-Math.cos(n)).normalize(),a=new R(s.x,s.y+.06,s.z),o=new R,l=0;for(let t of e)for(let e=0;e<t.length;e+=3){o.set(t[e]/10,t[e+1]/10,t[e+2]/10).sub(a);let n=o.dot(i);n>l&&o.lengthSq()-n*n<16e-5&&(l=n)}l>.05&&(a.addScaledVector(i,l+.003),c(a.x,a.y,a.z,.0064))}let u=r.length/3,d=new Uint8Array(u*4),f=new Uint8Array(u*4);for(let e=0;e<u;e++)d[e*4]=y,f[e*4]=255;u&&O(`flowers`,Float32Array.from(r),Uint16Array.from(i),Uint16Array.from(i),new Float32Array(u*2),d,f,[],[this.mat({color:`#fffbee`,roughness:.7})]),a.dispose()}if(e.grey){for(let t of E)if(t.name.startsWith(`hair-`)){let n=t.geometry.attributes.position,r=new Float32Array(n.count*3),i=this.rest.eye_l,a=new U(e.hairColor),o=[.42/Math.max(.02,a.r),.43/Math.max(.02,a.g),.45/Math.max(.02,a.b)];for(let t=0;t<n.count;t++){let a=Math.abs(Math.sin(t*12.99)*437.5)%1,s=e.grey*oS((i.y+.052-n.getY(t))/.035)*oS((Math.abs(n.getX(t))-.05)/.015)*(.35+.65*a);for(let e=0;e<3;e++)r[t*3+e]=1+(Math.min(60,o[e])-1)*s*.8}t.geometry.setAttribute(`color`,new Cr(r,3));for(let e of[t.material].flat())e.vertexColors=!0,e.needsUpdate=!0}}for(let e of T){this.root.remove(e),e.geometry.dispose();for(let t of[e.material].flat())e.name!==`body`&&(t.map?.dispose(),t.normalMap?.dispose()),t.dispose()}return this.skin&&this.skin!==p&&this.skin.t.dispose(),this.skin=p,this.bones.Root&&this.root.remove(this.bones.Root),this.bones=Object.fromEntries(C.map(e=>[e.name,e])),this.root.add(C[0],...E),this.meshes=E,this.spec=e,this.eye.copy(this.rest.eye_l).setX(0),!0}mat=e=>xv(new fd({roughness:.8,side:2,...e}),`cloth`);army(e){let t=a9.officer.slots;return[{...t.officer[1],...e.cloth.officer},{...t.inner[1],...e.cloth.inner}]}async paint(e,t){let n=t=>xv(new fd({roughness:.8,side:2,...t}),/^(hair-|tache|beard)/.test(e)?`hair`:`cloth`),r=async e=>S7(C7(await f7(e))),i=(e,t={})=>n({map:e,alphaTest:.32,roughness:.6,specularIntensity:.22,...t});if(e===`hair-swept`)return[i(S7(await T7(`strands`,t.hairColor,1.6)),{alphaToCoverage:!0,alphaTest:.24,roughness:.5,sheen:.3,sheenRoughness:.35,sheenColor:new U(t.hairColor).lerp(new U(`#ffffff`),.2)})];if(e.startsWith(`hair-`))return[i(S7(await T7(g9[e]||e,t.hairColor,1.45)),{alphaToCoverage:!0,sheen:.12,sheenRoughness:.5,sheenColor:new U(t.hairColor).lerp(new U(`#ffffff`),.25)})];if(/^(tache|beard)/.test(e))return[i(S7(await T7(`strands`,t.hairColor,1.4)),{alphaToCoverage:!0,alphaTest:.2,roughness:.75})];if(e.startsWith(`brows`))return[i(S7(await x9(e,t.hairColor,t.sex<.5&&!!t.lines)),{transparent:!0,alphaTest:.02,depthWrite:!1,roughness:.8})];if(e===`lashes`)return[i(await r(e),{transparent:!0,alphaTest:.05,depthWrite:!1})];if(e===`eyes`)return[n({map:await r(`eye-`+t.eyes),roughness:.4,specularIntensity:.35,side:0}),n({transparent:!0,blending:2,opacity:.2,roughness:.03,color:`#000000`,side:0,depthWrite:!1})];if(e===`teeth`){let t=ue.lerp,r=C7(await f7(e)),i=document.createElement(`canvas`);i.width=r.width,i.height=r.height;let a=i.getContext(`2d`);a.drawImage(r,0,0);let o=a.getImageData(0,0,i.width,i.height),s=o.data;for(let e=0;e<s.length;e+=4){let n=e/4%i.width/i.width,r=Math.floor(e/4/i.width)/i.height;if(n<.375&&r>.36){s[e]=128,s[e+1]=44,s[e+2]=46;continue}let a=oS((s[e]/Math.max(1,s[e+1])-1.35)/.4)*oS((s[e]-60)/40),o=.86+.14*s[e+1]/255;s[e]=t(238*o,s[e],a),s[e+1]=t(229*o,s[e+1],a),s[e+2]=t(211*o,s[e+2],a)}return a.putImageData(o,0,0),[n({map:S7(i),roughness:.35,color:`#ece3d6`,vertexColors:!0})]}if(e===`tongue`)return[n({roughness:.6,color:`#8e3438`,specularIntensity:.3})];if(e===`bindi`)return[n({color:`#9c0f1c`,roughness:.5})];if(e===`tilaka`)return[n({color:`#b3121d`,roughness:.9})];if(e===`vibhuti`)return[n({color:`#dcd8cf`,roughness:1})];if(e===`necklace`||e===`earrings`||e===`bangles`)return[n({color:`#e0a526`,metalness:1,roughness:.28})];if(e===`sandals`)return[n({color:`#5a3a24`,roughness:.7})];if(e===`shoes`)return[n({map:await r(`shoes`),color:`#ffffff`,roughness:.45})];let a=a9[t.outfit]||a9.panche,o=e===`pallu`&&!a.slots.pallu?`saree`:e===`suit-legs`?`suit`:e,s={...a.slots[o]?.[1]||{color:`#d8602a`,edge:r9,print:`plain`},...t.cloth[o]};if(e===`turban`){let e=t.cloth.turban||{color:`#d8602a`};return[n({map:S7(n9(e.print||`plain`,e.color,e.edge||r9),!0,1),bumpMap:S7(e9(),!1,.06),bumpScale:.4,roughness:.85})]}let c={sheen:.3,sheenRoughness:.6,sheenColor:new U(s.color).lerp(new U(`#fff`),.4)};if([`shirt`,`tee`,`tee-f`].includes(e))return[n({map:e===`shirt`&&s.print===`stripes`?await r(`shirt-stripe`):S7(await b9(e+`-shade`)),normalMap:S7(C7(await f7(e+`-bump`)),!1),color:s.color,roughness:.88,...c})];if(t.outfit===`officer`){if(e===`suit`)return[];let r=S7(e9(),!1,.12);return[n({color:this.army(t)[0].color,bumpMap:r,bumpScale:.3,roughness:.62})]}if(e.startsWith(`suit`)&&(s.color.toLowerCase()!==`#ffffff`||t.cloth.tie))return[n({map:S7(function(e,t,n){let r=C7(e),i=r.width,a=r.height,o=r.getContext(`2d`),s=o.getImageData(0,0,i,a),c=s.data,l=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),u=t.toLowerCase()!==`#ffffff`,d=l(t),f=n&&l(n.color),p=n&&l(n.edge||`#ffffff`),m=[[84,402],[105,390],[120,386],[139,377],[170,371],[188,367]],h=[[84,418],[100,421],[108,417],[128,409],[150,399],[165,389],[177,379],[188,370]],g=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;return e[n][1]+(e[n+1][1]-e[n][1])*(t-e[n][0])/(e[n+1][0]-e[n][0])};for(let e=0;e<c.length;e+=4){let t=e/4%i/i,n=Math.floor(e/4/i)/a,r=(c[e]+c[e+1]+c[e+2])/3;if(t>.727&&n>.465&&n<.71)continue;let o=t*1024,s=n*1024;if(s>84&&s<188&&o>g(m,s)&&o<g(h,s)){if(f&&p){let t=oS((r-115)/60);for(let n=0;n<3;n++)c[e+n]=f[n]+(p[n]-f[n])*t}}else if(u){let t=oS((r-70)/60),n=r/43,i=n<.8?n:n>1.2?1.12:1+(n-1)*.6-(n<1?(1-n)*(1-n)*2:0);for(let n=0;n<3;n++)c[e+n]=Math.min(255,d[n]*i)*(1-t)+c[e+n]*t}}return o.putImageData(s,0,0),r}(await f7(`suit`),s.color,t.cloth.tie)),roughness:.9})];if(e===`jeans`||e===`jeans-f`||e.startsWith(`suit`))return[n({map:await r(e.startsWith(`suit`)?`suit`:e),color:s.color,roughness:.9})];let l=/^(saree|pallu|langa|blouse)$/.test(e),u=S7(e9(),!1,.12);return[n({map:S7(n9(s.print||`plain`,s.color,s.edge||r9),!0,2),bumpMap:u,bumpScale:.35,roughness:l?.55:.88,...c,sheen:l?.7:.3}),n({map:S7(function(e){let t=v7(256),n=t.getContext(`2d`);n.fillStyle=e,n.fillRect(0,0,256,256),n.globalAlpha=.3,n.fillStyle=`#000`;for(let e=0;e<8;e++)for(let t=0;t<8;t++)n.beginPath(),n.moveTo(e*32+16,t*32+4),n.lineTo(e*32+28,t*32+16),n.lineTo(e*32+16,t*32+28),n.lineTo(e*32+4,t*32+16),n.fill();n.globalAlpha=.35,n.fillStyle=`#fff`;for(let e=0;e<64;e++)n.fillRect(0,e*4,256,1);return t}(s.edge||s.color),!0,.7),bumpMap:u,bumpScale:.35,roughness:.42,metalness:l||e===`panche`?.55:.1})]}look(e){for(let t of this.meshes)t.morphTargetInfluences&&p9.forEach((n,r)=>{t.morphTargetInfluences[r]=e[n]||0})}dispose(){this.n++;for(let e of this.meshes){e.geometry.dispose();for(let t of[e.material].flat())t.map?.dispose(),t.dispose()}this.root.removeFromParent()}};async function b9(e){let t=C7(await f7(e)),n=t.getContext(`2d`);return n.globalCompositeOperation=`lighten`,n.fillStyle=`#b0b0b0`,n.fillRect(0,0,t.width,t.height),t}async function x9(e,t,n=!1){let r=await f7(e),i=v7(r.width,r.height),a=i.getContext(`2d`);return a.drawImage(r,0,0),n&&(a.drawImage(r,0,0),a.drawImage(r,0,3)),a.globalCompositeOperation=`source-in`,a.fillStyle=`#`+new U(t).multiplyScalar(.7).getHexString(),a.fillRect(0,0,i.width,i.height),i}var S9={stand:`ನಿಂತಿರು`,walk:`ನಡಿಗೆ`,run:`ಓಟ`,talk:`ಮಾತು`,namaste:`ನಮಸ್ಕಾರ`,wave:`ಕೈ ಬೀಸು`,sad:`ದುಃಖ`,sit:`ಕುಳಿತಿರು`,jump:`ಜಿಗಿತ`,dance:`ಕುಣಿತ`,sleep:`ಮಲಗು`,lean:`ಮೇಜಿನ ಮೇಲೆ ಬಾಗು`,point:`ಬೆರಳು ತೋರಿಸು`,idea:`ಐಡಿಯಾ, ಬೆರಳು ಮೇಲೆ`,laugh:`ಜೋರಾಗಿ ನಗು`,eat:`ತಿನ್ನು`,floor:`ನೆಲದ ಮೇಲೆ ಕುಳಿತಿರು`,crawl:`ಅಂಬೆಗಾಲು`,faint:`ಮೂರ್ಛೆ ಬೀಳು`,...y8},C9={none:`ಸಹಜ`,smile:`ನಗು`,sad:`ದುಃಖ`,angry:`ಕೋಪ`,surprise:`ಆಶ್ಚರ್ಯ`,fear:`ಭಯ`,disgust:`ಅಸಹ್ಯ`},w9=new R(1,0,0),T9=new R(0,1,0),E9=new R(0,0,1),eS=new de,tS=new de,nS=new B,rS=new B,iS={frock:.185,school:.165,kurta:.155,kameez:.155,panche:.118,raitha:.118,saree:.118,langa:.135,suit:.108},aS={saree:.265,langa:.255,frock:.17,kurta:.265,kameez:.265,panche:.25,raitha:.25},oS=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),sS=(e,t)=>e?t?11.5:7.6:t?9.5:5.4;function cS(e,t,n,r=`none`,i=0,a=``,o=``){let s=e.bones,c=e.rest;if(!s.Root)return;for(let e of Object.values(s))e.quaternion.identity();s.Root.position.copy(c.Root),e.root.position.y=0;let l=(e,t,n)=>s[e].quaternion.premultiply(eS.setFromAxisAngle(t,n)),u=(e,t)=>c[t].clone().sub(c[e]).normalize(),d=/panche|saree|langa|frock|raitha/.test(e.spec.outfit),f=Math.sin(n*1.7),p=e=>{e(`l`,1),e(`r`,-1)},m=(e,t,n,r,i=.17)=>{let a=u(`upperarm_`+e,`lowerarm_`+e),o=Math.atan2(Math.abs(a.x),-a.y)-i;l(`upperarm_`+e,E9,-t*o),l(`upperarm_`+e,w9,n);let s=u(`lowerarm_`+e,`hand_`+e).clone().cross(E9).normalize();l(`lowerarm_`+e,s,r)},h=(e,t,n=.55)=>{let r=u(`hand_`+e,`middle_01_`+e),i=c[`index_01_`+e].clone().sub(c[`pinky_01_`+e]).normalize(),a=r.clone().cross(i).multiplyScalar(e===`l`?1:-1).normalize();for(let[r,i]of[[`index`,.8],[`middle`,1],[`ring`,1.1],[`pinky`,1.2]]){let o=u(`${r}_01_${e}`,`${r}_02_${e}`),s=o.clone().cross(a).normalize();for(let n of[`01`,`02`,`03`])l(`${r}_${n}_${e}`,s,t*i);let c=u(`middle_01_${e}`,`middle_02_${e}`),d=e=>e.addScaledVector(a,-e.dot(a)).normalize(),f=d(o),p=d(c);l(`${r}_01_${e}`,a,Math.atan2(f.clone().cross(p).dot(a),f.dot(p))*n)}l(`thumb_02_${e}`,u(`thumb_01_${e}`,`thumb_02_${e}`).cross(a).normalize(),t*.5)},g=e=>{let t=u(`hand_`+e,`middle_01_`+e);for(let[n,r]of[[`index`,1],[`middle`,0],[`ring`,-1],[`pinky`,-2]]){let i=c[`index_01_`+e].clone().sub(c[`pinky_01_`+e]).normalize(),a=t.clone().addScaledVector(i,r*.02).normalize(),o=new de().setFromUnitVectors(u(`${n}_01_${e}`,`${n}_02_${e}`),a),l=new de().setFromUnitVectors(u(`${n}_02_${e}`,`${n}_03_${e}`),a);s[`${n}_01_${e}`].quaternion.copy(o),s[`${n}_02_${e}`].quaternion.copy(o.clone().invert().multiply(l)),s[`${n}_03_${e}`].quaternion.identity()}let n=t.clone().cross(c[`index_01_`+e].clone().sub(c[`pinky_01_`+e])).multiplyScalar(e===`l`?1:-1).normalize(),r=(e=>e.addScaledVector(n,-e.dot(n)).normalize())(u(`thumb_01_`+e,`thumb_02_`+e)),i=t.clone();s[`thumb_01_`+e].quaternion.setFromAxisAngle(n,Math.atan2(r.clone().cross(i).dot(n),r.dot(i))*.55),s[`thumb_02_`+e].quaternion.identity()},_=e=>s[e].getWorldPosition(new R),v=(e,t)=>{s[e].parent.getWorldQuaternion(tS),s[e].quaternion.copy(tS.invert().multiply(t))},y=(t,n,r,i,a)=>{e.root.updateMatrixWorld(!0),e.root.localToWorld(n);let o=_(`upperarm_`+t),l=c[`lowerarm_`+t].distanceTo(c[`upperarm_`+t]),d=c[`hand_`+t].distanceTo(c[`lowerarm_`+t]),f=n.clone().sub(o),p=Math.min(f.length(),(l+d)*.995);f.normalize();let m=e.root.getWorldQuaternion(new de);r=r.clone().applyQuaternion(m);let h=r.clone().addScaledVector(f,-r.dot(f)).normalize(),g=(l*l+p*p-d*d)/(2*l*p),y=o.clone().addScaledVector(f,l*g).addScaledVector(h,l*Math.sqrt(Math.max(0,1-g*g))),b=o.clone().addScaledVector(f,p),x=m.clone().invert(),S=(e,t,n)=>m.clone().multiply(new de().setFromUnitVectors(u(e,t),n.normalize().applyQuaternion(x)));if(v(`upperarm_`+t,S(`upperarm_`+t,`lowerarm_`+t,y.clone().sub(o))),s[`upperarm_`+t].updateMatrixWorld(!0),v(`lowerarm_`+t,S(`lowerarm_`+t,`hand_`+t,b.sub(y))),s[`lowerarm_`+t].updateMatrixWorld(!0),i&&a){let e=u(`hand_`+t,`middle_01_`+t),n=e.clone().cross(c[`index_01_`+t].clone().sub(c[`pinky_01_`+t])).multiplyScalar(t===`l`?1:-1).normalize(),r=(e,t,n)=>{let r=t.clone().cross(n).normalize();return e.makeBasis(t,r.clone().cross(t),r)};r(nS,e,n),r(rS,i.clone().normalize(),a.clone()),v(`hand_`+t,m.clone().multiply(new de().setFromRotationMatrix(rS.multiply(nS.transpose()))))}},b=!!e.spec.toon,x=b?e.tall*.62:e.tall,S=c.upperarm_l,C=c.spine_03.y+.02*x,w=c.lowerarm_l.distanceTo(c.upperarm_l)+c.hand_l.distanceTo(c.lowerarm_l);p((e,t)=>l(`clavicle_`+e,E9,-t*.1));let T=t===`floor`||e.low&&/eat|laugh|point|namaste|wave|sad/.test(t),E=(t,n,r,i=.985)=>{e.root.updateMatrixWorld(!0);let a=e.root.worldToLocal(_(`upperarm_`+t)),o=w*i;y(t,new R(a.x+n*o*(e.spec.outfit===`frock`?.25:d?.21:.19),a.y-o*Math.cos(r)*.99,a.z+o*Math.sin(r)),new R(n*.45,0,-1),new R(-n*.02,-Math.cos(r+.12),Math.sin(r+.12)),new R(-n,0,-.25).normalize())};p((e,t)=>{l(`thigh_`+e,E9,-t*.055),l(`foot_`+e,E9,t*.055)}),l(`spine_02`,w9,.012*f),l(`spine_03`,w9,.018*f);let D=d?.2:.15,O=t===`run`;if(t===`walk`||t===`run`){let r=t===`run`,i=e.spec.age<13,a=b?sS(b,r):r?8.4:d?i?5.1:6.6:5.4;((e,t,r)=>p((i,a)=>{let o=n*t+(a>0?0:Math.PI),s=Math.sin(o)*e;l(`thigh_`+i,w9,-s-r*.3),l(`calf_`+i,w9,r*(.1+.9*oS(.15+.85*Math.cos(o+(O?.1:.4))))),l(`foot_`+i,w9,-.15*Math.sin(o+.6))}))(b?(r?.66:.42)*(d?.72:1):r?d?.44:.5:d?.345:.42,a,r?1.5:.75),l(`spine_01`,w9,r?.2:.04),l(`spine_02`,T9,Math.sin(n*a)*.09),l(`pelvis`,T9,-Math.sin(n*a)*.07),l(`pelvis`,E9,Math.cos(n*a)*.03),l(`neck_01`,w9,r?-.12:-.02),p((e,t)=>{let i=-Math.sin(n*a+(t>0?0:Math.PI));r?m(e,t,-i*.8,1.45,D):E(e,t,.08+i*.4,.975-.03*Math.max(0,i)),h(e,r?.75:.25)})}else if(t===`sit`)p((e,t)=>{l(`thigh_`+e,w9,-1.5),l(`thigh_`+e,T9,t*.05),l(`calf_`+e,w9,1.5),h(e,.2)}),l(`spine_01`,w9,-.03);else{let e=Math.sin(n*.8)*.02;l(`pelvis`,E9,e),p(t=>l(`thigh_`+t,E9,-e)),l(`spine_02`,E9,-e),t===`sad`&&(l(`spine_02`,w9,.1),l(`spine_03`,w9,.16),l(`neck_01`,w9,.24),l(`head`,w9,.18+.02*f)),p((e,t)=>{E(e,t,.06+.01*f),h(e,.24)})}if(t===`namaste`){let t=.012*x/1.7,r=S.z+.19*x;p((n,i)=>{y(n,new R(i*t*(b?x8(e.spec)>1?4.2:2.1:1.6),C-.02*x,r),new R(i,-.55,-.1),new R(0,1,.18),new R(-i,0,0)),b?h(n,x8(e.spec)>1?.06:-.46):g(n)}),l(`neck_01`,w9,.1+.08*oS(Math.sin(n*1.3)))}if(t===`lean`){let t=b?.5:1;l(`spine_01`,w9,.2*t),l(`spine_02`,w9,.17*t+.015*f),l(`spine_03`,w9,.1*t),l(`neck_01`,w9,-.2*t),l(`head`,w9,-.12*t),p((t,n)=>{y(t,new R(n*(S.x+.19*x/1.7),e.floor+(b?.52*e.tall:.985),S.z+(b?.34:.4)*x/1.7),new R(n,.25,-.5),new R(-n*.25,-.12,1),new R(0,-1,0)),h(t,.12)})}if(t===`wave`){let e=Math.sin(n*7)*.28;y(`r`,new R(-S.x-(b?.3:.1)*x-e*.09*x,S.y+(b?.1:.17)*x,S.z+.1*x),new R(-.8,-1,0),new R(-e,1,.05),new R(0,0,1)),s.lowerarm_r.updateMatrixWorld(!0);for(let e of[`index`,`middle`,`ring`,`pinky`])for(let t of[`01`,`02`,`03`])s[`${e}_${t}_r`].quaternion.identity()}if(t===`talk`){let e=.5+.5*Math.sin(n*1.9),t=.5+.5*Math.sin(n*1.3+1);y(`r`,new R(-S.x*.95-.05*x*e,C-.13*x+.07*x*e,S.z+.2*x),new R(-.6,-1,-.5),new R(.35-.3*e,.45,1),new R(.6,.5*e+.2,-.1).normalize()),t>.02&&y(`l`,new R(S.x*.9+.04*x*t,C-.2*x+.05*x*t,S.z+.17*x),new R(.6,-1,-.5),new R(-.3,.3,1),new R(-.6,.4,-.1).normalize()),l(`head`,T9,Math.sin(n*.9)*.1),l(`head`,w9,Math.sin(n*2.3)*.04)}if(t===`sit`&&p((t,n)=>{e.root.updateMatrixWorld(!0);let r=e.root.worldToLocal(_(`calf_`+t));y(t,new R(r.x+n*.01,r.y+(b?aS[e.spec.outfit]??.075:iS[e.spec.outfit]??.086)*x/1.7+.015,r.z-(b&&aS[e.spec.outfit]?.02:.11)*x/1.7),new R(n,-.3,-.8),new R(-n*.12,-.12,1),new R(0,-1,0))}),t===`jump`){let e=n*.95%1,t=e<.3?oS(e/.3):e<.4?1-(e-.3)/.1:e<.72?0:Math.sin((e-.72)/.28*Math.PI)*.7;p((n,r)=>{l(`thigh_`+n,w9,-.85*t),l(`calf_`+n,w9,1.5*t),l(`foot_`+n,w9,e>.36&&e<.7?.5:-.65*t),+(e>.3&&e<.75)&&y(n,new R(r*(S.x+(b?.32:.13)*x),S.y+(b?.1:.2)*x,S.z+.1*x),new R(r,-.4,-.5),new R(0,1,.1),new R(-r,0,.2).normalize())}),l(`spine_02`,w9,.35*t)}if(t===`dance`){let e=n*5.2,t=Math.sin(e),r=Math.sin(e/2);l(`pelvis`,E9,.09*t),l(`pelvis`,T9,.16*r),l(`spine_02`,E9,-.13*t),l(`spine_03`,T9,-.2*r),l(`head`,E9,.1*t),p((n,r)=>{let i=Math.max(0,r*t);l(`thigh_`+n,w9,-.5*i),l(`thigh_`+n,E9,r*.1),l(`calf_`+n,w9,.95*i);let a=.5+.5*Math.sin(e/2+(r>0?0:Math.PI));y(n,new R(r*(S.x+(b?.3:.2-.06*a)*x),S.y-.1*x+(b?.18:.3)*x*a,S.z+.14*x),new R(r,-.7,-.3),new R(-r*.4*a,1,.2),new R(-r*.2,.1,1).normalize())})}if(t===`idea`){let e=Math.sin(n*2.2)*.012*x;if(y(`r`,new R(-S.x-(b?.24:.07)*x,S.y+(b?.11:.1)*x+e,S.z+(b?.13:.2)*x),new R(-.7,-1,-.1),new R(-.08,1,.06),new R(.12,0,1).normalize()),h(`r`,b?1.5:1.35),b)for(let e of[`middle`,`ring`,`pinky`])s[e+`_03_r`].quaternion.identity();for(let e of[`01`,`02`,`03`])s[`index_${e}_r`].quaternion.identity();l(`head`,E9,.05),l(`head`,w9,-.04+.015*f),l(`spine_03`,E9,.03)}if(t===`point`){y(`r`,new R(-S.x*.8,S.y-.02*x,S.z+w*.93),new R(-.7,-1,0),new R(.1,.06*Math.sin(n*8),1),new R(.7,-.7,0).normalize()),h(`r`,1.1);for(let e of[`01`,`02`,`03`])s[`index_${e}_r`].quaternion.identity();l(`spine_02`,w9,.08)}if(t===`laugh`){let e=Math.sin(n*17)*.5+.5;l(`spine_01`,w9,-.05),l(`spine_03`,w9,.05*e),l(`neck_01`,w9,-.12-.05*e),l(`head`,E9,.05*Math.sin(n*2.3)),p((t,n)=>{l(`clavicle_`+t,E9,n*.07*e),y(t,new R(n*.06*x,c.pelvis.y+.1*x+.006*e*x,S.z+.15*x),new R(n,-.3,-.3),new R(-n,0,.3),new R(0,0,-1))})}if(T&&(p((e,t)=>{l(`thigh_`+e,w9,-1.53),l(`thigh_`+e,T9,t*(b?.32:.07)),l(`calf_`+e,w9,.06),l(`foot_`+e,w9,-.15)}),l(`spine_01`,w9,.06),t===`floor`&&!a&&p((e,t)=>{y(e,new R(t*(b?S.x+.03*x:.13*x),c.pelvis.y+(b?.05:.108)*x,S.z+(b?.2:.25)*x),new R(t,-.2,-.6),new R(-t*.1,-.35,1),new R(0,-1,-.2).normalize())})),t===`eat`){let t=n*.55%1,r=oS(t/.25)*(1-oS((t-.5)/.25)),i=e.eye,o=new R(-S.x*.8,C-.08*x,S.z+.2*x),s=new R(-.035*x,i.y-(b?.17:.085)*x-(a?b?.08:.085:0),i.z+(b?.1:.055)*x);y(`r`,o.lerp(s,r),new R(-1,-.7,0),new R(.45,.6,.5-.5*r),new R(.5,.4,-.7).normalize()),h(`r`,.55)}if(t===`crawl`){let t=c.thigh_l.distanceTo(c.calf_l),r=Math.max(.95,Math.min(1.5,1.32+(t-w)/x));l(`pelvis`,w9,r),l(`pelvis`,E9,.05*Math.sin(n*6.2)),l(`neck_01`,w9,-r*.42),l(`head`,w9,-r*.42),l(`head`,E9,.05*Math.sin(n*6.2)),p((e,t)=>{let i=Math.sin(n*6.2+(t>0?0:Math.PI))*.26;l(`thigh_`+e,w9,-r-i),l(`calf_`+e,w9,1.5+i*.6),l(`foot_`+e,w9,.9)}),e.root.updateMatrixWorld(!0);let i=Math.min(...[`l`,`r`].map(t=>e.root.worldToLocal(_(`calf_`+t)).y))-.045*x;p((t,r)=>{let a=Math.sin(n*6.2+(r>0?Math.PI:0)),o=e.root.worldToLocal(_(`upperarm_`+t));y(t,new R(o.x+r*.02*x,i+(.05+.05*Math.max(0,Math.cos(n*6.2+(r>0?Math.PI:0))))*x,o.z+.05*x+a*.09*x),new R(r*.5,0,-1),new R(-r*.1,-.12,1),new R(0,-1,0)),h(t,.05)})}let k={h:e,t:n,turn:l,reach:y,fingers:h,straight:g,sh:S,L:w,toon:b};if(S8(t))xx(t,k,o);else if(a&&a!==`one`&&a!==`two`)/crawl|sleep|faint/.test(t)||Sx(a,k,t!==`walk`&&t!==`run`);else if(a&&!/crawl|sleep|faint|eat/.test(t)){let e=.006*x*f;a===`two`?p((t,n)=>{y(t,new R(n*.128*x,C-.07*x+e,S.z+.25*x),new R(n,-.8,-.3),new R(-n*.15,.1,1),new R(-n,.15,0).normalize()),h(t,.22)}):(y(`r`,new R(-S.x*.75,C-.02*x+e,S.z+.23*x),new R(-.8,-1,-.2),new R(.35,.15,1),new R(.25,1,-.1).normalize()),h(`r`,.4))}if(t===`faint`){let t=oS((n-.45)/.85),i=Math.sin(Math.PI*oS(n-.3));l(`spine_02`,E9,Math.sin(Math.min(n,.5)*12)*.06*(1-t)),l(`head`,w9,-.3*Math.min(1,n/.4)*(1-t)),l(`head`,T9,.3*t),p((e,n)=>{l(`thigh_`+e,w9,-.75*i),l(`calf_`+e,w9,1.25*i),l(`foot_`+e,w9,.5*t-.5*i*(1-t)),l(`upperarm_`+e,E9,n*.5*Math.max(i,.55*t))}),l(`Root`,w9,-Math.PI/2*t),b&&l(`neck_01`,w9,.42*t),e.root.updateMatrixWorld(!0);let a=e.root.getWorldPosition(new R).y,o=(e,t)=>_(e).y-t*x;e.root.position.y=a-Math.min(o(`pelvis`,b?.125:.068),o(`spine_03`,.05),...[`l`,`r`].map(n=>_(`foot_`+n).y-(c[`foot_`+n].y-e.floor)*(1-t)-.03*x*t)),n>1.15&&n<1.45&&(e.root.position.y+=.035*x*Math.sin((n-1.15)/.3*Math.PI)),e.look(n<.45?{[r===`none`?`surprise`:r]:.9}:{blink:Math.min(1,(n-.45)/.2),aa:.25});return}if(t===`sleep`){l(`Root`,w9,-Math.PI/2),l(`head`,T9,.25),p((e,t)=>{l(`thigh_`+e,E9,t*.05),l(`foot_`+e,w9,.5)}),e.root.updateMatrixWorld(!0);let t=e.root.getWorldPosition(new R).y;e.root.position.y=t+(b?.125:.068)*x-_(`pelvis`).y,b&&(l(`neck_01`,w9,.42),l(`head`,w9,.1)),e.look({blink:1});return}e.root.updateMatrixWorld(!0);let A=e.root.getWorldPosition(new R).y,j=1e9;if(t===`crawl`?p(e=>{j=Math.min(j,_(`calf_`+e).y-.045*x)}):T?j=_(`pelvis`).y-(b?.074:.075)*x:p(t=>{let n=_(`foot_`+t).y-(c[`foot_`+t].y-e.floor),r=_(`ball_`+t).y-(c[`ball_`+t].y-e.floor);j=Math.min(j,n,r)}),!/sit|crawl/.test(t)&&!T&&(j=Math.min(j,A+e.floor+(t===`run`?.085:.045)*x/1.7)),e.root.position.y=A-j,t===`jump`){let t=n*.95%1;t>.36&&t<.72&&(e.root.position.y+=.4*x/1.7*Math.sin((t-.36)/.36*Math.PI))}let M={},ee=n%3.7;M.blink=ee<.16?Math.sin(ee/.16*Math.PI):0;let N=t===`sad`&&r===`none`?`sad`:r;if(N!==`none`&&(M[N]=.9),(N===`surprise`||N===`fear`)&&(M.blink*=.8),N===`none`&&(M.calm=1),t===`laugh`&&(M.smile=1,M.aa=.45+.35*Math.sin(n*17),M.blink=.85,delete M.calm),t===`eat`){let e=n*.55%1;M.aa=.75*oS((e-.1)/.12)*(1-oS((e-.34)/.1)),M.mm=e>.45?.5+.4*Math.sin(n*13):0}if(!b&&!e.spec.anime){let e=M.surprise?`surprise`:M.fear?`fear`:``;e&&(M[e]=.8,M[e===`fear`?`aa`:`oh`]=e===`fear`?.05:.25)}if(typeof i==`object`)for(let e in i)M[e]=(M[e]||0)+i[e];else if(t===`talk`||i){let e=[`aa`,`mm`,`ee`,`oh`,`aa`,`ff`,`oo`,`ee`,`mm`,`oh`],t=n*7.5,r=Math.floor(t),i=oS(t-r),a=.45+.4*Math.sin(n*2.1)**2;M[e[r%10]]=(M[e[r%10]]||0)+(1-i)*a,M[e[(r+1)%10]]=(M[e[(r+1)%10]]||0)+i*a}e.look(M);let P=Math.sin(Math.floor(n*.7)*12.9)*.09,F=Math.sin(Math.floor(n*.7)*7.1)*.03;for(let e of[`eye_l`,`eye_r`])l(e,T9,P),l(e,w9,F)}function lS(e,t,n,r=24,i=`none`){let a=Math.round(n*r),o=Array.from({length:a+1},(e,t)=>t/r),s={},c=[],l=e.root.position.y;for(let t in e.bones)s[t]=[];for(let n of o){cS(e,t,n,i);for(let t in e.bones)s[t].push(...e.bones[t].quaternion.toArray());c.push(e.rest.Root.x,e.rest.Root.y+e.root.position.y,e.rest.Root.z)}return e.root.position.y=l,new pf(t,n,[new ff(`Root.position`,o,c),...Object.entries(s).map(([e,t])=>new uf(e+`.quaternion`,o,t))])}function uS(){let e=new sn,t=new dd({color:`#7a4b2a`,roughness:.6}),n=(n,r,i,a,o,s)=>{let c=new co(new pc(n,r,i),t);c.position.set(a,o,s),c.castShadow=c.receiveShadow=!0,e.add(c)};n(.46,.07,.4,0,.965,0);for(let e of[-.19,.19])for(let t of[-.16,.16])n(.045,.93,.045,e,.465,t);return e.visible=!1,e}function dS(e,t,n){if(t.visible=n===`sit`,!t.visible)return;let r=e.rest.thigh_l.y-e.floor-.095*e.tall+e.root.position.y+e.floor;t.scale.set(e.tall/1.7,Math.max(.1,r),e.tall/1.7),t.position.set(0,0,-.03*e.tall)}var fS=`zkmap-people-v1`;function pS(){try{let e=JSON.parse(localStorage.getItem(fS)||`[]`);return Array.isArray(e)?e.filter(e=>e?.spec?.id).map(e=>({spec:SS(e.spec),pic:/^data:image\/jpeg;base64,[\w+/=]+$/.test(e.pic)?e.pic:``})):[]}catch{return[]}}function mS(e){try{return localStorage.setItem(fS,JSON.stringify(e)),!0}catch{return!1}}var hS=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),gS=e=>e[Math.floor(Math.random()*e.length)],_S=(e,t)=>e+Math.random()*(t-e),vS=(e={})=>({id:hS(),name:``,sex:0,age:30,height:0,weight:0,muscle:0,race:[.6,.12,.28],face:{},skin:.5,eyes:`brown`,brows:1,lips:.1,hair:`short02`,hairColor:`#15100e`,beard:`tache1`,outfit:`panche`,cloth:{},extras:[],feet:`sandals`,...e}),yS={eyeSize:.22,lipFull:.28,noseWidth:.12,noseHump:.12,cheek:.12},bS={toon:!0,anime:void 0,sex:0,age:30,skin:.12,lips:.15,eyes:`brown`,brows:4,hair:`short02`,hairColor:`#6b4023`,beard:`none`,outfit:`suit`,feet:`shoes`,cloth:{suit:{color:`#7d6a5a`,print:`plain`},tie:{color:`#6f4327`,edge:`#3f68a8`,print:`plain`}},face:{eyeSize:.75,cheek:.4}},xS=[[`ಉದ್ಯಮಿ (ಐಡಿಯಾ!)`,bS,{move:`idea`,feel:`smile`,back:`light`}],[`ಸೇನಾಧಿಕಾರಿ (ಸಿನಿಮಾ ರೂಪ)`,{toon:void 0,anime:void 0,sex:0,age:50,skin:.3,race:[.6,.35,.05],muscle:.8,weight:.1,height:.4,lips:0,hair:`swept`,hairColor:`#17130f`,beard:`none`,outfit:`officer`,feet:`shoes`,grey:.7,lines:.8,face:{jaw:.8,chinWide:.6,cheekBone:.5,lipFull:-.5,eyeSize:-.35,noseWidth:.25}}],[`ರೈತ`,{sex:0,age:46,skin:.68,weight:-.1,muscle:.15,beard:`tache2`,outfit:`raitha`,extras:[`turban`],face:{cheekBone:.4,noseWidth:.25}}],[`ತಾಯಿ`,{sex:1,age:38,skin:.5,weight:.12,beard:`none`,brows:3,lips:.4,hair:`bun`,outfit:`saree`,extras:[`bindi`,`necklace`,`earrings`,`bangles`,`flowers`],face:{...yS,faceFat:.2,eyeSize:.35}}],[`ಯುವಕ`,{sex:0,age:23,skin:.45,muscle:.2,beard:`stubble`,outfit:`jeans`,feet:`shoes`,face:{jaw:.3}}],[`ಯುವತಿ`,{sex:1,age:21,skin:.4,beard:`none`,brows:3,lips:.45,hair:`long01`,outfit:`kameez`,extras:[`bindi`,`earrings`],face:{...yS,eyeSize:.4,chinWide:-.3}}],[`ಅಜ್ಜ`,{sex:0,age:76,skin:.55,weight:-.15,hair:`short04`,hairColor:`#d6d3cd`,beard:`beard2`,outfit:`panche`,extras:[`vibhuti`],cloth:{shirt:{color:`#f3efe6`,print:`plain`}}}],[`ಅಜ್ಜಿ`,{sex:1,age:74,skin:.55,beard:`none`,brows:3,lips:.05,hair:`bun`,hairColor:`#c9c5be`,outfit:`saree`,extras:[`bindi`,`necklace`,`bangles`],cloth:{saree:{color:`#5b3a6e`,edge:`#c9a24a`,print:`checks`},blouse:{color:`#3d2550`,edge:`#c9a24a`,print:`plain`}}}],[`ಹುಡುಗ`,{sex:0,age:9,skin:.52,beard:`none`,outfit:`school`}],[`ಹುಡುಗಿ`,{sex:1,age:9,skin:.45,beard:`none`,brows:3,lips:.1,hair:`ponytail01`,outfit:`frock`,extras:[`bindi`]}]];function SS(e){let t=vS(),n=(e,t,n,r)=>typeof e==`number`&&isFinite(e)?Math.max(t,Math.min(n,e)):r,r=(e,t,n)=>typeof e==`string`&&Object.hasOwn(t,e)?e:n,i=(e,t)=>typeof e==`string`&&/^#[\da-f]{6}$/i.test(e)?e:t,a=n(e.sex,0,1,0),o=a>.5?`f`:`m`,s=(e,t,n,r)=>n(e[t]).includes(o)?t:r,c={},l={};for(let[,t]of wS)for(let[r]of t)e.face?.[r]&&(c[r]=n(e.face[r],-1,1,0));for(let[t,n]of Object.entries(e.cloth||{}))n&&/^[a-z-]{1,20}$/.test(t)&&(l[t]={color:i(n.color,`#ffffff`),edge:n.edge&&i(n.edge,`#d4a02c`),print:r(n.print,t9,`plain`)});let u=[0,1,2].map(r=>n(e.race?.[r],0,1,t.race[r]));return{...n(e.grey,0,1,0)?{grey:n(e.grey,0,1,0)}:{},...n(e.lines,0,1,0)?{lines:n(e.lines,0,1,0)}:{},id:String(e.id).slice(0,40),name:String(e.name||``).slice(0,40),sex:a,age:n(e.age,5,85,30),height:n(e.height,-1,1,0),weight:n(e.weight,-1,1,0),muscle:n(e.muscle,-1,1,0),race:u[0]+u[1]+u[2]>.05?u:t.race,face:c,skin:n(e.skin,0,1,.5),eyes:r(e.eyes,l9,`brown`),brows:Math.round(n(e.brows,1,4,1)),lips:n(e.lips,0,1,.1),hair:s(o9,r(e.hair,o9,`none`),e=>e[1],`none`),hairColor:i(e.hairColor,t.hairColor),beard:o===`f`?`none`:r(e.beard,s9,`none`),outfit:s(a9,r(e.outfit,a9,o===`f`?`saree`:`panche`),e=>e.for,o===`f`?`saree`:`panche`),cloth:l,extras:(Array.isArray(e.extras)?e.extras:[]).filter(e=>Object.hasOwn(c9,e)&&c9[e][1].includes(o)),feet:[`bare`,`sandals`,`shoes`].includes(e.feet)?e.feet:`sandals`,...e.toon===!0?{toon:!0,...e.clay===!1?{clay:!1}:{}}:e.anime===!0?{anime:!0}:{}}}function CS(e){let t=e>.5?`f`:`m`,n=e=>e.includes(t),r=Math.round(gS([_S(18,35),_S(18,60),_S(35,78),_S(7,14)])),i={},a=r<15;for(let e of wS.flatMap(([,e])=>e.map(([e])=>e)))i[e]=Math.round((Math.random()+Math.random()+Math.random()-1.5)*(t===`f`?40:60)+(yS[e]||0)*100)/100;let o=_S(.35,.7),s=_S(.05,.25),c=()=>{let e=Math.floor(_S(0,360));return{color:((t,n,r=e)=>{let i=e=>{let i=(e+r/30)%12,a=t*Math.min(n,1-n);return Math.round(255*(n-a*Math.max(-1,Math.min(i-3,9-i,1)))).toString(16).padStart(2,`0`)};return`#`+i(0)+i(8)+i(4)})(_S(.35,.75),_S(.22,.5)),edge:`#d4a02c`,print:gS([`plain`,`butta`,`checks`,`flowers`,`stripes`])}},l=gS(a?t===`m`?[`school`,`tee`]:[`frock`,`langa`,`kameez`]:Object.keys(a9).filter(e=>n(a9[e].for)&&e!==`school`&&e!==`frock`)),u=Object.keys(a9[l].slots)[0];return vS({sex:e,age:r,height:_S(-.5,.5),weight:_S(-.35,.45),muscle:_S(-.2,.3),race:[o,s,1-o-s],face:i,skin:_S(.36,.82),brows:gS(t===`m`?[1,2,4]:[2,3]),lips:t===`f`&&!a?_S(.1,.6):.05,hair:gS(Object.keys(o9).filter(e=>n(o9[e][1])&&(e!==`none`||r>50)&&e!==`afro01`)),hairColor:r>62?`#bdb8b0`:r>48?`#3a3531`:`#15100e`,beard:t===`m`&&!a?gS([`none`,`stubble`,`tache1`,`tache2`,`beard1`]):`none`,outfit:l,cloth:l===`suit`||l===`teef`?{}:{[u]:c()},extras:t===`f`?[`bindi`,`earrings`,`bangles`,`necklace`,`flowers`].filter(e=>c9[e]&&Math.random()<(a?.3:.6)):[],feet:l===`suit`?`shoes`:`sandals`})}var wS=[[`ಮುಖ`,[[`faceWide`,`ಅಗಲ`],[`faceLong`,`ಉದ್ದ`],[`faceFat`,`ತುಂಬಿದ ಮುಖ`],[`oval`,`ದುಂಡು ಆಕಾರ`],[`forehead`,`ಹಣೆ`],[`cheekBone`,`ಕೆನ್ನೆ ಮೂಳೆ`],[`cheek`,`ಕೆನ್ನೆ`],[`ears`,`ಕಿವಿ`]]],[`ಕಣ್ಣು`,[[`eyeSize`,`ಗಾತ್ರ`],[`eyeOpen`,`ತೆರೆದಿರುವುದು`],[`eyeTilt`,`ಓರೆ`],[`eyeApart`,`ನಡುವಿನ ದೂರ`]]],[`ಮೂಗು`,[[`noseWidth`,`ಅಗಲ`],[`noseLong`,`ಉದ್ದ`],[`noseOut`,`ಎತ್ತರ`],[`noseHump`,`ಬಾಗು`],[`noseTip`,`ತುದಿ`]]],[`ಬಾಯಿ, ಗದ್ದ`,[[`mouthWide`,`ಬಾಯಿ ಅಗಲ`],[`lipFull`,`ತುಟಿ ದಪ್ಪ`],[`jaw`,`ದವಡೆ`],[`chinWide`,`ಗದ್ದ ಅಗಲ`],[`chinLong`,`ಗದ್ದ ಉದ್ದ`],[`chinOut`,`ಗದ್ದ ಮುಂದೆ`]]]],TS={type:`change`},ES={type:`start`},eC={type:`end`},tC=new ga,nC=new bi,rC=Math.cos(70*ue.DEG2RAD),iC=new R,aC=2*Math.PI,oC={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sC=1e-6,cC=class extends fm{constructor(e,t=null){super(e,t),this.state=oC.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2},this.touches={ONE:0,TWO:2},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new de,this._lastTargetPosition=new R,this._quat=new de().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new um,this._sphericalDelta=new um,this._scale=1,this._panOffset=new R,this._rotateStart=new L,this._rotateEnd=new L,this._rotateDelta=new L,this._panStart=new L,this._panEnd=new L,this._panDelta=new L,this._dollyStart=new L,this._dollyEnd=new L,this._dollyDelta=new L,this._dollyDirection=new R,this._mouse=new L,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uC.bind(this),this._onPointerDown=lC.bind(this),this._onPointerUp=dC.bind(this),this._onContextMenu=vC.bind(this),this._onMouseWheel=mC.bind(this),this._onKeyDown=hC.bind(this),this._onTouchStart=gC.bind(this),this._onTouchMove=_C.bind(this),this._onMouseDown=fC.bind(this),this._onMouseMove=pC.bind(this),this._interceptControlDown=yC.bind(this),this._interceptControlUp=bC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=oC.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(TS),this.update(),this.state=oC.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;iC.copy(t).sub(this.target),iC.applyQuaternion(this._quat),this._spherical.setFromVector3(iC),this.autoRotate&&this.state===oC.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=aC:n>Math.PI&&(n-=aC),r<-Math.PI?r+=aC:r>Math.PI&&(r-=aC),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(iC.setFromSpherical(this._spherical),iC.applyQuaternion(this._quatInverse),t.copy(this.target).add(iC),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=iC.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new R(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new R(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=iC.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(tC.origin.copy(this.object.position),tC.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tC.direction))<rC?this.object.lookAt(this.target):(nC.setFromNormalAndCoplanarPoint(this.object.up,this.target),tC.intersectPlane(nC,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>sC||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sC||this._lastTargetPosition.distanceToSquared(this.target)>sC?(this.dispatchEvent(TS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?aC/60/60*this.autoRotateSpeed:aC/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){iC.setFromMatrixColumn(t,0),iC.multiplyScalar(-e),this._panOffset.add(iC)}_panUp(e,t){this.screenSpacePanning===!0?iC.setFromMatrixColumn(t,1):(iC.setFromMatrixColumn(t,0),iC.crossVectors(this.object.up,iC)),iC.multiplyScalar(e),this._panOffset.add(iC)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;iC.copy(r).sub(this.target);let i=iC.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(aC*this._rotateDelta.x/t.clientHeight),this._rotateUp(aC*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(aC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-aC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(aC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-aC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(aC*this._rotateDelta.x/t.clientHeight),this._rotateUp(aC*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new L,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lC(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function uC(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function dC(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(eC),this.state=oC.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function fC(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case 1:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=oC.DOLLY;break;case 0:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=oC.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=oC.ROTATE}break;case 2:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=oC.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=oC.PAN}break;default:this.state=oC.NONE}this.state!==oC.NONE&&this.dispatchEvent(ES)}function pC(e){switch(this.state){case oC.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case oC.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case oC.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function mC(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===oC.NONE&&(e.preventDefault(),this.dispatchEvent(ES),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(eC))}function hC(e){this.enabled!==!1&&this._handleKeyDown(e)}function gC(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case 0:if(this.enableRotate===!1){this.state=oC.NONE;break}this._handleTouchStartRotate(e),this.state=oC.TOUCH_ROTATE;break;case 1:if(this.enablePan===!1){this.state=oC.NONE;break}this._handleTouchStartPan(e),this.state=oC.TOUCH_PAN;break;default:this.state=oC.NONE}break;case 2:switch(this.touches.TWO){case 2:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=oC.TOUCH_DOLLY_PAN;break;case 3:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=oC.TOUCH_DOLLY_ROTATE;break;default:this.state=oC.NONE}break;default:this.state=oC.NONE}this.state!==oC.NONE&&this.dispatchEvent(ES)}function _C(e){switch(this._trackPointer(e),this.state){case oC.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case oC.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case oC.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case oC.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=oC.NONE}}function vC(e){this.enabled!==!1&&e.preventDefault()}function yC(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function bC(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var xC=(e=0,t=0,n=0)=>new R(e,t,n),{sin:SC,cos:CC,min:wC,max:TC,abs:EC,PI:ew}=Math,tw=(e,t,n)=>e+(t-e)*n,nw=(e,t,n)=>(n=TC(0,wC(1,(n-e)/(t-e))))*n*(3-2*n),rw=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=TC(0,wC(1,(t-e[n][0])/(e[n+1][0]-e[n][0])));return tw(e[n][1],e[n+1][1],r)},iw=e=>{let t=e[0][0],n=e[e.length-1][0],r=Array.from({length:121},(r,i)=>rw(e,tw(t,n,i/120)));for(let e=0;e<14;e++)r=r.map((e,t)=>t&&t<120?(r[t-1]+2*e+r[t+1])/4:e);return e=>{let i=TC(0,wC(119.999999,(e-t)/(n-t)*120)),a=Math.floor(i);return tw(r[a],r[a+1],i-a)}},aw=matchMedia(`(pointer: coarse)`).matches,ow=-.122,sw=.122,cw=0,lw=e=>uw(e)+cw*nw(-.126,-.1,e)*nw(-.01,-.06,e),uw=iw([[ow,.006],[-.11,.024],[-.09,.047],[-.065,.066],[-.03,.079],[.01,.084],[.05,.082],[.085,.07],[.106,.052],[.117,.034],[sw,.008]]),dw=iw([[ow,.074],[-.105,.083],[-.07,.087],[-.03,.087],[.02,.09],[.06,.084],[.093,.064],[.11,.042],[sw,0]]),fw=iw([[ow,.05],[-.105,.025],[-.08,-.02],[-.05,-.062],[0,-.096],[.05,-.098],[.09,-.078],[.108,-.055],[sw,-.018]]);function pw(e,t,n=0,r=!1){let i=TC(ow,wC(sw,t)),a=lw(i)+n,o=dw(i),s=fw(i),c=(o+s)/2,l=(o-s)/2+n,u=(EC(SC(e))**2.25+EC(CC(e))**2.25)**(-1/2.25),d=xC(SC(e)*u*a,t,c+CC(e)*u*l);return r&&d.z>0&&(d.z+=.0125*Math.exp(-((d.x/.0075)**2))*nw(-.022,-.046,t)*nw(-.054,-.047,t)),d}function mw(e,t,n){let r=lw(t);return xC(e,t,(dw(t)+fw(t))/2+(dw(t)-fw(t))/2*TC(0,1-(EC(e)/r)**2.25)**(1/2.25)+n)}var hw=class{p=[];uv=[];i=[];low=[];add(e,t,n,r=()=>0){let i=this.p.length/3;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){let o=n(a/e,i/t);this.p.push(o.x,o.y,o.z),this.uv.push(a/e,i/t),this.low.push(r(i/t))}let a=e+1;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=i+n*a+t;this.i.push(e,e+1,e+a,e+1,e+a+1,e+a)}let o=this.i.length-e*t*6,s=this.p,c=[0,0,0],l=s.length/3-i;for(let e=i*3;e<s.length;e++)c[e%3]+=s[e]/l;let u=0;for(let e=o;e<this.i.length;e+=3){let[t,n,r]=[this.i[e]*3,this.i[e+1]*3,this.i[e+2]*3],i=(e,t)=>s[e+t]-c[t];u+=i(t,0)*(i(n,1)*i(r,2)-i(n,2)*i(r,1))-i(t,1)*(i(n,0)*i(r,2)-i(n,2)*i(r,0))+i(t,2)*(i(n,0)*i(r,1)-i(n,1)*i(r,0))}if(u<0)for(let e=o;e<this.i.length;e+=3){let t=this.i[e];this.i[e]=this.i[e+1],this.i[e+1]=t}return this}lock(e,t,n,r={}){let i=new tl(e,!1,`centripetal`),a=r.from||xC(0,.01,-.01);return this.add(10,aw?9:14,(e,o)=>{let s=i.getPointAt(o),c=i.getTangentAt(o),l=s.clone().sub(a);l.addScaledVector(c,-l.dot(c)).normalize();let u=c.clone().cross(l),d=e*2*ew,f=TC(.015,tw(r.root??.6,1,nw(0,.35,o))*(o>.35?TC(0,1-((o-.35)/.65)**1.9)*(1-(r.tip||0))+(r.tip||0):1)),p=SC(d),m=p>0?1-.18*EC(CC(d)):.5;return s.addScaledVector(u,CC(d)*t*f).addScaledVector(l,p*n*f*m)},r.low)}ball(e,t,n=16){return this.add(n,n>>1,(n,r)=>{let i=-n*2*ew,a=r*ew;return xC(SC(a)*CC(i)*t.x,CC(a)*t.y,SC(a)*SC(i)*t.z).add(e)})}},gw=null,_w=()=>{if(gw)return gw;let e=[95,95,95,165,255,255,255,255];return gw=new So(new Uint8Array(e.flatMap(e=>[e,e,e,255])),e.length,1),gw.minFilter=gw.magFilter=Sc,gw.needsUpdate=!0,gw},vw=e=>new pd({gradientMap:_w(),side:2,...e});function yw(e,t){let n=new _a({color:e,side:1});return n.onBeforeCompile=e=>{e.uniforms.uW={value:t},e.vertexShader=`uniform float uW;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed += normalize(normal) * uW;`)},n.customProgramCacheKey=()=>`ink`,n}function bw(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=(t,n=0)=>`#`+e.clone().multiplyScalar(t).lerp(new U(`#ffd9c0`),n).getHexString(),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,r(.8)),i.addColorStop(.25,r(1.05)),i.addColorStop(.7,r(1)),i.addColorStop(1,r(.7)),n.fillStyle=i,n.fillRect(0,0,256,256),n.fillStyle=r(1.7,.1),n.beginPath(),n.moveTo(0,89.6);for(let e=0;e<=16;e++)n.lineTo(e/16*256,256*(e%2?.31:.35));for(let e=16;e>=0;e--)n.lineTo(e/16*256,256*(e%2?.45:.39));n.fill();let a=new lc(t);return a.colorSpace=S,a.flipY=!1,a}var xw=.154,Sw=.172,Cw=-.112,ww=class extends y9{face=null;crown={w:.09,y:.2,z:0};look(e){let t=this.face;if(!t)return;let n=t=>TC(0,wC(1.2,e[t]||0)),r=this.bones.eye_l,i=e=>Math.round(e*24)/24,a={blink:i(wC(1,n(`blink`))),smile:i(wC(1,n(`smile`))),sad:i(wC(1,n(`sad`)+.6*n(`fear`))),angry:i(wC(1,n(`angry`)+.7*n(`disgust`))),surprise:i(wC(1,n(`surprise`)+.8*n(`fear`))),open:i(wC(1,.62*n(`smile`)+.9*n(`aa`)+.4*n(`ee`)+.5*n(`oo`)+.75*n(`oh`)+.7*n(`surprise`)+.3*n(`fear`)+.12*n(`ff`))*(1-.85*wC(1,n(`mm`)))),wide:i(wC(1,n(`ee`))),round:i(wC(1,n(`oo`)+.7*n(`oh`)+.8*n(`surprise`))),gx:r?i(TC(-1,wC(1,r.rotation.y*2.5))):0,gy:r?i(TC(-1,wC(1,-r.rotation.x*2.5))):0},o=JSON.stringify(a);o!==t.key&&(t.key=o,function(e,t,n,r,i){let a=e.canvas.width,o=a/xw,s=t.sex>.5,c=t.age<15,l=e=>`#`+e.getHexString(),u=i.clone().lerp(new U(`#a8402a`),.42),d=`#2a1512`,f=e=>(e+xw/2)*o,p=e=>(.059999999999999984-e)*o;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,e.canvas.height),e.lineCap=e.lineJoin=`round`;let m=e=>t.face[e]||0,h=(s?1.1:1.04)*(c?1.12:1)*(1+.13*m(`eyeSize`)),g=nw(56,74,t.age),[_,v]={brown:[`#5a2410`,`#d98a3c`],brownlight:[`#8a4a14`,`#f2c065`],green:[`#1c5a34`,`#7fd48a`],blue:[`#163f8a`,`#74c8ff`],grey:[`#3a4452`,`#b8c8d8`]}[t.eyes]||[`#5a2410`,`#d98a3c`];for(let t of[1,-1]){let r=f(t*.046),i=p(-.052),a=e.createRadialGradient(r,i,0,r,i,.017*o);a.addColorStop(0,`rgba(240,90,70,${(s?.34:.14)+.12*n.smile})`),a.addColorStop(1,`rgba(240,90,70,0)`),e.fillStyle=a,e.beginPath(),e.ellipse(r,i,.019*o,.011*o,0,0,7),e.fill()}for(let i of[1,-1]){e.save(),e.translate(f(i*(.0365+.0035*m(`eyeApart`))),p(-.022)),e.scale(i*o*h,-o*h);let a=TC(0,(1-n.blink)*(1+.18*n.surprise-.14*n.smile-.16*n.angry-.1*n.sad)),g=s?.0195:.0192,y=(s?.0185:.0138)*a,b=(s?.0155:.0118)*(.25+.75*a)*(1-.35*n.smile*n.blink),x=s?.0025:.002,S=-.0045*n.angry+.003*n.sad,C=n.smile*nw(.6,1,n.blink)*.012,w=()=>{e.moveTo(-g,-.004+S*.4),e.bezierCurveTo(-g*.75,y*1.12+S+C,g*.45,y*1.35-S*.4+C,g,x-.001-.002*n.sad)},T=()=>{e.bezierCurveTo(g*.85,-b*.95,-g*.45,-b*1.28,-g,-.004+S*.4)};if(a>.06){e.save(),e.beginPath(),w(),T(),e.closePath(),e.fillStyle=`#fffdfb`,e.fill(),e.clip();let t=-8e-4+i*n.gx*.006,r=-6e-4+n.gy*.004,a=s?.0118:.0102,o=s?.0162:.0132,c=e.createLinearGradient(0,r+o,0,r-o);c.addColorStop(0,_),c.addColorStop(.45,_),c.addColorStop(1,v),e.fillStyle=c,e.beginPath(),e.ellipse(t,r,a,o,0,0,7),e.fill(),e.lineWidth=.0013,e.strokeStyle=`#1c0a06`,e.stroke(),e.fillStyle=`#140705`,e.beginPath(),e.ellipse(t,r+.001,a*.42,o*.46,0,0,7),e.fill(),e.globalAlpha=.55,e.fillStyle=v,e.beginPath(),e.ellipse(t,r-o*.62,a*.6,o*.24,0,0,7),e.fill(),e.globalAlpha=1,e.fillStyle=`rgba(40,14,30,.3)`,e.beginPath(),e.rect(-.03,y*.52,.06,.03),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(t-i*a*.36,r+o*.42,a*.33,o*.27,0,0,7),e.fill(),e.beginPath(),e.ellipse(t+i*a*.42,r-o*.42,a*.16,o*.12,0,0,7),e.fill(),e.restore()}e.fillStyle=e.strokeStyle=d,e.beginPath(),w();let E=s?.0042:.0034;if(e.lineTo(g+(s?.0052:.0022),x+(s?.0045:.002)),e.bezierCurveTo(g*.5,y*1.35+E-S*.4+C,-g*.7,y*1.12+E*.75+S+C,-g,-.004+S*.4),e.closePath(),e.fill(),s)for(let[t,n,r,i]of[[g*.98,.002,g+.0062,8e-4],[g*.8,y*.55,g+.0045,y*.62+.0052]])e.lineWidth=.0014,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo((t+r)/2+.001,(n+i)/2-8e-4,r,i),e.stroke();e.lineWidth=9e-4,e.globalAlpha=.75,a>.2&&(e.beginPath(),e.moveTo(g*.86,-b*.42),e.quadraticCurveTo(g*.45,-b*1.03,-g*.15,-b*1.02),e.stroke()),e.globalAlpha=.6,e.strokeStyle=l(u),e.beginPath(),e.moveTo(-g*.6,y*.95+.0062),e.quadraticCurveTo(g*.2,y*1.12+.0082,g*.92,y*.45+.0068),e.stroke(),e.globalAlpha=1,e.restore(),e.save(),e.translate(f(i*(.0375+.0035*m(`eyeApart`))),p(.0125+.002*m(`eyeSize`)+.007*n.surprise+.002*n.smile-.004*n.angry+(c?.003:0))),e.scale(i*o,-o);let D=[1,1.2,.8,1.5][(t.brows||1)-1]*(s?.0023:.0042),O=-.007*n.angry+.007*n.sad;e.fillStyle=r,e.beginPath(),e.moveTo(-.0195,O-D*.5),e.quadraticCurveTo(.002,.0065+O*.2-D*.4,.023,-.001-.003*n.sad),e.quadraticCurveTo(.002,.0065+O*.2+D,-.0195,O+D*.6),e.closePath(),e.fill(),e.restore()}if(g>0){e.globalAlpha=.6*g,e.strokeStyle=l(u),e.lineWidth=.001*o;let t=t=>{e.beginPath(),e.moveTo(f(t[0]),p(t[1])),e.quadraticCurveTo(f(t[2]),p(t[3]),f(t[4]),p(t[5])),e.stroke()};for(let e of[1,-1])t([e*.013,-.052,e*.024,-.06,e*.0265,-.075]),t([e*.024,-.044,e*.036,-.049,e*.048,-.043]);for(let e of[.034,.042])t([-.026,e,0,e+.003,.026,e]);e.globalAlpha=1}e.fillStyle=l(u),e.globalAlpha=.65,e.beginPath(),e.moveTo(f(5e-4),p(-.0475)),e.quadraticCurveTo(f(.0055),p(-.0525),f(-.001),p(-.0535)),e.fill(),e.globalAlpha=1;{let r=(.0125+.0075*n.smile+.004*n.wide-.005*n.round)*(s?.95:1.05)*(1+.2*m(`mouthWide`)),i=n.open*(1-.1*n.wide),a=.0052*n.smile+.0012-.006*n.sad-.003*n.angry,c=.019*i;if(e.save(),e.translate(f(0),p(-.0745)),e.scale(o,-o),e.lineWidth=.0012,e.strokeStyle=d,i>.06){let t=()=>{e.beginPath(),e.moveTo(-r,a),e.quadraticCurveTo(0,-a*.4+.003*n.round,r,a),e.bezierCurveTo(r*.85,-c*1.05,-r*.85,-c*1.05,-r,a),e.closePath()};t(),e.fillStyle=`#7d1f24`,e.fill(),e.save(),e.clip(),e.fillStyle=`#ef7f7c`,e.beginPath(),e.ellipse(0,-c*.86,r*.62,c*.42,0,0,7),e.fill(),e.fillStyle=`#fffdf8`,e.beginPath(),e.rect(-r*.86,-a*.4-wC(.0042,c*.34),r*1.72,.02),e.fill(),e.restore(),t(),e.stroke()}else e.beginPath(),e.moveTo(-r,a),e.quadraticCurveTo(0,-a*.9,r,a),e.stroke(),e.lineWidth=8e-4,e.globalAlpha=.35,e.beginPath(),e.moveTo(-.004,-.0065),e.quadraticCurveTo(0,-.0075,.004,-.0065),e.stroke();s&&t.lips>.2&&(e.globalAlpha=.45*t.lips,e.strokeStyle=`#c8303a`,e.lineWidth=.002,e.beginPath(),e.moveTo(-r*.7,-c*.75-.0022+a*.2),e.quadraticCurveTo(0,-c*.85-.0045,r*.7,-c*.75-.0022+a*.2),e.stroke()),e.restore()}if(!s&&!c&&t.beard!==`none`){let n=/^(tache|beard)/.test(t.beard),i=t.beard.startsWith(`beard`);if(e.fillStyle=r,e.save(),e.translate(f(0),p(-.064)),e.scale(o,-o),n)for(let n of[1,-1]){let r=t.beard===`tache2`?.027:.021;e.beginPath(),e.moveTo(n*8e-4,.0014),e.bezierCurveTo(n*r*.4,.0034,n*r*.8,-5e-4,n*r,-.0075),e.bezierCurveTo(n*r*.7,-.0045,n*r*.35,-.0035,n*8e-4,-.0032),e.closePath(),e.fill()}e.restore(),(i||t.beard===`stubble`)&&(e.save(),e.globalAlpha=i?1:.28,e.translate(f(0),p(0)),e.scale(o,-o),e.beginPath(),e.moveTo(-.083,0),e.lineTo(-.072,-.028),e.quadraticCurveTo(-.055,-.068,-.027,-.075),e.quadraticCurveTo(-.024,-.092,-.012,-.0955),e.quadraticCurveTo(0,-.0925,.012,-.0955),e.quadraticCurveTo(.024,-.092,.027,-.075),e.quadraticCurveTo(.055,-.068,.072,-.028),e.lineTo(.083,0),e.lineTo(.083,-.13),e.lineTo(-.083,-.13),e.closePath(),e.fill(),e.restore())}if(t.extras.includes(`bindi`)&&(e.fillStyle=`#b01226`,e.beginPath(),e.arc(f(0),p(.0175),.0032*o,0,7),e.fill()),t.extras.includes(`tilaka`)&&(e.fillStyle=`#b01226`,e.beginPath(),e.ellipse(f(0),p(.026),.0022*o,.011*o,0,0,7),e.fill()),t.extras.includes(`vibhuti`)){e.strokeStyle=`#f2eee4`,e.lineWidth=.0028*o;for(let t=0;t<3;t++)e.beginPath(),e.moveTo(f(-.03),p(.021+t*.0065)),e.quadraticCurveTo(f(0),p(.0235+t*.0065),f(.03),p(.021+t*.0065)),e.stroke()}}(t.x,this.spec,a,t.hair,t.tone),t.t.needsUpdate=!0)}async build(e){if(!await super.build({...e,hair:`none`,beard:`none`,lines:void 0,grey:void 0,extras:e.extras.filter(e=>e===`bangles`||e===`necklace`)}))return!1;this.spec=e;let t=e.sex>.5,n=e.age<15,r=this.rest,i=x7(e.skin).lerp(new U(`#ffd9b8`),.22),a=new U(e.hairColor),o=a.clone().lerp(new U(`#8a5a4c`),a.getHSL({h:0,s:0,l:0}).l<.12?.34:0),s=new U(`#1d0f10`),c=n?1.02:t?1:1.03,l=xC(0,r.eye_l.y+.02*c,r.eye_l.z+.006-.088*c),u=this.meshes[0].skeleton,d=u.bones.map(e=>e.name),f=d.indexOf(`head`),p=d.indexOf(`spine_03`);cw=(t||n?0:.0085)+.007*(e.face.jaw||0);let m=[],h=e=>r.neck_01.y+(t?.012:0);for(let t of this.meshes){if(/^(eyes|teeth|tongue|lashes|brows\d)$/.test(t.name)){this.root.remove(t),t.geometry.dispose();for(let e of[t.material].flat())e.dispose();continue}if(t.name===`body`){let e=t.geometry.attributes.position,n=t.geometry.index,r=[];for(let t=0;t<n.count;t+=3)[0,1,2].every(r=>e.getY(n.getX(t+r))<h(e.getZ(n.getX(t+r)))||EC(e.getX(n.getX(t+r)))>.13)&&r.push(n.getX(t),n.getX(t+1),n.getX(t+2));t.geometry.setIndex(r),t.morphTargetInfluences=void 0,t.geometry.morphAttributes={}}let n=[t.material].flat().map(n=>{let r=t.name===`body`?vw({color:i}):vw({color:n.color,map:n.map,transparent:n.transparent,alphaTest:n.alphaTest,side:n.side});if(t.name!==`body`&&(n.map=null),/^jeans/.test(t.name)){let n=(e.cloth[t.name]?.color||`#ffffff`).toLowerCase();r.map=null,r.color=new U(n===`#ffffff`?`#3d5a94`:n)}return n.dispose(),r});t.receiveShadow=!1,t.material=Array.isArray(t.material)?n:n[0],m.push(t)}let g=1+.07*(e.face.faceWide||0)+.04*TC(0,e.weight),_=(e,t,n,r=!0)=>{let i=t.p.length/3,a=new fi,o=new Uint8Array(i*4),s=new Uint8Array(i*4),d=new Float32Array(i*3);for(let e=0;e<i;e++){d[e*3]=t.p[e*3]*c*g+l.x,d[e*3+1]=t.p[e*3+1]*c+l.y,d[e*3+2]=t.p[e*3+2]*c+l.z;let n=Math.round(t.low[e]*255);o[e*4]=f,o[e*4+1]=p,s[e*4]=255-n,s[e*4+1]=n}a.setAttribute(`position`,new Cr(d,3)),a.setAttribute(`uv`,new W(t.uv,2)),a.setAttribute(`skinIndex`,new Cr(o,4)),a.setAttribute(`skinWeight`,new Cr(s,4,!0)),a.setIndex(t.i),a.computeVertexNormals();let h=a.attributes.normal,_=new Map;for(let e=0;e<i;e++){let t=`${Math.round(d[e*3]*1e5)},${Math.round(d[e*3+1]*1e5)},${Math.round(d[e*3+2]*1e5)}`,n=_.get(t);n?n.push(e):_.set(t,[e])}for(let e of _.values())if(e.length>1){let t=xC();for(let n of e)t.add(xC(h.getX(n),h.getY(n),h.getZ(n)));t.normalize();for(let n of e)h.setXYZ(n,t.x,t.y,t.z)}let v=new bo(a,n);return v.name=e,v.bind(u,new B),v.castShadow=r,v.receiveShadow=!1,v.frustumCulled=!1,m.push(v),this.root.add(v),v};{let e=(r.neck_01.y-.035-l.y)/c,a=(r.neck_01.z+.004-l.z)/c,o=n?.78:t?.86:1.08,s=_(`neck`,new hw().add(36,20,(n,r)=>{let i=n*2*ew,s=1-r,c=o*(.05+(t?.034:.016)*nw(.42,0,s));return xC(SC(i)*c,tw(e,-.072,s),tw(a,-.012,s)+CC(i)*c*tw(.8,.95,s))},e=>nw(.35,1,e)),vw({color:`#ffffff`,vertexColors:!0})),u=s.geometry.attributes.position,d=new Float32Array(u.count*3),f=i.clone().lerp(new U(`#8a3a2a`),.42).multiplyScalar(.82);for(let e=0;e<u.count;e++)(u.getY(e)>l.y+-.134*c?f:i).toArray(d,e*3);s.geometry.setAttribute(`color`,new Cr(d,3));let p=r.neck_01.z,m=this.meshes.find(e=>e.name===`body`),h=xC(0,0,0),g=xC(0,0,0);for(let e of[s,m]){if(!e)continue;let t=e.geometry.attributes.position,n=e.geometry.attributes.normal;for(let i=0;i<t.count;i++){let a=t.getX(i),o=t.getY(i)-r.neck_01.y,c=e===s?1:nw(-.13,-.05,o)*nw(.12,.06,EC(a));!c||o>.3||(h.set(a/.06,.15,(t.getZ(i)-p)/.06).normalize(),g.fromBufferAttribute(n,i).lerp(h,c).normalize(),n.setXYZ(i,g.x,g.y,g.z))}n.needsUpdate=!0}}let v=new hw().add(aw?48:72,aw?40:64,(e,t)=>pw(e*2*ew,tw(sw,ow,t),0,!0));for(let e of[1,-1])v.add(16,10,(t,n)=>{let r=t*2*ew*e,i=n*ew,a=SC(i),o=SC(r)*a,s=CC(r)*a,c=CC(i)>0?.005*Math.exp(-((o/.6)**2)-(s/.5)**2):0;return xC(e*(CC(i)*.006-c),o*.024,s*.0145).applyAxisAngle(xC(0,1,0),e*.5).add(xC(e*.0825,-.026+s*.006,-.012))});_(`head`,v,vw({color:i}));{let e=m[m.length-1].geometry,t=e.attributes.position,n=e.attributes.normal;for(let e=0;e<t.count;e++){let r=xC((t.getX(e)-l.x)*.9,(t.getY(e)-l.y)*.45,t.getZ(e)-l.z+.03).normalize(),i=xC(n.getX(e),n.getY(e),n.getZ(e)),a=nw(-.02,.03,t.getZ(e)-l.z);i.lerp(r,a*.9).normalize(),n.setXYZ(e,i.x,i.y,i.z)}}let y=document.createElement(`canvas`);y.width=1024,y.height=Math.round(y.width*Sw/xw);let b=new lc(y);b.colorSpace=S,b.anisotropy=8;let x=`#`+o.clone().multiplyScalar(.7).getHexString(),C=new hw().add(40,44,(e,t)=>{let n=tw(.059999999999999984,Cw,t);return mw((e-.5)*2*wC(xw/2,lw(n)*.985),n,9e-4)});for(let e=0;e<C.uv.length;e+=2)C.uv[e]=C.p[e/2*3]/xw+.5,C.uv[e+1]=1-C.uv[e+1];_(`face`,C,new pd({map:b,transparent:!0,gradientMap:_w(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);{let e=m[m.length-1].geometry.attributes.normal;for(let t=0;t<e.count;t++)e.setXYZ(t,0,.35,.94)}this.face={x:y.getContext(`2d`),t:b,hair:x,tone:i,key:``};let w=e.hair,T=e.extras.includes(`turban`),E=new hw,D=new hw,O=new hw,k=new hw,A=(e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff)(77);if(w!==`none`){let t=e=>rw([[0,.066],[.7,.06],[1.15,.02],[1.35,-.004],[1.75,0],[2.1,-.05],[3.2,-.07]],EC(e)),n=w===`afro01`,i=/long|braid|pony|bun|bob/.test(w);E.add(64,26,(e,n)=>{let r=(e-.5)*2*ew,i=tw(.134,t(r),n**1.15),a=(T&&i>.03?.004:.013)*nw(1,.9,n);return n<.02?xC(0,.124,-.009):pw(r,wC(i,sw),a)});let a=(e,t,n)=>pw(e,t,n);if(n||!i){let e=n?1.18:1,r=n?.17:.05,i=w===`short02`?.012:0,o=w===`short04`?.42:.16;if(w===`swept`&&!T){for(let e=0;e<9;e++){let n=e/8*2-1,r=+n,i=1-.45*EC(n);E.lock([a(r,t(r)+.002,.004),a(r*.98,.088,.02+.016*i),a(r*.9+.05,.119,.024+.012*i),xC(SC(r)*.062+.004,.135-.02*EC(n),-.045),xC(SC(r)*.075,.1-.03*EC(n),-.108)],.0185,.012,{root:.8})}for(let e=0;e<9;e++){let t=ew+(e/8*2-1)*1.35;E.lock([a(t,.112,.014),a(t,.07,.022),a(t,.01,.018),a(t,-.05-.012*A(),.006)],.021,.01)}}if(!T&&w!==`swept`)for(let t=0;t<3;t++){let s=[9,11,9][t],c=[.114,.1,.119][t];for(let l=0;l<s;l++){let u=l/(s-1)*2-1,d=u*[.75,1.05,2.2][t],f=d*1.12+o+(A()-.5)*.12,p=tw([.03,.022,.05][t],[-.01,-.012,.03][t],EC(u)**1.5)+i*(1-EC(u))+(A()-.5)*.014;if(t===2){let t=d+ew;E.lock([a(t*.96,c,.012),a(t,.08,.026*e),a(t+r*.6,.02,.026*e),a(t-r*.4,-.03,.018),a(t+r*.6,-.07-A()*.015,.014+.01*A())],.023,.012)}else E.lock([a(d*.8-.2,c,.01),a(d*.95-r*.6,.095,(.032-.006*t)*e),a(f+r*.5,.066+i,(.029-.004*t)*e),a(f-r*.15,p+.012,.02*e),a(f+.1+r*.6,p-.006,.014)],.0165*(n?1.05:1),.0095)}}if(!T)for(let t of[1,-1])for(let i=0;i<6;i++){let o=t*(1.15+i*.22),s=[-.008,.006,.01,-.02,-.05,-.066][i]+(n||w===`short01`?0:i<3?.012:0);E.lock([a(o*.8,.105,.012),a(o-t*r*.5,.068,.024*e),a(o+t*r*.6,.028,.017*e),a(o+t*.03,s,.004)],.018,.009)}if(!T&&w!==`swept`)for(let e=0;e<(n?40:18);e++){let t=(e+(n?.5:2.5))/(n?40:18),r=e*2.39996,i=Math.asin(1-t*.8),a=xC(SC(r)*CC(i),SC(i),CC(r)*CC(i)),o=tw(.85,1.2,A()),s=a.clone().cross(xC(0,1,.01)).normalize().multiplyScalar(e%2?1:-1),c=xC(0,-1,a.z>.3?.4:-.1).addScaledVector(a,-a.dot(xC(0,-1,0))).normalize(),l=(e,t,n)=>a.clone().multiplyScalar(.1).addScaledVector(s,t*o).addScaledVector(c,n*o).normalize().multiplyScalar(.1+e*o).add(xC(0,.012,-.012));E.lock(n?[l(0,0,-.012),l(.02,.004,-.006),l(.028,.017,.012),l(.024,.018,.034),l(.016,.004,.048),l(.017,-.008,.04)]:[l(.004,0,-.03),l(.021,.004,-.01),l(.026,.01,.024),l(.024,.018,.058)],n?.0165:.017,.0095)}}else{let e=w===`bob02`?-.1:-.02;for(let t of[1,-1]){for(let e=0;e<5;e++){let n=e/4,r=t*tw(.12,1,n);E.lock([a(0+t*.03,.121-n*.012,.008),a(t*tw(.1,.7,n),.1,.022),a(r,.064,.024),a(t*tw(.42,1.16,n),tw(.03,.005,n),.017),a(t*tw(.62,1.26,n),tw(.004,-.03,n),.011)],.0155,.007)}E.lock([a(t*.5,.108,.012),a(t*1.05,.06,.022),a(t*1.2,0,.018),a(t*1.12,-.06,.016),xC(t*.074,-.125,.052),xC(t*.064,-.165,.058)],.0115,.006,{root:.8}),E.lock([a(t*.5,.108,.012),a(t*1.18,.05,.022),a(t*1.36,-.02,.02),a(t*1.3,-.08,.02),xC(t*.07,-.118,.03)],.0095,.006,{root:.8});for(let n=0;n<6;n++){let r=t*(1.35+n*.32);E.lock([a(t*.2+r*.3,.119,.008),a(r*.9,.08,.022),a(r,.02,.022),a(tw(r,t*ew,.35),e,.018),a(tw(r,t*ew,w===`bob02`||w===`long01`?.1:.7),w===`bob02`?-.12:-.066,w===`bob02`?.02:.01)],.024,.01,w===`bob02`?{tip:.3}:{})}}let t=(e,t)=>n=>nw(e,t,n);if(w===`long01`)for(let e=0;e<11;e++){let n=tw(1.55,2*ew-1.55,e/10),r=SC(n)*.09,i=CC(n)*.09-.02;E.lock([a(n,.05,.016),a(n,-.04,.02),xC(r*1.05,-.14,i-.01),xC(r*1.25,-.25,i-.035),xC(r*1.1+(A()-.5)*.02,-.36-A()*.03,i-.03)],.029,.011,{low:t(.35,.85)})}if(w===`ponytail01`){let e=a(ew,.075,.012);D.ball(e,xC(.017,.017,.014));for(let t=0;t<7;t++){let n=(t-3)*.009;E.lock([e,xC(n*1.4,.09,-.16),xC(n*2.4,0,-.185),xC(n*2.2,-.12,-.165),xC(n*1.4,-.22-A()*.03,-.135)],.02,.012,{from:xC(0,0,-.1)})}}if(w===`bun`){let e=a(ew,.035,.034);E.ball(e,xC(.047,.044,.038),28);for(let t=0;t<5;t++){let n=t/5*6.283;E.lock([0,.25,.5,.75,1].map(t=>xC(CC(n+t*2.4)*.043*SC(.4+t*2.4),SC(n+t*2.4)*.041*SC(.4+t*2.4),-.036*(.3+SC(t*2.6))).add(e)),.013,.007,{from:e})}}if(w===`braid01`){let e=r.upperarm_l,n=(e,t,n)=>xC((e-l.x)/c,(t-l.y)/c,(n-l.z)/c),i=r.spine_03.z+.135,o=new tl([a(2.75,-.05,.012),n(.075,r.neck_01.y+.03,r.neck_01.z-.035),n(e.x*.62,e.y+.07,r.neck_01.z+.02),n(e.x*.64,e.y+0,i-.01),n(e.x*.6,e.y-.09,i+.02),n(e.x*.56,e.y-.2,i+.005),n(e.x*.54,e.y-.3,i-.02)],!1,`centripetal`),s=t(.08,.34),u=e=>tw(.021,.012,e);for(let e=0;e<15;e++)for(let t of[1,-1]){let n=(e+(t>0?0:.5))/15*.94,r=o.getPointAt(n),i=o.getTangentAt(n),a=xC(.25,.1,1).lerp(xC(.6,.3,-1),nw(.3,.05,n));a.addScaledVector(i,-a.dot(i)).normalize();let c=i.clone().cross(a).multiplyScalar(t),l=u(n),d=s(n),f=(e,t,n)=>r.clone().addScaledVector(c,e*l).addScaledVector(i,t*l).addScaledVector(a,n*l);E.lock([f(1,-1.3,-.1),f(.95,-.4,.45),f(.45,.5,.75),f(-.35,1.25,.5)],l*.72,l*.62,{root:.75,tip:.25,from:r.clone().addScaledVector(a,-l),low:()=>d})}{let e=o.getPointAt(.95),t=o.getTangentAt(.95),n=D.p.length/3;D.ball(e,xC(.012,.009,.012));for(let e=n;e<D.p.length/3;e++)D.low[e]=1;for(let n=0;n<5;n++)E.lock([e,e.clone().addScaledVector(t,.025).add(xC((n-2)*.006,0,.004)),e.clone().addScaledVector(t,.06).add(xC((n-2)*.004,0,0))],.007,.006,{low:()=>1})}for(let e=0;e<26;e++){let t=.02+e/26*.3,n=o.getPointAt(t),r=o.getTangentAt(t),i=xC(.3,.9,.4).cross(r).normalize(),a=r.clone().cross(i),c=e*2.4,l=i.multiplyScalar(CC(c)).addScaledVector(a,SC(c)),d=n.clone().addScaledVector(l,u(t)*1.45),f=r.clone(),p=l.clone().cross(f),m=s(t);for(let e=0;e<5;e++){let t=e*1.2566,r=f.clone().multiplyScalar(CC(t)).addScaledVector(p,SC(t));O.lock([d,d.clone().addScaledVector(r,.006).addScaledVector(l,.002),d.clone().addScaledVector(r,.0115).addScaledVector(l,5e-4)],.0042,.0016,{from:n,low:()=>m,tip:.35})}}}}if(e.extras.includes(`flowers`)){if(w===`bun`){let e=a(ew,.035,.026);for(let t=0;t<40;t++){let n=t/20*ew;O.ball(xC(CC(n)*.05,SC(n)*.048,t%2*-.01).add(e),xC(.0072,.0072,.0072),8)}}else for(let e=0;e<80;e++){let t=e/79*2-1;O.ball(a(ew+t*1.2,.055-.03*t*t+(e%2-.5)*.01,.034),xC(.0072,.0072,.0072),8)}}_(`hair`,E,vw({map:bw(o)}))}if(T){let t=new hw,n=e.cloth.turban||{color:`#d8602a`};for(let e=0;e<4;e++){let n=.05+e*.017,r=e%2?1:-1;t.add(64,12,(t,i)=>{let a=t*2*ew,o=i*2*ew,s=.0165*(1-.12*(.5+.5*CC(a*3+o))),c=pw(a,wC(n,.1),.014-e*.001);return xC(c.x+SC(a)*CC(o)*s,n+r*.009*CC(a+e*.5)+SC(o)*s,c.z+CC(a)*CC(o)*s)})}t.add(40,10,(e,t)=>{let n=e*2*ew,r=tw(.128,.09,t*t);return xC(SC(n)*.088*Math.sqrt(t),r+.003*CC(n*10)*t,-.008+CC(n)*.094*Math.sqrt(t))});let r=new lc(n9(n.print||`plain`,n.color,n.edge||`#d4a02c`));r.colorSpace=S,r.wrapS=r.wrapT=at,r.repeat.set(4,.6),_(`turban`,t,vw({map:r}))}if(!n&&!t&&e.beard===`beard2`){let e=new hw;for(let[t,n,r]of[[-.036,.05,.018],[.036,.05,.018],[-.02,.085,.019],[.02,.085,.019],[0,.105,.021]]){let i=-.088+EC(t)*.5,a=mw(t,i,-.002);e.lock([a.clone().add(xC(0,.012,-.004)),a.clone().add(xC(0,-.012,.007)),xC(t*.8,i-n*.6,a.z+.007),xC(t*.45,i-n,a.z-.002)],r,.011,{root:.8,from:xC(0,-.12,-.03)})}_(`beard`,e,vw({map:bw(o)}))}if(e.extras.includes(`earrings`))for(let e of[1,-1]){let t=xC(e*.088,-.056,-.008);k.ball(t,xC(.0035,.0035,.0035),10),k.add(16,6,(e,n)=>xC(CC(e*2*ew)*(.003+.0068*SC(n*ew/2)),-.005-.0125*n,SC(e*2*ew)*(.003+.0068*SC(n*ew/2))).add(t));for(let e=0;e<6;e++)k.ball(xC(CC(e*1.047)*.0085,-.0195,SC(e*1.047)*.0085).add(t),xC(.0018,.0022,.0018),6)}k.i.length&&_(`gold`,k,vw({color:`#e8b030`})),D.i.length&&_(`tie`,D,vw({color:`#c02a4a`})),O.i.length&&_(`jasmine`,O,vw({color:`#fffaf0`}));for(let e of[...m]){if(/^(face|jasmine)$/.test(e.name)||[e.material].flat().some(e=>e.transparent))continue;let t=/^(head|body|neck)$/.test(e.name)?i.clone().multiplyScalar(.2).lerp(s,.4):/^(hair|beard)$/.test(e.name)?o.clone().multiplyScalar(.18):s,n=new bo(e.geometry,yw(t,e.name===`gold`?7e-4:.0013));n.name=`ink`,n.bind(u,new B),n.frustumCulled=!1,n.castShadow=n.receiveShadow=!1,this.root.add(n),m.push(n)}return this.meshes=m,this.crown={w:.112*c,y:l.y+.068*c-r.head.y,z:l.z},this.look({calm:1}),!0}},X=(e=0,t=0,n=0)=>new R(e,t,n),{sin:Z,cos:Q,min:Tw,max:Ew,abs:eT,PI:$,hypot:tT,sqrt:nT}=Math,rT=(e,t,n)=>e+(t-e)*n,iT=e=>(e=Ew(0,Tw(1,e)))*e*(3-2*e),aT=(e,t,n)=>iT((n-e)/(t-e)),oT=(e,t,n)=>Math.exp(-(e*e+t*t)/(n*n)),sT=e=>new U(e),cT=(e,t,n=1)=>{let r=0;for(;r<e.length-2&&t>e[r+1][0];)r++;return rT(e[r][n],e[r+1][n],iT((t-e[r][0])/(e[r+1][0]-e[r][0])))},lT=e=>new tl(e,!1,`centripetal`),uT=matchMedia(`(pointer: coarse)`).matches?.66:1,dT=class{p=[];c=[];uv=[];w=[];i=[];net(e,t,n,r=!1){e>=48&&t>6&&(e=Math.round(e*uT),t=Math.round(t*uT));let i=this.w.length;for(let r=0;r<=t;r++)for(let i=0;i<=e;i++){let a=n(i/e,r/t),o=a.c;this.p.push(a.p.x,a.p.y,a.p.z),this.c.push(o?o.r:1,o?o.g:1,o?o.b:1),this.uv.push(...a.uv||[i/e,r/t]),this.w.push(a.w)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let a=i+n*(e+1)+t,o=a+1,s=a+e+1,c=s+1;this.i.push(...r?[a,s,o,o,s,c]:[a,o,s,o,c,s])}return this}ball(e,t,n,r,i=18,a){return this.net(i,i>>1,(i,o)=>{let s=i*$*2,c=o*$,l=X(Z(c)*Q(s)*t.x,-Q(c)*t.y,-Z(c)*Z(s)*t.z);return a&&l.applyQuaternion(a),{p:l.add(e),w:n,c:r}})}tube(e,t,n,r,i={}){let a=lT(e),o=i.nv||e.length*5,s=a.getLength();return this.net(i.nu||20,o,(e,o)=>{let c=e*$*2,l=a.getPointAt(o),u=a.getTangentAt(o),d=n(o,u);d.addScaledVector(u,-d.dot(u)).normalize();let f=u.clone().cross(d),[p,m]=t(o,c);return l.addScaledVector(d,Q(c)*p).addScaledVector(f,Z(c)*m),{p:l,w:r(o,l),c:i.c?.(o,c),uv:[e*(i.tile||1),o*s*5]}})}},fT=(e,t,n)=>{let r=new Float32Array(e.length),i=new Float32Array(e.length);for(let r=0;r<t.length;r+=3){let[a,o,s]=[t[r]*3,t[r+1]*3,t[r+2]*3],c=e[o]-e[a],l=e[o+1]-e[a+1],u=e[o+2]-e[a+2],d=e[s]-e[a],f=e[s+1]-e[a+1],p=e[s+2]-e[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;for(let e of[a,o,s]){let t=n[e/3]*3;i[t]+=m,i[t+1]+=h,i[t+2]+=g}}for(let e=0;e<n.length;e++){let t=n[e]*3,a=tT(i[t],i[t+1],i[t+2])||1;for(let n=0;n<3;n++)r[e*3+n]=i[t+n]/a}return r},pT=.16,mT=X(0,-.105,.135).normalize(),hT=X(0,mT.z,-mT.y);function gT(e,t,n=!1){let r=2.35,i=(eT(t.x/e.a)**r+eT(t.y/e.b)**r+eT(t.z/e.c)**r)**(-1/r),a=t.clone().multiplyScalar(i);if(a.x*=1+.05*oT(a.y+.055,0,.07)-.05*aT(.03,.15,a.y)+e.chin*aT(-.03,-.14,a.y),a.z<0&&(a.z*=1.03),a.z>0&&(a.addScaledVector(t,e.cheek*oT(eT(a.x)-.088,a.y+.05,.045)+.005*oT(a.x,a.y+.14,.04)),!n)){let t=a.x,n=a.y;a.z+=e.nose[2]*Math.exp(-((t/e.nose[0])**2)-((n+.052)/e.nose[1])**2)+.005*oT(t,n+.02,.02);let r=tT((eT(t)-e.ex)/(e.er*.9),(n-e.ey)/(e.er*1.06));a.z-=.034*aT(1,.76,r)}return a}var _T=(e,t)=>{let n=tT(e,t)/pT,r=Math.atan2(t,e);return mT.clone().multiplyScalar(Q(n)).addScaledVector(X(1,0,0),Z(n)*Q(r)).addScaledVector(hT,Z(n)*Z(r))},vT={w:.04,up:6e-4,dn:.0012,c:.007,y:0,jaw:0,cheek:0,b:0,bi:0},yT={calm:{},blink:{},smile:{w:.056,up:.001,dn:.034,c:.017,jaw:.006,cheek:1,b:.008},sad:{w:.034,c:-.013,b:-.002,bi:.02},angry:{w:.034,dn:.004,up:.002,c:-.01,b:-.01,bi:-.022},surprise:{w:.021,up:.01,dn:.032,c:0,jaw:.012,b:.022},fear:{w:.04,up:.004,dn:.016,c:-.012,jaw:.006,b:.012,bi:.02},disgust:{w:.034,up:.004,dn:.003,c:-.009,y:.005,b:-.008,bi:-.01},aa:{w:.038,up:.004,dn:.034,jaw:.012},ee:{w:.052,up:.004,dn:.013,c:.01,jaw:.003},oo:{w:.015,up:.007,dn:.012,c:0,jaw:.003},oh:{w:.024,up:.009,dn:.026,c:0,jaw:.009},mm:{w:.037,up:0,dn:3e-4,c:.003},ff:{w:.038,up:.003,dn:.004,c:.004}},bT=(e,t)=>{let n=Q(t),r=Z(t);return[e.w*n,e.y+e.c*n*n+(r>0?e.up:e.dn)*Math.sign(r)*eT(r)**.85]},xT=(e,t)=>(t.y-=e.jaw*aT(-.09,-.135,t.y)*aT(0,.06,t.z),t);function ST(e,t,n,r,i=0){let a=$*(.12*r+.88*r**1.75),[o,s]=bT(t,n),c=1-iT(a/1.05),l=_T(o*c+a*pT*Q(n),s*c+a*pT*Z(n)),u=gT(e,l),d=Math.exp(-((a/.075)**2));return u.addScaledVector(l,.0036*d*(1-.6*eT(Q(n))**6)-.006*Math.exp(-((a/.02)**2))+i),u.z>0&&(xT(t,u),u.addScaledVector(l,.006*t.cheek*oT(eT(u.x)-.08,u.y+.055,.03))),{p:u,r:a}}var CT=class extends y9{turnNo=0;lids=[];crown={w:.16,y:.3,z:0};look(e){super.look(e);let t=this.bones;if(!t.lid_l)return;let n=t=>e[t]||0,r=Tw(1.68,1.64*n(`blink`)+.2*n(`sad`)+.34*n(`angry`)+.36*n(`disgust`)+.17*n(`calm`)-.22*n(`surprise`)-.16*n(`fear`)+.18*n(`smile`)),i=Tw(.75,.62*n(`blink`)+.24*n(`smile`)+.2*n(`angry`)+.3*n(`disgust`));for(let[e,a]of this.lids)t[e].quaternion.setFromAxisAngle(X(1,0,0),e.startsWith(`lid`)?r:-i).multiply(new de().setFromAxisAngle(X(0,0,1),a*(e.startsWith(`lid`)?.16*n(`sad`)-.28*n(`angry`):0)))}dispose(){this.turnNo++,super.dispose()}async build(e){let t=++this.turnNo;if(await new Promise(e=>setTimeout(e)),t!==this.turnNo)return!1;let n=e.clay!==!1,r=e.sex>.5,i=e.age<15,a=function(e){let t=e.face,n=e=>t[e]||0,r=e.weight;return{a:.16*(1+.07*n(`faceWide`)+.05*r),b:.156*(1+.06*n(`faceLong`)),c:.15,chin:.11*n(`chinWide`)+.09*n(`jaw`)+(e.sex>.5?-.05:.03),cheek:.01+.006*(n(`cheek`)+n(`faceFat`))+.006*r,nose:[.021*(1+.3*n(`noseWidth`)),.018*(1+.3*n(`noseLong`)),.031*(1+.35*n(`noseOut`))*(e.sex>.5?.82:1)],ex:.064+.008*n(`eyeApart`),ey:.008,er:.0525*(1+.13*n(`eyeSize`)+(e.sex>.5?.05:0)+(e.age<15?.05:0)),kid:e.age<15}}(e),o=X(0,.493+a.b,.004),s=(i?rT(.95,1.36,(e.age-5)/10):r?1.52:1.6)*(1+.08*e.height),c=e.weight*.018+e.muscle*.004,l=.004*e.muscle+(r?-.004:.003),u=x8({...e,toon:!0}),d={Root:[``,X()],pelvis:[`Root`,X(0,.262,0)],spine_01:[`pelvis`,X(0,.3,0)],spine_02:[`spine_01`,X(0,.35,0)],spine_03:[`spine_02`,X(0,.4,0)],neck_01:[`spine_03`,X(0,.472,-.004)],head:[`neck_01`,X(0,.512,0)]},f={};for(let[e,t]of[[`l`,1],[`r`,-1]]){let n=X(t*.64,-.768,0),r=X(t*(.081+l),.446,-.002),i=r.clone().addScaledVector(n,.09),s=i.clone().addScaledVector(n,.082);f[e]={d:n,hand:s,up:r,el:i},d[`clavicle_`+e]=[`spine_03`,X(t*.018,.45,0)],d[`upperarm_`+e]=[`clavicle_`+e,r],d[`lowerarm_`+e]=[`upperarm_`+e,i],d[`hand_`+e]=[`lowerarm_`+e,s],[`index`,`middle`,`ring`,`pinky`].forEach((t,r)=>{for(let i=0;i<3;i++)d[`${t}_0${i+1}_${e}`]=[i?`${t}_0${i}_${e}`:`hand_`+e,s.clone().addScaledVector(n,u*(.037+i*.0125-(r===3?.005:r===1?-.002:0))).add(X(0,0,u*(.0195-r*.013)))]});let c=n.clone().multiplyScalar(.62).add(X(0,0,.78));for(let t=0;t<3;t++)d[`thumb_0${t+1}_${e}`]=[t?`thumb_0${t}_${e}`:`hand_`+e,s.clone().addScaledVector(n,u*.012).add(X(0,0,u*.012)).addScaledVector(c,u*t*.0135)];d[`thigh_`+e]=[`pelvis`,X(t*.043,.245,0)],d[`calf_`+e]=[`thigh_`+e,X(t*.046,.145,.002)],d[`foot_`+e]=[`calf_`+e,X(t*.048,.048,-.004)],d[`ball_`+e]=[`foot_`+e,X(t*.05,.014,.046)];let p=gT(a,X(t*a.ex,a.ey,.13).normalize(),!0),m=X(t*a.ex,a.ey,p.z-.036).add(o);d[`eye_`+e]=[`head`,m],d[`lid_`+e]=[`head`,m.clone()],d[`low_`+e]=[`head`,m.clone()]}this.lids=[[`lid_l`,1],[`lid_r`,-1],[`low_l`,1],[`low_r`,-1]];let p=Object.keys(d),m=Object.fromEntries(p.map((e,t)=>[e,t])),h=e=>d[e][1],g=[[`head`,1]],_=[[`pelvis`,.262],[`spine_01`,.31],[`spine_02`,.36],[`spine_03`,.415],[`neck_01`,.49]],v=e=>{if(e<=_[0][1])return[[`pelvis`,1]];for(let t=1;t<_.length;t++)if(e<_[t][1]){let n=iT((e-_[t-1][1])/(_[t][1]-_[t-1][1]));return[[_[t-1][0],1-n],[_[t][0],n]]}return[[`neck_01`,1]]},y=e=>{if(e.y>=.262)return v(e.y);let t=iT(e.x/.1+.5),n=aT(.262,.2,e.y),r=aT(.17,.12,e.y);return[[`pelvis`,1-n],[`thigh_l`,n*t*(1-r)],[`thigh_r`,n*(1-t)*(1-r)],[`calf_l`,n*t*r],[`calf_r`,n*(1-t)*r]].filter(e=>e[1]>.001).sort((e,t)=>t[1]-e[1]).slice(0,4)},b=e=>t=>{let n=aT(.4,.66,t),r=aT(.14,0,t)*.45;return[[`upperarm_`+e,(1-n)*(1-r)],[`lowerarm_`+e,n],[`clavicle_`+e,(1-n)*r]]},x=e=>t=>{let n=aT(.175,.115,t.y),r=aT(.056,.036,t.y),i=aT(.25,.275,t.y);return[[`thigh_`+e,(1-n)*(1-i)],[`calf_`+e,n*(1-r)],[`foot_`+e,n*r],[`pelvis`,i]]},S=(e,t=0)=>{let n=c*oT(e-.31,0,.09)+c*.6*(1-aT(.43,.464,e)),a=r&&!i?-.008*oT(e-.335,0,.04):0;return[cT([[.2,.074],[.27,.079],[.35,.077],[.425,.087+l],[.462,.062],[.487,.042],[.53,.036]],e)+n+a+t,cT([[.2,.062],[.27,.066],[.34,.068],[.42,.064],[.462,.05],[.487,.04],[.53,.036]],e)+n*1.25+a*.5+(r&&!i?.007*oT(e-.4,0,.035):0)+t]},C=(e,t,n=0)=>{let[r,i]=S(e,n),a=(eT(Z(t))**2.3+eT(Q(t))**2.3)**(-1/2.3);return X(Z(t)*a*r,e,Q(t)*a*i)},w=[],T=(e,t,n,r)=>{t.i.length&&w.push({n:e,g:t,m:n,morph:r})},E=x7(e.skin),D=sT(e.hairColor).lerp(sT(`#6a4a34`),sT(e.hairColor).getHSL({h:0,s:0,l:0}).l<.12?.22:0),O=(e,t=`cloth`)=>xv(new fd({roughness:.62,side:2,...e}),t),k=(e,t)=>{let n=document.createElement(`canvas`);n.width=256,n.height=16;let r=n.getContext(`2d`);for(let t=0;t<256;t++){let n=128+60*Z(t/256*$*2*e)+50*Z(t/256*$*2*(e*2+3)+1);r.fillStyle=`rgb(${n},${n},${n})`,r.fillRect(t,0,1,16)}let i=S7(n,!1,1);return i.repeat.set(t,1),i},A=(e=11)=>{let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);for(let e=0;e<8;e++)for(let t=0;t<8;t++){let r=(e+t)%4<2?175:85;n.fillStyle=`rgb(${r},${r},${r})`,n.fillRect(e*8,t*8,7,7)}let r=S7(t,!1,1);return r.repeat.set(e,e),r},j=O({vertexColors:!0,roughness:n?.78:.46,specularIntensity:n?.28:.5,sheen:.3,sheenRoughness:.5,sheenColor:sT(`#ff9a7a`).multiply(E),side:0},`skin`),M=O({color:D,roughness:n?.52:.4,clearcoat:.12,clearcoatRoughness:.5,...n?{bumpMap:k(9,2),bumpScale:1.6}:{}}),ee=(e,t=.62)=>O({color:e,roughness:t}),N=a9[e.outfit]||a9.panche,P=t=>({...N.slots[t]?.[1]||(t===`pallu`?N.slots.saree?.[1]:null)||{color:`#d8602a`,edge:`#d4a02c`,print:`plain`},...t===`pallu`&&!N.slots.pallu?e.cloth.saree:e.cloth[t]}),F=e=>{let t=P(e).color;return t.toLowerCase()===`#ffffff`?/^jeans/.test(e)?`#3a5788`:e===`suit`?`#54473d`:t:t},te=e=>{let t=P(e),r=F(e),i=/^(saree|pallu|langa|blouse|frock)$/.test(e),a={...n?{bumpMap:A(i?22:11),bumpScale:i?.25:.6}:{},sheen:.35,sheenRoughness:.6,sheenColor:sT(r).lerp(sT(`#fff`),.4)};return t.print&&t.print!==`plain`?O({map:S7(n9(t.print,r,t.edge||`#d4a02c`),!0,1),roughness:n&&!i?.82:.66,...a}):O({color:r,roughness:n&&!i?.86:.7,...a})},ne=e=>ee(P(e).edge||F(e),.42),re=E.clone().lerp(sT(`#a8263a`),r?.18+.7*e.lips:.16+.4*e.lips),I=E.clone().lerp(sT(`#f0563c`),.3),ie=e.beard===`stubble`&&!i&&!r?.3:0,ae=e=>new dT().net(112,84,(t,r)=>{let i=-t*$*2,{p:s,r:c}=ST(a,e,i,r),l=E.clone();return l.lerp(re,aT(.13,.085,c)*(Z(i)<0?1:.75)),l.lerp(I,s.z>0?.75*oT(eT(s.x)-.095,s.y+.052,.034)+.3*oT(s.x,s.y+.052,.02):0),n&&s.z>0&&l.multiplyScalar(1+.22*Math.exp(-(((tT((eT(s.x)-a.ex)/a.er,(s.y-a.ey)/a.er)-1.12)/.24)**2))),ie&&l.lerp(D,ie*aT(.14,.2,c)*oe(s)),{p:s.add(o),w:g,c:l}}),oe=e=>{let t=Math.atan2(eT(e.x),e.z);return aT(.012,-.012,e.y-cT([[0,-.079],[.35,-.079],[.75,-.075],[1.15,-.03],[1.5,.03],[3.2,.03]],t))*aT(1.72,1.55,t)};T(`face`,ae(vT),j,ae);let se=sT(`#7a1518`),ce=sT(`#2b0508`),le=e=>new dT().net(48,5,(t,n)=>{let r=-t*$*2,i=[1.07,1.08,1.1,.9,.5,0][Math.round(n*5)],s=[.0035,.012,.026,.045,.055,.058][Math.round(n*5)],[c,l]=bT(e,r),u=e.y+(e.up-e.dn)/2,d=_T(c*i,u+(l-u)*i);return{p:xT(e,gT(a,d,!0)).addScaledVector(d,-s).add(o),w:g,c:se.clone().lerp(ce,n)}},!0);T(`mouth`,le(vT),O({vertexColors:!0,roughness:.5}),le);let ue=(e,t)=>e.y+e.c*t*t+e.up*nT(Ew(0,1-t*t)),L=e=>new dT().net(24,5,(t,n)=>{let r=t*2-1,i=ue(e,r*.93)+.005-n*(.007+Tw(.021,(e.up+e.dn)*.62)*(1-.6*r*r)),s=_T(r*e.w*.93,i);return{p:gT(a,s,!0).addScaledVector(s,-.0045-.004*n**6).add(o),w:g}});T(`teeth`,L(vT),O({color:`#fffaf0`,roughness:.25}),L);let R=e=>new dT().net(20,6,(t,n)=>{let r=t*2-1,i=nT(1-r*r*.98),s=e.y+e.c*.4*r*r-e.dn-.006+n*(.006+e.dn*.5)*i,c=_T(r*e.w*.62,s);return{p:xT(e,gT(a,c,!0)).addScaledVector(c,-.012-.02*n*n).add(o),w:g}});T(`tongue`,R(vT),O({color:`#d9525a`,roughness:.4}),R);let fe=new dT,pe=1+.25*(e.face.ears||0);for(let e of[1,-1]){let t=gT(a,X(e,-.12,-.05).normalize(),!0);fe.net(28,18,(n,r)=>{let i=n*$*2,a=r*$,s=Z(a),c=Z(i)*s,l=Q(i)*s,u=Q(a)>0?.0135*Math.exp(-(((c-.08)/.55)**2)-((l+.02)/.5)**2):0,d=X(e*(Q(a)*.0125-u),c*.036*pe*(c<0?.92:1),l*.027*pe*(1-.18*(c<0?-c:0)));d.applyAxisAngle(X(0,1,0),e*.42);let f=E.clone().lerp(I,.35+u*25);return{p:d.add(X(t.x+e*.013,t.y,-.012)).add(o),w:g,c:f}},e<0)}T(`ears`,fe,j);let z=a.er,me=new dT,he=new dT,ge=new dT,_e=new dT,ve=new dT,ye={brown:`#7a3413`,brownlight:`#b06a26`,green:`#4d8a3f`,blue:`#3f7fc0`,grey:`#7f8d99`},be=sT(n&&e.eyes===`brown`?`#5c2c14`:ye[e.eyes]||ye.brown);for(let[e,t]of[[`l`,1],[`r`,-1]]){let i=h(`eye_`+e);me.ball(i,X(z*.87,z,z),g,sT(`#fdfaf5`),36),he.net(40,14,(t,r)=>{let a=t*$*2,o=r*(n?.84:.68),s=r<(n?.5:.42)?sT(`#0b0706`):be.clone().multiplyScalar(r>.86?.35:rT(.55,1.5,aT(.42,.86,r))*(1+.35*aT(.2,-1,Z(a)))),c=1.012+.012*(1-r);return{p:X(Z(o)*Q(a)*z*.87*c,Z(o)*Z(a)*z*c,Q(o)*z*c).add(i),w:[[`eye_`+e,1]],c:s}});for(let[e,t,n]of[[-.24,.27,.115],[.2,-.22,.05]])ge.net(16,4,(r,a)=>{let o=r*$*2,s=X(e+Q(o)*n*a,t+Z(o)*n*a,1).normalize();return{p:X(s.x*z*.87,s.y*z,s.z*z).multiplyScalar(1.03).add(i),w:g}});let a=(e,t)=>{let n=-$/2+e*$;return X(Z(n)*z*.87*1.05,Q(n)*Z(t)*z*1.05,Q(n)*Q(t)*z*1.05)},o=E.clone().lerp(I,.2).multiplyScalar(n?1.15:1);if(_e.net(28,14,(t,n)=>({p:a(t,1+n*2).multiplyScalar(n<.04?.965:1).add(i),w:[[`lid_`+e,1]],c:n<.08?o.clone().multiplyScalar(r?.16:.45):o})),_e.net(28,14,(t,n)=>({p:a(t,-1.2-n*1.8).multiplyScalar(n<.04?.965:1).add(i),w:[[`low_`+e,1]],c:o}),!0),r)for(let n=0;n<4;n++){let r=a(.5+t*(.17+n*.075),1).add(i),o=X(t*(.45+n*.22),.55,.5).normalize(),s=.014+n*.0022;ve.tube([r,r.clone().addScaledVector(o,s*.55),r.clone().addScaledVector(o,s).add(X(0,s*.3,0))],e=>[.0032*(1-e)+4e-4,.002*(1-e)+3e-4],()=>X(1,0,0),()=>[[`lid_`+e,1]],{nu:6,nv:6})}}T(`eyes`,me,O({vertexColors:!0,roughness:.3,clearcoat:n?1:.6,clearcoatRoughness:n?.03:.08,envMapIntensity:n?.6:.4,side:0})),T(`iris`,he,O({vertexColors:!0,roughness:.5,specularIntensity:.3,clearcoat:n?1:.35,clearcoatRoughness:n?.03:.08,envMapIntensity:n?.35:.15})),T(`glint`,ge,new dd({color:`#ffffff`,emissive:`#ffffff`,emissiveIntensity:.75,roughness:.4,side:2})),T(`lids`,_e,j),T(`lashes`,ve,ee(`#120c0a`,.5));let xe=(e,t,n)=>{let r=X(Z(e)*Q(t),Z(t),Q(e)*Q(t));return gT(a,r,!0).addScaledVector(r,n)},Se=(e,t,r,i,a={})=>e.tube(t.map(e=>e.clone().add(a.at||o)),(e,t)=>{let n=Ew(.02,nT(Ew(0,1-((.42-e)/.42)**2*(e<.42?1-(a.a??.45)**2:0)))*(e>.42?Ew(0,1-((e-.42)/.58)**2)**.75*(1-(a.b??0))+(a.b??0):1))*aT(-.02,.05,e)*(a.b?aT(1.02,.95,e):1),o=1-(a.ridge??.09)*(.5+.5*Q(t*9));return[r*n*o,i*n*o]},(e,n)=>{let r=lT(t).getPointAt(e);return n.clone().cross(r).normalize()},()=>a.w||g,{nu:Math.round((a.nu||36)*(n?1.4:1)),nv:Math.round((a.nv||22)*(n?1.3:1))}),Ce=[1,.62,.8,1.45][(e.brows||1)-1],we=t=>{let n=new dT;for(let r of[1,-1]){let i=[0,.25,.5,.75,1].map(n=>{let i=rT(.026,.103,n)*(a.ex/.064),o=a.ey+a.er+.012+.014*Z(n*$*.85)*(e.brows===3?1.35:1)-.008*n+t.b+t.bi*(1-n)**1.5,s=gT(a,X(i,o,.13).normalize(),!0);return X(s.x*r,s.y,s.z).addScaledVector(s.clone().normalize().setX(r*s.x/s.length()),.0035)});Se(n,i,.0092*Ce,.0055,{a:.65,ridge:0,nu:14,nv:16})}return n};if(T(`brows`,we(vT),M,we),!i&&!r&&/^(tache|beard)/.test(e.beard)){let t=e.beard===`tache2`||e.beard.startsWith(`beard`),n=new dT;for(let e of[1,-1]){let r=(t,n,r)=>{let i=gT(a,X(t,n,.135).normalize(),!0);return i.addScaledVector(i.clone().normalize(),r),i.x*=e,i};Se(n,t?[r(.001,-.083,.008),r(.022,-.083,.012),r(.045,-.092,.01),r(.063,-.09,.009),r(.074,-.075,.009)]:[r(.002,-.083,.006),r(.018,-.082,.009),r(.034,-.088,.007),r(.046,-.095,.004)],t?.0125:.0085,t?.011:.007,{a:.75,ridge:.12,nv:18})}T(`tache`,n,M)}if(!i&&!r&&e.beard.startsWith(`beard`)){let t=e.beard===`beard2`,n=e=>new dT().net(112,60,(n,r)=>{let i=-n*$*2,s=r*.72,{p:c,r:l}=ST(a,e,i,s),u=oe(c)*aT(.15,.24,l),d=c.clone().normalize(),f=(t?.024:.013)*u*(1-.13*(.5+.5*Q(i*34)))-.004-.03*aT(.25,0,u);if(c.addScaledVector(d,f),t){let e=u*aT(-.08,-.15,c.y)*aT(-.02,.07,c.z);c.y-=.075*e*(1-Tw(1,eT(c.x)/.1)**1.6),c.x*=1-.22*e}return{p:c.add(o),w:g}});T(`beard`,n(vT),M,n)}let Te=e.extras.includes(`turban`),Ee=new dT,et=new dT,tt=e.hair;if(tt!==`none`){let t=/long|bob/.test(tt)?-.12:r?-.075:-.095,i=[[0,.1],[.55,.094],[.95,.064],[1.22,r?.02:-.012],[1.42,r?.01:-.02],[1.75,-.02],[2.2,t],[3.2,t]],s=Te?.006:/afro/.test(tt)?.03:r?.013:.016,c=X(0,.12,r?-.02:-.05);if(Ee.net(n?200:176,n?110:96,(e,t)=>{let l=e*$*2,u=$/2-t*$*.86,d=X(Z(l)*Q(u),Z(u),Q(l)*Q(u)),f=gT(a,d,!0),p=Math.atan2(eT(f.x),f.z),m=tt===`bun`||tt===`braid01`||tt===`long01`?.007*Math.exp(-((f.x/.0045)**2))*aT(-.05,.02,f.z):0,h=r&&!/bob/.test(tt)?Math.atan2(f.y+.02,f.z+.09)*26:Math.atan2(f.x-c.x,f.z-c.z)*20,_=n?aT(-.014,.018,f.y-cT(i,p)):aT(-.006,.014,f.y-cT(i,p));return{p:f.addScaledVector(d,-.006-(n?.012:.05)*aT(.3,0,_)*aT(-.02,.04,f.z)+(s+.006)*_-m*_-(n&&!r?.0012:.0028)*_*(.5+.5*Q(h))).add(o),w:g,uv:[h/26,t]}}),!Te&&!r&&tt!==`afro01`){if(tt===`short04`)for(let e=0;e<6;e++){let t=e/5,n=rT(.3,-.55,t);Se(et,[xe(-.62-t*.5,.86+t*.12,.006),xe(-.25-t*.2,.98-n*.2,.03-t*.004),xe(.42+t*.35,.86,.028-t*.003),xe(1+t*.6,.55,.01)],.034,.017)}else{let e=tt===`short01`?1.25:1;for(let[t,n,r,i,a]of[[-.62,-.95,.03,.03,.9],[-.36,-.55,.05,.037,1.05],[.32,.95,.045,.036,.85],[.6,1.25,.03,.03,.7],[-.02,.35,.064,.043,1.05]])Se(et,[xe(t,.6,.002),xe(t*.9,.78,r*.8*e),xe(rT(t,n,.45),1.02,r*e*1.12),xe(n,a+.22,r*.78*e),xe(n*1.35,a-.05,.02)],i*e,.025*e,{a:.6});for(let t=0;t<7;t++){let n=t/3-1,r=$+n*1;Se(et,[xe(r*.94,1.32,.014),xe(r,.98,.026*e),xe(r,.5,.022*e),xe(r+n*.05,0,.014),xe(r+n*.08,t%2?-.42:-.34,.003)],.04,.017*e,{a:.5,b:.18,nv:26})}}if(n)for(let e=0;e<5;e++){let t=(e-2)*.03,n=(e,n)=>{let r=X(t*6*(.4+.6*Z(e)),Z(e),Q(e)).normalize();return gT(a,r,!0).addScaledVector(r,n)};Se(et,[n(1,.012),n(1.3,.036),n(1.65,.036),n(2.05,.032),n(2.5,.01)],.034,.02,{a:.6,ridge:.07})}if(n)for(let e of[1,-1])for(let t=0;t<5;t++){let n=t/4,r=rT(.55,.98,n),i=rT(1.2,.56,n);Se(et,[xe(e*r,i-.1,.004),xe(e*(r+.32),i+.02,.026),xe(e*(r+.85),i+0,.027),xe(e*(r+1.45),i-.12,.022),xe(e*(r+2),i-.3,.008)],.036,.018,{a:.5,ridge:.07})}for(let e of[1,-1])for(let t=0;t<3;t++)Se(et,[xe(e*(1+t*.12),.42-t*.2,.004),xe(e*(1.35+t*.12),.46-t*.2,.015),xe(e*(1.8+t*.1),.4-t*.2,.016),xe(e*(2.4+t*.05),.2-t*.18,.004)],.026,.009,{ridge:.06})}if(!Te&&tt===`afro01`)for(let e=0;e<90;e++){let t=1-(e+.5)/90*1.5,n=e*2.39996,r=nT(Ew(0,1-t*t)),s=X(r*Z(n),t,r*Q(n)),c=gT(a,s,!0);c.y<cT(i,Math.atan2(eT(c.x),c.z))+.01||et.ball(c.addScaledVector(s,.03).add(o),X(.03,.03,.03),g,void 0,12)}if(tt===`long01`||tt===`bob02`){let e=tt===`long01`;for(let t=0;t<9;t++){let n=rT(1.25,2*$-1.25,t/8),r=n>$?n-2*$:n,i=e?[-.2,-.29]:[-.1,-.165],o=xe(r,.35,.012),s=xe(r,-.25,e?.013:.022),c=(t,n)=>X(Z(r)*a.a*n,t,Q(r)*a.c*n-(e?.03:0));Se(et,[xe(r*.9,1,.002),o,s,c(i[0],e?.76:1.02),c(i[1],e?.58:.86)],e?.05:.052,.021,{b:.2,nv:26})}if(!e&&!Te)for(let e=0;e<6;e++){let t=-.75+e*.3;Se(et,[xe(t*.8,1.25,.004),xe(t,.95,.026),xe(t,.66,.02),xe(t*1.02,.46,.006)],.027,.012,{b:.35})}}if(/^(long01|ponytail01)$/.test(tt)&&!Te)for(let e of[1,-1])Se(et,[xe(e*.05,1.05,.006),xe(e*.55,.78,.024),xe(+e,.42,.022),xe(e*1.38,.08,.016),xe(e*1.6,-.3,.01)],.03,.013);if(tt===`ponytail01`){let e=xe($,.62,.012);Se(et,[e,e.clone().add(X(0,.035,-.045)),e.clone().add(X(0,0,-.1)),e.clone().add(X(.01,-.1,-.105)),e.clone().add(X(.02,-.19,-.075))],.042,.036,{a:.4,ridge:.13,nv:30})}if(tt===`bun`){let e=xe($,.12,.03);et.net(48,24,(t,n)=>{let r=t*$*2,i=n*$,a=.052*(1-.07*(.5+.5*Q(r*5+i*7)));return{p:X(Z(i)*Q(r)*a,Z(i)*Z(r)*a,-Q(i)*a*.85).add(e).add(o),w:g}},!0)}if(tt===`braid01`){let e=xe($,-.25,.012);for(let t=0;t<9;t++)for(let n of[1,-1]){let r=e.y-t*.026,i=e.z-.004+Tw(.055,t*.012),a=.024*(1-t*.035);et.ball(X(n*a*.42,r-(n>0?0:.013),i).add(o),X(a*.95,a*.72,a*.9),g,void 0,14,new de().setFromAxisAngle(X(0,0,1),n*.7))}Se(et,[X(0,e.y-.235,e.z+.05),X(0,e.y-.26,e.z+.048),X(0,e.y-.295,e.z+.05)],.014,.012)}if(e.extras.includes(`flowers`)){let e=new dT;if(tt===`bun`){let t=xe($,.12,.022);for(let n=0;n<44;n++){let r=n/22*$,i=n%2;e.ball(X(Q(r)*(.05+i*.004),Z(r)*(.05+i*.004),.004-i*.012).add(t).add(o),X(.0082,.0082,.0082),g,void 0,8)}}else for(let t=0;t<92;t++){let n=t/91*2-1,r=t%2-.5;e.ball(xe($+n*1.3,.42-.3*n*n+r*.075,tt===`long01`||tt===`braid01`?.03:.022).add(o),X(.0082,.0082,.0082),g,void 0,8)}T(`flowers`,e,O({color:`#fffbee`,roughness:.7}))}T(`cap`,Ee,n&&(!r||/bob/.test(tt))?O({color:D,roughness:.55}):n?O({color:D,roughness:.46,clearcoat:.12,clearcoatRoughness:.5,bumpMap:k(9,3),bumpScale:1.2}):M),T(`hair`,et,M)}let nt=new dT,rt=new dT;if(e.extras.includes(`bindi`)){let e=xe(0,.4,.001);rt.ball(e.add(o),X(.0085,.0085,.004),g)}if(e.extras.includes(`tilaka`)&&Se(rt,[xe(0,.3,.001),xe(0,.42,.002),xe(0,.58,.001)],.006,.003,{ridge:0}),T(`dot`,rt,ee(`#c0141f`,.5)),e.extras.includes(`vibhuti`)){let e=new dT;for(let t=0;t<3;t++)Se(e,[-.42,-.2,0,.2,.42].map(e=>xe(e,.4+t*.085,8e-4)),.0045,.0022,{ridge:0,a:.8,b:.7,nu:10});T(`ash`,e,ee(`#efebe2`,.95))}if(e.extras.includes(`earrings`))for(let e of[1,-1]){let t=gT(a,X(e,-.12,-.05).normalize(),!0).add(X(e*.016,-.04,.002)).setZ(-.004).add(o);nt.ball(t,X(.0075,.0075,.0075),g),nt.net(20,6,(e,n)=>({p:X(Q(e*$*2)*.0125*Z(n*$/2+.1),-.007-.017*(1-Q(n*$/2)),Z(e*$*2)*.0125*Z(n*$/2+.1)).add(t),w:g}));for(let e=0;e<6;e++)nt.ball(X(Q(e*1.047)*.011,-.027,Z(e*1.047)*.011).add(t),X(.003,.003,.003),g,void 0,8)}if(Te){let e=new dT;for(let t=0;t<4;t++){let n=.127+t*.0175,r=t%2?1:-1,i=1.04-.022*t*t*.8;e.net(72,14,(e,s)=>{let c=e*$*2,l=s*$*2,u=.0235*(1-.16*(.5+.5*Q(c*3+l)));return{p:X(Z(c)*(a.a*i+Q(l)*u),n+r*.012*Q(c+t*.5)+Z(l)*u*1.05,Q(c)*(a.c*i+Q(l)*u)-.002).add(o),w:g}},!0)}e.net(48,14,(e,t)=>{let n=X(Z(e*$*2)*Z(t*.85),Q(t*.85),Q(e*$*2)*Z(t*.85));return{p:gT(a,n,!0).addScaledVector(n,.036-.003*(.5+.5*Q(e*$*2*12))).add(o),w:g}}),T(`turban`,e,te(`turban`))}let it=new dT;it.net(28,10,(e,t)=>{let n=rT(.43,.545,t);return{p:C(n,e*$*2,n<.47?-.004:-.002),w:v(n),c:E}});let at=(e,t,n,r,i,a,o=.003,s=1)=>{let{up:c,el:l,hand:u,d}=f[t],p=[c.clone().addScaledVector(d,-.026),c,l,u];e.net(24,26,(e,c)=>{let l=rT(n,r,Tw(1,c/.94)),u=e*$*2,f=p[0].clone().addScaledVector(d,l*.198),m=n===0?nT(Ew(0,1-Ew(0,1-l*.198/.034)**2)):1,h=c>.945?rT(i,a,1)-.004-(c-.945)*.05:(rT(i,a,l)+o*aT(r-.07,r-.055,l))*m;return f.add(X(0,0,Q(u)*h)).addScaledVector(d.clone().cross(X(0,0,1)),Z(u)*h),{p:f,w:b(t)(l),uv:[e*s,l*.198*5]}})};for(let[t,r]of[[`l`,1],[`r`,-1]]){let{up:i,el:a,hand:o,d:s}=f[t],c=X(-r*.768,-.64,0);it.tube([i.clone(),a,o.clone()],e=>[rT(.0235,.0178,e),rT(.0235,.0185,e)],()=>X(0,0,1),e=>b(t)(.13+e*.87),{c:()=>E,nv:24});let l=new de().setFromRotationMatrix(new B().makeBasis(s,c,s.clone().cross(c)));it.ball(o.clone(),X(.0188,.0188,.0188).multiplyScalar(n?1.12:1),[[`hand_`+t,1]],E,24,l),it.ball(o.clone().addScaledVector(s,u*.0215),X(.03,.0142,.0265).multiplyScalar(u),[[`hand_`+t,1]],E,24,l);for(let[e,r,i]of[[`index`,.0092,n?.0165:.013],[`middle`,.0095,.0135],[`ring`,.0092,.013],[`pinky`,.0082,.0115],[`thumb`,.0105,.0135]].map(([e,t,n])=>[e,t*u,n*u])){let a=[1,2,3].map(n=>h(`${e}_0${n}_${t}`)),o=a[1].clone().sub(a[0]).normalize(),s=a[0].clone().addScaledVector(o,-.012*u),l=.012*u+i*3.1;it.net(n?24:14,n?36:20,(n,a)=>{let d=n*$*2,f=a*l,p=a>.72?nT(Ew(0,1-((a-.72)/.28)**2)):1,m=o.clone().cross(c).normalize(),h=m.clone().cross(o),g=(f-.012*u)/i,_=g<0?[[`hand_`+t,1-iT(1+g*2)*.5],[`${e}_01_${t}`,iT(1+g*2)*.5]]:g<.75?[[`hand_`+t,.5*(1-iT(g/.3))],[`${e}_01_${t}`,1-.5*(1-iT(g/.3))]]:g<1.75?[[`${e}_01_${t}`,1-iT((g-.75)/.5)],[`${e}_02_${t}`,iT((g-.75)/.5)]]:[[`${e}_02_${t}`,1-iT((g-1.75)/.5)],[`${e}_03_${t}`,iT((g-1.75)/.5)]];return{p:s.clone().addScaledVector(o,f).addScaledVector(m,Q(d)*r*p).addScaledVector(h,Z(d)*r*p),w:_,c:E}})}it.net(20,20,(e,n)=>{let i=rT(.25,.016,n),a=e*$*2,o=cT([[0,.021],[.05,.02],[.12,.028],[.25,.034]],i);return{p:X(r*rT(.049,.043,i/.25)+Z(a)*o,i,Q(a)*o-.003),w:x(t)(X(0,i,0)),c:E}});let d=r*.052,p=e=>{let n=aT(.03,.055,e);return[[`foot_`+t,1-n],[`ball_`+t,n]]},m=(e,t,n,i=.004,a)=>e.net(28,24,(e,o)=>{let s=o*$,c=.026-Q(s)*(.062+t),l=Z(s)**.62,u=(.0265+.007*aT(-.03,.06,c)+t)*l,f=e*$*2,m=Z(f);return{p:X(d+r*.006*aT(0,.08,c)+Q(f)*u,i+(m>0?m**.85*n(c)*l:m*.004),c),w:p(c),c:a}});if(e.feet===`shoes`||/^(suit|officer)$/.test(e.outfit)){let r=new dT,i=new dT;m(r,.004,e=>cT([[-.05,.055],[.01,.054],[.05,.034],[.1,.03]],e),.008),m(i,.0065,()=>.009,.003);for(let e=0;e<3;e++)Se(i,[X(-.016,.0555-e*.0055,.018+e*.011),X(0,.06-e*.006,.02+e*.011),X(.016,.0555-e*.0055,.018+e*.011)],.0024,.0024,{ridge:0,nu:8,nv:8,w:[[`foot_`+t,1]],at:X(d,0,0)});T(`shoe`,r,(e=>n?O({color:e,roughness:.42,clearcoat:.7,clearcoatRoughness:.22}):ee(e,.32))(/^(suit|jeans)$/.test(e.outfit)&&n?`#562c17`:e.outfit===`suit`?`#8a3a16`:/^(school|officer)$/.test(e.outfit)?`#1d1b1c`:`#e9e6df`)),T(`sole`,i,ee(e.outfit===`suit`||n&&e.outfit===`jeans`?`#2e170c`:/^(school|officer)$/.test(e.outfit)?`#0e0d0d`:`#b9b4aa`,.6))}else{let n=e.feet===`sandals`?.008:0;m(it,-.003,e=>cT([[-.04,.042],[0,.045],[.05,.024],[.08,.016]],e),.003+n,E);for(let e=0;e<5;e++){let i=[.0115,.0088,.0083,.0078,.0072][e];it.ball(X(d+r*(-.019+e*.0115+(e?.003:0)),i*.95+n,.083-e*e*.0011),X(i,i*.9,i*1.25),[[`ball_`+t,1]],E,12)}if(n){let e=new dT;m(e,.005,()=>.007,.004);for(let n of[-1,1])Se(e,[X(-r*.01,.018,.072),X(-r*.01+n*.012,.04,.05),X(n*.03,.026,.018)],.006,.0035,{ridge:0,nu:10,nv:10,a:.7,b:.7,w:[[`foot_`+t,.5],[`ball_`+t,.5]],at:X(d,0,0)});T(`sandal`,e,ee(`#6b3f22`,.55))}}if(e.extras.includes(`bangles`))for(let e=0;e<3;e++){let n=o.clone().addScaledVector(s,-.012-e*.0075);nt.net(24,8,(e,r)=>{let i=e*$*2,a=r*$*2,o=.0245+Q(a)*.003;return{p:n.clone().add(X(0,0,Q(i)*o)).addScaledVector(c,Z(i)*o).addScaledVector(s,Z(a)*.003),w:[[`lowerarm_`+t,1]]}})}}T(`skin`,it,j);let ot=(e,t,n,r,i=()=>0,a=3)=>e.net(64,40,(e,o)=>{let s=rT(n,t,Tw(1,o/.96)),c=i(s),l=r(s,-rT(c,$*2-c,e));return o>.965&&(l.x*=.95,l.z*=.95,l.y+=.01),{p:l,w:y(l),uv:[e*a,s*5]}},!1),V=(e,t=0,n=.27)=>(r,i)=>{let a=C(Ew(r,.2),i,e+t*aT(n,.05,r));return a.y=r,a},st=(e,t,n,r,i=0,a=.474)=>{let o=new dT;ot(o,n,a,V(t,i));for(let e of[`l`,`r`])r&&at(o,e,0,r,.0325+t*.4,r>.8?.0265:.034);T(e,o,te(e))},ct=(e,t,n,r,i=.003,a=te(e))=>{let o=new dT;ot(o,.205,.292,(e,t)=>{let n=V(.003)(e,t),r=nT(Ew(.02,1-aT(.24,.206,e)*.96));return n.x*=r,n.z*=r,n});for(let[e,a]of[[`l`,1],[`r`,-1]])o.net(28,30,(o,s)=>{let l=Tw(1,s/.95),u=rT(.258,t,l),d=o*$*2,f=rT(n,r,l)+c*.5*(1-l)+(u<t+.018?i:0)-(s>.955?.006:0);return{p:X(a*rT(.041,.048,l)+Z(d)*f,u+(s>.955?.008:0),Q(d)*f-.002),w:x(e)(X(0,u,0)),uv:[o*2,u*5]}});T(e,o,a)},lt=(e,t,n,r,i=.016)=>{let a=((e,t,n,r)=>(i,a)=>t*aT(n,r,a)*(.5*Q(i*e)+.35*Q(i*12+1.3)))(17,r,.25,.08),o=e=>(t,r)=>{let i=V(.006+e,n,.3)(t,r),o=a(r,t)+.004*aT(.27,.15,t)*oT(Z(r)*3,Q(r)<0?9:0,1)*Q(Z(r)*60),s=tT(i.x,i.z)||1;return i.x+=i.x/s*o,i.z+=i.z/s*o,i},s=new dT,c=new dT;ot(s,t,.3,o(0)),T(e,s,te(e)),i&&(ot(c,t-8e-4,t+i,o(.0016)),T(e+`-edge`,c,ne(e)))},H=(e,t,n,r=.013,i=!0)=>{let a=lT(t),o=new dT,s=new dT,c=a.getLength(),l=(e,t,i)=>{let o=a.getPointAt(t),s=a.getTangentAt(t),l=X(o.x*.5,o.y>.45?(o.y-.44)*6:0,o.z).normalize(),u=s.clone().cross(l).normalize(),d=(e-.5)*n(t);o.addScaledVector(u,d);let f=Ew(.2,Tw(.472,o.y)),[p,m]=S(f,r+i+.034*aT(.31,.1,o.y)),h=tT(o.x/p,o.z/m);if(h<1&&o.y<.472){let e=1/Ew(h,.25);o.x*=e,o.z*=e}return o.addScaledVector(l,.0025*Q(e*26)*aT(0,.1,e*(1-e))+i*1.4),{p:o,w:o.y<.262?y(o):v(o.y),uv:[e*n(t)*5,t*c*5]}};if(o.net(26,60,(e,t)=>l(e,t,0)),T(e,o,te(e)),i){for(let[e,t]of[[0,.09],[.91,1]])s.net(3,60,(n,r)=>l(rT(e,t,n),r,.0018));s.net(26,5,(e,t)=>l(e,rT(.93,1,t),.0018)),T(e+`-edge`,s,ne(e))}},ut=(e,t=0)=>{let n=new dT;n.net(40,8,(e,n)=>{let r=-rT(.16,$*2-.16,e),i=eT(e-.5)*2,a=n<.4?rT(.462,.489,n/.4):rT(.489,.462-.014*i**5,(n-.4)/.6),o=n<.4?.043:rT(.0445,.057+.006*i**6,((n-.4)/.6)**.8);return{p:X(Z(r)*(o+t)*1.04,a,Q(r)*(o+t)),w:[[`spine_03`,.6],[`neck_01`,.4]]}}),T(`collar`,n,e)},dt=(e,t,n)=>{let[r,i]=S(e,n);return X(t,e,i*(1-Tw(.98,eT(t/r)**2.3))**(1/2.3))},ft=(e,t,n,r,i,a=0)=>{let o=new dT;for(let i=0;i<e;i++){let s=rT(n,t,e>1?i/(e-1):0);o.ball(dt(s,a,r),X(.0042,.0042,.0022),v(s),void 0,12)}T(`buttons`,o,ee(i,.35))},pt=(e,t,n,r)=>{st(e,t,n,r),ut(ee(F(e),.7));let i=new dT;i.net(4,24,(e,r)=>{let i=rT(.46,n+.004,r),a=rT(-.0085,.0085,e);return{p:dt(i,a,t+.0022),w:y(X(0,i,0))}}),T(`placket`,i,ee(sT(F(e)).multiplyScalar(.93),.7)),ft(5,n+.025,.445,t+.003,`#f6f1e6`)},mt=e=>{let t=new dT,n=new dT;t.net(56,8,(t,n)=>{let r=t*$*2,i=n*$*2;return{p:C(.288+Z(i)*.0095,r,e+.002+.003*Q(i)),w:[[`pelvis`,.6],[`spine_01`,.4]]}},!0),T(`belt`,t,ee(`#7a3a18`,.4));for(let[t,r,i,a]of[[0,.0115,.016,.0028],[0,-.0115,.016,.0028],[-.0145,0,.0028,.0135],[.0145,0,.0028,.0135]])n.ball(dt(.288,t,e+.007).add(X(0,r,0)),X(i,a,.0028),[[`pelvis`,.6],[`spine_01`,.4]],void 0,14);T(`buckle`,n,O({color:`#c9ccd2`,metalness:1,roughness:.3}))},ht=e.outfit;if(ht===`panche`||ht===`raitha`)lt(`panche`,.035,.016,.005),pt(`shirt`,.011,.222,.94),ht===`raitha`&&H(`towel`,[X(.04,.29,.09),X(.05,.38,.088),X(.064,.455,.045),X(.07,.48,0),X(.062,.45,-.055),X(.052,.38,-.085),X(.046,.27,-.09)],()=>.05,.018);else if(ht===`kurta`){ct(`pyjama`,.048,.04,.03),st(`kurta`,.01,.125,.94,.022),ft(3,.385,.45,.012,`#d4a02c`);let e=new dT;e.net(48,6,(e,t)=>{let n=e*$*2,r=rT(.462,.49,t);return{p:X(Z(n)*.046,r,Q(n)*.045),w:[[`spine_03`,.6],[`neck_01`,.4]]}}),T(`neckband`,e,ne(`kurta`))}else if(ht===`suit`||ht===`officer`){let t=ht===`officer`,r=ee(P(`officer`).edge||`#b08a4a`,.35),i=F(ht),a=n?O({color:i,roughness:.88,bumpMap:A(),bumpScale:.7,sheen:.4,sheenRoughness:.6,sheenColor:sT(i).lerp(sT(`#fff`),.3)}):ee(i,t?.5:.72),o=ee(t?F(`inner`):`#f7f5f0`,.7);({...e}),ct(`suit`,.052,.042,.037,.004,a);let s=new dT;ot(s,.28,.474,V(.004)),T(`shirt`,s,o),ut(o),mt(.004);let c=e=>cT([[.21,.5],[.3,.3],[.345,.32],[.42,.5],[.474,.62]],e),l=new dT;ot(l,.215,.476,(e,t)=>V(.015,.012,.3)(e,t),c);for(let e of[`l`,`r`])at(l,e,0,.9,.041,.031,.004);T(`jacket`,l,a);let u=new dT;for(let e of[`l`,`r`])at(u,e,.8,.965,.0265,.0265,.001);T(`cuffs`,u,o);let d=new dT;for(let e of[1,-1])d.net(8,30,(t,n)=>{let r=rT(.335,.474,n),i=c(r),a=n>.7?.62+.38*aT(.7,.78,n)*.55:1,o=(.05+.36*aT(0,.55,n))*(n>.66&&n<.74?.72:a);return{p:V(.019+.004*Z(t*$),.012,.3)(r,e*(i-.015+t*o)),w:v(r)}},e<0);d.net(30,6,(e,t)=>{let n=rT(.6,$*2-.6,e),r=rT(.468,.488,Z(t*$*.75));return{p:X(Z(n)*rT(.052,.072,t),r-t*.012,Q(n)*rT(.05,.062,t)),w:[[`spine_03`,.75],[`neck_01`,.25]]}});for(let e of[1,-1])d.net(8,4,(t,n)=>{let r=.262-n*.016,i=V(.020999999999999998,.012,.3)(r,e*rT(.75,1.25,t));return{p:i,w:y(i)}},e<0);if(T(`lapel`,d,ee(sT(i).multiplyScalar(.82),.72)),ft(t?3:2,.285,t?.38:.325,.019,t?`#c9a25c`:`#2e211a`,-.036),t){let e=new dT,t=new dT;for(let t of[1,-1])for(let n=0;n<5;n++){let r=.05+n*.011;e.ball(X(t*r,.476-n*.0035,0),X(.009,.005,.02),[[`clavicle_`+(t>0?`l`:`r`),1]],void 0,14)}for(let e=0;e<3;e++)t.ball(dt(.392-e*.008,.052,.018),X(.016,.003,.002),v(.39),void 0,10);T(`boards`,e,r),T(`ribbons`,t,ee(`#8d2a33`,.6))}else{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),r=P(`tie`);t.fillStyle=r.color,t.fillRect(0,0,64,64),t.fillStyle=`#e6dfe8`,t.fillRect(0,20,64,9),t.fillStyle=r.edge||`#5b6fa8`,t.fillRect(0,29,64,n?16:6);let i=new dT;i.net(8,30,(e,t)=>{let n=rT(.458,.3,t),r=t<.88?rT(.0075,.0165,t/.88):.0165*(1-(t-.88)/.12);return{p:dt(n,(e*2-1)*r,.0085+.004*(1-(e*2-1)**2)),w:v(n),uv:[e,t*6+e*.7]}}),i.ball(dt(n?.467:.461,0,.012),X(.0125,.0105,.008),v(.461),void 0,16),T(`tie`,i,O({map:S7(e,!0,1),roughness:.5}))}}else if([`jeans`,`tee`,`teef`,`school`].includes(ht)){if(ct(ht===`school`?`shorts`:ht===`teef`?`jeans-f`:`jeans`,ht===`school`?.135:.05,.042,ht===`school`?.044:.036,.004),ht===`jeans`||ht===`school`)pt(`shirt`,.008,ht===`school`?.27:.225,ht===`school`?.42:.94),ht===`school`&&mt(.007);else{let e=ht===`tee`?`tee`:`tee-f`;st(e,.009,.23,.42);let t=new dT;t.net(40,8,(e,t)=>{let n=e*$*2,r=t*$*2;return{p:X(Z(n)*(.049+Q(r)*.0045),.474+Z(r)*.005-.004*Q(n),Q(n)*(.046+Q(r)*.0045)),w:[[`spine_03`,.6],[`neck_01`,.4]]}}),T(`neckband`,t,ee(sT(F(e)).multiplyScalar(.8),.7))}}else if(ht===`saree`||ht===`langa`)lt(ht,.03,.03,ht===`langa`?.008:.005,.02),st(`blouse`,.004,.27,.42,0,.462),H(`pallu`,ht===`saree`?[X(-.095,.27,-.02),X(-.075,.29,.06),X(-.01,.345,.09),X(.04,.415,.082),X(.058,.468,.03),X(.06,.482,-.01),X(.055,.43,-.075),X(.05,.3,-.1),X(.05,.13,-.12)]:[X(-.095,.29,-.02),X(-.07,.31,.06),X(-.005,.36,.09),X(.042,.42,.082),X(.058,.468,.03),X(.06,.482,-.01),X(.055,.43,-.075),X(.05,.27,-.1)],e=>rT(.115,.08,aT(.2,.55,e))+.03*aT(.7,1,e),.012);else if(ht===`kameez`)ct(`churidar`,.046,.036,.024),st(`kameez`,.008,.115,.62,.032),H(`dupatta`,[X(-.052,.25,-.1),X(-.056,.42,-.08),X(-.056,.478,-.005),X(-.035,.44,.07),X(0,.415,.09),X(.035,.44,.07),X(.056,.478,-.005),X(.056,.42,-.08),X(.052,.25,-.1)],()=>.05,.014);else{ct(`churidar`,.046,.036,.025),st(`frock`,.007,.15,.36,.05);let e=new dT;ot(e,.279,.297,V(.01)),T(`sash`,e,ne(`frock`))}if(e.extras.includes(`necklace`))for(let e=0;e<34;e++){let t=e/34*$*2,n=C(.462-.034*aT(-.4,1,Q(t)),t,ht===`saree`||ht===`langa`?.016:.013);nt.ball(n,X(.0056,.0056,.0056).multiplyScalar(e?1:2.1),[[`spine_03`,1]],void 0,10)}T(`gold`,nt,O({color:`#e0a526`,metalness:1,roughness:.28}));let gt=p.map(e=>{let t=new xo;return t.name=e,t});p.forEach((e,t)=>{let[n,r]=d[e];gt[t].position.copy(r),n&&(gt[t].position.sub(h(n)),gt[m[n]].add(gt[t])),gt[t].position.multiplyScalar(s)});let _t=new To(gt,p.map(e=>{let t=h(e);return new B().makeTranslation(-t.x*s,-t.y*s,-t.z*s)})),vt=p9.map(e=>({...vT,...yT[e]})),yt=w.map(({n:e,g:t,m:n,morph:r})=>{let i=t.w.length,a=Float32Array.from(t.p,e=>e*s),o=new Uint8Array(i*4),c=new Float32Array(i*4),l=new Int32Array(i),u=new Map;for(let e=0;e<i;e++){let n=0,r=t.w[e].filter(e=>e[1]>.001).slice(0,4);for(let e of r)n+=e[1];r.forEach(([t,r],i)=>{o[e*4+i]=m[t],c[e*4+i]=r/n});let i=`${Math.round(t.p[e*3]*2e5)},${Math.round(t.p[e*3+1]*2e5)},${Math.round(t.p[e*3+2]*2e5)}`,a=u.get(i);a===void 0&&u.set(i,e),l[e]=a??e}let d=/^(mouth|teeth|tongue)$/.test(e),f=fT(d?r({...vT,...yT.aa}).p:a,t.i,l),p=new fi,h=(e,t,n)=>p.setAttribute(e,new Cr(t,n));if(h(`position`,a,3),h(`normal`,f,3),h(`uv`,Float32Array.from(t.uv),2),n.vertexColors&&h(`color`,Float32Array.from(t.c),3),h(`skinIndex`,o,4),h(`skinWeight`,c,4),p.setIndex(t.i),r){p.morphTargetsRelative=!0;let e=vt.map(e=>{let n=Float32Array.from(r(e).p,e=>e*s),i=d?new Float32Array(n.length):fT(n,t.i,l);for(let e=0;e<n.length;e++)n[e]-=a[e],d||(i[e]-=f[e]);return[n,i]});p.morphAttributes.position=e.map(e=>new Cr(e[0],3)),p.morphAttributes.normal=e.map(e=>new Cr(e[1],3))}let g=new bo(p,n);return g.name=e,g.bind(_t,new B),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,r&&(g.updateMorphTargets(),p9.forEach((e,t)=>{g.morphTargetDictionary[e]=t})),g}),bt=this.meshes;for(let e of bt){this.root.remove(e),e.geometry.dispose();let t=e.material;t.map?.dispose(),t.bumpMap?.dispose(),t.dispose()}return this.bones.Root&&this.root.remove(this.bones.Root),this.bones=Object.fromEntries(gt.map(e=>[e.name,e])),this.rest=Object.fromEntries(p.map(e=>[e,h(e).clone().multiplyScalar(s)])),this.root.add(gt[0],...yt),this.meshes=yt,this.spec=e,this.floor=e.feet===`shoes`||ht===`suit`||ht===`officer`?-.001*s:0,this.tall=.93*s,this.eye.copy(this.rest.eye_l).setX(0),this.eye.z+=a.er*s,this.crown={w:a.a*s,y:(o.y+a.b*.55-.512)*s,z:o.z*s},!0}},wT=e=>e.toon?new CT(e):e.anime?new ww(e):new y9(e),TT=class extends gn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new pc;e.deleteAttribute(`uv`);let t=new dd({side:1}),n=new dd,r=new up(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new co(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ss(e,n,6),o=new on;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new co(e,ET(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new co(e,ET(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new co(e,ET(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new co(e,ET(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new co(e,ET(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new co(e,ET(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ET(e){return new md({color:0,emissive:0xffffff,emissiveIntensity:e})}export{dv as $,td as $t,d9 as A,B as At,w3 as B,cp as Bt,t9 as C,_ as Ct,cS as D,s as Dt,f9 as E,c as Et,C8 as F,xc as Ft,ub as G,de as Gt,C3 as H,Cu as Ht,r5 as I,Sc as It,vy as J,sm as Jt,cb as K,uf as Kt,mx as L,a as Lt,T8 as M,_a as Mt,cx as N,fd as Nt,dS as O,vf as Ot,w8 as P,dd as Pt,fv as Q,gn as Qt,S8 as R,i as Rt,sS as S,xe as St,lS as T,o as Tt,x3 as U,nm as Ut,b3 as V,bi as Vt,S3 as W,ul as Wt,xv as X,wu as Xt,Ev as Y,at as Yt,yv as Z,S as Zt,C9 as _,pt as _t,wS as a,Ce as an,xo as at,S9 as b,dm as bt,pS as c,wr as cn,fi as ct,CS as d,ff as dn,mc as dt,To as en,pv as et,mS as f,sc as ft,l9 as g,pp as gt,c9 as h,gc as ht,bS as i,Ci as in,am as it,x7 as j,co as jt,uS as k,ue as kt,vS as l,L as ln,lc as lt,s9 as m,t as mt,wT as n,Tu as nn,uv as nt,yS as o,Eu as on,ir as ot,hS as p,U as pt,_y as q,p as qt,cC as r,ua as rn,pf as rt,xS as s,ed as sn,Cr as st,TT as t,bo as tn,_h as tt,SS as u,R as un,tl as ut,o9 as v,xf as vt,u9 as w,v as wt,a9 as x,sn as xt,p9 as y,W as yt,i5 as z,cf as zt};