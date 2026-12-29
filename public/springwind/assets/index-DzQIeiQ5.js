(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,ne=33777,re=33778,ie=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,M=37815,ye=37816,be=37817,xe=37818,N=37819,Se=37820,P=37821,F=36492,Ce=36494,we=36495,Te=36283,Ee=36284,et=36285,tt=36286,nt=2200,rt=2201,it=2202,at=2300,ot=2301,st=2302,ct=2400,lt=2401,ut=2402,dt=2500,ft=2501,pt=3200,mt=3201,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3,Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=1234567,Et=Math.PI/180,en=180/Math.PI;function tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function nn(e,t){return(e%t+t)%t}function rn(e,t,n){return(1-n)*e+n*t}function an(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function on(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var L={DEG2RAD:Et,RAD2DEG:en,generateUUID:tn,clamp:I,euclideanModulo:nn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:rn,damp:function(e,t,n,r){return rn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(nn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Tt=e);let t=Tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Et},radToDeg:function(e){return e*en},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:on,denormalize:an},R=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ln.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ln.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cn.copy(this).projectOnVector(e),this.sub(cn)}reflect(e){return this.sub(cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cn=new z,ln=new sn,B=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(un.makeScale(e,t)),this}rotate(e){return this.premultiply(un.makeRotation(-e)),this}translate(e,t){return this.premultiply(un.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},un=new B;function dn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function pn(){let e=fn(`canvas`);return e.style.display=`block`,e}var mn={};function hn(e){e in mn||(mn[e]=!0,console.warn(e))}function gn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _n=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return hn(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return hn(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=fn(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var er=0,tr=new z,nr=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=tn(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t);let r=new nr({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sr=class extends nr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ur):ur.fromBufferAttribute(r,t),ur.applyMatrix4(e.matrixWorld),this.expandByPoint(ur);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ur),ur.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),yr.subVectors(this.max,vr),fr.subVectors(e.a,vr),pr.subVectors(e.b,vr),mr.subVectors(e.c,vr),hr.subVectors(pr,fr),gr.subVectors(mr,pr),_r.subVectors(fr,mr);let t=[0,-hr.z,hr.y,0,-gr.z,gr.y,0,-_r.z,_r.y,hr.z,0,-hr.x,gr.z,0,-gr.x,_r.z,0,-_r.x,-hr.y,hr.x,0,-gr.y,gr.x,0,-_r.y,_r.x,0];return!Sr(t,fr,pr,mr,yr)||(t=[1,0,0,0,1,0,0,0,1],!Sr(t,fr,pr,mr,yr))?!1:(br.crossVectors(hr,gr),t=[br.x,br.y,br.z],Sr(t,fr,pr,mr,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lr=[new z,new z,new z,new z,new z,new z,new z,new z],ur=new z,dr=new cr,fr=new z,pr=new z,mr=new z,hr=new z,gr=new z,_r=new z,vr=new z,yr=new z,br=new z,xr=new z;function Sr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xr.fromArray(e,a);let o=i.x*Math.abs(xr.x)+i.y*Math.abs(xr.y)+i.z*Math.abs(xr.z),s=t.dot(xr),c=n.dot(xr),l=r.dot(xr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cr=new cr,wr=new z,Tr=new z,Er=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Tr)),this.expandByPoint(wr.copy(e.center).sub(Tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new z,ti=new z,ni=new z,ri=new z,ii=new z,ai=new z,oi=new z,si=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ti.copy(e).add(t).multiplyScalar(.5),ni.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(ti);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ni),o=ri.dot(this.direction),s=-ri.dot(ni),c=ri.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ti).addScaledVector(ni,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),r=ei.dot(ei)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,r,i){ii.subVectors(t,e),ai.subVectors(n,e),oi.crossVectors(ii,ai);let a=this.direction.dot(oi),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);let s=o*this.direction.dot(ai.crossVectors(ri,ai));if(s<0)return null;let c=o*this.direction.dot(ii.cross(ri));if(c<0||s+c>a)return null;let l=-o*ri.dot(oi);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},V=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ci.setFromMatrixColumn(e,0).length(),i=1/ci.setFromMatrixColumn(e,1).length(),a=1/ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ui,e,di)}lookAt(e,t,n){let r=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),fi.crossVectors(n,mi),fi.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),fi.crossVectors(n,mi)),fi.normalize(),pi.crossVectors(mi,fi),r[0]=fi.x,r[4]=pi.x,r[8]=mi.x,r[1]=fi.y,r[5]=pi.y,r[9]=mi.y,r[2]=fi.z,r[6]=pi.z,r[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ci.set(r[0],r[1],r[2]).length(),a=ci.set(r[4],r[5],r[6]).length(),o=ci.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);let s=1/i,c=1/a,l=1/o;return li.elements[0]*=s,li.elements[1]*=s,li.elements[2]*=s,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=l,li.elements[9]*=l,li.elements[10]*=l,t.setFromRotationMatrix(li),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ci=new z,li=new V,ui=new z(0,0,0),di=new z(1,1,1),fi=new z,pi=new z,mi=new z,hi=new V,gi=new sn,_i=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gi.setFromEuler(this),this.setFromQuaternion(gi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER=`XYZ`;var vi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yi=0,bi=new z,xi=new sn,Si=new V,Ci=new z,wi=new z,Ti=new z,Ei=new sn,ea=new z(1,0,0),ta=new z(0,1,0),na=new z(0,0,1),ra={type:`added`},ia={type:`removed`},aa={type:`childadded`,child:null},oa={type:`childremoved`,child:null},sa=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yi++}),this.uuid=tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new _i,r=new sn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(ea,e)}rotateY(e){return this.rotateOnAxis(ta,e)}rotateZ(e){return this.rotateOnAxis(na,e)}translateOnAxis(e,t){return bi.copy(e).applyQuaternion(this.quaternion),this.position.add(bi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ea,e)}translateY(e){return this.translateOnAxis(ta,e)}translateZ(e){return this.translateOnAxis(na,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ci.copy(e):Ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(wi,Ci,this.up):Si.lookAt(Ci,wi,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),xi.setFromRotationMatrix(Si),this.quaternion.premultiply(xi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ia),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wi,e,Ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wi,Ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};sa.DEFAULT_UP=new z(0,1,0),sa.DEFAULT_MATRIX_AUTO_UPDATE=!0,sa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=new rr,ya=new rr,ba=new rr,xa=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ca.subVectors(e,t),r.cross(ca);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ca.subVectors(r,t),la.subVectors(n,t),ua.subVectors(e,t);let a=ca.dot(ca),o=ca.dot(la),s=ca.dot(ua),c=la.dot(la),l=la.dot(ua),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,da)!==null&&da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,da)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,da.x),s.addScaledVector(a,da.y),s.addScaledVector(o,da.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return va.setScalar(0),ya.setScalar(0),ba.setScalar(0),va.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(va,i.x),a.addScaledVector(ya,i.y),a.addScaledVector(ba,i.z),a}static isFrontFacing(e,t,n,r){return ca.subVectors(n,t),la.subVectors(e,t),ca.cross(la).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ca.subVectors(this.c,this.b),la.subVectors(this.a,this.b),ca.cross(la).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fa.subVectors(r,n),pa.subVectors(i,n),ha.subVectors(e,n);let s=fa.dot(ha),c=pa.dot(ha);if(s<=0&&c<=0)return t.copy(n);ga.subVectors(e,r);let l=fa.dot(ga),u=pa.dot(ga);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(fa,a);_a.subVectors(e,i);let f=fa.dot(_a),p=pa.dot(_a);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ma.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ma,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ca={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=nn(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ta(i,r,e+1/3),this.g=Ta(i,r,e),this.b=Ta(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=Sa[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return yn.workingToColorSpace(Ea.copy(this),e),Math.round(I(Ea.r*255,0,255))*65536+Math.round(I(Ea.g*255,0,255))*256+Math.round(I(Ea.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(Ea.copy(this),t);let n=Ea.r,r=Ea.g,i=Ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(Ea.copy(this),t),e.r=Ea.r,e.g=Ea.g,e.b=Ea.b,e}getStyle(e=ht){yn.workingToColorSpace(Ea.copy(this),e);let t=Ea.r,n=Ea.g,r=Ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ca),this.setHSL(Ca.h+e,Ca.s+t,Ca.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ca),e.getHSL(wa);let n=rn(Ca.h,wa.h,t),r=rn(Ca.s,wa.s,t),i=rn(Ca.l,wa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ea=new H;H.NAMES=Sa;var eo=0,to=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},U=class extends to{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},no=new z,ro=new R,io=0,ao=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=0,lo=new V,uo=new sa,fo=new z,po=new cr,mo=new cr,ho=new z,go=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(dn(e)?so:oo)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,po.min),this.boundingBox.expandByPoint(ho),ho.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(po.min,mo.min),po.expandByPoint(ho),ho.addVectors(po.max,mo.max),po.expandByPoint(ho)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ao(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new R,f=new R,p=new R,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,x=new z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new V,vo=new si,yo=new Er,bo=new z,xo=new z,So=new z,Co=new z,wo=new z,To=new z,Eo=new z,es=new z,G=class extends sa{constructor(e=new go,t=new U){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){To.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wo.fromBufferAttribute(s,e),a?To.addScaledVector(wo,r):To.addScaledVector(wo.sub(t),r))}t.add(To)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),vo.copy(e.ray).recast(e.near),yo.containsPoint(vo.origin)===!1&&(vo.intersectSphere(yo,bo)===null||vo.origin.distanceToSquared(bo)>(e.far-e.near)**2)||(_o.copy(i).invert(),vo.copy(e.ray).applyMatrix4(_o),(n.boundingBox===null||vo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ns(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ns(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ns(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ns(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ts(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;es.copy(s),es.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(es);return c<n.near||c>n.far?null:{distance:c,point:es.clone(),object:e}}function ns(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xo),e.getVertexPosition(c,So),e.getVertexPosition(l,Co);let u=ts(e,t,n,r,xo,So,Co,Eo);if(u){let e=new z;xa.getBarycoord(Eo,xo,So,Co,e),i&&(u.uv=xa.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=xa.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=xa.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};xa.getNormal(xo,So,Co,t.normal),u.face=t,u.barycoord=e}return u}var rs=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function as(e){let t={};for(let n=0;n<e.length;n++){let r=is(e[n]);for(let e in r)t[e]=r[e]}return t}function os(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ss(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var cs={clone:is,merge:as},ls=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,us=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ds=class extends to{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ls,this.fragmentShader=us,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=os(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fs=class extends sa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new z,ms=new R,hs=new R,gs=class extends fs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=en*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return en*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,ms,hs),t.subVectors(hs,ms)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=-90,vs=1,ys=class extends sa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gs(_s,vs,e,t);r.layers=this.layers,this.add(r);let i=new gs(_s,vs,e,t);i.layers=this.layers,this.add(i);let a=new gs(_s,vs,e,t);a.layers=this.layers,this.add(a);let o=new gs(_s,vs,e,t);o.layers=this.layers,this.add(o);let s=new gs(_s,vs,e,t);s.layers=this.layers,this.add(s);let c=new gs(_s,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bs=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rs(5,5,5),i=new ds({name:`CubemapFromEquirect`,uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},K=class extends sa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ss={type:`move`},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ss)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ws=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ts=class extends sa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ec=new z,tc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix4(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyNormalMatrix(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.transformDirection(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=an(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=an(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=an(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=an(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),i=on(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nc=class extends to{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rc,ic=new z,ac=new z,oc=new z,sc=new R,cc=new R,lc=new V,uc=new z,dc=new z,fc=new z,pc=new R,mc=new R,hc=new R,gc=class extends sa{constructor(e=new nc){if(super(),this.isSprite=!0,this.type=`Sprite`,rc===void 0){rc=new go;let e=new Es(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);rc.setIndex([0,1,2,0,2,3]),rc.setAttribute(`position`,new tc(e,3,0,!1)),rc.setAttribute(`uv`,new tc(e,2,3,!1))}this.geometry=rc,this.material=e,this.center=new R(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ac.setFromMatrixScale(this.matrixWorld),lc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ac.multiplyScalar(-oc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_c(uc.set(-.5,-.5,0),oc,a,ac,r,i),_c(dc.set(.5,-.5,0),oc,a,ac,r,i),_c(fc.set(.5,.5,0),oc,a,ac,r,i),pc.set(0,0),mc.set(1,0),hc.set(1,1);let o=e.ray.intersectTriangle(uc,dc,fc,!1,ic);if(o===null&&(_c(dc.set(-.5,.5,0),oc,a,ac,r,i),mc.set(0,1),(o=e.ray.intersectTriangle(uc,fc,dc,!1,ic))===null))return;let s=e.ray.origin.distanceTo(ic);s<e.near||s>e.far||t.push({distance:s,point:ic.clone(),uv:xa.getInterpolation(ic,uc,dc,fc,pc,mc,hc,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _c(e,t,n,r,i,a){sc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?cc.copy(sc):(cc.x=a*sc.x-i*sc.y,cc.y=i*sc.x+a*sc.y),e.copy(t),e.x+=cc.x,e.y+=cc.y,e.applyMatrix4(lc)}var vc=new z,yc=new rr,bc=new rr,xc=new z,Sc=new V,Cc=new z,wc=new Er,Tc=new V,Ec=new si,el=class extends G{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Er),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(r),e.ray.intersectsSphere(wc)!==!1&&(Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc),this.boundingBox===null||Ec.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ec))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yc.fromBufferAttribute(r.attributes.skinIndex,e),bc.fromBufferAttribute(r.attributes.skinWeight,e),vc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=bc.getComponent(e);if(r!==0){let i=yc.getComponent(e);Sc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(xc.copy(vc).applyMatrix4(Sc),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},tl=class extends sa{constructor(){super(),this.isBone=!0,this.type=`Bone`}},nl=class extends nr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rl=new V,il=new V,al=class e{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:il;rl.multiplyMatrices(i,t[r]),rl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nl(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new tl),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ol=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sl=new V,cl=new V,ll=[],ul=new cr,dl=new V,fl=new G,pl=new Er,ml=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),ul.copy(e.boundingBox).applyMatrix4(sl),this.boundingBox.union(ul)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),pl.copy(e.boundingSphere).applyMatrix4(sl),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(n),e.ray.intersectsSphere(pl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sl),cl.multiplyMatrices(n,sl),fl.matrixWorld=cl,fl.raycast(e,ll);for(let e=0,n=ll.length;e<n;e++){let n=ll[e];n.instanceId=i,n.object=this,t.push(n)}ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nl(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new z,gl=new z,_l=new B,vl=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hl.subVectors(n,t).cross(gl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_l.getNormalMatrix(e),r=this.coplanarPoint(hl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yl=new Er,bl=new R(.5,.5),xl=new z,Sl=class{constructor(e=new vl,t=new vl,n=new vl,r=new vl,i=new vl,a=new vl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yl)}intersectsSprite(e){return yl.center.set(0,0,0),yl.radius=.7071067811865476+bl.distanceTo(e.center),yl.applyMatrix4(e.matrixWorld),this.intersectsSphere(yl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xl.x=r.normal.x>0?e.max.x:e.min.x,xl.y=r.normal.y>0?e.max.y:e.min.y,xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cl=class extends to{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new z,Tl=new z,El=new V,eu=new si,tu=new Er,nu=new z,ru=new z,iu=class extends sa{constructor(e=new go,t=new Cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wl.fromBufferAttribute(t,e-1),Tl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new W(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=au(this,e,eu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=au(this,e,eu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=au(this,e,eu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=au(this,e,eu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function au(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wl.fromBufferAttribute(s,i),Tl.fromBufferAttribute(s,a),n.distanceSqToSegment(wl,Tl,nu,ru)>r)return;nu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:ru.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ou=new z,su=new z,cu=class extends iu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ou.fromBufferAttribute(t,e),su.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ou.distanceTo(su);e.setAttribute(`lineDistance`,new W(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},lu=class extends iu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},uu=class extends to{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du=new V,fu=new si,pu=new Er,mu=new z,hu=class extends sa{constructor(e=new go,t=new uu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pu.copy(n.boundingSphere),pu.applyMatrix4(r),pu.radius+=i,e.ray.intersectsSphere(pu)===!1)return;du.copy(r).invert(),fu.copy(e.ray).applyMatrix4(du);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mu.fromBufferAttribute(l,n),gu(mu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mu.fromBufferAttribute(l,a),gu(mu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gu(e,t,n,r,i,a,o){let s=fu.distanceSqToPoint(e);if(s<n){let n=new z;fu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _u=class extends nr{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=i,this.minFilter=i,this.generateMipmaps=!1,this.needsUpdate=!0}},vu=class extends nr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yu=class extends nr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bu=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xu=class e extends go{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Su=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cu=class e extends Su{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wu=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Tu=class e extends wu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(I(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(I(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ed=class extends Eu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},td=class extends ed{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function nd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rd=new z,id=new nd,ad=new nd,od=new nd,sd=class extends Eu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(rd.subVectors(r[0],r[1]).add(r[0]),c=rd);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(rd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=rd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),id.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ad.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),od.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(id.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ad.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),od.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(id.calc(s),ad.calc(s),od.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ld(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ud(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var dd=class extends Eu{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ud(e,r.x,i.x,a.x,o.x),ud(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fd=class extends Eu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ud(e,r.x,i.x,a.x,o.x),ud(e,r.y,i.y,a.y,o.y),ud(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pd=class extends Eu{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},md=class extends Eu{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hd=class extends Eu{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ld(e,r.x,i.x,a.x),ld(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends Eu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ld(e,r.x,i.x,a.x),ld(e,r.y,i.y,a.y),ld(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:sd,CubicBezierCurve:dd,CubicBezierCurve3:fd,EllipseCurve:ed,LineCurve:pd,LineCurve3:md,QuadraticBezierCurve:hd,QuadraticBezierCurve3:gd,SplineCurve:class extends Eu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(cd(o,s.x,c.x,l.x,u.x),cd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}}}),vd=class e extends wu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yd=class e extends wu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bd=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xd=class e extends go{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sd=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cd=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new z,u=new z,d=new z;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},wd=class e extends go{constructor(e=new gd(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _d[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Td=class extends to{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ed=class extends Td{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return I(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ef=class extends to{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tf=class extends to{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function af(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function of(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function sf(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var cf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},lf=class extends cf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},df=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ff=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nf(t,this.TimeBufferType),this.values=nf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nf(e.times,Array),values:nf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rf(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ff.prototype.ValueTypeName=``,ff.prototype.TimeBufferType=Float32Array,ff.prototype.ValueBufferType=Float32Array,ff.prototype.DefaultInterpolation=ot;var pf=class extends ff{constructor(e,t,n){super(e,t,n)}};pf.prototype.ValueTypeName=`bool`,pf.prototype.ValueBufferType=Array,pf.prototype.DefaultInterpolation=at,pf.prototype.InterpolantFactoryMethodLinear=void 0,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends ff{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`color`;var hf=class extends ff{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`number`;var gf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},_f=class extends ff{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};_f.prototype.ValueTypeName=`quaternion`,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends ff{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`string`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=at,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends ff{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`vector`;var bf=class{constructor(e=``,t=-1,n=[],r=dt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Sf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ff.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=af(o);o=of(o,1,c),s=of(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new hf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(console.warn(`THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185`),!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];sf(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new hf(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(yf,a+`.position`,i,`pos`,r),n(_f,a+`.quaternion`,i,`rot`,r),n(yf,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xf(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return hf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return yf;case`color`:return mf;case`quaternion`:return _f;case`bool`:case`boolean`:return pf;case`string`:return vf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Sf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=xf(e.type);if(e.times===void 0){let t=[],n=[];sf(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var Cf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},wf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tf=class{constructor(e){this.manager=e===void 0?wf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ef={},ep=class extends Error{constructor(e,t){super(e),this.response=t}},tp=class extends Tf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Cf.get(`file:${e}`);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(Ef[e]!==void 0){Ef[e].push({onLoad:t,onProgress:n,onError:r});return}Ef[e]=[],Ef[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ef[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ep(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Cf.add(`file:${e}`,t);let n=Ef[e];delete Ef[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ef[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ef[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},np=new WeakMap,rp=class extends Tf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=np.get(a);e===void 0&&(e=[],np.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=fn(`img`);function s(){l(),t&&t(this);let n=np.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}np.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Cf.remove(`image:${e}`);let n=np.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}np.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cf.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},ip=class extends Tf{constructor(e){super(e)}load(e,t,n,r){let i=new nr,a=new rp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ap=class extends sa{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},op=class extends ap{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(sa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sp=new V,cp=new z,lp=new z,up=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new rr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sp,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dp=class extends up{constructor(){super(new gs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=en*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fp=class extends ap{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(sa.DEFAULT_UP),this.updateMatrix(),this.target=new sa,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pp=new V,mp=new z,hp=new z,gp=class extends up{constructor(){super(new gs(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new R(4,2),this._viewportCount=6,this._viewports=[new rr(2,1,1,1),new rr(0,1,1,1),new rr(3,1,1,1),new rr(1,1,1,1),new rr(3,0,1,1),new rr(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),mp.setFromMatrixPosition(e.matrixWorld),n.position.copy(mp),hp.copy(n.position),hp.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hp),n.updateMatrixWorld(),r.makeTranslation(-mp.x,-mp.y,-mp.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,n.coordinateSystem,n.reversedDepth)}},_p=class extends ap{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vp=class extends fs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yp=class extends up{constructor(){super(new vp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bp=class extends ap{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(sa.DEFAULT_UP),this.updateMatrix(),this.target=new sa,this.shadow=new yp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Sp=new WeakMap,Cp=class extends Tf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{if(Sp.has(a)===!0)r&&r(Sp.get(a)),i.manager.itemError(e),i.manager.itemEnd(e);else return t&&t(n),i.manager.itemEnd(e),n});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Cf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Sp.set(s,t),Cf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Cf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wp=class extends gs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Tp=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){sn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;sn.multiplyQuaternionsFlat(e,a,e,t,e,n),sn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Ep=RegExp(`[\\[\\]\\.:\\/]`,`g`),em=`[^\\[\\]\\.:\\/]`,tm=`((?:WC+[\\/:])*)`.replace(`WC`,em),nm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,em),rm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,em),im=RegExp(`^`+tm+`([^\\[\\]:\\/]+)?`+nm+rm+`$`),am=[`material`,`materials`,`bones`,`map`],om=class{constructor(e,t,n){let r=n||sm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ep,``)}static parseTrackName(e){let t=im.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);am.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sm.Composite=om,sm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sm.prototype.GetterByBindingType=[sm.prototype._getValue_direct,sm.prototype._getValue_array,sm.prototype._getValue_arrayElement,sm.prototype._getValue_toArray],sm.prototype.SetterByBindingTypeAndVersioning=[[sm.prototype._setValue_direct,sm.prototype._setValue_direct_setNeedsUpdate,sm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_array,sm.prototype._setValue_array_setNeedsUpdate,sm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_arrayElement,sm.prototype._setValue_arrayElement_setNeedsUpdate,sm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_fromArray,sm.prototype._setValue_fromArray_setNeedsUpdate,sm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cm=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ct,endingEnd:ct};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=rt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case ft:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case dt:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===it;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=lt,r.endingEnd=lt):(r.endingStart=e?this.zeroSlopeAtStart?lt:ct:ut,r.endingEnd=t?this.zeroSlopeAtEnd?lt:ct:ut)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},lm=new Float32Array(1),um=class extends Ct{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Tp(sm.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new uf(new Float32Array(2),new Float32Array(2),1,lm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?bf.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?dt:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new cm(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?bf.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},dm=new V,fm=class{constructor(e,t,n=0,r=1/0){this.ray=new si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dm),this}intersectObject(e,t=!0,n=[]){return mm(e,this,n,t),n.sort(pm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mm(e[r],this,n,t);return n.sort(pm),n}};function pm(e,t){return e.distance-t.distance}function mm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)mm(r[e],t,n,!0)}}var hm=class extends Ct{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){e===void 0?console.warn(`THREE.Controls: connect() now requires an element.`):(this.domElement!==null&&this.disconnect(),this.domElement=e)}disconnect(){}dispose(){}update(){}};function gm(e,t,n,r){let i=_m(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case M:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case N:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case P:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case F:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _m(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function vm(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ym(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},J={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},bm={basic:{uniforms:as([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:as([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new H(0)}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:as([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:as([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:as([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new H(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:as([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:as([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:as([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:as([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:as([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:as([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distanceRGBA:{uniforms:as([J.common,J.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distanceRGBA_vert,fragmentShader:q.distanceRGBA_frag},shadow:{uniforms:as([J.lights,J.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};bm.physical={uniforms:as([bm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var xm={r:0,b:0,g:0},Sm=new _i,Cm=new V;function wm(e,t,n,r,i,a,o){let s=new H(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(xm,ss(e)),r.buffers.color.setClear(xm.r,xm.g,xm.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new G(new rs(1,1,1),new ds({name:`BackgroundCubeMaterial`,uniforms:is(bm.backgroundCube.uniforms),vertexShader:bm.backgroundCube.vertexShader,fragmentShader:bm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Sm.copy(n.backgroundRotation),Sm.x*=-1,Sm.y*=-1,Sm.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Sm.y*=-1,Sm.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(Sm)),u.material.toneMapped=yn.getTransfer(r.colorSpace)!==vt,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new G(new bd(2,2),new ds({name:`BackgroundMaterial`,uniforms:is(bm.background.uniforms),vertexShader:bm.background.vertexShader,fragmentShader:bm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=yn.getTransfer(r.colorSpace)!==vt,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function Tm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Em(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function eh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function th(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vl,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function nh(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new xs(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var rh=4,ih=[.125,.215,.35,.446,.526,.582],ah=20,oh=new vp,sh=new H,ch=null,lh=0,uh=0,dh=!1,fh=(1+Math.sqrt(5))/2,ph=1/fh,mh=[new z(-fh,ph,0),new z(fh,ph,0),new z(-ph,0,fh),new z(ph,0,fh),new z(0,fh,-ph),new z(0,fh,ph),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],hh=new z,gh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hh}=i;ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,lh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,yh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:gt,depthBuffer:!1},r=vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_h(r)),this._blurMaterial=bh(r,e,t)}return r}_compileMaterial(e){let t=new G(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,r,i){let a=new gs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(sh),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new U({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new G(new rs,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(sh),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;yh(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new G(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;yh(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=mh[(r-t-1)%mh.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new G(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ah;m>ah&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ah}`);let h=[],g=0;for(let e=0;e<ah;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];yh(t,3*v*(r>_-rh?r-_+rh:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,oh)}};function _h(e){let t=[],n=[],r=[],i=e,a=e-rh+1+ih.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-rh?s=ih[o-e+rh-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new go;h.setAttribute(`position`,new ao(f,3)),h.setAttribute(`uv`,new ao(p,2)),h.setAttribute(`faceIndex`,new ao(m,1)),t.push(h),i>rh&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function vh(e,t,n){let r=new ar(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function yh(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function bh(e,t,n){let r=new Float32Array(ah),i=new z(0,1,0);return new ds({name:`SphericalGaussianBlur`,defines:{n:ah,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xh(){return new ds({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sh(){return new ds({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wh(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new gh(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new gh(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Th(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&hn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Eh(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(dn(n)?so:oo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function eg(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function tg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function ng(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new or(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function rg(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var ig=new nr,ag=new yu(1,1),og=new or,sg=new sr,cg=new bs,lg=[],ug=[],dg=new Float32Array(16),fg=new Float32Array(9),pg=new Float32Array(4);function mg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lg[i];if(a===void 0&&(a=new Float32Array(i),lg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _g(e,t){let n=ug[t];n===void 0&&(n=new Int32Array(t),ug[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hg(n,t))return;e.uniform2fv(this.addr,t),gg(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hg(n,t))return;e.uniform3fv(this.addr,t),gg(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hg(n,t))return;e.uniform4fv(this.addr,t),gg(n,t)}}function Sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gg(n,t)}else{if(hg(n,r))return;pg.set(r),e.uniformMatrix2fv(this.addr,!1,pg),gg(n,r)}}function Cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gg(n,t)}else{if(hg(n,r))return;fg.set(r),e.uniformMatrix3fv(this.addr,!1,fg),gg(n,r)}}function wg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gg(n,t)}else{if(hg(n,r))return;dg.set(r),e.uniformMatrix4fv(this.addr,!1,dg),gg(n,r)}}function Tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hg(n,t))return;e.uniform2iv(this.addr,t),gg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hg(n,t))return;e.uniform3iv(this.addr,t),gg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hg(n,t))return;e.uniform4iv(this.addr,t),gg(n,t)}}function n_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hg(n,t))return;e.uniform2uiv(this.addr,t),gg(n,t)}}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hg(n,t))return;e.uniform3uiv(this.addr,t),gg(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hg(n,t))return;e.uniform4uiv(this.addr,t),gg(n,t)}}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ag.compareFunction=515,a=ag):a=ig,n.setTexture2D(t||a,i)}function s_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sg,i)}function c_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||cg,i)}function l_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||og,i)}function u_(e){switch(e){case 5126:return vg;case 35664:return yg;case 35665:return bg;case 35666:return xg;case 35674:return Sg;case 35675:return Cg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return r_;case 36295:return i_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}function d_(e,t){e.uniform1fv(this.addr,t)}function f_(e,t){let n=mg(t,this.size,2);e.uniform2fv(this.addr,n)}function p_(e,t){let n=mg(t,this.size,3);e.uniform3fv(this.addr,n)}function m_(e,t){let n=mg(t,this.size,4);e.uniform4fv(this.addr,n)}function h_(e,t){let n=mg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g_(e,t){let n=mg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function __(e,t){let n=mg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v_(e,t){e.uniform1iv(this.addr,t)}function y_(e,t){e.uniform2iv(this.addr,t)}function b_(e,t){e.uniform3iv(this.addr,t)}function x_(e,t){e.uniform4iv(this.addr,t)}function S_(e,t){e.uniform1uiv(this.addr,t)}function C_(e,t){e.uniform2uiv(this.addr,t)}function w_(e,t){e.uniform3uiv(this.addr,t)}function T_(e,t){e.uniform4uiv(this.addr,t)}function E_(e,t,n){let r=this.cache,i=t.length,a=_g(n,i);hg(r,a)||(e.uniform1iv(this.addr,a),gg(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||ig,a[e])}function e1(e,t,n){let r=this.cache,i=t.length,a=_g(n,i);hg(r,a)||(e.uniform1iv(this.addr,a),gg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sg,a[e])}function t1(e,t,n){let r=this.cache,i=t.length,a=_g(n,i);hg(r,a)||(e.uniform1iv(this.addr,a),gg(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||cg,a[e])}function n1(e,t,n){let r=this.cache,i=t.length,a=_g(n,i);hg(r,a)||(e.uniform1iv(this.addr,a),gg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||og,a[e])}function r1(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}var i1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},a1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}},o1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s1=/(\w+)(\])?(\[|\.)?/g;function c1(e,t){e.seq.push(t),e.map[t.id]=t}function l1(e,t,n){let r=e.name,i=r.length;for(s1.lastIndex=0;;){let a=s1.exec(r),o=s1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c1(n,l===void 0?new i1(s,e,t):new a1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o1(s),c1(n,e)),n=e}}}var u1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l1(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f1=37297,p1=0;function m1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var h1=new B;function g1(e){yn._getMatrix(h1,yn.workingColorSpace,e);let t=`mat3( ${h1.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+m1(e.getShaderSource(t),r)}return i}function v1(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var y1=new z;function b1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function x1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function S1(e){return e!==``}function C1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function w1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function E1(e){return e.replace(T1,t0)}var e0=new Map;function t0(e,t){let n=q[t];if(n===void 0){let e=e0.get(t);if(e!==void 0)n=q[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return E1(n)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(e){return e.replace(n0,i0)}function i0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function a0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function o0(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function s0(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function c0(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function l0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function u0(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=o0(n),d=s0(n),f=c0(n),p=l0(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(S1).join(`
`),h=b1(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(S1).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(S1).join(`
`)).length>0&&(v+=`
`)):(_=[a0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(S1).join(`
`),v=[a0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:v1(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=g1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(y1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y1.x.toFixed(4)}, ${y1.y.toFixed(4)}, ${y1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(S1).join(`
`)),s=E1(s),s=C1(s,n),s=w1(s,n),c=E1(c),c=C1(c,n),c=w1(c,n),s=r0(s),c=r0(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=d1(a,a.VERTEX_SHADER,b),C=d1(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=_1(a,S,`vertex`),n=_1(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new u1(a,g),E=x1(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,f1)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var d0=0,f0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p0(e),t.set(e,n)),n}},p0=class{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}};function m0(e,t,n,r,i,a,o){let s=new vi,c=new f0,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=bm[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),k=c.getFragmentShaderID(a);let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,ie=!!a.matcap,ae=!!x,oe=!!a.aoMap,se=!!a.lightMap,ce=!!a.bumpMap,le=!!a.normalMap,ue=!!a.displacementMap,de=!!a.emissiveMap,fe=!!a.metalnessMap,pe=!!a.roughnessMap,me=a.anisotropy>0,he=a.clearcoat>0,ge=a.dispersion>0,_e=a.iridescence>0,ve=a.sheen>0,M=a.transmission>0,ye=me&&!!a.anisotropyMap,be=he&&!!a.clearcoatMap,xe=he&&!!a.clearcoatNormalMap,N=he&&!!a.clearcoatRoughnessMap,Se=_e&&!!a.iridescenceMap,P=_e&&!!a.iridescenceThicknessMap,F=ve&&!!a.sheenColorMap,Ce=ve&&!!a.sheenRoughnessMap,we=!!a.specularMap,Te=!!a.specularColorMap,Ee=!!a.specularIntensityMap,et=M&&!!a.transmissionMap,tt=M&&!!a.thicknessMap,nt=!!a.gradientMap,rt=!!a.alphaMap,it=a.alphaTest>0,at=!!a.alphaHash,ot=!!a.extensions,st=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gt,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:f&&ue,emissiveMap:de,normalMapObjectSpace:le&&a.normalMapType===1,normalMapTangentSpace:le&&a.normalMapType===0,metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:ye,clearcoat:he,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:N,dispersion:ge,iridescence:_e,iridescenceMap:Se,iridescenceThicknessMap:P,sheen:ve,sheenColorMap:F,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:M,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:oe&&h(a.aoMap.channel),lightMapUv:se&&h(a.lightMap.channel),bumpMapUv:ce&&h(a.bumpMap.channel),normalMapUv:le&&h(a.normalMap.channel),displacementMapUv:ue&&h(a.displacementMap.channel),emissiveMapUv:de&&h(a.emissiveMap.channel),metalnessMapUv:fe&&h(a.metalnessMap.channel),roughnessMapUv:pe&&h(a.roughnessMap.channel),anisotropyMapUv:ye&&h(a.anisotropyMap.channel),clearcoatMapUv:be&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:xe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:P&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:F&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&h(a.sheenRoughnessMap.channel),specularMapUv:we&&h(a.specularMap.channel),specularColorMapUv:Te&&h(a.specularColorMap.channel),specularIntensityMapUv:Ee&&h(a.specularIntensityMap.channel),transmissionMapUv:et&&h(a.transmissionMap.channel),thicknessMapUv:tt&&h(a.thicknessMap.channel),alphaMapUv:rt&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(le||me),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||rt),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&yn.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&a.emissiveMap.isVideoTexture===!0&&yn.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ot&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=bm[t];n=cs.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new u0(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function h0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v0(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g0),r.length>1&&r.sort(t||_0),i.length>1&&i.sort(t||_0)}}}function y0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v0,e.set(t,[i])):n>=r.length?(i=new v0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function x0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S0=0;function C0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w0(e){let t=new b0,n=x0(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(C0);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=S0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function T0(e){let t=new w0(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function E0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T0(e),t.set(n,[a])):r>=i.length?(a=new T0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function nv(e,t,n){let r=new Sl,a=new R,o=new R,s=new rr,c=new ef({depthPacking:mt}),l=new tf,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new go;h.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new G(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:i,magFilter:i};f.map!==null&&f.map.dispose(),f.map=new ar(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ar(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var rv={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function iv(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rv[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new H(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(A)[1]),O=k>=1);let te=null,j={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new rr().fromArray(ne),ae=new rr().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(le(e.BLEND),f=!1);else if(f===!1&&(ce(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(ue[n],ue[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function pe(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function he(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==T&&(O&&e.lineWidth(t),T=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+ee-1:te);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,j={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new H(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function av(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):fn(`canvas`)}function w(e,t,n){let r=1,i=F(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(t,n,r,i,a=!1){if(t!==null){if(e[t]!==void 0)return e[t];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let o=n;if(n===e.RED&&(r===e.FLOAT&&(o=e.R32F),r===e.HALF_FLOAT&&(o=e.R16F),r===e.UNSIGNED_BYTE&&(o=e.R8)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.R8UI),r===e.UNSIGNED_SHORT&&(o=e.R16UI),r===e.UNSIGNED_INT&&(o=e.R32UI),r===e.BYTE&&(o=e.R8I),r===e.SHORT&&(o=e.R16I),r===e.INT&&(o=e.R32I)),n===e.RG&&(r===e.FLOAT&&(o=e.RG32F),r===e.HALF_FLOAT&&(o=e.RG16F),r===e.UNSIGNED_BYTE&&(o=e.RG8)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RG8UI),r===e.UNSIGNED_SHORT&&(o=e.RG16UI),r===e.UNSIGNED_INT&&(o=e.RG32UI),r===e.BYTE&&(o=e.RG8I),r===e.SHORT&&(o=e.RG16I),r===e.INT&&(o=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGB8UI),r===e.UNSIGNED_SHORT&&(o=e.RGB16UI),r===e.UNSIGNED_INT&&(o=e.RGB32UI),r===e.BYTE&&(o=e.RGB8I),r===e.SHORT&&(o=e.RGB16I),r===e.INT&&(o=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(o=e.RGBA16UI),r===e.UNSIGNED_INT&&(o=e.RGBA32UI),r===e.BYTE&&(o=e.RGBA8I),r===e.SHORT&&(o=e.RGBA16I),r===e.INT&&(o=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_INT_5_9_9_9_REV&&(o=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(o=e.R11F_G11F_B10F)),n===e.RGBA){let t=a?_t:yn.getTransfer(i);r===e.FLOAT&&(o=e.RGBA32F),r===e.HALF_FLOAT&&(o=e.RGBA16F),r===e.UNSIGNED_BYTE&&(o=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT_4_4_4_4&&(o=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(o=e.RGB5_A1)}return(o===e.R16F||o===e.R32F||o===e.RG16F||o===e.RG32F||o===e.RGBA16F||o===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),o}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),ne(t),t.isVideoTexture&&y.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),ie(t)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function re(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function ie(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}let ce={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ce[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ce[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ce[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,le[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,le[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ue[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=e.getParameter(e.UNPACK_ROW_LENGTH),c=e.getParameter(e.UNPACK_SKIP_PIXELS),l=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,s),e.pixelStorei(e.UNPACK_SKIP_PIXELS,c),e.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=fe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){d.activeTexture(e.TEXTURE0+r);let t=yn.getPrimaries(yn.workingColorSpace),c=n.colorSpace===``?null:yn.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=w(n.image,!1,p.maxTextureSize);u=P(n,u);let f=m.convert(n.format,n.colorSpace),h=m.convert(n.type),g=O(n.internalFormat,f,h,n.colorSpace,n.isVideoTexture);de(i,n);let _,v=n.mipmaps,y=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=A(n,u);if(n.isDepthTexture)g=k(n.format===D,n.type),b&&(y?d.texStorage2D(e.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(n.isDataTexture){if(v.length>0){y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);n.generateMipmaps=!1}else y?(b&&d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height),x&&me(n,u,f,h)):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],n.format!==1023){if(f!==null){if(y){if(x){if(n.layerUpdates.size>0){let r=gm(_.width,_.height,n.format,n.type);for(let i of n.layerUpdates){let n=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,f,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,_.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(n.isDataArrayTexture){if(y){if(b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x){if(n.layerUpdates.size>0){let t=gm(u.width,u.height,n.format,n.type);for(let r of n.layerUpdates){let n=u.data.subarray(r*t/u.data.BYTES_PER_ELEMENT,(r+1)*t/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,u.width,u.height,1,f,h,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data)}else if(n.isData3DTexture)y?(b&&d.texStorage3D(e.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(e.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isFramebufferTexture){if(b){if(y)d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height);else{let t=u.width,n=u.height;for(let r=0;r<S;r++)d.texImage2D(e.TEXTURE_2D,r,g,t,n,0,f,h,null),t>>=1,n>>=1}}}else if(v.length>0){if(y&&b){let t=F(v[0]);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):d.texImage2D(e.TEXTURE_2D,t,g,f,h,_);n.generateMipmaps=!1}else if(y){if(b){let t=F(u);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(e.TEXTURE_2D,0,g,f,h,u);T(n)&&E(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=fe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=yn.getPrimaries(yn.workingColorSpace),s=n.colorSpace===``?null:yn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=w(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=P(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=O(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h),C;if(de(e.TEXTURE_CUBE_MAP,n),l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=F(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}T(n)&&E(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=O(r.internalFormat,s,c,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,N(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=N(n);Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=O(a.internalFormat,o,s,a.colorSpace),l=N(n);r&&Se(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function M(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=f.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),se(n.depthTexture,0);let i=r.__webglTexture,a=N(n);if(n.depthTexture.format===1026)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function ye(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?M(n.__webglFramebuffer[0],t):M(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[],xe=[];function N(e){return Math.min(p.maxSamples,e.samples)}function Se(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function P(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function F(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ae;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.setTexture2D=se,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=function(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)},this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ye(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,j);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Se(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=O(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=N(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)&&E(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),de(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),T(i)&&E(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),de(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)&&E(a),d.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(be.length=0,xe.length=0,be.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(be.push(o),xe.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,xe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Se}function ov(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,lv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ds({vertexShader:sv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new bd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uv=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new lv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new R,O=null,k=new gs;k.viewport=new rr;let A=new gs;A.viewport=new rr;let te=[k,A],j=new wp,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Cs,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Cs,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Cs,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new yu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let se=new z,ce=new z;function le(e,t,n){se.setFromMatrixPosition(t.matrixWorld),ce.setFromMatrixPosition(n.matrixWorld);let r=se.distanceTo(ce),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ue(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=A.near=k.near=t,j.far=A.far=k.far=n,(ne!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,re=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&3,A.layers.mask=j.layers.mask&5;let i=e.parent,a=j.cameras;ue(j,i);for(let e=0;e<a.length;e++)ue(a[e],i);a.length===2?le(j,k,A):j.projectionMatrix.copy(k.projectionMatrix),de(e,j,i)};function de(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=en*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let fe=null,pe=new vm;pe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new gs,o.layers.enable(n),o.viewport=new rr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}fe&&fe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},dv=new _i,fv=new V;function pv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,dv.copy(o),dv.x*=-1,dv.y*=-1,dv.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(dv.y*=-1,dv.z*=-1),e.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(dv)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ss(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function mv(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var hv=class{constructor(e={}){let{canvas:t=pn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=ht;let w=0,T=0,E=null,D=-1,ee=null,O=new rr,k=new rr,A=null,te=new H(0),j=0,ne=t.width,re=t.height,ie=1,ae=null,oe=null,se=new rr(0,0,ne,re),ce=new rr(0,0,ne,re),le=!1,ue=new Sl,de=!1,fe=!1,pe=new V,me=new z,he=new rr,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return E===null?ie:1}let M=n;function ye(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),M===null){let t=`webgl2`;if((M=ye(t,e))===null)throw ye(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let be,xe,N,Se,P,F,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;function mt(){be=new Th(M),be.init(),dt=new ov(M,be),xe=new eh(M,be,e,dt),N=new iv(M,be),xe.reversedDepthBuffer&&p&&N.buffers.depth.setReversed(!0),Se=new tg(M),P=new h0,F=new av(M,be,N,P,xe,dt,Se),Ce=new nh(S),we=new wh(S),Te=new ym(M),ft=new Tm(M,Te),Ee=new Eh(M,Te,Se,ft),et=new rg(M,Ee,Te,Se),ct=new ng(M,xe,F),at=new th(P),tt=new m0(S,Ce,we,be,xe,ft,at),nt=new pv(S,P),rt=new y0,it=new E0(be),st=new wm(S,Ce,we,N,et,m,s),ot=new nv(S,et,xe),pt=new mv(M,Se,xe,N),lt=new Em(M,be,Se),ut=new eg(M,be,Se),Se.programs=tt.programs,S.capabilities=xe,S.extensions=be,S.properties=P,S.renderLists=rt,S.shadowMap=ot,S.state=N,S.info=Se}mt();let _t=new uv(S,M);this.xr=_t,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&(ie=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){_t.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*ie,re*ie).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),N.viewport(O.copy(se).multiplyScalar(ie).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),N.scissor(k.copy(ce).multiplyScalar(ie).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){N.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,M.clearBufferuiv(M.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,M.clearBufferiv(M.COLOR,0,g))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),st.dispose(),rt.dispose(),it.dispose(),P.dispose(),Ce.dispose(),we.dispose(),et.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,Tt),_t.removeEventListener(`sessionend`,Et),en.stop()};function vt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function yt(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=Se.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),Se.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function bt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial&&tt.releaseShaderCache(e))})(e),P.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=sn(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ve()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)hn(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,n),e.side=0,e.needsUpdate=!0,on(e,t,n),e.side=2):on(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=it.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ct(a,n,e),r.add(a)}else Ct(t,n,e),r.add(t)}}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){P.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new vm;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,_t.setAnimationLoop(e),e===null?en.stop():en.start()},_t.addEventListener(`sessionstart`,Tt),_t.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=it.get(e,x.length),y.init(t),x.push(y),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ue.setFromProjectionMatrix(pe,St,t.reversedDepth),fe=this.localClippingEnabled,de=at.init(this.clippingPlanes,fe),v=rt.get(e,b.length),v.init(),b.push(v),_t.enabled===!0&&_t.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,S.sortObjects)}tn(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(ae,oe),(_e=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&st.addToRenderList(v,e),this.info.render.frame++,de===!0&&at.beginShadows();let n=y.state.shadowsArray;ot.render(n,e,t),de===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)nn(r,i,e,n[t]);_e&&st.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];I(v,e,r,r.viewport)}}else i.length>0&&nn(r,i,e,t),_e&&st.render(e),I(v,e,t);E!==null&&T===0&&(F.updateMultisampleRenderTarget(E),F.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),ft.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(y=x[x.length-1],de===!0&&at.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ue.intersectsSprite(e)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let t=et.update(e),i=e.material;i.visible&&v.push(e,t,i,n,he.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ue.intersectsObject(e))){let t=et.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),he.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,he.z,o)}}else i.visible&&v.push(e,t,i,n,he.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function I(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),de===!0&&at.setGlobalState(S.clippingPlanes,n),r&&N.viewport(O.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`)?_:u,minFilter:l,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yn.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(te),(j=S.getClearAlpha())<1&&S.setClearColor(0xffffff,.5),S.clear(),_e&&st.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),de===!0&&at.setGlobalState(S.clippingPlanes,r),rn(e,n,r),F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,an(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,d),S.setClearColor(te,j),p!==void 0&&(r.viewport=p),S.toneMapping=f}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function on(e,t,n){t.isScene!==!0&&(t=ge);let r=P.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?we:Ce).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return R(e,s),u}else s.uniforms=tt.getUniforms(e),e.onBeforeCompile(s,S),u=tt.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=at.uniform),R(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function L(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function R(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sn(e,t,n,r,i){t.isScene!==!0&&(t=ge),F.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gt,c=(r.isMeshStandardMaterial?we:Ce).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=P.get(r),v=y.state.lights;if(de===!0&&(fe===!0||e!==ee)){let t=e===ee&&r.id===D;at.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==at.numPlanes||_.numIntersection!==at.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=on(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),k=_.uniforms;if(N.useProgram(x.program)&&(T=w=C=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,me.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,T=w=!0)}if(i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,F))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,F),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,F),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,F));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&ct.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(k.envMap.value=c,k.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(M,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&cn(k,T),a&&r.fog===!0&&nt.refreshFogUniforms(k,a),nt.refreshMaterialUniforms(k,r,ie,re,y.state.transmissionRenderTarget[e.id]),u1.upload(M,L(_),k,F)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u1.upload(M,L(_),k,F),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,x),pt.bind(n,x)}}return x}function cn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ln=M.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=P.get(e);if(s.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(M.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)F.setupRenderTarget(e);else if(s.__hasExternalTextures)F.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);F.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&F.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),A=e.scissorTest}else O.copy(se).multiplyScalar(ie).floor(),k.copy(ce).multiplyScalar(ie).floor(),A=le;if(n!==0&&(i=ln),N.bindFramebuffer(M.FRAMEBUFFER,i)&&r&&N.drawBuffers(e,i),N.viewport(O),N.scissor(k),N.setScissorTest(A),a){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=P.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!xe.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!xe.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s),M.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a))}finally{let e=E===null?null:P.get(E).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!xe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!xe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,d),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s),M.readPixels(t,n,r,i,dt.convert(l),dt.convert(u),0);let f=E===null?null:P.get(E).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,f);let p=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await gn(M,p,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,d),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.deleteBuffer(d),M.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;F.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()};let B=M.createFramebuffer(),un=M.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(hn(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(F.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(F.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(F.setTexture2D(t,0),v=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(M.UNPACK_ROW_LENGTH),b=M.getParameter(M.UNPACK_IMAGE_HEIGHT),x=M.getParameter(M.UNPACK_SKIP_PIXELS),S=M.getParameter(M.UNPACK_SKIP_ROWS),C=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,l),M.pixelStorei(M.UNPACK_SKIP_ROWS,u),M.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,o,s,f,p,o,s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,B),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,un);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,o,s,f,p,o,s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(M.UNPACK_ROW_LENGTH,y),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(M.UNPACK_SKIP_PIXELS,x),M.pixelStorei(M.UNPACK_SKIP_ROWS,S),M.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&F.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?F.setTextureCube(e,0):e.isData3DTexture?F.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?F.setTexture2DArray(e,0):F.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,N.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},gv=new _i(0,0,0,`YXZ`),_v=new z,vv={type:`change`},yv={type:`lock`},bv={type:`unlock`},xv=.002,Sv=Math.PI/2,Cv=class extends hm{constructor(e,t=null){super(e,t),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=wv.bind(this),this._onPointerlockChange=Tv.bind(this),this._onPointerlockError=Ev.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(e){super.connect(e),this.domElement.ownerDocument.addEventListener(`mousemove`,this._onMouseMove),this.domElement.ownerDocument.addEventListener(`pointerlockchange`,this._onPointerlockChange),this.domElement.ownerDocument.addEventListener(`pointerlockerror`,this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener(`mousemove`,this._onMouseMove),this.domElement.ownerDocument.removeEventListener(`pointerlockchange`,this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener(`pointerlockerror`,this._onPointerlockError)}dispose(){this.disconnect()}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(e){if(this.enabled===!1)return;let t=this.object;_v.setFromMatrixColumn(t.matrix,0),_v.crossVectors(t.up,_v),t.position.addScaledVector(_v,e)}moveRight(e){if(this.enabled===!1)return;let t=this.object;_v.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector(_v,e)}lock(e=!1){this.domElement.requestPointerLock({unadjustedMovement:e})}unlock(){this.domElement.ownerDocument.exitPointerLock()}};function wv(e){if(this.enabled===!1||this.isLocked===!1)return;let t=this.object;gv.setFromQuaternion(t.quaternion),gv.y-=e.movementX*xv*this.pointerSpeed,gv.x-=e.movementY*xv*this.pointerSpeed,gv.x=Math.max(Sv-this.maxPolarAngle,Math.min(Sv-this.minPolarAngle,gv.x)),t.quaternion.setFromEuler(gv),this.dispatchEvent(vv)}function Tv(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(yv),this.isLocked=!0):(this.dispatchEvent(bv),this.isLocked=!1)}function Ev(){console.error(`THREE.PointerLockControls: Unable to use Pointer Lock API`)}var ey={x:3.85,z:4.65},ty={x0:9,x1:87,z0:-54,z1:50},ny={x:(ty.x0+ty.x1)/2,z:ty.z1,halfWidth:5.7},Y=-9.2,ry={x0:-6.5,x1:1,z0:-29,z1:-21},iy={x:-4.65,z:-25},ay=[{x0:-6,x1:6,z0:-7,z1:7},{x0:1,x1:9,z0:-66,z1:-7},ry,{x0:9,x1:19,z0:-66,z1:-58},{x0:19,x1:39,z0:-70,z1:-54},{x0:39,x1:55,z0:-66,z1:-58},{x0:55,x1:81,z0:-76,z1:-54},ty,{x0:ny.x-ny.halfWidth,x1:ny.x+ny.halfWidth,z0:ny.z,z1:ny.z+4}],oy=(e,t,n)=>t>=e.x0&&t<=e.x1&&n>=e.z0&&n<=e.z1,sy=(e,t)=>e>=ty.x0&&t>=ty.z0;function X(e,t){return sy(e,t)||e>=55?Y:e>39?-4.6-(Math.min(7,e-39)+Math.max(0,e-48))*(2.3/7):e>=19?-4.6:e>9?-2.3-(e-9)*.23:Math.max(-2.3,Math.min(0,(t+53)*.2875))}function cy(e){return sy(e.x,e.z)?8:e.x>=55?e.z<-66?e.x<68?5:6:7:e.x>=39?4:e.x>=19?3:e.z<-53||e.x>9?2:+(e.z<-7)}function ly(e){return e.x<ry.x1&&oy(ry,e.x,e.z)}function uy(e){return ly(e)&&Math.hypot(e.x-iy.x,e.z-iy.z)<=1.55}function dy(e,t){return t&&e.z>ny.z&&Math.abs(e.x-ny.x)<ny.halfWidth}var fy=(e,t,n,r)=>t>e.x0-r&&t<e.x1+r&&n>e.z0-r&&n<e.z1+r,py=class{solids=[];gateOpen=!1;gateSolid={x0:ny.x-ny.halfWidth,x1:ny.x+ny.halfWidth,z0:ny.z-.15,z1:ny.z+.15,bottom:Y,top:-5.699999999999999};buckets=new Map;marks=[];queryId=0;block(e,t,n,r,i=5,a=X(e,t)){let o={x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2,bottom:a,top:a+i},s=this.solids.length;this.solids.push(o),this.marks.push(0);for(let e=Math.floor((o.x0-1)/4);e<=Math.floor((o.x1+1)/4);e++)for(let t=Math.floor((o.z0-1)/4);t<=Math.floor((o.z1+1)/4);t++){let n=e+t*128;this.buckets.has(n)||this.buckets.set(n,[]),this.buckets.get(n).push(s)}}open(e,t,n){if(!ay.some(n=>oy(n,e,t))||!this.gateOpen&&fy(this.gateSolid,e,t,n))return!1;let r=this.buckets.get(Math.floor(e/4)+Math.floor(t/4)*128);if(r){for(let i of r)if(fy(this.solids[i],e,t,n))return!1}return!0}forEachSolidInBounds(e,t,n,r,i){let a=++this.queryId||(this.queryId=1),o=Math.floor(e/4)-1,s=Math.floor(t/4)+1,c=Math.floor(n/4)-1,l=Math.floor(r/4)+1;for(let u=o;u<=s;u++)for(let o=c;o<=l;o++){let s=this.buckets.get(u+o*128);if(s)for(let o of s){if(this.marks[o]===a)continue;let s=this.solids[o];s.x1<=e||s.x0>=t||s.z1<=n||s.z0>=r||(this.marks[o]=a,i(s))}}}move(e,t,n,r){let i=Math.ceil(Math.max(Math.abs(t),Math.abs(n))/(.16+2*r));for(let a=0;a<i;a++)t&&this.open(e.x+t/i,e.z,r)&&(e.x+=t/i),n&&this.open(e.x,e.z+n/i,r)&&(e.z+=n/i)}},my=196,hy=my*274,gy=(e,t)=>Math.round((e+8)*2)+Math.round((t+79)*2)*my,_y=e=>e%my/2-8,vy=e=>Math.floor(e/my)/2-79,yy=[1,-1,my,-196],by=.34,xy=class{map;free=new Uint8Array(hy);dist=new Uint16Array(hy);queue=new Int32Array(hy);target=-1;gateOpen;gateCells=[];constructor(e){this.map=e,this.gateOpen=e.gateOpen;for(let t=0;t<hy;t++){let n=_y(t),r=vy(t);this.free[t]=+e.open(n,r,by),fy(e.gateSolid,n,r,by)&&this.gateCells.push(t)}}update(e){if(this.gateOpen!==this.map.gateOpen){this.gateOpen=this.map.gateOpen;for(let e of this.gateCells)this.free[e]=+this.map.open(_y(e),vy(e),by);this.target=-1}let t=gy(e.x,e.z);if(this.free[t]||(t+=yy.find(e=>this.free[t+e])??0),t===this.target)return;this.target=t,this.dist.fill(65535),this.dist[t]=0,this.queue[0]=t;let n=1;for(let e=0;e<n;e++){let t=this.queue[e];for(let e of yy){let r=t+e;this.free[r]&&this.dist[r]===65535&&(this.dist[r]=this.dist[t]+1,this.queue[n++]=r)}}}visible(e,t,n=.27){let r=t.x-e.x,i=t.z-e.z,a=Math.min(e.x,t.x)-n,o=Math.max(e.x,t.x)+n,s=Math.min(e.z,t.z)-n,c=Math.max(e.z,t.z)+n,l=t=>{if(t.x1<=a||t.x0>=o||t.z1<=s||t.z0>=c)return!1;if(!r||!i)return!0;let l=(t.x0-n-e.x)/r,u=(t.x1+n-e.x)/r,d=(t.z0-n-e.z)/i,f=(t.z1+n-e.z)/i;return Math.max(0,Math.min(l,u),Math.min(d,f))<Math.min(1,Math.max(l,u),Math.max(d,f))};if(!this.map.gateOpen&&l(this.map.gateSolid))return!1;let u=!0;return this.map.forEachSolidInBounds(a,o,s,c,e=>{u&&l(e)&&(u=!1)}),u}next(e,t){if(this.visible(e,t))return t;let n=gy(e.x,e.z),r=this.free[n]?{x:_y(n),z:vy(n)}:e;for(let i=0;i<12;i++){let i=n,a=1/0;for(let e of yy){let r=n+e;if(this.dist[r]>=this.dist[n])continue;let o=this.dist[r]+.001*Math.hypot(t.x-_y(r),t.z-vy(r));o<a&&(i=r,a=o)}if(n===i)break;n=i;let o={x:_y(n),z:vy(n)};if(!this.visible(e,o))break;r=o}return r}};function Sy(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new vu(r);return i.colorSpace=ht,i.anisotropy=4,i}function Cy(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function wy(e){return Sy(128,128,t=>{let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,e),n.addColorStop(.35,e+`65`),n.addColorStop(1,e+`00`),t.fillStyle=n,t.fillRect(0,0,128,128)})}function Ty(){return Sy(1280,540,e=>{let t=Cy(53);e.fillStyle=`#123449`,e.fillRect(0,0,1280,540);for(let n=0;n<500;n++){e.strokeStyle=`rgba(153,222,246,${t()*.038})`,e.lineWidth=t()*35;let n=t()*1280,r=t()*540;e.beginPath(),e.moveTo(n,r),e.lineTo(n+t()*129,r-t()*27),e.stroke()}e.fillStyle=`#9ec1d6`,e.font=`39px KaiTi, serif`,e.fillText(`值日生`,1100,67),e.fillText(`林  小`,1120,144),e.fillText(`川  雨`,1120,204),e.fillRect(1062,12,2,505),e.fillRect(1076,81,184,2),e.fillStyle=`#75a1b9`,e.font=`italic 42px Georgia`,e.fillText(`y = A sin (ωt + φ)`,110,133),e.fillText(`T = 2π / ω`,146,222),e.strokeStyle=`#7097a8`,e.lineWidth=3,e.beginPath(),e.moveTo(662,67),e.lineTo(662,375),e.moveTo(573,239),e.lineTo(967,239);for(let t=0;t<315;t++)e.lineTo(967-t,239-85*Math.sin((305-t)/45));e.stroke(),e.font=`47px KaiTi, serif`,e.fillText(`放学后请关好门窗`,446,467)})}function Ey(){return Sy(512,384,e=>{e.fillStyle=`#b1cde1`,e.fillRect(0,0,512,384),e.fillStyle=`#305176`,e.fillRect(0,0,512,60),e.fillStyle=`#dfedff`,e.font=`bold 35px sans-serif`,e.fillText(`校 园 公 告 栏`,139,42);for(let t=0;t<4;t++){let n=14+t*124;e.fillStyle=[`#ecf5ff`,`#b4c8de`,`#edf5ff`,`#e5d5ca`][t],e.fillRect(n,84,105,240),e.fillStyle=`#6381a5`,e.fillRect(n+6,94,92,16);for(let t=0;t<16;t++)e.fillRect(n+9,126+11*t,66+t%5*5,3)}})}function e2(){return Sy(256,256,e=>{e.translate(128,128),e.fillStyle=`#0e223a`,e.beginPath(),e.arc(0,0,127,0,7),e.fill(),e.fillStyle=`#c3dbef`,e.beginPath(),e.arc(0,0,112,0,7),e.fill(),e.fillStyle=`#102527`;for(let t=0;t<12;t++)e.fillRect(-3,-103,6,17),e.rotate(Math.PI/6);e.rotate(5.67*Math.PI/6),e.fillRect(-5,-68,10,74),e.rotate(2.33*Math.PI/6),e.fillRect(-4,-92,8,100)})}function t2(e,t,n){return Sy(768,208,r=>{r.fillStyle=n?`#116565`:`#122e50`,r.fillRect(0,0,768,208),r.lineWidth=6,r.strokeStyle=`#b1ecff`,r.strokeRect(5,5,758,198),r.fillStyle=`#e7fbff`,r.textAlign=`center`,r.font=`bold 90px Microsoft YaHei, sans-serif`,r.fillText(e,384,111),r.font=`bold 33px Arial`,r.fillText(t,384,170)})}function n2(e,t){return new ds({uniforms:{exterior:{value:e},blast:{value:t}},vertexShader:`
      varying vec3 pos, norm, tint;
      void main() {
        vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.);
        pos = p.xyz;
        norm = normalize(mat3(modelMatrix * instanceMatrix) * normal);
        tint = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      uniform bool exterior;
      uniform vec4 blast;
      varying vec3 pos, norm, tint;
      float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      float seam(vec2 p) {
        vec2 edge = abs(fract(p+.5)-.5);
        vec2 line = smoothstep(vec2(.0),vec2(.012)+fwidth(p),edge);
        return line.x*line.y;
      }
      void main() {
        vec3 n = normalize(norm), p = pos;
        float d = distance(cameraPosition, p), top = max(n.y,0.);
        vec3 col;
        if (!exterior) {
          float floorY = p.x >= 55. ? -9.2 : p.x > 39. ? -4.6-(p.x-39.)*.2875 : p.x >= 19. ? -4.6 : 0.;
          float h = clamp(p.y-floorY,0.,4.5);
          bool west = p.x < 9.3 && p.z > -53.;
          float gap = west ? (p.z >= -7. ? 6. : 9.)-p.x : -54.-p.z;
          float side = exp(-max(gap,0.)*.32);
          float nearLamp = west ? cos((p.z+11.)*.8976) : cos((p.x-22.)*.8976);
          float base = .56 + .18*top + .043*h + .055*nearLamp + .1*max(n.x,0.);
          col = tint * vec3(.76,.87,1.02)*base;
          col += vec3(.052,.095,.135)*side*(.55+top+max(n.x,0.));
          if (p.x>55. && p.z < -66.) col += vec3(.146,.081,.024)*(p.x<68. ? .56 : 1.);
          if (top>.99 && h<.04) {
            vec2 tile = p.xz * (p.z > -7. ? vec2(.55,2.3) : vec2(1.13));
            if (p.z > -7.) tile.x += floor(tile.y)*.316;
            col *= (.91+.1*hash(floor(tile))) * (.76+.24*seam(tile));
            col += vec3(.05,.09,.14)*side*pow(1.-abs(normalize(cameraPosition-p).y),2.);
          }
          if (n.y < -.9) col *= .76;
        } else {
          float sky = .57+.27*n.y+.08*n.x-.045*n.z;
          col = tint*vec3(.78,.89,1.06)*sky;
          col *= .75+.25*smoothstep(-9.2,-6.5,p.y);
          if (abs(n.y)<.1) {
            float run = hash(floor(vec2((p.x+p.z)*15.,p.y*.31)));
            col *= .965+.043*run;
          }
        }
        bool lit = tint.r > 1.;
        if(lit) col = tint - vec3(1.,0.,0.);
        if (blast.w > 0.) {
          vec3 delta = blast.xyz - p;
          float r = length(delta), power = blast.w * blast.w;
          float face = max(0., dot(n, delta) / max(.01, r));
          float flash = power * power * (1. - smoothstep(0., 16., r));
          float edge = 1. - smoothstep(.0, .26, abs(r - 12. * (1. - power)));
          col += (vec3(1.,1.2,.46) * flash + vec3(.28,1.,.53) * edge * power) * (.38 + face);
        }
        float fog = 1.-exp(-pow(d*(lit ? .007 : .0105),1.65));
        col = mix(col,vec3(.295,.36,.442),fog);
        col += (hash(gl_FragCoord.xy)-.5)*.014;
        gl_FragColor = vec4(col,1.);
      }`})}var r2=new rs,i2=new bd,a2=wy(`#a9eaff`),o2=new U({map:wy(`#000414`),transparent:!0,opacity:.83,depthWrite:!1}),s2=class{scene;blast=new rr(0,0,0,0);inside=n2(!1,this.blast);outside=n2(!0,this.blast);boxes=[];anchor=new sa;constructor(e){this.scene=e}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=!1){let d=this.anchor;d.position.set(e,t,n),d.scale.set(r,i,a),d.rotation.set(c,s,l,`YXZ`),d.updateMatrix();let f=new H(o).convertLinearToSRGB();u&&(f.r+=1),this.boxes.push([d.matrix.clone(),f])}flush(e=!1){let t=new ml(r2,e?this.outside:this.inside,this.boxes.length);return this.boxes.forEach(([e,n],r)=>{t.setMatrixAt(r,e),t.setColorAt(r,n)}),this.scene.add(t),this.boxes=[],t}decal(e,t,n,r,i,a,o=0,s=!0){let c=new G(i2,new U({map:e,transparent:!0,fog:s,depthWrite:!1}));return c.position.set(t,n,r),c.rotation.y=o,c.scale.set(i,a,1),this.scene.add(c),c}light(e,t,n,r,i,a){let o=new gc(new nc({map:a2,blending:2,opacity:a,depthWrite:!1,fog:!1}));o.scale.set(r,i,1),o.position.set(e,t,n),this.scene.add(o)}shadow(e,t,n,r,i){let a=new G(i2,o2);return a.scale.set(r,i,1),a.position.set(e,t+.012,n),a.rotation.x=-Math.PI/2,this.scene.add(a),a}},c2=-4.6,l2=-9.2,Z=3229014,u2=0xaac4cf,d2=0xc1d4d8,f2=5278609,p2=6900030,m2=0xae7950,h2=0xd4a264,g2=0xe1e1cf;function _2(e,t,n,r,i,a,o,s,c=1){t.block(n,i,a,o,s,r),e.shadow(n,r,i,a+1.1,o+1);let l=c<0?Math.PI:0;return(t,a,o,s,u,d,f,p=0,m=0,h=0,g=!1)=>{e.box(n+c*t,r+a,i+c*o,s,u,d,f,l+p,m,h,g)}}function v2(e,t,n,r,i,a){e(t,n+a*.4,r,.15,a*.8,.15,i),e(t,n+a*.43,r,.153,a*.32,.153,g2),e(t,n+a*.9,r,.092,a*.2,.092,Z)}function y2(e,t,n,r,i,a){let o=_2(e,t,n,r,i,2.12,.76,2.72),s=a?d2:6652310;o(0,.44,0,2.08,.88,.7,Z),o(0,1.78,-.31,2.07,1.8,.08,2442841),o(0,2.67,0,2.12,.1,.76,s);for(let e of[-1,1]){o(e*1.007,1.74,0,.07,1.82,.71,s),o(e*.51,.48,.354,.996,.76,.046,s),o(e*.2,.72,.397,.23,.035,.044,Z),o(e*.038,1.78,.35,.058,1.78,.06,s),o(e*.113,1.6,.399,.035,.29,.052,u2);for(let t of[0,.1])o(e*.54+t,2.3,.353,t?.023:.048,.57,.012,9483721,0,0,-.48)}for(let e=0;e<3;e++){let t=.92+e*.57,n=e===1?-1:1;o(0,t-.035,0,2.03,.07,.68,s);for(let r=0;r<3;r++)v2(o,n*(.27+r*.255),t,.075,[0x996346,f2,6655406][(e+r)%3],r===1?.31:.41);for(let r=0;r<2;r++){let i=-n*(.31+r*.39),s=r?.26:.37;o(i,t+s/2,.05,.34,s,.38,a?g2:Z),o(i,t+s*.63,.244,.32,.061,.013,a?e===1?0xc06561:f2:u2)}}}function b2(e){for(let t of[-1,1])e(t*1.33,.91,0,1.88,.1,1.46,2438980),e(0,.91,t*.5,.78,.1,.46,2438980),e(t*.39,.877,0,.046,.19,.58,u2),e(0,.877,t*.27,.74,.19,.046,u2),e(t*.14,1.015,-.405,.047,.11,.047,u2),e(t*.17,1.08,-.405,.134,.038,.054,t<0?0xbd6561:4424367);e(0,.789,0,.74,.026,.5,5404033),e(0,.809,0,.1,.014,.1,Z),e(0,1.166,-.405,.056,.412,.056,u2),e(0,1.01,-.405,.33,.061,.084,u2);for(let t=0;t<6;t++){let n=(t+.5)*Math.PI/6;e(0,1.372+.16*Math.sin(n),-.245-.16*Math.cos(n),.054,.098,.054,u2,0,n)}e(0,1.326,-.085,.067,.105,.067,Z)}function x2(e,t,n){for(let r of[.978,1.144])e(t,r,n,.76,.036,.2,0xc79b6e);for(let r of[-1,1])e(t+r*.35,1.08,n,.04,.2,.18,p2);[7194063,0xe8ad63,7777157,0x9d8ec2,0xc76b5e].forEach((r,i)=>{let a=t+(i-2)*.127;e(a,1.157,n,.061,.32,.061,0xafd0db),e(a,1.059,n,.064,.122,.064,r),e(a,1.323,n,.084,.022,.084,d2)})}function S2(e){e(1.4,1,0,.43,.08,.54,d2),e(1.4,1.27,-.18,.128,.5,.11,u2,0,-.19),e(1.4,1.49,-.069,.13,.1,.368,d2),e(1.4,1.594,.135,.1,.267,.105,Z,0,.57),e(1.4,1.717,.214,.127,.052,.132,1648182,0,.57),e(1.4,1.378,.064,.075,.14,.075,Z),e(1.4,1.201,.034,.405,.048,.32,Z),e(1.4,1.233,.06,.18,.016,.075,0x9cd8e4,.18),e(1.4,1.359,-.19,.269,.092,.092,Z)}function C2(e,t,n,r){e(t,n+.286,r,.87,.572,.46,d2),e(t-.09,n+.31,r+.236,.608,.413,.022,1125692);for(let i=0;i<16;i++){let a=i*Math.PI/4,o=.094*(Math.sin(a+Math.PI/4)-Math.sin(a));e(t-.353+i*.035,n+.31+.094*Math.sin(a)+o/2,r+.25,Math.hypot(.035,o)+.004,.013,.008,7136965,0,0,Math.atan2(o,.035),!0)}for(let i of[.18,.35,.46])e(t+.318,n+i,r+.256,.083,.074,.06,i===.18?0xb96751:Z)}function w2(e,t,n,r){let i=_2(e,t,n,c2,r,.53,.53,.57);i(0,.532,0,.51,.076,.51,9664100);for(let e of[-1,1]){i(0,.2,e*.2,.424,.033,.035,Z);for(let t of[-1,1])i(e*.2,.25,t*.2,.038,.5,.038,u2)}}function T2(e,t){for(let n of[21.99,24.17,33.83,36.01])y2(e,t,n,c2,-69.35,!1);e.box(29,-2.3499999999999996,-69.74,6.64,2.42,.105,Z),e.box(29,-3.5599999999999996,-69.61,6.68,.065,.26,u2),e.box(30.8,-3.4789999999999996,-69.58,.31,.097,.146,p2),typeof document<`u`&&(e.decal(Ty(),29,-2.3499999999999996,-69.68,6.47,2.28),e.decal(e2(),29,-.6799999999999997,-69.76,.65,.65));for(let n of[1,-1]){let r=-62-n*4.25;for(let[i,a]of[22.7,29,35.3].entries()){let o=_2(e,t,a,c2,r,4.54,1.46,.96,n);o(0,.39,0,1.12,.78,1.28,Z);for(let s of[-1,1])o(s*.275,.437,.65,.527,.67,.045,f2),o(s*.099,.59,.689,.035,.19,.04,u2),o(s*2.165,.43,0,.082,.86,1.32,6652564),o(s*1.36,.708,-.14,1.61,.047,1,6783896),o(0,.819,s*.61,4.38,.082,.12,5535104),w2(e,t,a+s*1.36,r+n*(s===i-1?1.22:1.02));b2(o),x2(o,-1.36,i===1?.13:-.17),v2(o,-.704,.96,-.28,i===1?f2:0x995a35,.335),o(-1.84,.972,.269,.36,.024,.45,g2,.19),i===1==n>0?C2(o,1.39,.96,-.187):S2(o)}}}function E2(e,t,n){let r=_2(e,t,57.04,l2,n,2.78,1.39,.94);r(0,.455,0,2.64,.105,1.33,Z),r(0,.607,0,2.57,.2,1.29,d2),r(-.936,.788,0,.57,.163,1.026,0xe0edeb,0,0,-.084),r(-.936,.872,0,.44,.061,.915,0xd1e3e6,0,0,-.084),r(.314,.737,0,1.772,.06,1.31,0xa4c8c6);for(let e=0;e<3;e++)r(.814-e*.026,.816+e*.087,0,.773,.092,1.19,e===1?4290696:f2);for(let e of[-1,1]){r(.759,1.04,e*.426,.74,.011,.054,d2);let t=e<0?1.14:.929;r(e*1.344,t,0,.079,.076,1.381,u2),r(e*1.344,t-.174,0,.068,.207,1.23,8563375);for(let n of[-1,1])r(e*1.344,t/2+.059,n*.638,.067,t-.118,.066,u2),r(e*1.344,.087,n*.638,.11,.174,.095,Z)}let i=_2(e,t,55.95,l2,n-1.217,.82,.76,.85);i(0,.415,0,.776,.83,.71,f2),i(0,.833,0,.82,.034,.76,d2);for(let e of[.27,.641])i(.394,e,0,.034,.34,.665,u2),i(.422,e+.063,0,.047,.041,.232,Z);v2(i,.06,.85,.063,0x99705c,.25)}function e4(e,t){let n=_2(e,t,57.41,l2,-70.59,3.38,.48,2.36);n(0,2.33,0,3.38,.06,.057,u2);for(let e of[-1,1])n(e*1.64,1.168,0,.057,2.33,.058,u2),n(e*1.64,.047,0,.088,.094,.48,Z);for(let e=0;e<17;e++){let t=-1.523+e*.149,r=e%2?.53:-.53;n(t,1.268,0,.183,1.964,.035,e%2?7906989:0x9cc3c5,r),n(t,.47,0,.185,.082,.04,5671318,r),n(t,2.278,0,.034,.127,.035,Z)}}function t4(e,t,n,r,i){let a=i?p2:Z,o=i?9528653:f2,s=_2(e,t,n,l2,r,3.42,1.21,.9);s(0,.85,0,3.42,.1,1.21,i?m2:d2),s(0,.472,.456,3.18,.652,.093,a),s(0,.487,.513,2.92,.462,.036,o);for(let e of[-1,1]){s(e*1.247,.4,0,.68,.8,1.046,a);for(let t of[.2,.445,.69])s(e*1.247,t,-.535,.633,.224,.042,o),s(e*1.247,t,-.57,.228,.038,.059,i?h2:u2)}let c=_2(e,t,n+.16,l2,r-1.021,.72,.74,1.19);c(0,.503,0,.72,.115,.685,a),c(0,.99,-.314,.71,.393,.104,o,0,-.07);for(let e of[-1,1])c(e*.268,.532,-.29,.054,1.064,.055,Z),c(e*.268,.243,.263,.053,.486,.053,Z);return s}function n4(e,t){for(let n of[-68.42,-72.56])E2(e,t,n);e4(e,t);for(let n of[60.394,62.606])y2(e,t,n,l2,-75.35,!0);let n=t4(e,t,65.61,-72.83,!1);C2(n,.936,.9,-.09),n(-.393,.922,.075,.566,.044,.731,Z,-.15),n(-.393,.954,.075,.486,.02,.659,g2,-.15);for(let e of[-1.363,-1.09])v2(n,e,.9,-.14,f2,.317);let r=_2(e,t,65.29,l2,-68.73,1.42,.79,1.03);for(let e of[.22,.916])r(0,e,0,1.42,.072,.79,u2);for(let e of[-1,1]){r(e*.654,1,0,.055,.06,.75,Z);for(let t of[-1,1])r(e*.654,.54,t*.332,.048,.956,.048,Z),r(e*.654,.07,t*.332,.11,.14,.072,Z);r(.03,.318,e*.178,1.04,.123,.3,d2)}r(-.159,1.173,0,.769,.442,.476,g2),r(-.159,1.39,0,.79,.058,.493,f2),r(-.159,1.177,.242,.273,.087,.013,0xb64c52),r(-.159,1.177,.243,.087,.273,.014,0xb64c52),v2(r,.43,.952,.08,8367553,.305)}function r4(e){e(0,.911,0,1.78,.022,.956,3363918),e(0,.939,0,1.038,.034,.753,p2);for(let t of[-1,1]){e(t*.25,.982,0,.471,.052,.701,0xf6dfb1),e(t*.25,1.014,.252,.413,.012,.04,0xb88767);for(let n=0;n<7;n++)e(t*.25,1.012,.18-n*.069,.412,.008,.009,8953245),n+t<5&&e(t*.181,1.015,.209-n*.069,.12+n%3*.023,.009,.014,Z,n*.02);e(t*.345,1.013,-.041,.009,.009,.513,0xb28170)}e(0,.966,-.25,.026,.019,.502,0xac4436),e(.68,.94,-.058,.035,.036,.417,Z,.37)}function i4(e,t,n,r){t(-1.219,.934,.14,.403,.068,.33,Z),t(-1.219,.981,.14,.292,.035,.24,h2),t(-1.294,1.209,.14,.05,.467,.05,h2,0,0,.33),t(-1.368,1.423,.14,.105,.106,.086,p2),t(-1.135,1.574,.14,.571,.047,.044,h2,0,0,.58),t(-.893,1.691,.14,.256,.122,.218,9593147),t(-.893,1.597,.14,.485,.106,.398,h2),t(-.893,1.527,.14,.611,.044,.467,0xffc36b,0,0,0,!0),t(-.893,1.469,.14,.302,.081,.217,0xffe3a3,0,0,0,!0),e.light(n-.893,-7.735999999999999,r+.14,1.65,1.18,.27)}function a4(e){let t=-7.007;e.box(74.5,t,-75.726,3.94,1.95,.135,p2),e.box(74.5,t,-75.649,3.768,1.773,.041,0xa57755);for(let t=0;t<3;t++){let n=-6.287999999999999-t*.553;e.box(74.5,n,-75.61,3.7,.081,.059,p2);for(let r=0;r<8;r++){let i=72.932+r*.448;e.box(i,n,-75.572,.207,.057,.019,g2),e.box(i,n-.119,-75.559,.045,.045,.174,Z),(r*3+t)%5!=0&&(e.box(i,n-.188,-75.519,.11,.122,.029,(r+t)%3?4022374:0xb9483b),e.box(i,n-.312,-75.511,.032,.158,.032,h2),e.box(i+.03,n-.371,-75.511,.074,.052,.035,h2))}}}function o4(e,t){a4(e);let n=t4(e,t,74.5,-74.19,!0);r4(n),i4(e,n,74.5,-74.19);for(let e=0;e<4;e++)n(1.229,.939+e*.078,.13,.514,.077,.64,e%2?8080185:0xc19d72,e*.087);n(1.044,1.044,-.362,.21,.288,.21,d2),n(1.044,1.19,-.362,.166,.01,.166,p2);let r=_2(e,t,70.294,l2,-75.272,2.637,.843,2.51);r(0,1.255,0,2.637,2.51,.8,Z);for(let e of[-.861,0,.861]){r(e,1.276,.403,.827,2.337,.042,6913929),r(e-.264,1.177,.446,.066,.246,.072,Z),r(e,1.81,.43,.23,.093,.019,g2);for(let t of[.318,.41,2.014,2.106,2.198])r(e,t,.431,.465,.037,.019,Z)}let i=_2(e,t,79.684,l2,-70.31,1.303,3.68,1.19);i(0,.235,0,1.272,.414,3.613,p2);for(let e of[-1,1])i(0,.604,e*1.71,1.28,.48,.26,5850439);for(let e of[-1.044,0,1.044])i(-.143,.537,e,1,.209,1.012,5792363),i(.467,.802,e,.274,.766,1.012,4609635,0,0,-.104)}function s4(e,t){let n=_2(e,t,-5.92,0,-27.55,.92,2.4,1.2);n(-.38,1.9,0,.08,1.22,2.38,Z),n(-.33,1.9,0,.03,1.12,2.28,8958917);for(let e of[-.6,.6]){n(-.3,2.04,e,.01,.73,.058,u2,0,.47),n(0,.4,e,.14,.8,.14,u2),n(0,.74,e,.82,.12,.98,8429484),n(0,.805,e,.09,.012,.09,Z);for(let t of[-1,1])n(t*.38,.833,e,.16,.17,1.2,d2),n(0,.833,e+t*.468,.6,.17,.264,d2);n(-.35,1.04,e,.063,.25,.063,u2),n(-.23,1.16,e,.3,.065,.065,u2),n(-.1,1.12,e,.06,.085,.06,Z)}for(let n=0;n<=3;n++){let r=-5.82+n*1.84;if(t.block(r,-22.15,.12,2.1,2.3),e.box(r,1.22,-22.15,.1,2.12,2.08,f2),e.box(r,1.15,-23.15,.12,2.3,.12,Z),n===3)break;if(e.box(r+.92,2.27,-23.15,1.84,.076,.12,u2),n===1){let n=_2(e,t,r+.92,0,-21.7,.63,1.1,.96);n(0,.7,.42,.63,.52,.24,d2),n(0,.2,-.08,.41,.4,.58,d2),n(0,.431,-.12,.57,.105,.83,d2),n(0,.488,-.12,.36,.015,.59,6521489)}else t.block(r+.92,-23.15,1.84,.1,2.2),e.box(r+.92,1.19,-23.15,1.71,2.02,.09,6723743),e.box(r+.3,1.27,-23.21,.14,.18,.04,Z),e.box(r+.35,1.24,-23.25,.23,.05,.05,u2)}let r=_2(e,t,iy.x,0,iy.z,.9,.9,1.04);r(0,.38,0,.79,.76,.79,1650239);for(let e of[-1,1])r(e*.39,.5,0,.05,.99,.83,f2),r(0,.5,e*.39,.73,.99,.05,f2),r(e*.409,1,0,.082,.08,.9,Z),r(0,1,e*.409,.736,.08,.082,Z);r(.417,.54,0,.012,.38,.41,d2),r(.426,.55,0,.01,.2,.18,Z),r(.426,.675,0,.01,.025,.235,Z);for(let e=0;e<9;e++){let t=(e%3-1)*.225,n=(Math.floor(e/3)-1)*.225;r(t,.853,n,.194,.153,.194,e%3?g2:u2,e*.71,e*.37,-.35),r(t+.01,.905,n,.16,.086,.167,d2,e*.38,-.31,.24)}}function c4(e){let t=0xffb329;for(let n=0;n<12;n++){let r=n*Math.PI/6;e.box(-.14+.079*Math.cos(r),.079*Math.sin(r),0,.036,.052,.035,t,0,0,r,!0)}e.box(.079,0,0,.31,.047,.033,t,0,0,0,!0),e.box(.079,.01,.018,.31,.011,.005,0xffef9e,0,0,0,!0);for(let n of[.13,.21])e.box(n,-.046,0,.039,.058,.033,t,0,0,0,!0);let n=e.flush();n.name=`gate-key`,n.position.set(iy.x,.993,iy.z),n.rotation.set(-1.35,1.73,-.21,`YXZ`);let r=new gc(new nc({map:wy(`#ffc14b`),blending:2,depthWrite:!1}));return r.position.set(-.18,.06,.033),r.scale.setScalar(.48),n.add(r),{model:n,glint:r}}function l4(e,t){s4(e,t),T2(e,t),n4(e,t),o4(e,t)}var u4=3361632,d4=7703452,f4=0xb5b6b0,p4=9002838,m4=0xd4ebff;function h4(e,t){let n=Cy(t?44:61),r=t?-54:9,i=t?36:87,a=i-r,o=(r+i)/2;function s(n,r,i,a,o,s,c,l=!1){t?e.box(9+i,Y+r,n,s,o,a,c,0,0,0,l):e.box(n,Y+r,-54+i,a,o,s,c,0,0,0,l)}let c=t?16:22;s(o,13.86,-c/2,a+.35,.32,c+1,d4),s(o,14.23,-.13,a,.66,.32,f4),s(o,14.61,-.13,a+.24,.12,.52,u4),s(o,6.9,-c-.3,a,13.8,.32,f4),s(i,6.9,-c/2,.36,13.8,c,p4);for(let e of[r+11,i-13]){s(e,14.9,-8,6,2.1,5,f4),s(e,16,-8,6.5,.2,5.5,u4);for(let t=0;t<5;t++)s(e,14.65+t*.19,-5.43,3.8,.09,.2,u4)}for(let e=0;e<3;e++){let c=4.6*e;!t&&e===0?(s(36.5,.09,.04,55,.18,.73,f4),s(79.5,.09,.04,15,.18,.73,f4)):s(o,c+.09,.04,a,.18,.73,f4),s(o,c+4.42,.15,a,.21,.79,u4);let l=t?e===2?[[7,i]]:[[r,i]]:e===0?[[9,55],[81,i]]:e===1?[[9,19],[39,i]]:[[9,i]];for(let[e,t]of l){let r=Math.round((t-e)/5.4),i=(t-e)/r;s((e+t)/2,c+2.3,-.28,t-e,4.56,.44,f4),s((e+t)/2,c+.7,.02,t-e,1.08,.15,p4);for(let t=0;t<r;t++){let r=e+(t+.5)*i,a=i-.82;s(r,c+2.51,.05,a,2.53,.2,u4),s(r,c+1.2,.15,a+.24,.12,.58,d4),s(r,c+3.89,.16,a+.36,.18,.75,f4);let o=n()>.82,l=!o&&n()>.68,u=o?0xd6b183:l?9547466:n()>.5?3493733:2439505;for(let e=-1;e<=1;e++){let t=r+e*a/3;s(t,c+2.2,.16,a/3-.095,1.73,.034,u,o||l),s(t,c+3.42,.16,a/3-.095,.55,.034,o?0xead4a9:4876158,o),n()>.62&&s(t-a/10,c+2.2,.19,a/9,1.74,.035,4479093)}s(r-i/2+.11,c+2.27,.14,.31,4.15,.54,f4)}}}for(let e=r+1;e<i;e+=18)if(!(!t&&Math.abs(e-68)<5)){s(e,6.85,.54,.18,13.7,.18,d4);for(let t=1;t<14;t+=2.3)s(e,t,.48,.26,.09,.38,u4);s(e,.24,.66,.19,.23,.47,u4)}}function g4(e,t){h4(e,!0),h4(e,!1),e.box(1,Y+13.86,-62.1,16,.32,16.2,d4),e.box(-7.25,Y+6.9,-62,.35,13.8,16,f4),e.box(9,Y+6.9,-73,.35,13.8,6,f4),e.box(1,Y+6.9,-70.25,16,13.8,.35,f4),e.box(7.5,2,7,3,4.5,.26,f4),e.box(7.5,-.09,0,3,.18,14,d4),e.box(9,2.19,-53.5,.25,4.45,1,f4),t.block(9,-2,.38,104,13.8,Y),t.block(32,-54,46,.35,13.8,Y),t.block(84,-54,6,.35,13.8,Y),e.box(9,Y+1.25,43,.38,2.5,14,d4),e.box(68,Y+4.39,-51.3,14.6,.34,5.75,u4),e.box(68,Y+4.59,-51.3,14.9,.1,5.93,d4),e.box(68,Y+4.31,-48.39,14.1,.09,.1,m4,0,0,0,!0);for(let n of[62,74])t.block(n,-49.3,.68,.68,4.4),e.box(n,Y+2.13,-49.3,.67,4.26,.67,f4),e.box(n,Y+.36,-49.3,.74,.72,.74,u4);for(let t of[64,68,72])e.box(t,Y+4.18,-51.4,2.35,.08,.23,m4,0,0,0,!0),e.light(t,Y+4,-51.4,4,2,.42);e.decal(t2(`教 学 楼`,`ACADEMIC BUILDING`,!1),68,Y+3.96,-53.81,3.63,.96),e.flush(!0)}function _4(e,t){let{x:n,z:r}=ny,i=t2(`白 云 山 中 学`,`BAIYUNSHAN HIGH SCHOOL`,!1);for(let a of[-1,1]){let o=n+a*6.6;t.block(o,r,1.8,2.3,9),t.block(n+a*23.25,r,31.5,.4,2.55),e.box(o,Y+4.48,r,1.8,8.96,2.3,f4),e.box(o,Y+.61,r,2,1.22,2.5,u4),e.box(o,Y+4.15,r-1.17,1.05,5.8,.1,p4),e.box(o,Y+4.15,r-1.25,.17,5.55,.07,0xffe6b1,0,0,0,!0),e.light(o,Y+4,r-1.44,3,11,.61),e.box(n+a*23.25,Y+1.27,r,31.5,2.54,.4,f4),e.box(n+a*23.25,Y+2.58,r,31.5,.17,.68,u4),e.decal(i,n,Y+8.51,r+a*1.34,11.1,2.94,a<0?Math.PI:0)}e.box(n,Y+8.51,r,18.2,3.08,2.6,u4),e.box(n,Y+10.13,r,19,.24,3.2,d4),e.box(n,Y+6.91,r,15.6,.11,2.65,0xffebbe,0,0,0,!0),e.light(n,Y+6.88,r-1.38,19,4,.52);let a=n+14;t.block(a,r-4,7,6,4.1),e.box(a,Y+2.02,r-4,7,4.04,6,f4),e.box(a,Y+4.14,r-4,7.66,.3,6.68,u4);for(let t=-2;t<=2;t++)e.box(a+t*1.22,Y+2.26,r-7.03,1.17,1.66,.06,0xcfa877,0,0,0,!0),e.box(a-3.53,Y+2.26,r-4+t,.06,1.66,.94,0xe9c497,0,0,0,!0);e.decal(t2(`门 卫 室`,`SECURITY`,!1),a,Y+3.59,r-7.04,2.2,.6,Math.PI),e.box(46,Y-.45,-6,265,.38,265,3688512),e.box(n,Y-.12,r+14,130,.22,28,4805474);for(let t=-5;t<=5;t++)e.box(n+t*1.16,Y,r+10,.66,.02,6,f4)}function v4(e){let{x:t,z:n,halfWidth:r}=ny;return[-1,1].map(i=>{let a=t+i*r/2;for(let t of[.18,1.27,3.38])e.box(a,Y+t,n,r,.24,.26,u4);e.box(a,Y+.73,n,r-.2,.94,.14,5335931);for(let a=1;a<20;a++){let o=t+i*a*r/20;e.box(o,Y+2.32,n,.092,1.95,.11,u4),e.box(o,Y+.73,n-.08,.058,.86,.038,d4)}for(let a of[.1,r-.1])e.box(t+i*a,Y+1.75,n,.2,3.5,.3,u4);for(let r=0;r<6;r++)e.box(t+i*(.56+.91*r),Y+1.27,n-.14,.65,.078,.018,0xffbd54,0,0,0,!0);return e.box(t+i*.22,Y+1.66,n,.42,.64,.22,d4),e.box(t+i*.24,Y+1.66,n-.13,.074,.44,.04,u4),e.flush(!0)})}function y4(e,t){g4(e,t),_4(e,t);let n=Cy(714);t.block(ty.x1,-2,.3,104,3.4),e.box(ty.x1,Y+.51,-2,.34,1.02,104,f4);for(let t=-54;t<=50;t+=.4)e.box(ty.x1,Y+2.12,t,.09,2.4,.06,u4);for(let t of[1.1,3.1])e.box(ty.x1,Y+t,-2,.14,.12,104,u4);for(let r of[-1,1]){let i=ny.x+r*32;for(let n of[-35,-4,27]){t.block(i,n,.57,.57,11),e.box(i,Y+5.5,n,.24,11,.24,u4),e.box(i,Y+.67,n,.56,1.34,.56,d4),e.box(i,Y+11,n,.55,1.45,4,u4);for(let t of[10.69,11.31])for(let a of[-1.44,-.48,.48,1.44])e.box(i-r*.34,Y+t,n+a,.17,.48,.84,m4,0,0,r*.32,!0);e.light(i-r*.58,Y+10.85,n,8.7,6.3,.82)}for(let a=-43;a<48;a+=10){let o=i+r*(3.1+n());t.block(o,a,.72,.72,5),e.box(o,Y+2.56,a,.47,5.12,.49,4800057);for(let t of[-1,1])e.box(o,Y+3.88,a+t*.52,.27,2.8,.29,5260098,0,t*.48);let s=6+n()*2;for(let t=0;t<17;t++){let r=n()*6.28,i=n()*2.35;e.box(o+i*Math.sin(r),Y+s+n()*2-i*.59,a+i*Math.cos(r),2.42,2.7,2.34,[2773318,3562581,3825485][t%3],r,t*.61,r*.5)}}}for(let t=0;t<18;t++){let r=t<9?102+n()*21:(t-10)*15,i=t<9?-65+t*16:83+n()*24,a=8+n()*20;e.box(r,Y+a/2,i,14,a,13,5466493);for(let t=3;t<a;t+=3.1)for(let a=-2;a<=2;a++){let o=n()>.84;e.box(r-7.04,Y+t-.6,i+a*2.28,.09,1.52,1.6,o?0xab9877:u4,0,0,0,o),e.box(r+a*2.48,Y+t-.6,i-6.54,1.77,1.52,.09,o?9734516:u4,0,0,0,o)}}}var b4=`
  float hash(vec2 p) {
    vec3 a = fract(p.xyx * vec3(.1031,.11369,.13787));
    a += dot(a,a.yzx+19.19);
    return fract((a.x+a.y)*a.z);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), u = fract(p);
    u = u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
  }
`,x4=`
  varying vec3 pos;
  void main() {
    pos = (modelMatrix*vec4(position,1.)).xyz;
    gl_Position = projectionMatrix*viewMatrix*vec4(pos,1.);
  }`,S4=`
  varying vec3 pos;
  uniform float time;
  ${b4}
  void main() {
    vec3 view = normalize(pos-cameraPosition);
    vec2 p = view.xz / max(.07,view.y+.1)*1.8 + vec2(time*.009,0.);
    float cloud = 0., amp = .55;
    for(int i=0;i<6;i++) {
      cloud += noise2(p)*amp;
      p = mat2(1.57,1.27,-1.27,1.57)*p + 3.7;
      amp *= .51;
    }
    vec3 grey = mix(vec3(.34,.404,.49),vec3(.074,.108,.162),smoothstep(.16,.86,cloud));
    vec3 horizon = vec3(.33,.395,.47) + vec3(.075,.03,.008)*max(view.z,0.);
    gl_FragColor = vec4(mix(horizon,grey,smoothstep(-.04,.36,view.y)),1.);
  }`,C4=`
  varying vec3 pos;
  uniform float time;
  ${b4}
  float line(float distanceToLine, float width) {
    float aa = min(.18, .55*fwidth(distanceToLine));
    return 1. - smoothstep(width-aa, width+aa+.001, abs(distanceToLine));
  }
  float rect(vec2 p, vec2 ext) {
    vec2 q=abs(p)-ext;
    return max(q.x,q.y);
  }
  void main() {
    vec2 p = pos.xz - vec2(48.,-4.);
    vec2 a = abs(p);
    float d = length(cameraPosition-pos);
    vec3 eye = normalize(cameraPosition-pos);
    float stadium = length(vec2(a.x,max(0.,a.y-17.)));
    bool turf = stadium < 19.;
    float lane = (stadium-19.)/1.22;
    float grain = hash(floor(p*77.));
    float wet = noise2(p*.71)*.63 + noise2(p*2.5)*.27 + noise2(p*12.)*.1;
    float puddle = smoothstep(.47,.67,wet);
    vec3 col = vec3(.26,.315,.36);
    float paint = 0.;
    if (turf) {
      col = mix(vec3(.105,.257,.226),vec3(.13,.30,.254),step(.5,fract((p.y+3.)/7.5)));
      paint = max(line(rect(p,vec2(15.,25.)),.085),line(length(p)-5.1,.08));
      paint = max(paint, line(rect(vec2(p.x,a.y-20.5),vec2(8.,4.5)),.068));
      paint = max(paint, line(rect(vec2(p.x,a.y-23.2),vec2(4.3,1.8)),.068));
      if (a.x < 15.) paint=max(paint,line(p.y,.08));
      if (length(vec2(p.x,a.y-19.))<.17 || length(p)<.18) paint=1.;
      puddle *= .13;
    } else if (lane < 6.5) {
      col = vec3(.467,.201,.197) * (.97+.05*mod(floor(lane),2.));
      paint = line(lane-floor(lane+.5),.037);
      if(lane<=6. && a.y < 17.) {
        paint = max(paint,line(p.y-13.,.085));
        paint = max(paint,line(p.y+15.-floor(lane)*1.45,.066));
      }
    } else {
      vec2 paving = p*vec2(.76,1.52);
      paving.x += floor(paving.y)*.5;
      vec2 seams = abs(fract(paving+.5)-.5);
      col *= .92+.12*hash(floor(paving));
      col *= .84+.16*smoothstep(.0,.02,min(seams.x,seams.y)+min(.02,d*.0007));
      if(abs(a.x-30.)<.21 && a.y<42.) col*=.55+.2*step(.4,fract(p.y*6.));
    }
    col = mix(col,vec3(.71,.77,.76),paint*.94);
    col *= .88+.17*wet+.12*grain;
    float ripple = 0.;
    if (d<26. && !turf) {
      vec2 cell = floor(p*2.2);
      float phase = fract(time*1.65 + hash(cell)*17.);
      vec2 offset = vec2(hash(cell+1.),hash(cell+3.))*.3+.35;
      float r = length(fract(p*2.2)-offset);
      ripple = (1.-smoothstep(.0,.044,abs(r-.34*phase)))*(1.-phase)*(1.-smoothstep(11.,26.,d));
    }
    vec2 jitter = vec2(noise2(p*vec2(7.,35.)+time*.32),noise2(p*vec2(27.,9.)-time*.5))-.5;
    float gloss = (turf ? .025 : .115)+puddle*.46;
    vec3 reflection = vec3(.34,.425,.51);
    // Project windows, floodlights and the two gate pillars onto broken water.
    vec2 ray = -eye.xz / max(eye.y,.012) + jitter*(.48+ripple);
    vec2 wall = (pos.xz-vec2(9.,-54.)) / max(-ray,vec2(.001));
    float level = min(wall.x,wall.y);
    if(level<14.) {
      float u = wall.x<wall.y ? pos.z+ray.y*level : pos.x+ray.x*level;
      float window = step(.72,hash(vec2(floor(u/5.),floor(level/4.6))));
      reflection = mix(vec3(.13,.18,.22),vec3(.62,.55,.43),window*step(.28,fract(level/4.6)));
    }
    vec2 lamp = abs(p+ray*11.);
    float lampZ = min(lamp.y,abs(lamp.y-31.));
    float spec = exp(-.18*pow(abs(lamp.x-32.),2.)-.12*lampZ*lampZ);
    vec2 arch = p+ray*6.9;
    float glow = exp(-abs(arch.y-54.)*.32)*(1.-smoothstep(6.,10.,abs(arch.x)));
    col = mix(col,reflection,gloss*(1.-eye.y*.65));
    col += gloss*(vec3(.65,.84,1.)*spec+vec3(1.,.8,.44)*glow);
    col += ripple*vec3(.16,.21,.24);
    col *= .59+.41*smoothstep(0.,6.,min(39.-a.x, p.y+50.));
    if(abs(pos.x-68.)<7.3 && pos.z< -48.4) col *= .73;
    float mist = 1.-exp(-pow(.0105*d,1.65));
    gl_FragColor = vec4(mix(col,vec3(.295,.36,.442),mist),1.);
  }`;function w4(e,t=6800){let n=Cy(815),r=new Float32Array(6*t);for(let e=0;e<r.length;e+=6){let t=n(),i=n(),a=n();r.set([t,a,i,t,a+2,i],e)}let i=new go;i.setAttribute(`position`,new ao(r,3));let a=new cu(i,new ds({uniforms:{time:e},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float alpha;
      void main() {
        float tip = step(1.5,position.y);
        float seed = position.y-2.*tip;
        float t = fract(seed-time*(.64+.21*position.x));
        float h = t*22.;
        vec2 p = position.xz*54.-vec2(h*.096,h*.034);
        p = mod(p-cameraPosition.xz+27.,54.)-27.;
        alpha = (.12+seed*.26)*(1.-smoothstep(8.,26.,length(p)))*(1.-.83*tip);
        p += cameraPosition.xz;
        if(p.x<9.38 || p.y< -53.6 || (abs(p.x-68.)<7.6 && p.y< -48.2 && h<4.7)
           || (abs(p.x-62.)<3.9 && abs(p.y-46.)<3.5 && h<4.4)) alpha=0.;
        vec3 point = vec3(p.x,h-9.2,p.y)+vec3(-.055,.55,-.02)*tip*(.6+position.z);
        gl_Position = projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`varying float alpha; void main() { gl_FragColor=vec4(.69,.8,.94,alpha); }`}));return a.frustumCulled=!1,a}var T4=class{time={value:0};rain;rainQuality=1;constructor(e){e.background=new H(4938865),e.fog=new ws(4938865,.0105);let t={time:this.time},n=new G(new Sd(200,40,24),new ds({uniforms:t,vertexShader:x4,fragmentShader:S4,side:1,depthWrite:!1}));n.position.set(ny.x,0,-10),n.renderOrder=-1;let r=new G(new bd(ty.x1-ty.x0,ty.z1-ty.z0),new ds({uniforms:t,vertexShader:x4,fragmentShader:C4}));r.rotation.x=-Math.PI/2,r.position.set(ny.x,Y,(ty.z0+ty.z1)/2),e.add(n,r,this.rain=w4(this.time));let i=new ds({uniforms:t,vertexShader:x4,transparent:!0,depthWrite:!1,side:2,fragmentShader:`
        varying vec3 pos;
        uniform float time;
        ${b4}
        void main() {
          float u = (pos.x+pos.z)*13.;
          float seed = hash(vec2(floor(u),1.));
          float v = fract(pos.y*.61+seed+time*.33*seed);
          float trail = 1.-smoothstep(0.,.045,abs(fract(u)-.5+.06*sin(41.*v+seed)));
          float bead = 1.-smoothstep(.012,.025,length(vec2((fract(u)-.5)*.12,v-.08)));
          float fade = 1.-smoothstep(3.,15.,distance(cameraPosition,pos));
          gl_FragColor = vec4(.63,.76,.89,(.07+fade*(.27*bead+.16*trail*(1.-v))));
        }`});for(let[t,n,r,a,o]of[[6.03,2.46,0,14,1],[9.03,2.46,-30,46,1],[29,-2.11,-53.97,20,0],[59.5,-6.71,-53.97,9,0],[76.5,-6.71,-53.97,9,0]]){let s=new G(new bd(a,2.91),i);s.position.set(t,n,r),s.rotation.y=o*Math.PI/2,e.add(s)}}setQuality(e){let t=Math.min(1,Math.max(.35,Number.isFinite(e)?e:1));t!==this.rainQuality&&(this.rainQuality=t,this.rain.geometry.setDrawRange(0,Math.floor(6800*t)*2))}update(e){this.time.value=e}},E4=Math.PI/2,e3=2373195,t3=4282484,n3=9742527,r3=9730409,i3=class extends s2{map=new py;rand=Cy(2027);poster=Ey();weather;key;leaves;gateTime=0;constructor(e){super(e),this.classroom(),this.flush(),this.corridor(),this.flush(),this.stairs(),this.laboratory(),this.lobby(),this.flush(),l4(this,this.map),this.flush(),this.key=c4(this),y4(this,this.map),this.flush(!0),this.leaves=v4(this),this.weather=new T4(e)}update(e){this.weather.update(e),this.key.glint.material.opacity=.53+.33*Math.sin(e*4)}setQuality(e){this.weather.setQuality(e)}resetObjective(){this.key.model.visible=!0,this.gateTime=0,this.map.gateOpen=!1;for(let e of this.leaves)e.position.x=0}takeKey(){this.key.model.visible=!1}updateGate(e,t,n){if(this.map.gateOpen||!this.gateTime&&(!n||Math.abs(t.x-ny.x)>=ny.halfWidth||t.z<ny.z-6||t.z>ny.z))return;this.gateTime=Math.min(1.2,this.gateTime+e);let r=this.gateTime/1.2,i=(ny.halfWidth+.05)*r*r*(3-2*r);this.leaves[0].position.x=-i,this.leaves[1].position.x=i,this.map.gateOpen=r===1}wall(e,t,n,r,i=0,a=4.5,o=n3){this.map.block(e,t,n,r,a,i),this.box(e,i+a/2,t,n,a,r,o),this.box(e,i+.61,t,n+.02,1.22,r+.02,5534346);for(let a of[.07,1.23])this.box(e,i+a,t,n+.05,a<1?.14:.05,r+.05,t3)}lamp(e,t,n,r=!1){for(let r of[-.94,.94])this.box(e+r,t+.19,n,.02,.39,.02,e3);this.box(e,t,n,2.64,.09,.32,t3);for(let i of[-.087,.087])this.box(e,t-.069,n+i,2.5,.062,.06,r?9015968:0xc4ecff,0,0,0,!r);r||this.light(e,t-.15,n,4.6,.9,.23)}window(e,t,n,r){this.map.block(e,t,.19,n,4.5,0),this.box(e,.46,t,.25,.92,n,t3),this.box(e,4.24,t,.28,.52,n,n3),this.box(e-.08,.93,t,.43,.12,n,7442856);for(let r of[1.05,3.03,3.94])this.box(e,r,t,.12,.085,n,e3);for(let i=0;i<=r*2;i++){let a=t-n/2+i*n/(2*r);this.box(e,2.44,a,i%2?.11:.32,3,i%2?.064:.17,e3),i%2||this.box(e-.17,2.44,a,.02,3,.034,8168388),i%2&&this.box(e-.086,1.95,a,.09,.21,.04,t3)}}desk(e,t,n){let r=this.rand,i=(r,i,a,o,s,c,l,u=0,d=0)=>{this.box(e+r*Math.cos(n)+a*Math.sin(n),i,t-r*Math.sin(n)+a*Math.cos(n),o,s,c,l,n+u,d)};this.map.block(e,t+.21,1.17,1.19,.89),this.shadow(e,0,t+.22,2.32,2.2),i(0,.805,0,1.23,.084,.68,4799804),i(0,.851,0,1.242,.04,.695,r3),i(0,.614,-.26,1.09,.27,.045,t3),i(0,.527,.02,1.11,.048,.53,4740455),i(-.09,.58,0,.63,.051,.45,9149350);for(let e of[-1,1])i(e*.517,.048,0,.06,.06,.67,e3),i(e*.517,.42,0,.055,.74,.06,t3),i(e*.517,.647,0,.045,.237,.56,t3),i(e*.254,.24,.59,.045,.47,.047,e3,0,.22),i(e*.254,.477,.91,.045,.96,.043,e3,0,-.08);if(i(0,.48,.728,.617,.057,.53,7494480),i(0,.92,.951,.639,.277,.063,7888981,0,-.12),i(0,1.058,.968,.637,.022,.066,0xae9170),r()<.7){let e=r()*.4-.2;i(.19,.89,.04,.32,.032,.427,0xc1c6c5,e),i(.19,.911,.04,.33,.01,.43,r()<.4?4480643:0x9db4be,e),i(-.22,.883,-.06,.29,.012,.392,0xc6d6df,-.18),i(-.14,.898,.117,.22,.022,.021,2370880,.86)}r()<.24&&(i(.56,.507,.09,.232,.441,.396,1581877),i(.676,.467,.09,.033,.28,.33,2766660),i(.697,.562,.09,.011,.021,.33,0xadb9c1))}classroom(){this.box(0,-.095,0,12,.19,14,7566977),this.box(0,4.55,0,12,.1,14,8360363);for(let e=-6;e<=6;e+=3)this.box(0,4.38,e,12,.24,.19,7110553);this.wall(-6,0,.26,14),this.wall(0,7,12,.27),this.wall(-1.63,-7,8.74,.3),this.wall(5.65,-7,.7,.3),this.box(4.02,3.78,-7,2.62,1.44,.3,n3);for(let e of[2.76,5.3])this.box(e,1.52,-7,.15,3.04,.41,e3);this.box(4.03,3.08,-7,2.68,.15,.43,e3),this.decal(t2(`安全出口 ↑`,`EXIT`,!0),4.04,3.48,-6.81,1.63,.44),this.box(-1.66,2.28,-6.768,7.19,2.62,.12,7959398),this.decal(Ty(),-1.66,2.28,-6.7,7.02,2.47),this.box(-1.66,1,-6.66,7.28,.069,.25,8689319),this.box(.14,1.085,-6.62,.31,.1,.14,2239283),this.decal(e2(),-1.57,4,-6.7,.67,.67),this.box(-1.42,.54,-5.28,2.38,1.08,.82,6837063),this.box(-1.42,1.13,-5.28,2.52,.1,.97,r3),this.map.block(-1.42,-5.28,2.5,.93,1.18),this.decal(this.poster,-5.83,2.49,-1,3,1.8,E4),this.decal(Ty(),-.8,2.27,6.829,6.76,2.42,Math.PI),this.window(6,0,14,4);for(let e of[-6.8,-3.5,0,3.5,6.7]){for(let t=0;t<9;t++){let n=t/8,r=5.68+.096*Math.sin(t*2.55);this.box(r,2.5+.035*Math.sin(t),e+(n-.5)*.69,.062,3.26,.122,t%2?4745352:2310758,.5*Math.cos(t*4),.045*(n-.5),-.057)}Math.abs(e)<6&&this.light(5.22,2.74,e+1.34,5.1,5.1,.34)}this.box(5.67,4.09,0,.062,.073,14,e3);for(let e of[-3.12,.23,3.55])for(let t of[-4.48,-.36,3.64])this.lamp(e,4,t,e<1&&t>-1);for(let e of[-5.02,-3.49,-1.56,-.04,1.86,5.04])for(let t of[-3.48,-1.5,.48,2.46,4.44])this.desk(e,t+.12*this.rand(),(this.rand()-.5)*.19);for(let e=0;e<31;e++)this.box(11*this.rand()-5.5,.009+e*2e-4,11.4*this.rand()-5.8,.319,.004,.41,0xb6cadd,e*7.2)}mensRoom(e){let{x0:t,x1:n,z0:r,z1:i}=ry,a=(t+n)/2,o=n-t;this.box(a,-.08,e,o,.16,i-r,0xb4ced0),this.box(a,4.55,e,o,.1,i-r,n3),this.wall(t,e,.22,i-r);for(let e of[r,i])this.wall(a,e,o,.22);this.lamp(a,4.04,e),this.box(n,3.79,e,.21,1.42,3,n3),this.box(n,3.06,e,.36,.16,3.18,e3);for(let t of[-1,1]){let r=e+t*1.56;this.map.block(n,r,.36,.14,3.08),this.box(n,1.54,r,.36,3.08,.14,e3),this.box(n+.19,1.55,r,.025,2.94,.046,0xffc75c,0,0,0,!0)}let s=t2(`男厕`,`3F   /   MEN`,!1);this.decal(s,n+.13,3.58,e,2.61,.75,E4);for(let t of[2.16,5.16])this.box(t,4.03,e,.044,.96,.044,e3);this.box(3.66,3.07,e,3.86,1.04,.1,1123645),this.decal(s,4.32,3.07,e+.061,2.39,.82),this.decal(s,4.32,3.07,e-.061,2.39,.82,Math.PI),this.box(2.46,3.07,e,1.06,.14,.14,0xffca51,0,0,0,!0);for(let t of[-1,1])this.box(2.1,3.07+t*.17,e,.54,.14,.14,0xffca51,0,0,t*.78,!0)}corridor(){let e=(ry.z0+ry.z1)/2;this.box(5,-.08,-30,8,.16,46,9281452),this.box(5,4.55,-30,8,.1,46,n3);for(let[t,n]of[[-53,e-1.5],[e+1.5,-7]])this.wall(1,(t+n)/2,.21,n-t);this.wall(1.85,-7,1.7,.25),this.wall(7.13,-7,3.74,.25),this.mensRoom(e),this.window(9,-30,46,13),this.decal(t2(`教 室`,`CLASSROOM 303`,!1),4,3.5,-7.19,1.82,.5,Math.PI);for(let t=-11;t>-53;t-=7){if(this.lamp(5,4.05,t),this.box(5,4.33,t-2,8,.34,.28,t3),t!==e){this.box(1.17,1.55,t,.2,3.1,2.55,e3);for(let e of[-.58,.58])this.box(1.29,1.48,t+e,.08,2.96,1.13,5400706),this.box(1.35,2.15,t+e,.06,.98,.81,2244961),this.box(1.35,1.16,t+e*.38,.12,.3,.07,0xb4bac9)}for(let e=0;e<5;e++){let n=t-2.25-e*.663;this.box(1.48,1.18,n,.75,2.36,.64,5401991),this.box(1.87,1.17,n,.041,2.28,.589,7442598),this.box(1.905,1.33,n-.18,.024,.27,.065,e3);for(let e of[1.91,2,2.09])this.box(1.9,e,n,.031,.032,.417,t3)}this.map.block(1.54,t-3.56,.82,3.4,2.36)}for(let e of[-19,-48])this.decal(t2(`楼 梯 ↑`,`STAIRWAY`,!1),5,3.66,e,2.78,.77);this.box(5.02,3.36,-52.98,8.04,2.3,.15,t3),this.decal(t2(`下 楼 ↓`,`3F   /   SCIENCE LAB`,!0),5,3.09,-52.85,2.6,.71)}stairs(){this.wall(1,-59.5,.22,13,-2.4,7),this.wall(9,-55.5,.2,5,-2.4,7),this.wall(10,-66,18,.25,-4.7,9.2),this.wall(14,-58,10,.24,-4.7,9.2),this.box(10,4.57,-59.5,18,.14,13,n3),this.box(5,-2.4,-63.5,8,.2,5,9545913);for(let e=0;e<16;e++){let t=-53.25-.5*e,n=9+.625*(e+.5);this.box(5,X(5,t)-.085,t,8,.23,.503,0x9eacbc),this.box(5,X(5,t)+.035,t-.206,8,.018,.066,e3),this.box(n,X(n,-62)-.088,-62,.626,.23,8,9019059),this.box(n+.27,X(n,-62)+.035,-62,.066,.018,8,e3)}this.decal(t2(`实验室 →`,`2F   /   SCIENCE LAB`,!0),5,.4,-65.81,5,1.36),this.box(1.32,-.08,-57,.12,.12,8.36,e3,0,-.28),this.box(14,-2.34,-65.68,10.25,.11,.11,e3,0,0,-.226),this.box(19,2.23,-62,.25,4.56,8,n3),this.box(55,-2.34,-62,.25,4.68,8,n3),this.lamp(5,3.4,-62);for(let e=0;e<9;e++)this.box(1.32,.53-.2875*e,-53-e,.055,1.04,.055,t3),this.box(9+1.25*e,-1.76-.2875*e,-65.68,.055,1.04,.055,t3);for(let e of[-66,-58])this.wall(47,e,16,.23,Y,9.2);this.box(47,-.05,-62,16,.1,8,n3),this.box(47,-7,-62,2,.2,8,7834522);for(let e of[39,48]){for(let t=0;t<14;t++){let n=e+.25+t*.5,r=X(n,-62);if(this.box(n,r-.104,-62,.502,.25,8,9545145),this.box(n+.19,r+.026,-62,.09,.016,8,t3),t%2)for(let e of[-65.65,-58.35])this.box(n,r+.52,e,.06,1.05,.06,e3)}for(let t of[-65.65,-58.35])this.box(e+3.5,X(e+3.5,t)+1,t,7.4,.1,.1,t3,0,0,-.317)}this.lamp(47,-.54,-62),this.decal(t2(`一 楼 →`,`1F   /   MAIN HALL`,!0),47,-4.75,-65.85,3,.82)}glazing(e,t,n,r){this.map.block(e,t,n,.18,4.5,r),this.box(e,r+.51,t,n,1.02,.25,t3),this.box(e,r+1.03,t,n,.09,.48,n3),this.box(e,r+4.22,t,n,.56,.24,n3),this.box(e,r+3.16,t,n,.1,.16,e3);let i=Math.ceil(n/1.55);for(let a=0;a<=i;a++){let o=e-n/2+n*a/i;this.box(o,r+2.5,t,a%2?.07:.16,2.94,.16,e3),a%2&&this.box(o,r+1.84,t-.105,.04,.24,.08,0x99acb9)}}laboratory(){this.box(29,-4.68,-62,20,.16,16,8559774),this.box(29,-.05,-62,20,.1,16,n3),this.wall(29,-70,20,.27,-4.6),this.glazing(29,-54,20,-4.6);for(let e of[19,39]){for(let t of[-1,1])this.wall(e,-62+t*5.5,.25,5,-4.6),this.box(e,-3.07,-62+t*3,.4,3.06,.15,e3);this.box(e,-.82,-62,.28,1.5,6,t3),this.box(e,-1.52,-62,.42,.12,6,e3)}this.decal(t2(`理化实验室`,`2F   /   SCIENCE LAB`,!1),18.82,-.85,-62,3.8,1.03,-E4),this.decal(t2(`下 楼 ↓`,`1F   /   MAIN HALL`,!0),38.82,-.85,-62,3.4,.92,-E4);for(let e of[22,29,36])for(let t of[-66,-58])this.lamp(e,-.63,t,e===22&&t===-66)}lobby(){let e=Y;this.box(68,e-.1,-65,26,.2,22,8492191),this.box(68,e+4.55,-65,26,.1,22,n3),this.wall(55,-71,.25,10,e),this.wall(55,-56,.25,4,e),this.wall(81,-65,.25,22,e),this.wall(68,-76,26,.24,e),this.wall(68,-71,.24,10,e),this.decal(t2(`操 场 →`,`SCHOOL GATE`,!0),80.81,e+2.4,-62,4.4,1.2,-E4),this.decal(t2(`校 门 →`,`1F   /   EXIT`,!0),65.8,e+3.56,-61.5,3.5,.95,-E4);for(let t of[-62.9,-60.1])this.box(65.8,e+4.25,t,.035,.5,.035,e3);for(let t of[61.5,74.5]){let n=t<68;this.lamp(t,e+4,-71),this.lamp(t,e+4,-61),this.glazing(t+(n?-2:2),-54,9,e);for(let r of[-1,1]){let i=t+r*4.15;r===1&&!n?this.glazing(i,-66,4.7,e):this.wall(i,-66,4.7,.23,e),this.box(t+r*1.8,e+1.5,-66,.12,3,.35,e3)}this.box(t,e+3.75,-66,3.6,1.5,.26,t3),this.decal(t2(n?`医 务 室`:`值 班 室`,n?`INFIRMARY`:`DUTY OFFICE`,n),t,e+3.63,-65.84,2.85,.77),this.decal(this.poster,t-4,e+2.35,-65.84,2.6,1.75)}this.lamp(68,e+4,-56),this.box(68,e+3.96,-54,8,1.08,.28,e3),this.decal(t2(`安全出口 ↑`,`SCHOOL GATE`,!0),68,e+3.92,-54.17,3.1,.84,Math.PI);for(let t of[-1,1]){let n=68+t*4;this.box(n,e+1.74,-54,.22,3.48,.38,e3),this.box(n-t*.13,e+1.34,-54.2,.06,.69,.08,n3)}this.map.block(73.5,-55.1,2.4,.76,1.12);for(let t of[.1,.68])this.box(73.5,e+t,-55.1,2.4,.09,.76,e3);for(let t=0;t<7;t++){let n=72.48+.34*t,r=.9+.22*this.rand();this.box(n,e+.44,-55.1,.18,.72,.19,[2638440,6897225,4348243][t%3]),this.box(n,e+r,-55.1,.04,.44,.04,t3),this.box(n+.06,e+r+.22,-55.1,.16,.05,.05,r3)}for(let t=0;t<12;t++){let n=66.8+t%2*.18-.11*t,r=-54.4-t*.48;this.box(n,e+.005,r,.11,.008,.16,4742250,.25),this.box(n+.04,e+.005,r+.15,.088,.008,.08,4742250,.25)}}};function a3(e){return e.visitedGate||!(Math.abs(e.x-ny.x)<ny.halfWidth&&e.z>=ny.z-2.5&&e.z<=ny.z)?!1:(e.visitedGate=!0,!0)}function o3(e){return!e.visitedGate||e.hasKey||!uy(e)?!1:(e.hasKey=!0,!0)}var s3=[`三楼 · 教室`,`三楼 · 长廊`,`转角楼梯`,`二楼 · 理化实验室`,`东侧楼梯`,`一楼 · 医务室`,`一楼 · 值班室`,`一楼 · 门厅`,`操场`];function c3(e,t){let n=cy(e),r=ly(e),i=e.visitedGate&&!e.hasKey,a=r?`三楼 · 男厕`:s3[n],o=(e,t,n)=>({title:a,hint:e,x:t,z:n});return r?i?o(`搜查洗手台旁的垃圾桶`,iy.x,iy.z):o(`离开男厕，出门左转前往楼梯`,3,-25):n===0?o(i?`出门沿长廊寻找男厕`:`从黑板旁的前门离开，前往校门`,4,-9):n===5||n===6?o(`返回门厅`,n===5?61.5:74.5,-63):i?n===8?o(`校门已锁 · 回教学楼三楼男厕找钥匙`,68,-56):n===7&&e.z>-59?o(`向前进门厅，左转上楼`,68,-62):n===7||n===4?o(`沿东侧楼梯上二楼`,37,-62):n===3?o(`穿过实验室，去三楼男厕`,17,-62):n===2&&e.x>7?o(`前方左转，上三楼`,5,-62):n===2?o(`上三楼，沿长廊寻找男厕`,5,-45):Math.abs(e.z+25)>3?o(e.z<-25?`沿长廊找右手边的男厕`:`沿长廊找左手边的男厕`,4,-25):o(`进入男厕，查看洗手台旁的垃圾桶`,-2,-25):n===1||n===2&&e.z>-60&&e.x<9?o(`沿长廊下楼，尽头右转`,5,-62):n===2?o(`下楼进入实验室`,21,-62):n===3?o(`穿过实验台，前往东侧楼梯`,41,-62):n===4?o(`下楼进入门厅`,58,-62):n===7?Math.abs(e.x-68)>3?o(`前往门厅正门`,68,-61):o(`从玻璃门出楼，前往操场`,68,-50):o(t?`校门已开 · 冲出去！`:e.hasKey?`带钥匙靠近校门解锁`:`穿过操场，到校门前查看`,ny.x,ny.z+(t?3:0))}function l3(e){return new cr(new z(e.x0,e.bottom,e.z0),new z(e.x1,e.top,e.z1))}var u3=class{map;walls=new Map;clearance=new Map;extraWalls;extraClearance;door;doorClearance;boom=new si;point=new z;constructor(e){this.map=e;for(let t of e.solids){let e=l3(t);this.walls.set(t,e),this.clearance.set(t,e.clone().expandByScalar(.14))}this.extraWalls=[new cr(new z(1,2.21,-53.065),new z(9,4.5,-52.9))],this.extraClearance=this.extraWalls.map(e=>e.clone().expandByScalar(.14)),this.door=l3(e.gateSolid),this.doorClearance=this.door.clone().expandByScalar(.14)}forEachRayWall(e,t,n){let r=e.origin.x+e.direction.x*t,i=e.origin.z+e.direction.z*t,a=Math.min(e.origin.x,r),o=Math.max(e.origin.x,r),s=Math.min(e.origin.z,i),c=Math.max(e.origin.z,i);this.map.forEachSolidInBounds(a,o,s,c,e=>n(this.walls.get(e)));for(let e of this.extraWalls)n(e)}distance(e,t){return this.forEachRayWall(e,t,n=>{e.intersectBox(n,this.point)&&(t=Math.min(t,e.origin.distanceTo(this.point)))}),!this.map.gateOpen&&e.intersectBox(this.door,this.point)&&(t=Math.min(t,e.origin.distanceTo(this.point))),t}follow(e,t){let n=this.boom;n.origin.copy(t),n.direction.set(.78,.27,3.12).applyQuaternion(e.quaternion);let r=n.direction.length();n.direction.normalize();let i=t.x+n.direction.x*r,a=t.z+n.direction.z*r,o=Math.min(t.x,i),s=Math.max(t.x,i),c=Math.min(t.z,a),l=Math.max(t.z,a);this.map.forEachSolidInBounds(o,s,c,l,e=>{let i=this.clearance.get(e);n.intersectBox(i,this.point)&&(r=i.containsPoint(t)?0:Math.min(r,t.distanceTo(this.point)))});for(let e of this.extraClearance)n.intersectBox(e,this.point)&&(r=e.containsPoint(t)?0:Math.min(r,t.distanceTo(this.point)));!this.map.gateOpen&&n.intersectBox(this.doorClearance,this.point)&&(r=this.door.containsPoint(t)?0:Math.min(r,t.distanceTo(this.point)));for(let e=.16;e<r+.16;e+=.16){let t=n.at(Math.min(e,r),this.point),i=X(t.x,t.z),a=t.x>39&&t.x<55?-.1:i+4.5;if(t.y<i+.16||!sy(t.x,t.z)&&t.y>a-.16){r=e-.16;break}}return r<1.58?(e.position.copy(t),!1):(n.at(r,e.position),!0)}};function d3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=f3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=f3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function f3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function p3(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var m3=class extends Tf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new y3(e)}),this.register(function(e){return new b3(e)}),this.register(function(e){return new n6(e)}),this.register(function(e){return new r6(e)}),this.register(function(e){return new i6(e)}),this.register(function(e){return new S3(e)}),this.register(function(e){return new C3(e)}),this.register(function(e){return new w3(e)}),this.register(function(e){return new T3(e)}),this.register(function(e){return new v3(e)}),this.register(function(e){return new E3(e)}),this.register(function(e){return new x3(e)}),this.register(function(e){return new t6(e)}),this.register(function(e){return new e6(e)}),this.register(function(e){return new g3(e)}),this.register(function(e){return new a6(e)}),this.register(function(e){return new o6(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=xp.extractUrlBase(e);a=xp.resolveURL(t,this.path)}else a=xp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new tp(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===s6){try{a[Q.KHR_BINARY_GLTF]=new u6(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new lb(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new _3;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new d6(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new f6;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new p6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function h3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},g3=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new bp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new _p(s),o.distance=c;break;case`spot`:o=new fp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),tb(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},_3=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return U}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},v3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},y3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(i)}},b3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},x3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},S3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,ht)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},C3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},w3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(o[0],o[1],o[2],gt),Promise.all(i)}},T3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},E3=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(o[0],o[1],o[2],gt),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,ht)),Promise.all(i)}},e6=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},t6=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ed}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},n6=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},r6=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},i6=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},a6=class{constructor(e){this.name=Q.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},o6=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==_6.TRIANGLES&&e.mode!==_6.TRIANGLE_STRIP&&e.mode!==_6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new V,n=new z,a=new sn,s=new z(1,1,1),c=new ml(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new ol(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);sa.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},s6=`glTF`,c6=12,l6={JSON:0x4e4f534a,BIN:5130562},u6=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,c6),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s6)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-c6,i=new DataView(e,c6),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===l6.JSON){let r=new Uint8Array(e,c6+a,t);this.content=n.decode(r)}else if(r===l6.BIN){let n=c6+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},d6=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=S6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=S6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=v6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gt,n)})})}},f6=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},p6=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},m6=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},h6=new sn,g6=class extends m6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return h6.fromArray(i).normalize().toArray(i),i}},_6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},v6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},y6={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},b6={33071:n,33648:r,10497:t},x6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},S6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},C6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},w6={CUBICSPLINE:void 0,LINEAR:ot,STEP:at},T6={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function E6(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Td({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function eb(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function tb(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function nb(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function rb(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ib(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+ab(n.attributes):e.indices+`:`+ab(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+ab(e.targets[n]);return t}function ab(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function ob(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function sb(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var cb=new V,lb=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new ip(this.options.manager):new Cp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tp(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return eb(i,a,r),tb(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(xp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=x6[r.type],t=v6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ao(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=x6[r.type],o=v6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Es(f,u/s),t.cache.add(n,c)),p=new tc(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ao(f,a,d);if(r.sparse!==void 0){let t=x6.SCALAR,n=v6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ao(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=y6[n.magFilter]||1006,t.minFilter=y6[n.minFilter]||1008,t.wrapS=b6[n.wrapS]||1e3,t.wrapT=b6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new nr(e);t.needsUpdate=!0,n(t)}),t.load(xp.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),tb(e,a),e.userData.mimeType=a.mimeType||sb(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new uu,to.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cl,to.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Td}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||T6.OPAQUE;if(l===T6.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===T6.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==U&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==U&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==U){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],gt)}return i.emissiveTexture!==void 0&&a!==U&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),tb(n,i),t.associations.set(n,{materials:e}),i.extensions&&eb(r,n,i),n})}createUniqueName(e){let t=sm.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return db(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ib(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(o):db(new go,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?E6(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===_6.TRIANGLES||u.mode===_6.TRIANGLE_STRIP||u.mode===_6.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new el(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===_6.TRIANGLE_STRIP?d.geometry=p3(d.geometry,1):u.mode===_6.TRIANGLE_FAN&&(d.geometry=p3(d.geometry,2));else if(u.mode===_6.LINES)d=new cu(l,f);else if(u.mode===_6.LINE_STRIP)d=new iu(l,f);else if(u.mode===_6.LINE_LOOP)d=new lu(l,f);else if(u.mode===_6.POINTS)d=new hu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&rb(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),tb(d,i),u.extensions&&eb(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&eb(r,c[0],i),c[0];let l=new K;i.extensions&&eb(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new gs(L.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new vp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),tb(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new V;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new al(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new bf(i,void 0,l);return tb(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,cb)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new tl:t.length>1?new K:t.length===1?t[0]:new sa)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),tb(o,i),i.extensions&&eb(n,o,i),i.matrix!==void 0){let e=new V;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new K;n.name&&(i.name=r.createUniqueName(n.name)),tb(i,n),n.extensions&&eb(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof to||e instanceof nr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;switch(C6[i.path]===C6.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o),C6[i.path]){case C6.weights:c=hf;break;case C6.rotation:c=_f;break;case C6.translation:case C6.scale:c=yf;break;default:c=n.itemSize===1?hf:yf}let l=r.interpolation===void 0?ot:w6[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+C6[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=ob(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof _f?g6:m6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ub(e,t,n){let r=t.attributes,i=new cr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=ob(v6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=ob(v6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Er;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function db(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=S6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return yn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yn.workingColorSpace}" not supported.`),tb(e,t),ub(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:nb(e,t.targets,n)})}var fb=1e-7;function pb(e){return Math.min(1,Math.max(0,(e-.12)/.76))*5}var mb=[{name:`舍曲林步枪`,mag:40,delay:.085,reload:1,power:54,pellets:1,spread:.003,shove:.12,boostRate:2,aimSpread:.4},{name:`碳酸锂霰弹枪`,mag:2,delay:.75,reload:.8,power:40,pellets:14,spread:.127,shove:.75,boostRate:1.4,aimSpread:.65},{name:`对乙酰氨基酚轻机枪`,mag:100,delay:.105,reload:3.1,power:31,pellets:1,spread:.008,shove:.09,boostRate:1.4,aimSpread:.45},{name:`结晶冰刃`,mag:0,delay:.2,reload:0,power:0,pellets:0,spread:0,shove:0,boostRate:1.4,aimSpread:1,melee:!0}],hb=class{ammo=mb.map(e=>e.mag);index=0;cooldown=0;loading=0;heat=0;aiming=!1;get gun(){return mb[this.index]}get melee(){return!!this.gun.melee}get rounds(){return this.ammo[this.index]}get progress(){return this.loading>fb?1-this.loading/this.gun.reload:-1}get spread(){return(this.gun.spread+(this.index===2?this.heat*.028:0))*(this.aiming?this.gun.aimSpread:1)}infiniteFire(e){return e&&this.index===2}pelletProfile(e){let t=this.gun.power;return this.index===1?e?{damage:t*2,maxHits:4,falloff:.667}:{damage:t,maxHits:2,falloff:.5}:{damage:t,maxHits:1,falloff:1}}equip(e){return e===this.index||!mb[e]?!1:(this.index=e,this.cooldown=.26,this.loading=this.heat=0,!0)}reload(){return this.melee||this.loading>fb||this.rounds===this.gun.mag?!1:(this.loading=this.gun.reload,!0)}update(e,t,n=!1){let r=Number.isFinite(e)&&e>0?e:0,i=t&&!this.loading&&(this.melee||this.rounds||this.infiniteFire(n));this.cooldown=Math.max(i?-.04:0,this.cooldown-r),this.heat=Math.max(0,this.heat-r*.61),this.loading>0&&(this.loading=this.loading-r<=fb?0:this.loading-r,this.loading||(this.ammo[this.index]=this.gun.mag))}fire(e){if(this.cooldown>fb||this.loading>fb)return!1;if(this.melee)return this.cooldown+=this.gun.delay/(e?this.gun.boostRate:1),!0;let t=this.infiniteFire(e);return!this.rounds&&!t?!1:(t||this.ammo[this.index]--,this.heat=Math.min(1,this.heat+.105),this.cooldown+=this.gun.delay/(e?this.gun.boostRate:1),!0)}},gb={nasal:2,oral:1,grenade:.48},_b=1e-7,vb=e=>Math.min(1,Math.max(0,e)),yb=class{x=ey.x;z=ey.z;sanity=100;heal=1;boosts=1;grenades=2;hasKey=!1;visitedGate=!1;deformUnlocked=!1;deform=!1;deformLow=!1;timer=0;immune=0;whisper=0;kills=0;elapsed=0;using=null;useProgress=0;useRemaining=0;recovery=0;weapons=new hb;airTime=0;jumpScale=1;get airborne(){return this.airTime>0}get jumpHeight(){return 8*this.airTime*(.5-this.airTime)*this.jumpScale*(this.deform?3:1)}jump(e=1){return!this.airborne&&(this.airTime=.5,this.jumpScale=e,!0)}hit(e){return this.immune>0||this.sanity<=0?!1:(this.sanity=Math.max(0,this.sanity-e),this.immune=.78,this.deform&&this.sanity<=20&&this.stopDeform(),!0)}toggleDeform(){return this.deformUnlocked?this.deform?(this.deform=!1,!0):this.sanity<=20?(this.deformLow=!0,!1):(this.deform=!0,!0):!1}stopDeform(){this.deform&&(this.deform=!1,this.deformLow=!0)}applyWhisper(e=4){this.sanity>0&&(this.whisper=Math.max(this.whisper,e))}get whisperProtected(){return this.recovery>_b||this.using===`nasal`}get whisperLevel(){return this.whisper<=0||this.sanity<=0||this.whisperProtected?0:Math.min(1,this.whisper/4)}use(e){return this.startUse(e?`oral`:`nasal`)}startUse(e){if(this.using||this.weapons.loading>_b||e===`nasal`&&(this.sanity>=100||this.sanity<=0||this.recovery>_b))return!1;let t=e===`nasal`?`heal`:e===`oral`?`boosts`:`grenades`;return this[t]?(this[t]--,this.using=e,this.useRemaining=gb[e],this.useProgress=0,!0):!1}finishUse(){let e=this.using;this.using=null,this.useProgress=0,this.useRemaining=0,e===`oral`?this.timer=10:e===`nasal`&&(this.recovery=5)}advanceRecovery(e){if(this.recovery<=_b){this.recovery=0;return}let t=this.recovery,n=e+_b>=t?0:Math.max(0,t-e),r=Math.round(n),i=Math.abs(n-r)<=_b?r:n,a=e=>Math.min(5,Math.max(0,Math.floor(5-e+_b)));for(let e=a(t);e<a(i);e++)this.sanity>0&&(this.sanity=Math.min(100,this.sanity+20));this.recovery=i}update(e){let t=Number.isFinite(e)&&e>0?e:0;if(this.airTime=Math.max(0,this.airTime-t),this.immune=Math.max(0,this.immune-t),this.elapsed+=t,this.deform){if(this.sanity<=20)this.stopDeform();else{let e=this.sanity-20,n=Math.min(e,5*t);this.sanity=Math.max(20,this.sanity-n),this.sanity<=20.0000001&&(this.sanity=20,this.stopDeform())}}if(this.whisper>0){let e=Math.min(t,this.whisper);!this.whisperProtected&&this.sanity>0&&(this.sanity=Math.max(0,this.sanity-10*e)),this.whisper=Math.max(0,this.whisper-t)}this.deform&&this.sanity<=20&&(this.sanity=Math.max(this.sanity,0),this.stopDeform());let n=this.deform?.5:1,r=t*n,i=this.using,a=this.useProgress,o=this.useRemaining,s=!!i&&(o<=_b||t+_b>=o),c=s?Math.max(0,t-o):0;if(this.recovery>_b&&this.advanceRecovery(r),this.timer=i===`oral`&&s?Math.max(0,this.timer-Math.min(t,o)*n):Math.max(0,this.timer-r),i&&(s?(this.finishUse(),i===`oral`?this.timer=Math.max(0,10-c*n):i===`nasal`&&this.advanceRecovery(c*n)):(this.useRemaining=Math.max(0,o-t),this.useProgress=vb(1-this.useRemaining/gb[i]))),this.timer<=_b&&(this.timer=0),i&&a<.5&&(s||this.useProgress>=.5))return i}move(e,t,n,r,i,a,o=!1){let s=a*(i?6.1:3.85)*(this.deform?2:1)*(this.timer?1.3:1)*(o?.62:1)/Math.max(1,Math.hypot(n,r)),c=Math.cos(t),l=Math.sin(t);e.move(this,(c*n-l*r)*s,(-l*n-c*r)*s,.31)}},bb=0xbaff43,xb=0xffcc55,Sb=5570495,Cb={transparent:!0,blending:2,depthWrite:!1,toneMapped:!1},wb=new z(0,1,0),Tb=function(){let e=new K;e.name=`physostigmine-grenade`;let t=new Td({color:1195064,roughness:.36,metalness:.35}),n=new Td({color:0xfec054,roughness:.32,metalness:.48}),r=new U({color:bb}),i=new G(new Tu(.056,1),t);i.scale.y=1.12,e.add(i);function a(t,n,r,i){let a=new G(new Su(n,n,r,16),i);a.position.y=t,e.add(a)}a(0,.056,.018,r);for(let e of[-1,1])a(e*.014,.055,.005,n);a(.054,.03,.015,n),a(.067,.021,.012,t);let o=new G(new Cd(.017,.003,6,20),n);o.position.set(-.032,.067,0);let s=new G(new rs(.062,.009,.022),n);s.position.set(.015,.077,0);let c=new G(new yd(.019),t);c.position.z=.056,c.scale.z=.35;let l=new G(new yd(.009),r);return l.position.z=.062,e.add(o,s,c,l),e}();function Eb(e,t){let n=new ml(new yd,new U(t?Cb:{}),e);n.frustumCulled=!1,n.instanceMatrix.setUsage(xt);let r=Cy(t?128:57),i=new sa,a=Array.from({length:e},(e,i)=>{let a=i*2.4,o=r()*1.68-.69,s=Math.sqrt(1-o*o),c=new z(Math.cos(a)*s,o,Math.sin(a)*s),l=t&&i%2==0,u=t?[bb,xb,Sb,0xfffdd6]:[1063732,2521954,0xe9b34f];return n.setColorAt(i,new H(u[i%u.length])),{direction:c,rotation:new sn().setFromUnitVectors(wb,c),start:r()*.055,life:l?.19+r()*.21:.36+r()*.48,reach:(l?6.2:2.8)+r()*7.2,size:(.5+r())*(t?.032:.067),length:l?.48+r()*.9:t?.075:.115}});return{mesh:n,update(e){for(let[r,o]of a.entries()){let a=L.clamp((e-o.start)/o.life,0,1),s=1-a,c=o.size*s*Math.min(1,a*24);i.position.copy(o.direction).multiplyScalar(o.reach*(1-s*s)),i.position.y+=a*o.life*(2.5-6*a*o.life),i.quaternion.copy(o.rotation),t||i.rotateX(r+12*a).rotateZ(7*a),i.scale.set(c,c*o.length/o.size,c),i.updateMatrix(),n.setMatrixAt(r,i.matrix)}n.instanceMatrix.needsUpdate=!0}}}function e8(){let e=[],t=Cy(734);for(let n=0;n<16;n++){let r=n*Math.PI/8,i=new z(Math.sin(r),t()*1.4-.45,Math.cos(r)).normalize(),a=new z;for(let n=1;n<=12;n++){let r=i.clone().multiplyScalar(n/12).add(new z(t()-.5,t()-.5,t()-.5).multiplyScalar(.14));e.push(a,r),a=r}}return new cu(new go().setFromPoints(e),new Cl({...Cb,color:Sb}))}var t8=class extends K{shell=Tb.clone();backward=new z;trail=new G(new Cu(.041,1,6).translate(0,.5,0),new U({...Cb,color:bb}));glow=new gc(new nc({...Cb,map:wy(`#caff58`)}));flare=new gc(new nc({...Cb,map:this.glow.material.map,color:0xffdf98}));explosion=new K;core=new G(new vd(1,1),new U({...Cb,color:0xfffbd2}));bolts=e8();sparks=Eb(240,!0);chips=Eb(56,!1);rings=[bb,xb,Sb].map((e,t)=>{let n=new G(new Cd(1,.012,5,80),new U({...Cb,color:e}));return n.rotation.set([Math.PI/2,.42,-.64][t],t*.68,0),n});constructor(){super(),this.shell.scale.setScalar(1.45),this.explosion.add(this.core,this.flare,...this.rings,this.bolts,this.sparks.mesh,this.chips.mesh),this.add(this.shell,this.glow,this.trail,this.explosion)}fly(e,t){this.explosion.visible=!1,this.shell.visible=this.trail.visible=this.glow.visible=!0,this.shell.rotation.x+=t*15,this.shell.rotation.z+=t*9,this.trail.scale.y=t?Math.min(1.55,this.trail.scale.y+t*15):0,this.trail.quaternion.setFromUnitVectors(wb,this.backward.copy(e).normalize().negate()),this.glow.scale.setScalar(.48),this.glow.material.opacity=.76}burst(e){if(e>=.9){this.visible=!1;return}this.shell.visible=this.trail.visible=!1,this.explosion.visible=!0;let t=Math.max(0,1-e/.32);this.glow.visible=this.flare.visible=this.core.visible=this.bolts.visible=t>0,this.core.scale.setScalar(1.1+2.84*(1-t**4)),this.core.material.opacity=t**2,this.glow.scale.setScalar(16+12*(1-t)),this.glow.material.opacity=1.6*t,this.flare.scale.set(34-18*t,.72+1.6*t,1),this.flare.material.opacity=2*t,this.bolts.scale.setScalar(2.4+7.6*(1-t**3)),this.bolts.material.opacity=t*(.7+.3*Math.cos(e*107));for(let[t,n]of this.rings.entries()){let r=L.clamp((e-t*.042)/.38,0,1);n.visible=r>0&&r<1,n.scale.setScalar((11.4-1.26*t)*(1-(1-r)**3)),n.material.opacity=(1-r)**1.4}this.sparks.update(e),this.chips.update(e)}},n8=Math.PI,r8=.45,i8=.72,a8=.42,o8=.62;function s8(e,t,n){return L.smoothstep(e,t,n)}var c8=class extends K{bottle=new K;capsule=new K;grenade=Tb.clone();nozzle=new K;spray=new K;swallowPulse=new K;sprayPuffs=[];capsuleMaterial;bottleMaterial;constructor(){super(),this.name=`medicine-prop`,this.bottle.name=`nasal-spray-bottle`,this.capsule.name=`oral-capsule`,this.nozzle.name=`spray-nozzle`,this.spray.name=`fine-mist`,this.swallowPulse.name=`swallow-pulse`,this.bottleMaterial=new Td({color:0xc66b2e,roughness:.28,metalness:.03,transparent:!0,opacity:.92});let e=new Td({color:0xf5ead1,roughness:.72}),t=new Td({color:0xe8e6dc,roughness:.5}),n=new G(new Su(.025,.028,.105,16),this.bottleMaterial);n.name=`bottle-body`,n.position.y=-.008,this.bottle.add(n);let r=new G(new Su(.012,.025,.018,16),this.bottleMaterial);r.name=`bottle-shoulder`,r.position.y=.054,this.bottle.add(r);let i=new G(new Su(.0285,.0285,.046,16,1,!0),e);i.name=`bottle-label`,i.position.y=-.012,this.bottle.add(i);let a=new G(new Su(.008,.009,.018,12),t);a.name=`nozzle-neck`,a.position.y=.071,this.nozzle.add(a);let o=new G(new Su(.0025,.0028,.041,10),t);o.name=`nozzle-stem`,o.position.y=.098,this.nozzle.add(o);let s=new G(new Su(.0046,.0036,.009,10),t);s.name=`nozzle-tip`,s.position.y=.123,this.nozzle.add(s),this.bottle.add(this.nozzle);let c=new U({color:0xb73724,toneMapped:!1}),l=new G(new rs(.003,.022,.001),c),u=new G(new rs(.016,.003,.001),c);l.position.set(0,-.012,.0285),u.position.set(0,-.012,.0285),this.bottle.add(l,u),this.capsuleMaterial=new Td({color:0xf4e8cc,roughness:.42});let d=new G(new xu(.0062,.017,6,12),this.capsuleMaterial);d.name=`capsule-body`,this.capsule.add(d);let f=new G(new Su(.0065,.0065,.0022,12),new Td({color:0xd74932,roughness:.48}));f.name=`capsule-band`,f.position.y=.001,this.capsule.add(f);let p=new U({color:0xd7f5ff,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let e=0;e<7;++e){let t=new G(new Sd(.0014+e%3*35e-5,6,4),p.clone());t.name=`mist-${e}`,this.sprayPuffs.push(t),this.spray.add(t)}let m=new U({color:0xf2b6a1,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});for(let e=0;e<2;++e){let t=new G(new Cd(.009+e*.003,9e-4,6,16),m.clone());t.name=`swallow-ring-${e}`,t.rotation.x=n8/2,this.swallowPulse.add(t)}this.add(this.bottle,this.capsule,this.grenade,this.spray,this.swallowPulse),this.pose(null,0)}pose(e,t){let n=L.clamp(Number.isFinite(t)?t:0,0,1),r=e===`nasal`,i=e===`oral`;if(this.bottle.visible=r,this.grenade.visible=e===`grenade`&&n<.5,this.capsule.visible=i&&n<.62,this.swallowPulse.visible=i&&n>=.42,r){let e=s8(n,.43,.53)*(1-s8(n,.62,.7));this.nozzle.position.y=-.008*e;let t=s8(n,r8,.54)*(1-s8(n,.63,i8));this.spray.visible=t>.002;for(let[e,n]of this.sprayPuffs.entries()){let r=e*2.399+.3,i=.004+.036*t*(.45+e/this.sprayPuffs.length);n.position.set(Math.cos(r)*i*(.6+e*.05),.128+i*(.8+e%3*.18),Math.sin(r)*i*(.6+e*.05)),n.scale.setScalar(.65+1.45*t*(.7+e/this.sprayPuffs.length)),n.visible=this.spray.visible,n.material.opacity=.7*t*(1-e/(this.sprayPuffs.length*1.5))}}else{this.nozzle.position.y=0,this.spray.visible=!1;for(let e of this.sprayPuffs)e.visible=!1}let a=i?s8(n,a8,o8):0;this.capsule.scale.setScalar(Math.max(.001,1-a)),this.capsule.position.y=i?.004*a:0;let o=i?s8(n,.57,.66)*(1-s8(n,.78,.86)):0;this.swallowPulse.scale.setScalar(.7+o*2.2),this.swallowPulse.position.y=.005+o*.008;for(let e of this.swallowPulse.children){let t=e.material;t.opacity=o*.62}}},l8=Math.PI,u8=1186082,d8=2238770,f8=3424332,p8=6846598,m8=0xabb8bd,h8=0xe7e8da,g8=0xff5125,_8=0xd39a49,v8=class{positions=[];colors=[];loft(e,t,n,r,i,a,o,s=0){let c=new H(a),l=(e,t,n)=>{this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);let{r,g:i,b:a}=c;this.colors.push(r,i,a,r,i,a,r,i,a)},u=[];for(let[a,c,d]of i){let i=e.clone().addScaledVector(t,a),f=(e,t)=>i.clone().addScaledVector(n,e).addScaledVector(r,t),p=Math.min(s,c*.95,d*.95),m=o?Array.from({length:o},(e,t)=>{let n=(t+.5)*2*l8/o;return f(c*Math.cos(n),d*Math.sin(n))}):p?[f(-c+p,-d),f(c-p,-d),f(c,-d+p),f(c,d-p),f(c-p,d),f(-c+p,d),f(-c,d-p),f(-c,-d+p)]:[f(-c,-d),f(c,-d),f(c,d),f(-c,d)];if(u.length)for(let e=0;e<m.length;++e){let t=(e+1)%m.length;l(u[e],u[t],m[t]),l(u[e],m[t],m[e])}else for(let e=2;e<m.length;++e)l(m[0],m[e],m[e-1]);u=m}for(let e=2;e<u.length;++e)l(u[0],u[e-1],u[e])}box(e,t,n,r,i,a,o,s=0,c){let l=new z(1,0,0),u=new z(0,1,0),d=new z(0,0,a);if(c){let e=new _i(...c);l.applyEuler(e),u.applyEuler(e),d.applyEuler(e)}let f=new z(e,t,n).addScaledVector(d,-.5),p=r/2,m=i/2,h=Math.min(s*.48,p*.45,m*.45,a*.21);this.loft(f,d,l,u,h?[[0,p-h,m-h],[h/a,p,m],[1-h/a,p,m],[1,p-h,m-h]]:[[0,p,m],[1,p,m]],o,0,s)}form(e,t,n,r,i=10){let a=new z(...e),o=new z(...t).sub(a),s=o.clone().normalize(),c=Math.abs(s.x)<.95?new z(1,0,0):new z(0,1,0);c.addScaledVector(s,-c.dot(s)).normalize(),this.loft(a,o,c,s.clone().cross(c),n,r,i)}rod(e,t,n,r,i=10){this.form(e,t,[[0,n,n],[1,n,n]],r,i)}barrel(e,t,n,r,i,a=0){this.rod([a,e,t-r/2],[a,e,t+r/2],n,i,12)}pad(e,t,n,r,i){this.form(e,t,[[0,n*.57,r*.57],[.18,n*.94,r*.94],[.53,n,r],[.87,n*.87,r*.87],[1,n*.5,r*.5]],i,8)}screw(e,t,n,r=.32){this.rod([e+.08,t,n],[e-.09,t,n],r,p8,8),this.rod([e-.09,t,n],[e-.11,t,n],r*.51,u8,6)}mesh(e){let t=new go;return t.setAttribute(`position`,new W(this.positions,3)),t.setAttribute(`color`,new W(this.colors,3)),t.computeVertexNormals(),new G(t,e)}};function y8(e,t,n,r,i,a,o=!1){if(typeof document>`u`)return;let s=document.createElement(`canvas`);s.width=512,s.height=112;let c=s.getContext(`2d`);if(!c)return;c.fillStyle=[`#ff5224`,`#e84232`,`#e7ab45`][t],c.fillRect(0,8,96,96),c.fillStyle=`#f1f2e6`,c.fillRect(15,45,66,22),c.fillRect(37,23,22,66),c.font=`900 76px "Microsoft YaHei", sans-serif`,c.fillText([`舍曲林`,`碳酸锂`,`对乙酰氨基酚`][t],116,83,268),c.fillRect(400,21,108,5);for(let e=0;e<14;e++)c.fillRect(401+e*8,36,2+e*7%5,49);let l=new vu(s);l.colorSpace=ht,l.anisotropy=4;let u=new G(new bd(a,a*112/512),new U({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}));u.position.set(n,r,i),o||(u.rotation.y=-l8/2),e.add(u)}function b8(e,t,n,r,i=2.9){e.box(0,t,n+(r-1)*.61,i-.55,.56,r*.61,u8,.12);for(let a=0;a<r;a++)e.box(0,t+.29,n+a*.61,i,.42,.39,f8,.12)}function x8(e,t,n){let r=[-.28,0,0];if(e.box(0,-9.1,8.1,4.1,12,5.6,d8,.84,r),e.box(0,-9.5,8.25,4.3,8.5,4.9,u8,.52,r),e.box(0,-14.4,9.6,4.6,1.5,6.4,f8,.37,r),e.box(0,-6.55,2.55,1.35,.61,6.8,u8,.14),e.box(0,-5,-.7,1.3,3.5,.65,u8,.12,[.17,0,0]),e.rod([0,-3.2,2.9],[0,-5.45,1.9],.34,p8,7),e.box(0,-.5,13.35,5.7,5.5,2.3,u8,.68),e.barrel(-.5,19.5,2.15,13,f8),t===0){e.barrel(-.5,15.2,2.38,.85,p8),e.barrel(-.5,16.1,2.32,.77,g8),e.box(0,-1.3,26.4,5.5,6.5,17,n,.87),e.box(-2.72,-1.3,25.4,.22,1.5,11,u8,.1);for(let t=0;t<5;++t)e.box(-2.87,-1.28,21+1.6*t,.13,.62,.68,p8)}else e.box(0,-1.4,24,5.6,6.4,20,n,1),e.box(-2.8,-1.4,25,.26,3,14,d8,.12);e.box(0,1.55,26.4,5.94,2.5,15.6,d8,.77),e.box(0,2.6,26.4,4.2,.57,14,f8,.27),e.box(0,-2,34.3,6.3,10.6,2.4,u8,.69)}function S8(e,t,n,r){e.box(0,n,t,3.4,.85,2,d8,.22);for(let r of[-1,1])e.box(r*1.25,n+.96,t,.49,2.46,1.23,f8,.18,[0,0,-r*.16]);e.box(0,n+.85,t,.5,1.33,.57,u8,.12),e.box(0,n+1.4,t+.3,.36,.42,.1,r)}function C8(e,t){e.box(0,4.34,.25,5.65,1.1,8.1,u8,.29),e.box(0,5.07,.5,5.2,1.1,7.5,f8,.29),e.box(0,5.56,1.75,4.7,.53,4.6,d8,.2),e.box(0,5.85,2.2,1.47,.34,1.7,u8,.12);for(let t of[-1,1])e.box(t*2.35,7.02,-1.8,.72,4.51,2.8,d8,.24),e.box(t*2.29,7.05,-.39,.28,4.2,.13,p8,.04),e.box(t*2.08,9.02,-1.8,.83,1.35,2.75,d8,.2,[0,0,t*.76]);e.box(0,9.36,-1.8,4.26,.79,2.8,f8,.22),e.box(0,9.27,-.39,3.95,.21,.13,p8,.05),e.rod([-2.4,5.55,1.9],[-3.42,5.55,1.9],1.08,u8,12),e.screw(-3.42,5.55,1.9,.77),e.screw(-2.85,4.36,-2.38,.41),e.box(-1.55,5.03,4.27,.91,.26,.1,g8);for(let t=0;t<3;++t)e.box(.86+.45*t,5.06,4.27,.22,.34,.1,h8);let n=new G(new bd(4.2,3.74),new U({color:5491173,transparent:!0,opacity:.16,depthWrite:!1}));n.position.set(0,7.15,-1.3),t.add(n)}function w8(e,t,n){let r=5401733,i=8493482,a=3426655;x8(e,0,a),e.box(0,-2.31,1.3,5.84,3.71,22.9,a,.65),e.box(0,.75,0,6.54,5.04,26,r,.83),e.box(0,2.36,.27,5.75,2.05,25.15,i,.62),e.box(-3.27,-.15,3.35,.24,2.95,12.76,a,.11),y8(n,0,-3.407,-.09,3.25,11.3),e.box(-3.28,1.82,1.4,.12,.21,16.82,h8);for(let t of[10.4,11.3])e.box(-3.3,.16,t,.15,3.62,.47,h8,0,[.28,0,0]);e.box(-3.28,.18,-8.55,.25,1.88,8.35,u8,.11),e.box(-3.44,.16,-8.76,.13,1.14,6.7,p8,.06),t.box(-3.99,.16,-5.9,1.45,1.13,2.55,d8,.27),t.box(-4.69,.16,-5.9,.24,.74,1.66,g8,.07),e.screw(-3.27,1.73,-10.85),e.screw(-3,-2.85,8.25,.43),e.screw(-3.05,-2.89,3.5,.65),e.box(-3.42,-2.51,4.49,.5,.6,2.49,d8,.14,[-.35,0,0]),e.box(-3.73,-2.26,5,.14,.29,.62,g8,0,[-.35,0,0]),e.box(0,-3.68,-6.75,6.32,4.73,11.16,r,.57),e.box(0,-5.86,-6.75,6.62,.88,11.42,i,.22),e.box(-3.18,-3.64,-6.75,.13,.34,9.63,h8),e.box(-3.22,-4.38,-10.35,.12,.43,2.53,g8),e.box(-2.54,-6.46,-8.53,3.28,2.12,10.94,a,.52),e.box(-8.15,-4.44,-13.21,11.18,8.78,1.02,r,.32),e.box(-8.54,-11.13,-6.13,14.29,1,6.7,u8,.35),e.box(-8.21,-11.07,-2.77,12.92,.64,.37,g8,.12),e.box(-2.2,-8.28,-6.68,3.21,6.52,9.08,r,.46);for(let t=0;t<5;++t)e.box(-3.18-.37*t,-3.7-.83*t,-10.41+t*1.6,1.29,6.7,1.01,i,.19);e.box(0,-.05,-26.63,5.71,6.19,27.5,a,.93),e.box(0,.84,-26.73,5.99,4.6,26.33,r,.81),e.box(0,2.54,-26.69,5.45,1.35,26.53,i,.58);for(let t=0;t<8;t++){let n=-37.46+3.09*t;e.box(-3,1.13,n,.12,1.21,2.13,u8,.05,[.19,0,0]),e.box(-3.08,.6,n,.09,.13,1.82,p8),e.box(-1.76,3.22,n,.65,.09,2.05,f8)}e.box(-3.01,-.71,-26.53,.13,.24,23.36,h8);for(let t of[-38.8,-14.67])e.screw(-3.02,-.05,t);e.box(0,0,-40.18,5.86,6.17,1.34,d8,.75),e.box(0,0,-39.11,5.91,6.24,.83,g8,.76),b8(e,3.4,-38.32,83),S8(e,-40.2,3.25,g8),C8(e,n),e.barrel(0,-46.6,1.31,12.8,f8),e.barrel(0,-42.1,1.74,2.45,u8),e.barrel(0,-50.28,1.62,.76,m8),e.barrel(0,-53.54,1.88,6.16,d8);for(let t of[-52.4,-54.27,-56.1])e.barrel(0,t,2.04,.89,f8)}function T8(e,t,n){let r=0xbc2924,i=0xf64a2e,a=3356992;x8(e,1,4011315),e.box(0,-.94,.38,6.21,7.14,25.61,a,1.03),e.box(0,1.67,-.37,5.63,2.46,23.14,f8,.78),e.box(-3.11,-.8,-5.87,.16,3.15,10.85,u8,.06),e.box(-3.18,-.7,-6.03,.11,2.46,9.72,p8,.04),e.box(-3.28,-.61,-8.56,.16,1.76,3.35,d8,.07),e.box(-3.29,.24,-2.97,.16,.36,3.6,m8),e.screw(-3.19,-3.26,-3.55,.41),e.screw(-3.16,-3.41,7.11,.45),y8(n,1,-3.14,-.52,5.64,10.11),e.box(0,-.66,-12.28,6.26,7.06,1.72,u8,.93),e.box(0,-.66,-13.24,6,6.95,.56,r,.92),e.barrel(.29,-37.4,1.95,49.5,f8),e.barrel(-3.56,-36.32,1.72,47,d8),e.barrel(-3.56,-58.79,2.01,2.8,p8),e.barrel(.29,-61.1,2.31,4.9,u8),e.barrel(.29,-60.58,2.37,.75,i),e.barrel(.29,-62.45,2.42,.61,f8),e.box(0,-1.42,-54.3,4.61,8.24,2.7,a,1.18),e.screw(-2.39,-1.5,-54.3,.53),e.box(0,.86,-31.85,4.55,3.62,36.85,d8,1.23);for(let t=0;t<11;++t){let n=-47.9+3.08*t;for(let t of[-1,1])e.box(1.29*t,2.54,n,1.08,.25,2.05,u8,.1,[0,0,-t*.51]);e.box(-2.27,.75,n,.13,.99,1.86,u8,.05)}e.box(0,2.68,-31.88,1.28,.29,37.19,p8,.14),e.box(0,2.87,-31.88,.56,.14,37.17,a),e.box(0,2.87,-54.4,1.5,1.1,2.18,f8,.19),e.barrel(3.66,-54.4,.48,2.03,i),e.barrel(-3.16,-17.89,.54,10.46,m8,-1.94),t.box(0,-3.09,-31.92,6.75,5.59,21.46,r,1.18),t.box(0,-3.59,-31.92,6.9,4.68,20.18,8001819,1.05);for(let e=0;e<14;++e)t.box(0,-3.09,-40.99+e*1.39,7.46,6.06,.96,e%3==1?0xd2311e:r,1.04);for(let e of[-42.33,-21.57])t.box(0,-3.14,e,7.74,6.44,1.35,i,1.08);b8(e,3,-9.9,26,3.36),e.box(0,3.94,5.02,5.08,1.21,3.14,d8,.38);for(let t of[-1,1])e.box(t*1.64,4.69,5.44,1.65,2.34,1.73,f8,.37),e.box(t*1.31,5.09,6.31,.66,.43,.1,h8);e.box(-6.22,-1.81,-8.61,7.76,8.42,1.31,a,.35),e.box(-6.23,-5.53,-6.51,7.79,1.36,5.24,d8,.33);for(let t of[-5,-8.49])e.rod([t,-5.64,-6.28],[t,-4.56,-6.28],1.69,p8,16),e.rod([t,-4.54,-6.28],[t,-4.51,-6.28],1.44,u8,16)}function E8(e,t,n){let r=6713435,i=4344895;x8(e,2,i),e.box(0,-.96,-1.1,8.39,7.74,29.18,i,.79),e.box(0,2.34,-1.26,8.79,1.4,29.13,d8,.37),e.box(0,3.11,-1.26,8.68,2.07,27.91,r,.61),e.box(0,4.1,-1.95,7.52,.84,24.83,9806216,.36);for(let t of[-2.54,2.54])e.box(t,4.52,-2.45,.98,.58,22.6,r,.24);for(let t of[-9.23,-7.72,-6.21,-4.7])e.box(0,4.55,t,3.44,.18,.68,i,.07);e.box(-4.23,-.15,5.33,.24,3.3,13.14,r,.1),y8(n,2,-4.37,-.04,5.38,11.35),e.box(-4.31,-2.82,4.67,.3,1,14.8,u8,.13),t.rod([-4.3,-2.8,2.61],[-6.72,-2.8,2.61],.48,m8,8),t.rod([-5.87,-2.8,2.61],[-7.4,-2.8,2.61],.96,f8,8),e.screw(-4.4,3.2,9.33,.44),e.screw(-4.4,3.2,-12.68,.44),e.box(0,4.13,10.68,6.52,1.69,3.91,f8,.34),e.box(0,5.33,8.32,5.67,1.61,4.63,u8,.34);for(let t of[-1,1])e.box(2.08*t,6.15,8.83,1.22,3.98,3.17,i,.44),e.box(2.08*t,7.14,10.44,.44,.72,.18,h8);e.rod([-3.77,5.32,8.05],[3.77,5.32,8.05],.72,f8,12),e.screw(-3.8,5.32,8.05,.57),e.box(0,2.99,12.36,4.14,1.98,2.4,p8,.4),e.box(0,3.26,13.58,2.49,.49,.12,0xf2b644),e.box(-7.35,4.12,-8.03,11.51,2.05,7.85,i,.53),e.box(-8.87,4.73,-8.03,8.18,1.03,6.55,r,.34),e.rod([-10.35,2.48,-8.03],[-10.35,3.75,-8.03],4.21,d8,24),e.rod([-10.35,2.32,-8.03],[-10.35,2.68,-8.03],4.34,_8,24),e.box(0,-.58,-24.64,6.96,7.23,18.77,i,1.07),e.box(0,.43,-26.26,6.75,5.74,21.33,r,1.26);for(let t=0;t<6;++t){let n=-34.52+t*3.28;e.box(-3.4,.91,n,.19,1.64,2.2,u8,.09),e.box(0,3.33,n,3.86,.15,2.23,d8,.07)}for(let t of[-31.93,-17.84])e.rod([2.75,1.4,t],[4.79,7.51,t],.55,f8);e.barrel(7.54,-24.89,1.03,15.16,d8,4.78);for(let t=0;t<11;++t)e.barrel(7.54,-30.87+1.2*t,1.14,.52,f8,4.78);e.barrel(0,-44.14,1.83,16.58,f8),e.barrel(-3.08,-40.77,1.15,15.77,d8),e.box(0,-.17,-46.94,5.32,7.31,3.87,i,.91);for(let t of[-1,1])e.rod([t*2.54,-2.86,-46.92],[t*4.39,-4.12,-34.06],.67,f8),e.box(t*4.39,-4.12,-34,1.29,2.46,3.87,d8,.37);S8(e,-46.91,3.58,0xffba3e),e.barrel(0,-50.17,2.25,.84,m8),e.barrel(0,-54.01,2.53,6.43,d8);for(let t=0;t<4;++t)e.barrel(0,-51.64-t*1.68,2.71,.84,f8)}function ex(e,t){let n=new v8,r=0xeaffff,i=5487080,a=2779029,o=0xb9e1ee;n.box(0,0,11,2.7,3.1,15,1714754,.42);for(let e=0;e<6;e++)n.box(0,0,5.9+e*2.1,2.95,3.35,.66,e%2?2966624:a,.16);n.box(0,0,3.1,10.4,1.65,2.4,o,.36),n.box(0,0,1.8,4.4,3.2,1.6,i,.3),n.form([0,0,1],[0,.42,-104],[[0,1.2,2.95],[.07,1.62,3.15],[.36,1.12,2.4],[.68,.7,1.55],[.88,.34,.78],[1,.015,.015]],9433087,6),n.form([0,.78,.2],[0,.8,-93],[[0,.34,.84],[.4,.27,.58],[.8,.12,.27],[1,.01,.01]],r,4),n.form([-1.72,-.1,0],[-.72,-.22,-62],[[0,.7,.64],[.45,.5,.42],[1,.025,.025]],i,5),n.form([1.72,-.1,0],[.72,-.22,-62],[[0,.7,.64],[.45,.5,.42],[1,.025,.025]],i,5),n.form([0,-.56,-3],[0,-1.05,-74],[[0,.56,.66],[.5,.36,.4],[1,.02,.02]],a,5);for(let e of[-24,-47,-70])n.form([-1.42,0,e],[-2.05,.05,e-13],[[0,.42,.36],[.5,.26,.22],[1,.02,.02]],r,4),n.form([1.42,0,e],[2.05,.05,e-13],[[0,.42,.36],[.5,.26,.22],[1,.02,.02]],r,4);n.box(0,0,18,1.4,1.7,2.4,o,.22),e.add(n.mesh(t));let s=new G(new Cu(3.4,103,4,1,!0).rotateX(-Math.PI/2).translate(0,.1,-50.5),new U({color:0x9ff6ff,transparent:!0,opacity:.2,blending:2,depthWrite:!1,toneMapped:!1,side:2}));s.name=`blade-glow`,e.add(s)}function tx(e,t,n){e.form(t,n,[[0,3.35,3.57],[.2,4.22,4.19],[.24,4.9,4.85],[.32,5.75,5.44],[.36,5.31,5.05],[.44,6.05,5.72],[.53,5.68,5.44],[.63,6.52,6.17],[.72,6.21,5.91],[.87,7.12,6.75],[1,7.56,7.31]],0xe9ece6,12),e.form(t,n,[[.01,3.88,3.81],[.035,4.27,4.2],[.18,4.53,4.47],[.21,4.2,4.13]],u8,12),e.form(t,n,[[.06,4.48,4.4],[.078,4.71,4.64],[.154,4.82,4.75],[.166,4.62,4.55]],4216430,16),e.form(t,n,[[.125,4.84,4.78],[.146,4.88,4.81]],0xe3a44b,16),e.form(t,n,[[.205,4.66,4.59],[.25,5.22,5.15]],0xc3d6e2,16),e.form(t,n,[[.256,5.32,5.24],[.27,5.45,5.33]],0xfafcff,16)}function nx(e=!0){let t=new v8;e&&tx(t,[-6.53,-6.42,5.4],[-32,-25,28.6]),t.pad([-7.21,-6.8,6.78],[-3.87,-3.21,-3.72],3.27,3.34,d8),t.pad([-6.94,-5.92,5.18],[-6.53,-3.59,-1.83],1.27,2.22,u8);for(let e=0;e<4;++e){let n=-3.23+e*1.84,r=-4.25-.17*e;t.pad([-5.38,r+1.08,n],[-3.19,r-1.36,n],1.14,1.01,2962494),t.pad([-3.66,r-1.19,n],[2.09,r-1.26,n],1.14,.99,u8),t.pad([1.58,r-1.48,n],[3.65,r+1.65,n-.23],1.09,.94,d8),t.pad([3.39,r+.96,n],[3.11,r+3.31,n-.38],.92,.92,3094080)}t.pad([-6.18,-4.48,3.24],[-4.82,-.32,-1.48],1.96,1.84,3620681),t.pad([-5.11,-.77,-.68],[-3.97,.33,-5.14],1.41,1.29,d8),t.pad([-5.32,-.04,-1.34],[-4.6,.59,-4.33],1.07,.85,4344404),t.pad([-6.39,-2.89,2.66],[-5.68,-.89,.14],1.09,1.39,u8);for(let e=0;e<3;e++)t.box(-7.43,-3.07-e*.44,.91+1.26*e,1.41,2.24,.83,f8,.29,[.28,-.19,.33]);return t.pad([-7.91,-2.46,.12],[-7.99,-3.85,4.19],.19,.22,_8),e&&(t.box(-10.31,-5.44,10.51,3.62,1.18,5.62,u8,.41,[.52,-.84,.16]),t.box(-10.43,-4.89,10.81,2.58,.27,3.77,p8,.13,[.52,-.84,.16]),t.box(-10.48,-4.71,10.91,2.06,.19,3.22,d8,.09,[.52,-.84,.16]),t.box(-10.51,-4.57,11,.46,.14,2.27,_8,.07,[.52,-.84,.16])),t}function rx(e=!0){let t=new v8;e&&tx(t,[3.08,-8.31,13.58],[30.18,-13.09,26.07]),t.pad([3.85,-8.76,14.71],[1.02,-7.37,7.58],4.47,4.16,d8),t.pad([.84,-8.81,14.62],[-2.17,-6.25,8.35],2.49,2.96,3423045),t.pad([-1.01,-7.13,14.74],[-2.97,-5.64,10.58],1.61,1.15,u8);for(let e=0;e<3;e++){let n=-2.18-.46*e,r=-6.16+.39*e,i=13.95-.95*e;t.pad([n-.73,r-.79,i],[n+.73,r+.79,i],.43,.41,f8)}t.pad([-2.12,-6.68,9.84],[-3.65,-4.65,6.67],1.86,1.63,d8),t.pad([-3.51,-4.81,7.36],[-3.71,-4.46,3.42],1.21,1.29,3291460),t.pad([-4.06,-4.35,6.38],[-4.11,-4.09,3.94],.9,.79,f8);for(let e=0;e<3;++e){let n=5.27+e*.55,r=-7.33-1.91*e;t.pad([3.72,r,n+4.29],[2.13,r,n],1.17,1.02,u8),t.pad([2.57,r,n],[-1.63,r,n-.48],1.08,1,3291718),t.pad([-1.15,r,n-.41],[-2.35,r,n+2.12],1.07,1.04,d8)}return t.pad([3.64,-5.62,8.07],[2.57,-4.82,1.99],1.22,1.03,d8),t.pad([2.76,-4.85,2.48],[-.41,-5.23,1.11],1.03,.96,3488837),t.pad([5.61,-7.63,11.79],[4.37,-6.47,7.37],.28,.21,_8),t}function ix(e=1){let t=new v8;t.pad([e*3.8,-4.7,.7],[e*2.6,-.7,-.45],2.87,2.32,3160391),t.pad([e*3.6,-2.1,.6],[e*1.38,.52,1.12],1.02,1.05,4608093),t.pad([e*1.38,.52,1.12],[e*.4,1.96,.98],.82,.92,3160391);for(let n=0;n<4;++n){let r=2.05-n*1.37,i=e*(.12+.19*n);t.pad([e*3.6,r-1.8,-.76],[e*2.2,r-.35,-1.36],.91,.77,3950164),t.pad([e*2.2,r-.35,-1.36],[i,r,-.8],.78,.71,2700099)}return t}function ax(e,t=1){let n=new K;n.name=t<0?`medicine-left-hand`:`medicine-right-hand`;let r=new v8;tx(r,[t*3.8,-4.2,.7],[t*19,-20,13]);let i=r.mesh(e);i.name=`white-lab-coat-sleeve`;let a=ix(t).mesh(e);return a.name=`medicine-visible-hand`,n.add(i,a),n}function ox(e,t,n,r,i,a){e.x=L.lerp(e.x,n.position.x+r,t),e.y=L.lerp(e.y,n.position.y+i,t)-4*Math.sin(t*l8),e.z=L.lerp(e.z,n.position.z+a,t)}function sx(e,t){let n=new v8,r=new v8;n.box(0,0,0,10.32,6.88,.36,7115694,.37),n.box(0,0,.19,10.11,6.68,.11,0xd2e4ed,.31),n.box(0,2.43,.26,9.87,1.56,.08,1331872,.11),n.box(0,1.52,.26,9.82,.14,.08,3786990);for(let e of[-2.36,0,2.36])n.box(e,-.85,.26,.045,4.44,.03,8821932);r.form([0,0,.31],[0,0,.95],[[0,.94,.84],[.55,.93,.83],[.93,.81,.72],[1,.69,.61]],0xfff9ec,16),r.box(0,0,.96,1.38,.087,.025,9546177,0,[0,0,.37]);let i=Array.from({length:8},(e,t)=>{let r=(t%4-1.5)*2.36,i=.3-Math.floor(t/4)*2.19;return n.form([r,i,.24],[r,i,.34],[[0,1.08,1],[1,1,.91]],5536153,16),new V().makeTranslation(r,i,0)}),a=n.mesh(t),o=r.mesh(t),s=Array.from({length:5},()=>{let n=new K,r=new ml(o.geometry,t,8);return i.forEach((e,t)=>r.setMatrixAt(t,e)),n.add(a.clone(),r),y8(n,0,0,2.43,.32,6.63,!0),e.add(n),{plate:n,pills:r}});return(e,t,n,r)=>{let i=pb(e),a=Math.min(4,Math.floor(i)),o=i>0;for(let[n,{plate:r,pills:c}]of s.entries()){c.count=o?8:L.clamp(t-n*8,0,8),r.visible=o?n<=a:n===0||c.count>0;let s=o?1-hx(i-n,0,.65):hx(e,0,.12);r.position.set(-8.4-n*.41-s*9,-3.78-n*.85-s*10,-11.41+n*1.53+s*4),r.rotation.set(-.23,-.22,.32*s,`YXZ`)}let c=a<4?hx(i-a,.65,1):0;ox(n,r,s[a].plate,-1.3-9.41*c,.56-10.85*c,-1.1+5.53*c)}}function cx(e,t){let n=new v8;n.form([0,-3.36,0],[0,-.26,0],[[0,1.22,1.22],[.1,1.43,1.43],[1,1.43,1.43]],0xe62c20,16),n.form([0,-.26,0],[0,3.38,0],[[0,1.48,1.48],[.61,1.48,1.48],[.82,1.29,1.29],[.95,.83,.83],[1,.34,.34]],0xfff6e3,16),n.rod([0,-3.36,0],[0,-2.87,0],1.5,_8,16),n.rod([0,-.37,0],[0,-.22,0],1.49,9512990,16),n.box(0,1,1.46,1.53,.49,.06,0xd92920),n.box(0,1,1.46,.49,1.53,.06,0xd92920);let r=n.mesh(t);r.name=`lithium-shell`;let i=[r,r.clone()];return e.add(...i),(e,t,n,r)=>{let a=hx(e,.18,.76)*(i.length-t);for(let[e,n]of i.entries()){n.visible=e<t+a;let r=1-hx(t+a-e,0,.85);n.position.set(-5-3.49*e-9*r,-1.21+5*r,-6.28+7*r),n.rotation.z=.68*r}let o=Math.min(i.length-1,t+Math.floor(a));ox(n,r,i[o],-2.6,.1,.34)}}function lx(e){if(typeof document>`u`)return;let t=document.createElement(`canvas`);t.width=1024,t.height=256;let n=t.getContext(`2d`);if(!n)return;n.fillStyle=`#fff6da`,n.fillRect(0,0,1024,256),n.fillStyle=`#c13e16`,n.fillRect(0,0,1024,28),n.fillRect(0,208,1024,48),n.fillRect(239,73,99,32),n.fillRect(272,40,33,98),n.fillStyle=`#142738`,n.font=`900 88px "Microsoft YaHei", sans-serif`,n.fillText(`对乙酰氨基酚`,356,119,433),n.font=`bold 46px monospace`,n.fillText(`ACETAMINOPHEN`,245,184,350),n.fillStyle=`#bd4516`,n.font=`900 70px Arial`,n.fillText(`100`,626,190);let r=new vu(t);r.colorSpace=ht,r.anisotropy=4;let i=new G(new Su(5.77,5.77,5.6,32,1,!0,-2.35,4.2),new U({map:r,toneMapped:!1}));i.position.y=-6.24,e.add(i)}function ux(e,t){let n=new K,r=new v8,i=new v8,a=new v8;r.rod([0,-.46,0],[0,2.39,0],4.63,0xfffbed,32);for(let e=0;e<36;e++){let t=2*l8*e/36;r.box(4.63*Math.sin(t),1,4.63*Math.cos(t),.28,2.38,.22,0xe1e3da,.06,[0,t,0])}r.rod([0,-.83,0],[0,-.48,0],4.25,0xffc14e,32),r.rod([0,-14.39,0],[0,-13.75,0],5.56,0x9f4212,32),i.form([0,-14.17,0],[0,-.66,0],[[0,5.34,5.34],[.05,5.7,5.7],[.79,5.7,5.7],[.86,5.49,5.49],[.94,4,4],[1,3.91,3.91]],0xff850e,32),a.pad([-1,0,0],[1,0,0],.78,.73,0xfff8df);let o=new ml(a.mesh(t).geometry,t,mb[2].mag),s=new V,c=new _i;for(let e=0;e<o.count;++e){let t=Math.floor(e/17),n=e%17,r=n<10?4.12:n<16?2.1:0,i=(n<10?n/10:(n-10)/6)*2*l8+.34*t;s.makeRotationFromEuler(c.set(0,i,.32*Math.sin(13*i),`YXZ`)),s.setPosition(r*Math.sin(i),-12.93+1.7*t,r*Math.cos(i)),o.setMatrixAt(e,s)}return n.add(r.mesh(t),o,i.mesh(new Td({vertexColors:!0,transparent:!0,opacity:.55,roughness:.22,depthWrite:!1}))),lx(n),e.add(n),(e,t,r,i)=>{let a=e>=.48,s=a?1-hx(e,.48,.78):hx(e,.2,.48),c=a?1-hx(e,.77,.85):hx(e,.13,.23);n.position.set(-10.35-(a?12:5)*s,-51*s,-8.03+s*4),n.rotation.set(.25*s,(a?-1:1)*c,-.42*s),o.count=a?mb[2].mag:t,ox(r,i,n,-2.2,-7,0)}}function dx(e,t,n){let r=new K,i=new v8,a=new v8;if(e===3){ex(r,t);let n=new sa;return r.userData.blade=!0,{id:e,root:r,load:(e,t,n,r)=>{},slide:n,muzzle:0,support:0}}[w8,T8,E8][e](i,a,r);let o=[sx,cx,ux][e](r,n),s=a.mesh(t);return r.add(i.mesh(t),s),{id:e,root:r,load:o,slide:s,muzzle:[-56.62,-63.55,-57.22][e],support:[-26.2,-29.7,-27.2][e]}}var fx=[{x:0,y:-7.15,z:-41.5,rx:0,ry:0,rz:0},{x:0,y:-5.08,z:-40,rx:0,ry:0,rz:0},{x:0,y:-5.05,z:-41.5,rx:0,ry:0,rz:0},{x:0,y:-8.4,z:-43,rx:0,ry:0,rz:-.12}];function px(e,t,n,r,i,a=!0){let o=e.id,s=yx(n,0,.18,.84,.98);if(o===3){e.slide.position.z=0,t.position.set(-.6,-2,10.2),t.rotation.z=-.28;return}let c=o===0?yx(n,.88,.92,.93,.99):yx(n,.78,.86,.87,.96),l=o===1?7.8*Math.max(c,yx(i,.11,.24,.27,.43)):0;e.slide.position.z=o===1?l:4.46*Math.max(c,yx(i,0,.027,.032,.084)),t.position.set(0,o===1?-1.92:o===2?-.72:0,e.support+l),a&&e.load(n,r,t.position,s),t.rotation.z=-.21*s}function mx(){let e=new Uint8Array(65536);for(let t=0;t<128;++t)for(let n=0;n<128;++n){let r=(n+.5)/128*2-1,i=(t+.5)/128*2-1,a=Math.hypot(r,i),o=Math.atan2(i,r),s=.33+Math.max(0,Math.cos(7*o+.66*Math.sin(3*o)))**8*(.46+.17*Math.sin(4*o))+.08*Math.cos(5*o),c=Math.max(0,1-a/s),l=Math.max(0,1-a)**3,u=(t*128+n)*4;e[u]=255,e[u+1]=Math.min(255,57+260*c),e[u+2]=Math.min(255,7+305*c*c),e[u+3]=255*Math.min(1,.68*l+c*1.8)}let t=new nl(e,128,128);t.magFilter=s,t.minFilter=s,t.needsUpdate=!0;let n=new gc(new nc({map:t,blending:2,depthWrite:!1,transparent:!0,toneMapped:!1}));return n.name=`muzzle-flash`,n}var hx=L.smoothstep;function gx(){let e=new Uint8Array(16384).fill(255);for(let t=0;t<64;++t)for(let n=0;n<64;++n){let r=(n+.5)/64*2-1,i=(t+.5)/64*2-1,a=Math.hypot(r,i)+.11*Math.sin(9*r+4*i)*Math.cos(7*i-r);e[(t*64+n)*4+3]=255*(1-hx(a,.12,.89))}let t=new nl(e,64,64);return t.magFilter=t.minFilter=s,t.needsUpdate=!0,Array.from({length:8},()=>{let e=new gc(new nc({map:t,color:723726,transparent:!0,depthWrite:!1,toneMapped:!1}));return e.name=`muzzle-smoke`,e})}function _x(){let e=new Uint8Array(16384);for(let t=0;t<64;++t)for(let n=0;n<64;++n){let r=(n+.5)/64*2-1,i=(t+.5)/64*2-1,a=Math.max(0,1-Math.hypot(r,i))**4,o=Math.max(0,1-Math.abs(r)*11)*Math.max(0,1-Math.abs(i))**2+Math.max(0,1-Math.abs(i)*11)*Math.max(0,1-Math.abs(r))**2,s=(t*64+n)*4;e[s]=255,e[s+1]=226,e[s+2]=142,e[s+3]=255*Math.min(1,a*1.7+o*.7)}let t=new nl(e,64,64);return t.magFilter=t.minFilter=s,t.needsUpdate=!0,t}function vx(e){return Array.from({length:14},()=>{let t=new gc(new nc({map:e,color:0xffd58a,blending:2,transparent:!0,depthWrite:!1,toneMapped:!1}));return t.name=`muzzle-spark`,t})}function yx(e,t,n,r,i){return hx(e,t,n)*(1-hx(e,r,i))}var bx=class{scene=new Ts;camera=new gs(52,1,1,190);rig=new K;weapons;hand;medicine;medicineHand;medicineSupportHand;triggerHand;flash=mx();smoke=gx();sparks=vx(_x());sparkVelocity=this.sparks.map(()=>new z);sparkLife=this.sparks.map(()=>.3);sparkDelay=this.sparks.map(()=>0);shakeCamera=new gs;light=new _p(0xff8533,0,109,2);boostedShot=!1;aim=0;current=0;initial=!0;swap=0;time=0;phase=0;stride=0;run=0;kick=0;velocity=0;twist=0;sinceShot=1;useCancelledBySwitch=!1;bladeStage=-1;bladeTime=0;bladeDuration=0;constructor(){let e=new Td({vertexColors:!0,metalness:.33,roughness:.46}),t=new Td({vertexColors:!0,metalness:.02,roughness:.87}),n=new Td({vertexColors:!0,metalness:.04,roughness:.37});this.weapons=[0,1,2,3].map(t=>dx(t,e,n));for(let e of this.weapons)this.rig.add(e.root);this.hand=nx().mesh(t),this.hand.name=`weapon-support-hand`,this.triggerHand=rx().mesh(t),this.triggerHand.name=`weapon-trigger-hand`,this.rig.add(this.hand,this.triggerHand,...this.sparks,...this.smoke,this.flash,this.light),this.medicine=new c8,this.medicine.name=`first-person-medicine`,this.medicine.scale.setScalar(82),this.medicineHand=ax(t,-1),this.medicineSupportHand=ax(t,1),this.scene.add(this.medicine,this.medicineHand,this.medicineSupportHand);let r=new bp(0xfff3de,2.38);r.position.set(-5,8,3);let i=new bp(0xa6d6ff,2.55);i.position.set(4,5,-6),this.scene.add(this.rig,new op(0xe2eeff,0xb6a198,1.56),r,i),this.reset()}reset(){this.current=this.time=this.phase=this.swap=this.stride=this.run=0,this.aim=0,this.useCancelledBySwitch=!1,this.bladeStage=-1,this.bladeTime=0,this.bladeDuration=0,this.clearRecoil(),this.update(0,0,0,!1,-1),this.initial=!0}clearRecoil(){this.sinceShot=1,this.boostedShot=!1,this.kick=this.velocity=this.twist=0,this.flash.visible=!1,this.light.intensity=0;for(let e of this.smoke)e.visible=!1;for(let e of this.sparks)e.visible=!1}seedSparks(){for(let[e,t]of this.sparks.entries()){let n=e/this.sparks.length*2*l8+(Math.random()-.5)*.7,r=16+Math.random()*28;this.sparkVelocity[e].set(Math.cos(n)*r,5+Math.random()*24+Math.sin(n)*9,-(52+Math.random()*92)),this.sparkLife[e]=.24+Math.random()*.2,this.sparkDelay[e]=Math.random()*.028,t.material.rotation=Math.random()*2*l8,t.visible=!1}}slash(e,t=!1){this.bladeStage=e,this.bladeTime=0,this.bladeDuration=[.34,.32,.58][e]/(t?1.25:1)}fire(e=!1){if(this.current===3)return;this.boostedShot&&this.clearRecoil(),this.sinceShot=0,this.boostedShot=this.current===1&&e,this.velocity+=this.boostedShot?190:[53,83,47][this.current],this.twist=(Math.random()-.5)*(this.boostedShot?.085:.049),this.flash.material.rotation=Math.random()*2*l8,this.flash.renderOrder=+!!this.boostedShot;let t=this.boostedShot?96:[24,33,27][this.current];this.flash.scale.setScalar(t*(.89+Math.random()*.22)),this.boostedShot&&this.seedSparks(),this.updateMuzzle()}updateMuzzle(){let e=this.sinceShot,t=this.current,n=this.weapons[t].muzzle;if(t===3){this.flash.visible=!1,this.light.intensity=0;for(let e of this.smoke)e.visible=!1;for(let e of this.sparks)e.visible=!1;return}let r=t===1?.29:0,i=Math.max(0,1-e/(this.boostedShot?.2:t===1?.088:.064));if(this.flash.position.set(0,r,n-3.8),this.flash.visible=i>0,this.flash.material.opacity=Math.sqrt(i),this.light.position.set(-7,6,n+4),this.light.intensity=(this.boostedShot?32e3:8400)*i,!this.boostedShot){for(let e of this.smoke)e.visible=!1;for(let e of this.sparks)e.visible=!1}else{for(let[t,i]of this.sparks.entries()){let a=e-this.sparkDelay[t],o=this.sparkLife[t];if(i.visible=a>=0&&a<o,!i.visible)continue;let s=this.sparkVelocity[t],c=a/o;i.position.set(s.x*a,r+s.y*a-150*a*a,n-4+s.z*a),i.scale.setScalar(7.5+7*(1-c)),i.material.opacity=(1-c)**1.4}for(let[t,i]of this.smoke.entries()){let a=e/(.45+.024*t);if(i.visible=a<1,!i.visible)continue;let o=t*2.4;i.position.set(Math.cos(o)*(3.5+22*a),r+(24+11*Math.sin(o))*a,n-5-a*20),i.scale.setScalar(18+40*a),i.material.rotation=o+a,i.material.opacity=.9*(1-hx(a,.16,1))}}}worldCamera(e){let t=this.sinceShot;if(!this.boostedShot||t>=.32)return e;let n=this.shakeCamera.copy(e,!1),r=(1-t/.32)**2;return n.rotateX(.048*Math.cos(88*t)*r),n.rotateY(.024*Math.sin(127*t)*r),n.rotateZ(.032*Math.sin(73*t)*r),n}poseMedicine(e,t){if(!e)return this.medicine.pose(null,0),this.medicine.visible=!1,this.medicineHand.visible=!1,this.medicineSupportHand.visible=!1,0;let n=L.clamp(t,0,1),r=e===`nasal`,i=yx(n,0,.14,.84,1),a=yx(n,.03,.27,.72,.98),o=yx(n,.24,r?.46:.57,.69,.92),s=yx(n,.43,.53,.62,.7),c=yx(n,.56,.67,.71,.86),l=this.medicine,u=this.medicineHand,d=this.medicineSupportHand;if(l.visible=!0,l.pose(e,n),u.visible=r,d.visible=!0,e===`grenade`){let e=hx(n,.28,.62),t=yx(n,0,.23,.6,.95);l.position.set(12-10*e,-30+22*t+6*e,-33-22*e),l.rotation.set(-.24-1.1*e,-.3,-.28+.6*e),d.position.copy(l.position),d.position.x+=2,d.position.y-=2.9,d.rotation.set(-.2-.55*e,-.1,-.18+.4*e)}else r?(l.position.set(-7+5.8*o,-36+26*a-1.5*o,-39+17*o),l.rotation.set(.22*o,-.16,-.1*o,`YXZ`),u.position.copy(l.position),u.position.x-=1.85,u.position.y-=1.3,u.rotation.set(-.1,.17,.06),d.position.copy(l.position),d.position.x+=1.14+7*(1-o),d.position.y+=2.86-.72*s-5*(1-o),d.rotation.set(.1,-.17,.15)):(l.position.set(8.4-8.2*o,-31+26.8*a-.75*o-2.5*c,-32+18*o),l.rotation.set(0,0,-.63+o),d.position.copy(l.position),d.position.x+=.36,d.position.y-=2.65,d.rotation.set(-.04,-.09,.14));return i}update(e,t,n,r,i,a=mb[t].mag,o=null,s=0,c=!1){let l=t>=0&&t<this.weapons.length?t:0,u=this.initial;this.initial&&=(this.current=l,!1),!u&&l!==this.current&&(this.useCancelledBySwitch=!0),o===null&&(this.useCancelledBySwitch=!1),l!==this.current&&this.boostedShot&&this.clearRecoil(),this.swap=L.clamp(this.swap+e*(l===this.current?-6.7:10),0,1),this.swap===1&&l!==this.current&&(this.current=l,this.clearRecoil(),this.useCancelledBySwitch=!1);let d=this.current,f=this.weapons[d];for(let e=0;e<this.weapons.length;++e)this.weapons[e].root.visible=e===d;let p=hx(this.swap,0,1),m=!this.useCancelledBySwitch&&l===this.current&&this.swap===0?o:null,h=this.poseMedicine(m,s);this.hand.visible=m===null,this.triggerHand.visible=m===null;let g=c&&m===null&&i<0&&l===this.current&&this.swap===0;this.aim=L.damp(this.aim,+!!g,g?13:15,e);let _=this.aim,v=1-.65*_;this.time+=e,this.stride=L.damp(this.stride,n,10,e);let y=this.sinceShot<.22;this.run=L.damp(this.run,r&&!y&&i<0?n:0,y?26:9,e),this.phase+=e*(8.6+3.7*this.run)*this.stride*v;let b=Math.sin(this.phase)*this.stride*v,x=Math.cos(2*this.phase)*this.stride*v,S=d===1?16:23,C=this.velocity+S*this.kick,w=Math.exp(-S*e);this.kick=(this.kick+C*e)*w,this.velocity=(this.velocity-S*C*e)*w,this.sinceShot+=e,this.boostedShot&&this.sinceShot>=.7&&this.clearRecoil();let T=Math.min(this.boostedShot?3.4:2.1,this.kick);this.updateMuzzle();let E=d===l?i:-1,D=yx(E,0,.16,.85,1);px(f,this.hand,E,a,this.sinceShot,d===l),d!==3&&(this.bladeStage=-1);let ee=Math.sin(this.time*1.82)*v,O=this.run*v,k=fx[d],A=L.lerp,te=18.2+(d===2?1.1:0)+b*(.78+O*.58)+ee*.14-2.1*D,j=(d===2?-12.98:-12.06)+.2*ee+x*(.46+.57*O)+2.7*D-4.5*O-22*p-17*h+.41*T,ne=(d===2?-58:-55.5)+2.72*T+3.25*D+O*1.83+5*p+1.8*h;if(this.rig.position.set(A(te,k.x,_),A(j,k.y,_)+.24*T*_,A(ne,k.z,_)+1.8*T*_),this.rig.rotation.set(A(.082+.039*T+x*.009-.21*O-.15*D-.41*p-.24*h,k.rx,_)+.028*T*_,A(.145+b*.013+.27*O+.11*D+.13*p+.05*h+this.twist*T,k.ry,_),A(-.032+.021*b-.46*O-.63*D-.32*p-.22*h+.015*T,k.rz,_)+.01*T*_,`YXZ`),d===3&&this.bladeStage>=0){this.bladeTime+=e;let t=L.clamp(this.bladeTime/Math.max(.01,this.bladeDuration),0,1);if(this.bladeStage===0){let e=L.smoothstep(t,0,.72);this.rig.position.x+=A(-2.5,-13.5,e),this.rig.position.y+=2.2*Math.sin(t*Math.PI),this.rig.rotation.y+=A(-1.25,1.15,e),this.rig.rotation.z+=-.42*Math.sin(t*Math.PI)}else if(this.bladeStage===1){let e=Math.sin(t*Math.PI);this.rig.position.z-=17*e,this.rig.position.x-=5*e,this.rig.rotation.x+=.32*e,this.rig.rotation.y+=.42*e}else{let e=L.smoothstep(t,0,.4),n=L.smoothstep(t,.4,.72);this.rig.position.y+=14*e*(1-n),this.rig.position.z-=7*n,this.rig.rotation.x+=-.95*e*(1-n)+.62*n,this.rig.rotation.z+=.28*Math.sin(t*Math.PI)}t>=1&&(this.bladeStage=-1)}}render(e,t){this.camera.aspect!==t&&(this.camera.aspect=t,this.camera.updateProjectionMatrix()),this.camera.position.x=Math.max(0,1-t/1.35)*13.2;let n=e.autoClear;try{e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera)}finally{e.autoClear=n}}},xx=`
  uniform float time;
  varying vec3 local, view, normalEye;
  float hash(vec3 p) {
    p = fract(p*vec3(.1031,.11369,.13787));
    p += dot(p,p.yzx+19.19);
    return fract((p.x+p.y)*p.z);
  }
  float noise3(vec3 p) {
    vec3 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 k=vec2(0.,1.);
    return mix(mix(mix(hash(i),hash(i+k.yxx),f.x),mix(hash(i+k.xyx),hash(i+k.yyx),f.x),f.y),
               mix(mix(hash(i+k.xxy),hash(i+k.yxy),f.x),mix(hash(i+k.xyy),hash(i+1.),f.x),f.y),f.z);
  }
  float turbulence(vec3 p) {
    float s=0., a=.53;
    for (int i=0; i<5; i++) {
      s+=a*noise3(p);
      p=p.yzx*2.09+vec3(5.3,-3.7,15.);
      a*=.5;
    }
    return s;
  }`,Sx=`
  varying vec3 local, view, normalEye;
  void main() {
    local=position;
    normalEye=normalMatrix*normal;
    view=-(modelViewMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*vec4(-view,1.);
  }`,Cx=xx+`
  void main() {
    vec3 p=normalize(local);
    float mu=max(0.,dot(normalize(normalEye),normalize(view)));
    float t=time*.14;
    vec3 flow=vec3(noise3(p*3.4+t), noise3(p.zxy*4.1-t), noise3(p.yzx*3.8+t));
    vec3 q=p+.21*(flow-.5);
    float convection=turbulence(q*5.+t*.24);
    float cells=noise3(q*25.+flow*4.+t);
    float detail=1.-smoothstep(.014,.055,length(fwidth(p)));
    float filaments=abs(turbulence(q*10.-t*.53)-.51);
    float threads=1.-smoothstep(.01,.098,filaments);
    float spots=1.-smoothstep(.21,.35,convection+.12*(cells-.5));
    float heat=.59+(convection-.5)*1.51+.35*detail*(cells-.5)+.20*threads-.23*spots;
    heat*=.46+.63*sqrt(mu);
    vec3 c=mix(vec3(.39,.034,.007),vec3(.99,.285,.018),smoothstep(.04,.4,heat));
    c=mix(c,vec3(1.,.76,.19),smoothstep(.35,.73,heat));
    c=mix(c,vec3(1.,.99,.82),smoothstep(.72,1.04,heat));
    c=mix(c,vec3(.91,.177,.015),.64*(1.-smoothstep(.07,.38,mu)));
    c+=vec3(.42,.44,.104)*pow(1.-mu,14.);
    gl_FragColor=vec4(c,1.);
  }`,wx=xx+`
  void main() {
    // Project the ray onto the tangent plane of the star, not a camera-facing disk.
    vec3 dir=normalize(view), n=normalize(normalEye);
    float mu=dot(dir,n);
    float radius=1.72*sqrt(max(0.,1.-mu*mu));
    float h=max(0.,radius-1.);
    vec3 radial=normalize(n-dir*mu);
    float t=time*.3;
    float flame=turbulence(radial*9.+h*3.-t);
    float streamer=turbulence(radial*37.+flame*2.-h*2.-t);
    float plume=smoothstep(.43,.78,streamer)*smoothstep(.27,.68,flame);
    float gas=exp(-h*(16.-11.*plume))*(.27+1.21*streamer)+.18*exp(-h*4.);
    gas+=.76*plume*exp(-h*4.6);
    gas*=1.-smoothstep(.42,.71,h);
    gl_FragColor=vec4(1.,.23+.49*streamer,.075,gas);
  }`,Tx=class extends K{time={value:0};glow=new _p(0xff9b45,.22,.94,1.6);constructor(){super();let e=.218,t=new Sd(1,48,32),n={time:this.time},r=new G(t,new ds({vertexShader:Sx,fragmentShader:Cx,uniforms:n}));r.scale.setScalar(e);let i=new G(t,new ds({vertexShader:Sx,fragmentShader:wx,uniforms:n,side:1,depthWrite:!1,transparent:!0,blending:2}));i.scale.setScalar(e*1.72),this.add(r,i,this.glow);let a=new U({vertexColors:!0,transparent:!0,opacity:.84,depthWrite:!1,blending:2}),o=[];for(let[e,t,n]of[[.67,.1,.064],[2.23,-.19,.029],[4.99,.03,.048],[5.32,.28,.021],[1.14,2.9,.034],[3.91,1.34,.053]])for(let r=0;r<2;r++){let i=[];for(let a=0;a<=12;a++){let o=a*Math.PI/12,s=e+.14*Math.cos(o)+.03*Math.sin(o*2)+r*.017,c=t+.15*Math.sin(o+r*.18),l=.212+n*(1-r*.15)*Math.sin(o);i.push(new z(Math.sin(s)*Math.cos(c),Math.cos(s),Math.sin(s)*Math.sin(c)).multiplyScalar(l))}let a=new wd(new sd(i),16,.00275-.0011*r,4,!1),s=a.getAttribute(`uv`),c=[];for(let e=0;e<s.count;e++){let t=1-Math.sin(Math.PI*s.getX(e));c.push(1,.106+t*.58,.012+t*.12)}a.setAttribute(`color`,new W(c,3)),o.push(a)}let s=new G(d3(o),a);s.name=`solar-prominences`,this.add(s)}update(e,t){this.time.value=e,this.rotation.set(t,.09*e,0),this.glow.intensity=.184+.019*Math.sin(e*2.03)}},{PI:Ex,sin:e5,cos:t5}=Math,{lerp:n5,smoothstep:r5}=L,i5=0xf3ead8,a5=0xe8e0cc,o5=0xb5ad99,s5=0xd6ccb4,c5=1512735,l5=1780282,u5=2434096,d5=0xe8bd69,f5=new Td({vertexColors:!0,side:2,roughness:.86}),p5=new Td({vertexColors:!0,side:2,roughness:.32,metalness:.22});f5.name=`CottonAndWool`,p5.name=`BrushedBrass`;var m5=.173,h5=.321,g5=.076,_5=.477,v5=.443,y5=.11099999999999988,b5=class{xyz=[];colors=[];indices=[];get count(){return this.xyz.length/3}patch(e,t,n,r,i=!1){let a=new H(n),o=i?e:e+1;for(let n=0;n<=t;n++)for(let s=0;s<o;s++){let[c,l,u,d=1]=r(s/e,n/t),f=this.count;if(this.xyz.push(c,l,u),this.colors.push(Math.min(1,a.r*d),Math.min(1,a.g*d),Math.min(1,a.b*d)),n&&(s||i)){let t=s?f-1:f+e-1;this.indices.push(t-o,t,f,t-o,f,f-o)}}}tube(e,t,n=0,r=28){this.patch(r,t.length-1,e,(e,r)=>{let[i,a,o,s=0,c=1]=t[Math.round(r*(t.length-1))],l=e*2*Ex,u=n*(e5(5*l+2*r)+.28*e5(9*l-4*r))*e5(Ex*r);return[a*e5(l)*(1+u),i,s-o*t5(l)*(1+u),c*(1+u*2)]},!0)}stud(e,t,n,r){let i=[[.45,-.76,.43],[.51,-.02,.52],[1,0,.69],[.97,.26,.96],[.81,.41,1],[.73,.34,.49],[.61,.36,.78],[.33,.43,.88],[.24,.56,1],[.01,.58,.98]];this.patch(20,i.length-1,d5,(a,o)=>{let s=a*Ex*2,[c,l,u]=i[Math.round(o*(i.length-1))];return[e+r*c*t5(s),t+r*c*e5(s),n-l*r,u+.15*e5(s)]},!0)}stitch(e,t,n){for(let r=0;r<e;r++)this.patch(2,1,t,(t,i)=>n((r+.74*t)/e,i))}diamond(e,t,n,r,i,a){this.patch(4,2,a,(a,o)=>{let s=a*2*Ex,c=1-.99*o;return[e+r*c*e5(s),t+i*c*t5(s),n-o*r*.5,.65+.58*o+.18*t5(s)]})}geometry(){let e=new go;return e.setAttribute(`position`,new W(this.xyz,3)),e.setAttribute(`color`,new W(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}mesh(e,t=f5){let n=new G(this.geometry(),t);return n.name=e,n}},x5=.98,S5=.59,C5=1.505,w5=e=>.172+.31*r5(e,1.04,1.437)+.094*r5(x5-e,.035,.39),T5=e=>r5(e,.857,1.112),E5=Ex/3,e7=e5(E5),t7=1-t5(E5),n7=Math.tan(E5/2);function r7(e,t){let n=e.morphTargetInfluences;n[2]=(1-t5(t))/t7,n[1]=(e5(t)-e7*n[2])/n7}function i7(e,t,n=0){let r=r5(t,x5,1.131),i=r5(t,1.11,1.387),a=r5(t,1.418,C5),o=r5(x5-t,0,.39),s=Math.acos(t5(e)),c=(.0024*t5(6*s+3*t)+.0013*t5(9*s-4*t))*e5(e)**2*(1-a)+o*(.0036*t5(7*e)+.0016*t5(11*e)),l=.174-.024*r+.032*i-.103*a+.029*o+n+c,u=.129-.016*r+.015*i-.041*a+.033*o+n+c;return[l*e5(e),t,-u*t5(e),(.93+.07*t5(e)**2)*(1+10*c)]}function a7(e,t){let n=new b5,r=new b5;n.patch(56,36,l5,(e,t)=>i7(2*Ex*e,.888+.617*t,-.016),!0),n.patch(3,26,2110021,(e,t)=>i7(-.135+.225*e,.89+.61*t,-.013+.002*e5(Ex*e))),n.patch(1,26,c5,(e,t)=>i7(.091+.012*e,.89+.61*t,-.012)),n.tube(l5,[[1.46,.083,.082],[1.492,.081,.083],[1.549,.075,.078],[1.556,.067,.07]],0,28),n.tube(a5,[[1.55,.072,.076],[1.561,.071,.075],[1.564,.068,.069]],0,28),n.tube(c5,[[1.56,.069,.071],[1.57,.066,.069],[1.57,.001,.001]],0,28),n.tube(3491418,[[1.539,.0765,.0795],[1.542,.0765,.0795]]),n.patch(2,5,c5,(e,t)=>[(e-.5)*.004,1.494+.06*t,-.084+.005*t]);for(let e of[1.442,1.338,1.234,1.13,1.026])r.stud(0,e,i7(0,e,-.009)[2],.011);r.stud(0,1.51,-.084,.007),n.patch(24,4,a5,(e,t)=>{let n=.83+e*(2*Ex-1.66),r=.098+.017*(1-t);return[r*e5(n),1.46+.075*t+.015*t5(n),-r*.94*t5(n),.67+.33*t]});for(let e of[-1,1]){for(let[t,r]of[[1.114,1.393],[1.396,1.502]]){let i=(n,i,a=0)=>{let o=t>1.3,s=o?1:r5(i,0,.65),c=n5(t,r,i)-n*(o?.03:.042*i),l=w5(c)-.064*s+n*(o?.58-.24*i:.055+.414*i);return i7(e*l,c,.002+s*(.005+.009*e5(Ex*n))+a)};n.patch(10,24,t>1.3?a5:i5,i),n.patch(2,24,s5,(e,t)=>i(1,t,-e*.005)),n.patch(10,2,s5,(e,t)=>i(e,1,-t*.005)),n.stitch(t>1.3?21:42,o5,(e,t)=>i(.924+.021*t,e,.0011))}n.patch(2,20,a5,(t,n)=>i7(Ex+e*(.66+.19*n+.035*t),1.112+n*.28,.001+.001*e5(Ex*t)))}n.patch(10,5,a5,(e,t)=>i7(-.79-.561*e,1.216+.082*t+.01*Math.abs(2*e-1),.012)),n.patch(10,2,i5,(e,t)=>i7(-.79-.561*e,1.295+.014*t,.014)),n.stitch(19,o5,(e,t)=>i7(-.79-.561*e,1.299+.001*t,.015));for(let e of[.81,1.32])n.stitch(13,o5,(t,n)=>i7(-e-.007*n,1.229+.064*t,.013));for(let[e,t]of[[.94,5269116],[1.051,9127487]])n.patch(4,3,t,(t,n)=>i7(-e-t*.064,1.306+n*.034,.011+.004*e5(Ex*t))),r.patch(2,4,d5,(t,n)=>i7(-e-.018-t*.026,1.281+n*.053,.019));e.add(n.mesh(`SchoolUniform`),r.mesh(`Buttons`,p5));let i=new al([t,e]);return[-1,1].map(e=>{let n=s7(e);return o7(n.geometry,0,1),n.bind(i,new V),t.add(n),n})}function o7(e,t,n){let r=e.getAttribute(`position`),i=new Uint16Array(4*r.count),a=new Float32Array(4*r.count);for(let e=0;e<r.count;e++){let o=T5(r.getY(e));o<1&&(i[4*e]=t),o>0&&(i[4*e+1]=n),a[4*e]=1-o,a[4*e+1]=o}e.setAttribute(`skinIndex`,new ao(i,4)),e.setAttribute(`skinWeight`,new ao(a,4))}function s7(e){let t=new b5,n=(t,n,r=0)=>{let i=r5(.795-n,0,.20500000000000007),a=n5(w5(n),Ex-.047*i,t),o=.011*(1-r5(t,0,.043))+.006*t5(2*a)-.003*t5(5*a),s=i7(e*a,n+o*i,r);return s[2]-=.014*t5(a)*r5(n,.742,.916)*(1-r5(n,.947,1.087)),s};t.patch(56,64,i5,(e,t)=>n(e,n5(S5,C5,t))),t.patch(56,30,s5,(e,t)=>n(e,n5(S5,1.115,t),-.0035)),t.patch(56,2,a5,(e,t)=>n(e,S5,-.0035*t)),t.patch(56,2,a5,(e,t)=>n(e,.601+.002*t,8e-4)),t.patch(4,44,a5,(e,t)=>n(0,n5(S5,1.176,t),-.0035*e)),t.patch(5,44,a5,(e,t)=>n(e*.023,n5(S5,1.176,t),6e-4+.0012*e5(Ex*e))),t.patch(2,16,a5,(e,t)=>n(1,n5(S5,.795,t),-.0035*e)),t.patch(2,58,a5,(e,t)=>n(1-.006*e,n5(S5,1.48,t),.001));let r=(e,t,r=0)=>n(.207+.278*e,.8+.16*t+.02*e,.003+.021*t*e5(Ex*e)+r);t.patch(18,12,a5,r),t.patch(18,1,o5,(e,t)=>r(e,1,-t*(.003+.021*e5(Ex*e)))),t.patch(18,2,i5,(e,t)=>r(e,.91+.09*t,.001)),t.stitch(24,o5,(e,t)=>r(e,.93+.007*t,.002)),t.stitch(24,o5,(e,t)=>r(e,.037+.007*t,.001));for(let e of[.025,.975])t.stitch(27,o5,(t,n)=>r(e+.006*n,.035+.866*t,.001));let i=t.geometry(),a=i.getAttribute(`position`);i.morphAttributes.position=[],i.morphAttributes.normal=[];for(let t of[`Wind`,`Step`,`Lift`,`Ripple`]){let n=new go,r=a.clone(),o=t===`Step`?n7:e7,s=t===`Step`?0:t7;for(let n=0;n<a.count;n++){let i=a.getX(n),c=a.getY(n),l=a.getZ(n);if(c>=.98)continue;let u=x5-c,d=r5(u,0,.39),f=1-r5(l,-.092,.052),p=r5(l,-.026,.124),m=u*r5(u,0,.089)*f,h=d*d*r5(Math.abs(i),0,.105);switch(t){case`Wind`:r.setXYZ(n,i+.05*i*d*p,c+.043*d**2*p,l+.162*d*p);break;case`Step`:case`Lift`:r.setXYZ(n,i+e*(.016*o+.017*s)*d*f,c+.023*d*f*o+m*s,l-m*o+.024*d*f*s);break;case`Ripple`:r.setXYZ(n,i+e*.009*h,c+.012*h*e5(16*i*e),l+.024*h*t5(12*i))}}n.setAttribute(`position`,r),n.setIndex(i.index),n.computeVertexNormals(),r.name=t,i.morphAttributes.position.push(r),i.morphAttributes.normal.push(n.getAttribute(`normal`))}let o=new el(i,f5);return o.name=e<0?`CoatLeft`:`CoatRight`,o}function c7(e,t){let n=new b5,r=new b5;n.tube(i5,[[-.2,.009,.01,0,.55],[-.14,.042,.044,0,.72],[-.06,.055,.056],[.02,.061,.063,0,.82],[.115,.056,.06,0,.74],[.16,.067,.065],[.242,.059,.061,0,.87],[.5,.064,.066],[.83,.073,.074],[1,.074,.075],[1.14,.06,.061],[1.22,.035,.036],[1.24,.002,.002]],.034),r.tube(i5,[[.026,.041,.041],[.076,.047,.046],[.146,.048,.048],[.193,.045,.046,0,.8],[.25,.05,.051],[.34,.048,.05,0,.87],[.55,.055,.054],[.77,.057,.058],[.82,.062,.06],[.87,.056,.056,0,.78],[.94,.062,.062],[1,.06,.059],[1.12,.04,.043],[1.16,.002,.002,0,.62]],.04),r.tube(l5,[[-.042,.023,.024],[0,.038,.038],[.086,.039,.04]]),r.tube(a5,[[.013,.041,.043],[.03,.046,.047],[.142,.051,.052],[.159,.05,.052]]),r.tube(s5,[[.131,.052,.053],[.14,.052,.053]]),r.tube(o5,[[.013,.036,.037],[.013,.041,.043]]),r.patch(8,2,i5,(e,n)=>{let r=t*(1.058+.63*e),i=.048+.005*n+.002*e5(Ex*e);return[i*e5(r),.03+.098*n,-i*t5(r)]}),r.stitch(46,o5,(e,t)=>[.049*e5(2*Ex*e),.055+.004*t,-.05*t5(2*Ex*e)]),r.patch(16,4,0xe9dfc9,(e,n)=>{let r=2*Ex*e,i=[.92,1,.88,.72,.01][Math.round(n*4)];return[t*(.051+.005*n),.079+.026*i*e5(r),-.006+.008*i*t5(r),.54+.45*n]},!0);for(let e of[.073,.086])r.patch(8,1,7433571,(n,r)=>{let i=2*Ex*n;return[t*.056,e+.0035*(1-.98*r)*e5(i),-.006+.0012*(1-.98*r)*t5(i)]},!0);let i=t<0?`Left`:`Right`,a=n.mesh(`UpperArm`+i),o=r.mesh(`Forearm`+i);return a.geometry.scale(.92,1,.92),o.geometry.scale(.93,1,.93),e.add(a,o),{upper:a,lower:o}}function l7(e,t){let n=new b5,r=new b5,i=new b5;n.tube(l5,[[-.478,.02,.025],[-.452,.054,.058],[-.419,.064,.067],[-.396,.065,.07],[-.369,.063,.067,0,.81],[-.334,.066,.073],[-.264,.066,.078],[-.15,.072,.085],[-.045,.079,.102],[.05,.08,.1],[.083,.062,.077]],.021),r.tube(l5,[[-.379,.059,.062],[-.373,.064,.065],[-.337,.066,.072],[-.318,.059,.064,0,.78],[-.287,.064,.07],[-.23,.06,.066],[-.136,.063,.073,.005],[-.087,.062,.07,.007,.81],[-.068,.066,.072,.006],[-.046,.061,.068,0,.78],[0,.064,.066],[.044,.05,.053],[.058,.018,.015]],.025),i.tube(723472,[[-.082,.001,.001,-.038],[-.082,.054,.119,-.041],[-.077,.059,.127,-.043],[-.058,.061,.13,-.043],[-.054,.059,.126,-.043]],0,24),i.tube(4341834,[[-.058,.062,.131,-.043],[-.053,.061,.129,-.043]],0,24),i.tube(u5,[[-.055,.06,.128,-.043],[-.025,.059,.124,-.044],[-.008,.054,.115,-.042],[.007,.052,.089,-.019],[.044,.05,.058,.007],[.075,.05,.057,.007]],0,24),i.tube(1512735,[[-.011,.056,.118,-.042],[-.005,.055,.115,-.042]],0,24),i.patch(14,3,c5,(e,t)=>{let n=(e-.5)*Ex;return[.056*e5(n),-.017+.034*t5(n)+.01*t,-.119+.036*t+.048*e5(n)**2]});let a=t<0?`Left`:`Right`;i.patch(30,3,4012872,(e,t)=>{let n=(e-.5)*Ex;return[(.047+.003*t)*e5(n),-.005-.004*t+.001*e5(Ex*t),-.069-(.077+.005*t)*t5(n)]}),i.stitch(58,7433064,(e,t)=>{let n=e*2*Ex;return[.0605*e5(n),-.051+.0014*t,-.043-.129*t5(n)]}),i.patch(12,1,723472,(e,t)=>{let n=(e-.5)*.73;return[.056*e5(n),-.012+.034*t5(n)+.001*t,-.106+.004*t+.048*e5(n)**2]}),r.tube(2307141,[[-.369,.065,.068],[-.364,.065,.069]]);let o=n.mesh(`Thigh`+a),s=r.mesh(`Calf`+a),c=i.mesh(`Shoe`+a);return o.geometry.scale(.94,_5/.419,.94),s.geometry.scale(.94,v5/.39,.94),o.position.set(g5*t,1.001,0),s.position.y=-.477,c.position.y=-.443,e.add(o),o.add(s),s.add(c),{hip:o,knee:s,ankle:c}}var{PI:u7,sin:d7,cos:f7}=Math,p7=0xe6ac56,m7=0xffde94;function h7(){let e=new b5,t=(t,n,r,i,a,o)=>{e.patch(32,2,a,(e,a)=>{let s=t+(n-t)*e,c=r+i*a;return[c*d7(s),c*f7(s),o-i*d7(a*u7),.85+.15*f7(s*4)]})};for(let e=0;e<4;e++){let n=u7*e/2,r=n+u7/2;t(n+.035,r-.035,.279,.009,p7,0),t(n+.11,r-.11,.298,.0035,m7,.003),t(n+.26,r-.26,.266,.003,p7,.003)}for(let t=0;t<48;t++){let n=u7*t/24,r=t%12==0,i=t%4==0,a=r?.306:.287,o=r?.046:i?.021:.005,s=r?.016:i?.009:.002;e.patch(4,2,i?m7:p7,(e,t)=>{let r=a+o*f7(2*u7*e)*(1-.99*t),i=s*d7(2*u7*e)*(1-.99*t);return[r*d7(n)+i*f7(n),r*f7(n)-i*d7(n),-.003-.009*t,.72+.41*t]}),r&&e.diamond(a*d7(n),a*f7(n),-.013,.006,.008,5629434)}let n=p5.clone();n.name=`SolarBrass`,n.emissive.setHex(6963215);let r=e.mesh(`EclipticDial`,n);return r.position.z=.131,r}var{sin:g7,cos:_7}=Math,v7=new z(0,1,0);function y7(e,t){let{upper:n,lower:r}=c7(e,t),i=new z(m5*t,1.398,0),a=new z,o=new z,s=new z;function c(e,t,n){o.subVectors(n,t),e.position.copy(t),e.scale.y=o.length(),e.quaternion.setFromUnitVectors(v7,o.normalize())}return{reach:function(e,l=0){o.subVectors(e,i);let u=o.length();o.normalize(),s.set(t*.41,-1,.43-1.7*l),s.addScaledVector(o,-s.dot(o)).normalize();let d=Math.sqrt(Math.max(.002,h5**2-(u/2)**2));a.lerpVectors(i,e,.5).addScaledVector(s,d),c(n,a,i),c(r,e,a)},swing:function(e,a,o,s,c,l){n.rotation.set(a,0,t*s,`ZXY`),r.rotation.set(a+o,t*c,t*s,`ZYX`),n.scale.y=r.scale.y=h5,n.position.set(0,-h5,0).applyQuaternion(n.quaternion).add(i),r.position.set(0,-h5,0).applyQuaternion(r.quaternion).add(n.position),e.position.copy(r.position),e.quaternion.copy(r.quaternion),e.rotateX(l),e.rotateY(-.1*t)}}}var b7=[.25,.115,-.044,-.206,-.36,-.456,-.438,-.301,-.11,.082,.263,.337],x7=[.093,.082,.082,.12,.184,.285,.418,.512,.491,.393,.266,.16],S7=[.12,0,0,-.22,-.65,-1.08,-1.05,-1.14,-1.02,-.68,-.31,.06];function C7(e,t){let n=L.euclideanModulo(t,e.length),r=Math.floor(n),i=n-r,a=e.length,o=e[(r+a-1)%a],s=e[r],c=e[(r+1)%a],l=e[(r+2)%a];return s+.5*i*(c-o+i*(2*o-5*s+4*c-l+i*(3*(s-c)+l-o)))}var w7=class extends K{motionRoot=new K;hips=new tl;body=new tl;head=new K;sun=new Tx;tails=a7(this.body,this.hips);legs=[-1,1].map(e=>l7(this.motionRoot,e));left=y7(this.body,-1);right=y7(this.body,1);constructor(){super(),this.name=`SpringWind`,this.motionRoot.name=`Motion`,this.body.name=`Torso`,this.hips.name=`Waist`,this.head.name=`Head`,this.sun.name=`SolarCore`,this.head.position.set(0,1.786,-.01),this.head.add(this.sun,h7()),this.body.add(this.head),this.motionRoot.add(this.body,this.hips),this.add(this.motionRoot)}stride(e,t,n,r,i,a,o=0,s=0,c=0,l=0){let u=g7(e)*t,d=.036*u**2*(1-n)+o+n*(.079-.057*_7(e*2-1.68)),f=.89+y5-d;for(let[i,{hip:d,knee:p,ankle:m}]of this.legs.entries()){let h=i?1:-1,g=h*u,_=Math.max(0,h*_7(e))**2*t,v=e*6/Math.PI+(i?9:3),y=.209*g+h*.152*r+s-(i?.266*c:.068*l),b=L.lerp(y,1.13*C7(b7,v),n),x=L.lerp(-.29*_-.31*r,C7(S7,v),n),S=.082+_*.075+r*(i?.174:.105)+(i?.074*g7(Math.PI*c):0),C=.082*_7(x)+(x<0?-.17:.085)*g7(x),w=Math.max(C+n*.002,L.lerp(S,.082+1.13*(C7(x7,v)-.082),n)),T=h*(.022+(i?.024:.106)*l),E=(f-w)/_7(T),D=-p.position.y,ee=-m.position.y,O=Math.acos(L.clamp((b**2+E**2-D*D-ee*ee)/(2*D*ee),-1,1));d.position.y=f,d.position.z=s;let k=Math.atan2(b,E)+Math.atan2(ee*g7(O),D+ee*_7(O));d.rotation.set(k,0,T,`ZXY`),p.rotation.x=-O,m.rotation.set(O-k+x,-h*(.092+l*.22),-T,`XZY`);let A=h*g7(e-.74)*t,te=k-.077,j=.5*(te+Math.hypot(te,.071)),ne=(.83+.115*n*j)*j+.045*A,re=this.tails[i].morphTargetInfluences;re[0]=.034+.016*a+.23*t+.49*n+.26*r+.42*o,r7(this.tails[i],ne),re[3]=.12*h*a+(.34+.37*n)*A+.19*h*r}this.hips.position.set(0,y5+.007*i-d,s),this.body.rotation.set(-.035*t-.178*n-.055*r,-(.049+.083*n)*u,.026*u,`YXZ`)}alignWaist(){this.hips.rotation.y=.35*this.body.rotation.y,this.body.position.set(0,-x5,0).applyQuaternion(this.body.quaternion).add(this.hips.position),this.body.position.y+=x5}},{sin:T7,PI:E7}=Math,{smoothstep:e9,damp:t9}=L,n9=new Td({vertexColors:!0,roughness:.78}),r9=class extends w7{wrist=new z;support=nx(!1).mesh(n9);trigger=rx(!1).mesh(n9);pinch=ix().mesh(n9);medicine=new c8;rack=new K;guns;flash=new G(new Sd(1,12,8),new U({color:0xffb53c}));shot=-1;lastPose=-1;motion=0;run=0;constructor(){super();let e=new Td({vertexColors:!0,metalness:.2,roughness:.45}),t=new Td({vertexColors:!0});this.guns=[0,1,2,3].map(n=>dx(n,e,t)),this.rack.scale.setScalar(.01),this.flash.scale.set(5.9,5.9,11),this.support.name=`weapon-support-hand`,this.trigger.name=`weapon-trigger-hand`,this.pinch.name=`medicine-visible-hand`,this.pinch.scale.setScalar(.01),this.rack.add(...this.guns.map(e=>e.root),this.support,this.trigger,this.flash),this.body.add(this.rack,this.pinch,this.medicine);let n=new bp(0xffecd3,1.75);n.position.set(3,5,-2),n.target=this.body,this.add(new op(0xe3f2ff,0xa7bcdd,1.98),n)}reset(){this.shot=this.lastPose=-1,this.motion=this.run=0}fire(e){this.shot=e}pose(e,t,n,r,i,a){let o=e.elapsed-this.lastPose;this.lastPose=e.elapsed,this.motion=t9(this.motion,+i,17,o),this.run=t9(this.run,+(i&&a),12,o),this.stride(r,this.motion,this.run,2*e.jumpHeight,T7(2*e.elapsed),T7(3*e.elapsed));let s=e.weapons,c=e.useProgress,l=e.using===`nasal`,u=e9(c,.06,.45)*(1-e9(c,.68,.97)),d=s.loading?T7(E7*s.progress):0,f=e.elapsed-this.shot,p=Math.max(0,1-f*7)**2;this.body.rotation.y-=.18+.35*u,this.alignWaist(),this.sun.update(e.elapsed,.31*n+(l?.11:.32)*u);let m=this.guns[s.index];for(let e of this.guns)e.root.visible=e===m;this.rack.position.set(.167,1.348-.23*u-.1*d,-.379+.052*p),this.rack.rotation.set(.62*n-.84*u-.22*d+.09*p,.18+.25*d,-.66*d,`YXZ`),this.flash.visible=m.id!==3&&p>.28,this.flash.position.z=m.muzzle-5.2,px(m,this.support,s.progress,s.rounds,f),this.rack.updateMatrix(),this.support.updateMatrix(),this.left.reach(this.wrist.set(-6.53,-6.42,5.4).applyMatrix4(this.support.matrix).applyMatrix4(this.rack.matrix)),this.trigger.visible=!e.using,this.pinch.visible=!!e.using,e.using?(this.pinch.position.set(0,-7.7,9.7).applyMatrix4(this.rack.matrix),e.using===`grenade`?this.pinch.position.set(.35,1.2+.58*u,.12-.68*e9(c,.27,.58)):this.pinch.position.lerp(this.wrist.set(.023,l?1.597:1.666,-.237),u),this.pinch.position.x+=.225*T7(E7*u),this.pinch.rotation.set(.19*u,-.22,.14*u),this.pinch.updateMatrix(),this.wrist.set(3.8,-4.2,.7).applyMatrix4(this.pinch.matrix),this.medicine.position.copy(this.pinch.position),this.medicine.position.y+=l?.004:.021,this.medicine.rotation.set(.21*u,0,l?0:.37*u)):this.wrist.set(3.08,-8.31,13.58).applyMatrix4(this.rack.matrix),this.right.reach(this.wrist,u),this.medicine.pose(e.using,c)}},{clamp:i9,damp:a9,lerp:o9}=L,s9=new z(-.051,-.101,-.019),c9=new z(.051,-.101,-.019),l9=new sn,u9=new sn().setFromEuler(new _i(.2,.35,1.1)),d9=.321,f9=.321,p9=class extends K{fallback=new r9;glb=new K;loaded=!1;model;mixer;actions=new Map;active;activeName=``;oneShot=null;wasAirborne=!1;lastImmune=0;lastPose=-1;shot=-1;shotWeapon=0;shotBoost=!1;bladeStage=-1;bladeTime=0;bladeDuration=1;aim=0;arms=[];rightGrip;leftGrip;vial;seed;seedLight;sun=new Tx;mount=new K;grenade=Tb.clone();rack=new K;dummyHand=new sa;gripTarget=new sa;supportTarget=new sa;guns;flash=new G(new Sd(1,12,8),new U({color:0xffb53c}));constructor(){super(),this.name=`Hero`,this.glb.name=`SpringWindModelRoot`,this.add(this.fallback,this.glb),this.glb.visible=!1;let e=new Td({vertexColors:!0,metalness:.2,roughness:.45}),t=new Td({vertexColors:!0});this.guns=[0,1,2,3].map(n=>dx(n,e,t)),this.rack.scale.setScalar(.01),this.flash.scale.set(5.9,5.9,11),this.gripTarget.position.set(0,-9,10),this.rack.add(...this.guns.map(e=>e.root),this.flash,this.gripTarget,this.supportTarget),this.mount.add(this.rack),this.grenade.visible=!1,this.glb.add(this.mount,this.grenade);let n=new bp(0xffecd3,1.75);n.position.set(3,5,-2),n.target=this,this.add(new op(0xe3f2ff,0xa7bcdd,1.98),n),this.visible=!1,typeof window<`u`&&this.load()}load(){new m3().load(`./models/characters/spring-wind.glb`,e=>{try{this.attachModel(e.scene,e.animations)}catch(e){console.warn(`春风模型初始化失败，使用备用角色。`,e)}},void 0,e=>console.warn(`春风模型加载失败，使用备用角色。`,e))}attachModel(e,t){if(this.loaded)return;let n=new K;n.name=`SpringWindGLB`,n.rotation.y=Math.PI,n.add(e),this.model=n,e.traverse(e=>{e instanceof G&&(e.castShadow=!0,e.frustumCulled=!1)});let r=e.getObjectByName(`SolarCore`);if(r){for(let e of[...r.children])e.visible=!1;r.add(this.sun)}this.seed=e.getObjectByName(`Sunseed`)??void 0,this.seed&&(this.seedLight=new _p(0xffba52,0,.87),this.seed.add(this.seedLight)),this.vial=e.getObjectByName(`AssayVial`)??void 0,this.vial&&(this.vial.visible=!1);let i=t=>e.getObjectByName(t);this.arms=[{upper:i(`RightUpperArm`),lower:i(`RightLowerArm`),hand:i(`RightHand`)},{upper:i(`LeftUpperArm`),lower:i(`LeftLowerArm`),hand:i(`LeftHand`)}],this.rightGrip=e.getObjectByName(`RightGrip`)??void 0,this.leftGrip=e.getObjectByName(`LeftGrip`)??void 0,this.mixer=new um(e);for(let e of t){let t=this.mixer.clipAction(e);e.name===`Jump`||e.name===`Hit`||e.name===`Search`?(t.setLoop(nt,1),t.clampWhenFinished=!0):t.setLoop(rt,1/0),this.actions.set(e.name,t)}this.glb.add(n),this.loaded=!0,this.fallback.visible=!1,this.glb.visible=!0,this.lastPose=-1,this.play(`Idle`,0,!0),this.mixer.update(0)}get usingModel(){return this.loaded}reset(){this.visible=!1,this.fallback.reset(),this.shot=-1,this.shotWeapon=0,this.shotBoost=!1,this.bladeStage=-1,this.bladeTime=0,this.bladeDuration=1,this.oneShot=null,this.wasAirborne=!1,this.lastImmune=0,this.lastPose=-1,this.aim=0,this.mixer?.stopAllAction(),this.active=void 0,this.activeName=``,this.loaded&&(this.play(`Idle`,0,!0),this.mixer?.update(0)),this.flash.visible=!1,this.mount.visible=!0,this.vial&&(this.vial.visible=!1)}fire(e,t=this.shotWeapon,n=!1){this.shot=e,this.shotWeapon=t,this.shotBoost=n&&t===1,this.fallback.fire(e)}slash(e,t,n=!1){this.bladeStage=t,this.bladeTime=e,this.bladeDuration=[.34,.32,.58][t]/(n?1.25:1),this.shot=e,this.shotWeapon=3,this.shotBoost=!1,this.fallback.fire(e)}search(e){this.loaded&&(this.oneShot=`Search`)}play(e,t=.15,n=!1,r=1){let i=this.actions.get(e);if(!i)return;let a=this.active;a===i&&!n?i.setEffectiveTimeScale(r):(i.reset(),i.enabled=!0,i.paused=!1,i.setEffectiveTimeScale(r),i.setEffectiveWeight(1),t>0&&a&&a!==i?(i.fadeIn(t),a.fadeOut(t),i.play()):(a&&a!==i&&a.stop(),i.play()),this.active=i,this.activeName=e)}poseMount(e,t,n,r,i,a){let o=e.weapons,s=o.index,c=this.guns[s],l=c.id===3,u=e.elapsed-this.shot,d=l?0:Math.max(0,1-u*7)**2,f=!!e.using;this.aim=a9(this.aim,+(i&&!f),12,a);let p=this.aim;if(this.mount.visible=!f,f)this.rack.visible=!1,this.flash.visible=!1;else{for(let e=0;e<this.guns.length;++e)this.guns[e].root.visible=e===s;px(c,this.dummyHand,o.progress,o.rounds,u),l?this.supportTarget.position.set(.6,-4.8,10):this.supportTarget.position.set(-2.6,-5.8,c.support+(s===1?c.slide.position.z:0));let i=Math.sin(n*2)*.012*!!r*(1-.6*p),a=Math.sin(n)*.016*!!r*(1-.6*p),f=Math.sin(e.elapsed*1.82)*.004*(1-.5*p);this.mount.position.set(o9(.17,.225,p)+a,o9(1.36,1.43,p)+i+f+.014*d*(1-.4*p),o9(-.22,-.255,p)+.05*d*(1-.35*p)),this.mount.rotation.set(o9(.06+.55*t,.82*t,p)+.12*d*(1-.4*p),o9(.15,0,p),o9(-.07,-.025,p),`YXZ`),this.rack.visible=!0;let m=this.shotBoost&&this.shotWeapon===1?10.6:5.9;if(this.flash.scale.set(m,m,m*1.86),this.flash.position.z=c.muzzle-5.2,this.flash.visible=!l&&d>.28,l&&this.bladeStage>=0){let t=i9((e.elapsed-this.bladeTime)/Math.max(.01,this.bladeDuration),0,1);if(this.bladeStage===0){let e=L.smoothstep(t,0,.72);this.mount.position.x+=o9(-.06,.24,e),this.mount.position.y+=.08*Math.sin(t*Math.PI),this.mount.rotation.y+=o9(-1.05,.95,e),this.mount.rotation.z+=-.38*Math.sin(t*Math.PI)}else if(this.bladeStage===1){let e=Math.sin(t*Math.PI);this.mount.position.z-=.42*e,this.mount.position.y+=.04*e,this.mount.rotation.x+=.35*e}else{let e=L.smoothstep(t,0,.4),n=L.smoothstep(t,.4,.72);this.mount.position.y+=.52*e*(1-n),this.mount.position.z-=.22*n,this.mount.rotation.x+=-.88*e*(1-n)+.62*n}t>=1&&(this.bladeStage=-1)}else l||(this.bladeStage=-1)}this.vial&&(this.vial.visible=e.using===`nasal`)}solveArm(e,t,n,r,i){let a=e.upper.getWorldPosition(new z),o=t.clone().addScaledVector(i.clone().applyQuaternion(n),-1),s=o.clone().sub(a),c=s.length();if(c<1e-5)return;s.divideScalar(c);let l=.638;c>l&&(c=l,o.copy(a).addScaledVector(s,c));let u=(d9**2-f9**2+c**2)/(2*c),d=Math.sqrt(Math.max(0,d9**2-u**2)),f=r.clone().addScaledVector(s,-r.dot(s));f.lengthSq()<1e-6&&f.set(0,-1,0).addScaledVector(s,s.y),f.normalize();let p=a.clone().addScaledVector(s,u).addScaledVector(f,d),m=e.upper.parent.getWorldQuaternion(new sn),h=e.upper.getWorldQuaternion(new sn),g=new z(0,-1,0).applyQuaternion(h),_=new sn().setFromUnitVectors(g,p.clone().sub(a).normalize()).multiply(h);e.upper.quaternion.copy(m.invert().multiply(_));let v=new z(0,-1,0).applyQuaternion(_),y=new sn().setFromUnitVectors(v,o.clone().sub(p).normalize()).multiply(_.clone());e.lower.quaternion.copy(_.clone().invert().multiply(y)),e.hand.quaternion.copy(y.clone().invert().multiply(n))}poseModel(e,t,n,r,i,a,o){let s=this.lastPose<0?0:i9(e.elapsed-this.lastPose,0,.1);if(this.lastPose=e.elapsed,e.weapons,e.airborne&&!this.wasAirborne?(this.oneShot=`Jump`,this.play(`Jump`,.08,!0,2.1),this.active&&(this.active.time=.27*this.active.getClip().duration)):!e.airborne&&this.oneShot===`Jump`&&(this.oneShot=null),this.wasAirborne=e.airborne,e.immune>this.lastImmune+1e-4&&!e.using&&(this.oneShot=`Hit`,this.play(`Hit`,.1,!0,1.25)),this.lastImmune=e.immune,e.using&&(this.oneShot===`Hit`||this.oneShot===`Search`)&&(this.oneShot=null),this.oneShot===`Hit`||this.oneShot===`Search`){let e=this.actions.get(this.oneShot);e&&e.time>=e.getClip().duration-.001&&this.activeName===this.oneShot&&(this.oneShot=null)}this.oneShot===`Search`&&this.activeName!==`Search`&&this.play(`Search`,.12,!0,1.7);let c,l=1;if(e.using===`nasal`?c=`Inspect`:e.using===`oral`?c=`Gather`:this.oneShot?c=this.oneShot:e.airborne?c=`Jump`:i&&a?(c=`Run`,l=e.timer>0?1.15:1):i?(c=`Walk`,l=(e.timer>0?1.25:1)*(o?.8:1)):c=`Idle`,c===`Jump`&&this.activeName!==`Jump`?(this.play(`Jump`,.1,!0,2.1),this.active&&(this.active.time=.27*this.active.getClip().duration)):(c===`Idle`||c===`Walk`||c===`Run`||c===`Inspect`||c===`Gather`)&&this.play(c,c===this.activeName?0:.15,!1,c===`Inspect`||c===`Gather`?1:l),this.active&&(this.mixer.update(s),e.using&&(c===`Inspect`||c===`Gather`))){let t=this.active.getClip();this.active.time=i9(e.useProgress,0,.999)*t.duration,this.mixer.update(0)}if(this.poseMount(e,n,r,i,o,s),this.updateMatrixWorld(!0),this.grenade.visible=e.using===`grenade`&&e.useProgress<.5,e.using===`grenade`&&this.arms.length){let t=e.useProgress,r=L.smoothstep(t,0,.29)*(1-L.smoothstep(t,.52,1)),i=L.smoothstep(t,.27,.58);this.grenade.position.set(.38-.15*i,1.21+.58*r+.18*n*i,.12-.68*i);let a=new z(1,-.2,.4).applyQuaternion(this.quaternion);this.solveArm(this.arms[0],this.grenade.getWorldPosition(new z),this.quaternion,a,s9)}else if(!e.using&&this.arms.length===2&&this.rightGrip&&this.leftGrip){let e=this.mount.getWorldQuaternion(new sn),t=e.clone().multiply(l9),n=e.clone().multiply(u9),r=new z(.7,-.75,.4).applyQuaternion(this.quaternion),i=new z(-.8,-.6,.25).applyQuaternion(this.quaternion),a=this.gripTarget.getWorldPosition(new z),o=this.supportTarget.getWorldPosition(new z);this.solveArm(this.arms[0],a,t,r,s9),this.solveArm(this.arms[1],o,n,i,c9)}this.seed&&this.seedLight&&(this.seedLight.intensity=.135*this.seed.scale.x);let u=e.useProgress,d=e.using===`nasal`,f=L.smoothstep(u,.06,.45)*(1-L.smoothstep(u,.68,.97));this.sun.update(e.elapsed,.35*n+(d?.11:.32)*f)}pose(e,t,n,r,i,a,o=!1){this.position.set(e.x,X(e.x,e.z)+e.jumpHeight,e.z),this.rotation.y=t,this.loaded?this.poseModel(e,t,n,r,i,a,o):this.fallback.pose(e,t,n,r,i,a)}},m9=new vp(-1,1,1,-1,0,1),h9=new class extends go{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},g9=class{constructor(e){this._mesh=new G(h9,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m9)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},_9=class{quality=1;projected=new z;uniforms={impact:{value:new rr(0,0,0,0)},frame:{value:new _u(1,1)},pixel:{value:new R},time:{value:0},drift:{value:0},focus:{value:0},quality:{value:1},whisper:{value:0},kaleido:{value:0},deform:{value:0}};pass=new g9(new ds({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 coord; void main(){ coord=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
  uniform sampler2D frame;
  uniform vec2 pixel;
  uniform vec4 impact;
  uniform float time, focus, drift, quality, whisper, kaleido, deform;
  varying vec2 coord;
  void main() {
    vec2 p = coord - .5;
    float edge = smoothstep(.05, .58, length(p));
    float wave = sin(13.*length(p)-time*2.8);
    vec2 uv = coord + drift * edge * (.009*wave*p + vec2(.002*cos(time*1.5+p.y*9.),0.));
    if (deform > 0.) {
      float dwarp = deform * (.3 + .7 * length(p));
      uv += vec2(
        sin(coord.y * 19. + time * 3.2) * .0042 + sin(coord.y * 7. - time * 2.1) * .003,
        cos(coord.x * 16. - time * 2.7) * .0035 + sin(coord.x * 8. + time * 1.9) * .0025) * dwarp;
    }
    vec2 split = vec2(0.);
    if (impact.w > 0.) {
      vec2 radial = coord - impact.xy;
      float r = length(radial * vec2(pixel.y/pixel.x, 1.));
      float age = 1. - impact.w, power = impact.z * impact.w * impact.w;
      float front = 1. - smoothstep(0., .14, abs(r - age * 1.42));
      split = radial / max(.05, r) * front * power;
      uv += split * .044 + vec2(sin(age * 43.), cos(age * 55.)) * .012 * power;
    }
    vec3 c = texture2D(frame, uv).rgb;
    if (impact.w > 0.) {
      c.r = texture2D(frame, uv + split * .011).r;
      c.b = texture2D(frame, uv - split * .011).b;
      c += vec3(.22,.27,.11) * impact.z * pow(impact.w, 9.);
    }
    if (focus > 0.) {
      vec2 dx = vec2(pixel.x,0.), dy = vec2(0.,pixel.y);
      vec3 blur = quality < .8 ? texture2D(frame,uv+dx).rgb
        : .25 * (texture2D(frame,uv+dx).rgb + texture2D(frame,uv-dx).rgb
               + texture2D(frame,uv+dy).rgb + texture2D(frame,uv-dy).rgb);
      c += focus * clamp(1.45*(c-blur),vec3(-.12),vec3(.12));
    }
    if (drift > 0.) {
      vec2 d = drift * edge * (p*(.024+.009*wave) + vec2(.006*sin(time*2.),.004*cos(time)));
      vec3 ghost = quality < .8 ? texture2D(frame,uv+d).rgb
        : vec3(texture2D(frame,uv+d).r, texture2D(frame,uv-.45*d).g, texture2D(frame,uv-d).b);
      c = mix(c, ghost, .69*drift*edge);
      c += drift * edge * vec3(.039, .025, .083) * (1.+.48*wave);
    }
    if (whisper > 0.) {
      float ring = smoothstep(.16, .72, length(p));
      float pulse = .5 + .5 * sin(time * 4.6 + coord.y * 23.);
      vec2 pull = vec2(sin(time * 31. + coord.y * 79.), 0.) * .0022;
      vec2 wuv = uv + vec2(.005 + .004 * pulse, 0.) * ring * whisper + pull * whisper;
      vec3 echo = texture2D(frame, wuv).rgb;
      c = mix(c, echo, .36 * whisper * ring);
      float lum = dot(c, vec3(.299, .587, .114));
      c = mix(c, vec3(lum), .24 * whisper * ring);
      c += whisper * ring * vec3(.028, .062, .086) * pulse;
      c.r = mix(c.r, texture2D(frame, uv + vec2(.005 * pulse, 0.)).r, .3 * whisper * ring);
    }
    if (kaleido > 0.) {
      float ke = smoothstep(.12, .72, length(p));
      float spin = time * 1.7 + atan(p.y, p.x) * 2.4 - length(p) * 7.;
      vec3 fringe = .5 + .5 * cos(6.28318 * (vec3(0., .33, .67) + spin));
      float shift = sin(spin) * .006 * ke * kaleido;
      vec3 splitRGB = vec3(
        texture2D(frame, uv + vec2(shift, 0.)).r,
        texture2D(frame, uv + vec2(0., shift * .7)).g,
        texture2D(frame, uv - vec2(shift, 0.)).b);
      c = mix(c, splitRGB, .26 * ke * kaleido);
      c += fringe * (.55 + .45 * sin(time * 3.4 + atan(p.y, p.x) * 3.)) * .065 * ke * kaleido;
    }
    if (deform > 0.) {
      vec2 dx = vec2(pixel.x, 0.), dy = vec2(0., pixel.y);
      vec3 blur = quality < .8 ? texture2D(frame, uv + dx).rgb
        : .25 * (texture2D(frame, uv + dx).rgb + texture2D(frame, uv - dx).rgb
               + texture2D(frame, uv + dy).rgb + texture2D(frame, uv - dy).rgb);
      c += deform * clamp(3.4 * (c - blur), vec3(-.3), vec3(.3));
      float lum = dot(c, vec3(.299, .587, .114));
      c = mix(vec3(lum), c, 1. + 2.5 * deform);
      float de = smoothstep(.1, .7, length(p));
      vec3 tint = .5 + .5 * cos(6.28318 * (vec3(0., .33, .67) + coord.y * 2.6 + time * .75 + sin(coord.x * 9. + time * 2.1) * .35));
      vec2 driftUV = vec2(sin(time * 2.3 + coord.y * 12.), cos(time * 1.9 + coord.x * 10.)) * .011 * deform * (.35 + .65 * length(p));
      vec3 ghost = texture2D(frame, uv + driftUV).rgb;
      c = mix(c, max(c, ghost * tint * 1.85), .3 * deform * de);
      c += tint * deform * (.1 * de + .045 * (.5 + .5 * sin(time * 5.2 + coord.y * 24. + coord.x * 11.)));
      c += deform * de * vec3(.05, .02, .07) * (.5 + .5 * sin(time * 3.6));
    }
    gl_FragColor = vec4(c, 1.);
  }`}));setQuality(e){this.quality=Math.min(1,Math.max(.35,Number.isFinite(e)?e:1)),this.uniforms.quality.value=this.quality}render(e,t,n,r,i,a,o=0,c=0,l=0){let u=this.uniforms,{width:d,height:f}=e.domElement,p=u.impact.value;if(p.w=0,i?.w&&a){let e=this.projected.set(i.x,i.y,i.z),t=1-L.smoothstep(e.distanceTo(a.position),3,32);e.project(a),t&&Math.abs(e.z)<=1&&Math.abs(e.x)<1.5&&Math.abs(e.y)<1.5&&p.set(.5+.5*e.x,.5+.5*e.y,t,i.w)}if(n||r||p.w||o||c||l){if(d!==u.frame.value.image.width||f!==u.frame.value.image.height){u.frame.value.dispose();let e=u.frame.value=new _u(d,f);e.minFilter=e.magFilter=s,u.pixel.value.set(1/d,1/f)}u.time.value=t,u.drift.value=L.smoothstep(Math.min(5-n,n),0,.38),u.focus.value=L.smoothstep(Math.min(10-r,r),0,.2),u.whisper.value=L.clamp(o,0,1),u.kaleido.value=L.clamp(c,0,1),u.deform.value=L.clamp(l,0,1),e.copyFramebufferToTexture(u.frame.value),this.pass.render(e)}}};function v9(e,t,n,r){let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i}function y9(e){let t=e.sampleRate,n=e.createBuffer(2,Math.ceil(t*1.18),t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=.011*Math.sqrt(48e3/t);for(let e=Math.floor(t*.035);e<r.length;e++)r[e]=(Math.random()*2-1)*i*Math.exp(-5.8*e/t);for(let[n,i]of[17,31,48,74,106].entries()){let a=i+(e?n%2?-3:4:0);r[Math.round(t*a/1e3)]=.36*(-.74)**n}}let r=e.createConvolver();return r.normalize=!1,r.buffer=n,r}function b9(e,t){let n=e.createBuffer(1,e.sampleRate*7,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=v9(e,`highpass`,32,-3),a=y9(e);a.connect(v9(e,`lowpass`,3400,-3)).connect(i);let o=e.createDynamicsCompressor();o.threshold.value=-13,o.knee.value=8,o.ratio.value=6,o.attack.value=.003,o.release.value=.16;let s=e.createGain();return s.gain.value=t,i.connect(v9(e,`lowpass`,7500,-3)).connect(o).connect(s).connect(e.destination),{ctx:e,noise:n,bus:i,room:a,master:s}}function x9({ctx:e,noise:t,bus:n}){let r=e.currentTime,i=e.createBufferSource();i.buffer=t,i.loop=!0;let a=e.createGain();a.gain.value=0,a.gain.setTargetAtTime(1,r,.38),a.connect(n);let o=e.createGain();o.gain.value=.21,i.connect(v9(e,`lowpass`,125,-3)).connect(o).connect(a);let s=v9(e,`bandpass`,510,1.6),c=e.createGain();c.gain.value=.075,i.connect(s).connect(v9(e,`lowpass`,1200,-3)).connect(c).connect(a);let l=e.createOscillator();l.frequency.value=.073;let u=e.createGain();return u.gain.value=207,l.connect(u).connect(s.frequency),l.start(r),i.start(r,Math.random()*t.duration),()=>{let t=e.currentTime;a.gain.setTargetAtTime(0,t,.035),i.stop(t+.22),l.stop(t+.22)}}function S9(e,t,n,r){e(`bandpass`,n*3.5,n*1.6,.064,r,{delay:t}),e(`triangle`,n,n*.65,.058,r*.28,{delay:t+.003})}var C9=class{mixer;volume=.65;windWanted=!1;stopWind;playing=0;channels=new Map;bgmCurrent;bgmCurrentIndex=-1;bgmWantedIndex=0;bgmUnlocked=!1;bgmTimer=null;bgmLifecycleBound=!1;bgmLive=new Set;bgmTracks=[`audio/battle-1.mp3`,`audio/battle-2.mp3`,`audio/battle-3.mp3`,`audio/battle-4.mp3`];bgmVolume(){return Math.max(0,Math.min(1,this.volume*.38))}bindBgmLifecycle(){this.bgmLifecycleBound||(this.bgmLifecycleBound=!0,document.addEventListener(`visibilitychange`,()=>{if(document.hidden)for(let e of Array.from(this.bgmLive))e.pause();else this.bgmCurrent&&this.bgmCurrent.paused&&this.bgmCurrent.play().catch(()=>{})}),window.addEventListener(`pagehide`,()=>{for(let e of Array.from(this.bgmLive))e.pause()}),window.addEventListener(`pageshow`,()=>{this.bgmCurrent&&this.bgmCurrent.paused&&this.bgmCurrent.play().catch(()=>{})}))}switchBgm(e){let t=Math.max(0,Math.min(this.bgmTracks.length-1,Math.round(e)));if(this.bgmWantedIndex=t,!this.bgmUnlocked||typeof Audio>`u`)return;if(this.bgmCurrentIndex===t&&this.bgmCurrent){this.bgmCurrent.paused&&this.bgmCurrent.play().catch(()=>{});return}this.bgmCurrentIndex=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);let n=this.bgmCurrent,r=n?n.volume:0;for(let e of Array.from(this.bgmLive))e!==n&&(e.pause(),this.bgmLive.delete(e));let i=new Audio(new URL(this.bgmTracks[t],document.baseURI).href);i.loop=!0,i.preload=`auto`,i.volume=0,this.bgmLive.add(i),this.bgmCurrent=i,this.bindBgmLifecycle(),i.play().catch(()=>{});let a=0,o=window.setInterval(()=>{a++;let e=Math.min(1,a/16);n&&(n.volume=Math.max(0,Math.min(1,r*(1-e)))),i.volume=Math.max(0,Math.min(1,this.bgmVolume()*e)),e>=1&&(window.clearInterval(o),this.bgmTimer===o&&(this.bgmTimer=null),n&&(n.pause(),this.bgmLive.delete(n)),i.volume=this.bgmVolume())},45);this.bgmTimer=o}battleBgm(e){this.switchBgm(e)}unlock(){if(this.bgmUnlocked=!0,this.switchBgm(this.bgmWantedIndex),!this.mixer){if(typeof AudioContext>`u`)return;let e=new AudioContext({latencyHint:`interactive`});this.mixer=b9(e,this.volume),this.windWanted&&(this.stopWind=x9(this.mixer))}let{ctx:e}=this.mixer;e.state!==`running`&&e.resume().catch(()=>{})}setVolume(e){if(Number.isFinite(e)&&(this.volume=Math.max(0,Math.min(1,e)),this.bgmCurrent&&(this.bgmCurrent.volume=this.bgmVolume()),this.mixer)){let{master:e,ctx:t}=this.mixer;e.gain.setTargetAtTime(this.volume,t.currentTime,.015)}}ambient(e){this.windWanted!==e&&(this.windWanted=e,e&&this.mixer&&(this.stopWind=x9(this.mixer)),e||(this.stopWind?.(),this.stopWind=void 0))}voice(e,t,n,r=2){if(!this.mixer||!this.volume||this.playing>=(e===`end`?16:15))return;let{ctx:i,noise:a,room:o,bus:s}=this.mixer,c=this.channels.get(e)??{next:0,count:0},l=i.currentTime;if(c.count>=r||c.next>l+.025)return;let u=Math.max(c.next,l);c.next=u+t,c.count++,this.channels.set(e,c),this.playing++;let d=i.createGain();d.gain.value=n,d.connect(o);let f=e===`bell`||e===`click`?1:.965+Math.random()*.07,p=0;return(e,t,n,r,o,{delay:l=0,attack:m=.002,q:h}={})=>{let g=u+l,_=g+r,v=i.createGain(),y,b;if(v.gain.setValueAtTime(0,g),v.gain.linearRampToValueAtTime(o,g+m),v.gain.exponentialRampToValueAtTime(o*.004,_-.002),v.gain.linearRampToValueAtTime(0,_),v.connect(s),v.connect(d),e===`lowpass`||e===`bandpass`){y=i.createBufferSource(),y.buffer=a;let n=v9(i,e,t,h??(e===`lowpass`?-3:1.1));y.connect(n).connect(v),b=n.frequency}else y=i.createOscillator(),y.type=e,y.connect(v),b=y.frequency;b.setValueAtTime(t*f,g),b.exponentialRampToValueAtTime(n*f,g+r*.6),p++,y.onended=()=>{v.disconnect(),--p===0&&(d.disconnect(),c.count--,this.playing--)},`buffer`in y?y.start(g,Math.random()*(a.duration-r)):y.start(g),y.stop(_)}}bell(){let e=this.voice(`bell`,2.5,.7,1);if(e){e(`bandpass`,2150,930,.085,.22);for(let[t,n,r]of[[482,3.9,.105],[484.4,3.35,.045],[657,2.5,.045],[988,2.1,.057],[1326,1.55,.033],[1968,.92,.019],[2686,.48,.01]])e(`sine`,t,t,n,r,{attack:.004})}}step(e){let t=this.voice(`step`,.105,.25);if(!t)return;let n=e?1.3:1;t(`sine`,107,54,.15,.092*n,{attack:.007}),t(`lowpass`,740,175,.14,.35*n),t(`bandpass`,1180,450,.16,.095*n,{delay:.036,attack:.015})}shot(e,t=!1){if(e===1){let e=this.voice(`shotgun`,0,.47);if(!e)return;t&&(e(`sine`,112,36,.58,.92,{attack:.005}),e(`sine`,64,26,.62,.58,{delay:.012,attack:.01})),e(`triangle`,137,41,t?.46:.36,t?.78:.46),e(`bandpass`,1800,450,t?.19:.16,t?1:.82,{q:.75}),e(`lowpass`,t?2600:2400,t?150:180,t?.58:.47,t?1.25:1.02,{delay:t?.008:.011}),e(`lowpass`,t?1150:1050,t?82:100,t?.6:.49,t?.88:.68,{delay:t?.03:.034}),S9(e,.33,370,t?.4:.3),S9(e,.46,540,t?.48:.36)}else if(e===2){let e=this.voice(`lmg`,.068,.19,4);if(!e)return;e(`triangle`,128,64,.125,.3),e(`lowpass`,1680,320,.143,.66),e(`bandpass`,1260,640,.085,.45),S9(e,.037,675,.24)}else{let e=this.voice(`rifle`,.04,.3,8);if(!e)return;e(`sine`,190,58,.17,.34),e(`bandpass`,2900,940,.073,.63,{q:.85}),e(`lowpass`,1920,250,.22,.75),e(`triangle`,810,340,.053,.078,{delay:.048})}}toss(){let e=this.voice(`toss`,.24,.18);e&&(S9(e,0,880,.29),e(`bandpass`,1850,320,.27,.34,{attack:.04,q:.65}))}explode(e){let t=this.voice(`blast`,0,.58,3);if(!t)return;let n=1/(1+e*.036);t(`bandpass`,3300,480,.19,1.5*n,{q:.7}),t(`lowpass`,4100,110,.86,1.65*n),t(`triangle`,167,35,.48,.94*n),t(`sine`,92,32,.83,1.2*n,{attack:.009}),t(`lowpass`,890,65,1.18,1.2*n,{delay:.085,attack:.038});for(let e=0;e<8;e++)t(`bandpass`,3100+Math.random()*2400,1100,.09,.28*n,{delay:.09+e*.058,q:3})}spawn(){let e=this.voice(`spawn`,.38,.58);e&&(e(`bandpass`,240,1150,1.05,.26,{attack:.61,q:2.7}),e(`lowpass`,310,1200,1.16,.23,{attack:.63}),e(`triangle`,98,43,.94,.092,{delay:.14,attack:.42}))}whisperer(e){let t=this.voice(`whisperer`,2.05,.62,2);if(!t)return;let n=1/(1+e*.035);t(`bandpass`,210,1380,1.76,.24*n,{attack:1.12,q:3.4}),t(`bandpass`,640,2600,1.68,.12*n,{delay:.12,attack:1.2,q:5.2}),t(`triangle`,74,96,1.72,.12*n,{attack:1.02}),t(`sine`,148,127,1.55,.06*n,{delay:.18,attack:.88});for(let e=0;e<4;e++)t(`bandpass`,480+e*170,310+e*110,.18,.18*n,{delay:.34+e*.34,attack:.09,q:6})}whisper(e){let t=this.voice(`whisper`,1.05,.72,2);if(!t)return;let n=1/(1+e*.028);t(`bandpass`,3e3,360,.52,.44*n,{q:5.5}),t(`lowpass`,1250,150,.82,.42*n,{attack:.015}),t(`triangle`,220,82,.62,.22*n),t(`sine`,58,41,.9,.34*n,{attack:.012});for(let[e,r,i]of[[355,1,.08],[571,.86,.055],[839,.73,.04]])t(`sine`,e,e*.93,r,i*n,{delay:.03,attack:.02})}whisperGone(){let e=this.voice(`whisperGone`,.48,.55);if(e){e(`bandpass`,1650,180,.44,.34,{q:1.8}),e(`lowpass`,2200,90,.5,.26);for(let t=0;t<5;t++){let n=880+t*213;e(`sine`,n,n*1.12,.42,.035,{delay:t*.035,attack:.012})}}}deform(e){let t=this.voice(`deform`,.42,.52,1);t&&(e?(t(`bandpass`,420,3200,.42,.34,{q:3.2}),t(`sine`,180,760,.48,.12,{attack:.02}),t(`triangle`,90,240,.4,.2,{delay:.03})):(t(`bandpass`,2400,280,.36,.28,{q:2.8}),t(`triangle`,520,110,.4,.16)))}blade(e,t=!1){if(e===0){let e=this.voice(`bladeSweep`,.28,.42,2);if(!e)return;e(`bandpass`,2500,460,.19,.34,{q:2.4}),e(`triangle`,620,220,.2,.1,{attack:.01}),e(`lowpass`,1500,260,.22,.16)}else if(e===1){let e=this.voice(`bladeDash`,.3,.48,2);if(!e)return;e(`bandpass`,1700,280,.26,.42,{q:1.8}),e(`lowpass`,2100,180,.28,.3,{attack:.008}),e(`sine`,180,70,.3,.14)}else{let e=this.voice(`bladeSlam`,.48,.58,2);if(!e)return;e(`lowpass`,1900,110,.42,.46,{attack:.006}),e(`sine`,t?98:86,38,.5,.5,{attack:.008}),e(`bandpass`,3400,760,.24,.26,{delay:.03,q:3.2});for(let t=0;t<4;t++){let n=1400+t*420;e(`sine`,n,n*.86,.22,.04,{delay:.04+t*.025})}}}bossAwake(){let e=this.voice(`bossAwake`,2.2,.7,2);e&&(e(`lowpass`,280,1150,1.7,.34,{attack:1.2}),e(`triangle`,62,91,1.85,.3,{attack:.9}),e(`sine`,93,71,1.65,.18,{delay:.2,attack:.8}),e(`bandpass`,720,2450,1.35,.16,{delay:.35,attack:.9,q:3.4}))}bossSwipe(){let e=this.voice(`bossSwipe`,.48,.46,2);e&&(e(`bandpass`,1850,220,.34,.48,{q:1.2}),e(`lowpass`,760,110,.42,.34,{attack:.01}),e(`sine`,98,52,.38,.22))}bossInk(){let e=this.voice(`bossInk`,.42,.42,2);e&&(e(`bandpass`,760,2500,.28,.42,{q:2.8}),e(`triangle`,164,88,.34,.28),e(`sine`,122,73,.5,.16,{delay:.03}))}bossSlam(){let e=this.voice(`bossSlam`,.9,.64,2);e&&(e(`lowpass`,1850,74,.78,.62,{attack:.008}),e(`sine`,78,31,.9,.66,{attack:.01}),e(`bandpass`,640,180,.52,.28,{delay:.04,q:1.6}))}bossBreak(){let e=this.voice(`bossBreak`,1.6,.72,1);if(e){e(`bandpass`,2600,340,1.15,.54,{attack:.02,q:2.6}),e(`lowpass`,1300,90,1.35,.48,{attack:.02}),e(`triangle`,246,69,1.25,.3);for(let t=0;t<6;t++){let n=420+t*173;e(`sine`,n,n*1.22,.82,.052,{delay:.05+t*.06,attack:.015})}}}bossDie(){let e=this.voice(`bossDie`,1.9,.74,1);if(e){e(`bandpass`,3100,180,1.55,.5,{q:4.5}),e(`lowpass`,1900,65,1.7,.58,{attack:.015}),e(`triangle`,92,34,1.45,.34);for(let t=0;t<8;t++){let n=660+t*149;e(`sine`,n,n*.86,1.15,.042,{delay:.08+t*.05,attack:.02})}}}shatter(){let e=this.voice(`shatter`,.085,.39,3);if(e){e(`lowpass`,1420,145,.28,.61),e(`bandpass`,2700,570,.23,.35);for(let t=0;t<4;t++){let n=1050+Math.random()*1750;e(`sine`,n,n*.83,.16,.035,{delay:.035*t+Math.random()*.025})}}}hurt(){let e=this.voice(`hurt`,.19,.2);e&&(e(`triangle`,162,38,.31,.34),e(`lowpass`,870,125,.35,.74),e(`sine`,72,47,.23,.14,{delay:.15,attack:.016}))}swap(){let e=this.voice(`swap`,.14,.2);e&&(e(`bandpass`,530,1470,.2,.24,{attack:.055}),S9(e,.095,490,.35))}reload(){let e=this.voice(`reload`,.72,.22,1);e&&(S9(e,0,660,.36),e(`bandpass`,1730,430,.27,.24,{delay:.05,attack:.036}),S9(e,.42,290,.5),e(`bandpass`,610,1880,.18,.27,{delay:.62,attack:.055}),S9(e,.73,570,.43))}pickup(){let e=this.voice(`pickup`,.1,.29);e&&(S9(e,0,790,.23),e(`sine`,1260,1280,.25,.053),e(`sine`,1860,1860,.14,.026))}use(e){let t=this.voice(`use`,.22,.34);t&&(S9(t,0,e?740:410,.26),e?(t(`bandpass`,600,3100,.58,.22,{attack:.17}),t(`triangle`,125,360,.46,.075,{attack:.12})):(t(`bandpass`,1350,460,.54,.25,{attack:.09}),t(`lowpass`,760,170,.43,.28,{delay:.21,attack:.065})))}end(e){let t=this.voice(`end`,1,.72,1);t&&(e?(t(`bandpass`,370,2300,1.6,.18,{attack:.35}),S9(t,.34,820,.32),t(`sine`,1020,1020,1.56,.074,{delay:.34}),t(`sine`,1623,1623,.91,.033,{delay:.34})):(t(`lowpass`,1280,76,1.65,.62,{attack:.04}),t(`triangle`,113,34,1.36,.24,{attack:.012}),t(`bandpass`,730,150,1.74,.27,{attack:.33,q:2.5})))}click(){let e=this.voice(`click`,.05,.07);e&&S9(e,0,640,.19)}},$=e=>document.getElementById(e);function w9(e,t){let n=$(e);n.textContent!==String(t)&&(n.textContent=String(t))}var T9=class{mobile;constructor(e=!1){this.mobile=e}until=0;marker=0;ammo=``;gunIndex=-1;refresh=0;reloadText=``;reset(){this.marker=this.until=this.refresh=0,this.ammo=``,this.reloadText=``}mode(e,t){if(this.refresh=0,$(`menu`).hidden=e!==`menu`,$(`hud`).hidden=e!==`playing`,$(`pause`).hidden=e===`menu`||e===`playing`,e!==`playing`&&($(`boss`).hidden=!0,$(`hud`).classList.remove(`boss-active`),$(`deform-slot`).hidden=!0,$(`m-shift`).hidden=!0),$(`pause`).hidden)return;let n=e===`paused`,r=e===`won`;w9(`heading`,n?`游戏暂停`:r?`突围成功`:`理智耗尽`),w9(`status`,n?`PAUSED`:r?`ESCAPED`:`GAME OVER`),$(`pause`).dataset.state=e,$(`stats`).innerHTML=`<div>用时<strong>${Math.floor(t.elapsed/60)}:${String(Math.floor(t.elapsed%60)).padStart(2,`0`)}</strong></div><div>击散影子<strong>${t.kills}</strong></div>`,w9(`resume-label`,n?`继续游戏`:`再来一次`),$(`resume-icon`).setAttribute(`href`,n?`#play`:`#retry`),$(`restart`).hidden=!n}notify(e,t,n=1.75){this.refresh=0,this.until=t+n,w9(`toast`,e)}hit(e){e!==0&&(this.marker=.17,$(`marker`).style.color=e===2?`#ff494f`:`#f1ffff`)}update(e,t,n,r,i=!1,a,o){let s=(a?{title:`操场 · 谵妄母体`,hint:a.state===`transition`?`母体正在重组 · 准备第二阶段`:`击溃万花筒，解除校门封锁`,x:a.x,z:a.z}:null)??c3(t,r),c=t.weapons,l=c.infiniteFire(t.timer>0)||c.melee,u=(this.refresh-=e)<=0;if(u){this.refresh=.05,w9(`location`,s.title),w9(`goal`,s.hint);let e=s.x-t.x,i=s.z-t.z;$(`compass`).querySelector(`svg`).style.transform=`rotate(${Math.atan2(e,-i)+n}rad)`,w9(`distance`,`${Math.ceil(Math.hypot(e,i))} m`),w9(`objective`,a?`03 / 03　击溃操场上的谵妄母体`:r?`03 / 03　冲出校门`:t.hasKey?`03 / 03　已取得校门钥匙`:t.visitedGate?`02 / 03　三楼男厕 · 寻找钥匙`:`01 / 03　抵达校门`);let o=t.visitedGate&&!t.hasKey&&uy(t);if($(`search`).hidden=!o||this.mobile,$(`pickup`).hidden=!this.mobile||!o,$(`boss`).hidden=!a,$(`hud`).classList.toggle(`boss-active`,!!a),a){w9(`boss-name`,a.name);let e=Math.max(0,Math.min(1,a.hp/a.maxHp))*100;$(`boss-fill-0`).style.width=`${a.bar===0?e:0}%`,$(`boss-fill-1`).style.width=`${a.bar===1?e:0}%`,$(`boss-bar-0`).classList.toggle(`active`,a.bar===0),$(`boss-bar-1`).classList.toggle(`active`,a.bar===1),$(`boss-bar-0`).classList.toggle(`spent`,a.bar>0),$(`boss`).dataset.state=a.state}}this.marker=Math.max(0,this.marker-e),$(`marker`).style.opacity=String(this.marker*10),$(`toast`).hidden=t.elapsed>=this.until,$(`wound`).style.opacity=String(Math.max(0,t.immune-.46)*2.8),$(`blackout`).style.opacity=String(Math.max(0,46-t.sanity)/45),u&&(w9(`sanity`,Math.ceil(t.sanity)),$(`healthbar`).style.width=t.sanity+`%`,$(`healthbar`).classList.toggle(`low`,t.sanity<34),w9(`heal`,t.heal),w9(`boosts`,t.boosts),w9(`timer`,t.timer?Math.ceil(t.timer)+`s`:``),w9(`grenades`,t.grenades),w9(`recovery`,t.recovery?Math.ceil(t.recovery)+`s`:``),$(`deform-slot`).hidden=!t.deformUnlocked,$(`deform-slot`).classList.toggle(`active`,t.deform),w9(`deform-state`,t.deform?`变形中`:`变形`),$(`m-shift`).hidden=!t.deformUnlocked,$(`m-shift`).classList.toggle(`active`,t.deform),$(`m-shift`).setAttribute(`aria-pressed`,String(t.deform)),this.gunIndex!==c.index&&(this.gunIndex=c.index,w9(`gun`,`${c.index+1}  /  ${c.gun.name}`),this.mobile&&$(`weapon-icon`).setAttribute(`href`,[`#rifle`,`#shotgun`,`#lmg`,`#blade`][c.index])));let d=l?`∞`:String(c.rounds);this.ammo!==d&&($(`ammo`).innerHTML=`${d} <small>/ ∞</small>`,this.ammo=d),$(`reticle`).classList.toggle(`aiming`,i),$(`reload`).classList.toggle(`using`,!!t.using);let f=!l&&!c.loading&&!t.using&&c.rounds<=Math.max(1,c.gun.mag*.2);this.mobile&&u&&$(`m-reload`).classList.toggle(`low`,f);let p=[`横扫`,`冲刺`,`下劈`],m=o&&c.melee?o.active===null?`冰刃 · 下一击 ${p[o.combo]}`:`冰刃 · ${p[o.active]}!`:``,h=t.using===`grenade`?`投掷 · 毒扁豆碱手榴弹`:t.using?`${t.using===`nasal`?`鼻喷 · 艾司氯胺酮`:`口服 · 苯基呲拉西坦`}  ${(Math.ceil(t.useRemaining*10)/10).toFixed(1)}s`:c.melee?m:c.loading?`${c.index===0?`装入药板 ${Math.min(5,Math.floor(pb(c.progress))+1)}/5`:c.index===1?`装填药筒`:`更换药瓶`}  ${c.loading.toFixed(1)}s`:l?`苯基呲拉西坦 · 弹药无限`:f&&!this.mobile?`[R] 换弹`:``;(u||h!==this.reloadText)&&(w9(`reload`,h),this.reloadText=h)}},E9=.86;function eS(e,t,n=46){let r=Math.hypot(e,t),i=Math.min(1,r/n),a=r>n?n/r:1,o=e*a/n,s=t*a/n;return{x:o,y:s,side:o,forward:s===0?0:-s,magnitude:i,sprint:i>=E9}}var tS=e=>document.getElementById(e),nS=(e,t,n)=>Math.min(n,Math.max(t,e)),rS=class{look;moveX=0;moveY=0;sprint=!1;touchMode=`ontouchstart`in window||(navigator.maxTouchPoints??0)>0;stickRadius=43;moveTouch=null;lookTouch=null;originX=0;originY=0;lastLookX=0;lastLookY=0;zone=tS(`mobile-move`);stick=tS(`mobile-stick`);knob=this.stick.querySelector(`i`);lookZone=tS(`mobile-look`);constructor(e,t){this.look=t,this.bindStick(),this.bindLook(),this.shieldTouch(e)}shieldTouch(e){let t=t=>{!e.hidden&&t.cancelable&&t.preventDefault()};for(let e of[`touchstart`,`touchmove`])document.addEventListener(e,t,{passive:!1,capture:!0});for(let e of[`gesturestart`,`gesturechange`,`gestureend`,`dblclick`])document.addEventListener(e,t,{passive:!1,capture:!0})}onPointer(e,t,n){e.addEventListener(t,e=>{this.touchMode&&e.pointerType===`touch`||n(e)})}tap(e,t){let n=tS(e);this.touchMode&&n.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),t()},{passive:!1}),this.onPointer(n,`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),e.button===0&&t()}),n.addEventListener(`click`,e=>{e.detail===0&&t()}),n.addEventListener(`contextmenu`,e=>e.preventDefault())}capture(e,t){try{e.setPointerCapture(t)}catch{}}touchById(e,t){if(t===null)return null;for(let n=0;n<e.length;n++)if(e[n].identifier===t)return e[n];return null}safePx(e){let t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(e));return Number.isFinite(t)?t:0}bindStick(){if(this.zone.addEventListener(`contextmenu`,e=>e.preventDefault()),this.touchMode){this.zone.addEventListener(`touchstart`,e=>{if(this.moveTouch!==null)return;let t=e.changedTouches[0];t&&(e.preventDefault(),e.stopPropagation(),this.moveTouch=t.identifier,this.beginStick(t.clientX,t.clientY))},{passive:!1}),this.zone.addEventListener(`touchmove`,e=>{let t=this.touchById(e.changedTouches,this.moveTouch);t&&(e.preventDefault(),this.updateStick(t.clientX-this.originX,t.clientY-this.originY))},{passive:!1});let e=e=>{this.touchById(e.changedTouches,this.moveTouch)&&this.endStick()};this.zone.addEventListener(`touchend`,e),this.zone.addEventListener(`touchcancel`,e)}this.onPointer(this.zone,`pointerdown`,e=>{this.moveTouch===null&&(e.preventDefault(),e.stopPropagation(),this.moveTouch=e.pointerId,this.capture(this.zone,e.pointerId),this.beginStick(e.clientX,e.clientY))}),this.onPointer(this.zone,`pointermove`,e=>{e.pointerId===this.moveTouch&&(e.preventDefault(),this.updateStick(e.clientX-this.originX,e.clientY-this.originY))});let e=e=>{e.pointerId===this.moveTouch&&this.endStick()};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])this.onPointer(this.zone,t,e)}beginStick(e,t){let n=this.zone.getBoundingClientRect();this.stickRadius=Math.min(46,Math.max(34,Math.min(innerWidth,innerHeight)*.11)),this.originX=e,this.originY=t;let r=this.safePx(`--sal`),i=this.safePx(`--sab`),a=nS(e-n.left,62+r,Math.max(62+r,n.width-62)),o=nS(n.bottom-t,62+i,Math.max(62+i,n.height-62));this.stick.style.left=`${a.toFixed(1)}px`,this.stick.style.bottom=`${o.toFixed(1)}px`,this.stick.classList.add(`active`),this.updateStick(0,0)}updateStick(e,t){let n=eS(e,t,this.stickRadius);this.moveX=n.side,this.moveY=n.forward,this.sprint=n.sprint,this.knob.style.transform=`translate(calc(-50% + ${(n.x*this.stickRadius).toFixed(1)}px), calc(-50% + ${(n.y*this.stickRadius).toFixed(1)}px))`}endStick(){this.moveTouch=null,this.moveX=this.moveY=0,this.sprint=!1,this.stick.classList.remove(`active`),this.stick.style.left=this.stick.style.bottom=``,this.knob.style.transform=`translate(-50%, -50%)`}bindLook(){if(this.touchMode){this.lookZone.addEventListener(`touchstart`,e=>{if(this.lookTouch!==null)return;let t=e.changedTouches[0];t&&(e.preventDefault(),e.stopPropagation(),this.lookTouch=t.identifier,this.lastLookX=t.clientX,this.lastLookY=t.clientY)},{passive:!1}),this.lookZone.addEventListener(`touchmove`,e=>{let t=this.touchById(e.changedTouches,this.lookTouch);if(!t)return;e.preventDefault();let n=t.clientX-this.lastLookX,r=t.clientY-this.lastLookY;this.lastLookX=t.clientX,this.lastLookY=t.clientY,(n||r)&&this.look(n,r)},{passive:!1});let e=e=>{this.touchById(e.changedTouches,this.lookTouch)&&(this.lookTouch=null)};this.lookZone.addEventListener(`touchend`,e),this.lookZone.addEventListener(`touchcancel`,e)}this.onPointer(this.lookZone,`pointerdown`,e=>{this.lookTouch===null&&(e.preventDefault(),e.stopPropagation(),this.lookTouch=e.pointerId,this.capture(this.lookZone,e.pointerId),this.lastLookX=e.clientX,this.lastLookY=e.clientY)}),this.onPointer(this.lookZone,`pointermove`,e=>{if(e.pointerId!==this.lookTouch)return;e.preventDefault();let t=e.clientX-this.lastLookX,n=e.clientY-this.lastLookY;this.lastLookX=e.clientX,this.lastLookY=e.clientY,(t||n)&&this.look(t,n)});let e=e=>{e.pointerId===this.lookTouch&&(this.lookTouch=null)};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])this.onPointer(this.lookZone,t,e)}reset(){this.lookTouch=null,this.endStick()}},iS=class extends rS{actions;fireTouch=null;fireX=0;fireY=0;fire=tS(`m-fire`);aim=tS(`m-aim`);grenade=tS(`m-grenade`);grenadeTouch=null;grenadeX=0;grenadeY=0;grenadeDown=!1;constructor(e){super(tS(`hud`),e.look),this.actions=e,tS(`m-nasal`).append(tS(`heal`),tS(`recovery`)),tS(`m-oral`).append(tS(`boosts`),tS(`timer`)),tS(`m-grenade`).append(tS(`grenades`)),this.bindFire(),this.bindGrenade(),this.tap(`m-aim`,()=>this.actions.toggleAim()),this.tap(`m-jump`,()=>this.actions.jump()),this.tap(`m-reload`,()=>this.actions.reload()),this.tap(`m-switch`,()=>this.actions.equipNext()),this.tap(`m-nasal`,()=>this.actions.use(`nasal`)),this.tap(`m-oral`,()=>this.actions.use(`oral`)),this.tap(`m-pause`,()=>this.actions.pause()),this.tap(`m-view`,()=>this.actions.view()),this.tap(`m-shift`,()=>this.actions.deform()),this.tap(`search`,()=>this.actions.search()),this.tap(`pickup`,()=>this.actions.search())}bindGrenade(){let e=this.grenade,t=(e,t)=>{let n=e-this.grenadeX,r=t-this.grenadeY;this.grenadeX=e,this.grenadeY=t,(n||r)&&this.actions.look(n,r)},n=(t,n,r)=>{this.grenadeTouch===null&&(this.grenadeTouch=t,this.grenadeX=n,this.grenadeY=r,this.grenadeDown=!0,e.classList.add(`active`),this.actions.grenadePress())},r=()=>{(this.grenadeDown||this.grenadeTouch!==null)&&(this.grenadeTouch=null,this.grenadeDown=!1,e.classList.remove(`active`),this.actions.grenadeRelease())};if(this.touchMode){e.addEventListener(`touchstart`,e=>{if(this.grenadeTouch!==null)return;let t=e.changedTouches[0];t&&(e.preventDefault(),e.stopPropagation(),n(t.identifier,t.clientX,t.clientY))},{passive:!1}),e.addEventListener(`touchmove`,e=>{let n=this.touchById(e.changedTouches,this.grenadeTouch);n&&(e.preventDefault(),t(n.clientX,n.clientY))},{passive:!1});let i=e=>{this.touchById(e.changedTouches,this.grenadeTouch)&&(e.preventDefault(),e.stopPropagation(),r())};for(let t of[`touchend`,`touchcancel`])e.addEventListener(t,i,{passive:!1})}this.onPointer(e,`pointerdown`,t=>{t.button===0&&this.grenadeTouch===null&&(t.preventDefault(),t.stopPropagation(),this.capture(e,t.pointerId),n(t.pointerId,t.clientX,t.clientY))}),this.onPointer(e,`pointermove`,e=>{e.pointerId===this.grenadeTouch&&(e.preventDefault(),t(e.clientX,e.clientY))});let i=e=>{e.pointerId===this.grenadeTouch&&(e.preventDefault(),e.stopPropagation(),r())};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])this.onPointer(e,t,i);e.addEventListener(`click`,e=>{e.detail===0&&(n(-1,0,0),r())}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}bindFire(){let e=(e,t)=>{let n=e-this.fireX,r=t-this.fireY;this.fireX=e,this.fireY=t,(n||r)&&this.actions.look(n,r)},t=()=>{this.fireTouch!==null&&(this.fireTouch=null,this.fire.classList.remove(`active`),this.actions.fireRelease())};if(this.fire.addEventListener(`contextmenu`,e=>e.preventDefault()),this.touchMode){this.fire.addEventListener(`touchstart`,e=>{if(this.fireTouch!==null)return;let t=e.changedTouches[0];t&&(e.preventDefault(),e.stopPropagation(),this.fireTouch=t.identifier,this.fireX=t.clientX,this.fireY=t.clientY,this.fire.classList.add(`active`),this.actions.firePress())},{passive:!1}),this.fire.addEventListener(`touchmove`,t=>{let n=this.touchById(t.changedTouches,this.fireTouch);n&&(t.preventDefault(),e(n.clientX,n.clientY))},{passive:!1});let n=e=>{this.touchById(e.changedTouches,this.fireTouch)&&t()};this.fire.addEventListener(`touchend`,n),this.fire.addEventListener(`touchcancel`,n)}this.onPointer(this.fire,`pointerdown`,e=>{e.button===0&&this.fireTouch===null&&(e.preventDefault(),e.stopPropagation(),this.fireTouch=e.pointerId,this.capture(this.fire,e.pointerId),this.fireX=e.clientX,this.fireY=e.clientY,this.fire.classList.add(`active`),this.actions.firePress())}),this.onPointer(this.fire,`pointermove`,t=>{t.pointerId===this.fireTouch&&(t.preventDefault(),e(t.clientX,t.clientY))});let n=e=>{e.pointerId===this.fireTouch&&t()};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])this.onPointer(this.fire,e,n)}setAiming(e){this.aim.classList.contains(`active`)!==e&&(this.aim.classList.toggle(`active`,e),this.aim.setAttribute(`aria-pressed`,String(e)),this.aim.setAttribute(`aria-label`,e?`关镜`:`开镜`))}reset(){super.reset(),this.fireTouch=null,this.grenadeTouch=null,this.grenadeDown=!1,this.fire.classList.remove(`active`),this.grenade.classList.remove(`active`),this.setAiming(!1)}};function aS(e){return sy(e.x,e.z)?130+(e.z+62):e.x>=55?62+Math.min(e.x,68)+Math.max(0,e.z+62):e.x>9?62+e.x:5-e.z}var oS=[[0,4,-9,5,1.05,0,1.32],[6,4,-15,7,.54,.13,1.32],[13,5,-24,12,.48,.15,5.26],[23,5,-36,15,.37,.22,5.26],[35,5,-50,16,.36,.22,5.26],[46,5,-59,13,.42,.18,5.26],[56,11,-62,9,.49,.25,5.2],[63,21,-62,12,.4,.25,3.2],[73,33,-62,16,.33,.27,3.2],[85,46,-62,15,.34,.24,5.2],[99,63,-62,19,.3,.22,5.2],[116,68,-44,23,.28,.23,18],[136,60,-26,25,.25,.28,26],[159,55,-4,28,.23,.3,30],[185,51,19,28,.23,.28,27],[209,ny.x,43,32,.21,.26,16]],sS=[[242,50,29,12,.35,.17,16],[220,54,4,14,.31,.2,22],[195,59,-22,14,.32,.22,22],[169,68,-45,12,.35,.2,15],[147,60,-62,10,.42,.17,4],[127,46,-62,9,.46,.18,4.8],[111,33,-62,9,.42,.16,3.2],[98,19,-62,10,.42,.18,3.2],[83,5,-60,9,.4,.18,4.8],[66,5,-46,9,.46,.15,4.8],[54,5,-29,8,.42,.13,4.8]],cS=[[30,5,-39,8,.42,.13,4.8],[43,5,-59,10,.42,.18,4.8],[61,18,-62,8,.44,.15,4.8],[72,31,-62,10,.4,.2,3.2],[87,45,-62,10,.43,.18,4.8],[102,62,-62,11,.4,.17,4],[120,68,-44,14,.36,.21,18],[139,60,-22,14,.31,.2,20],[165,54,4,15,.3,.22,22],[189,50,25,17,.26,.23,22],[215,ny.x,43,18,.24,.25,16]],lS=[{x:3.8,z:-12,slot:`boosts`},{x:5.1,z:-33,slot:`heal`},{x:5.2,z:-61.5,slot:`boosts`},{x:26,z:-62,slot:`heal`},{x:37,z:-62,slot:`boosts`},{x:61.5,z:-71,slot:`heal`},{x:74.5,z:-71,slot:`boosts`},{x:62,z:-25,slot:`heal`},{x:57,z:2,slot:`boosts`},{x:52,z:27,slot:`heal`},{x:4,z:-24,slot:`grenades`},{x:47,z:-62,slot:`grenades`},{x:68,z:-45,slot:`grenades`},{x:50,z:41,slot:`grenades`}],uS=class{track=oS;current=0;active=[];update(e,t,n,r,i=0){let a=t.hasKey?cS:t.visitedGate?sS:oS;this.track!==a&&(this.track=a,this.current=0,this.active.length=0);let o=a!==oS,s=a===sS?-1:1,c=aS(t);for(;this.current<a.length&&s*(c-a[this.current][0])>=0;){let e=a[this.current++];this.active.push({wave:e,left:e[3],timer:0})}for(let a of this.active){let[,l,u,,d,f,p]=a.wave;if(s*(c-aS({x:l,z:u}))>9){a.left=0;continue}if(a.timer-=e,a.timer>0||n>=28)continue;let m=(Math.random()-.5)*p,h=l>9&&!sy(l,u),g=h?l:l+m,_=h?u+m:u;if(Math.hypot(t.x-g,t.z-_)<3.5)continue;let v=o&&a.left===a.wave[3];o&&i<2&&(v||Math.random()<.08)?(r(g,_,!1,!0),i++):r(g,_,Math.random()<f,!1),n++,a.timer=d,a.left--}this.active=this.active.filter(e=>e.left>0)}},dS=8;function fS(e=Math.random()){return e<.42?`heal`:e<.74?`boosts`:`grenades`}var pS=class{items=[];textures=new Map;colors={heal:`#76fcff`,boosts:`#f8af4b`,grenades:`#afff53`};drops=[];scene;constructor(e){this.scene=e;for(let e of Object.keys(this.colors))this.textures.set(e,Sy(128,128,t=>{t.fillStyle=this.colors[e],t.beginPath(),t.arc(64,64,60,0,7),t.fill(),t.fillStyle=`#102339`,e===`grenades`?(t.scale(8,8),t.fill(new Path2D(document.querySelector(`#grenade-icon path`).getAttribute(`d`)),`evenodd`)):e===`boosts`?t.fill(new Path2D(`M73 10 29 74H59L53 118 101 48H72Z`)):(t.fillRect(50,23,28,82),t.fillRect(23,50,82,28))}));for(let t of lS){let n=this.make(t.slot);n.position.set(t.x,0,t.z),e.add(n),this.items.push(n)}for(let t=0;t<dS;t++){let n=this.make(`heal`);n.visible=!1,e.add(n),this.drops.push({slot:`heal`,x:0,z:0,obj:n,active:!1,phase:t*1.7})}}make(e){let t=new K,n=new gc(new nc({map:this.textures.get(e),transparent:!0}));n.scale.setScalar(.58);let r=new G(new Cd(.42,.017,6,24),new U({color:this.colors[e]}));return r.rotation.x=-Math.PI/2,r.position.y=-.4,t.add(n,r),t}setSlot(e,t){if(e.slot===t&&e.obj.children[0]instanceof gc)return;e.slot=t;let n=e.obj.children[0];n.material.map=this.textures.get(t),n.material.needsUpdate=!0,e.obj.children[1].material.color.set(this.colors[t])}reset(){this.items.forEach(e=>e.visible=!0);for(let e of this.drops)e.active=!1,e.obj.visible=!1}spawn(e,t,n){let r=this.drops.find(e=>!e.active);return r?(this.setSlot(r,e),r.x=t,r.z=n,r.active=!0,r.phase=Math.random()*6,r.obj.position.set(t,X(t,n)+1,n),r.obj.visible=!0,!0):!1}get activeDrops(){return this.drops.reduce((e,t)=>e+ +t.active,0)}update(e,t){let n=(n,r,i,a,o,s)=>{a.visible&&(a.position.y=X(r,i)+1+Math.sin(e.elapsed*3+o)*.13,Math.hypot(e.x-r,e.z-i)>1.35||(a.visible=!1,s(),e[n]++,t(n)))};this.items.forEach((e,t)=>{let r=lS[t];n(r.slot,r.x,r.z,e,t,()=>{})});for(let e of this.drops)e.active&&n(e.slot,e.x,e.z,e.obj,e.phase,()=>{e.active=!1})}};function mS(e){return Sy(768,1024,t=>{let n=Cy(e?19:64);t.translate(384,0),e&&t.scale(.76,1);let r=`#020512`;t.fillStyle=r;for(let e=0;e<670;e++){let e=n()<.5?-1:1,i=201+n()*742,a=(68+61*Math.sin(i/184)+(i>560?53:0))*e,o=n()**3*175;t.globalAlpha=.06+n()*.58,t.strokeStyle=r,t.lineWidth=n()*4.7,t.beginPath(),t.moveTo(a*.51,i+62),t.quadraticCurveTo(a+e*o*.19,i-15,a+e*o,i-n()*136),t.stroke();for(let r=0;r<3;r++)t.save(),t.translate(a+e*(o+n()*44-39),i-n()*140),t.rotate(n()*3),t.fillRect(0,0,1+n()**3*13,2+n()*8),t.restore()}t.globalAlpha=1;let i=new Path2D(`M-57 201 Q-59 180 -73 157 Q-95 71 -39 45 Q18 16 56 70 Q78 110 53 172 L47 205
      C91 230 159 207 174 283 L187 375 Q186 419 202 455 L228 602 L253 673 L223 632 L216 702 L205 728 L199 664 L179 709 L176 651 L155 674 L174 604 L148 513 L123 439 L111 350 L87 465 L110 596 L94 714 L112 947 L146 977 L54 980 L21 781 L3 622 L-18 694 L-43 823 L-78 981 L-144 986 L-109 939 L-111 724 L-92 572 L-78 471 L-108 351 L-137 472 L-179 570 L-189 656 L-198 623 L-217 710 L-227 674 L-231 725 L-241 692 L-233 621 L-254 670 L-258 639 L-236 567 L-199 405 L-184 276 Q-178 231 -131 224 Z`);t.shadowColor=r,t.shadowBlur=28,t.fill(i),t.shadowBlur=0,t.fill(i),t.save(),t.clip(i);for(let e=0;e<1200;e++){let e=n()*1e3,r=n()*520-260;t.fillStyle=`rgba(35,56,88,${n()*.25})`,t.fillRect(r,e,n()*2,n()*120)}t.restore();for(let e=0;e<1700;e++){let e=n()*896+116,a=(n()-.5)*(e<225?164:355);t.isPointInPath(i,a+384,e)&&(t.fillStyle=r,t.globalAlpha=n(),t.fillRect(a,e-n()*68,n()*4,n()*116))}t.globalAlpha=1,t.translate(-10,131),t.rotate(.11);for(let e of[-1,1]){t.save(),t.scale(e,1);let n=new Path2D(`M14 5 L44 -4 L38 6 L20 12 Z`);t.fillStyle=`#ff1524`,t.shadowColor=`#ff001c`,t.shadowBlur=22;for(let e=0;e<4;e++)t.fill(n);t.fillStyle=`#ffbbc6`,t.fillRect(22,4,11,3),t.restore()}})}var hS=[],gS=new bd(1,1,6,10),_S=new U({map:wy(`#010410`),transparent:!0,opacity:.96,depthWrite:!1}),vS=class extends K{fast;height;body;foot=new G(gS,_S);uniforms={wave:{value:0},hit:{value:0}};constructor(e,t){super(),this.fast=e,this.height=t;let n=new U({map:hS[+e]??=mS(e),transparent:!0,depthWrite:!1,side:0});n.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),e.vertexShader=`uniform float wave;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        vec3 transformed = position;
        transformed.x += .012*sin(wave+position.y*6.) + min(position.y,0.)*.061*sin(wave*3.);`),e.fragmentShader=`uniform float hit;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight += vec3(.78,.88,1.)*hit;
#include <opaque_fragment>`)},this.body=new G(gS,n),this.foot.rotation.x=-Math.PI/2,this.foot.scale.set(t,t*.57,1),this.foot.position.y=.047,this.add(this.body,this.foot)}pose(e,t,n=0,r=0,i=1,a=0){let o=this.height*(1+.009*Math.cos(t)-.26*n);this.body.scale.set(this.height*.75,o,1),this.body.position.y=o*.47,this.body.rotation.set(n*.11,e,Math.sin(t*.61)*.029-n*.08,`YXZ`),this.body.material.opacity=i,this.uniforms.wave.value=t,this.uniforms.hit.value=r}},yS=class{mesh=new ml(new rs,new U({color:395288}),512);bits=Array.from({length:512},()=>({p:new z,v:new z,life:0}));active=[];activeSlot=new Int16Array(512).fill(-1);index=0;obj=new sa;constructor(e){this.mesh.count=0,this.mesh.frustumCulled=!1,e.add(this.mesh)}remove(e){let t=this.active[e],n=this.active.pop();this.activeSlot[t]=-1,e<this.active.length&&(this.active[e]=n,this.activeSlot[n]=e)}burst(e,t,n,r){for(let i=0;i<r;i++){let r=this.index++%this.bits.length,i=this.activeSlot[r];i>=0&&this.remove(i);let a=this.bits[r];a.p.set(e,t+Math.random()*1.2-.6,n),a.v.set(Math.random()*5-2.5,Math.random()*4-1,Math.random()*5-2.5),a.life=.2+Math.random()*.54,this.activeSlot[r]=this.active.length,this.active.push(r)}}update(e){let t=0;for(let n=this.active.length-1;n>=0;n--){let r=this.active[n],i=this.bits[r];i.life=Math.max(0,i.life-e),i.life?(i.v.y-=5*e,i.p.addScaledVector(i.v,e),this.obj.position.copy(i.p),this.obj.rotation.set(i.p.x,i.life*7,i.p.z),this.obj.scale.set(.19*i.life,.21*i.life,.058*i.life),this.obj.updateMatrix(),this.mesh.setMatrixAt(t++,this.obj.matrix)):this.remove(n)}this.mesh.count=t,t&&(this.mesh.instanceMatrix.needsUpdate=!0)}},bS;function xS(){return bS||=Sy(512,1024,e=>{let t=Cy(913),n=`#050812`;e.translate(256,0);let r=new Path2D(`M-38 108 Q-52 66 -18 42 Q0 28 20 42 Q52 66 38 108 L52 196
      Q88 214 96 294 L112 512 L92 616 L126 770 L96 786 L62 592 L44 760 L48 986 L10 986
      L0 708 L-10 986 L-48 986 L-44 760 L-62 592 L-96 786 L-126 770 L-92 616 L-112 512
      L-96 294 Q-88 214 -52 196 Z`);e.shadowColor=`#5fcfff`,e.shadowBlur=18,e.fillStyle=n,e.fill(r),e.shadowBlur=0,e.fill(r),e.save(),e.clip(r);for(let n=0;n<1e3;n++){let n=t()*1e3,r=t()*360-180;e.fillStyle=`rgba(96,190,226,${t()*.16})`,e.fillRect(r,n,t()*2.2,t()*110)}for(let n=0;n<90;n++){let n=t()*980,r=30+t()*150,i=(t()-.5)*240;e.fillStyle=`rgba(190,244,255,${t()*.16})`,e.fillRect(i,n,r,1+t()*2)}e.restore();for(let r=0;r<900;r++){let r=60+t()*900,i=t()<.5?-1:1,a=i*(50+t()**2*190),o=t()**3*120;e.globalAlpha=.06+t()*.38,e.strokeStyle=t()<.28?`#b9f3ff`:n,e.lineWidth=t()*3.8,e.beginPath(),e.moveTo(a*.55,r+48),e.quadraticCurveTo(a+i*o*.18,r-18,a+i*o,r-t()*116),e.stroke();for(let s=0;s<2;s++)e.save(),e.translate(a+i*(o+t()*34-30),r-t()*120),e.rotate(t()*3),e.fillStyle=n,e.fillRect(0,0,1+t()**3*10,2+t()*6),e.restore()}e.globalAlpha=1;let i=new Path2D(`M-5 102 L2 96 L8 108 L3 142 L7 168 L2 192 L6 218 L-1 226 L-7 198 L-2 168 L-7 140 L-3 116 Z`);e.fillStyle=`#e9fdff`,e.shadowColor=`#9df4ff`,e.shadowBlur=30;for(let t=0;t<4;t++)e.fill(i);e.shadowBlur=0,e.fillStyle=`#ffffff`,e.fill(i);let a=new Path2D(`M-1 112 L3 108 L4 156 L1 186 L3 208 L0 214 L-2 180 L1 150 Z`);e.fillStyle=`#4fd4f0`,e.fill(a)})}var SS=new bd(1,1,4,8),CS,wS=class extends K{height;body;glow;foot;uniforms={wave:{value:0},chant:{value:0},hit:{value:0}};constructor(e){super(),this.height=e;let t=new U({map:xS(),transparent:!0,depthWrite:!1,side:2});t.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),e.vertexShader=`uniform float wave, chant;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        vec3 transformed = position;
        transformed.x += .014 * sin(wave * 1.3 + position.y * 11.);
        transformed.y += .006 * chant * sin(wave * 17. + position.x * 31.);
        transformed.x += chant * .028 * sin(wave * 29. + position.y * 73.);
        transformed.x += step(.93, fract(sin(floor(position.y * 22.) * 91.7 + wave * 6.3) * .437 + .5)) * chant * .075;
      `),e.fragmentShader=`uniform float chant, hit;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        outgoingLight = mix(outgoingLight, vec3(.62, .84, .96), chant * .24);
        outgoingLight += vec3(.78, .88, 1.) * hit;
        #include <opaque_fragment>
      `)},this.body=new G(SS,t),this.glow=new gc(new nc({map:wy(`#c4f7ff`),transparent:!0,blending:2,depthWrite:!1,toneMapped:!1})),CS??=new U({map:wy(`#020814`),transparent:!0,opacity:.78,depthWrite:!1}),this.foot=new G(SS,CS),this.foot.rotation.x=-Math.PI/2,this.add(this.body,this.foot,this.glow)}pose(e,t,n=0,r=0,i=1,a=0){let o=this.height*(1+.012*Math.cos(t*1.7)-.035*n+.07*a);this.body.scale.set(o*.5,o,1),this.body.position.y=o*.47,this.body.rotation.set(Math.sin(t*.47)*.024,e,Math.sin(t*.83)*.04+a*.035*Math.sin(t*34),`YXZ`),this.body.material.opacity=Math.min(1,i*(.84+.16*n+.1*Math.sin(t*15))),this.uniforms.wave.value=t,this.uniforms.chant.value=n,this.uniforms.hit.value=r,this.glow.visible=i>.01,this.glow.position.set(0,o*.833,.03),this.glow.scale.setScalar((.34+1.25*n+1.9*a)*(.88+.12*Math.sin(t*16))),this.glow.material.opacity=(.16+.82*n+.7*a)*i,this.foot.visible=i>.01,this.foot.scale.set(o*.56,o*.33,1),this.foot.position.y=.048}},TS=[0xff4fc8,5236991,0xffdc4f,0x9dff4f,0xff7a3d],ES=class extends K{body;tips=[];eyes=[];constructor(){super(),this.body=new G(new vd(.34,1),new U({color:TS[0],toneMapped:!1})),this.body.scale.y=.82,this.body.position.y=.38;for(let e=0;e<4;e++){let t=new G(new Cu(.11,.5,5),new U({color:TS[(e+1)%TS.length],toneMapped:!1}));t.position.y=.18,this.tips.push(t)}for(let e of[-1,1]){let t=new G(new Sd(.055,8,6),new U({color:0xfffbe8,toneMapped:!1}));t.position.set(e*.13,.43,.3),this.eyes.push(t)}this.add(this.body,...this.tips,...this.eyes)}pose(e,t,n=0,r=0,i=1){let a=1+.08*Math.sin(t*8)+.12*n;this.scale.setScalar(a),this.rotation.y=e+Math.sin(t*2.1)*.12,this.body.position.y=.38+Math.abs(Math.sin(t*6))*.08,this.body.rotation.set(t*.7,t*1.1,t*.5);let o=Math.max(r,n*.65);this.body.material.color.setHex(TS[0]).lerp(new H(0xffffff),o);for(let[e,n]of this.tips.entries()){let r=t*2.4+e*Math.PI/2;n.position.set(Math.cos(r)*.27,.2+Math.sin(r*2)*.08,Math.sin(r)*.27),n.rotation.set(Math.sin(r)*.7,0,-Math.cos(r)*.7)}for(let[e,t]of this.eyes.entries())t.position.x=(e?1:-1)*.13,t.material.color.setHex(n>.5?0xff4a55:0xfffbe8);this.traverseVisible(e=>{e instanceof G&&e.material instanceof U&&(e.material.opacity=i)}),this.visible=i>.01}},eC=16,tC=1.8,nC=3.2,rC=60,iC=2.72,aC=26,oC=.72,sC=e=>e===`sprout`?aC:e===`whisperer`?rC:e===`runner`?70:104,cC=class{x;z;kind;fast;hp;height;view;phase=Math.random()*9;windup=0;cooldown=0;flash=0;age=0;motion=0;chant=0;scream=0;remove=!1;pushX=0;pushZ=0;bounds=new cr;next;constructor(e,t,n,r=!1,i=!1){this.x=e,this.z=t,this.kind=i?`sprout`:r?`whisperer`:n?`runner`:`shade`,this.fast=this.kind===`runner`,this.hp=sC(this.kind),this.height=this.kind===`sprout`?oC:this.kind===`whisperer`?iC:this.fast?2.32:2.14,this.view=this.kind===`sprout`?new ES:this.kind===`whisperer`?new wS(this.height):new vS(this.fast,this.height),this.next=this}reset(e,t){this.x=e,this.z=t,this.hp=sC(this.kind),this.age=this.flash=this.windup=this.cooldown=this.pushZ=this.pushX=0,this.motion=0,this.chant=this.scream=0,this.remove=!1,this.view.visible=!0,this.next=this}},lC=class{scene;map;audio;sight;active=[];pool=[];director=new uS;flow;fragments;boss;arena=!1;directorActive=!0;arenaTimer=0;sproutTimer=0;arenaSpawns=0;navTime=0;warnTime=0;ray=new fm;intersection=new z;meleeTarget=new z;offset=new R;constructor(e,t,n,r=new u3(t)){this.scene=e,this.map=t,this.audio=n,this.sight=r,this.flow=new xy(t),this.fragments=new yS(e)}setBoss(e){this.boss=e}get arenaActive(){return this.arena}reset(){this.active.length=0;for(let e of this.pool)e.view.visible=!1,e.remove=!1;this.director=new uS,this.fragments.update(1),this.warnTime=this.navTime=0,this.arena=!1,this.directorActive=!0,this.arenaTimer=this.sproutTimer=this.arenaSpawns=0}beginArena(){this.arena=!0,this.directorActive=!1,this.arenaTimer=.35,this.sproutTimer=0,this.arenaSpawns=0}endArena(){this.arena=!1;for(let e=this.active.length-1;e>=0;e--){let t=this.active[e];t.kind===`sprout`&&(t.view.visible=!1,this.active.splice(e,1))}}spawn=(e,t,n,r=!1,i=!1)=>{if(!this.map.open(e,t,.32))return;let a=i?`sprout`:r?`whisperer`:n?`runner`:`shade`,o=this.pool.find(e=>!e.view.visible&&e.kind===a);o||(o=new cC(e,t,n,r,i),this.pool.push(o),this.scene.add(o.view)),o.reset(e,t),this.active.push(o),this.fragments.burst(e,X(e,t)+.8,t,10),this.warnTime<=0&&(this.audio.spawn(),this.warnTime=4)};spawnSprout(e,t){this.spawn(e,t,!1,!1,!0)}arenaSpot(e,t,n){for(let r=0;r<14;r++){let r=ty.x0+4+Math.random()*(ty.x1-ty.x0-8),i=ty.z0+7+Math.random()*(ty.z1-ty.z0-15);if(!sy(r,i)||!this.map.open(r,i,.32))continue;let a=Math.hypot(r-e.x,i-e.z);if(!(a<t||a>n))return{x:r,z:i}}return null}updateArena(e,t){let n=this.boss?.phase??1,r=0,i=0,a=0;for(let e of this.active)e.kind===`sprout`?a++:(r++,e.kind===`whisperer`&&i++);if(this.arenaTimer-=e,this.arenaTimer<=0&&r<(n===2?40:20)){let e=this.arenaSpot(t,8,30);e&&(i<2&&(this.arenaSpawns%4==3||Math.random()<.12)?this.spawn(e.x,e.z,!1,!0):this.spawn(e.x,e.z,Math.random()<.3),this.arenaSpawns++),this.arenaTimer=n===2?.425:.6}if(n===2){if(this.sproutTimer-=e,this.sproutTimer<=0&&a<10){let e=this.arenaSpot(t,5,20);e&&this.spawnSprout(e.x,e.z),this.sproutTimer=1.25}}else this.sproutTimer=0}update(e,t,n=1){let r=e*n;this.navTime-=e,this.warnTime-=e;let i=t.visitedGate&&!t.hasKey?-1:1,a=aS(t);if(!this.arena)for(let e=this.active.length-1;e>=0;e--){let t=this.active[e];i*(a-aS(t))>33&&(t.view.visible=!1,this.active.splice(e,1))}if(this.arena)this.updateArena(e,t);else if(this.directorActive){let n=this.active.reduce((e,t)=>e+ +(t.kind===`whisperer`),0);this.director.update(e,t,this.active.length,this.spawn,n)}let o=this.navTime<=0;o&&(this.flow.update(t),this.navTime=.16);for(let n of this.active){n.age+=e,n.motion+=r,n.cooldown-=r,n.flash=Math.max(0,n.flash-e*10),(o||n.next===n)&&(n.next=this.flow.next(n,t));let i=n.next.x-n.x,a=n.next.z-n.z,s=Math.hypot(t.x-n.x,t.z-n.z),c=0,l=0;if(n.kind===`sprout`){let e=this.flow.visible(n,t,.05);if(n.windup>0)n.windup=Math.max(0,n.windup-r),n.windup===0&&(n.remove=!0,n.view.visible=!1,this.fragments.burst(n.x,X(n.x,n.z)+.45,n.z,14),s<2.2&&e&&t.hit(10)&&this.audio.hurt(),this.audio.shatter());else{n.age>.45&&s<1.4&&e&&n.cooldown<=0&&(n.windup=.42);let t=(n.age<.35||s<.9||n.windup>0?0:3.9)/Math.max(.1,Math.hypot(i,a));c=i*t,l=a*t}}else if(n.kind===`whisperer`){let e=this.flow.visible(n,t,.05);if(n.scream=Math.max(0,n.scream-r),n.chant>0)n.chant=Math.max(0,n.chant-r),!e||s>eC?n.chant=0:n.chant===0&&(n.cooldown=nC,n.scream=.45,t.applyWhisper(4),this.audio.whisper(s));else if(n.cooldown<=0&&n.age>.8&&e&&s<=eC)n.chant=tC,this.audio.whisperer(s);else if(!e||s>10){let e=1.35/Math.max(.1,Math.hypot(i,a));c=i*e,l=a*e}}else{let e=n.fast?2.33:1.68,o=n.fast?4.42:2.02;(n.age<.5||s<.95)&&(o=0),n.windup>0?(n.windup=Math.max(0,n.windup-r),o=n.fast&&n.windup<.16?6.5:0,n.windup===0&&(n.cooldown=1.18,s<1.97&&this.flow.visible(n,t,.05)&&t.hit(n.fast?15:12)&&this.audio.hurt())):n.cooldown<=0&&n.age>.55&&s<e&&this.flow.visible(n,t,.05)&&(n.windup=n.fast?.54:.38);let u=o/Math.max(.1,Math.hypot(i,a));c=i*u,l=a*u}c+=n.pushX,l+=n.pushZ;for(let e of this.active){if(e===n||Math.abs(n.x-e.x)>.87||Math.abs(n.z-e.z)>.87)continue;let t=Math.hypot(n.x-e.x,n.z-e.z);if(t<.87&&t>0){let r=(.87-t)*5/t;c+=(n.x-e.x)*r,l+=(n.z-e.z)*r}}this.map.move(n,c*r,l*r,.275);let u=Math.exp(-r*12);n.pushX*=u,n.pushZ*=u,n.view.position.set(n.x,X(n.x,n.z),n.z);let d=Math.atan2(t.x-n.x,t.z-n.z);if(n.kind===`sprout`){let e=n.windup>0?1-n.windup/.42:0;n.view.pose(d,n.phase+n.motion*9,e,n.flash,Math.min(1,n.age*3))}else if(n.kind===`whisperer`){let e=n.chant>0?1-n.chant/tC:0;n.view.pose(d,n.phase+n.motion*2.1,e,n.flash,Math.min(1,n.age*2.6),n.scream/.45)}else n.view.pose(d,n.phase+n.motion*(n.fast?7:3.5),+(n.windup>0),n.flash,Math.min(1,n.age*2.6))}if(this.active.some(e=>e.remove))for(let e=this.active.length-1;e>=0;e--){let t=this.active[e];t.remove&&(t.remove=!1,t.view.visible=!1,this.active.splice(e,1))}this.fragments.update(e)}resist(e,t,n){for(let r of this.active){let i=r.x-t,a=r.z-n;if(!(r.age<.5||r.kind===`whisperer`||r.kind===`sprout`||i*i+a*a>1.32)&&!(i*(e.x-t)+a*(e.z-n)<=0)){e.x=t+(e.x-t)*.21,e.z=n+(e.z-n)*.21;break}}}prepareBounds(){for(let e of this.active){let t=X(e.x,e.z),n=e.kind===`sprout`?.28:e.kind===`whisperer`?.3:e.fast?.34:.39;e.bounds.min.set(e.x-n,t,e.z-n),e.bounds.max.set(e.x+n,t+e.height*(e.windup>0&&e.kind!==`sprout`?.71:.94),e.z+n)}}firstContact(e,t){let n=this.sight.distance(e,t);for(let t of this.active)if(!(t.age<.18)){if(t.bounds.containsPoint(e.origin))return 0;e.intersectBox(t.bounds,this.intersection)&&(n=Math.min(n,this.intersection.distanceTo(e.origin)))}if(this.boss?.targetable){if(this.boss.bounds.containsPoint(e.origin))return 0;e.intersectBox(this.boss.bounds,this.intersection)&&(n=Math.min(n,this.intersection.distanceTo(e.origin)))}return n}impactDistance(e,t){return this.prepareBounds(),this.firstContact(e,t)}blast(e,t){let n=new Map,r=this.ray.ray;r.origin.copy(e);for(let t of this.active){if(t.age<.18)continue;let i=t.kind===`sprout`?.35:t.kind===`whisperer`?t.height*.56:t.windup?.78:1.05;this.intersection.set(t.x,X(t.x,t.z)+i,t.z);let a=e.distanceTo(this.intersection);a>11||(r.origin.copy(e),r.lookAt(this.intersection),this.sight.distance(r,a)<a||n.set(t,220-16*a))}let i=0,a=this.boss;if(a?.targetable){let t=e.distanceTo(a.center);t<=11&&(r.origin.copy(e),r.lookAt(a.center),this.sight.distance(r,t)>=t-.15&&(i=220-16*t))}let o=this.applyHits(n,t,e,.95);return i>0?Math.max(o,this.damageBoss(i,t)):o}damageBoss(e,t){let n=this.boss;if(!n?.targetable)return 0;let r=n.cleared,i=n.damage(e);return i===2&&n.cleared&&!r&&t.kills++,i}meleeLos(e,t,n,r,i,a){let o=this.ray.ray;o.origin.set(e,t,n),this.meleeTarget.set(r,i,a);let s=o.origin.distanceTo(this.meleeTarget);return o.direction.copy(this.meleeTarget).sub(o.origin).normalize(),this.sight.distance(o,s)>=s-.12}meleeHeight(e){return e.kind===`sprout`?.35:e.kind===`whisperer`?e.height*.56:e.windup?.78:1.05}meleeSweep(e,t,n,r,i,a){let o=new Map,s=-Math.sin(n),c=-Math.cos(n),l=X(e,t);for(let n of this.active){if(n.age<.18)continue;let a=n.x-e,u=n.z-t,d=Math.hypot(a,u);if(d>r+(n.kind===`sprout`?.24:n.kind===`whisperer`?.3:.42)||d>.01&&(a*s+u*c)/d<-.08)continue;let f=X(n.x,n.z)+this.meleeHeight(n);this.meleeLos(e,l+1.15,t,n.x,f,n.z)&&o.set(n,i)}let u=0,d=this.boss;if(d?.targetable){let n=d.x-e,a=d.z-t,o=Math.hypot(n,a),f=o>.01?(n*s+a*c)/o:1;o-5.2<=r+.4&&f>-.25&&this.meleeLos(e,l+1.15,t,d.center.x,d.center.y,d.center.z)&&(u=i)}let f=this.applyHits(o,a,{x:e,z:t},1.05);return u>0?Math.max(f,this.damageBoss(u,a)):f}meleeDash(e,t,n,r,i,a,o){let s=n-e,c=r-t,l=Math.hypot(s,c),u=i/2,d=(n,r,i,a)=>{if(l<.01)return a.set(e,X(e,t)+1.1,t),a;let o=L.clamp(((n-e)*s+(r-t)*c)/(l*l),0,1);return a.set(e+s*o,X(e+s*o,t+c*o)+1.1,t+c*o),a},f=new z,p=new Map;for(let n of this.active){if(n.age<.18)continue;let r=n.kind===`sprout`?.24:n.kind===`whisperer`?.3:.42;if(l<.01){if(Math.hypot(n.x-e,n.z-t)>u+r)continue}else{let i=L.clamp(((n.x-e)*s+(n.z-t)*c)/(l*l),0,1);if(Math.hypot(n.x-(e+s*i),n.z-(t+c*i))>u+r)continue}d(n.x,n.z,0,f);let i=X(n.x,n.z)+this.meleeHeight(n);this.meleeLos(f.x,f.y,f.z,n.x,i,n.z)&&p.set(n,a)}let m=0,h=this.boss;if(h?.targetable){let n=Math.hypot(h.x-e,h.z-t),r=e,i=t;if(l>=.01){let a=L.clamp(((h.x-e)*s+(h.z-t)*c)/(l*l),0,1);r=e+s*a,i=t+c*a,n=Math.hypot(h.x-r,h.z-i)}n<=5.2+u&&this.meleeLos(r,X(r,i)+1.1,i,h.center.x,h.center.y,h.center.z)&&(m=a)}let g=this.applyHits(p,o,{x:e,z:t},1.2);return m>0?Math.max(g,this.damageBoss(m,o)):g}meleeSlam(e,t,n,r,i){let a=new Map,o=X(e,t);for(let i of this.active){if(i.age<.18)continue;let s=i.kind===`sprout`?.24:i.kind===`whisperer`?.3:.42;if(Math.hypot(i.x-e,i.z-t)>n+s)continue;let c=X(i.x,i.z)+this.meleeHeight(i);this.meleeLos(e,o+1.1,t,i.x,c,i.z)&&a.set(i,r)}let s=0,c=this.boss;c?.targetable&&Math.hypot(c.x-e,c.z-t)<=n+5.2&&this.meleeLos(e,o+1.1,t,c.center.x,c.center.y,c.center.z)&&(s=r);let l=this.applyHits(a,i,{x:e,z:t},1.4);return s>0?Math.max(l,this.damageBoss(s,i)):l}shoot(e,t,n){let r=t.weapons.gun,i=new Map,{damage:a,maxHits:o,falloff:s}=t.weapons.pelletProfile(t.timer>0),c=[],l=0,u=this.ray.ray;e.updateMatrixWorld(),this.prepareBounds();let d=this.boss;for(let f=0;f<r.pellets;f++){let r=Math.random()*Math.PI*2,f=Math.sqrt(Math.random())*t.weapons.spread;this.offset.set(Math.cos(r)*f/e.aspect,Math.sin(r)*f),this.ray.setFromCamera(this.offset,e);let p=this.sight.distance(u,96);if(n){let e=this.firstContact(u,100);if(e<=n.distanceTo(u.origin))continue;u.at(e,this.intersection),u.origin.copy(n),u.lookAt(this.intersection),p=this.sight.distance(u,96)}c.length=0;for(let e of this.active){if(e.age<.18||!u.intersectBox(e.bounds,this.intersection))continue;let t=this.intersection.distanceTo(u.origin);t<p&&c.push({enemy:e,distance:t})}if(d?.targetable&&u.intersectBox(d.bounds,this.intersection)){let e=this.intersection.distanceTo(u.origin);e<p&&c.push({boss:d,distance:e})}if(!c.length)continue;c.sort((e,t)=>e.distance-t.distance);let m=a;for(let e=0;e<Math.min(o,c.length);e++){let t=c[e];if(t.distance>p)break;t.boss?l+=m:t.enemy&&i.set(t.enemy,(i.get(t.enemy)??0)+m),m*=s}}let f=this.applyHits(i,t,t,r.shove);return l>0?Math.max(f,this.damageBoss(l,t)):f}applyHits(e,t,n,r){let i=!1,a=!1;for(let[o,s]of e){o.hp-=s,o.flash=1,o.kind===`whisperer`&&o.chant>0&&(o.chant=0,o.cooldown=Math.max(o.cooldown,.9));let e=12*r/Math.max(.1,Math.hypot(o.x-n.x,o.z-n.z));o.pushX=(o.x-n.x)*e,o.pushZ=(o.z-n.z)*e,o.hp>0||(this.fragments.burst(o.x,X(o.x,o.z)+1,o.z,33),o.view.visible=!1,this.active.splice(this.active.indexOf(o),1),t.kills++,i=!0,o.kind===`whisperer`&&(a=!0,t.whisper=0,t.sanity>0&&(t.sanity=Math.min(100,t.sanity+8))))}return a&&this.audio.whisperGone(),i&&this.audio.shatter(),i?2:+!!e.size}},uC=12,dC=new z(0,1,0),fC=new z,pC=new z,mC=new z,hC=new z,gC=`
  uniform float time, phase, transition;
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    vPos = position;
    vec3 p = position;
    float pulse = sin(p.x * 3.1 + time * 2.4) * sin(p.y * 2.7 - time * 1.9) * sin(p.z * 3.4 + time * 1.4);
    p += normal * (pulse * (.12 + phase * .03) + transition * .16 * sin(time * 27. + p.y * 9.));
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }`,_C=`
  uniform float time, phase, hit, transition;
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    float band = vPos.y * 1.3 + sin(vPos.x * 2.2 + time * 1.7) * .35 + time * .22;
    vec3 rainbow = .5 + .5 * cos(6.28318 * (vec3(0., .33, .67) + band + phase * .11));
    float edge = pow(1. - abs(dot(normalize(vNormal), vec3(0., 0., 1.))), 2.);
    vec3 col = mix(rainbow * .78, vec3(1., .96, .78), hit * .75);
    col += edge * vec3(.25, .16, .33);
    float goo = sin(vPos.x * 5. + time * .8) * sin(vPos.z * 4.6 - time * .6);
    col = mix(col, col * vec3(.72, .88, 1.08), max(0., phase - 1.) * (.28 + goo * .18));
    col *= 1. + transition * .45 * (.5 + .5 * sin(time * 24.));
    gl_FragColor = vec4(col, 1.);
  }`,vC=`
  uniform float time, seed;
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    vPos = position;
    vec3 p = position;
    p += normal * sin(position.x * 4. + time * .7 + seed) * sin(position.y * 3.4 - time * .5 + seed) * .12;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }`,yC=`
  uniform float time, power, seed;
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    float n = sin(vPos.x * 3.1 + time * .75 + seed) * sin(vPos.y * 2.7 - time * .58)
      * sin(vPos.z * 3.5 + time * .64) * .5 + .5;
    float wisp = smoothstep(.22, .88, n);
    vec3 hue = .5 + .5 * cos(6.28318 * (vec3(0., .33, .67) + vPos.y * .24 + time * .07 + seed * .05));
    float alpha = (.1 + .28 * wisp) * power;
    gl_FragColor = vec4(hue * .82, alpha);
  }`,bC=class extends K{body;core;tentacles;fog=[];goo;uniforms={time:{value:0},phase:{value:1},hit:{value:0},transition:{value:0}};dummy=new sa;color=new H;fogGeometry=new vd(1,2);constructor(){super(),this.scale.setScalar(3);let e=new ds({uniforms:this.uniforms,vertexShader:gC,fragmentShader:_C});this.body=new G(new vd(1.72,3),e),this.core=new G(new vd(.58,2),new U({color:0xffffff,toneMapped:!1})),this.tentacles=new ml(new Su(.11,.24,1,6),new U({toneMapped:!1}),216),this.tentacles.frustumCulled=!1,this.tentacles.instanceMatrix.setUsage(xt);for(let e=0;e<216;e++)this.tentacles.setColorAt(e,this.color.setHSL(e/37,.8,.55));for(let e=0;e<4;e++){let t=new G(this.fogGeometry,new ds({uniforms:{time:{value:0},power:{value:0},seed:{value:e*1.9+.4}},vertexShader:vC,fragmentShader:yC,transparent:!0,depthWrite:!1,side:2}));t.visible=!1,t.renderOrder=-1,this.fog.push(t)}this.goo=new ml(new vd(.28,1),new U({toneMapped:!1,transparent:!0,opacity:.8}),30),this.goo.frustumCulled=!1,this.goo.instanceMatrix.setUsage(xt);for(let e=0;e<30;e++)this.goo.setColorAt(e,this.color.setHSL(e/30,.85,.55));this.goo.visible=!1,this.add(...this.fog,this.body,this.core,this.tentacles,this.goo)}pose(e,t,n=1,r=``,i=0,a=0,o=0,s=0){let c=14+(n-1)*4,l=c*uC;this.tentacles.count=l,this.uniforms.time.value=e,this.uniforms.phase.value=n,this.uniforms.hit.value=a,this.uniforms.transition.value=o;let u=1+(n-1)*.14+Math.sin(e*2.2)*.035;this.body.scale.setScalar(u*(1-s*.45)),this.body.position.y=1.95+Math.sin(e*1.4)*.12-s*.7,this.body.rotation.set(Math.sin(e*.8)*.08+o*.08*Math.sin(e*22),t*.16+e*.12,Math.sin(e*1.1)*.1),this.core.position.copy(this.body.position),this.core.scale.setScalar((1+Math.sin(e*5.2)*.14+o*.35+(r===`slam`?i*.4:0))*(1-s)),this.core.visible=s<.95,this.core.material.opacity=1,this.core.position.z+=.85,this.core.position.x+=.35;let d=Math.max(0,Math.min(1,n-1+o*.35))*(1-s);for(let[t,n]of this.fog.entries()){if(n.visible=d>.02,!n.visible)continue;n.material.uniforms.time.value=e+t*1.3,n.material.uniforms.power.value=d*(.95+o*.45);let r=(2.55+t*.52)*(1+Math.sin(e*.43+t*1.7)*.07)*(1-s*.4);n.scale.setScalar(r),n.position.set(Math.sin(e*.31+t*2.1)*.42,1.9+Math.sin(e*.47+t*1.4)*.3,Math.cos(e*.27+t*1.9)*.42),n.rotation.set(e*.05+t,e*.04+t*.7,e*.06)}let f=n===2||o>0?Math.max(n===2?30:0,Math.floor(o*22)):0,p=s>.12?Math.max(0,Math.floor(f*(1-s*1.15))):f;this.goo.count=p,this.goo.visible=p>0;for(let t=0;t<p;t++){let n=t*2.399+e*(.22+t%3*.05),r=1.95+t%6*.27+Math.sin(e*.9+t)*.12,i=(e*.32+t*.37)%2.6,a=t%3==0?2.3-i:1.75+t%7*.27+Math.sin(e*1.2+t)*.1;this.dummy.position.set(Math.cos(n)*r,a,Math.sin(n)*r),this.dummy.rotation.set(e*.4+t,e*.5+t,t),this.dummy.scale.set(.72+Math.sin(e+t)*.16,t%3==0?1.9+Math.sin(e*.8+t)*.35:1,.72),this.dummy.updateMatrix(),this.goo.setMatrixAt(t,this.dummy.matrix),this.goo.setColorAt(t,this.color.setHSL((t/30+e*.08)%1,.82,.52+.08*Math.sin(e*2+t)))}this.goo.instanceMatrix.needsUpdate=!0,this.goo.instanceColor&&(this.goo.instanceColor.needsUpdate=!0);let m=(n-1)*1.05,h=r===`swipe`?Math.sin(i*Math.PI)*.85:0;for(let o=0;o<c;o++){let l=o/c*Math.PI*2+Math.sin(e*.35+o*1.8)*.16,u=(3.15+Math.sin(e*1.15+o*1.7)*.52+m+h)*(1-s*.72),d=r===`swipe`?Math.sin(l-t)*i*1.15:0;for(let t=0;t<uC;t++){let r=t/11,i=1.05+(u+d)*r,f=Math.sin(e*2.3+o*.9+r*4.8)*(.25+r*.55),p=l+.28*Math.sin(e*1.1+o+r*2.4);pC.set(Math.cos(p)*i+f*.35,1.95+Math.sin(r*Math.PI*.82)*(1+.3*Math.sin(e*1.4+o))-r*r*1.05-s*1.4,Math.sin(p)*i+Math.cos(p*1.3)*f*.35);let m=(t+1)/11,h=1.05+(u+d)*m,g=Math.sin(e*2.3+o*.9+m*4.8)*(.25+m*.55),_=l+.28*Math.sin(e*1.1+o+m*2.4);fC.set(Math.cos(_)*h+g*.35,1.95+Math.sin(m*Math.PI*.82)*(1+.3*Math.sin(e*1.4+o))-m*m*1.05-s*1.4,Math.sin(_)*h+Math.cos(_*1.3)*g*.35),mC.copy(pC).add(fC).multiplyScalar(.5),hC.copy(fC).sub(pC);let v=Math.max(.02,hC.length());this.dummy.position.copy(mC),this.dummy.quaternion.setFromUnitVectors(dC,hC.normalize());let y=(1-r*.72)*(1+(n-1)*.18);this.dummy.scale.set(y,v*1.06,y),this.dummy.updateMatrix();let b=o*uC+t;this.tentacles.setMatrixAt(b,this.dummy.matrix);let x=(o/c+r*.42+e*.13+(n-1)*.24)%1,S=.48+.16*Math.sin(e*3+o+r*3);this.tentacles.setColorAt(b,this.color.setHSL(x,.86,Math.min(.86,S+a*.3)))}}this.tentacles.instanceMatrix.needsUpdate=!0,this.tentacles.instanceColor&&(this.tentacles.instanceColor.needsUpdate=!0),this.visible=s<1}},xC=`万花筒 · 谵妄母体`,SC=[34e3,84e3],CC=(e,t)=>e.hasKey&&!t&&sy(e.x,e.z),wC=(e,t)=>e.hasKey&&t.cleared,TC=42,EC=10.5,ew={x0:30,x1:66,z0:-18,z1:30},tw=class{scene;map;audio;sight;x=48;z=10;active=!1;started=!1;cleared=!1;state=`active`;barIndex=0;phase=1;hp=SC[0];age=0;flash=0;transition=0;deadTime=0;bounds=new cr;center=new z;view=new bC;cooldown=1.8;windup=0;attack=``;attackTotal=1;attackCount=0;shots=[];shotMesh;ringMesh;ring={active:!1,radius:0,hit:!1};dummy=new sa;color=new H;ray=new si;target=new z;constructor(e,t,n,r=new u3(t)){this.scene=e,this.map=t,this.audio=n,this.sight=r,this.view.visible=!1,e.add(this.view),this.shotMesh=new ml(new vd(.27,1),new U({toneMapped:!1}),TC),this.shotMesh.frustumCulled=!1,this.shotMesh.instanceMatrix.setUsage(xt),this.shotMesh.visible=!1;for(let e=0;e<TC;e++)this.shots.push({x:0,y:0,z:0,vx:0,vz:0,life:0,active:!1,hue:0}),this.shotMesh.setColorAt(e,this.color.setHSL(e/TC,.9,.6));e.add(this.shotMesh),this.ringMesh=new G(new xd(.88,1,64),new U({color:0xff5ad6,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1,toneMapped:!1})),this.ringMesh.rotation.x=-Math.PI/2,this.ringMesh.visible=!1,e.add(this.ringMesh),this.syncBounds()}get targetable(){return this.active&&this.state!==`dead`}get hud(){return!this.active||this.state===`dead`?null:{name:xC,bar:this.barIndex,hp:Math.max(0,this.hp),maxHp:SC[this.barIndex],phase:this.phase,state:this.state,x:this.x,z:this.z}}spawn(){this.started=!0,this.active=!0,this.cleared=!1,this.state=`active`,this.barIndex=0,this.phase=1,this.hp=SC[0],this.age=this.flash=this.transition=this.deadTime=0,this.cooldown=1.8,this.windup=0,this.attack=``,this.attackCount=0,this.x=48,this.z=10,this.clearShots(),this.clearRing(),this.syncBounds(),this.view.visible=!0,this.view.pose(0,0,1,``,0,0,0,0),this.audio.bossAwake()}reset(){this.active=this.started=this.cleared=!1,this.state=`active`,this.barIndex=0,this.phase=1,this.hp=SC[0],this.age=this.flash=this.transition=this.deadTime=this.cooldown=this.windup=0,this.attack=``,this.attackCount=0,this.clearShots(),this.clearRing(),this.view.visible=!1,this.syncBounds()}damage(e){return!this.active||this.state!==`active`||e<=0?0:(this.hp-=e,this.flash=1,this.hp>0?1:this.barIndex===0?(this.barIndex=1,this.phase=2,this.hp=SC[1],this.state=`transition`,this.transition=1.5,this.windup=0,this.attack=``,this.cooldown=1.2,this.clearShots(),this.clearRing(),this.audio.bossBreak(),2):(this.hp=0,this.state=`dead`,this.deadTime=0,this.cleared=!0,this.windup=0,this.attack=``,this.clearShots(),this.clearRing(),this.audio.bossDie(),2))}repel(e){if(!this.active||this.state===`dead`)return;let t=e.x-this.x,n=e.z-this.z,r=Math.hypot(t,n),i=5.7;if(r>=i)return;if(r<.001){e.x+=i;return}let a=this.x+t/r*i,o=this.z+n/r*i;this.map.open(a,o,.31)&&(e.x=a,e.z=o)}update(e,t,n=1){if(!this.active)return;let r=e*n;if(this.age+=r,this.flash=Math.max(0,this.flash-e*9),this.state===`dead`){this.deadTime+=e;let t=Math.min(1,this.deadTime/1.25);this.view.pose(this.age,0,this.phase,``,0,this.flash,0,t),this.deadTime>1.5&&(this.active=!1,this.view.visible=!1);return}this.syncBounds(),this.updateShots(r,t),this.updateRing(r,t);let i=Math.hypot(t.x-this.x,t.z-this.z),a=Math.atan2(t.x-this.x,t.z-this.z);if(this.state===`transition`)this.transition=Math.max(0,this.transition-e),this.view.pose(this.age,a,this.phase,``,0,this.flash,1-this.transition/1.5,0),this.transition===0&&(this.state=`active`,this.cooldown=.9);else if(this.windup>0){this.windup=Math.max(0,this.windup-r);let e=1-this.windup/this.attackTotal;this.view.pose(this.age,a,this.phase,this.attack,e,this.flash,0,0),this.windup===0&&(this.performAttack(t,i),this.attack=``,this.cooldown=this.phase===2?1.3:1.9)}else{if(this.cooldown-=r,i>15){let e=(this.phase===2?1.7:1.25)/Math.max(.1,i);this.x=L.clamp(this.x+(t.x-this.x)*e*r,ew.x0,ew.x1),this.z=L.clamp(this.z+(t.z-this.z)*e*r,ew.z0,ew.z1),this.syncBounds()}this.cooldown<=0&&this.los(t)&&this.chooseAttack(i),this.view.pose(this.age,a,this.phase,this.attack,0,this.flash,0,0)}}syncBounds(){let e=X(this.x,this.z);this.bounds.min.set(this.x-5.3,e,this.z-5.3),this.bounds.max.set(this.x+5.3,e+12.5,this.z+5.3),this.view.position.set(this.x,e,this.z),this.center.set(this.x,e+5.8,this.z)}chooseAttack(e){e<9.5?(this.attack=`swipe`,this.attackTotal=this.phase===2?.5:.64):this.phase===2&&(this.attackCount%2==1||e<15.5)?(this.attack=`slam`,this.attackTotal=.78):(this.attack=`ink`,this.attackTotal=this.phase===2?.44:.56),this.attackCount++,this.windup=this.attackTotal}performAttack(e,t){if(this.attack===`swipe`)this.audio.bossSwipe(),t<11.5&&this.los(e)&&e.hit(18)&&this.audio.hurt();else if(this.attack===`ink`){this.audio.bossInk();let t=this.phase===2?7:5,n=Math.atan2(e.x-this.x,e.z-this.z),r=X(this.x,this.z)+2.1;for(let e=0;e<t;e++){let i=this.shots.findIndex(e=>!e.active);if(i<0)break;let a=n+(e-(t-1)/2)*.13,o=this.shots[i];o.active=!0,o.life=3.4,o.hue=(e/t+this.phase*.17+this.age*.1)%1,o.x=this.x+Math.sin(a)*5.4,o.z=this.z+Math.cos(a)*5.4,o.y=r;let s=EC+(this.phase-1)*1.2;o.vx=Math.sin(a)*s,o.vz=Math.cos(a)*s}}else this.attack===`slam`&&(this.audio.bossSlam(),this.ring.active=!0,this.ring.radius=5.2,this.ring.hit=!1)}los(e){let t=this.ray;t.origin.set(this.x,X(this.x,this.z)+5.8,this.z),this.target.set(e.x,X(e.x,e.z)+1.25,e.z);let n=t.origin.distanceTo(this.target);return t.direction.copy(this.target).sub(t.origin).normalize(),this.sight.distance(t,n)>=n-.12}updateShots(e,t){let n=!1,r=X(t.x,t.z)+1.05+t.jumpHeight*.4;for(let[i,a]of this.shots.entries())a.active&&(a.life-=e,a.x+=a.vx*e,a.z+=a.vz*e,a.life<=0||!this.map.open(a.x,a.z,.08)?a.active=!1:Math.hypot(a.x-t.x,a.z-t.z)<.78&&Math.abs(a.y-r)<1.4&&(a.active=!1,t.hit(10)&&this.audio.hurt())),this.dummy.position.set(a.x,a.y+Math.sin(this.age*6+i)*.1,a.z),this.dummy.rotation.set(this.age*3+i,this.age*2,0),this.dummy.scale.setScalar(a.active?.85+.15*Math.sin(this.age*9+i):0),this.dummy.updateMatrix(),this.shotMesh.setMatrixAt(i,this.dummy.matrix),a.active&&(this.shotMesh.setColorAt(i,this.color.setHSL((a.hue+this.age*.25)%1,.9,.62)),n=!0);this.shotMesh.visible=n,this.shotMesh.instanceMatrix.needsUpdate=!0,this.shotMesh.instanceColor&&(this.shotMesh.instanceColor.needsUpdate=!0)}updateRing(e,t){if(!this.ring.active)return;this.ring.radius+=(this.phase===2?13.5:11)*e;let n=X(this.x,this.z)+.08;this.ringMesh.position.set(this.x,n,this.z),this.ringMesh.scale.setScalar(this.ring.radius),this.ringMesh.material.opacity=Math.max(0,1-this.ring.radius/18.5),this.ringMesh.visible=!0;let r=Math.hypot(t.x-this.x,t.z-this.z);!this.ring.hit&&Math.abs(r-this.ring.radius)<.78&&t.jumpHeight<.34&&(this.ring.hit=!0,t.hit(16)&&this.audio.hurt()),this.ring.radius>18.5&&this.clearRing()}clearShots(){for(let e of this.shots)e.active=!1;this.shotMesh.visible=!1}clearRing(){this.ring.active=!1,this.ring.hit=!1,this.ringMesh.visible=!1}},nw=[{name:`冰晶横扫`,duration:.34,hit:.28,damage:110,range:5.8},{name:`霜轨冲刺`,duration:.32,hit:.78,damage:170,range:0,dash:8.4,width:1.5},{name:`冰坠下劈`,duration:.58,hit:.54,damage:260,range:4.6,drift:5.6}],rw=class{active=null;combo=0;comboTimer=0;boost=!1;time=0;hitDone=!1;yaw=0;startX=0;startZ=0;get busy(){return this.active!==null}get current(){return this.active===null?null:nw[this.active]}get elapsed(){return this.time}reset(){this.active=null,this.combo=0,this.comboTimer=0,this.boost=!1,this.time=0,this.hitDone=!1}press(e,t,n,r){if(this.active!==null)return null;this.comboTimer>(n?1.15:1)&&(this.combo=0);let i=e.airborne,a=i?2:r??this.combo;return this.active=a,this.time=0,this.hitDone=!1,this.yaw=t,this.boost=n,this.startX=e.x,this.startZ=e.z,this.combo=i?0:(a+1)%3,this.comboTimer=0,a===2&&!i&&e.jump(5),a}update(e,t,n,r){let i=[];if(this.active===null)return this.comboTimer+=e,this.comboTimer>1.15&&this.combo!==0&&(this.combo=0),i;let a=this.active,o=nw[a],s=this.boost?1.25:1,c=o.duration/s,l=c*o.hit,u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),f=this.time;if(!this.hitDone&&(a===1||a===2)){let r=Math.min(e,Math.max(0,l-f));if(r>0){let e=a===1?o.dash*(this.boost?1.12:1)*r/l:o.drift*(this.boost?1.15:1)*r/l;n.move(t,u*e,d*e,.31)}}if(this.time+=e,!this.hitDone&&this.time>=l){let e=o.range*(this.boost?1.18:1),n=0;if(a===0)n=r.meleeSweep(t.x,t.z,this.yaw,e,o.damage,t);else if(a===1){let e=o.width*(this.boost?1.12:1);n=r.meleeDash(this.startX,this.startZ,t.x,t.z,e,o.damage,t)}else n=r.meleeSlam(t.x,t.z,e,o.damage,t);this.hitDone=!0,i.push({type:`hit`,stage:a,result:n})}return this.time>=c&&(this.active=null,this.time=0,this.comboTimer=0,i.push({type:`end`,stage:a,result:0})),i}},iw=.08,aw=19.6,ow=.045;function sw(e,t){return sy(e,t)?1/0:e<19?4.5:e<55?-.1:Y+4.5}var cw=class{scene;enemies;pool=[];ray=new si;previewLine;previewMark;previewPositions=new Float32Array(192);previewVelocity=new z;previewPos=new z;constructor(e,t){this.scene=e,this.enemies=t;let n=new go,r=new ao(this.previewPositions,3);r.setUsage(xt),n.setAttribute(`position`,r),n.setDrawRange(0,0),this.previewLine=new iu(n,new Cl({color:0xafff53,transparent:!0,opacity:.88,depthWrite:!1,blending:2})),this.previewLine.frustumCulled=!1,this.previewLine.visible=!1,e.add(this.previewLine),this.previewMark=new G(new Cd(.3,.028,6,28),new U({color:0xafff53,transparent:!0,opacity:.85,depthWrite:!1,blending:2})),this.previewMark.rotation.x=-Math.PI/2,this.previewMark.visible=!1,e.add(this.previewMark)}reset(){for(let e of this.pool)e.view.visible=!1;this.hidePreview()}aimVelocity(e,t,n){let r=this.ray;r.origin.copy(e.position),e.getWorldDirection(r.direction),n.copy(r.direction);let i=t.distanceTo(r.origin);if(i>0){let e=this.enemies.impactDistance(r,i+13);e>i&&r.at(e,n).sub(t).normalize()}n.multiplyScalar(23),n.y+=2.4}launch(e,t){this.hidePreview();let n=this.pool.find(e=>!e.view.visible);n||(n={view:new t8,velocity:new z,blastAge:-1},this.pool.push(n),this.scene.add(n.view));let{view:r,velocity:i}=n;this.aimVelocity(e,t,i),n.blastAge=-1,r.position.copy(t),r.visible=!0,r.fly(i,0)}preview(e,t){this.aimVelocity(e,t,this.previewVelocity);let n=this.previewPos.copy(t),r=this.previewVelocity,i=0,a=e=>{this.previewPositions[e*3]=n.x,this.previewPositions[e*3+1]=n.y,this.previewPositions[e*3+2]=n.z};a(i++);for(let e=0;e<63;e++){let e=this.ray;e.origin.copy(n),e.direction.copy(r),e.direction.y-=.5*aw*ow,r.y-=aw*ow;let t=e.direction.length()*ow;e.direction.normalize();let o=t+iw,s=this.enemies.impactDistance(e,o);e.at(Math.max(0,s-iw),n);let c=X(n.x,n.z)+iw,l=sw(n.x,n.z)-iw,u=s!==o||n.y<=c||n.y>=l;if(u&&(n.y=L.clamp(n.y,c,l)),a(i++),u)break}let o=this.previewLine.geometry.attributes.position;o.needsUpdate=!0,this.previewLine.geometry.setDrawRange(0,i),this.previewLine.visible=!0,this.previewMark.position.copy(n),this.previewMark.position.y+=.02,this.previewMark.visible=!0}hidePreview(){this.previewLine.visible=!1,this.previewMark.visible=!1}update(e,t){for(let n of this.pool){let{view:r,velocity:i}=n;if(!r.visible)continue;if(n.blastAge>=0){r.burst(n.blastAge+=e);continue}let a=this.ray,o=r.position;a.origin.copy(o),a.direction.copy(i),a.direction.y-=.5*aw*e,i.y-=aw*e;let s=a.direction.length()*e;a.direction.normalize();let c=s+iw,l=this.enemies.impactDistance(a,c);a.at(Math.max(0,l-iw),o);let u=X(o.x,o.z)+iw,d=sw(o.x,o.z)-iw;l===c&&o.y>u&&o.y<d?r.fly(i,e):(o.y=L.clamp(o.y,u,d),n.blastAge=0,r.burst(0),t(o))}}},lw=9434367,uw=0xeaffff,dw=3717631;function fw(e,t){return new U({color:e,transparent:!0,opacity:t,depthWrite:!1,side:2,blending:2,toneMapped:!1})}var pw=class{scene;effects=[];constructor(e){this.scene=e}reset(){for(let e of this.effects)this.scene.remove(e.object),e.dispose();this.effects.length=0}add(e,t,n){this.scene.add(e),this.effects.push({object:e,age:0,life:t,update:n,dispose:()=>e.traverse(e=>{e instanceof G&&(e.geometry.dispose(),e.material instanceof to&&e.material.dispose())})})}sweep(e,t,n,r){let i=new K;i.position.set(e,X(e,t)+1.15,t),i.rotation.y=n;let a=new xd(.38,1,40,1,0,Math.PI),o=new G(a,fw(lw,.82));o.rotation.x=-Math.PI/2;let s=new G(a,fw(uw,.95));s.rotation.x=-Math.PI/2,s.scale.setScalar(.96),i.add(o,s),this.add(i,.28,n=>{let a=1-(1-n)**3,c=(1-n)**1.4,l=r*(.45+.55*a);i.scale.set(l,1,l),o.material.opacity=.78*c,s.material.opacity=.9*c,i.position.y=X(e,t)+1.15-.22*n})}dash(e,t,n,r,i){let a=n-e,o=r-t,s=Math.max(.2,Math.hypot(a,o)),c=new K;c.position.set((e+n)/2,X((e+n)/2,(t+r)/2)+1.05,(t+r)/2),c.rotation.y=Math.atan2(a,o);let l=new G(new rs(i,.055,s),fw(dw,.55)),u=new G(new rs(i*.35,.09,s*.96),fw(uw,.85));c.add(l,u),this.add(c,.3,e=>{let t=(1-e)**1.5;l.material.opacity=.5*t,u.material.opacity=.8*t,l.scale.x=1-.55*e,u.scale.x=1-.7*e})}slam(e,t,n){let r=new K;r.position.set(e,X(e,t)+.07,t);let i=new G(new xd(.78,1,48),fw(lw,.85)),a=new G(new xd(.25,1,40),fw(uw,.55));i.rotation.x=a.rotation.x=-Math.PI/2,r.add(i,a),this.add(r,.52,e=>{let t=1-(1-e)**3,r=(1-e)**1.3;i.scale.setScalar(n*(.3+.7*t)),i.material.opacity=.86*r,a.scale.setScalar(n*(.15+.55*t)),a.material.opacity=.42*r})}update(e){for(let t=this.effects.length-1;t>=0;t--){let n=this.effects[t];n.age+=e;let r=Math.min(1,n.age/n.life);n.update(r),n.age<n.life||(this.scene.remove(n.object),n.dispose(),this.effects.splice(t,1))}}},mw=[`simulation`,`hud`,`world`,`viewmodel`,`post`],hw=class{enabled=!1;frameStart=0;sectionStart=0;current;lastReport=0;frameTotal=0;frames=0;samples=[];totals=new Map;beginFrame(e=performance.now()){this.enabled&&(this.frameStart=e)}begin(e){this.enabled&&(this.current=e,this.sectionStart=performance.now())}end(e){if(!this.enabled||this.current!==e)return;let t=this.totals.get(e)??0;this.totals.set(e,t+performance.now()-this.sectionStart),this.current=void 0}endFrame(e=performance.now()){if(!this.enabled)return;let t=e-this.frameStart;if(this.frameTotal+=t,this.frames++,this.samples.push(t),e-this.lastReport<2e3)return;let n=this.samples.slice().sort((e,t)=>e-t),r=n[Math.max(0,Math.floor(n.length*.01))]??0,i={frame:this.frameTotal/this.frames,low1:r};for(let e of mw)i[e]=(this.totals.get(e)??0)/this.frames;console.debug(`[performance]`,i),this.lastReport=e,this.frameTotal=0,this.frames=0,this.samples.length=0,this.totals.clear()}},gw=class{mobileMode;canvas=$(`world`);renderer=new hv({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`});camera=new gs(51,1,.045,480);scene=new Ts;campus=new i3(this.scene);controls=new Cv(this.camera,this.canvas);audio=new C9;sight=new u3(this.campus.map);enemies=new lC(this.scene,this.campus.map,this.audio,this.sight);boss=new tw(this.scene,this.campus.map,this.audio,this.sight);grenades=new cw(this.scene,this.enemies);supplies=new pS(this.scene);blade=new rw;bladeHold=!1;bladeNext=0;bladeSlamQueued=!1;iceFx=new pw(this.scene);grenadeHeld=!1;arenaSupplyTimer=0;battleBgmStage=-1;view=new bx;hero=new p9;thirdPerson=!1;eye=new z;perception=new _9;hud;player=new yb;keys=new Set;held=!1;tap=!1;aiming=!1;state=`menu`;walk=0;lastFrame=0;quality=1;fallback=!1;phase=0;performance=new hw;mobile;constructor(e=!1){this.mobileMode=e,this.hud=new T9(e),this.camera.rotation.order=`YXZ`,this.scene.add(this.hero),this.enemies.setBoss(this.boss),this.controls.minPolarAngle=.13,this.controls.maxPolarAngle=Math.PI-.13,this.controls.addEventListener(`unlock`,()=>this.pause()),this.controls.addEventListener(`lock`,()=>{this.fallback=!1}),this.bindUI(),this.bindInput(),e&&(this.mobile=new iS({look:(e,t)=>this.lookDrag(e,t),firePress:()=>this.firePress(),fireRelease:()=>{this.held=!1},toggleAim:()=>this.toggleAim(),jump:()=>this.jump(),reload:()=>this.tryReload(),use:e=>this.tryUse(e),equipNext:()=>this.cycleWeapon(),search:()=>this.trySearch(),grenadePress:()=>this.grenadePress(),grenadeRelease:()=>this.grenadeRelease(),deform:()=>this.toggleDeform(),pause:()=>this.pause(),view:()=>this.toggleView()})),this.campus.setQuality(this.quality),this.perception.setQuality(this.quality),this.setState(`menu`),window.addEventListener(`resize`,this.resize),this.resize(),requestAnimationFrame(this.frame)}resize=()=>{this.camera.aspect=innerWidth/innerHeight,this.renderer.setPixelRatio(Math.min(1.5,devicePixelRatio*this.quality)),this.renderer.setSize(innerWidth,innerHeight,!1),this.state===`menu`&&(this.camera.fov=Math.max(51,2*Math.atan(.62/this.camera.aspect)*180/Math.PI)),this.camera.updateProjectionMatrix()};bindUI(){for(let e of document.querySelectorAll(`[data-panel]`))e.onclick=()=>{this.audio.unlock(),this.audio.click(),$(e.dataset.panel).showModal()};document.querySelectorAll(`dialog`).forEach(e=>{e.querySelector(`.close`).onclick=()=>e.close(),e.onclick=t=>{t.target===e&&!(t.offsetX>=0&&t.offsetX<=e.clientWidth&&t.offsetY>=0&&t.offsetY<=e.clientHeight)&&e.close()}}),$(`start`).onclick=$(`restart`).onclick=()=>this.start(!0),$(`resume`).onclick=()=>this.start(this.state!==`paused`),$(`home`).onclick=()=>{this.enemies.reset(),this.boss.reset(),this.grenades.reset(),this.resetBlade(),this.iceFx.reset(),this.campus.blast.w=0,this.setState(`menu`)},this.mobileMode||($(`search`).onclick=()=>this.trySearch());let e=[$(`fullscreenMenu`),$(`fullscreenPause`)],t=()=>{let t=!!document.fullscreenElement;for(let n of e)n.querySelector(`span`).textContent=t?`退出全屏`:`全屏`,n.title=t?`退出全屏`:`全屏`,n.setAttribute(`aria-label`,t?`退出全屏`:`进入全屏`),n.setAttribute(`aria-pressed`,String(t))},n=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}t()};for(let t of e)t.onclick=n;document.addEventListener(`fullscreenchange`,t),t();let r=$(`vol`),i=$(`sens`),a=$(`quality`),o=65,s=()=>{let e=Number(r.value);e&&(o=e),this.audio.setVolume(e/100),this.controls.pointerSpeed=Number(i.value)/100,$(`volValue`).textContent=`${r.value}%`,$(`sensValue`).textContent=`${i.value}%`,$(`sound`).querySelector(`use`).setAttribute(`href`,e?`#volume`:`#mute`),this.quality!==Number(a.value)&&(this.quality=Number(a.value),this.campus.setQuality(this.quality),this.perception.setQuality(this.quality),this.resize())};r.oninput=i.oninput=a.onchange=s,s(),$(`sound`).onclick=()=>{this.audio.unlock(),r.value=Number(r.value)?`0`:String(o),s(),this.audio.click()}}bindInput(){window.addEventListener(`blur`,()=>this.pause()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.pause()}),window.addEventListener(`keydown`,e=>{this.state===`playing`&&(e.code===`Space`?(e.preventDefault(),e.repeat||this.jump()):e.repeat||(this.keys.add(e.code),e.code===`Escape`&&this.pause(),e.code===`KeyV`&&this.toggleView(),e.code===`KeyF`&&this.trySearch(),e.code===`KeyR`&&this.tryReload(),e.code.startsWith(`Digit`)&&this.equip(Number(e.code.at(-1))-1),e.code===`KeyQ`&&this.tryUse(`nasal`),e.code===`KeyE`&&this.tryUse(`oral`),e.code===`KeyG`&&this.grenadePress(),e.code===`KeyX`&&this.toggleDeform()))}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code),e.code===`KeyG`&&this.grenadeRelease()}),window.addEventListener(`wheel`,e=>{this.state===`playing`&&e.deltaY&&this.equip((this.player.weapons.index+Math.sign(e.deltaY)+mb.length)%mb.length)});for(let e of[`mousedown`,`mouseup`,`auxclick`])window.addEventListener(e,e=>{(e.button===3||e.button===4)&&e.preventDefault()},!0);window.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousedown`,e=>{this.state===`playing`&&(e.button===0?this.tap=this.held=!0:e.button===2&&(e.preventDefault(),this.toggleAim()))}),window.addEventListener(`mouseup`,e=>{e.button===0&&(this.held=!1)}),window.addEventListener(`mousemove`,e=>{this.fallback&&this.state===`playing`&&this.turn(-e.movementX*.002*this.controls.pointerSpeed,-e.movementY*.002*this.controls.pointerSpeed)})}turn(e,t){let n=this.camera.rotation;n.y+=e,n.x=L.clamp(n.x+t,-1.43,1.43)}lookDrag(e,t){if(this.state!==`playing`)return;let n=.0034*this.controls.pointerSpeed;this.turn(-e*n,-t*n)}firePress(){this.state===`playing`&&(this.audio.unlock(),this.tap=this.held=!0)}toggleAim(){this.state===`playing`&&(this.aiming=!this.aiming)}jump(){this.state===`playing`&&this.player.jump()&&this.audio.step(!1)}toggleView(){this.state===`playing`&&(this.thirdPerson=!this.thirdPerson,this.hud.notify(this.thirdPerson?`第三人称`:`第一人称`,this.player.elapsed,.85))}tryReload(){let e=this.player;this.state===`playing`&&!e.using&&e.weapons.reload()&&this.audio.reload()}tryUse(e){if(this.state!==`playing`)return;let t=this.player;if(t.startUse(e))return;let n=t.using?`正在使用道具`:t.weapons.loading?`正在换弹`:e===`grenade`?`手榴弹已用尽`:e===`nasal`&&t.recovery?`理智正在恢复`:e===`nasal`&&t.sanity===100?`理智已满`:`道具已用尽`;this.hud.notify(n,t.elapsed)}trySearch(){if(this.state!==`playing`)return;let e=this.player;uy(e)&&(o3(e)?(this.campus.takeKey(),this.audio.pickup(),this.hero.search(e.elapsed),e.deformUnlocked=!0,this.hud.notify(`剧烈变形已解锁`,e.elapsed,3.5)):e.visitedGate||this.hud.notify(`先到校门前查看门锁`,e.elapsed))}cycleWeapon(){this.state===`playing`&&this.equip((this.player.weapons.index+1)%mb.length)}equip(e){!this.player.using&&this.player.weapons.equip(e)&&(this.resetBlade(),this.audio.swap())}resetBlade(){this.blade.reset(),this.bladeHold=!1,this.bladeNext=0,this.bladeSlamQueued=!1}launchBlade(e){let t=this.player.timer>0;this.audio.blade(e,t),this.view.slash(e,t),this.hero.slash(this.player.elapsed,e,t)}grenadePress(){this.state===`playing`&&(this.grenadeHeld=!0,this.refreshGrenadePreview())}refreshGrenadePreview(){let e=this.player;!this.grenadeHeld||e.using||e.grenades<=0||e.weapons.loading>1e-7?this.grenades.hidePreview():this.grenades.preview(this.camera,this.eye)}grenadeRelease(){this.grenadeHeld&&(this.grenadeHeld=!1,this.grenades.hidePreview(),this.state===`playing`&&this.tryUse(`grenade`))}toggleDeform(){if(this.state!==`playing`)return;let e=this.player;e.deformUnlocked&&(e.deformLow=!1,e.toggleDeform()?(this.audio.deform(e.deform),this.hud.notify(e.deform?`剧烈变形 · 时间加速`:`剧烈变形已解除`,e.elapsed)):e.deformLow&&(e.deformLow=!1,this.hud.notify(`理智值过低无法使用`,e.elapsed)))}notifyDeformStop(){this.player.deformLow&&(this.player.deformLow=!1,this.hud.notify(`理智值过低无法使用`,this.player.elapsed))}arenaSupplySpot(e){for(let t=0;t<12;t++){let t=ty.x0+4+Math.random()*(ty.x1-ty.x0-8),n=ty.z0+8+Math.random()*(ty.z1-ty.z0-16);if(sy(t,n)&&this.campus.map.open(t,n,.35)&&!(Math.hypot(t-e.x,n-e.z)<5))return{x:t,z:n}}return null}desiredBattleBgm(){let e=this.player;return e.hasKey?this.boss.started&&this.boss.barIndex>=1?3:2:+!!e.visitedGate}syncBattleBgm(){let e=this.desiredBattleBgm();e!==this.battleBgmStage&&(this.battleBgmStage=e,this.audio.battleBgm(e))}setState(e){this.state=e,this.keys.clear(),this.held=this.tap=this.aiming=!1,this.grenadeHeld=!1,this.grenades.hidePreview(),e!==`playing`&&(this.resetBlade(),this.mobile?.reset()),e===`menu`&&(this.hero.visible=!1,this.battleBgmStage=0,this.audio.battleBgm(0)),this.hud.mode(e,this.player),this.controls.enabled=e===`playing`,this.audio.ambient(e===`playing`),e===`playing`&&this.syncBattleBgm(),e!==`playing`&&document.pointerLockElement&&this.controls.unlock(),(e===`won`||e===`lost`)&&this.audio.end(e===`won`),this.resize()}start(e){if(this.audio.unlock(),e&&(this.player=new yb,this.enemies.reset(),this.boss.reset(),this.supplies.reset(),this.hud.reset(),this.grenades.reset(),this.resetBlade(),this.iceFx.reset(),this.campus.blast.w=0,this.arenaSupplyTimer=0,this.campus.resetObjective(),this.thirdPerson=!1,this.hero.reset(),this.camera.rotation.set(0,0,0),this.camera.fov=70,this.camera.updateProjectionMatrix(),this.walk=this.phase=0,this.view.reset(),this.audio.bell()),this.setState(`playing`),this.fallback=!1,this.mobileMode)return;let t=()=>{this.fallback=!0,this.hud.notify(`鼠标未锁定 · 可用方向键辅助转向`,this.player.elapsed)};if(this.canvas.requestPointerLock)try{this.canvas.requestPointerLock()?.catch(t)}catch{t()}else t()}pause(){this.state===`playing`&&this.setState(`paused`)}detonate=e=>{this.hud.hit(this.enemies.blast(e,this.player)),this.audio.explode(e.distanceTo(this.eye)),this.campus.blast.set(e.x,e.y,e.z,1)};update(e){let t=this.player,n=t.weapons,r=e=>+this.keys.has(e);this.turn((r(`ArrowLeft`)-r(`ArrowRight`))*e*1.75,(r(`ArrowUp`)-r(`ArrowDown`))*e*1.35);let i=this.mobile,a=r(`KeyD`)-r(`KeyA`)+(i?.moveX??0),o=r(`KeyW`)-r(`KeyS`)+(i?.moveY??0),s=Math.hypot(a,o)>.05,c=this.aiming&&!t.using,l=!!(r(`ShiftLeft`)||r(`ShiftRight`)||i?.sprint)&&s&&!c&&!t.using;i?.setAiming(c);let u=t.x,d=t.z,f=t.airborne,p=t.using,m=t.update(e);this.notifyDeformStop(),this.blade.busy&&this.blade.active!==0||t.move(this.campus.map,this.camera.rotation.y,a,o,l,e,c),CC(t,this.boss.started)&&(this.boss.spawn(),this.enemies.beginArena(),this.arenaSupplyTimer=4,this.hud.notify(`操场 · 万花筒出现了`,t.elapsed,3.5));for(let n of this.blade.update(e,t,this.campus.map,this.enemies)){if(n.type!==`hit`)continue;let e=this.blade.boost;n.stage===0?this.iceFx.sweep(t.x,t.z,this.blade.yaw,nw[0].range*(e?1.18:1)):n.stage===1?this.iceFx.dash(this.blade.startX,this.blade.startZ,t.x,t.z,nw[1].width*(e?1.12:1)):this.iceFx.slam(t.x,t.z,nw[2].range*(e?1.18:1)),this.hud.hit(n.result)}this.iceFx.update(e),this.blade.busy&&this.blade.active!==0||this.boss.repel(t),m&&m!==`grenade`&&this.audio.use(m===`oral`),p&&p!==`grenade`&&!t.using&&this.hud.notify(p===`oral`?`视野锐化 · 强化与轻机枪无限弹药 10 秒`:`解离 · 每秒恢复 20 点理智，持续 5 秒`,t.elapsed),this.blade.busy&&this.blade.active!==0||this.enemies.resist(t,u,d);let h=s&&!t.airborne;f&&!t.airborne&&(this.audio.step(!0),this.walk=.24),h&&(this.phase+=e*(l?15:10),this.walk-=e,this.walk<=0&&(this.walk=l?.31:.46,this.audio.step(l)));let g=this.campus.map,_=this.camera,v=X(t.x,t.z)+1.61+t.jumpHeight;this.eye.set(t.x,v+(h?Math.sin(this.phase)*.028:0),t.z),_.position.copy(this.eye),this.hero.visible=this.thirdPerson&&this.sight.follow(_,this.eye),this.grenadeHeld&&this.refreshGrenadePreview();let y=t.deform?.1:1;if(this.boss.update(e,t,y),this.syncBattleBgm(),this.boss.active&&!this.boss.cleared&&(this.arenaSupplyTimer-=e,this.arenaSupplyTimer<=0)){if(this.supplies.activeDrops<3){let e=this.arenaSupplySpot(t);e&&this.supplies.spawn(fS(),e.x,e.z)}this.arenaSupplyTimer=this.boss.phase===2?8.5:11.5}this.supplies.update(t,e=>{this.audio.pickup();let[n,r]={boosts:[`苯基呲拉西坦`,`E`],heal:[`艾司氯胺酮`,`Q`],grenades:[`毒扁豆碱手榴弹`,`G`]}[e];this.hud.notify(`${n} +1${this.mobileMode?``:`  [${r}]`}`,t.elapsed)}),a3(t)&&(this.audio.swap(),this.hud.notify(`校门已锁 · 返回三楼男厕，搜查垃圾桶`,t.elapsed,4));let b=g.gateOpen;this.campus.updateGate(e,t,wC(t,this.boss)),!b&&g.gateOpen&&(this.audio.pickup(),this.hud.notify(`校门已开！`,t.elapsed)),this.enemies.update(e,t,y),this.notifyDeformStop(),this.campus.blast.w=Math.max(0,this.campus.blast.w-e/.52),m===`grenade`&&(this.grenades.launch(_,this.eye),this.audio.toss()),this.grenades.update(e,this.detonate);let x=t.timer>0;if(n.aiming=c,n.update(e,this.held&&!t.using,x),!t.using&&n.index===3){if(this.tap&&!this.blade.busy&&n.fire(x)){let e=x&&!t.airborne?0:void 0,n=this.blade.press(t,_.rotation.y,x,e);n!==null&&(this.launchBlade(n),x&&!t.airborne&&n!==2?(this.bladeHold=!0,this.bladeNext=1,this.bladeSlamQueued=!1):(this.bladeHold=!1,this.bladeSlamQueued=!1))}if(this.bladeHold){if(!x)this.bladeHold=!1,this.bladeSlamQueued=!1;else if(!this.held)this.bladeHold=!1,this.bladeSlamQueued=!0;else if(!this.blade.busy&&n.fire(x)){let e=this.blade.press(t,_.rotation.y,x,this.bladeNext);e!==null&&(this.launchBlade(e),e===2?(this.bladeHold=!1,this.bladeSlamQueued=!1):this.bladeNext=+(this.bladeNext===0))}}if(this.bladeSlamQueued&&!this.blade.busy&&n.fire(x)){let e=this.blade.press(t,_.rotation.y,x,2);e!==null&&(this.launchBlade(e),e===2&&(this.bladeSlamQueued=!1))}}else!t.using&&(this.held||this.tap)&&n.fire(x)&&(this.audio.shot(n.index,x),this.view.fire(x),this.hero.fire(t.elapsed,n.index,x),this.hud.hit(this.enemies.shoot(_,t,this.hero.visible?this.eye:void 0)));this.tap=!1,!t.using&&!n.melee&&!n.infiniteFire(x)&&!n.rounds&&n.cooldown<=0&&n.reload()&&this.audio.reload(),this.view.update(e,n.index,+!!h,l&&h,n.progress,n.rounds,t.using,t.useProgress,c),this.hero.visible&&this.hero.pose(t,_.rotation.y,_.rotation.x,this.phase,h,l,c),this.boss.cleared&&this.enemies.arenaActive&&(this.enemies.endArena(),this.hud.notify(`谵妄母体消散 · 校门封锁解除`,t.elapsed,4));let S=c?[52,56,54,56][n.index]:70;this.camera.fov=L.damp(this.camera.fov,S,c?14:12,e),this.camera.updateProjectionMatrix(),this.performance.begin(`hud`),this.hud.update(e,t,_.rotation.y,g.gateOpen,c,this.boss.hud,{combo:this.blade.combo,active:this.blade.active}),this.performance.end(`hud`),t.sanity<=0?this.setState(`lost`):dy(t,g.gateOpen)&&this.setState(`won`)}frame=e=>{requestAnimationFrame(this.frame),this.performance.beginFrame(e);let t=Math.min(.1,(e-this.lastFrame)/1e3);if(this.lastFrame=e,this.state===`menu`){let t=e/1e3;this.camera.position.set(-1.15+Math.sin(t*.16)*.07,1.34+Math.sin(t*.32)*.016,5.65),this.camera.rotation.set(.033,-.43,0),this.campus.update(t)}else if(this.state===`playing`){let e=Math.max(1,Math.ceil(t/.02));this.performance.begin(`simulation`);for(let n=0;n<e&&this.state===`playing`;n++)this.update(t/e);this.performance.end(`simulation`),this.campus.update(this.player.elapsed)}let n=this.state===`playing`?this.view.worldCamera(this.camera):this.camera;if(this.performance.begin(`world`),this.renderer.render(this.scene,n),this.performance.end(`world`),this.state!==`menu`&&!this.hero.visible&&(this.performance.begin(`viewmodel`),this.view.render(this.renderer,this.camera.aspect),this.performance.end(`viewmodel`)),this.state===`playing`){this.performance.begin(`post`);let e=this.boss.active?this.boss.state===`transition`||this.boss.phase===2?1:.62:0;this.perception.render(this.renderer,this.player.elapsed,this.player.recovery,this.player.timer,this.campus.blast,n,this.player.whisperLevel,e,+!!this.player.deform),this.performance.end(`post`)}this.performance.endFrame(e)}},_w=function(e){if(e.override===`mobile`)return!0;if(e.override===`desktop`)return!1;let t=e.ua??``;return!!(e.uaDataMobile===!0||/Android|iPhone|iPod|iPad|Windows Phone|IEMobile|Opera Mini|Mobile|HarmonyOS|OpenHarmony/i.test(t)||/Macintosh/i.test(t)&&(e.maxTouchPoints??0)>1||e.coarse&&!e.fine&&(e.maxTouchPoints??0)>0&&(e.minSide??2e3)<=900)}(function(){let e=new URLSearchParams(location.search),t=navigator.userAgentData,n=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,r=typeof matchMedia==`function`&&matchMedia(`(any-pointer: fine)`).matches,i=screen?.width||innerWidth,a=screen?.height||innerHeight;return{ua:navigator.userAgent,uaDataMobile:t?.mobile,maxTouchPoints:navigator.maxTouchPoints,coarse:n,fine:r,minSide:Math.min(i,a),override:e.get(`ui`)}}());document.documentElement.classList.toggle(`mobile`,_w),document.documentElement.dataset.device=_w?`mobile`:`desktop`,new gw(_w);